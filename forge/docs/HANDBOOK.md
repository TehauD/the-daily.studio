# FORGE handbook

Start with the README (install and first study). This page is the map of everything else, in the order you meet it.
Words are defined once in [GLOSSARY.md](GLOSSARY.md).

| step in the app | read |
|---|---|
| **Set up** — install, GPU, models | [FIRST_RUN.md](FIRST_RUN.md), [WSL2.md](WSL2.md), [OLMO3.md](OLMO3.md) |
| **Set up → Models** — understand a model: architecture, data, checkpoints | [MODEL_PROFILE.md](MODEL_PROFILE.md) |
| **Build it** — an agent or a document pack; your own data | [USE_CASES.md](USE_CASES.md), [LOADING_DATA.md](LOADING_DATA.md) |
| **Build it → Experiment Studio** — the study design, presets, speed | [RESEARCH_PROTOCOL.md](RESEARCH_PROTOCOL.md), [TURBO.md](TURBO.md), [AUTOTUNE.md](AUTOTUNE.md) |
| **Feedback** — preference learning after distillation | [PREFERENCE.md](PREFERENCE.md) |
| **Specialists + router** — a team of small experts vs one generalist | [SPECIALISTS.md](SPECIALISTS.md) |
| **Did it work?** — Evidence, controls, power, forgetting | [EVIDENCE.md](EVIDENCE.md), [RIGOR.md](RIGOR.md), [BENCH.md](BENCH.md) |
| **Run the whole protocol** — in the app (Pipeline) or one command | [VALIDATION_KIT.md](VALIDATION_KIT.md) |
| **Ship** — make it smaller, GGUF for LM Studio, vLLM | [QUANTIZATION.md](QUANTIZATION.md) |
| **Share & decide** — task packs, bundles, release | [SHARING.md](SHARING.md) |
| **What FORGE has and has not validated** | [VALIDATION.md](VALIDATION.md) |
| **How it is built** | [ARCHITECTURE.md](ARCHITECTURE.md), [DESIGN.md](DESIGN.md), [HARDENING.md](HARDENING.md) |
| **Not built (design only, gated)** | [REAL_REQUESTS.md](REAL_REQUESTS.md) |

Retired: `SKILL_CHECK.md` described `scripts/skill-check.ps1`, which now forwards to the validation kit; see VALIDATION_KIT.md.
