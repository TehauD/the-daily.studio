"""Arm registry: every kind of arm FORGE can put in a study, defined once.

An *arm* is one way of training (or not training) the student inside a study. Each definition says:

  role        what the arm is for — primary (distillation), control (validity check), recipe (an ablation: one factor
              changed), feedback (learns on top of another arm), team (specialists + router and its companions)
  question    the question the arm answers, in plain words (groups the study wizard and Evidence)
  data        which training records it uses (forge.engine.datasets policy)
  trainer     how it is trained: lora | dpo | experts | derived (built by another arm's trainer, nothing to train itself)
  evaluator   how it is evaluated: adapter (one LoRA adapter) | team (router picks an expert) | team_oracle (perfect routing)
  compare     pre-declared head-to-head contrasts with other arms (secondary family, Holm-corrected)
  requires    arms that must be in the same study;  companions  arms added automatically with it
  extras      extra evidence shown with its comparison: routing (router accuracy) | pairs (preference-pair mix)

Training, evaluation, seal hashing, export, analysis, the Evidence page and the wizard all read this table; adding an arm
is one entry here plus, for a new trainer or evaluator, its implementation.
"""
from __future__ import annotations

from dataclasses import asdict, dataclass, field
from typing import Any


@dataclass(frozen=True)
class ArmSpec:
    key: str
    label: str
    short: str
    role: str
    question: str
    data: str = "teacher_filtered"
    train: dict = field(default_factory=dict)
    trainer: str = "lora"
    evaluator: str = "adapter"
    from_arm: str | None = None
    compare: tuple[str, ...] = ()
    requires: tuple[str, ...] = ()
    companions: tuple[str, ...] = ()
    extras: str | None = None
    color: str = "var(--s-tuned)"
    help: str = ""

    @property
    def objective(self) -> str | None:
        return {"lora": None, "dpo": "dpo", "experts": "specialists"}.get(self.trainer) or _DERIVED.get(self.key)


ROLES = [
    ("primary", "Distillation", "the student trained on the teacher's verified examples"),
    ("control", "Controls", "show the measurement responds to real learning"),
    ("recipe", "Which training recipe?", "one factor changed, compared with the distilled arm"),
    ("feedback", "Does feedback help?", "learns on top of the distilled arm"),
    ("team", "A team or one generalist?", "specialists + router, with a perfect-router and a merged companion"),
]

_R = "recipe"
_DERIVED = {"specialists_oracle": "route_oracle", "specialists_merged": "merge"}   # names frozen into older plans
ARMS: dict[str, ArmSpec] = {a.key: a for a in [
    ArmSpec("teacher_filtered", "Distilled (teacher, verified)", "trained", "primary", "Does training on the teacher's verified work help?",
            help="The student trained on the teacher's successful, tool-verified conversations."),
    ArmSpec("shuffled_control", "Negative control (answers shuffled)", "negative control", "control", "Does the score reward real skill, not format?",
            data="shuffled_control", color="var(--ink-3)", help="Same examples, answers moved to other tasks. Must not gain."),
    ArmSpec("teacher_raw", "Teacher, unverified", "teacher raw", _R, "Does verifying the teacher's work matter?", data="teacher_raw", compare=("teacher_filtered",),
            color="var(--cat-4)"),
    ArmSpec("oracle_sft", "Reference solutions", "reference", _R, "Is the teacher as good a source as the reference solutions?", data="oracle_sft",
            compare=("teacher_filtered",), color="var(--cat-1)"),
    ArmSpec("quarter_data", "A quarter of the data", "¼ data", _R, "How much does data quantity matter?", data="quarter_data", compare=("teacher_filtered",),
            color="var(--cat-2)"),
    ArmSpec("last_turn_only", "Last turn only", "last turn", _R, "Does learning the whole tool-use conversation matter?", data="last_turn_only",
            compare=("teacher_filtered",), color="var(--cat-6)"),
    ArmSpec("rank4", "Low rank (r = 4)", "rank 4", _R, "Does a much smaller adapter learn as well?", train={"rank": 4, "alpha": 8}, compare=("teacher_filtered",),
            color="var(--cat-8)"),
    ArmSpec("attention_only", "Attention layers only", "attention only", _R, "Is adapting attention alone enough?",
            train={"target_modules": ["q_proj", "k_proj", "v_proj", "o_proj"]}, compare=("teacher_filtered",), color="var(--cat-7)"),
    ArmSpec("all_token_loss", "Loss on every token", "all-token loss", _R, "Does training on the prompt too help or hurt?", train={"all_token_loss": True},
            compare=("teacher_filtered",), color="var(--cat-5)"),
    ArmSpec("dpo", "Feedback (DPO, after distillation)", "+ feedback (DPO)", "feedback", "Does feedback on its own mistakes help beyond distillation?",
            trainer="dpo", from_arm="teacher_filtered", compare=("teacher_filtered",), requires=("teacher_filtered",), extras="pairs", color="var(--cat-5)",
            help="Continues the distilled adapter on verified preference pairs: the teacher's verified action over the student's own mistake."),
    ArmSpec("specialists", "Team of specialists + router", "team (routed)", "team", "Does a team of specialists beat one generalist?",
            trainer="experts", evaluator="team", compare=("teacher_filtered",), requires=("teacher_filtered",),
            companions=("specialists_oracle", "specialists_merged"), extras="routing", color="var(--cat-3)",
            help="One adapter per skill and a router that picks the expert for each request."),
    ArmSpec("specialists_oracle", "Team with a perfect router", "team (perfect router)", "team", "What do routing mistakes cost?",
            trainer="derived", evaluator="team_oracle", from_arm="specialists", compare=("specialists",), requires=("specialists",), color="var(--cat-4)"),
    ArmSpec("specialists_merged", "Team merged into one adapter", "team merged", "team", "Could one merged adapter replace the router?",
            trainer="derived", from_arm="specialists", compare=("specialists",), requires=("specialists",), color="var(--cat-7)"),
]}
CONTROL = {k for k, a in ARMS.items() if a.role == "control"}


def spec(key: str) -> ArmSpec:
    return ARMS[key]


def legacy_table() -> dict[str, dict[str, Any]]:
    """The {arm: {data, train, compare}} shape frozen into older plans (`arm_overrides`) and read by older code paths."""
    out = {}
    for k, a in ARMS.items():
        train = dict(a.train)
        if a.objective:
            train["objective"] = a.objective
        if a.from_arm:
            train["from_arm"] = a.from_arm
        out[k] = {"data": a.data, "train": train, **({"compare": list(a.compare)} if a.compare else {})}
    return out


def complete(arms: list[str]) -> list[str]:
    """Validate requirements and add companions, keeping the user's order (the first arm stays primary)."""
    out = list(arms)
    for a in list(out):
        for c in ARMS[a].companions:
            if c not in out:
                out.append(c)
    missing = sorted({r for a in out for r in ARMS[a].requires if r not in out})
    if missing:
        need = {r: [a for a in out if r in ARMS[a].requires] for r in missing}
        raise ValueError("; ".join(f"{', '.join(v)} need{'s' if len(v) == 1 else ''} {r} in the same study" for r, v in need.items()))
    return out


def training_order(arms: list[str]) -> list[str]:
    """Arms built on another arm's result train after it."""
    return sorted(arms, key=lambda a: bool(ARMS[a].from_arm))


def catalog() -> dict[str, Any]:
    return {"roles": [{"role": r, "title": t, "about": ab} for r, t, ab in ROLES],
            "arms": {k: {**asdict(a), "objective": a.objective} for k, a in ARMS.items()}}
