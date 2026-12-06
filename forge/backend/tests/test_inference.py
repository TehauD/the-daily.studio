"""Inference plan: the preregistered primary rule, equivalence only by TOST, Holm across the secondary family."""
import numpy as np

from forge.engine import inference as inf


def _c(lo, hi, pg, ps=0.5, mean=None):
    return {"mean": mean if mean is not None else (lo + hi) / 2, "ci_low": lo, "ci_high": hi,
            "sign_flip_groups": {"p": pg}, "sign_flip_seeds": {"p": ps}}


def test_primary_rule_separates_confirmed_suggestive_and_not_shown():
    plan3 = inf.default_plan(0.05, ["teacher_filtered", "shuffled_control"], 3)
    assert not plan3["primary"]["seed_test_required"]
    assert inf.primary_decision(_c(0.03, 0.26, 0.01), plan3, 0.05)["status"] == "confirmed"
    sug = inf.primary_decision(_c(0.028, 0.264, 0.063), plan3, 0.05)           # the evidence run: range above 0, p = 0.063
    assert sug["status"] == "suggestive" and sug["range_above_zero"] and not sug["test_passes"]
    assert inf.primary_decision(_c(-0.05, 0.10, 0.4), plan3, 0.05)["status"] == "not_shown"
    assert inf.primary_decision(_c(-0.2, -0.05, 0.01), plan3, 0.05)["status"] == "negative"
    d = inf.primary_decision(_c(0.02, 0.2, 0.001), plan3, 0.05)
    assert d["status"] == "confirmed" and d["meaningful"] is False                # real, but not shown to reach the minimum gain
    plan6 = inf.default_plan(0.05, ["teacher_filtered"], 6)
    assert inf.primary_decision(_c(0.1, 0.3, 0.001, ps=0.2), plan6, 0.05)["status"] == "suggestive"  # 6 seeds: seed test required
    assert inf.primary_decision(_c(0.1, 0.3, 0.001, ps=0.03), plan6, 0.05)["status"] == "confirmed"


def test_equivalence_needs_a_tight_range_not_just_no_significance():
    rng = np.random.default_rng(0)
    tight = rng.normal(0, 0.02, size=(3, 200))                                   # many groups, small differences
    assert inf.tost(tight, 0.05)["equivalent"]
    noisy = rng.choice([-1.0, 0.0, 1.0], size=(1, 12))                          # few groups, large spread: not significant AND not equivalent
    t = inf.tost(noisy, 0.05)
    assert not t["equivalent"] and t["ci90"][1] - t["ci90"][0] > 0.1


def test_secondary_family_is_holm_corrected_together():
    from types import SimpleNamespace
    rep = {"splits": {"test": {"arms": {"teacher_filtered": {**_c(0.1, 0.3, 0.001), "vs_fewshot": _c(0.01, 0.2, 0.02)},
                                        "quarter_data": _c(0.0, 0.2, 0.03)},
                               "fewshot_vs_base": _c(0.05, 0.2, 0.004)},
                      "ood": {"arms": {"teacher_filtered": _c(-0.02, 0.1, 0.3)}}}}
    study = SimpleNamespace(plan={"arms": ["teacher_filtered", "quarter_data"]})
    fam = inf.secondary_family(rep, study)
    assert set(fam) == {"quarter_data-base", "fewshot-base", "teacher_filtered-fewshot", "teacher_filtered-ood"}
    assert all(v["p_holm"] >= v["p"] for v in fam.values())
    assert fam["fewshot-base"]["supported"] and not fam["quarter_data-base"]["supported"]   # 0.03 × 3 > 0.05 after Holm


def test_equivalence_is_not_claimed_from_too_few_pairs():
    zeros = np.zeros((1, 24))                                                     # 48 tasks, never a disagreement
    assert not inf.tost(zeros, 0.03, discordant=(0, 0, 48))["equivalent"]          # 48 pairs cannot rule out a 3-pt difference
    assert inf.tost(np.zeros((1, 500)), 0.03, discordant=(0, 0, 1000))["equivalent"]  # 1,000 pairs can
    obs_a = [{"seed": s, "task_id": f"t{i}", "success": 1.0 if i < 5 else 0.0} for s in (0, 1) for i in range(10)]
    obs_b = [{"seed": 0, "task_id": f"t{i}", "success": 1.0 if i < 3 else 0.0} for i in range(10)]
    assert inf.discordance(obs_a, obs_b, broadcast_b_seed=0) == (4, 0, 20)
