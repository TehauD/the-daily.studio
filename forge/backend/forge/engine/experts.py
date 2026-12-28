"""Specialists + router: is a team of small experts better than one generalist?

Arm `specialists` trains one LoRA adapter per skill (each on that skill's teacher-verified training records only, same
settings as the generalist) on the same base model, plus a **router** that reads the request and picks the expert. Two
companion arms are added automatically so the result can be taken apart:

  specialists          routed by the trained router                       — the system you would deploy
  specialists_oracle   routed by the true skill (a perfect router)        — upper bound: what the experts can do
  specialists_merged   one adapter = the exact average of the experts' changes (Weight Lab merge, no approximation)
                                                                            — the alternative to routing

and the generalist (`teacher_filtered`, required) is the comparison. Pre-declared secondary contrasts (Holm family):
routed − generalist (do specialists pay off?), oracle − routed (what router mistakes cost), merged − routed (merge or route?).

Router: multinomial naive Bayes over word unigrams and bigrams of the user's request, fitted on training-split prompts only,
Laplace smoothing — transparent, deterministic, CPU-only, milliseconds per request. Its accuracy per split is reported. Every
expert shares the base weights; adapters are swapped per request (a few MB each), so the team fits the same GPU as one model.
"""
from __future__ import annotations

import json
import math
import re
from collections import Counter, defaultdict
from pathlib import Path
from typing import Any, Callable

from forge.util import sha256_file, sha256_text, utcnow

ROUTED, ORACLE, MERGED = "specialists", "specialists_oracle", "specialists_merged"
WORD = re.compile(r"[a-z0-9]+(?:[-_][a-z0-9]+)*")


def _feats(text: str) -> list[str]:
    w = WORD.findall(text.lower())
    return w + [f"{a} {b}" for a, b in zip(w, w[1:])]


class Router:
    """Multinomial naive Bayes over unigrams + bigrams (Laplace α = 1)."""

    def __init__(self, model: dict[str, Any]):
        self.m = model

    @staticmethod
    def fit(examples: list[tuple[str, str]], alpha: float = 1.0) -> "Router":
        by: dict[str, Counter] = defaultdict(Counter)
        docs: Counter = Counter()
        for text, label in examples:
            by[label].update(_feats(text))
            docs[label] += 1
        vocab = sorted({f for c in by.values() for f in c})
        V, N = len(vocab), sum(docs.values())
        model = {"labels": sorted(by), "prior": {k: math.log(docs[k] / N) for k in by}, "alpha": alpha, "vocab_size": V,
                 "counts": {k: dict(c) for k, c in by.items()}, "totals": {k: sum(c.values()) for k, c in by.items()},
                 "examples": N, "method": "multinomial naive Bayes, unigrams + bigrams, Laplace smoothing"}
        return Router(model)

    def scores(self, text: str) -> dict[str, float]:
        m, f = self.m, _feats(text)
        out = {}
        for k in m["labels"]:
            c, tot = m["counts"][k], m["totals"][k] + m["alpha"] * m["vocab_size"]
            out[k] = m["prior"][k] + sum(math.log((c.get(x, 0) + m["alpha"]) / tot) for x in f)
        return out

    def route(self, text: str) -> str:
        s = self.scores(text)
        return max(sorted(s), key=lambda k: s[k])

    def save(self, path: Path) -> str:
        raw = json.dumps(self.m, sort_keys=True)
        path.write_text(raw, encoding="utf-8")
        return sha256_text(raw)

    @staticmethod
    def load(path: Path) -> "Router":
        return Router(json.loads(path.read_text(encoding="utf-8")))


def _request(prompt_messages: list[dict]) -> str:
    """The text the router sees: the user's request (first user message), never the answer."""
    return next((m["content"] for m in prompt_messages if m["role"] == "user"), "")


def expert_dirs(study: Any, seed: int) -> dict[str, Path]:
    root = study.run_dir(ROUTED, seed) / "experts"
    return {d.name: d / "adapter" for d in sorted(root.iterdir()) if (d / "adapter" / "adapter_model.safetensors").exists()} if root.is_dir() else {}


def router_accuracy(study: Any, seed: int) -> dict[str, Any] | None:
    p = study.run_dir(ROUTED, seed) / "router.json"
    if not p.exists():
        return None
    r = Router.load(p)
    out: dict[str, Any] = {}
    for split in ("train", "dev", "test"):
        ts = [t for t in study.tasks() if t.split == split and t.family in r.m["labels"]]
        if not ts:
            continue
        conf: dict[str, Counter] = defaultdict(Counter)
        for t in ts:
            conf[t.family][r.route(t.prompt)] += 1
        ok = sum(conf[f][f] for f in conf)
        out[split] = {"accuracy": ok / len(ts), "n": len(ts), "confusion": {f: dict(c) for f, c in conf.items()}}
    return out


def train_all(study: Any, seed: int, emit: Callable[[dict], None], hash_cache: Path | None = None) -> dict[str, Any]:
    """Train every expert for one seed, fit the router, and build the merged adapter. Writes run.json for all three arms."""
    from forge.engine.study import TRAIN_ARMS, StudyError
    from forge.engine.train import TrainConfig, train_lora
    from forge.engine.weightlab import build
    records = [json.loads(x) for x in (study.root / "datasets" / ROUTED / "records.jsonl").read_text(encoding="utf-8").splitlines() if x]
    by_fam: dict[str, list[dict]] = defaultdict(list)
    for r in records:
        by_fam[r["family"]].append(r)
    if len(by_fam) < 2:
        raise StudyError("Specialists need at least two skills with training records")
    dev = study._dev_records()
    params = {**study.plan["train"], **TRAIN_ARMS[ROUTED]["train"]}
    root = study.run_dir(ROUTED, seed)
    reports = {}
    for fam, recs in sorted(by_fam.items()):
        out = root / "experts" / fam
        if (out / "run.json").exists():
            reports[fam] = json.loads((out / "run.json").read_text(encoding="utf-8"))
            emit({"event": "skip_trained", "arm": ROUTED, "expert": fam, "seed": seed})
            continue
        emit({"event": "train_start", "arm": ROUTED, "expert": fam, "seed": seed, "records": len(recs)})
        cfg = TrainConfig(model_path=study.plan["student"]["path"], records=recs, output_dir=str(out), seed=seed,
                          eval_records=[r for r in dev if r["family"] == fam], teacher_endpoint=study.plan["teacher"].get("endpoint"),
                          device=study.plan["device"], **{k: v for k, v in params.items() if k in TrainConfig.__dataclass_fields__})
        reports[fam] = train_lora(cfg, hash_cache=hash_cache, emit=emit)
    # Router: fitted on training-split requests only (the same prompts the experts trained on).
    train_tasks = [t for t in study.tasks() if t.split == "train" and t.family in by_fam]
    router = Router.fit([(t.prompt, t.family) for t in train_tasks])
    router_sha = router.save(root / "router.json")
    acc = router_accuracy(study, seed)
    emit({"event": "router", "seed": seed, "accuracy": {k: v["accuracy"] for k, v in (acc or {}).items()}})
    experts = {fam: reports[fam]["adapter_sha256"] for fam in sorted(reports)}
    combo = sha256_text(json.dumps(experts, sort_keys=True) + router_sha)
    base = {k: reports[next(iter(reports))].get(k) for k in ("base_hash_before", "base_hash_after")}
    run = {"objective": "specialists", "experts": experts, "router_sha256": router_sha, "router": router.m["method"],
           "router_accuracy": acc, "adapter_sha256": combo, "records": {f: len(v) for f, v in by_fam.items()}, "ended_at": utcnow(), **base}
    (root / "run.json").write_text(json.dumps(run, indent=2), encoding="utf-8")
    # Oracle shares the experts; only the routing differs.
    od = study.run_dir(ORACLE, seed)
    od.mkdir(parents=True, exist_ok=True)
    (od / "run.json").write_text(json.dumps({**run, "objective": "specialists_oracle", "routing": "true skill (perfect router)"}, indent=2), encoding="utf-8")
    # Merge: the exact average of the experts' weight changes, as one adapter.
    md = study.run_dir(MERGED, seed)
    if not (md / "adapter" / "adapter_model.safetensors").exists():
        k = len(experts)
        build([{"adapter": expert_dirs(study, seed)[f], "weight": 1.0 / k, "label": f} for f in sorted(experts)], md)
    msha = sha256_file(md / "adapter" / "adapter_model.safetensors")
    (md / "run.json").write_text(json.dumps({"objective": "merge", "of": sorted(experts), "weights": "1/K each (exact average of ΔW)",
                                             "adapter_sha256": msha, **base}, indent=2), encoding="utf-8")
    return run


class SpecialistsBackend:
    """One base model with every expert adapter loaded; each conversation is routed once, by its first user message."""

    def __init__(self, study: Any, seed: int, oracle: bool, families_by_prompt: dict[str, str] | None = None):
        from forge.engine.runtime import TransformersBackend
        self.study, self.seed, self.oracle = study, seed, oracle
        self.experts = expert_dirs(study, seed)
        if not self.experts:
            raise RuntimeError(f"No trained experts for seed {seed}")
        self.router = Router.load(study.run_dir(ROUTED, seed) / "router.json")
        self.truth = families_by_prompt or {t.prompt: t.family for t in study.tasks()}
        first = sorted(self.experts)[0]
        self.inner = TransformersBackend(study.plan["student"]["path"], str(self.experts[first]), load_4bit=study.base_4bit,
                                         device=study.plan["device"], max_new_tokens=study.plan["eval"]["max_new_tokens"])
        self.name = "specialists:oracle" if oracle else "specialists:routed"
        self.routes: dict[str, str] = {}
        self._loaded = False

    def _ensure(self) -> None:
        if self._loaded:
            return
        self.inner.load()
        model = self.inner._state["model"]
        first = sorted(self.experts)[0]
        # PEFT names the first adapter "default"; give every expert its own name.
        for fam, d in sorted(self.experts.items()):
            if fam != first:
                model.load_adapter(str(d), adapter_name=fam)
        self._names = {fam: ("default" if fam == first else fam) for fam in self.experts}
        self._loaded = True

    def route(self, request: str) -> str:
        if self.oracle:
            fam = self.truth.get(request)
            if fam in self.experts:
                return fam
        return self.router.route(request) if self.router.route(request) in self.experts else sorted(self.experts)[0]

    def complete(self, messages: list[dict[str, str]]):
        self._ensure()
        req = _request(messages)
        fam = self.routes.get(req) or self.route(req)
        self.routes[req] = fam
        self.inner._state["model"].set_adapter(self._names[fam])
        return self.inner.complete(messages)

    def unload(self) -> None:
        self.inner.unload()
