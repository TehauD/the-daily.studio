import { useState } from "react";
import { Limits } from "../components/results";
import { BundlePanel, PackInstall, PackShare } from "../components/Share";
import { Button, Empty, Field, Notice, PageHeader, Panel, Prov, inputCls } from "../components/ui";
import { goto, takeHandoff } from "../lib/handoff";
import { useApi } from "../lib/hooks";
import { usePrefs } from "../lib/prefs";

interface AgentShort { id: string; name: string; steps?: { tasks?: { status?: string | null } } }

/** Every file that leaves FORGE on purpose, in one place — grouped by who it is for. */
export default function Share() {
  const { prefs } = usePrefs();
  const sid = prefs.activeStudy ?? null;
  const agents = useApi<AgentShort[]>("/api/agents");
  const [aid, setAid] = useState<string>(() => takeHandoff("share.agent") ?? "");
  const [installed, setInstalled] = useState<string | null>(null);
  const rel = useApi<{ bundles: { name: string; bytes: number; sha256: string }[] }>(sid ? `/api/studies/${sid}/signoffs` : null);
  const list = agents.data ?? [];
  const pick = aid || list[0]?.id || "";
  const cur = list.find((a) => a.id === pick);
  return (
    <div className="space-y-5">
      <PageHeader kicker="Share & decide" title="Share"
        subtitle="Every file that leaves FORGE, grouped by who it is for. Nothing is uploaded: you choose where each file goes. Synthetic data only." />

      <section aria-labelledby="sh-uc" className="space-y-2">
        <h2 id="sh-uc" className="text-[15px] font-semibold text-ink">For a colleague who wants the same use case — <span className="font-normal text-ink-2">task packs</span></h2>
        <p className="text-[12.5px] text-ink-2">An agent's job, tools, synthetic tables and verified practice tasks. Data only; their FORGE re-checks every task when they install it.</p>
        <div className="grid gap-4 xl:grid-cols-2 [&>*]:min-w-0">
          <div className="space-y-2">
            {!list.length ? <Panel title="Share one of your agents"><Empty icon="agent">No agents yet — build one in Agent Studio.</Empty></Panel> : (<>
              <div className="max-w-sm"><Field label="Agent to share"><select className={inputCls} value={pick} onChange={(e) => setAid(e.target.value)}>{list.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}</select></Field></div>
              {cur && <PackShare key={cur.id} aid={cur.id} name={cur.name} />}
            </>)}
          </div>
          <div className="space-y-2">
            <PackInstall onInstalled={(id) => setInstalled(id)} />
            {installed && <Notice tone="info">Installed as a new agent. <Button size="sm" onClick={() => goto("agent-studio")}>Open Agent Studio</Button></Notice>}
          </div>
        </div>
      </section>

      <section aria-labelledby="sh-rb" className="space-y-2">
        <h2 id="sh-rb" className="text-[15px] font-semibold text-ink">For a reviewer who wants to check the numbers — <span className="font-normal text-ink-2">reproducibility bundles</span> <span className="text-[12px] font-normal text-ink-3">(study chosen in the top bar)</span></h2>
        <BundlePanel sid={sid} />
      </section>

      <section aria-labelledby="sh-rel" className="space-y-2">
        <h2 id="sh-rel" className="text-[15px] font-semibold text-ink">For the people deciding — <span className="font-normal text-ink-2">release bundles</span></h2>
        <Panel title="Release bundles" prov={<Prov kind="computed" source="built in Governance with a recorded decision" />}
          right={<Button size="sm" icon="seal" onClick={() => goto("governance")}>Decide & build in Governance</Button>}>
          <p className="mb-2 text-[12.5px] text-ink-2">Model card, the reports for each audience, the audit trail and the recorded human decision for the study. Built in Governance, because a release always carries a decision.</p>
          {!sid ? <Empty icon="dot">Choose a study in the top bar.</Empty> : !(rel.data?.bundles ?? []).length ? <Empty icon="dot">No release bundle for this study yet.</Empty> : (
            <ul className="space-y-1">{rel.data!.bundles.map((b) => (
              <li key={b.name} className="flex flex-wrap items-center justify-between gap-2 text-[12px]"><a className="font-mono text-accent underline" href={`/api/studies/${sid}/release/${b.name}`} download>{b.name}</a>
                <span className="font-mono text-ink-3">{(b.bytes / 1e6).toFixed(2)} MB · sha256 {b.sha256.slice(0, 12)}…</span></li>))}</ul>)}
        </Panel>
      </section>
      <Limits>Task packs and bundles hold synthetic data only. FORGE never uploads them; check what you share before sending it.</Limits>
    </div>
  );
}
