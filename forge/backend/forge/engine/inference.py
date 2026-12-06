"""Inference plan: which comparison answers the study's question, which are corrected for multiplicity, which are exploratory —
and what each result is allowed to claim.

Frozen with the plan at creation (plan["analysis_plan"]); studies created before it get the same default plan, labelled as
applied retrospectively.

  primary      one contrast: the first arm − the untrained student, on the sealed final test (practice results are labelled
               provisional). Decision rule (fixed in advance):
                 confirmed    95 % crossed-bootstrap range above 0 AND sign-flip over task groups p < α
                              (and over seeds p < α when the seed count can reach it — S ≥ 6; otherwise reported, not required)
                 suggestive   exactly one of the two holds (the range and the test disagree)
                 not shown    neither holds;   negative: the whole range is below 0
               "meaningful" additionally requires the range's lower end ≥ the preregistered minimum gain.
  validity     the negative control: must NOT gain. Reported uncorrected (a failed check is never hidden by a correction).
  secondary    every other pre-declared contrast on the final test (other arms, prompting baseline, training vs prompting,
               feedback vs distillation, out-of-distribution, regression). Holm-corrected together; a secondary result is
               "supported" only if its Holm-adjusted p < α and its range excludes 0.
  equivalence  "no difference" is never inferred from a non-significant test. Two things are called equivalent only when
               the 90 % range of their difference lies inside ±margin (TOST at α = 0.05), margins fixed in advance:
               training vs prompting (the preregistered minimum gain) and a quantized variant vs the original (3 pts).
  exploratory  everything else: per-skill results, practice-task contrasts, Weight Lab variants, checkpoints, forgetting,
               benches. Shown with ranges, never with a pass/fail claim.
"""
from __future__ import annotations

from typing import Any

import numpy as np

ALPHA = 0.05
QUANT_MARGIN = 0.03
VERSION = "forge-inference-1"


def default_plan(min_gain: float, arms: list[str], seeds: int) -> dict[str, Any]:
    from forge.engine import arms as reg
    primary = arms[0]
    known = [a for a in arms if a in reg.ARMS]
    sec = [f"{a} − untrained" for a in known[1:] if reg.ARMS[a].role != "control"]
    sec += [f"{a} − {o} ({reg.ARMS[a].question})" for a in known for o in reg.ARMS[a].compare if o in arms]
    sec += ["prompting − untrained", f"{primary} − prompting", f"{primary} − untrained (out-of-distribution)", f"{primary} − untrained (regression tasks)"]
    return {
        "version": VERSION, "alpha": ALPHA,
        "primary": {"contrast": f"{primary} − untrained student", "split": "test",
                    "rule": "confirmed when the 95 % crossed-bootstrap range is above 0 and the sign-flip test over task groups gives p < α"
                            + ("; the seed-level test must also give p < α" if seeds >= 6 else "; the seed-level test is reported (fewer than 6 seeds cannot reach p < 0.05)"),
                    "seed_test_required": seeds >= 6, "meaningful_if": f"lower end of the range ≥ {min_gain * 100:.1f} pts (preregistered minimum gain)"},
        "validity": ["shuffled_control − untrained must not gain (reported uncorrected)"],
        "secondary": {"contrasts": sec, "correction": "Holm across all secondary contrasts on the final test",
                      "supported_if": "Holm-adjusted p < α and the 95 % range excludes 0"},
        "equivalence": {"method": "TOST: the 90 % range of the difference lies inside ±margin",
                        "margins": {"training_vs_prompting": min_gain, "quantized_vs_original": QUANT_MARGIN}},
        "exploratory": ["per-skill results", "practice-task (dev) contrasts", "Weight Lab variants", "checkpoints", "forgetting check", "benches"],
    }


def plan_for(study: Any) -> dict[str, Any]:
    p = study.plan.get("analysis_plan")
    if p:
        return {**p, "retrospective": False}
    return {**default_plan(study.plan.get("min_gain", 0.05), study.plan["arms"], len(study.plan["seeds"])), "retrospective": True}


def tost(D: np.ndarray, margin: float, n_boot: int = 10000, seed: int = 0, discordant: tuple[int, int, int] | None = None) -> dict[str, Any]:
    """Equivalence by two one-sided tests (α = 0.05 each): the 90 % range of the mean difference must lie inside ±margin.

    The range is the crossed bootstrap (seeds × groups), widened when needed by an exact-style bound from the paired
    disagreements: with b tasks only the first gets right and c only the second, out of n pairs, the difference cannot be
    shown to be above −Wilson⁺(c/n) or below +Wilson⁺(b/n) (one-sided 95 %). This stops a bootstrap that collapses to [0, 0]
    — e.g. no disagreement on a handful of tasks, or both at 0 % — from claiming equivalence the sample cannot support.
    """
    from forge.engine.statistics import crossed_bootstrap, wilson
    D = np.atleast_2d(np.asarray(D, dtype=float))
    b = crossed_bootstrap(D, n_boot=n_boot, seed=seed, level=0.90)
    lo, hi = b["ci_low"], b["ci_high"]
    floor = None
    if discordant and discordant[2] > 0:
        bb, cc, n = discordant
        floor = [-wilson(cc, n, z=1.6449)[1], wilson(bb, n, z=1.6449)[1]]
        lo, hi = min(lo, floor[0]), max(hi, floor[1])
    return {"margin": margin, "ci90": [lo, hi], "mean": b["mean"], "equivalent": bool(lo > -margin and hi < margin),
            "non_inferior": bool(lo > -margin), "bootstrap_ci90": [b["ci_low"], b["ci_high"]], "discordance_bound": floor,
            "pairs": discordant[2] if discordant else None,
            "method": "TOST: 90 % crossed bootstrap range (seeds × groups), widened by a Wilson bound on paired disagreements"}


def discordance(a_obs: list[dict], b_obs: list[dict], broadcast_b_seed: int | None = None) -> tuple[int, int, int]:
    """(only-a right, only-b right, pairs) over (seed, task) pairs; b may be measured once and broadcast across a's seeds."""
    bi = {(o["seed"], o["task_id"]): o["success"] for o in b_obs}
    only_a = only_b = n = 0
    for o in a_obs:
        k = (broadcast_b_seed if broadcast_b_seed is not None else o["seed"], o["task_id"])
        if k in bi:
            n += 1
            only_a += int(o["success"] and not bi[k])
            only_b += int(bi[k] and not o["success"])
    return only_a, only_b, n


def primary_decision(c: dict[str, Any], plan: dict[str, Any], min_gain: float) -> dict[str, Any]:
    a = plan["alpha"]
    lo, hi = c.get("ci_low"), c.get("ci_high")
    pg = (c.get("sign_flip_groups") or {}).get("p")
    ps = (c.get("sign_flip_seeds") or {}).get("p")
    range_ok = lo is not None and lo > 0
    test_ok = pg is not None and pg < a and (not plan["primary"].get("seed_test_required") or (ps is not None and ps < a))
    if range_ok and test_ok:
        status = "confirmed"
    elif hi is not None and hi < 0:
        status = "negative"
    elif range_ok or test_ok:
        status = "suggestive"
    else:
        status = "not_shown"
    return {"status": status, "range_above_zero": range_ok, "test_passes": test_ok, "p_groups": pg, "p_seeds": ps,
            "meaningful": bool(lo is not None and lo >= min_gain), "min_gain": min_gain}


def secondary_family(report: dict[str, Any], study: Any) -> dict[str, dict[str, Any]]:
    """All secondary contrasts on the final test, with raw and Holm-adjusted p (one family)."""
    from forge.engine.statistics import holm
    sec = report.get("splits", {}).get("test") or {}
    arms = sec.get("arms") or {}
    primary = study.plan["arms"][0]
    rows: dict[str, dict[str, Any]] = {}

    def add(key: str, label: str, c: dict | None) -> None:
        if c and (c.get("sign_flip_groups") or {}).get("p") is not None:
            rows[key] = {"label": label, "mean": c.get("mean"), "ci": [c.get("ci_low"), c.get("ci_high")], "p": c["sign_flip_groups"]["p"]}

    for a, c in arms.items():
        if a not in (primary, "shuffled_control"):
            add(f"{a}-base", f"{a} − untrained", c)
        for other, vc in (c.get("vs") or {}).items():
            add(f"{a}-{other}", f"{a} − {other}", vc)
        if c.get("vs_from_arm"):
            add(f"{a}-{c['vs_from_arm']['arm']}", f"{a} − {c['vs_from_arm']['arm']}", c["vs_from_arm"])
    add("fewshot-base", "prompting − untrained", sec.get("fewshot_vs_base"))
    add(f"{primary}-fewshot", f"{primary} − prompting", (arms.get(primary) or {}).get("vs_fewshot"))
    for sp, lab in (("ood", "out-of-distribution"), ("regression", "regression tasks")):
        add(f"{primary}-{sp}", f"{primary} − untrained ({lab})", ((report.get("splits", {}).get(sp) or {}).get("arms") or {}).get(primary))
    adj = holm({k: v["p"] for k, v in rows.items()}) if rows else {}
    for k, v in rows.items():
        v["p_holm"] = adj[k]
        lo, hi = v["ci"]
        v["supported"] = bool(adj[k] < ALPHA and lo is not None and (lo > 0 or (hi is not None and hi < 0)))
    return rows
