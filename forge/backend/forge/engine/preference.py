"""Preference learning (DPO) on top of distillation: how does feedback change behaviour?

Arm `dpo` continues the distilled (SFT) adapter of the same seed with Direct Preference Optimization on *verified*
preference pairs, then is measured like every other arm (same tasks, same scoring, same statistics), so Evidence and Compare
show what preference learning adds beyond distillation.

Pairs (training split only), per assistant turn of a teacher-verified training conversation:
  chosen     the teacher's verified action (it passed FORGE's tool-replay verification)
  rejected   1. on-policy: what the SFT student itself produced for the same prompt, when its action differs from the
                verified one — the student's own mistakes (the standard, most informative source);
             2. near-miss (only when the student already gets a prompt right): a well-formed action for another task of
                the same skill and turn — right format, wrong content. Capped at the number of on-policy pairs (or 25 %
                of pairs when there are none) and reported separately.
  Every pair records its source; the mix is in datasets/dpo/seed<n>/pairs.jsonl and the run report.

Objective (Rafailov et al., 2023): L = −log σ(β · [(log π(y⁺|x) − log π_ref(y⁺|x)) − (log π(y⁻|x) − log π_ref(y⁻|x))]),
log-probabilities summed over completion tokens. π_ref is the SFT model, computed once before training and frozen
(the adapter that is trained starts from the same SFT weights). Logged per step: loss, preference accuracy (share of pairs
where the policy's implicit reward ranks chosen above rejected), reward margin, and KL-like drift of chosen log-probs.
"""
from __future__ import annotations

import json
import math
import random
import time
from pathlib import Path
from typing import Any, Callable

from forge.util import canonical_json, sha256_file, utcnow

DEFAULTS = {"beta": 0.1, "lr": 5e-5, "epochs": 1.0, "max_pairs": 2000}


def _canon(text: str) -> str | None:
    from forge.engine.runtime import ActionError, parse_action, strip_reasoning
    try:
        action, _ = parse_action(strip_reasoning(text)[0])
        return canonical_json(action)
    except (ActionError, ValueError, TypeError):
        return None


def build_pairs(records: list[dict], student: Any, seed: int, max_pairs: int, emit: Callable[[dict], None] = lambda e: None) -> dict[str, Any]:
    """records: the SFT arm's training records; student: a backend with the SFT adapter loaded (`complete(messages)`)."""
    rng = random.Random(f"dpo:{seed}")
    recs = list(records)
    rng.shuffle(recs)
    recs = recs[:max_pairs]
    pairs, correct = [], []
    for i, r in enumerate(recs, 1):
        chosen = r["completion"]
        out = student.complete(r["prompt_messages"]).text
        c, o = _canon(chosen), _canon(out)
        if c is not None and o != c:
            pairs.append({**_meta(r), "chosen": chosen, "rejected": out.strip() or "(empty)", "source": "on_policy",
                          "rejected_parses": o is not None})
        else:
            correct.append(r)
        if i % 10 == 0 or i == len(recs):
            emit({"event": "dpo_pairs", "done": i, "total": len(recs), "on_policy": len(pairs)})
    n_on = len(pairs)
    cap = n_on if n_on else max(1, len(recs) // 4)
    by_key: dict[tuple, list[dict]] = {}
    for r in recs:
        by_key.setdefault((r["family"], r["turn"]), []).append(r)
    near = 0
    for r in correct:
        if near >= cap:
            break
        pool = [x for x in by_key.get((r["family"], r["turn"]), []) if x["task_id"] != r["task_id"] and _canon(x["completion"]) != _canon(r["completion"])]
        if pool:
            alt = rng.choice(pool)
            pairs.append({**_meta(r), "chosen": r["completion"], "rejected": alt["completion"], "source": "near_miss", "rejected_from": alt["task_id"]})
            near += 1
    return {"pairs": pairs, "on_policy": n_on, "near_miss": near, "student_right": len(correct), "examined": len(recs)}


def _meta(r: dict) -> dict:
    return {"task_id": r["task_id"], "family": r["family"], "turn": r["turn"], "prompt_messages": r["prompt_messages"]}


def _tok_pair(tok: Any, p: dict, max_len: int) -> tuple[dict, dict]:
    from forge.engine.datasets import tokenize_record
    base = {k: p[k] for k in ("prompt_messages", "task_id", "family", "turn")}
    return (tokenize_record(tok, {**base, "completion": p["chosen"]}, max_len, False),
            tokenize_record(tok, {**base, "completion": p["rejected"]}, max_len, False))


def _logp(model: Any, ex: dict, device: str) -> Any:
    """Sum of log-probabilities of the completion (label) tokens."""
    import torch
    ids = torch.tensor([ex["input_ids"]], device=device)
    lab = torch.tensor([ex["labels"]], device=device)
    logits = model(input_ids=ids).logits[:, :-1].float()
    tgt = lab[:, 1:]
    mask = tgt != -100
    lp = torch.log_softmax(logits, -1).gather(-1, tgt.clamp(min=0).unsqueeze(-1)).squeeze(-1)
    return (lp * mask).sum()


def train_dpo(study: Any, arm: str, seed: int, emit: Callable[[dict], None], hash_cache: Path | None = None) -> dict[str, Any]:
    import torch
    from peft import PeftModel
    from transformers import AutoModelForCausalLM, AutoTokenizer, set_seed

    from forge.engine import turbo as tb
    from forge.engine.runtime import TransformersBackend
    from forge.engine.study import TRAIN_ARMS, StudyError
    from forge.engine.train import GateError, model_hash
    spec = TRAIN_ARMS[arm]["train"]
    params = {**DEFAULTS, **{k: v for k, v in (study.plan.get("arm_overrides", {}).get(arm, {}).get("train") or {}).items() if k in DEFAULTS}}
    beta, lr, epochs, max_pairs = float(params["beta"]), float(params["lr"]), float(params["epochs"]), int(params["max_pairs"])
    src_arm = spec["from_arm"]
    sft = study.run_dir(src_arm, seed) / "adapter"
    if not (sft / "adapter_model.safetensors").exists():
        raise StudyError(f"DPO needs the {src_arm} adapter for seed {seed}; train that arm first")
    out = study.run_dir(arm, seed)
    out.mkdir(parents=True, exist_ok=True)
    device, base_dir = study.plan["device"], Path(study.plan["student"]["path"])
    train = study.plan["train"]
    max_len = int(train.get("max_seq_len", 2048))
    report: dict[str, Any] = {"started_at": utcnow(), "objective": "dpo", "from_arm": src_arm, "sft_adapter_sha256": sha256_file(sft / "adapter_model.safetensors"),
                              "beta": beta, "lr": lr, "epochs": epochs}
    report["base_hash_before"] = model_hash(base_dir, hash_cache)
    set_seed(seed)

    # 1. Pairs: the SFT student's own attempts on training prompts.
    records = [json.loads(x) for x in (study.root / "datasets" / src_arm / "records.jsonl").read_text(encoding="utf-8").splitlines() if x]
    pdir = study.root / "datasets" / arm / f"seed{seed}"
    pfile = pdir / "pairs.jsonl"
    if pfile.exists():
        pairs = [json.loads(x) for x in pfile.read_text(encoding="utf-8").splitlines() if x]
        mix = json.loads((pdir / "manifest.json").read_text(encoding="utf-8"))
    else:
        emit({"event": "dpo_stage", "stage": "pairs", "text": "The distilled student answers the training prompts; its mistakes become rejected answers"})
        student = TransformersBackend(str(base_dir), str(sft), load_4bit=study.base_4bit, device=device, max_new_tokens=study.plan["eval"]["max_new_tokens"])
        mix = build_pairs(records, student, seed, max_pairs, emit)
        student.unload()
        pairs = mix.pop("pairs")
        if not pairs:
            raise StudyError("No preference pairs: the distilled student matched every verified action and no near-miss was available")
        pdir.mkdir(parents=True, exist_ok=True)
        pfile.write_text("".join(json.dumps(p, ensure_ascii=False) + "\n" for p in pairs), encoding="utf-8")
        mix |= {"pairs": len(pairs), "sha256": sha256_file(pfile), "source": "training split only", "created_at": utcnow()}
        (pdir / "manifest.json").write_text(json.dumps(mix, indent=2), encoding="utf-8")
    report["pairs"] = {k: mix.get(k) for k in ("pairs", "on_policy", "near_miss", "student_right", "examined", "sha256")}
    emit({"event": "dpo_pairs_ready", **report["pairs"]})

    # 2. Model: base + the SFT adapter, trainable (the reference is the same SFT model, frozen as precomputed log-probs).
    tok = AutoTokenizer.from_pretrained(base_dir, local_files_only=True, trust_remote_code=False)
    if tok.pad_token_id is None:
        tok.pad_token = tok.eos_token
    toks, dropped = [], 0
    from forge.engine.datasets import OverlengthError, PrefixMismatchError
    for p in pairs:
        try:
            toks.append(_tok_pair(tok, p, max_len))
        except (OverlengthError, PrefixMismatchError):
            dropped += 1          # e.g. an empty or over-long rejected answer: excluded, counted
    report["pairs"]["dropped_untokenizable"] = dropped
    if not toks:
        raise StudyError("No preference pair could be tokenized within the study's max sequence length")
    t = tb.validate(study.plan["train"].get("turbo") or {}, device, 1)
    dtype = torch.bfloat16 if device == "cuda" else torch.float32
    model = AutoModelForCausalLM.from_pretrained(base_dir, local_files_only=True, trust_remote_code=False, **tb.model_kwargs(t, dtype))
    if not t["quant_4bit"]:
        model = model.to(device)
    else:
        from peft import prepare_model_for_kbit_training
        model = prepare_model_for_kbit_training(model, use_gradient_checkpointing=True)
    model.config.use_cache = False
    model = PeftModel.from_pretrained(model, str(sft), is_trainable=True)
    bad = [n for n, p in model.named_parameters() if p.requires_grad and "lora_" not in n]
    if bad:
        raise GateError(f"Non-LoRA parameters are trainable: {bad[:5]}")
    model.eval()
    emit({"event": "dpo_stage", "stage": "reference", "text": f"Reference log-probabilities from the distilled model ({len(toks)} pairs)"})
    with torch.no_grad():
        ref = [(float(_logp(model, c, device)), float(_logp(model, r, device))) for c, r in toks]
    if device == "cuda" and train.get("gradient_checkpointing", True):
        model.gradient_checkpointing_enable(gradient_checkpointing_kwargs={"use_reentrant": False})
        model.enable_input_require_grads()
    model.train()

    # 3. DPO.
    accum = int(train.get("grad_accum", 8))
    order = list(range(len(toks)))
    steps_total = max(1, math.ceil(len(order) * epochs / accum))
    if int(train.get("max_steps", -1)) > 0:
        steps_total = min(steps_total, int(train["max_steps"]))
    opt = torch.optim.AdamW([p for p in model.parameters() if p.requires_grad], lr=lr)
    warm = max(1, int(0.1 * steps_total))
    sched = torch.optim.lr_scheduler.LambdaLR(opt, lambda s: min(1.0, (s + 1) / warm) * 0.5 * (1 + math.cos(math.pi * min(1.0, s / steps_total))))
    rng = random.Random(seed)
    log_path = out / "training.jsonl"
    t0, step, k = time.perf_counter(), 0, 0
    acc_l, acc_ok, acc_m, acc_dc = [], [], [], []
    from forge.engine import guard
    while step < steps_total:
        rng.shuffle(order)
        for i in order:
            c, r = toks[i]
            pc, pr = _logp(model, c, device), _logp(model, r, device)
            rc, rr = ref[i]
            margin = beta * ((pc - rc) - (pr - rr))
            loss = -torch.nn.functional.logsigmoid(margin)
            (loss / accum).backward()
            acc_l.append(float(loss)); acc_ok.append(float(margin) > 0); acc_m.append(float(margin) / beta); acc_dc.append(float(pc) - rc)
            k += 1
            if k % accum == 0:
                torch.nn.utils.clip_grad_norm_([p for p in model.parameters() if p.requires_grad], 1.0)
                opt.step(); sched.step(); opt.zero_grad(set_to_none=True)
                step += 1
                guard.check()
                row = {"ts": utcnow(), "step": step, "objective": "dpo", "loss": sum(acc_l) / len(acc_l), "pref_accuracy": sum(acc_ok) / len(acc_ok),
                       "reward_margin": sum(acc_m) / len(acc_m), "chosen_logp_shift": sum(acc_dc) / len(acc_dc), "lr": sched.get_last_lr()[0],
                       "elapsed_s": round(time.perf_counter() - t0, 2)}
                with open(log_path, "a", encoding="utf-8") as f:
                    f.write(json.dumps(row) + "\n")
                emit({"event": "log", **{kk: v for kk, v in row.items() if kk != "ts"}})
                acc_l, acc_ok, acc_m, acc_dc = [], [], [], []
                if step >= steps_total:
                    break
    adapter_dir = out / "adapter"
    model.save_pretrained(adapter_dir, safe_serialization=True)
    report |= {"global_step": step, "wall_s": round(time.perf_counter() - t0, 2), "adapter_sha256": sha256_file(adapter_dir / "adapter_model.safetensors"),
               "trainable_params": sum(p.numel() for p in model.parameters() if p.requires_grad)}
    del model, opt
    import gc
    gc.collect()
    if device == "cuda":
        torch.cuda.empty_cache()
    report["base_hash_after"] = model_hash(base_dir, None)
    if report["base_hash_after"] != report["base_hash_before"]:
        raise GateError("Base model hash changed during training — original weights were modified")
    report["ended_at"] = utcnow()
    (out / "run.json").write_text(json.dumps(report, indent=2, default=str), encoding="utf-8")
    emit({"event": "trained", "adapter_sha256": report["adapter_sha256"], "global_step": step, "objective": "dpo"})
    return report
