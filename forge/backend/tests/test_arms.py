"""Arm registry: one definition per arm, consistent with what older plans froze, and complete for every code path."""
import pytest

from forge.engine import arms


def test_legacy_table_matches_frozen_plan_shape():
    t = arms.legacy_table()
    assert t["dpo"]["train"] == {"objective": "dpo", "from_arm": "teacher_filtered"}
    assert t["specialists_oracle"]["train"] == {"objective": "route_oracle", "from_arm": "specialists"}
    assert t["rank4"]["train"] == {"rank": 4, "alpha": 8} and t["shuffled_control"]["data"] == "shuffled_control"


def test_every_arm_is_well_formed():
    roles = {r for r, _, _ in arms.ROLES}
    for k, a in arms.ARMS.items():
        assert a.key == k and a.role in roles and a.trainer in ("lora", "dpo", "experts", "derived")
        assert a.evaluator in ("adapter", "team", "team_oracle") and a.question.endswith("?") and a.label and a.short
        assert all(o in arms.ARMS for o in a.compare + a.requires + a.companions)
        assert (a.trainer == "derived") <= bool(a.from_arm)          # derived arms say what builds them


def test_complete_adds_companions_and_checks_requirements():
    assert arms.complete(["teacher_filtered", "specialists"]) == ["teacher_filtered", "specialists", "specialists_oracle", "specialists_merged"]
    with pytest.raises(ValueError, match="teacher_filtered"):
        arms.complete(["dpo"])
    assert arms.training_order(["specialists_merged", "dpo", "teacher_filtered", "specialists"])[:2] == ["teacher_filtered", "specialists"]
    cat = arms.catalog()
    assert {r["role"] for r in cat["roles"]} == {a["role"] for a in cat["arms"].values()}
