"""Preference learning (DPO): verified pairs from the distilled student's own mistakes, a frozen SFT reference, measured like any arm."""
import json

import pytest

from forge.engine.preference import build_pairs
from forge.engine.runtime import Completion
from forge.engine.study import Study, StudyError


class Echo:
    """A 'student' that answers right for some prompts and wrong for others."""
    def __init__(self, right):
        self.right = right

    def complete(self, messages):
        return Completion(self.right.get(messages[-1]["content"], '{"tool": "lookup", "arguments": {"sku": "WRONG"}}'))


def _rec(tid, fam, completion, prompt):
    return {"task_id": tid, "family": fam, "turn": 0, "completion": completion,
            "prompt_messages": [{"role": "system", "content": "s"}, {"role": "user", "content": prompt}]}


def test_pairs_prefer_verified_action_over_students_own_mistake():
    recs = [_rec(f"t{i}", "cat", json.dumps({"tool": "lookup", "arguments": {"sku": f"S{i}"}}), f"q{i}") for i in range(8)]
    right = {"q0": recs[0]["completion"], "q1": recs[1]["completion"]}          # the student already gets two right
    out = build_pairs(recs, Echo(right), seed=0, max_pairs=100)
    on = [p for p in out["pairs"] if p["source"] == "on_policy"]
    near = [p for p in out["pairs"] if p["source"] == "near_miss"]
    assert out["on_policy"] == 6 == len(on) and out["student_right"] == 2
    assert all("WRONG" in p["rejected"] and "WRONG" not in p["chosen"] for p in on)
    assert len(near) <= len(on) and all(p["rejected"] != p["chosen"] for p in near)


def test_dpo_arm_requires_the_distilled_arm(tmp_path):
    with pytest.raises(StudyError):
        Study.init(tmp_path / "s", name="x", profile="smoke", device="cpu", teacher={"provider": "lmstudio", "endpoint": "http://127.0.0.1:9/v1", "model": "t"},
                   student={"name": "s", "path": "/x"}, arms=["dpo"])


def test_dpo_end_to_end_on_tiny_olmo3(tmp_path, monkeypatch):
    pytest.importorskip("peft")
    pytest.importorskip("transformers.models.olmo3")
    monkeypatch.setenv("FORGE_ALLOW_CPU", "1")
    monkeypatch.setenv("FORGE_ISOLATE_RUNS", "0")
    from forge.engine.evidence import evidence
    from forge.engine.runtime import OracleBackend
    from forge.engine.tasks import SYSTEM_PROMPT, TaskSetSpec, generate_taskset
    from tests.tiny_model import build_tiny_olmo3
    tasks = generate_taskset(TaskSetSpec(groups_per_family=3))
    olmo = build_tiny_olmo3(tmp_path / "olmo", [SYSTEM_PROMPT] + [t.prompt for t in tasks] + [json.dumps(c) for t in tasks for c in t.reference_calls])
    s = Study.init(tmp_path / "studies", name="dpo", profile="smoke", device="cpu", seeds=[0],
                   teacher={"provider": "lmstudio", "endpoint": "http://127.0.0.1:9/v1", "model": "t"},
                   student={"name": "olmo-tiny", "path": str(olmo)}, arms=["dpo", "teacher_filtered"],
                   train_overrides={"max_steps": 2, "grad_accum": 1, "min_free_vram_mb": 0, "max_seq_len": 4096})
    s.plan["eval"]["max_new_tokens"] = 16
    s.run_stage("collect", emit=lambda e: None, teacher_backend=OracleBackend({t.prompt: t for t in s.tasks()}))
    s.run_stage("build", emit=lambda e: None)
    events = []
    s.run_stage("train", emit=events.append)                            # dpo listed first, still trained after its source
    rep = json.loads((s.run_dir("dpo", 0) / "run.json").read_text())
    assert rep["objective"] == "dpo" and rep["from_arm"] == "teacher_filtered" and rep["global_step"] >= 1
    assert rep["pairs"]["pairs"] >= 1 and rep["pairs"]["on_policy"] >= 1
    assert rep["sft_adapter_sha256"] == json.loads((s.run_dir("teacher_filtered", 0) / "run.json").read_text())["adapter_sha256"]
    rows = [json.loads(x) for x in (s.run_dir("dpo", 0) / "training.jsonl").read_text().splitlines()]
    assert rows and {"loss", "pref_accuracy", "reward_margin"} <= set(rows[0])
    pairs = [json.loads(x) for x in (s.root / "datasets" / "dpo" / "seed0" / "pairs.jsonl").read_text().splitlines()]
    train_ids = {t.task_id for t in s.tasks() if t.split == "train"}
    assert {p["task_id"] for p in pairs} <= train_ids                        # training split only
    for st_ in ("evaluate_dev", "analyze_dev"):
        s.run_stage(st_, emit=lambda e: None)
    rep_dev = s.analyze(("dev",))
    c = rep_dev["splits"]["dev"]["arms"]["dpo"]
    assert c["vs"]["teacher_filtered"]["mean"] is not None
    (s.root / "reports" / "analysis_dev.json").write_text(json.dumps(rep_dev))
    e = evidence(s)
    q = next(x for x in e["questions"] if x["id"] == "dpo-teacher_filtered")
    assert q["results"]["dev"]["gain"] is not None and q["extras"]["pairs"]["seed0"]["pairs"] >= 1
