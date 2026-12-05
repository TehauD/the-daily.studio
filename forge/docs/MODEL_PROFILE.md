# Model Profile — understand a model, not just download it

**Look inside → Model Profile**, for a model on this machine or on the Hugging Face Hub (metadata only, no weights downloaded).

| section | source | what you learn |
|---|---|---|
| Architecture | `config.json` (verified) | layers, width, attention (multi-head / grouped-query / multi-query), head size, MLP (gated or plain), positions (rotary share, θ), norm, tied embeddings, sliding-window vs full layers; a block diagram of one token's path |
| Where the parameters are | safetensors headers (exact) or the formula from the config (computed) | embeddings, attention, MLP, norms, output head — and why vocabulary dominates small models |
| Data and method | model card and FORGE's notes on the reproducible families (declared) | training data, recipe, licence, base model — labelled as the publisher's claims |
| Checkpoints | the Hub repository's branches | every published training checkpoint, ordered by stage and step, with one-click download into the checkpoint timeline |

Checked against published sizes: Pythia-160M computes to ≈ 162 M parameters (untied input and output embeddings),
SmolLM2-135M to ≈ 135 M (grouped-query attention, tied embeddings). Exact counts from safetensors headers match the loaded
model in tests.

## Mixture-of-experts models

For MoE configs (OLMoE, Mixtral, Qwen MoE…) the profile shows experts per layer, how many the router activates per token,
shared experts, the router's own parameters, and **active vs total parameters** (exact from safetensors headers when the
weights are local). OLMoE-1B-7B computes to ≈ 6.9 B total and ≈ 1.3 B active per token. An MoE model needs memory for all its
experts — it saves compute per token, not VRAM — so on a 16 GB GPU it is a teacher or an object of study more than a student.

## Reproducible research families

| family | why it is useful | try with FORGE |
|---|---|---|
| **Pythia** (EleutherAI, 70M–12B) | same data in the same order for every size; 154 checkpoints per model | chart a skill across pretraining (History → Checkpoint timeline); distill into an early vs final checkpoint |
| **SmolLM2** (Hugging Face, 135M–1.7B) | tiny, fast, base and Instruct variants | compare base vs Instruct as students; how much distillation closes the gap |
| **OLMo** (AI2) | open data, code, recipes and stage checkpoints | compare FORGE's distillation and DPO arms with the published post-training stages |
| **OLMoE** (AI2) | an open mixture-of-experts model with checkpoints | see active vs total parameters; contrast with FORGE's own specialists + router |

FORGE's notes on these families are short pointers; read each publisher's card for exact datasets, token counts and recipes.
The Hub must be reachable from your machine for Hub look-ups and checkpoint lists (30-second limit, with a clear message).
