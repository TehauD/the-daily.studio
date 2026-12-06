import { useId, useState, type ReactNode } from "react";

/** Plain-language definitions shown wherever a technical word appears (hover or keyboard focus). */
export const GLOSSARY: Record<string, { term: string; plain: string }> = {
  teacher: { term: "Teacher", plain: "A large, capable model (run in LM Studio) whose good answers become the examples the small model learns from." },
  student: { term: "Student", plain: "The small model being trained. It runs on this PC and is never sent anywhere." },
  adapter: { term: "Adapter (LoRA)", plain: "A small add-on file of learned changes. The original model is never modified; remove the adapter and you are back where you started." },
  distillation: { term: "Distillation", plain: "Teaching a small model to imitate a larger one on specific tasks, using the larger model's checked successful work." },
  study: { term: "Study", plain: "One frozen, recorded experiment: which models, which tasks, which settings. Its plan is hashed so nobody can change it afterwards." },
  seal: { term: "Seal", plain: "Locks the final test set until the very end, so decisions made while building can't quietly be tuned to it." },
  split: { term: "Train / dev / test", plain: "Tasks are divided up front: train is learned from, dev guides decisions, test is the sealed final exam." },
  skill: { term: "Skill", plain: "One kind of job the agent does (for example ‘route a ticket’). Results are reported per skill." },
  tool: { term: "Tool", plain: "A read-only action the agent can take, such as looking up a table row or calculating a date. Tools never change data." },
  strict: { term: "Strict success", plain: "The task counts as done only if the final answer is right AND the agent followed the rules (valid tool calls, evidence for its answer)." },
  ci: { term: "Confidence interval", plain: "The range the true effect plausibly lies in given the data. A wide range means ‘not enough evidence yet’." },
  heldout: { term: "Held-out", plain: "Tasks the model never saw during training. Only held-out results say anything about real improvement." },
  notfound: { term: "NOT_FOUND", plain: "The correct answer when the information doesn't exist. Saying ‘I can't find that’ is better than a confident guess." },
  vram: { term: "VRAM", plain: "The graphics card's own memory. Models and training must fit inside it." },
  gguf: { term: "GGUF", plain: "A compressed model file format used by LM Studio and Ollama for running models — not for training." },
  weightlab: { term: "Weight Lab", plain: "Mix, scale and trim trained adapters with exact math, then measure what each change does." },
  thermal: { term: "Thermal pause", plain: "If the graphics card gets too hot, work waits at a safe point until it cools. Results are unchanged." },
  arm: { term: "Arm", plain: "One way of training inside a study — e.g. distilled from the teacher, the shuffled-answer control, or distillation plus feedback (DPO). Every arm is measured on the same tasks." },
  seed: { term: "Seed", plain: "A repeat of the same arm with different randomness. Gains that hold across seeds are not luck." },
  run: { term: "Run", plain: "One arm trained with one seed: it produces one adapter." },
  variant: { term: "Variant", plain: "A changed copy of a trained student — quantized (smaller) in Ship, or mixed and trimmed in Weight Lab — measured on the same tasks as the original." },
  checkpoint: { term: "Checkpoint", plain: "A saved point in a model's own pretraining, published by its makers (e.g. Pythia step 1000). Chart a skill across checkpoints in History." },
  control: { term: "Negative control", plain: "An arm trained on the same examples with the answers shuffled. If it gains too, the score is rewarding format, not skill." },
  baseline: { term: "Prompting baseline", plain: "The untrained student shown a few worked examples. Training is worth it only if it beats this cheaper option." },
  power: { term: "Power", plain: "How likely a study is to detect a real gain of a given size. Frozen before training, so a 'no gain' result can be read honestly." },
  dpo: { term: "Feedback (DPO)", plain: "Training on pairs: the teacher's verified answer preferred over the student's own mistake. Runs after distillation." },
  specialists: { term: "Specialists + router", plain: "One small adapter per skill on the same base model, and a router that reads each request and picks the expert. Compared with one generalist." },
  moe: { term: "Mixture of experts (MoE)", plain: "A model whose layers hold many small expert networks; a router uses only a few per word. It needs memory for all of them but computes with only a few." },
  pack: { term: "Task pack", plain: "A use case as data — the agent's job, tools, synthetic tables and verified tasks — to give a colleague. No code." },
  bundle: { term: "Reproducibility bundle", plain: "A study's raw results and analyses, every file hashed, so a reviewer can recompute every number." },
  release: { term: "Release bundle", plain: "Model card, reports and the recorded human decision for a study — for the people deciding about use." },
  human: { term: "Human review", plain: "People decide. FORGE measures and explains; it never approves a model for use." },
};

/** <Term k="adapter">adapter</Term> — underlined word with a plain-language explanation on hover and focus. */
export function Term({ k, children }: { k: keyof typeof GLOSSARY | string; children?: ReactNode }) {
  const g = GLOSSARY[k];
  const id = useId();
  const [open, setOpen] = useState(false);
  if (!g) return <>{children}</>;
  return (
    <span className="relative inline-block" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button type="button" aria-describedby={open ? id : undefined} onFocus={() => setOpen(true)} onBlur={() => setOpen(false)}
        className="cursor-help border-b border-dotted border-ink-3 text-inherit outline-none focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-accent-soft">
        {children ?? g.term}
      </button>
      {open && (
        <span role="tooltip" id={id} className="absolute left-0 top-full z-50 mt-1 w-[260px] max-w-[80vw] rounded-[var(--radius)] border border-line-strong bg-surface p-2.5 text-left text-[12px] font-normal normal-case leading-snug tracking-normal text-ink-2 shadow-lg">
          <b className="mb-0.5 block text-ink">{g.term}</b>{g.plain}
        </span>
      )}
    </span>
  );
}
