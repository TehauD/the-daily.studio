# Preference learning (DPO) — how does feedback change behaviour?

Arm **`dpo`** (Experiment Studio → arms → *feedback (DPO, after distillation)*) continues the distilled (`teacher_filtered`)
adapter of the same seed with Direct Preference Optimization, then is measured like every arm. Evidence adds a section,
*Did feedback help?*, with the gain of feedback over distillation alone (same seeds, same tasks).

## Where the feedback comes from — verified, not judged

After distillation, the student answers every training prompt itself (training split only). For each assistant turn:

| pair part | source |
|---|---|
| chosen | the teacher's action that passed FORGE's tool-replay verification |
| rejected | **on-policy**: the distilled student's own action, when it differs from the verified one (its real mistakes) |
| rejected (fallback) | **near-miss**: a well-formed action for another task of the same skill and turn — only where the student was already right; capped at the number of on-policy pairs |

No reward model and no LLM judge: "better" means *verified by re-running the tools*. Pairs, their sources and hashes are in
`datasets/dpo/seed<n>/pairs.jsonl` and `manifest.json`; pairs that cannot be tokenized within the study's max sequence length
are excluded and counted.

## Objective

L = −log σ(β · [(log π(y⁺|x) − log π_ref(y⁺|x)) − (log π(y⁻|x) − log π_ref(y⁻|x))]), β = 0.1, log-probabilities summed over
completion tokens. The reference π_ref is the distilled model, computed once before training and frozen; the trained adapter
starts from the same weights. Defaults: lr 5e-5, 1 epoch, cosine schedule with warm-up, gradient clipping 1.0; the study's
gradient accumulation and step cap apply. Logged per step: loss, preference accuracy, reward margin, chosen log-prob shift
(`training.jsonl`). Base weights are hash-checked before and after, as for every arm.

## Reading the result

- **Feedback vs distillation**: the DPO arm against the adapter it started from — the honest question.
- **Few on-policy pairs** means the distilled student was already right on most training prompts: there is little to learn
  from feedback, and the gain is expected to be small.
- Tested end to end on a tiny OLMo 3-architecture stand-in (wiring). Not yet measured on a real model.
