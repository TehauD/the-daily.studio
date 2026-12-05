# A team of specialists, or one generalist? (specialists + router)

Add the **specialists** arm in Experiment Studio (it needs `teacher_filtered`, the generalist, in the same study). FORGE then:

1. trains **one adapter per skill**, each only on that skill's teacher-verified training records, with the study's settings;
2. fits a **router** on the training requests: multinomial naive Bayes over the request's words and word pairs — transparent,
   deterministic, CPU-only, milliseconds per request;
3. adds two companion arms automatically:
   - `specialists_oracle` — the same experts with a **perfect router** (the true skill): the upper bound;
   - `specialists_merged` — the experts' weight changes **averaged exactly into one adapter** (Weight Lab merge).

All experts share the base model; adapters are switched per request (a few MB each), so the team fits the same GPU as one
model. vLLM can serve many adapters on one base at once.

## What it answers (pre-declared secondary contrasts, Holm-corrected on the final test)

| contrast | question |
|---|---|
| specialists − teacher_filtered | does splitting the work pay off? |
| specialists_oracle − specialists | what do routing mistakes cost? (large → improve the router, not the experts) |
| specialists_merged − specialists | could one merged adapter replace the router? |

Plus router accuracy per split (with the confusion between skills). Evidence → *A team of specialists, or one generalist?*

## Practical notes

- Each expert sees only its skill's data, so total training compute is about the same as one generalist; a step cap
  (`max_steps`) applies to each expert.
- SEAL hashes every expert and the router. Export (one merged model for GGUF) uses the first single-adapter arm; a routed
  team is served as base + adapters, not merged.
- Tested end to end on a tiny OLMo 3-architecture stand-in (training, routing, evaluation, analysis, seal). Not yet measured
  on a real model: whether a team beats a generalist is exactly what the study is for.
