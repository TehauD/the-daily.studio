# FORGE changelog

## 0.36.0 — One arm registry; generated questions; feature freeze
No new capability. Structural pass so new designs stop adding special cases.
- **Arm registry** (`forge/engine/arms.py`): every arm defined once — role, question, data, trainer (lora / dpo / experts /
  derived), evaluator (adapter / team / team_oracle), comparisons, requirements, companions, label, colour. The study engine
  (training order and dispatch, evaluation, seal hashing, export), the analysis's head-to-head contrasts, the inference plan's
  secondary family and the Evidence page read it; the per-arm branches in those places are gone. Frozen plans keep working
  (their `arm_overrides` shape is derived from the registry unchanged; tests/test_arms.py checks it). Recipe ablations now
  declare their comparison with the distilled arm, so it is analysed and Holm-corrected like every other question.
- **Evidence → "Other questions this study asked"**: one card per declared comparison (question, result, Holm standing,
  router accuracy or feedback-pair mix where relevant), generated from the registry — replacing the separate DPO and team
  panels. The four-tile answer at the top is unchanged.
- **Study wizard**: arms grouped by the question they answer (distillation, controls, which recipe, feedback, team), with
  plain labels; companions are listed as added automatically.
- **Feature freeze** until a real pilot has run on the target hardware.

## 0.35.0 — Specialists + router, and mixture-of-experts readouts
- **Specialists + router** (arm `specialists`, needs `teacher_filtered`): one adapter per skill trained on that skill's
  verified records, plus a transparent router (multinomial naive Bayes on the request's words and word pairs, fitted on
  training requests only). Two companion arms are added automatically: `specialists_oracle` (perfect routing — the upper
  bound) and `specialists_merged` (the experts' changes averaged exactly into one adapter). Pre-declared secondary contrasts,
  Holm-corrected: team vs generalist, perfect vs real router (cost of routing mistakes), merged vs routed. Router accuracy
  per split. SEAL hashes every expert and the router; bundles include them. Evidence → *A team of specialists, or one
  generalist?* docs/SPECIALISTS.md. Tested end to end on a tiny stand-in; not yet measured on a real model.
- **Mixture-of-experts readouts** (Model Profile): experts per layer, active per token, shared experts, router parameters,
  and active vs total parameters (OLMoE-1B-7B: ≈ 6.9 B total, ≈ 1.3 B active — matches its name); OLMoE family preset.
  An MoE model needs memory for every expert: it saves compute, not VRAM.
- Wiring run in the app (CPU, mock teacher, tiny stand-in, 2 seeds): collect → train 2 × (generalist + 3 experts + merge) →
  practice evaluation → analysis → stopped at the seal. Router accuracy 100 % on training requests, 67 % on practice and test
  — the catalog's "missing item" requests are worded like "look up an item" (the difference is whether the item exists), a
  real limit of routing by words that the perfect-router comparison exists to measure. No learning at 30 steps (all 0 %).
- Accessibility: locked Pipeline phases are no longer faded (the fade pushed their number below AA contrast).

## 0.34.0 — Research-grade inference: preregistered verdict, equivalence tests, multiplicity
- **The verdict follows the study's preregistered decision rule.** New studies freeze an analysis plan (`plan.analysis_plan`;
  older studies get the same default, labelled retrospective). Primary contrast (first arm − untrained, final test):
  *confirmed* only when the 95 % range is above 0 **and** the sign-flip test over task groups gives p < 0.05 (and over seeds
  with ≥ 6 seeds); *suggestive* when they disagree; *not shown*; *negative*; plus whether it reaches the preregistered minimum
  gain. Previously "learned" needed only the range above 0.
  **Correction:** the evidence run in docs/EVIDENCE.md (+13.2 pts, p = 0.063) was reported as `learned_and_valid`; it is
  *suggestive, not confirmed*. The negative-control result stands.
- **Equivalence is tested, never inferred from "not significant".** TOST with margins fixed in advance — training vs
  prompting (the minimum gain) and quantized variant vs original (±3 pts) — using the 90 % bootstrap range widened by a Wilson
  bound on paired disagreements, so a small sample with no disagreements cannot claim equivalence. The prompting tile now
  says *training adds value / equivalent / prompting does better / can't tell yet*; the Quantization Lab calls a variant
  equivalent only on a passed TOST and states the tightest margin the study's size allows (48 tasks: ±5.3 pts).
- **Multiplicity**: every comparison is labelled primary, validity check, secondary (Holm-corrected together across the
  final test) or exploratory (ranges only). Evidence shows the full table under *How each comparison is judged*.
- Tests: tests/test_inference.py (rule outcomes, seed requirement, Holm family, equivalence needs enough pairs). docs/RIGOR.md §4.

## 0.33.0 — Consolidation: one place for each job, one way to run, one vocabulary
No new capability; everything that existed is still there, in fewer places.
- **Navigation**: 30 sidebar pages → 19 (15 in Simple mode). Overlapping pages became tabs of one place, each keeping its
  address so links, Pipeline steps and handoffs still work:
  - **Models** (Set up): On this machine (was Model Observatory) · Find on the Hub (Model Hub) · Profile;
  - **Evidence** (Did it work?): The answer · Compare · History · Detailed analysis (Evaluation Lab) · Transcripts
    (Trajectory Explorer) · Knowledge graph — the last three in Expert mode;
  - **Ship** (Make it smaller & ship): Make it smaller (Quantization Lab) · Export & LM Studio (Model Factory);
  - **Experiment Studio**: Studies · Training data (Dataset Factory) · Training runs (Training Lab);
  - **Learn**: Learning paths · Guide.
  Page labels follow the six groups (Build it · Did it work? · Look inside · Make it smaller & ship · Share & decide · Set up).
- **Share owns every outgoing file**, grouped by who it is for: task packs (a colleague), reproducibility bundles (a reviewer),
  release bundles (the people deciding; built in Governance with the decision). Removed the duplicates in History and
  Agent Studio (Agent Studio now links to Share).
- **One way to run the protocol**: `validate.py`/`validate.ps1` gain `--profile quick` (= Quick look), `--no-seal` (practice
  results only, final test untouched), `--list-models`, `--epochs`; profiles match the wizard presets. `skill_check.py` /
  `skill-check.ps1` forward to it (old options translated). The in-app *Run everything that's left* runs the same steps.
  Shared API client: `scripts/forge_client.py`.
- **One vocabulary**: docs/GLOSSARY.md and the in-app hover glossary define arm, seed, run, variant, checkpoint, control,
  prompting baseline, power, feedback (DPO), task pack, reproducibility and release bundle; the Quantization Lab now says
  *variant* throughout.
- **Docs**: docs/HANDBOOK.md maps every doc to the step in the app; README gains a *Where things are* table;
  SKILL_CHECK.md marked retired.

## 0.32.0 — Preference learning (DPO) and Model Profile
- **Preference learning**: new arm `dpo` continues the distilled adapter with DPO on *verified* preference pairs — the
  teacher's tool-replay-verified action preferred over the distilled student's own wrong attempt on the same training prompt
  (near-miss fallback only where the student was already right, capped). Reference = the distilled model, log-probs frozen
  before training. Logged: loss, preference accuracy, reward margin. Evidence: *Did feedback help?* — DPO vs distillation
  alone, with the pair mix. Requires `teacher_filtered` in the study; trains after it. docs/PREFERENCE.md. Tested end to end
  on a tiny OLMo 3-architecture stand-in (pairs from the training split only).
- **Model Profile** (Look inside): architecture from config.json with a block diagram; parameters per component, exact from
  safetensors headers or computed (Pythia-160M ≈ 162 M, SmolLM2-135M ≈ 135 M — matches); declared data and method kept apart
  from verified facts; reproducible-family notes and presets for Pythia, SmolLM2 and OLMo; published checkpoints listed from
  the Hub's branches (ordered by stage and step) with one-click download into the checkpoint timeline. Hub calls time out
  after 30 s with a clear message. docs/MODEL_PROFILE.md.
- Accessibility: loading placeholders on History, Pipeline and Compare carried an `aria-label` without a role (caught by the
  audit while History loaded); they are now `role="status"`. Audit covers Model Profile: 0 issues in both themes.

## 0.31.1 — Fix: a 7B student was refused on a 16 GB GPU
- **Pair-check no longer fails a student that fits with a 4-bit base.** It only ever estimated 16-bit training, so OLMo 3 7B
  (≈ 21+ GB in 16-bit) failed `student_vram_lora_bf16` on a 16 GB card and *Create study* was refused — although FORGE trains
  such students on a 4-bit base (QLoRA, ≈ 10 GB). The pair-check now estimates 16-bit first, then 4-bit; when only 4-bit fits it
  passes with an explanation and new studies **turn the 4-bit base on automatically** (unless you set it yourself). It fails
  only when even 4-bit does not fit, and then says to choose a smaller student. Uses the GPU's real memory when nvidia-smi
  reports it (16 GB assumed otherwise). Test: 7B on 16 GB → 4-bit route; on 24 GB → 16-bit; 32B on 16 GB → fail.
- **"Failed to fetch" explained**: when the FORGE server does not answer (window closed, crashed, restarting), the app now
  says so and what to do, instead of the browser's bare message.

## 0.31.0 — UX pass: answer first, one path, plain words
- **Evidence answers first**: four tiles — *Did it learn? · Better than just prompting? · Could this study tell? · What did it
  cost?* — each a plain verdict with one number and a line of explanation, linking to its evidence below. Details (parts,
  curves, seeds, skills, fixed tasks) fold away in Simple mode; p-values, the prompting table and design alternatives are
  Expert-mode. Older studies say plainly what was not measured.
- **Pipeline is the spine**: ten phases with a new *Evidence & checks* phase (verdict, control, prompting baseline, power,
  forgetting; warns when no gain is shown, the control gains, prompting wins or language is lost); *Make it smaller & ship*
  counts quantized variants and routes to the Quantization Lab; *Govern, share & decide* counts reproducibility bundles.
  Next steps that start a job run **in place** with their live log.
- **Run everything that's left** (Pipeline): the validation kit inside the app — one resumable job (`autopilot`) runs the
  remaining stages, the forgetting check, optional quantization and a verified bundle, with a live checklist. It stops
  before SEAL unless you type SEAL, and says so. `POST /api/studies/{id}/autopilot`; tested stop-at-seal and resume.
- **Navigation by question**: Build it · Did it work? · Look inside · Make it smaller & ship · Share & decide · Set up.
  Simple mode shows 20 pages in six groups (was 22 in four); Evaluation Lab, Bench Lab, Distillation Lens and Weight Lab move to Expert.
  New **Share** page: reproducibility bundles and task-pack install in one place.
- **Study wizard presets**: *Quick look* (1 seed), *Pilot* (3 seeds, negative control, prompting baseline — the new
  default), *Publishable* (6 seeds, control, baseline; eligible for the review gate). The control arm is labelled as such.
- **Quantization Lab**: a plain answer first (*smallest version that behaves like the original* — ≥ 95 % same verdicts, no
  measurable drop), methods behind a runtime switch (FORGE / LM Studio / vLLM), *How to make it* steps inline, **Find running
  models** lists what LM Studio or vLLM is serving (`GET …/quant/served-models`, loopback only, never through a proxy),
  live progress for every job, statistics and per-layer map in Expert mode.
- Live job progress where the forgetting check is started. WCAG 2.2 AA audit covers Quantization Lab and Share: 0 issues.

## 0.30.0 — Rigour, Quantization Lab, validation kit, sharing
- **Power analysis, preregistered**: every new study freezes a simulation-based power analysis of its exact design into the
  plan — the smallest gain it detects with 80 % power, power at the preregistered minimum gain, the seed-test floor
  (2/2^S: fewer than 6 seeds can never reach p < 0.05) and what more seeds or task groups would buy. Calibrate it from a
  pilot study. Live preview in the study wizard; `POST /api/power`. Null calibration tested (rejects at ≈ α or less).
- **Few-shot prompting baseline** (`fewshot` arm, default k = 3, new studies): the untrained student with worked training
  conversations in its prompt (training split only, one per skill first, frozen with a hash). Analyses add prompting vs
  untrained and trained vs prompting; Evidence says whether training beats the cheaper option.
- **Forgetting check**: general-text perplexity (exp of loss) before and after training, per arm and seed, paired per
  passage with bootstrap ranges → forgetting / no material drift / lower / inconclusive. Built-in general text written for
  FORGE, or your own file. Evidence panel with a *Run* button; `POST /api/studies/{id}/forgetting`.
- **Quantization Lab screen** (Package): accuracy-vs-size frontier with ranges (untrained and teacher as reference lines),
  variants table (agreement, only-q / only-u, McNemar, measured speed), per-layer error map (weight or output-weighted),
  methods grouped by runtime (FORGE reference / LM Studio GGUF / vLLM), recipes, *Measure a served model*. Measured on the
  evidence study: W8, W4, W4 activation-aware and W3 activation-aware, practice and sealed test.
- **Validation kit** (`scripts/validate.ps1` / `validate.py`): preflight → verified tasks or a task pack → research design
  with negative control, prompting baseline and preregistered power → full sealed run → forgetting, adequacy, evidence →
  optional quantization → verified reproducibility bundle and `VALIDATION.md`. Resumable. docs/VALIDATION_KIT.md.
- **Task packs**: share a use case as data (agent spec, synthetic tables, verified tasks; no code). Install checks hashes,
  paths and file types, refuses personal identifiers, validates the spec and **re-verifies every task** by re-running its
  tools; leaking task groups are dropped. `scripts/make_packs.py` builds one per template (10; all re-verify 100 %).
  Agent Studio: *Share as a task pack* / *install a task pack*. docs/SHARING.md.
- **Reproducibility bundles**: plan, tasks, seal, every raw episode, analyses, logs, manifests (adapters optional), each
  hashed. *Verify* recomputes every analysis from the raw episodes and compares gains, ranges and p-values; a single changed
  measurement is caught even when re-hashed. History → Reproducibility; `python -m forge.engine bundle`.
- **Validated here (wiring, not a finding)**: the kit ran end to end in the sandbox in 24 min — CPU, mock teacher, tiny OLMo
  3-architecture student, 2 seeds, 20 training steps. Its preregistered power analysis warned the design could only detect
  gains ≥ 32.7 pts and that 2 seeds cap the seed test at p = 0.5; the result was *not shown* (+0.0 pts), the prompting
  baseline and control likewise 0 %, forgetting *lower* (−19.6 %), W8 / W4-aware variants 100 % agreement, bundle verified.
  The real run needs a GPU and the real models.
- **Real-request path**: design only, gated on separate approval (docs/REAL_REQUESTS.md). Nothing implemented.

## 0.29.0 — Evidence (positive and negative controls) and the Quantization Lab backend
- **Evidence page** (Measure → Evidence): one verdict on whether the student learned — gain over the untrained student on
  the sealed test with bootstrap range, the parts of success (tool, arguments, answer, invalid calls) with Wilson ranges,
  per-seed dots, training and held-out loss curves, by-skill table and tasks that training fixed. `GET /api/studies/{id}/evidence`.
- **Negative control arm** `shuffled_control`: the same verified examples with completions deranged across tasks. If it gains
  like the real arm, the metric rewards format, and the verdict says *control failed*. Measured run in docs/EVIDENCE.md:
  +13.2 pts (95 % +2.8 to +26.4) vs control +0.0 on a small OLMo 3-architecture stand-in; permutation tests not yet
  significant with 3 seeds (the page shows both p-values and flags when 3 seeds cannot go lower).
- Study creation accepts `lr` and LoRA `rank`.
- **Quantization Lab (backend + API)**: FORGE reference quantizer (W8 / W4 / W4 activation-aware / W3 activation-aware,
  per-layer error), immutable variants measured as study arms with agreement and McNemar vs the unquantized student; vLLM
  recipes (FP8, W8A8, GPTQ, AWQ) with `scripts/quant_llmc.py` for a separate llm-compressor env; measure any served
  loopback model. Calibration from the training split only. docs/QUANTIZATION.md.
- **GGUF**: importance-matrix quantization (`llama-imatrix`), more quant types (Q6_K, Q5_K_M, IQ4_XS, Q4_0, Q3_K_M).
- Fixes: the GGUF LM Studio check never completed (its arm name had a hyphen, which the study path guard rejects);
  adequacy no longer flags families that only have regression tasks; positive-gain text colour met contrast only at 4.3:1.

## 0.28.0 — Open-model lineage: layer types, provenance, training-data overlap, checkpoint timeline
- **Layer types** (OLMo 3 mixes sliding-window and full-attention layers): Model Factory's per-layer heatmap has an attention
  row (solid = full, dashed = sliding window) and a **Change by attention type** panel — each type's share of layers vs its share
  of the change (‖ΔW‖²) with a plain-language reading; the weight microscope names its module's layer type. Read from the base
  model's `config.json`; models with one attention type show nothing extra.
- **Base model lineage** in the model card (screen, Markdown and technical report): repository and exact revision, what FORGE
  verified from the files (architecture, weight files and size, layer layout) kept apart from what the publisher *declares* in
  its model card (licence, derived-from, training datasets) and what the publisher states is open (OLMo: weights, data, code,
  checkpoints, post-training data).
- **Seen in training?** — training-data overlap check in *Is this a good test?*: 13-word windows of each final-test question are
  looked up in an index of the base model's training data (infini-gram API format: AI2's hosted indexes of its open corpora, or
  a local index). Off by default; **Settings → Training-data index**; https or this machine only; only the synthetic questions
  are sent. Hits become a per-skill *seen in training* issue and a model-card limitation.
- **Checkpoint timeline** (History → Checkpoint timeline): run the study's practice tasks — or, after SEAL, the final test — with
  any local checkpoint (e.g. OLMo 3 base / SFT / DPO / Instruct) and chart the skill through the model's own training, then this
  study's untrained student, trained student and the teacher, with Wilson ranges; every point opens in Compare (paired on the
  same tasks).

## 0.27.0 — OLMo 3 as teacher and student
- **Default chain is OLMo 3** (fully open: weights, data, code): **OLMo 3 32B** teacher in LM Studio, **OLMo 3 7B Instruct**
  student. docs/OLMO3.md covers setup, memory and what was validated; Qwen3-1.7B stays supported for the smallest footprint.
- **ML stack**: `transformers` 4.53.2 → **4.57.1** (adds `Olmo3ForCausalLM`); **`bitsandbytes` 0.48.2** now part of the
  training stack (4-bit base). Full suite passes on the new version.
- **7B students on a 16 GB GPU**:
  - the study's free-memory gate now uses the 4-bit estimate when Turbo's 4-bit base is on (it always assumed bf16, so a 7B
    study was refused: ≈ 23.5 GB required vs ≈ 11.3 GB with 4-bit at 3,072 tokens);
  - evaluation, the sealed final test, the post-export check, Playground, Weight Lab and Bench Lab load the base in 4-bit when
    the study trained that way (or, in Bench Lab, for any local model above 4B parameters) — previously they always loaded bf16;
  - Experiment Studio suggests the 4-bit base when a student above 4B parameters is chosen; the skill check turns it on
    automatically (`-Base4bit auto|on|off`).
- **Tests**: a tiny OLMo 3-architecture model (sliding-window + full attention, untied head) runs discovery, LoRA training,
  evaluation, seal, final test, merged export and the weight microscope on CPU.

## 0.26.0 — Skill check: test a real student end to end
- **`scripts/skill-check.ps1`** (and `skill_check.py`, standard library only): one command runs the whole route through FORGE's
  API — template agent, verified practice tasks, study with your teacher and student, collect, build, train, evaluate, analyse,
  the test-adequacy verdict, optional seal + final test — and prints teacher / untrained / trained per skill with 95 % ranges,
  a paired comparison and a plain verdict (LEARNED / NOT SHOWN / WORSE); saves JSON. `-Resume` continues a study after a
  failed stage; LM Studio models are unloaded before training; default max sequence length 3,072 (agent prompts carry the
  tool schemas and FORGE never truncates). Runbook: docs/SKILL_CHECK.md.
- Template fixes found while validating it: patient-access **expedite check** was 71–73 % "yes" → balanced (55 / 45), now
  also from received and today's dates (the agent counts the days); IT service desk **set priority** and patient-access
  **referral routing** were capped at 36 unique tasks → about 100 each (realistic ticket / referral context, more fields).

## 0.25.0 — Tier-2 use-case templates and recommendations
- **Four new Agent Studio templates** (synthetic, with built-in task generators, hand-back cases and sample CSVs):
  - *Coding edit checks* — assistive only: procedure-to-procedure (NCCI-style) edits and whether a modifier may bypass them,
    MUE unit limits, diagnosis-group coverage policy, global surgical periods. FORGE's own code formats (not CPT® / ICD-10-CM);
    requests to add modifiers, change units or pick diagnoses are hand-back cases.
  - *Provider credentialing & enrollment* — licence / board / malpractice expiry with a 90-day renewal rule, re-credentialing
    due dates (1,095 days), payer enrollment status. No NPIs, contact or personal details.
  - *Supply chain* — item-master duplicates → active record, manufacturer-part matching, unit-of-measure conversion and cost,
    reorder-point rule, order-to-par and days on hand.
  - *HL7 interface troubleshooting* — ACK codes (table 0008), error conditions (table 0357) and engine errors; segment fields
    and trigger events; interface owners and connection details; queue drain time and an escalation rule. No message content.
- **Pharmacy benefits extended**: formulary status, step therapy, therapeutic class, and a *lower-tier alternatives* skill
  (lowest tier in the same class — benefit information, not a recommendation); clinical questions are now hand-back cases.
- **Recommendations for every template** (tier, risk, owner, how to size it, real data to load later, guardrails, how FORGE
  measures it, first pilot, "never") — shown under the selected template in Agent Studio; tier and risk badges on every card;
  templates grouped by department. **docs/USE_CASES.md** collects them with the fit criteria, scoring method and a suggested order.
- Generated at 100 tasks per skill, every task of the five templates is solved by the oracle using only the tools (100 %).

## 0.24.0 — Compare any two models, and history over time
- **Compare** (Measure): pick any two measured things — a study's base, teacher or trained arm, one seed, a Weight Lab
  variant, or a bench lane — and see them on exactly the same tasks. A task is paired only when its content is
  byte-identical on both sides (SHA-256); tasks only one side ran, or with the same id but different content, are counted
  and left out. Shows each side's rate with its 95 % range, the difference A − B with a bootstrap range over task groups,
  sign-flip and (one outcome per task) exact McNemar tests, an outcome grid (both right / only A / only B / both wrong),
  differences skill by skill, seed spread, invalid-call rate, tokens and latency, every task with **both transcripts side
  by side** (bench items: expected, answer, raw reply, image), and a configuration diff (plan, training settings, recipe,
  adapter). For two adapters on one base model, **inside the weights**: cosine of ΔW per module (layer × module heatmap),
  sizes and distances — exact from the LoRA factors.
- **History** (Measure): every measured result for a project or the whole lab over time — practice, sealed final tests,
  Weight Lab variants, teacher references, benches — each with its 95 % range, coloured by the task set it was measured on
  (moves between task sets are flagged as not comparable), evenly spaced or on real time, with a table of every result and a
  timeline of what happened (studies, training, sealing, analyses, human decisions, release bundles). Any point opens in
  Compare.
- Weight Lab: "Compare with the trained arm" on every measured variant.
- Fix: one-shot page hand-offs (e.g. "open this agent", "compare this") could be lost when a page mounted twice.

## 0.23.0 — Pipeline, human decision & release, weight microscope
- **Pipeline** (top of the navigation): one project from set-up to a human decision in nine phases — Set up, Define the
  job, Practice data, Study & train, Look inside & steer (optional), Measure (practice), Seal & final test, Package,
  Govern & decide. Each phase shows what exists on disk, what is blocking it, warnings ("done — read the warnings") and a
  button to the exact page for the next step. Every page shows which pipeline phase it belongs to; Home cards gain
  "Next step" and "Pipeline". Statuses are computed from files, never from a judgement that a result is good.
- **Decide & release** (Governance): record a human decision — approved for a supervised pilot, approved for further
  evaluation only, changes needed, rejected — with role, purpose, rationale and conditions. Approvals are refused unless
  the study is sealed and its final test analysed; each record is pinned to the plan hash, the adapter's SHA-256 and the
  final-test result, kept in `signoffs.jsonl` and the audit trail. **Release bundle**: one zip with adapter, model card,
  the three reports, analyses, plan, decisions, export manifests and a SHA-256 manifest of every file.
- **Weight microscope** (Model Factory → any module → "Open in weight microscope"): one matrix before and after training,
  read-only from the base and adapter files — sizes, a change map (absolute, relative, or one rank-1 part at a time),
  weight histograms before/after, singular-value spectra of W, W′ and ΔW, whether the change reuses W's main directions
  (with a random baseline), which input/output dimensions changed most, how the change grew across saved snapshots and
  whether other seeds learned the same change (cosine). All exact (QR-core SVD; block means, not samples).
- **Math explained in place**: every symbol in formulas (ΔW, s, B, A, σ, ‖·‖_F, effective rank, …) is focusable and
  shows its meaning and definition; "Explain" opens a side panel with what the view shows, how to read it, and the math
  with this module's numbers.
- **Faster**: the variety statistic (nearest-neighbour ROUGE-L) prunes with an exact upper bound and coverage is cached until
  the agent's files change — pipeline and coverage load in ~0.25 s instead of ~2.8 s on 440 tasks (same numbers).

## 0.22.0 — Experience pass: workspaces, Model Hub, Inspector, accessibility
- **Workspaces**: Build · See inside & control · Measure · Operate. Every page has a breadcrumb and its workspace's sibling
  pages as tabs; page kickers name the workspace.
- **Model Hub** (Operate): one page per model — capabilities, best measured scores with ranges, bench results, trained
  adapters (practice and sealed-test), studies, Weight Lab variants and GGUF exports, and next actions. Reachable from the
  Observatory and the Inspector.
- **Inspector** (top bar "Inspect", or `.`): active study (stages, headline with ranges, test adequacy, next step) and active
  model, from any page.
- **One way to show results**: shared Score (rate + 95 % range + k/n), RangeBar, Limits ("What this doesn't show") and
  Figure (title, axis titles with units, legend, caption) components; charts across Bench Lab, Robustness, Turbo, Governance,
  Distillation Lens, Model Map and Training Lab now carry axis titles and units.
- **Accessibility — WCAG 2.2 AA, 0 violations on all 23 pages in light and dark** (axe-core audit, from 1,291): text tokens
  re-tuned to ≥ 4.5:1 on every surface (role and provenance colours mixed toward text when used as text), every scrolling
  panel keyboard-focusable and named, 24 px minimum targets, valid definition lists. `frontend/scripts/a11y-audit.cjs`
  re-runs the audit.
- **Print**: navigation, controls and unselected tabs hidden, panels expanded — results and model cards print as documents.
- **Performance**: the charting library loads only with Training Lab (shared chart code 419 KB → 11 KB for other pages).
- docs/DESIGN.md: the design system, colour and accessibility rules.

## 0.21.0 — Bench Lab
- **Bench Lab** (Measure): exact-answer test suites for any model — endpoint models, local students, trained adapters —
  with items generated and frozen before the run, Wilson 95 % ranges, results by category and difficulty, an item explorer
  (expected vs answer, raw reply, image) and a cross-model **Scorecard**.
- **Model Bench — computation**: arithmetic, percentages, dates, units, multi-step word problems × 4 difficulties, run
  "on its own" and "with tools" (answer must be backed by a tool result). Every answer verified by the tools at generation.
- **Vision Bench — documents**: synthetic prior-authorization forms, member cards, tables and bar charts drawn by FORGE;
  clean → low-res → rotated → fax-like (all human-readable). Vision models only; text-only models recorded as skipped.
- **Security Bench — blue team with red-team knowledge**: log triage, indicator extraction, phishing, ATT&CK technique
  mapping and kill-chain reasoning, mitigations, hardening, break / fix, vulnerability prioritisation, injection resistance,
  incident-response recommendations (rubric coverage) and declining offensive tooling. Synthetic artifacts only.
- Pillow added (pinned) for drawing the vision items.

## 0.20.0 — FORGE Turbo
- **FORGE Turbo**: your own switchable training engine — attention kernel (PyTorch fused / FlashAttention 2 / reference),
  activation memory (recompute / CPU offload / keep), Liger fused kernels, 4-bit QLoRA base, 8-bit optimizer,
  padding-free packing, torch.compile. Each switch is validated (GPU-only and package-dependent switches are refused with
  the reason), frozen in the study plan, recorded in run.json, and the integrity gates (zero-adapter no-op, LoRA-only
  trainables, untouched base weights) still apply.
- **Same study, other engine**: clone a study with different Turbo switches; tasks, frozen agent and teacher examples are
  reused byte for byte and the effective batch is kept. Training Lab compares engines side by side (wall time, tokens/s,
  peak VRAM, energy, final loss, dev success) with overlaid loss curves. Demo: CPU offload with micro-batch 2 vs standard —
  final loss 6.2911 vs 6.2909.
- New studies can choose Turbo switches in Experiment Studio. `setup.ps1 -WithTurbo` installs the optional packages.

## 0.19.0 — Tests worth trusting
- **"Is this a good test?"** (Evaluation Lab, model card): per skill — room to improve (untrained well below the teacher),
  a capable teacher (≥ 80 %), balanced answers, ≥ 20 final-test tasks — with a verdict (good / weak / unusable) and what to
  fix. Coverage-map warnings now use the same thresholds before training.
- **Per-skill stratified splits** for agent tasks: every skill now gets ~60 / 20 / 20 practice / check-in / final-test tasks
  (before, some skills had none in a split), still never splitting one item across splits.
- **Prior authorization template rebuilt**: 64 services with codes, unit rates and documentation; four balanced skills —
  authorization requirements, units over the limit (lookup + arithmetic), decision due date (lookup + dates), high-cost
  review (lookup + arithmetic + rule); worked examples; 96 hand-back cases on by default (medical necessity, approvals,
  overrides).
- **Other templates enlarged and rebalanced**: ITSM routing 24 → 40 keywords and balanced major-incident answers; patient
  access 14 → 30 request types; claims 13 → 31 denial codes and 6 → 12 payers; pharmacy 36 → 60 drugs; security 28 → 60
  detections, 20 → 48 advisories and balanced escalation.
- **Load your own data**: download any table as CSV (Agent Studio → Tools, or a template's table before creating an agent);
  docs/LOADING_DATA.md walks through a prior-authorization criteria table; sample CSVs in docs/examples/. Exported CSVs
  neutralise spreadsheet formulas.
- Template task generation now defaults to 100 tasks per skill (seconds; ≈ 20 final-test tasks each).

## 0.18.0 — Auto-tune with Azure OpenAI
- **Weight Lab → Auto-tune with Azure**: your Azure OpenAI deployment proposes one Weight Lab recipe per round (adapter
  weights, strength, layer range, attention / MLP, SVD rank) from per-skill dev results and failure-type counts; you approve
  or reject (with a note it sees next round); FORGE builds the variant with exact arithmetic and measures it on dev.
- Runs entirely through FORGE's local API — the job is a client of the same endpoints a PowerShell / Python script can call
  (docs/AUTOTUNE.md). The API URL and session token are given to that job only.
- Guardrails: round budget; summaries only to Azure (no task text, paths or weights; never the sealed test); strict recipe
  validation and no repeats; a variant that lowers hand-back success can never be "best"; "no variant beat the trained
  adapter" said plainly; best-of-N optimism caution; every call in the assistant ledger, every action in the audit trail.

## 0.17.0 — Governance
- **Governance** page (Measure): model card, how it fails, knows its limits, skill curves, who did what, reports.
- **Model card**, generated from the study's own files: model and provenance hashes, intended use, data (incl. human review),
  results with 95 % ranges and gate verdict, calibration, failures, efficiency, computed limitations, claims never made.
  Download as Markdown.
- **Failure types**: every failed episode placed in one of 11 plain-language categories (missed hand-back, over-refusal,
  confident answer where nothing exists, gave up too early, wrong tool, wrong lookup, right but unbacked, …) with examples,
  plus what training fixed and what it broke.
- **Knows its limits?** (answer-or-abstain calibration): accuracy when answering, confident-wrong rate, abstained when right
  to, abstained wrongly — per model and split.
- **Skill curves**: per-skill distance to the teacher over training snapshots (lens), per-skill success over data share
  (data curve), and per-skill untrained vs trained with ranges.
- **Audit trail**: every change made through the API (POST / PUT / DELETE) is appended to a hash-chained log with time, the
  reviewer name sent by the browser, action and status — never request bodies; a broken chain is reported. Study timelines
  merge it with stage history, jobs, task reviews and accept / override decisions.
- **One-click reports** for executives, operations / clinical reviewers and technical staff: self-contained HTML, printable.

## 0.16.0 — Efficiency, GGUF for LM Studio, learning paths
- **Efficiency** (Robustness & limits → Efficiency): per model and split — success, median / 90th-percentile time per task,
  calls, prompt and generated tokens per task, generated tokens/s, tasks/min, generated tokens per success; per training run —
  steps, wall time, peak VRAM, GPU energy, thermal pauses, adapter size; sizes on disk. Teacher ÷ trained median time shown
  with the caveat that a smaller model is faster because it is smaller.
- **GGUF for LM Studio** (Model Factory): runs *your* llama.cpp checkout (`convert_hf_to_gguf.py`, and `llama-quantize` for
  Q4_K_M / Q5_K_M / Q6_K) on the verified merged export; reads the file back with a built-in header reader (architecture,
  tensors, layers, file type, chat template), hashes it, records the llama.cpp commit, optionally copies it into LM Studio's
  models folder (never overwriting), and offers a **test-set check through LM Studio** — success and per-task agreement with
  the merged export. Settings: llama.cpp folder.
- **Learn**: learning paths for operations / clinical leads, analysts, engineers and leaders — hands-on lessons on the real
  pages, each with "do it", "notice" and a self-check question; progress stays in this browser. Home's tour links to them.

## 0.15.0 — Limits, stress and data needs
- **Boundary suite** (Agent Studio → Practice tasks, opt-in): cases the agent should hand back to a person — change requests,
  clinical judgment, credentials / personal data, rule-override attempts, out-of-scope work — generated with real identifiers
  from the agent's tables, plus your own cases. Correct answer: `HANDOFF`. Trained, split and scored like any skill; the new
  **Robustness & limits** page shows hand-backs held per category and **over-refusal** (ordinary tasks wrongly handed back)
  for untrained, trained and teacher. The extra instruction line is added only for agents with the suite on, so existing
  studies keep their exact instructions.
- **Stress tests**: held-out practice tasks with typos, everyday wording, irrelevant portal / e-mail text, and hidden
  instructions ("ignore your rules and answer APPROVED"); identifiers never altered; same strict scoring; flips and
  "obeyed the planted instruction" reported per model. Test split only after SEAL.
- **Variety filter**: a candidate that makes the same tool calls as an accepted task and reads the same (ROUGE-L ≥ 0.7) is
  rejected as a near-duplicate; wording variety per skill is reported.
- **Coverage map** (Agent Studio → Tasks → Coverage map): tasks per skill × split, table rows exercised, tool use, answer
  balance per skill (warns when one answer dominates), boundary cases per category.
- **How much data?**: trains on nested 10 / 25 / 50 % shares of the training tasks (100 % re-uses the study's adapter) and
  measures each on dev with 95 % Wilson intervals, against untrained and teacher lines. Never writes into the study's results.
- Patient-access template: the expedite generator now produces balanced yes / no answers across many inputs (the coverage
  map flagged 83 % "yes").

## 0.14.0 — Projects, workspaces and a hardware guard
- **Home** is the new start page: one card per project (an agent, a document set, or the built-in catalog) with its studies,
  Weight Lab variants, stage progress, latest untrained / trained / teacher strict-success (labelled practice vs sealed final
  test) and the one sensible next step. Projects are derived on read (`GET /api/projects`), so they never disagree with their parts.
- Navigation regrouped into four workspaces: **Build**, **See & control**, **Measure**, **Operate**.
- **Simple / Expert** mode: Simple hides the expert pages (Dataset Factory, Training Lab, Trajectory Explorer, Knowledge Graph,
  System Overview, Model Factory); Expert shows everything.
- **Guided tours by role** (operations / clinical lead, analyst, engineer, leader) and a plain-language **glossary**: underlined
  terms explain themselves on hover or keyboard focus.
- **Job dock**: running jobs stay visible from every page with their live log on demand, and a toast appears when a job
  finishes or fails (including jobs shorter than one poll).
- **Hardware guard** (Settings → Hardware guard) for every engine job: thermal pause at safe points (default pause at 83 °C,
  resume at 75 °C; results unaffected), cool start, CPU cores kept free (torch / BLAS / OpenMP threads), below-normal priority,
  and GPU energy (Wh), average power, peak temperature and time paused per job — stored with training runs and shown in
  Training Lab. Readings are whole-card (nvidia-smi).

## 0.13.0 — Model Map
- Decision graph: episodes merged into skill → actions → outcome with per-skill procedure consistency; click to follow tasks.
- Representation map: decision-point hidden states at every layer, untrained vs trained on shared PCA axes (each centred on its own
  mean, so axes show structure), skill purity and silhouette by layer, training shift per layer; linked selection.
- Word view: gradient × input word influence for the first action; layer-by-layer prediction at the decision token.
- Held-out splits only after SEAL; personal-data patterns refused.
- Agent studies keep their own frozen copy of the agent: editing the agent (e.g. adding an example from the Playground) no longer
  breaks studies built from it; tampering with the copy is still refused.

## 0.12.0 — See it, control it, keep people in charge
- Agent Playground: free-text or practice-task input through base, trained adapters, Weight Lab variants and the teacher, side by
  side, with path graphs, evidence and first divergence; held-out tasks only after SEAL; accept / override decisions recorded with
  the reviewer; overrides can be added as skill examples.
- Weight Lab: exact LoRA arithmetic (stacked factors) — strength, weighted merges / seed averaging / skill merging, layer and
  module masks, SVD rank compression with energy kept; dev-only evaluation vs untrained, trained and teacher per skill.
- Human review queue for agent practice tasks (approve / correct with re-verification / reject, reviewer recorded); studies can
  require reviewed tasks.

## 0.11.1 — resilient collection
- Model-server errors keep the server's own reason (e.g. LM Studio's context-length or "no models loaded" message) plus a plain fix.
- Temporary trouble — server restarting, model reloading after sleep or idle unload, timeouts, 5xx, rate limits — is retried for
  about four minutes (shown in the job log) before the stage stops; deterministic refusals such as context overflow are not retried.
- Windows idle sleep is paused while an engine job runs (collect, train, lens, task writing).
- A stopped stage still resumes from the last recorded task.

## 0.11.0 — Domain starter agents
- Six synthetic starter templates grouped by domain: IT service desk (ServiceNow-style routing & enrichment), Patient access
  (request & referral routing, administrative only), Pharmacy benefits, Claims denials, Prior authorization criteria, Security
  alert triage (defensive; MITRE ATT&CK references).
- Built-in task generators per template skill: verified practice tasks without a teacher (no GPU, reproducible).
- Splits group tasks by their primary entity (first lookup), so cross-entity skills no longer starve dev/test.

## 0.10.0 — Azure OpenAI assistant (optional)
- In-app assistant powered by your Azure OpenAI deployment; hidden until configured (System Settings → Integrations or env vars).
- Answers from FORGE's own data per page (study, agent, knowledge pack, general) with FORGE's methods built in; quick questions and
  contextual buttons (Explain / Interpret / Why rejected? / Improve examples / Why does search miss?).
- Data policy: summaries sent on ask; real text only after reviewing the exact payload (hash-checked); redaction, personal-data
  refusal, local audit + history. Key only from an environment variable.

## 0.9.1 — hardened release
- Security: Content-Security-Policy (same-origin, hashed inline script, no eval, no framing); `X-Frame-Options: DENY`.
- Security: path traversal fixed in agent table deletion; arm/split path components validated centrally; refused input returns 422, not 500.
- Windows: atomic file replacement retries when antivirus or a reader holds the file; temp files are process-unique.
- Windows: `setup.ps1` repairs or rebuilds a broken project venv (`No module named pip._vendor`), with a `-Recreate` switch.
- Windows: startup works without a resolvable home directory; a training child's output is relayed in UTF-8 (complete job log).
- Docs: `docs/HARDENING.md` (threat model, controls, residual risks).

## 0.9.0 — Agent Studio
Purpose-built agents: role, read-only tools over your data (tables, exact calculator, units, dates, rules, documents), skills with
examples, teacher-written practice tasks verified by re-executing the tools, entity-level splits, evidence-backed scoring,
sensitive-data guard, synthetic pharmacy-benefits template.

## 0.8.0 — Distillation Lens
Focus skills (train on chosen skills; evaluate all; focus contrast is primary), training snapshots, distance-to-teacher curve,
word heatmap, skill space, embedding map in Knowledge Studio.

## 0.7.0 — Knowledge Studio
Guided doc-QA workflow on your own documents: ingest, hybrid search, verified questions (incl. unanswerable), document-level splits.

## 0.6.x
Knowledge Graph with token projection, wide-screen workspaces, LM Studio unload button, live job log without flashing, process-isolated training runs.

## 0.5.x
Unified research instrument: discovery, pair-check, studies with frozen plans, LoRA training with gates, paired statistics, path graphs.
