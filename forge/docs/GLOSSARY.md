# Glossary — one word for one thing

FORGE uses these words the same way everywhere (app, docs, reports). The app shows the same definitions on hover.

| word | meaning | not to be confused with |
|---|---|---|
| **teacher** | the large model whose verified work becomes the examples | — |
| **student** | the small model being trained; runs on this machine | — |
| **study** | one frozen, hashed experiment: models, tasks, arms, seeds, settings, power analysis | a project (a study belongs to one) |
| **arm** | one way of training inside a study: `teacher_filtered` (distilled), `shuffled_control` (negative control), `dpo` (distillation + feedback), ablations | a variant |
| **seed** | a repeat of the same arm with different randomness | — |
| **run** | one arm × one seed; produces one **adapter** | — |
| **adapter** | the LoRA file of learned changes; the base model is never modified | — |
| **untrained student** | the base student measured on the same tasks (`base` in files) | the prompting baseline |
| **prompting baseline** | the untrained student shown k worked examples (`fewshot` arm in files) | — |
| **negative control** | the arm trained on shuffled answers; must not gain | — |
| **specialists** | one adapter per skill on the same base, chosen per request by a **router** | a mixture-of-experts model |
| **mixture of experts (MoE)** | a model architecture whose layers contain many MLP experts, a few active per token | specialists |
| **variant** | a changed copy of a trained student: quantized (Ship) or merged/scaled/trimmed (Weight Lab) | an arm; a checkpoint |
| **checkpoint** | a saved point in a model's *own* pretraining, published by its makers (e.g. Pythia `step1000`) | a training snapshot of an adapter |
| **practice tasks (dev)** | held-out tasks used while building | the final test |
| **final test (test)** | held-out tasks used once, after **SEAL** | — |
| **strict success** | right tool, right arguments, right final answer, no invalid calls | — |
| **gain** | trained − comparison strict success, with its 95 % range | — |
| **power / detectable gain** | the smallest gain the design finds 80 % of the time; frozen before training | — |
| **task pack** | a use case as data, for a colleague (Share) | a bundle |
| **reproducibility bundle** | a study's raw results and analyses, for a reviewer to recompute (Share) | a release bundle |
| **release bundle** | model card, reports and the recorded decision, for the people deciding (built in Governance, listed in Share) | — |
