"""Specialists + router: a transparent router, one adapter per skill, perfect-routing and merged companions, measured like any arm."""
import json

import pytest

from forge.engine.experts import Router
from forge.engine.study import Study, StudyError


def test_router_learns_from_training_requests_only():
    ex = [("What is the unit price of SKU-1?", "lookup"), ("Price of SKU-22 please", "lookup"),
          ("Quote 5 units of SKU-3 with tax", "quote"), ("How much for 12 of SKU-9 including tax", "quote"),
          ("Is SKU-404 in the catalog at all?", "missing"), ("Does item SKU-77 exist?", "missing")]
    r = Router.fit(ex)
    assert r.route("unit price of SKU-5") == "lookup" and r.route("quote 3 units of SKU-8 with tax") == "quote"
    assert set(r.scores("anything")) == {"lookup", "quote", "missing"}


def test_specialists_need_a_generalist_and_bring_their_companions(tmp_path):
    kw = dict(name="x", profile="smoke", device="cpu", teacher={"provider": "lmstudio", "endpoint": "http://127.0.0.1:9/v1", "model": "t"},
              student={"name": "s", "path": "/x"})
    with pytest.raises(StudyError):
        Study.init(tmp_path / "a", arms=["specialists"], **kw)
    s = Study.init(tmp_path / "b", arms=["teacher_filtered", "specialists"], **kw)
    assert s.plan["arms"] == ["teacher_filtered", "specialists", "specialists_oracle", "specialists_merged"]


def test_specialists_end_to_end_on_tiny_olmo3(tmp_path, monkeypatch):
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
    s = Study.init(tmp_path / "studies", name="team", profile="smoke", device="cpu", seeds=[0],
                   teacher={"provider": "lmstudio", "endpoint": "http://127.0.0.1:9/v1", "model": "t"},
                   student={"name": "olmo-tiny", "path": str(olmo)}, arms=["teacher_filtered", "specialists"],
                   train_overrides={"max_steps": 2, "grad_accum": 1, "min_free_vram_mb": 0, "max_seq_len": 4096})
    s.plan["eval"]["max_new_tokens"] = 8
    s.run_stage("collect", emit=lambda e: None, teacher_backend=OracleBackend({t.prompt: t for t in s.tasks()}))
    s.run_stage("build", emit=lambda e: None)
    s.run_stage("train", emit=lambda e: None)
    run = json.loads((s.run_dir("specialists", 0) / "run.json").read_text())
    fams = {t.family for t in s.tasks() if t.split == "train"}
    assert set(run["experts"]) == fams and run["router_accuracy"]["train"]["accuracy"] > 0.5
    assert (s.run_dir("specialists_merged", 0) / "adapter" / "adapter_model.safetensors").exists()
    for st_ in ("evaluate_dev", "analyze_dev"):
        s.run_stage(st_, emit=lambda e: None)
    n_dev = sum(1 for t in s.tasks() if t.split == "dev")
    for arm in ("specialists", "specialists_oracle", "specialists_merged"):
        assert len(s.episodes(arm, "dev", 0)) == n_dev
    rep = s.analyze(("dev",))
    arms = rep["splits"]["dev"]["arms"]
    assert set(arms["specialists"]["vs"]) == {"teacher_filtered"} and set(arms["specialists_oracle"]["vs"]) == {"specialists"}
    assert rep["routing"]["0"]["dev"]["n"] == n_dev
    s.run_stage("seal", emit=lambda e: None, confirm="SEAL")
    seal = json.loads((s.root / "seal.json").read_text())["adapters"]
    assert any(k.startswith("specialists/seed0/") for k in seal) and "specialists/seed0/router" in seal
    (s.root / "reports" / "analysis_dev.json").write_text(json.dumps(rep))
    e = evidence(s)
    qs = {x["id"]: x for x in e["questions"]}
    assert {"specialists-teacher_filtered", "specialists_oracle-specialists", "specialists_merged-specialists"} <= set(qs)
    assert qs["specialists-teacher_filtered"]["results"]["dev"]["gain"] is not None and qs["specialists-teacher_filtered"]["extras"]["routing"]["0"]["dev"]["accuracy"] is not None
