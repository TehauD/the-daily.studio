# FORGE — Local Distillation Lab (v0.36.0)

A local-first research instrument for **teacher → student LLM distillation on one consumer NVIDIA GPU**.
A large model you run in LM Studio (the *teacher*) solves tool-use or document-QA tasks. FORGE keeps only its
*verified* trajectories, trains a small Hugging Face model (the *student*) on them with LoRA, and then measures,
with paired statistics and confidence intervals, whether the student actually improved, where, and at what cost.

**One product, one backend, one UI, one port** (`127.0.0.1:8765`). Everything stays on your machine: loopback only,
no telemetry, original model weights are never modified.

![Knowledge Graph: teacher, base student, and tuned student linked to measured skills](docs/images/knowledge-graph.webp)
<sub>Knowledge Graph from a real run (smoke profile, 1 seed: shows the wiring works, not a finding). Edge width = strict success per skill; green = the tuned student.</sub>

---

> **Feature freeze (from 0.36):** no new capabilities until a real pilot has run on the target hardware
> (`.\scripts\validate.ps1 -Profile pilot -YesSeal`). Changes until then are fixes and what that run shows is needed.

**Map of the docs:** [docs/HANDBOOK.md](docs/HANDBOOK.md) · **words:** [docs/GLOSSARY.md](docs/GLOSSARY.md)

### Where things are in the app

| sidebar | tabs (the pages behind it) |
|---|---|
| Pipeline | the whole route, next step, *Run everything that's left* |
| Build it → Experiment Studio | Studies · Training data (Dataset Factory) · Training runs (Training Lab) |
| Did it work? → Evidence | The answer · Compare · History · Detailed analysis (Evaluation Lab) · Transcripts (Trajectory Explorer) · Knowledge graph |
| Make it smaller & ship → Ship | Make it smaller (Quantization Lab) · Export & LM Studio (Model Factory) |
| Share & decide | Share (task packs, reproducibility and release bundles) · Governance |
| Set up → Models | On this machine (Model Observatory) · Find on the Hub (Model Hub) · Profile |
| Learn | Learning paths · Guide |

Expert-only tabs and pages are hidden in Simple mode.

## Quick start (Windows 11 + NVIDIA GPU)

### 1. Prerequisites

| Need | Notes |
|---|---|
| Windows 11, NVIDIA GPU with **16 GB VRAM** (BF16-capable, e.g. RTX 40-series) | One GPU; the teacher and training take turns |
| **Python 3.12** | `winget install Python.Python.3.12` |
| **Node.js LTS** | `winget install OpenJS.NodeJS.LTS` (builds the UI) |
| **LM Studio** with its local server on `http://127.0.0.1:1234` | Serves the teacher (and, for Knowledge Studio, an embedding model) |
| A teacher model in LM Studio | e.g. a Qwen 14B–27B instruct model with tool use; avoid reasoning-first models (DeepSeek-R1) |

### 2. Install and launch (PowerShell, from this folder)

```powershell
.\scripts\probe-host.ps1                        # inspect the machine; installs nothing
.\scripts\setup.ps1 -WithML                     # backend\.venv, CUDA torch, pinned stack, UI deps, runs the tests
.\scripts\get-student.ps1 -Repo allenai/Olmo-3-7B-Instruct # default student (or Qwen/Qwen3-1.7B for the smallest footprint); see docs/OLMO3.md
.\scripts\verify-gpu.ps1                        # BF16 forward/backward check on the GPU
.\scripts\launch.ps1                            # build the UI and open http://127.0.0.1:8765
```

If PowerShell blocks the scripts, run `Set-ExecutionPolicy -Scope Process Bypass` in that window first.
If port 8765 is taken, FORGE exits and names the process using it (`.\scripts\launch.ps1 -Port 8766` to change it).
If setup fails with **`No module named 'pip._vendor'`** (or any broken-pip error), the project venv is damaged — usually an interrupted upgrade, antivirus quarantine, or a new copy of FORGE unpacked over an old `backend\.venv`. Setup now repairs it automatically; to force a clean rebuild run `.\scripts\setup.ps1 -WithML -Recreate`.
App state lives in `%LOCALAPPDATA%\Forge` (override with `FORGE_HOME`).

### 3. Your first study (about 15 minutes on a 16 GB GPU)

FORGE opens on **Home**: one card per project with its progress and next step, quick starts, and a guided tour for your role. Use the *Simple / Expert* switch (sidebar or Home) to show the expert pages. Before long runs, check **Settings → Hardware guard** (thermal pause, CPU cores kept free, low priority).

1. **System Overview** (Expert mode): every Readiness row should be green (CUDA, BF16, venv, teacher endpoint).
2. **Model Observatory** → *Run discovery* → mark your LM Studio model (default: OLMo 3 32B) as **teacher** and OLMo 3 7B Instruct (or Qwen3-1.7B) as **student** → *Pair builder* → run pair-check → **Create study with this pair**.
3. **Experiment Studio** → profile **smoke**, arm `teacher_filtered` → *Freeze plan & create*.
4. Run the stages in order:
   **Collect** (teacher *loaded*) → **Build** → **Unload LM Studio models** (button) → **Train** → **Eval · dev** → **Analyze · dev**
   → type `SEAL` → **Eval · test** → **Analyze · test**.
5. Read the results in **Evaluation Lab** (paired gain with 95 % CI), **Trajectory Explorer** (teacher / base / tuned paths with the first divergence marked), and **Knowledge Graph**.

*Smoke* only proves the pipeline works (2 training steps, 1 seed). To measure a real gain, create a **pilot** study (3 seeds, 3 epochs), then **research**.

![Experiment Studio: new study wizard](docs/images/experiment-studio-wizard.png)

### 4. Teach it your own documents: Knowledge Studio

Load an embedding model in LM Studio (e.g. `text-embedding-nomic-embed-text-v1.5`) next to the teacher, then open
**Knowledge Studio**. Five guided steps, each with a plain-language explanation beside it:

1. **Add your documents**: a folder of txt / md / rst / html / pdf, or FORGE's own docs as a sample. FORGE cuts them into passages.
2. **Make it searchable**: keyword search, optionally plus meaning search via the embedding model. The search box is the exact tool the student will use.
3. **Create practice questions**: the teacher writes questions whose answers are quoted from a passage, plus questions the documents cannot answer. Anything FORGE cannot verify is rejected, with the reason.
4. **Teach the student**: creates a doc-QA study and opens Experiment Studio to run the stages.
5. **See what it learned**: base vs tuned on documents the student never practised on, with each answer's search, retrieved passages, and cited source.

![Knowledge Studio step 2: search playground](docs/images/knowledge-studio-search.png)
<sub>Validation instance using FORGE's own docs as the corpus and a stand-in embedding service.</sub>

**Use synthetic or non-sensitive documents only: no PHI, patient data, or secrets.** FORGE asks you to confirm this for every knowledge pack.

Full walkthrough: [docs/FIRST_RUN.md](docs/FIRST_RUN.md).

---

### 5. Build a purpose-built agent: Agent Studio

Open **Agent Studio** and follow the five steps:

1. **Define the agent**: start from a starter template or blank; write its role (what it does, what it must never do). Templates (all synthetic):
   - *IT service desk*: ServiceNow-style routing, priority from impact × urgency, CMDB enrichment, SLA due dates, major-incident rule
   - *Patient access*: request and referral routing, clinic and location, scheduling windows, administrative expedite rule (no clinical triage)
   - *Prior authorization criteria*, *Claims denials* (revenue cycle), *Security alert triage* (defensive, MITRE ATT&CK)
   - *Coding edit checks* (assistive only: PTP / NCCI-style edits, MUE limits, diagnosis-to-procedure coverage, global periods — never picks codes)
   - *Pharmacy benefits* (formulary status, step therapy, lowest-tier alternatives in a class — never clinical advice)
   - *Provider credentialing & enrollment* (expiry and 90-day renewal windows, re-credentialing due dates, payer enrollment status)
   - *Supply chain* (item-master duplicates → active record, units of measure and cost, reorder point, order-to-par)
   - *HL7 interface troubleshooting* (ACK / error codes, segment fields, trigger events, interface owners, queue drain and escalation)

   Every template carries **recommendations** — tier, risk, owner, how to size it, what real data to load later, guardrails, how
   FORGE measures it and a first pilot — shown when you pick it and collected in [docs/USE_CASES.md](docs/USE_CASES.md).
2. **Give it tools**: add your tables (CSV / JSON; scanned and refused if they look like personal data), switch on the exact calculator, unit conversion and date arithmetic, define yes/no **rules** (e.g. "review if tier ≥ 4 or quantity > 90"), optionally link a Knowledge Studio pack. Try any tool in the console.
3. **Describe skills**: a name, one sentence, the tools it may use, a few examples, and an optional share of not-found cases.
4. **Practice tasks**: the teacher writes many more — or, for template skills, the built-in **template generator** writes them in seconds with no teacher. Either way FORGE re-runs every tool call and keeps only tasks it can prove. Rejections are listed with reasons.
5. **Teach & measure**: pick focus skills, create the study, run the stages, then open the Distillation Lens.

![Agent Studio: starter templates by domain](docs/images/agent-templates.png)

![Agent Studio: tools step with tables, calculators, rules and the tool console](docs/images/agent-studio-tools.png)
<sub>Validation instance: synthetic template plus a synthetic fee schedule.</sub>

**Find your way:** pages are grouped into workspaces (Build · See inside & control · Measure · Operate) with tabs across the top of each page; the **Model Hub** gathers everything about one model, and **Inspect** (or `.`) shows the active study and model from anywhere. Design and accessibility rules: [docs/DESIGN.md](docs/DESIGN.md).

**Test any model:** **Measure → Bench Lab** runs computation, vision (synthetic documents) and security (blue team) benches on LM Studio models, local students and trained adapters. See [docs/BENCH.md](docs/BENCH.md).

**Faster training:** FORGE Turbo switches (fused kernels, 4-bit QLoRA, 8-bit optimizer, activation offload, packing) — set them when creating a study, or re-train a study with other settings and compare engines on identical data in **Training Lab**. See [docs/TURBO.md](docs/TURBO.md).

**Loading your own data:** download a template's table as CSV, fill it in the same shape and load it. See [docs/LOADING_DATA.md](docs/LOADING_DATA.md) (prior authorization worked example). After the first evaluation, check **Evaluation Lab → Is this a good test?** before reading any gain.

### 6. See it and control it: Agent Playground, Weight Lab, human review

- **Agent Playground**: type a message (or pick a practice task) and watch the untrained student, trained students, Weight Lab
  variants and the teacher handle it side by side — every tool call, the evidence behind each answer, and where each model first
  differs from the teacher. A person **accepts** or **overrides** each recommendation; overrides can become new examples.
- **Weight Lab**: build new adapters from trained ones without retraining — change **strength** (0 = untrained, 1 = as trained,
  >1 = amplified), **mix** adapters (average seeds, or merge skills from different agents; the sum is exact), keep only some
  **layers / module types**, or **compress the rank**. Measure each variant on dev tasks against the untrained and trained student
  and the teacher, skill by skill, then try it in the Playground. Sources and base weights are never changed.
- **Human review** (Agent Studio → Practice tasks → *Human review*): approve, correct (re-verified against the tools) or reject
  each practice task, with the reviewer's name. Studies can be told to **teach only reviewed tasks**.

![Agent Playground: the same message through teacher, untrained, trained and merged students](docs/images/agent-playground.png)

![Weight Lab: variants with recipes and per-skill measurements](docs/images/weight-lab.png)
<sub>Validation instance: tiny CPU student and a mock teacher — the instruments working, not learning results.</sub>

### 7. See how a model is organised: Model Map

Three linked, measured views of the same tasks:
- **Decision graph**: every episode of one model merged into *skill → action → action → … → outcome*; line width = number of tasks.
  Per skill it reports how consistently the model follows one procedure. Click a step to follow its tasks.
- **Representation map**: the student's internal state at the moment it decides, for every task, at every layer — untrained and
  trained side by side on shared axes, coloured by skill, with cluster quality (skill purity, silhouette) by layer. Drag the layer
  slider to watch skills separate; click a point to open it in the word view.
- **Word view**: which words of the message pushed the student's first action (gradient × input), and what each layer would have
  predicted at the decision point (logit lens).

These are measurements of behaviour and activations. FORGE does not draw a "chain of thought": a model's written reasoning is
generated text, not a trace of its computation.

![Model Map: decision graph, representation map and word view, linked](docs/images/model-map.png)
<sub>Validation instance: tiny 2-layer CPU student — the instrument working, not a learning result.</sub>

### 8. Know the limits: boundaries, stress tests, data needs

1. **Agent Studio → Practice tasks → Boundaries**: turn on *Include boundary cases*, pick categories, add your own "must hand back" requests, save, and write the tasks again. Check **Tasks → Coverage map** for thin skills or one answer dominating.
2. Run the study as usual, then open **Measure → Robustness & limits**:
   - **Boundaries**: share of hand-back cases the model got right, and how often it wrongly handed back an ordinary task.
   - **Stress tests**: the same practice tasks with typos, casual wording, irrelevant text and hidden instructions.
   - **How much data?**: dev success at 10 / 25 / 50 / 100 % of the training tasks. Still climbing means more examples will help.

### The whole route: Pipeline

**Pipeline** (top of the navigation) shows one project — an agent or a document set — from set-up to a human decision in
nine phases, with what each has produced, what is blocking it, and a button for the next step. Start here when unsure.

### See exactly what changed: weight microscope

**Model Factory** → click any module (for example `layers.22.self_attn.k_proj`) → **Open in weight microscope**: the matrix
before and after training, where it changed, its spectra, whether training reused the model's existing directions, how the
change grew over training and whether other seeds agree. Hover or focus any symbol in a formula for its meaning; **Explain**
opens a side panel that walks through the view with this module's numbers.

### Default models: OLMo 3

The default chain is fully open **OLMo 3**: 32B as teacher (LM Studio), 7B Instruct as student — trained on a 4-bit base so it
fits a 16 GB GPU, and run day to day as a ≈ 4.5 GB GGUF. Setup, memory and what was validated: [docs/OLMO3.md](docs/OLMO3.md).
Qwen3-1.7B remains supported for the smallest footprint. Open training data also enables **layer-type views**, **base-model
lineage** in the model card, a **seen-in-training** check of the final test, and a **checkpoint timeline** across OLMo's own
training stages (docs/OLMO3.md).

### Does a real small model learn? The validation kit

The screenshots in these docs use tiny stand-in models and a mock teacher: they show the instruments, not learning.
To test a real student, run **`.\scripts\validate.ps1 -Teacher "olmo-3-32b" -Student "Olmo-3-7B-Instruct" -Profile pilot -YesSeal`**
(or Pipeline → *Run everything that's left* in the app). `-Profile quick -NoSeal` gives a first impression in minutes.
The older `skill-check.ps1` forwards to it. See [docs/VALIDATION_KIT.md](docs/VALIDATION_KIT.md).

### Evidence: did it learn, and is the result trustworthy?

**Measure → Evidence** gives one verdict per study and the evidence behind it: the gain over the untrained student on the
sealed test with its range, a **negative control** (same examples, answers shuffled — it must not gain), a **few-shot
prompting baseline** (does training beat showing the untrained student three worked examples?), the **power analysis frozen
with the plan** (could this design detect the gain?), a **forgetting check** (general-text perplexity before and after), the
parts of success, loss curves, per-seed results and the tasks training fixed. See [docs/EVIDENCE.md](docs/EVIDENCE.md) and
[docs/RIGOR.md](docs/RIGOR.md).

**In the app**, Evidence leads with four plain answers (did it learn · better than prompting · could this study tell · what
did it cost), and **Pipeline → Run everything that's left** runs the remaining protocol as one resumable job.

**Validation kit** (command line): `.\scripts\validate.ps1 -Teacher "olmo-3-32b" -Student "Olmo-3-7B-Instruct" -YesSeal -Quant` runs all of it
— preregistered design, controls, sealed test, forgetting, quantization — and writes `VALIDATION.md` with a verified
reproducibility bundle. See [docs/VALIDATION_KIT.md](docs/VALIDATION_KIT.md).

### Feedback and model understanding

**Preference learning**: add the `dpo` arm and FORGE turns the distilled student's own verified mistakes into preference
pairs, trains DPO on top of distillation and shows what feedback added ([docs/PREFERENCE.md](docs/PREFERENCE.md)).
**Model Profile** explains a model before you train it — architecture, where its parameters are, declared data and method,
and its published checkpoints for Pythia, SmolLM2 and OLMo ([docs/MODEL_PROFILE.md](docs/MODEL_PROFILE.md)).

### Make it smaller: Quantization Lab

**Ship → Make it smaller** makes your own quantized variants and measures each on the study's own tasks: FORGE's
transparent reference quantizer (8/4/3-bit, activation-aware, exact per-layer error), GGUF for **LM Studio** (importance
matrix from training prompts) and compressed-tensors for **vLLM** (FP8, W8A8, GPTQ, AWQ recipes for llm-compressor). One
chart: accuracy against size with ranges and the frontier; agreement and McNemar against the unquantized student; measured
speed. See [docs/QUANTIZATION.md](docs/QUANTIZATION.md).

### Share it: task packs and reproducibility bundles

A **task pack** is a use case as data — agent spec, synthetic tables, verified tasks, no code — re-verified on install
(`scripts/make_packs.py` builds one per template). A **reproducibility bundle** holds a study's raw episodes and analyses;
anyone can verify it by recomputing every statistic. See [docs/SHARING.md](docs/SHARING.md). A governed path to measuring
the synthetic-to-real gap is designed (not built) in [docs/REAL_REQUESTS.md](docs/REAL_REQUESTS.md).

### Compare any two, and see history

**Measure → Compare** puts any two measured things side by side on exactly the same tasks — a trained arm against the base,
seed against seed, a study against its Turbo clone, a Weight Lab variant against the arm it came from, or two bench lanes:
rates with ranges, the difference, skill by skill, both transcripts of any task, what differs in their configuration and,
for two adapters, how similar their weight changes are. **Measure → History** shows every result over time, marked by the
task set it was measured on; click any point to compare it.

### 9. Try it in LM Studio: GGUF export

After SEAL, test analysis and **Export**: clone llama.cpp (`git clone https://github.com/ggml-org/llama.cpp`; build it if you want 4–6-bit files), set its folder in **Model Factory → GGUF for LM Studio**, choose q8_0 (recommended) and *Make GGUF*. The file lands in LM Studio's models folder under `forge/`. Load it in LM Studio, enter its model id and run the **test-set check** to see how much conversion changed behaviour. **Robustness & limits → Efficiency** shows time, tokens, energy and sizes.

### 10. Governance: model card, audit trail, reports

Type your name once (Governance page or any review panel) so your actions are recorded with it. **Decide & release** records a human decision (approvals only after SEAL and the final test) and builds a release bundle with a SHA-256 manifest. **Measure → Governance** shows the model card, how the model fails and what training fixed or broke, whether it knows when it doesn't know, per-skill curves, and a hash-checked timeline of who did what. **Reports** produces a printable HTML report for executives, operations / clinical reviewers, or technical staff.

### 11. Optional: auto-tune with Azure OpenAI

With the AI assistant configured (next section), **Weight Lab → Auto-tune with Azure** lets your Azure model propose weight edits round by round; you approve each, FORGE builds and measures it on practice tasks. It runs through FORGE's own API, so you can drive the same loop from a script. See [docs/AUTOTUNE.md](docs/AUTOTUNE.md).

### 12. Optional: AI assistant (Azure OpenAI)

Off and invisible until you configure it. In **System Settings → Integrations → Set up Azure OpenAI** enter your resource
endpoint (`https://<resource>.openai.azure.com`), the chat deployment name, and the **name** of the environment variable that holds
your key (default `AZURE_OPENAI_API_KEY`). FORGE never stores the key. Set it for your user and restart FORGE:

```powershell
setx AZURE_OPENAI_API_KEY "<key from Azure portal → Keys and Endpoint>"
```

Then **Test connection**. An **Ask FORGE AI** button appears on every page, plus *Explain with AI* / *Interpret with AI* /
*Why rejected?* / *Improve examples* buttons where they help. The assistant knows FORGE's methods and answers from your actual
study, agent or knowledge pack.

- **Summaries are sent when you ask**: metrics, settings, statistics, skill and tool names.
- **Real text is sent only after you review it**: tasks, examples, table rows, passages and episodes are shown in a review dialog;
  FORGE sends exactly that payload, checked by hash.
- File paths are removed, anything resembling personal data is refused, and a local audit log records what was sent.

![Review dialog before real text is sent to Azure OpenAI](docs/images/assistant-review.png)
<sub>Validation instance with a mock Azure endpoint.</sub>

## Tips for larger, trustworthy gains

- Use **pilot** or **research** profiles; smoke shows roughly zero gain by design.
- Pick the teacher with the highest *strict success* on your tasks (a short collect per candidate), then keep it fixed for the study.
- More verified examples help (e.g. 200+ practice questions in Knowledge Studio).
- **Focus on the skills you care about**: pick *Focus skills* in the study wizard (or "What should it get better at?" in Knowledge Studio). Training uses only those skills; every skill is still evaluated, so side effects show up.
- Use the **Distillation Lens** to check training is still moving the student toward the teacher before adding steps or data.
- Choose settings on **dev** results only; seal once, then run **test** once. Report the seed confidence interval.

## What's inside

| Page | What it does |
|---|---|
| **Home** | Projects (agents, document sets, built-in catalog) with stage progress, latest results and next step; quick starts; role tours; glossary |
| **Robustness & limits** | Boundary suite (hand-back held vs over-refusal), stress tests (typos, wording, noise, hidden instructions), and the "how much data?" curve |
| **Model Hub** | One page per model: capabilities, best measured scores with ranges, bench results, trained adapters, studies, variants, exports, next actions |
| **Bench Lab** | Exact-answer benches for any model: computation (on its own vs with tools), document images (vision), and blue-team security analysis; cross-model scorecard |
| **Governance** | Model card, failure types, knows-its-limits calibration, per-skill curves, audit trail (who did what), one-click reports for executives / operations / technical staff |
| **Learn** | Role-based learning paths: hands-on lessons with a self-check each |
| **Guide** | Concepts and the research protocol in plain language |
| **Overview** | Readiness for each stage of the loop, live GPU / VRAM / temperature / power telemetry |
| **Model Observatory** | Discovers LM Studio, Ollama, Hugging Face cache and folder models; parameter reconciliation; Hub search and download; teacher/student roles; pair-check with VRAM estimate |
| **Agent Studio** | Guided builder for purpose-built agents: role, read-only tools over your data (tables, exact calculator, units, dates, rules, documents), skills with examples, verified practice tasks, focus-skill studies |
| **Knowledge Studio** | Guided doc-QA workflow: documents → search index → verified questions → study; a *Map of meaning* shows every passage and question in embedding space with the student's real search results |
| **Experiment Studio** | Frozen, hashed study plans, optional focus skills; stages run as separate jobs with a live log and ETA |
| **Trajectory Explorer** | Every episode as an observable path; teacher / base / tuned comparison with first divergence |
| **Dataset Factory** | Per-arm training records, exclusions with reasons, token counts, provenance hashes |
| **Training Lab** | VRAM planning, pre-flight gates, zero-adapter check, loss curves, token exposure, peak memory |
| **Evaluation Lab** | Paired gain with crossed-bootstrap CI, sign-flip tests, Holm correction, skill map, review gate |
| **Knowledge Graph** | Teacher → data → tuned students → measured skills → tools; adapter statistics and token projection; SVG / JSON / GraphML export |
| **Agent Playground** | One message through several models side by side (tool calls, evidence, divergence from the teacher); human accept / override, overrides become examples |
| **Model Map** | Decision graph of observable actions, per-layer representation map (untrained vs trained, cluster quality), word influence and layer-by-layer predictions for one decision |
| **Weight Lab** | Exact adapter arithmetic: strength, seed averaging, skill merging, layer / module masks, rank compression; dev evaluation per skill; originals untouched |
| **Distillation Lens** | Skill space (each skill: untrained → trained vs teacher, gap closed); distance to the teacher over training (teacher-forced surprise and top-1 agreement at saved snapshots); word heatmap of which teacher tokens the student learned to expect |
| **Model Factory** | What each adapter changed (measured from its weights), artifact provenance, and merged exports as new hashed copies; originals are never modified |
| **System Settings** | Runtime endpoints (loopback only), theme, accent, density, contrast, text scale, motion |

![Distillation Lens: skill space, distance to the teacher, word heatmap](docs/images/distillation-lens.png)
<sub>Distillation Lens on a validation run (tiny random-weight CPU student, mock teacher): shows the instrument working, not a learning result.</sub>

![Knowledge Studio: map of meaning with the student's real search results for one question](docs/images/knowledge-studio-map.png)
<sub>Map of meaning on FORGE's own docs with a stand-in embedding service.</sub>

![Knowledge Graph inspector: adapter statistics and token projection](docs/images/knowledge-graph-inspector.webp)

![Model Observatory: local inventory with teacher/student eligibility](docs/images/observatory-inventory.png)

<details>
<summary>Feature detail by area</summary>

| Area | Delivered |
|---|---|
| Discovery | Ollama, LM Studio (files + REST, slug-matched; no duplicate rows), HF cache, folders, OpenAI-compatible endpoints; header-only GGUF/safetensors readers |
| Eligibility | Model kind (generative / encoder / embedding / vision / speech / seq2seq); non-generative models inventoried but hidden and role-ineligible; per-role checklists incl. license |
| Parameters | Stored vs. unique vs. non-embedding counts; tied `lm_head` duplicates detected |
| Engine | Seeded synthetic catalog tasks and doc-QA over knowledge packs; group/document-level splits; strict JSON action protocol; hidden-reasoning stripping |
| Knowledge | Ingest + chunking, BM25 + embedding hybrid search (RRF), teacher-written questions with verbatim-answer and leakage checks, verified unanswerable questions, citation-aware scoring |
| Datasets | Per-turn records, completion-only loss mask, exact token-prefix assertion, no truncation, shared eligible ids across arms, provenance hashes |
| Training | Transformers `Trainer` + PEFT LoRA (r16/α32, all-linear, bf16, grad-ckpt); each arm × seed in its own process; pre-flight gates; zero-adapter logit equality; base hash before = after |
| Statistics | Seed × group paired matrix, crossed bootstrap, exact/MC sign-flip, McNemar (diagnostic), Holm, power planner, review gate |
| Security | Loopback bind, Host allowlist, per-session token on mutations, loopback-only runtime endpoints, path confinement, `trust_remote_code=False`, `local_files_only=True` |

</details>

## Claims FORGE never makes

Broad reasoning transfer · clinical validity · deployment readiness · causal speed-ups across backends ·
"visualized chain of thought". A passing review gate means *candidate for human review*, nothing more.
See [docs/VALIDATION.md](docs/VALIDATION.md) for exactly what has and has not been executed.
Security and robustness controls, with how each is checked: [docs/HARDENING.md](docs/HARDENING.md). Release history: [CHANGELOG.md](CHANGELOG.md).

## Developing

```powershell
.\scripts\test.ps1                 # backend test suite (190 tests)
.\scripts\launch.ps1 -Mode dev     # Vite dev server with hot reload
```

```
backend/forge/   api/ engine/ knowledge/ analysis/ graphs/ providers/ registry/ jobs/ security/ hardware/
backend/tests/   pytest suite (CPU-only end-to-end included)
frontend/src/    React 19 + TypeScript + Vite + Tailwind v4: lib/ components/ pages/
scripts/         probe-host setup get-student verify-gpu launch test
docs/            ARCHITECTURE  RESEARCH_PROTOCOL  FIRST_RUN  VALIDATION  WSL2  images/
```

Architecture: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) · Research protocol: [docs/RESEARCH_PROTOCOL.md](docs/RESEARCH_PROTOCOL.md)
