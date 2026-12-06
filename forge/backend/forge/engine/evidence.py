"""Evidence: did the student learn, and can the measurement be trusted?

Everything here is computed from files the study already holds — episodes, analyses, training logs:

- components   per model (untrained, each trained arm, teacher) and split: strict success and its parts — right tool, argument
               accuracy, right final answer, invalid calls — with Wilson 95 % ranges, so a gain can be traced to *what* changed;
- contrasts    each trained arm against the untrained student from the study's own analysis (crossed bootstrap over seeds and
               task groups, sign-flip tests);
- controls     an arm trained on `shuffled_control` data (verified completions moved to other tasks) is a negative control:
               format and tool names without the right pairing. Real learning shows a gain in the real arm, none in the control;
- curves       training loss per step and held-out (dev) loss, per arm and seed;
- seeds        each seed's strict success, to show whether the gain repeats;
- skills       per-skill strict success;
- fixed        tasks the trained student gets right (majority of seeds) and the untrained one gets wrong — open them in Compare.
"""
from __future__ import annotations

import json
from collections import defaultdict
from typing import Any

from forge.engine import statistics as st

PARTS = [("strict_success", "strict success (all right)"), ("tool_selection_correct", "right tool chosen"),
         ("argument_accuracy", "right arguments"), ("answer_correct", "right final answer"), ("invalid", "invalid tool calls (lower is better)")]
from forge.engine import arms as arms_registry  # noqa: E402

CONTROL_ARMS = arms_registry.CONTROL


def _eps(study: Any, arm: str, split: str, seeds: list[int]) -> dict[int, list[dict]]:
    out = {}
    for s in seeds:
        p = study.episode_path(arm, split, s)
        if p.exists():
            out[s] = study.episodes(arm, split, s)
    return out


def _parts(eps: list[dict]) -> dict[str, Any]:
    n = len(eps)
    out: dict[str, Any] = {"n": n}
    for k, _ in PARTS:
        if k == "invalid":
            v = [1.0 if (e["score"].get("invalid_calls") or 0) > 0 else 0.0 for e in eps]
        elif k == "argument_accuracy":
            v = [float(e["score"].get(k) or 0.0) for e in eps]
        else:
            v = [1.0 if e["score"].get(k) else 0.0 for e in eps]
        m = sum(v) / n if n else None
        out[k] = {"rate": m, "ci": list(st.wilson(sum(v), n)) if n and k != "argument_accuracy" else None}
    return out


def evidence(study: Any) -> dict[str, Any]:
    plan = study.plan
    ctl = plan["eval"]["control_seed_broadcast"]
    trained = list(plan["arms"])
    fs = (plan.get("baselines") or {}).get("fewshot") or {}
    models = [("base", "untrained student", [ctl])] + ([("fewshot", f"untrained + {fs['k']} examples in prompt", [ctl])] if fs.get("k") else []) + [(a, (arms_registry.ARMS[a].label if a in arms_registry.ARMS else f"trained · {a}"), plan["seeds"]) for a in trained] \
        + [("teacher", "teacher", [0])]
    reports = {}
    for sp in ("dev", "test"):
        p = study.root / "reports" / f"analysis_{sp}.json"
        if p.exists():
            reports[sp] = json.loads(p.read_text(encoding="utf-8"))
    splits = [sp for sp in ("test", "dev") if any(_eps(study, "base", sp, [ctl]).values())]
    comp: dict[str, dict[str, Any]] = {}
    seeds: dict[str, dict[str, Any]] = {}
    skills: dict[str, dict[str, dict[str, float]]] = {}
    for sp in splits:
        comp[sp], seeds[sp], skills[sp] = {}, {}, defaultdict(dict)
        for arm, label, ss in models:
            by_seed = _eps(study, arm, sp, ss)
            allv = [e for v in by_seed.values() for e in v]
            if not allv:
                continue
            comp[sp][arm] = {"label": label, **_parts(allv)}
            seeds[sp][arm] = {str(s): sum(1 for e in v if e["score"]["strict_success"]) / len(v) for s, v in by_seed.items() if v}
            fam: dict[str, list[int]] = defaultdict(list)
            for e in allv:
                fam[e["family"]].append(int(bool(e["score"]["strict_success"])))
            for f, v in fam.items():
                skills[sp][f][arm] = sum(v) / len(v)
    contrasts: dict[str, dict[str, Any]] = {}
    vs_prompting: dict[str, dict[str, Any]] = {}
    for sp, rep in reports.items():
        sec = rep.get("splits", {}).get(sp, {})
        for arm, c in (sec.get("arms") or {}).items():
            contrasts.setdefault(sp, {})[arm] = _contrast(c)
            if c.get("vs_fewshot"):
                vs_prompting.setdefault(sp, {})[arm] = _contrast(c["vs_fewshot"])
        if sec.get("fewshot_vs_base"):
            vs_prompting.setdefault(sp, {})["fewshot"] = _contrast(sec["fewshot_vs_base"])
    curves: dict[str, list[dict[str, Any]]] = {}
    for arm in trained:
        for s in plan["seeds"]:
            p = study.run_dir(arm, s) / "training.jsonl"
            if not p.exists():
                continue
            rows = [json.loads(x) for x in p.read_text(encoding="utf-8").splitlines() if x.strip()]
            curves.setdefault(arm, []).append({"seed": s, "train": [[r["step"], r["loss"]] for r in rows if "loss" in r],
                                               "heldout": [[r["step"], r["eval_loss"]] for r in rows if "eval_loss" in r]})
    fixed = []
    real = next((a for a in trained if a not in CONTROL_ARMS), None)
    sp0 = splits[0] if splits else None
    if real and sp0:
        b = {e["task_id"]: e for v in _eps(study, "base", sp0, [ctl]).values() for e in v}
        votes: dict[str, list[int]] = defaultdict(list)
        for v in _eps(study, real, sp0, plan["seeds"]).values():
            for e in v:
                votes[e["task_id"]].append(int(bool(e["score"]["strict_success"])))
        for tid, v in sorted(votes.items()):
            if tid in b and not b[tid]["score"]["strict_success"] and sum(v) * 2 > len(v):
                fixed.append({"task_id": tid, "family": b[tid]["family"], "seeds_right": sum(v), "seeds": len(v)})
    from forge.engine import inference as inf
    aplan = {**inf.plan_for(study), "_min_gain": plan.get("min_gain", 0.05)}
    equiv: dict[str, dict[str, Any]] = {}
    for sp, rep in reports.items():
        for arm, c in ((rep.get("splits", {}).get(sp) or {}).get("arms") or {}).items():
            if (c.get("vs_fewshot") or {}).get("equivalence"):
                equiv.setdefault(sp, {})[arm] = c["vs_fewshot"]["equivalence"]
    verdict = _verdict(contrasts, trained, splits, reports, aplan)
    verdict["prompting"] = _prompting(vs_prompting, trained, reports, equiv)
    pw = plan.get("power")
    power = None
    if pw:
        power = {k: pw.get(k) for k in ("design", "assumptions", "min_gain", "power_at_min_gain", "mde_groups", "mde_both", "seed_floor_p", "notes", "alternatives")}
        r = contrasts.get(verdict.get("split") or "", {}).get(verdict.get("real_arm") or "")
        if r and r.get("gain") is not None and pw.get("mde_groups") is not None:
            power["observed_gain"] = r["gain"]
            power["reading"] = ("The observed gain is at or above what this design detects reliably." if r["gain"] >= pw["mde_groups"] else
                                "The observed gain is smaller than what this design detects reliably (80 % power): a non-significant result "
                                "here is weak evidence of no effect. Add task groups or seeds.")
    from forge.engine import forgetting as fg
    fr = fg.report(study)
    return {"study": {"id": plan["study_id"], "name": plan["name"], "sealed": bool(study.state.get("sealed")), "seeds": plan["seeds"],
                      "student": plan["student"]["name"], "arms": trained, "train": {k: plan["train"].get(k) for k in ("lr", "rank", "max_steps", "epochs")}},
            "splits": splits, "parts": [{"key": k, "label": l} for k, l in PARTS], "components": comp, "contrasts": contrasts, "seeds": seeds,
            "skills": {sp: dict(v) for sp, v in skills.items()}, "curves": curves, "fixed": fixed[:12], "fixed_total": len(fixed), "fixed_split": sp0,
            "verdict": verdict, "vs_prompting": vs_prompting, "fewshot": ({"k": fs["k"], **_fewshot_meta(study)} if fs.get("k") else None),
            "questions": _questions(study, reports, plan),
            "arm_meta": {a: {"label": x.label, "short": x.short, "color": x.color, "role": x.role} for a, x in arms_registry.ARMS.items()},
            "inference": {"plan": {k: v for k, v in aplan.items() if k != "_min_gain"},
                          "secondary": (((reports.get("test") or {}).get("inference") or {}).get("secondary")
                                        or (inf.secondary_family(reports["test"], study) if reports.get("test") else {})),
                          "exploratory": aplan["exploratory"]},
            "power": power, "forgetting": fr,
            "honesty": "Strict success on synthetic tasks. A gain confirmed by the preregistered rule, with the negative control flat, shows the student learned "
                       "the skill and that the measurement responds to real learning, not to format alone; a suggestive gain does not. It does not show performance on real requests, "
                       "clinical validity or deployment readiness."}


def _contrast(c: dict) -> dict[str, Any]:
    return {"gain": c.get("mean"), "ci": [c.get("ci_low"), c.get("ci_high")], "arm_rate": c.get("arm_rate"),
            "control_rate": c.get("control_rate"), "p_groups": (c.get("sign_flip_groups") or {}).get("p"),
            "p_seeds": (c.get("sign_flip_seeds") or {}).get("p"), "min_p_seeds": (c.get("sign_flip_seeds") or {}).get("min_attainable_p")}


def _questions(study: Any, reports: dict, plan: dict) -> list[dict[str, Any]]:
    """Every head-to-head comparison the study declared (arm registry), with its result per split, its standing in the
    Holm-corrected secondary family on the final test, and the extra evidence the arm brings (router accuracy, pair mix)."""
    from forge.engine import inference as inf
    fam = (((reports.get("test") or {}).get("inference") or {}).get("secondary")
           or (inf.secondary_family(reports["test"], study) if reports.get("test") else {}))
    out = []
    for arm in plan["arms"]:
        a = arms_registry.ARMS.get(arm)
        if not a:
            continue
        for other in a.compare:
            if other not in plan["arms"]:
                continue
            by_split = {}
            for sp, rep in reports.items():
                c = ((rep.get("splits", {}).get(sp) or {}).get("arms") or {}).get(arm) or {}
                v = (c.get("vs") or {}).get(other) or (c.get("vs_from_arm") if (c.get("vs_from_arm") or {}).get("arm") == other else None)
                if v:
                    by_split[sp] = _contrast(v)
            extras: dict[str, Any] = {}
            if a.extras == "routing":
                extras["routing"] = next((rep.get("routing") for rep in reports.values() if rep.get("routing")), None)
            elif a.extras == "pairs":
                extras["pairs"] = _pairs_meta(study, arm)
            h = fam.get(f"{arm}-{other}")
            out.append({"id": f"{arm}-{other}", "arm": arm, "other": other, "role": a.role, "question": a.question,
                        "title": f"{a.short} vs {arms_registry.ARMS[other].short}", "help": a.help, "results": by_split,
                        "holm": {"p": h["p"], "p_holm": h["p_holm"], "supported": h["supported"]} if h else None, "extras": extras})
    return out


def _pairs_meta(study: Any, arm: str) -> dict[str, Any] | None:
    out: dict[str, Any] = {}
    for d in sorted((study.root / "datasets" / arm).glob("seed*/manifest.json")):
        m = json.loads(d.read_text(encoding="utf-8"))
        out[d.parent.name] = {k: m.get(k) for k in ("pairs", "on_policy", "near_miss", "student_right", "examined")}
    return out or None


def _fewshot_meta(study: Any) -> dict[str, Any]:
    p = study.root / "reports" / "fewshot_examples.json"
    if not p.exists():
        return {}
    m = json.loads(p.read_text(encoding="utf-8"))
    return {"task_ids": m.get("task_ids"), "families": m.get("families"), "sha256": m.get("sha256")}


def _prompting(vs: dict, trained: list[str], reports: dict, eq: dict) -> dict[str, Any] | None:
    """Training vs prompting the untrained student with worked examples — superiority from the Holm family, sameness only by TOST."""
    sp = "test" if "test" in vs else ("dev" if "dev" in vs else None)
    if not sp:
        return None
    c = vs[sp]
    real = trained[0] if trained[0] in c and trained[0] not in CONTROL_ARMS else next((a for a in trained if a not in CONTROL_ARMS and a in c), None)
    where = "the sealed final test" if sp == "test" else "practice (dev) tasks — provisional"
    out: dict[str, Any] = {"split": sp, "arm": real}
    if c.get("fewshot"):
        out["prompting_gain"] = c["fewshot"]["gain"]
    if not real:
        return out
    r = c[real]
    lo, hi = r["ci"]
    e = (eq.get(sp) or {}).get(real) or {}
    holm = ((reports.get("test") or {}).get("inference") or {}).get("secondary", {}).get(f"{real}-fewshot") if sp == "test" else None
    p_adj = holm["p_holm"] if holm else None
    rng = f"{r['gain'] * 100:+.1f} pts (95 % {lo * 100:+.1f} to {hi * 100:+.1f})"
    out |= {"p_holm": p_adj, "equivalence": e or None}
    beats = lo is not None and lo > 0 and (p_adj is None or p_adj < 0.05)
    worse = hi is not None and hi < 0 and (p_adj is None or p_adj < 0.05)
    if beats:
        out |= {"status": "training_beats_prompting", "text": f"Training adds value beyond prompting on {where}: {rng}" + (f", Holm-adjusted p {p_adj:.3f}." if p_adj is not None else ".")}
    elif worse:
        out |= {"status": "prompting_beats_training", "text": f"Prompting with worked examples does better than training on {where}: {rng}."}
    elif e.get("equivalent"):
        out |= {"status": "equivalent", "text": f"Training and prompting are equivalent on {where}: the 90 % range of the difference "
                f"({e['ci90'][0] * 100:+.1f} to {e['ci90'][1] * 100:+.1f} pts) lies within ±{e['margin'] * 100:.1f} pts — the cheaper option is enough."}
    else:
        out |= {"status": "inconclusive", "text": f"Can't tell whether training beats prompting on {where}: {rng}"
                + (f"; not equivalent within ±{e['margin'] * 100:.1f} pts either" if e else "") + ". More seeds or tasks are needed to decide."}
    return out


def _verdict(contrasts: dict, trained: list[str], splits: list[str], reports: dict, plan: dict) -> dict[str, Any]:
    """The study's own preregistered decision rule (forge/engine/inference.py), plus the negative-control validity check."""
    sp = "test" if "test" in contrasts else ("dev" if "dev" in contrasts else None)
    if not sp:
        return {"status": "not_measured", "text": "No analysed results yet: run Evaluate and Analyze."}
    c = contrasts[sp]
    primary = trained[0]
    real = primary if primary in c and primary not in CONTROL_ARMS else next((a for a in trained if a not in CONTROL_ARMS and a in c), None)
    ctl = next((a for a in trained if a in CONTROL_ARMS and a in c), None)
    where = "the sealed final test" if sp == "test" else "practice (dev) tasks — provisional until the final test"
    if not real:
        return {"status": "not_measured", "text": "No trained arm analysed."}
    dec = ((reports.get(sp) or {}).get("inference") or {}).get("primary", {}).get(sp)
    if dec is None:  # analysis written before the inference plan existed: apply the default rule now
        from forge.engine import inference as inf
        rc = (reports.get(sp) or {}).get("splits", {}).get(sp, {}).get("arms", {}).get(real) or {}
        dec = inf.primary_decision(rc, plan, plan.get("_min_gain", 0.05)) if rc else None
    r = c[real]
    rng = f"{r['gain'] * 100:+.1f} pts (95 % {r['ci'][0] * 100:+.1f} to {r['ci'][1] * 100:+.1f})"
    pg = r.get("p_groups")
    out: dict[str, Any] = {"split": sp, "real_arm": real, "control_arm": ctl, "decision": dec, "rule": plan["primary"]["rule"],
                           "rule_retrospective": plan.get("retrospective", False)}
    status = (dec or {}).get("status", "not_shown")
    out["learned"] = status == "confirmed"
    if ctl:
        k = c[ctl]
        ctl_gains = k["ci"][0] is not None and k["ci"][0] > 0 and not (k["ci"][1] is not None and r["ci"][0] is not None and k["ci"][1] < r["ci"][0])
        out |= {"control_flat": not ctl_gains}
        if ctl_gains and status in ("confirmed", "suggestive"):
            return out | {"status": "control_failed", "text": f"Gain on {where} ({rng}), but the negative control also gains "
                          f"({k['gain'] * 100:+.1f} pts): part of the gain may come from format alone. Investigate before trusting it."}
    ctl_txt = " The negative control — same examples, answers shuffled — did not gain." if ctl and out.get("control_flat") else (
              " Add a shuffled_control arm to show the measurement responds to real learning." if not ctl else "")
    mean_txt = "" if not dec else (" The gain clears the preregistered minimum that matters." if dec.get("meaningful") else
                                   f" It is not shown to reach the preregistered minimum of {dec['min_gain'] * 100:.1f} pts.")
    p_txt = f"sign-flip p over task groups {pg:.3g}" if pg is not None else "no group test"
    if status == "confirmed":
        out |= {"status": "learned_and_valid" if ctl else "learned",
                "text": f"Learned — confirmed by the study's preregistered rule on {where}: {rng}, {p_txt}.{mean_txt}{ctl_txt}"}
    elif status == "suggestive":
        why = "the range is above zero but the significance test is not below 0.05" if (dec or {}).get("range_above_zero") else "the test passes but the range includes zero"
        out |= {"status": "suggestive", "text": f"Suggestive, not confirmed, on {where}: {rng}, {p_txt} — {why}. More seeds or task groups would settle it.{ctl_txt}"}
    elif status == "negative":
        out |= {"status": "negative", "text": f"Worse on {where}: the trained student is measurably below the untrained one ({rng})."}
    else:
        out |= {"status": "not_shown", "text": f"No gain shown on {where}: {rng}, {p_txt}."}
    return out
