import { useMemo, useState } from "react";
import { Explain } from "../components/Explain";
import { Figure, Limits } from "../components/results";
import { Badge, Button, Empty, ErrorLine, Field, Notice, PageHeader, Panel, Prov, Segmented, Skeleton, cx, inputCls, td, th, tr } from "../components/ui";
import { api, qs } from "../lib/api";
import { goto } from "../lib/handoff";
import { useAction, useApi } from "../lib/hooks";
import type { Model } from "../lib/types";

interface Arch { model_type: string | null; class: string | null; hidden: number | null; layers: number | null; heads: number | null; kv_heads: number | null; head_dim: number | null;
  intermediate: number | null; vocab: number | null; context: number | null; attention: string | null; attention_layers: { full: number | null; sliding: number; window: number | null; pattern: string[] | null };
  positions: string; rope_theta: number | null; rotary_pct: number | null; mlp: string; mlp_gated: boolean; activation: string | null; norm: string | null; parallel_residual: boolean | null; tied_embeddings: boolean; dtype: string | null;
  moe: { experts: number; active: number; shared: number; expert_width: number | null } | null }
interface Params { total: number; basis: string; parts: { part: string; params: number; share: number }[]; active_per_token?: number }
interface Family { id: string; name: string; architecture: string; sizes: string[]; data: string; method: string; checkpoints: string; study: string; card: string }
interface ProfileT { source: "local" | "hub"; name: string; repo: string; revision: string | null; path: string | null; architecture: Arch | null;
  params: { exact: Params | null; computed: Params | null }; declared: { license?: string | null; datasets?: string[]; base_model?: string[]; language?: string[]; has_model_card?: boolean } | null;
  family: Family | null; download_bytes?: number; honesty: string }
interface Ckpt { revision: string; step: number | null; stage: string | null; tokens: string | null }
interface CkptT { repo: string; count: number; with_steps: number; stages: Record<string, number>; revisions: Ckpt[] }

const n = (v: number | null | undefined) => (v == null ? "—" : v >= 1e9 ? `${(v / 1e9).toFixed(2)}B` : v >= 1e6 ? `${(v / 1e6).toFixed(1)}M` : v >= 1e3 ? `${(v / 1e3).toFixed(1)}K` : String(v));
const PART_COLOR: Record<string, string> = { embeddings: "var(--cat-1)", attention: "var(--cat-2)", mlp: "var(--cat-3)", norms: "var(--cat-4)", "output head": "var(--cat-7)", router: "var(--cat-8)", other: "var(--ink-3)" };

/** One decoder block, drawn from the config: what a token passes through, N times. */
function Diagram({ a }: { a: Arch }) {
  const W = 640, H = 190;
  const box = (x: number, y: number, w: number, h: number, label: string, sub: string, c: string) => (
    <g><rect x={x} y={y} width={w} height={h} rx={6} fill={`color-mix(in oklab, ${c} 14%, var(--surface))`} stroke={c} />
      <text x={x + w / 2} y={y + h / 2 - 3} textAnchor="middle" fontSize={11.5} fill="var(--ink)" fontWeight={600}>{label}</text>
      <text x={x + w / 2} y={y + h / 2 + 12} textAnchor="middle" fontSize={9.5} fill="var(--ink-2)">{sub}</text></g>);
  const arrow = (x1: number, x2: number, y: number) => <line x1={x1} x2={x2 - 4} y1={y} y2={y} stroke="var(--ink-3)" markerEnd="url(#arr)" />;
  return (
    <Figure title="How a token flows through it" caption={<>Drawn from config.json. The block in the dashed frame repeats {a.layers ?? "?"} times{a.parallel_residual ? "; attention and MLP run in parallel on the same input (GPT-NeoX style)" : "; attention, then MLP, each with a residual connection"}.</>}>
      <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full max-w-[820px]" role="img" aria-label={`Architecture: embeddings, ${a.layers} blocks of attention and MLP, norm, output head`}>
        <defs><marker id="arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="var(--ink-3)" /></marker></defs>
        {box(6, 70, 96, 50, "Embeddings", `${n(a.vocab)} tokens × ${a.hidden}`, PART_COLOR.embeddings)}
        {arrow(102, 140, 95)}
        <rect x={140} y={18} width={330} height={154} rx={10} fill="none" stroke="var(--line-strong)" strokeDasharray="5 4" />
        <text x={150} y={34} fontSize={10.5} fill="var(--ink-2)">× {a.layers ?? "?"} blocks</text>
        {box(156, 46, 140, 56, "Attention", `${a.heads ?? "?"} heads · ${a.kv_heads ?? "?"} k/v · ${a.positions}`, PART_COLOR.attention)}
        {box(314, a.parallel_residual ? 46 : 108, 140, 56, a.moe ? "Experts (MoE)" : "MLP", a.moe ? `${a.moe.experts} experts · router picks ${a.moe.active}` : `${a.mlp_gated ? "gated" : "plain"} · ${n(a.intermediate)} wide · ${a.activation ?? ""}`, PART_COLOR.mlp)}
        {!a.parallel_residual && <line x1={296} x2={310} y1={74} y2={130} stroke="var(--ink-3)" markerEnd="url(#arr)" />}
        <text x={156} y={128} fontSize={9.5} fill="var(--ink-2)">{a.norm ?? "norm"} before each</text>
        <text x={156} y={142} fontSize={9.5} fill="var(--ink-2)">{a.attention_layers.sliding ? `${a.attention_layers.sliding} sliding-window (${a.attention_layers.window}) · ${a.attention_layers.full} full` : "full attention in every block"}</text>
        {arrow(470, 500, 95)}
        {box(500, 70, 132, 50, "Output head", a.tied_embeddings ? "shares the embedding matrix" : `${a.hidden} → ${n(a.vocab)} logits`, PART_COLOR["output head"])}
      </svg>
    </Figure>
  );
}

function ParamBar({ p }: { p: Params }) {
  return (
    <div>
      <div className="flex h-5 w-full overflow-hidden rounded" role="img" aria-label={`Parameters: ${p.parts.map((x) => `${x.part} ${(x.share * 100).toFixed(0)}%`).join(", ")}`}>
        {p.parts.filter((x) => x.params > 0).map((x) => <span key={x.part} title={`${x.part}: ${n(x.params)}`} style={{ width: `${x.share * 100}%`, background: PART_COLOR[x.part] ?? "var(--ink-3)" }} />)}
      </div>
      <ul className="mt-2 grid gap-x-4 gap-y-1 text-[12px] sm:grid-cols-2">
        {p.parts.map((x) => <li key={x.part} className="flex items-center justify-between gap-2"><span className="flex items-center gap-1.5 text-ink-2"><span className="inline-block h-2.5 w-2.5 rounded-sm" style={{ background: PART_COLOR[x.part] ?? "var(--ink-3)" }} />{x.part}</span>
          <span className="num font-mono text-ink">{n(x.params)} <span className="text-ink-3">· {(x.share * 100).toFixed(1)}%</span></span></li>)}
      </ul>
    </div>
  );
}

function Checkpoints({ repo }: { repo: string }) {
  const [list, setList] = useState<CkptT | null>(null);
  const [filter, setFilter] = useState("");
  const [all, setAll] = useState(false);
  const [started, setStarted] = useState<Record<string, boolean>>({});
  const act = useAction();
  const rows = useMemo(() => (list?.revisions ?? []).filter((r) => !filter || r.revision.toLowerCase().includes(filter.toLowerCase())), [list, filter]);
  return (
    <Panel title="Checkpoints" prov={<Prov kind="declared" source="the repository's published branches" />}
      right={<Explain title="Checkpoints" what={<>Snapshots of the model saved during its own training, published as branches of the Hub repository. Running the same tasks on several of them shows when a skill appeared.</>}
        read={<ul className="list-disc space-y-1 pl-4"><li>Download a few spread-out checkpoints (early, middle, final), then open <b>History → Checkpoint timeline</b> and measure each on the study's tasks.</li><li>Each download is a full copy of the weights at that step.</li></ul>} />}>
      {!list ? (
        <div className="space-y-2"><p className="text-[12.5px] text-ink-2">Ask the Hub which training checkpoints <span className="font-mono">{repo}</span> publishes.</p>
          <Button icon="search" busy={act.busy} onClick={() => void act.run(async () => setList(await api.get<CkptT>(`/api/profile/checkpoints${qs({ repo })}`)))}>List published checkpoints</Button>
          <ErrorLine error={act.error} /></div>
      ) : (
        <>
          <p className="mb-2 text-[12.5px] text-ink-2"><b className="text-ink">{list.count}</b> revision(s), {list.with_steps} with a training step{Object.keys(list.stages).length > 1 ? ` across stages: ${Object.entries(list.stages).map(([k, v]) => `${k} (${v})`).join(", ")}` : ""}.</p>
          <div className="mb-2 max-w-xs"><input aria-label="Filter checkpoints" className={inputCls} placeholder="filter, e.g. step1000 or stage2" value={filter} onChange={(e) => setFilter(e.target.value)} /></div>
          <div className="max-h-[360px] overflow-auto" tabIndex={0} aria-label="Checkpoints, scrollable"><table className="w-full min-w-[460px] text-[12px]">
            <thead className="sticky top-0 bg-surface"><tr><th className={th}>revision</th><th className={cx(th, "text-right")}>step</th><th className={th}>stage</th><th className={cx(th, "text-right")}>tokens</th><th className={th} /></tr></thead>
            <tbody>{(all ? rows : rows.slice(0, 40)).map((r) => (
              <tr key={r.revision} className={tr}><td className={cx(td, "font-mono")}>{r.revision}</td><td className={cx(td, "num text-right font-mono")}>{r.step ?? "—"}</td><td className={td}>{r.stage ?? "—"}</td>
                <td className={cx(td, "num text-right font-mono")}>{r.tokens ?? "—"}</td>
                <td className={cx(td, "text-right")}>{started[r.revision] ? <Badge tone="good">downloading — see jobs</Badge>
                  : <Button size="sm" icon="download" busy={act.busy} onClick={() => void act.run(async () => { await api.post("/api/hub/download", { repo, revision: r.revision }); setStarted((x) => ({ ...x, [r.revision]: true })); })}>Download</Button>}</td></tr>))}</tbody></table></div>
          {rows.length > 40 && !all && <button type="button" className="mt-1 text-[12px] text-accent underline" onClick={() => setAll(true)}>Show all {rows.length}</button>}
          <div className="mt-3 flex flex-wrap items-center gap-2"><Button size="sm" icon="clock" onClick={() => goto("history")}>Open the checkpoint timeline</Button>
            <span className="text-[11.5px] text-ink-3">After a download finishes, run discovery (Model Observatory) so the checkpoint can be measured.</span></div>
          <ErrorLine error={act.error} />
        </>)}
    </Panel>
  );
}

/** Understand a model before training it: architecture, where its parameters are, what it was trained on, and its checkpoints. */
export default function ModelProfile() {
  const models = useApi<{ models: Model[] }>("/api/models");
  const fams = useApi<{ families: Family[] }>("/api/profile/families");
  const local = (models.data?.models ?? []).filter((m) => m.provider.startsWith("huggingface") || m.provider === "local_directory");
  const [src, setSrc] = useState<"local" | "hub">("local");
  const [mid, setMid] = useState<string>("");
  const [repo, setRepo] = useState("");
  const [hubRepo, setHubRepo] = useState<string | null>(null);
  const localId = mid || local[0]?.id || "";
  const p = useApi<ProfileT>(src === "local" ? (localId ? `/api/profile/local/${localId}` : null) : hubRepo ? `/api/profile/hub${qs({ repo: hubRepo })}` : null);
  const d = p.data && ((src === "local" && p.data.source === "local") || (src === "hub" && p.data.source === "hub")) ? p.data : null;
  const a = d?.architecture;
  const params = d?.params.exact?.parts.length ? d.params.exact : d?.params.computed;
  return (
    <div className="space-y-4">
      <PageHeader kicker="Set up · Models" title="Model Profile"
        subtitle="Understand a model, not just download it: its architecture, where its parameters are, what it was trained on and how — and the checkpoints it was saved at along the way." />
      <Panel title="Which model?">
        <div className="flex flex-wrap items-end gap-3">
          <Segmented label="Source" value={src} onChange={setSrc} options={[{ value: "local", label: "On this machine" }, { value: "hub", label: "On the Hub" }]} />
          {src === "local" ? (
            <div className="min-w-[260px] flex-1"><Field label="Model"><select className={inputCls} value={localId} onChange={(e) => setMid(e.target.value)}>
              {!local.length && <option value="">— no local models: download one or look one up on the Hub —</option>}
              {local.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}</select></Field></div>
          ) : (
            <form className="flex min-w-[260px] flex-1 items-end gap-2" onSubmit={(e) => { e.preventDefault(); if (repo.trim()) setHubRepo(repo.trim()); }}>
              <div className="flex-1"><Field label="Repository"><input className={inputCls} value={repo} placeholder="e.g. EleutherAI/pythia-160m" onChange={(e) => setRepo(e.target.value)} /></Field></div>
              <Button type="submit" icon="search" disabled={!repo.trim()}>Look up</Button></form>)}
        </div>
        {src === "hub" && (
          <div className="mt-3 space-y-1.5">
            <div className="text-[12px] text-ink-2">Reproducible research families — open data, methods and checkpoints:</div>
            {(fams.data?.families ?? []).map((f) => (
              <div key={f.id} className="flex flex-wrap items-center gap-1.5"><span className="w-40 shrink-0 text-[12px] font-medium text-ink">{f.name}</span>
                {f.sizes.map((s) => <button key={s} type="button" onClick={() => { setRepo(s); setHubRepo(s); }}
                  className={cx("rounded-full border px-2 py-0.5 font-mono text-[11px] transition", hubRepo === s ? "border-accent bg-accent-soft text-ink" : "border-line text-ink-2 hover:text-ink")}>{s.split("/")[1]}</button>)}</div>))}
          </div>)}
      </Panel>
      <ErrorLine error={p.error} />
      {(src === "local" && !localId) || (src === "hub" && !hubRepo) ? <Panel><Empty icon="layers">Choose a model above.</Empty></Panel> : !d ? (!p.error && <div aria-busy="true">{src === "hub" && <p className="mb-2 text-[12.5px] text-ink-2">Asking the Hugging Face Hub for {hubRepo}'s config and model card (no weights are downloaded)…</p>}<Skeleton h={320} /></div>) : (
        <>
          <div className="grid gap-4 xl:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] [&>*]:min-w-0">
            <Panel title="Architecture" prov={<Prov kind="measured" source="config.json" />}
              right={<Explain title="Architecture" what={<>Every number here is read from the model's own config.json — the same file the training and inference code reads.</>}
                read={<ul className="list-disc space-y-1 pl-4"><li><b>Grouped-query attention</b>: several query heads share one key/value head — smaller memory for long contexts.</li><li><b>Gated MLP</b>: two parallel projections multiplied together (SwiGLU); plain MLPs use one.</li><li><b>Tied embeddings</b>: the output layer reuses the input embedding matrix, saving parameters — matters most for small models.</li><li><b>Sliding-window</b> layers attend only to recent tokens; full layers see the whole context.</li></ul>} />}>
              {!a ? <Empty icon="info">No config.json found.</Empty> : (<>
                <div className="mb-3 grid grid-cols-2 gap-x-4 gap-y-1.5 text-[12.5px] sm:grid-cols-3">
                  {[["type", a.model_type], ["layers", a.layers], ["width (hidden)", a.hidden], ["attention", a.attention], ["head size", a.head_dim], ["MLP", a.mlp],
                    ["vocabulary", n(a.vocab)], ["context", n(a.context)], ["positions", `${a.positions}${a.rotary_pct != null && a.rotary_pct < 1 ? ` (${a.rotary_pct * 100}% of each head)` : ""}${a.rope_theta ? ` · θ ${n(a.rope_theta)}` : ""}`],
                    ["norm", a.norm], ["embeddings", a.tied_embeddings ? "tied to output" : "separate from output"], ["weights stored as", a.dtype]].map(([k, v]) => (
                    <div key={String(k)}><div className="text-[11px] text-ink-3">{k}</div><div className="font-mono text-[12px] text-ink break-words">{v == null || v === "" ? "—" : String(v)}</div></div>))}
                </div>
                <Diagram a={a} />
                {a.attention_layers.pattern && <p className="mt-2 text-[11.5px] text-ink-2">Layer pattern (first {a.attention_layers.pattern.length}): {a.attention_layers.pattern.map((x) => (x.includes("sliding") ? "S" : "F")).join(" ")} — S sliding window, F full.</p>}
              </>)}
            </Panel>
            <div className="space-y-4">
              <Panel title="Where the parameters are" prov={<Prov kind={d.params.exact?.parts.length ? "measured" : "computed"} source={params?.basis ?? ""} />}>
                {!params ? <Empty icon="info">Not enough information to count parameters.</Empty> : (<>
                  <div className="mb-2 text-[13px] text-ink-2"><b className="num font-mono text-[18px] text-ink">{n(params.total)}</b> parameters{d.params.exact && !d.params.exact.parts.length ? <> · exact total {n(d.params.exact.total)} (Hub)</> : null}</div>
                  <ParamBar p={params} />
                  {params.active_per_token != null && (
                    <div className="mt-3 rounded-[var(--radius)] border border-line bg-surface-2 p-2.5 text-[12.5px] text-ink-2">
                      <b className="text-ink">Mixture of experts:</b> about <b className="num font-mono text-ink">{n(params.active_per_token)}</b> parameters work on each token, out of {n(params.total)} in total.
                      It is as large in memory as a dense model of {n(params.total)} — every expert must be loaded — but each token costs about as much compute as a {n(params.active_per_token)} model.</div>)}
                  {d.params.exact?.parts.length && d.params.computed ? <p className="mt-2 text-[11.5px] text-ink-3">The formula from config.json gives {n(d.params.computed.total)} — a check on the layout reading.</p> : null}
                  {a && a.vocab && params.total < 5e8 && <p className="mt-2 text-[11.5px] text-ink-2">In small models the vocabulary is a large share of all parameters — one reason tied embeddings are common at this size.</p>}
                </>)}
              </Panel>
              <Panel title="Data and method" prov={<Prov kind="declared" source="the publisher — not verified by FORGE" />}>
                <dl className="space-y-1.5 text-[12.5px]">
                  {d.family && <><dt className="text-[11px] text-ink-3">family</dt><dd className="text-ink">{d.family.name} — {d.family.architecture}</dd>
                    <dt className="text-[11px] text-ink-3">training data</dt><dd className="text-ink-2">{d.family.data}</dd>
                    <dt className="text-[11px] text-ink-3">training method</dt><dd className="text-ink-2">{d.family.method}</dd>
                    <dt className="text-[11px] text-ink-3">checkpoints</dt><dd className="text-ink-2">{d.family.checkpoints}</dd></>}
                  <dt className="text-[11px] text-ink-3">model card says</dt>
                  <dd className="text-ink-2">{d.declared?.has_model_card === false ? "no model card shipped with the files" : <>licence {d.declared?.license ?? "—"}{d.declared?.datasets?.length ? ` · datasets ${d.declared.datasets.join(", ")}` : ""}{d.declared?.base_model?.length ? ` · based on ${d.declared.base_model.join(", ")}` : ""}</>}</dd>
                </dl>
                {d.family && <a className="mt-2 inline-block text-[12px] text-accent underline" href={d.family.card} target="_blank" rel="noreferrer">Read the publisher's card</a>}
                {!d.family && <p className="mt-2 text-[11.5px] text-ink-3">Not one of the reproducible research families FORGE describes (Pythia, SmolLM2, OLMo); only the model card's own fields are shown.</p>}
              </Panel>
            </div>
          </div>
          {d.family && <Notice tone="info"><b>Try with FORGE:</b> {d.family.study}</Notice>}
          {d.repo.includes("/") ? <Checkpoints key={d.repo} repo={d.repo} /> : <Panel title="Checkpoints"><Empty icon="info">This local model has no Hub repository name, so its published checkpoints cannot be listed.</Empty></Panel>}
          <Limits>{d.honesty}</Limits>
        </>)}
    </div>
  );
}
