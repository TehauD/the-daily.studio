"""Model profile: understand a model before (and after) you train it — architecture, data, method, checkpoints.

Three kinds of fact, never mixed:
  verified   read from the model's own files: config.json (layout, attention, positions, vocabulary) and, when the weights are
             on this machine, the safetensors headers (exact parameter count per component, by tensor name and shape);
  computed   derived from the config with the standard formulas (parameter breakdown when no weights are local);
  declared   what the publisher says: model-card front matter (licence, datasets, base model) and, for the reproducible
             research families FORGE knows (Pythia, SmolLM2, OLMo), a short summary of what they publish — always to be
             checked against the card.

Checkpoints come from the Hub repository's branches (Pythia: step0 … step143000; OLMo: stage/step branches), so the list is
whatever the publisher actually published. Any revision can be downloaded and charted in History → Checkpoint timeline.
"""
from __future__ import annotations

import json
import re
from pathlib import Path
from typing import Any

# Reproducible research families. "declared" text is a pointer, not a claim FORGE verified: read the linked card.
FAMILIES: dict[str, dict[str, Any]] = {
    "olmoe": {
        "name": "OLMoE (AI2)", "match": r"^allenai/olmoe", "architecture": "Mixture-of-experts OLMo decoder: many small MLP experts per layer, a router picks a few per token",
        "sizes": ["allenai/OLMoE-1B-7B-0125", "allenai/OLMoE-1B-7B-0125-Instruct"],
        "data": "Open pretraining data (the Dolma family) and open post-training data; the card links the exact releases.",
        "method": "Pretrained from scratch as a sparse mixture of experts, then post-trained (see the card and the OLMoE paper).",
        "checkpoints": "Intermediate checkpoints published as repository branches.",
        "study": "Compare its active parameters per token with its total: it is as large in memory as a dense model of its total size, but much cheaper per token. Look at which experts handle which skills.",
        "card": "https://huggingface.co/allenai",
    },
    "pythia": {
        "name": "Pythia (EleutherAI)", "match": r"^eleutherai/pythia-", "architecture": "GPT-NeoX decoder (parallel attention + MLP, rotary positions, LayerNorm)",
        "sizes": ["EleutherAI/pythia-70m", "EleutherAI/pythia-160m", "EleutherAI/pythia-410m", "EleutherAI/pythia-1b", "EleutherAI/pythia-1.4b"],
        "data": "The Pile (a deduplicated variant exists for every size: '-deduped').",
        "method": "Every size was trained on the same data in the same order, so differences come from scale and training time — built for studying how capabilities emerge.",
        "checkpoints": "154 checkpoints per model as branches: step0, log-spaced early steps, then every 1,000 steps to step143000.",
        "study": "Chart a skill across pretraining checkpoints (History → Checkpoint timeline), then distill into an early vs a final checkpoint and compare.",
        "card": "https://huggingface.co/EleutherAI/pythia-160m",
    },
    "smollm2": {
        "name": "SmolLM2 (Hugging Face)", "match": r"^huggingfacetb/smollm2-", "architecture": "Llama-style decoder (gated MLP, rotary positions, RMSNorm)",
        "sizes": ["HuggingFaceTB/SmolLM2-135M", "HuggingFaceTB/SmolLM2-360M", "HuggingFaceTB/SmolLM2-1.7B", "HuggingFaceTB/SmolLM2-360M-Instruct"],
        "data": "Published curated web, code and math mixtures (see the SmolLM2 card and paper for the exact datasets and proportions).",
        "method": "Multi-stage pretraining; the -Instruct variants add supervised fine-tuning and preference tuning (see the card).",
        "checkpoints": "Check the repository's branches and the publisher's collections for intermediate checkpoints.",
        "study": "The smallest sizes train in minutes: compare base vs Instruct as students, and how far distillation closes the gap.",
        "card": "https://huggingface.co/HuggingFaceTB/SmolLM2-360M",
    },
    "olmo": {
        "name": "OLMo (AI2)", "match": r"^allenai/olmo", "architecture": "OLMo decoder (gated MLP, rotary positions, RMSNorm; OLMo 3 mixes sliding-window and full attention)",
        "sizes": ["allenai/Olmo-3-7B-Instruct", "allenai/Olmo-3-1025-7B"],
        "data": "Open pretraining data (the Dolma family) and open post-training data; the card links the exact releases.",
        "method": "Base pretraining and mid-training, then post-training (SFT, preference tuning and RL for the Instruct/Think variants); code and recipes published.",
        "checkpoints": "Intermediate checkpoints are published as repository branches (stage/step names).",
        "study": "Use the published post-training stages as checkpoints, and compare FORGE's distillation and DPO arms with AI2's own recipe.",
        "card": "https://huggingface.co/allenai",
    },
}

GATED_MLP_TYPES = {"llama", "mistral", "mixtral", "qwen2", "qwen3", "olmo", "olmo2", "olmo3", "gemma", "gemma2", "gemma3", "gemma3_text", "phi3", "granite", "smollm3"}


def family(repo: str | None) -> dict[str, Any] | None:
    r = (repo or "").lower()
    for k, f in FAMILIES.items():
        if re.match(f["match"], r):
            return {"id": k, **{x: y for x, y in f.items() if x != "match"}}
    return None


def _g(cfg: dict, *keys: str, default: Any = None) -> Any:
    for k in keys:
        if cfg.get(k) is not None:
            return cfg[k]
    return default


def architecture(cfg: dict[str, Any]) -> dict[str, Any]:
    """Normalised layout from a config.json, across GPT-NeoX, Llama/OLMo/Qwen/SmolLM-style and GPT-2-style configs."""
    c = cfg.get("text_config") or cfg
    mt = c.get("model_type") or cfg.get("model_type")
    h = _g(c, "hidden_size", "n_embd", "d_model")
    L = _g(c, "num_hidden_layers", "n_layer", "num_layers")
    heads = _g(c, "num_attention_heads", "n_head")
    kv = _g(c, "num_key_value_heads", default=heads)
    hd = _g(c, "head_dim", default=(h // heads if h and heads else None))
    inter = _g(c, "intermediate_size", "n_inner", "ffn_dim", default=(4 * h if h else None))
    gated = mt in GATED_MLP_TYPES
    lt = c.get("layer_types")
    if lt is None and c.get("sliding_window") and c.get("use_sliding_window"):
        lt = ["sliding_attention"] * (L or 0)
    E = _g(c, "num_experts", "num_local_experts", "n_routed_experts", "moe_num_experts")
    k = _g(c, "num_experts_per_tok", "moe_top_k", "num_experts_per_token", "top_k")
    moe = {"experts": E, "active": k, "shared": _g(c, "n_shared_experts", "num_shared_experts", default=0),
           "expert_width": _g(c, "moe_intermediate_size", default=inter)} if E and E > 1 else None
    pos = ("rotary" if any(k in c for k in ("rope_theta", "rotary_emb_base", "rotary_pct", "rope_scaling")) or mt in ("gpt_neox", "llama", "olmo", "olmo2", "olmo3", "qwen2", "qwen3")
           else "learned absolute" if mt in ("gpt2",) else "see config")
    return {
        "model_type": mt, "class": (cfg.get("architectures") or [None])[0],
        "hidden": h, "layers": L, "heads": heads, "kv_heads": kv, "head_dim": hd, "intermediate": inter, "vocab": _g(c, "vocab_size"),
        "context": _g(c, "max_position_embeddings", "n_positions", "seq_length"),
        "attention": ("multi-head" if kv == heads else "multi-query" if kv == 1 else f"grouped-query ({heads // kv if kv else '?'} query heads per key/value head)") if heads else None,
        "attention_layers": ({"full": sum(1 for x in lt if "full" in x), "sliding": sum(1 for x in lt if "sliding" in x), "window": c.get("sliding_window"), "pattern": lt[:12]}
                             if lt else {"full": L, "sliding": 0, "window": None, "pattern": None}),
        "positions": pos, "rope_theta": _g(c, "rope_theta", "rotary_emb_base"), "rope_scaling": c.get("rope_scaling"), "rotary_pct": c.get("rotary_pct"),
        "mlp": (f"mixture of {moe['experts']} experts, {moe['active']} active per token" + (f" + {moe['shared']} shared" if moe["shared"] else "") if moe else
                "gated (SwiGLU-style: gate · up → down)" if gated else "plain (up → activation → down)"), "mlp_gated": gated or bool(moe), "moe": moe,
        "activation": _g(c, "hidden_act", "activation_function"),
        "norm": "RMSNorm" if "rms_norm_eps" in c else "LayerNorm" if any(k in c for k in ("layer_norm_eps", "layer_norm_epsilon")) else None,
        "parallel_residual": c.get("use_parallel_residual"), "tied_embeddings": bool(c.get("tie_word_embeddings", cfg.get("tie_word_embeddings", False))),
        "dtype": _g(c, "torch_dtype", "dtype"),
    }


def computed_params(a: dict[str, Any]) -> dict[str, Any] | None:
    """Parameter count per component from the layout (biases and norm weights approximated)."""
    h, L, V, heads, kv, hd, i = a["hidden"], a["layers"], a["vocab"], a["heads"], a["kv_heads"], a["head_dim"], a["intermediate"]
    if not all((h, L, V, heads, hd, i)):
        return None
    kv = kv or heads
    attn = L * (h * heads * hd + 2 * h * kv * hd + heads * hd * h)
    norms = L * 2 * h + h
    emb = V * h
    head = 0 if a["tied_embeddings"] else V * h
    moe = a.get("moe")
    if moe:
        per_expert = 3 * h * (moe["expert_width"] or i)
        experts = L * (moe["experts"] + (moe["shared"] or 0)) * per_expert
        router = L * h * moe["experts"]
        out = _shares({"embeddings": emb, "attention": attn, "mlp": experts, "router": router, "norms": norms, "output head": head}, "computed from config.json")
        out["active_per_token"] = out["total"] - experts + L * ((moe["active"] or 1) + (moe["shared"] or 0)) * per_expert
        return out
    mlp = L * ((3 if a["mlp_gated"] else 2) * h * i)
    return _shares({"embeddings": emb, "attention": attn, "mlp": mlp, "norms": norms, "output head": head}, "computed from config.json")


def _shares(parts: dict[str, int], basis: str) -> dict[str, Any]:
    tot = sum(parts.values())
    return {"total": tot, "basis": basis, "parts": [{"part": k, "params": v, "share": v / tot if tot else 0} for k, v in parts.items()]}


PART = [("router", re.compile(r"(mlp\.gate\.weight|block_sparse_moe\.gate\.|\.router\.)")), ("output head", re.compile(r"(lm_head|embed_out)")), ("embeddings", re.compile(r"(embed_tokens|wte|wpe|embed_in|word_embeddings)")),
        ("norms", re.compile(r"(norm|ln_|layernorm|\.ln\d)")), ("mlp", re.compile(r"(mlp|dense_h_to_4h|dense_4h_to_h|gate_proj|up_proj|down_proj|\.fc\d|c_fc)")),
        ("attention", re.compile(r"(attn|attention|q_proj|k_proj|v_proj|o_proj|query_key_value|c_attn)"))]


def exact_params(model_dir: Path, moe: dict | None = None) -> dict[str, Any] | None:
    """Exact parameter count per component from the safetensors headers (shapes only — no weights are loaded)."""
    files = sorted(Path(model_dir).glob("*.safetensors"))
    if not files:
        return None
    parts = {k: 0 for k, _ in PART} | {"other": 0}
    expert_params = 0
    for f in files:
        with open(f, "rb") as fh:
            n = int.from_bytes(fh.read(8), "little")
            header = json.loads(fh.read(n))
        for name, meta in header.items():
            if name == "__metadata__":
                continue
            numel = 1
            for d in meta.get("shape", []):
                numel *= d
            part = next((k for k, rx in PART if rx.search(name)), "other")
            parts[part] += numel
            if ".experts." in name and "shared" not in name:
                expert_params += numel
    for k in ("other", "router"):
        if not parts[k]:
            parts.pop(k)
    out = _shares(parts, f"exact, from {len(files)} safetensors header(s)")
    if moe and expert_params and moe.get("experts"):
        out["active_per_token"] = out["total"] - expert_params + expert_params * (moe.get("active") or 1) / moe["experts"]
    return out


def checkpoints(repo: str, api: Any | None = None) -> dict[str, Any]:
    """Published revisions (branches) of a Hub repo, ordered by training step where the name carries one."""
    if api is None:
        from huggingface_hub import HfApi
        api = HfApi()
    refs = api.list_repo_refs(repo)
    names = [b.name for b in getattr(refs, "branches", [])]
    rows = []
    for n in names:
        m = re.search(r"step[-_]?(\d+)", n)
        stage = re.sub(r"[-_]?step[-_]?\d+.*$", "", n) or ("main" if n == "main" else "")
        tokens = re.search(r"tokens[-_]?(\d+)([BMK]?)", n, re.I)
        rows.append({"revision": n, "step": int(m.group(1)) if m else None, "stage": stage or None,
                     "tokens": f"{tokens.group(1)}{tokens.group(2).upper()}" if tokens else None})
    rows.sort(key=lambda r: (r["revision"] != "main", r["stage"] or "", r["step"] if r["step"] is not None else -1, r["revision"]))
    stages: dict[str, int] = {}
    for r in rows:
        if r["step"] is not None:
            stages[r["stage"] or "—"] = stages.get(r["stage"] or "—", 0) + 1
    return {"repo": repo, "count": len(rows), "with_steps": sum(1 for r in rows if r["step"] is not None), "stages": stages, "revisions": rows}


def profile_local(model: dict[str, Any]) -> dict[str, Any]:
    """A model registered in FORGE (on this machine)."""
    from forge.analysis.lineage import model_lineage
    d = Path(model["storage_path"]) if model.get("storage_path") else None
    cfg = {}
    if d and (d / "config.json").exists():
        cfg = json.loads((d / "config.json").read_text(encoding="utf-8"))
    a = architecture(cfg) if cfg else None
    lin = model_lineage(d, model["name"]) if d else None
    repo = (lin or {}).get("repo") or model["name"]
    return {"source": "local", "name": model["name"], "repo": repo, "revision": (lin or {}).get("revision"), "path": str(d) if d else None,
            "architecture": a, "params": {"exact": exact_params(d, (a or {}).get("moe")) if d else None, "computed": computed_params(a) if a else None},
            "declared": (lin or {}).get("declared"), "publisher": (lin or {}).get("publisher"), "family": family(repo),
            "honesty": "Architecture and exact parameter counts are read from this model's own files. Data and method are what the publisher "
                       "declares — FORGE does not verify what a model was trained on."}


def profile_hub(info: dict[str, Any]) -> dict[str, Any]:
    """A model on the Hub, from FORGE's metadata-only inspection (config, card, safetensors headers)."""
    cfg = info.get("config") or {}
    a = architecture(cfg) if cfg else None
    card = info.get("card") or {}
    exact = info.get("parameters") or {}
    return {"source": "hub", "name": info["repo_id"], "repo": info["repo_id"], "revision": info.get("revision"), "path": None,
            "architecture": a, "params": {"exact": ({"total": exact["total"], "basis": "exact total from the Hub's safetensors metadata", "parts": []} if exact.get("total") else None),
                                          "computed": computed_params(a) if a else None},
            "declared": {"license": info.get("license"), "datasets": [card["datasets"]] if card.get("datasets") else [], "base_model": [card["base_model"]] if card.get("base_model") else [],
                         "language": [card["language"]] if card.get("language") else [], "has_model_card": bool(card)},
            "download_bytes": info.get("download_bytes"), "checks": info.get("checks"), "family": family(info["repo_id"]),
            "honesty": "Read from the Hub without downloading weights: config, model card and safetensors headers. Data and method are declared by the publisher."}
