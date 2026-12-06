"""Model profile: architecture normalised across families, parameter counts (computed vs exact), checkpoints, declared vs verified."""
from types import SimpleNamespace

import pytest

from forge.analysis import profile as pf

PYTHIA_160M = {"architectures": ["GPTNeoXForCausalLM"], "model_type": "gpt_neox", "hidden_size": 768, "num_hidden_layers": 12, "num_attention_heads": 12,
               "intermediate_size": 3072, "vocab_size": 50304, "max_position_embeddings": 2048, "rotary_pct": 0.25, "rotary_emb_base": 10000,
               "use_parallel_residual": True, "tie_word_embeddings": False, "hidden_act": "gelu", "layer_norm_eps": 1e-5}
SMOLLM2_135M = {"architectures": ["LlamaForCausalLM"], "model_type": "llama", "hidden_size": 576, "num_hidden_layers": 30, "num_attention_heads": 9,
                "num_key_value_heads": 3, "intermediate_size": 1536, "vocab_size": 49152, "max_position_embeddings": 8192, "rope_theta": 100000,
                "tie_word_embeddings": True, "hidden_act": "silu", "rms_norm_eps": 1e-5}


def test_architecture_and_parameter_counts_match_the_published_sizes():
    p = pf.architecture(PYTHIA_160M)
    assert p["attention"] == "multi-head" and p["mlp_gated"] is False and p["norm"] == "LayerNorm" and p["parallel_residual"] is True
    assert p["positions"] == "rotary" and p["rotary_pct"] == 0.25 and not p["tied_embeddings"]
    assert 158e6 < pf.computed_params(p)["total"] < 166e6                       # "160m" (162M with untied input/output embeddings)
    s = pf.architecture(SMOLLM2_135M)
    assert s["attention"].startswith("grouped-query (3 ") and s["mlp_gated"] and s["norm"] == "RMSNorm" and s["tied_embeddings"]
    cp = pf.computed_params(s)
    assert 130e6 < cp["total"] < 140e6 and next(x for x in cp["parts"] if x["part"] == "output head")["params"] == 0


def test_exact_counts_from_safetensors_headers_match_the_model(tmp_path):
    pytest.importorskip("transformers.models.olmo3")
    from transformers import AutoModelForCausalLM

    from tests.tiny_model import build_tiny_olmo3
    d = build_tiny_olmo3(tmp_path / "m", ["hello world tool call"] * 10)
    ex = pf.exact_params(d)
    m = AutoModelForCausalLM.from_pretrained(d, local_files_only=True)
    assert ex["total"] == sum(t.numel() for t in m.state_dict().values() if True) or ex["total"] == sum(p.numel() for p in m.parameters())
    assert {x["part"] for x in ex["parts"]} >= {"embeddings", "attention", "mlp", "norms"}
    prof = pf.profile_local({"name": "allenai/Olmo-3-test", "storage_path": str(d)})
    assert prof["architecture"]["attention_layers"]["sliding"] + prof["architecture"]["attention_layers"]["full"] == prof["architecture"]["layers"]
    assert prof["family"]["id"] == "olmo" and "declares" in prof["honesty"]


def test_checkpoints_sorted_by_stage_and_step():
    br = [SimpleNamespace(name=n) for n in ["step143000", "main", "step1000", "step0", "step512", "stage2-ingredient1-step1000-tokens5B", "stage1-step20000-tokens84B"]]
    out = pf.checkpoints("EleutherAI/pythia-160m", api=SimpleNamespace(list_repo_refs=lambda repo: SimpleNamespace(branches=br)))
    revs = [r["revision"] for r in out["revisions"]]
    assert revs[0] == "main" and revs.index("step0") < revs.index("step512") < revs.index("step1000") < revs.index("step143000")
    assert out["with_steps"] == 6 and out["stages"]["stage1"] == 1
    assert next(r for r in out["revisions"] if r["revision"].startswith("stage1"))["tokens"] == "84B"


def test_family_and_hub_profile_keep_declared_apart():
    assert pf.family("EleutherAI/pythia-1b")["id"] == "pythia" and pf.family("HuggingFaceTB/SmolLM2-360M")["id"] == "smollm2"
    assert pf.family("Qwen/Qwen3-1.7B") is None
    hp = pf.profile_hub({"repo_id": "EleutherAI/pythia-160m", "revision": "abc", "config": PYTHIA_160M, "card": {"datasets": "EleutherAI/pile", "license": "apache-2.0"},
                         "parameters": {"total": 162322944}, "license": "apache-2.0", "download_bytes": 1, "checks": []})
    assert hp["declared"]["datasets"] == ["EleutherAI/pile"] and hp["params"]["exact"]["total"] == 162322944 and hp["family"]["id"] == "pythia"


OLMOE = {"architectures": ["OlmoeForCausalLM"], "model_type": "olmoe", "hidden_size": 2048, "num_hidden_layers": 16, "num_attention_heads": 16,
         "num_key_value_heads": 16, "intermediate_size": 1024, "vocab_size": 50304, "num_experts": 64, "num_experts_per_tok": 8,
         "max_position_embeddings": 4096, "rope_theta": 10000, "rms_norm_eps": 1e-5, "tie_word_embeddings": False}


def test_mixture_of_experts_total_vs_active_parameters():
    a = pf.architecture(OLMOE)
    assert a["moe"] == {"experts": 64, "active": 8, "shared": 0, "expert_width": 1024} and "64 experts, 8 active" in a["mlp"]
    p = pf.computed_params(a)
    assert 6.5e9 < p["total"] < 7.3e9 and 1.0e9 < p["active_per_token"] < 1.6e9          # "1B-7B": ~1.3B active of ~6.9B
    assert any(x["part"] == "router" for x in p["parts"])
    assert pf.family("allenai/OLMoE-1B-7B-0125")["id"] == "olmoe" and pf.family("allenai/Olmo-3-7B-Instruct")["id"] == "olmo"
    assert pf.architecture(PYTHIA_160M)["moe"] is None
