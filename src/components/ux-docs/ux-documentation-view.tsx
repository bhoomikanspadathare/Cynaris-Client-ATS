'use client';

import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Archive,
  CheckCircle2,
  Download,
  FileText,
  FolderOpen,
  GitBranch,
  Layers,
  LayoutGrid,
  Network,
  Users,
} from 'lucide-react';
import { PageHeader } from '@/components/page-header';
import { Badge, Card, SectionHeader } from '@/components/ui/primitives';
import { Button } from '@/components/ui/button';
import { TextSwap } from '@/components/ui/motion';
import {
  CARD_SORT_DISCLAIMER,
  CARD_SORT_MATRIX,
  CARD_SORT_PARTICIPANTS,
  DESIGN_DECISIONS,
  PUBLIC_SURFACES,
  SITEMAP_SECTIONS,
  USER_FLOWS,
  WIREFRAME_SCREENS,
} from './data';
import {
  generateSitemapSvg,
  generateUserFlowSvg,
  generateWireframeFlowSvg,
  generateWireframeScreenSvg,
} from './svg-generators';
import {
  ZIP_MANIFEST,
  buildUxDocumentationZipFiles,
  createZipBlob,
  downloadBlob,
} from './zip-export';
import { DiagramViewer } from './diagram-viewer';

const QUICK_LINKS = [
  { href: '#sitemap', label: '1. IA Sitemap', icon: Network },
  { href: '#flow-1', label: '2. Flow 1 · Job Publishing', icon: GitBranch },
  { href: '#flow-2', label: '3. Flow 2 · Candidate Triage', icon: GitBranch },
  { href: '#flow-3', label: '4. Flow 3 · Interviews & Feedback', icon: GitBranch },
  { href: '#card-sorting', label: '5. Card Sorting (5)', icon: Users },
  { href: '#wireframes', label: '6. Lo-Fi Wireframes (9)', icon: LayoutGrid },
  { href: '#annotations', label: '7. Design Decisions', icon: FileText },
];

const FLOW_SVG_FILENAME: Record<'flow-1' | 'flow-2' | 'flow-3', string> = {
  'flow-1': 'flow-1-job-creation-publishing.svg',
  'flow-2': 'flow-2-candidate-triage-evaluation.svg',
  'flow-3': 'flow-3-interview-scheduling-feedback.svg',
};

const WIREFRAME_FLOW_FILENAME: Record<'flow-1' | 'flow-2' | 'flow-3', string> = {
  'flow-1': 'flow-1-wireframes.svg',
  'flow-2': 'flow-2-wireframes.svg',
  'flow-3': 'flow-3-wireframes.svg',
};

export function UxDocumentationView() {
  const [exportState, setExportState] = useState<'idle' | 'exported'>('idle');
  const [manifestOpen, setManifestOpen] = useState(false);

  const sitemapSvg = useMemo(() => generateSitemapSvg(), []);
  const flowSvgs = useMemo(
    () => ({
      'flow-1': generateUserFlowSvg('flow-1'),
      'flow-2': generateUserFlowSvg('flow-2'),
      'flow-3': generateUserFlowSvg('flow-3'),
    }),
    [],
  );
  const wireframeScreenSvgs = useMemo(() => {
    const map: Record<string, string> = {};
    for (const wf of WIREFRAME_SCREENS) {
      map[wf.id] = generateWireframeScreenSvg(wf.id);
    }
    return map;
  }, []);

  const handleExportZip = () => {
    const files = buildUxDocumentationZipFiles();
    const blob = createZipBlob(files);
    downloadBlob(blob, 'Source_ATS_UX_Documentation.zip');
    setExportState('exported');
    setTimeout(() => setExportState('idle'), 2600);
  };

  const handleDownloadFlowWireframes = (flowId: 'flow-1' | 'flow-2' | 'flow-3') => {
    const svg = generateWireframeFlowSvg(flowId);
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    downloadBlob(blob, WIREFRAME_FLOW_FILENAME[flowId]);
  };

  const exportLabel =
    exportState === 'exported' ? 'Exported .zip (14)' : 'Export .zip';

  return (
    <div className="pb-24 md:pb-16">
      <PageHeader
        title="UX Research & Design Documentation"
        subtitle="Week 3 Milestone — Information Architecture sitemap, 3 primary user flows, illustrative card sorting (5 participants), grayscale low-fidelity wireframes, and design decisions."
        actions={
          <Button variant="primary" size="md" onClick={handleExportZip}>
            {exportState === 'exported' ? <CheckCircle2 /> : <Download />}
            <span className="sm:hidden">
              <TextSwap>{exportLabel}</TextSwap>
            </span>
            <span className="hidden sm:inline">
              <TextSwap>
                {exportState === 'exported'
                  ? 'Exported .zip (14 files)'
                  : 'Export documentation (.zip)'}
              </TextSwap>
            </span>
          </Button>
        }
      />

      <div className="mx-auto max-w-[1320px] space-y-10 px-6 pt-4">
        {/* Milestone overview & Quick Navigation + ZIP Manifest */}
        <Card className="p-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="positive">7 Complete Sections</Badge>
                <Badge>13 Workspace Routes + 13 External Surfaces</Badge>
                <Badge tone="caution">Card Sort: Illustrative / Sample Data</Badge>
              </div>
              <p className="text-sm text-ink-2">
                Every sitemap node, user flow branch, and wireframe layout reflects the actual
                implemented Source ATS App Router screens, drawers, and design tokens.
              </p>
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setManifestOpen((o) => !o)}
              aria-expanded={manifestOpen}
            >
              <FolderOpen />
              {manifestOpen ? 'Hide ZIP contents' : `View ZIP contents (${ZIP_MANIFEST.length})`}
            </Button>
          </div>

          <nav
            aria-label="Documentation sections"
            className="mt-4 flex flex-wrap gap-2 border-t border-ink/[0.06] pt-4"
          >
            {QUICK_LINKS.map(({ href, label, icon: Icon }) => (
              <a
                key={href}
                href={href}
                className="inline-flex h-8 items-center gap-1.5 rounded-full bg-muted px-3 text-xs font-medium text-ink transition-colors hover:bg-ink/[0.08]"
              >
                <Icon size={13} strokeWidth={1.75} className="text-ink-2" />
                {label}
              </a>
            ))}
          </nav>

          {manifestOpen ? (
            <div className="mt-4 rounded-field bg-recessed p-4">
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-xs font-medium text-ink">
                  <Archive size={14} className="text-ink-2" />
                  Client-side ZIP package structure (no server API required)
                </span>
                <span className="font-mono text-[11px] text-ink-2 tabular-nums">
                  {ZIP_MANIFEST.length} files · 5 folders
                </span>
              </div>
              <ul className="grid gap-1 sm:grid-cols-2">
                {ZIP_MANIFEST.map((path) => (
                  <li key={path} className="truncate font-mono text-[11px] text-ink-2">
                    {path}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </Card>

        {/* 1. Information Architecture / Sitemap */}
        <section id="sitemap" className="scroll-mt-6 space-y-4">
          <SectionHeader
            title="1. Information Architecture / Website Sitemap"
            action={<Badge onCanvas>13 Workspace Sections · 3 Public Groups</Badge>}
          />

          <DiagramViewer
            svg={sitemapSvg}
            alt="Source ATS Website Information Architecture and Sitemap"
            downloadName="source-ats-sitemap.svg"
            caption="Visual hierarchy of authenticated left-sidebar sections, contextual Candidate Profile Drawer overlay, and unauthenticated candidate/client portals."
          />

          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {SITEMAP_SECTIONS.map((sec) => (
              <Card key={sec.id} className="flex flex-col justify-between p-4">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-medium text-ink">{sec.label}</h3>
                    <span className="rounded-full bg-muted px-2 py-0.5 font-mono text-[11px] text-ink-2">
                      {sec.route}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-ink-2">{sec.description}</p>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5 border-t border-ink/[0.06] pt-3">
                  {sec.children.map((ch) => (
                    <span
                      key={`${sec.id}-${ch.label}`}
                      className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-[11px] text-ink-2"
                    >
                      <span className="font-medium text-ink">{ch.label}</span>
                      <span className="opacity-70">({ch.kind})</span>
                    </span>
                  ))}
                </div>
              </Card>
            ))}
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {PUBLIC_SURFACES.map((group) => (
              <Card key={group.group} className="p-4">
                <h3 className="text-xs font-medium uppercase tracking-[0.02em] text-ink-2">
                  {group.group}
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {group.routes.map((r) => (
                    <li key={r.route} className="text-xs">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-medium text-ink">{r.label}</span>
                        <span className="font-mono text-[11px] text-ink-2">{r.route}</span>
                      </div>
                      <p className="mt-0.5 text-ink-2">{r.note}</p>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </section>

        {/* 2, 3, 4. Primary User Flow Diagrams 1–3 */}
        {USER_FLOWS.map((flow) => {
          const sectionNum = flow.number + 1;
          return (
            <section key={flow.id} id={flow.id} className="scroll-mt-6 space-y-4">
              <SectionHeader
                title={`${sectionNum}. User Flow Diagram ${flow.number} — ${flow.title}`}
                action={<Badge onCanvas>{flow.steps.length} Connected Steps</Badge>}
              />

              <Card className="p-4">
                <p className="text-sm text-ink">{flow.subtitle}</p>
                <div className="mt-3 grid gap-3 border-t border-ink/[0.06] pt-3 text-xs sm:grid-cols-3">
                  <div>
                    <span className="block font-medium text-ink-2">Primary Actor</span>
                    <span className="mt-0.5 block text-ink">{flow.actor}</span>
                  </div>
                  <div>
                    <span className="block font-medium text-ink-2">Entry Point</span>
                    <span className="mt-0.5 block text-ink">{flow.entryPoint}</span>
                  </div>
                  <div>
                    <span className="block font-medium text-ink-2">Final Outcome</span>
                    <span className="mt-0.5 block text-ink">{flow.outcome}</span>
                  </div>
                </div>
              </Card>

              <DiagramViewer
                svg={flowSvgs[flow.id]}
                alt={`User Flow ${flow.number}: ${flow.title}`}
                downloadName={FLOW_SVG_FILENAME[flow.id]}
                caption={`Screens traversed: ${flow.screens.join(' → ')}`}
              />

              <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                {flow.steps.map((st) => (
                  <Card key={`${flow.id}-${st.step}`} className="p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-medium text-ink-2 tabular-nums">
                        Step {st.step}
                      </span>
                      <Badge
                        tone={
                          st.kind === 'outcome'
                            ? 'positive'
                            : st.kind === 'decision'
                              ? 'caution'
                              : undefined
                        }
                      >
                        {st.kind}
                      </Badge>
                    </div>
                    <h3 className="mt-2 text-sm font-medium text-ink">{st.title}</h3>
                    <p className="mt-0.5 font-mono text-[11px] text-ink-2">{st.screen}</p>
                    <p className="mt-2 text-xs text-ink-2">{st.detail}</p>
                    {st.kind === 'decision' ? (
                      <div className="mt-3 space-y-1.5 rounded-field bg-muted p-2.5 text-[11px]">
                        <div>
                          <span className="font-medium text-ink">Yes / Primary: </span>
                          <span className="text-ink-2">{st.branchYes}</span>
                        </div>
                        <div>
                          <span className="font-medium text-ink">No / Alternate: </span>
                          <span className="text-ink-2">{st.branchNo}</span>
                        </div>
                      </div>
                    ) : null}
                  </Card>
                ))}
              </div>
            </section>
          );
        })}

        {/* 5. Card Sorting Results (5 Participants — Illustrative / Sample Data) */}
        <section id="card-sorting" className="scroll-mt-6 space-y-4">
          <SectionHeader
            title="5. Card Sorting Results (5 Participants)"
            action={<Badge tone="caution">{CARD_SORT_DISCLAIMER.badge}</Badge>}
          />

          <Card className="border border-caution/30 bg-surface p-4">
            <div className="flex items-start gap-3">
              <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-caution-bg)] text-caution">
                <AlertTriangle size={16} />
              </div>
              <div>
                <h3 className="text-sm font-medium text-ink">{CARD_SORT_DISCLAIMER.title}</h3>
                <p className="mt-1 text-xs text-ink-2">{CARD_SORT_DISCLAIMER.description}</p>
              </div>
            </div>
          </Card>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {CARD_SORT_PARTICIPANTS.map((p) => (
              <Card key={p.id} className="flex flex-col justify-between p-4">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-ink">
                      <span className="inline-flex size-6 items-center justify-center rounded-full bg-ink text-xs font-medium text-canvas tabular-nums">
                        {p.id}
                      </span>
                      {p.archetype}
                    </span>
                    <Badge>{p.categoriesCreated} groups</Badge>
                  </div>
                  <p className="mt-1 text-xs text-ink-2">{p.context}</p>

                  <div className="mt-3 space-y-2">
                    {p.groupings.map((g) => (
                      <div key={g.category} className="rounded-field bg-muted p-2.5">
                        <div className="text-xs font-medium text-ink">{g.category}</div>
                        <div className="mt-1 flex flex-wrap gap-1">
                          {g.cards.map((card) => (
                            <span
                              key={card}
                              className="rounded-full bg-surface px-2 py-0.5 text-[11px] text-ink-2"
                            >
                              {card}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="mt-3 border-t border-ink/[0.06] pt-2.5 text-xs text-ink-2">
                  <span className="font-medium text-ink">IA takeaway: </span>
                  {p.observation}
                </p>
              </Card>
            ))}
          </div>

          <Card className="overflow-hidden p-0">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/[0.06] px-5 py-3.5">
              <div>
                <h3 className="text-sm font-medium text-ink">
                  Resulting Navigation Consensus Matrix
                </h3>
                <p className="text-xs text-ink-2">
                  How the 5 illustrative participant models map domain cards into Source ATS&apos;s
                  navigation structure.
                </p>
              </div>
              <Badge tone="caution">Illustrative Consensus (n=5)</Badge>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-ink/[0.06] text-ink-2">
                    <th className="px-5 py-2.5 font-medium">Card / Feature Group</th>
                    <th className="px-5 py-2.5 font-medium">Resulting Navigation</th>
                    <th className="px-5 py-2.5 font-medium">Agreement</th>
                    <th className="px-5 py-2.5 font-medium">IA Influence &amp; Rationale</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink/[0.05]">
                  {CARD_SORT_MATRIX.map((row) => (
                    <tr key={row.card}>
                      <td className="px-5 py-3 font-medium text-ink">{row.card}</td>
                      <td className="px-5 py-3 font-mono text-[11px] text-ink">
                        {row.resultingNav}
                      </td>
                      <td className="px-5 py-3 tabular-nums">
                        <Badge tone={row.agreement.startsWith('5 / 5') ? 'positive' : 'info'}>
                          {row.agreement}
                        </Badge>
                      </td>
                      <td className="px-5 py-3 text-ink-2">{row.rationale}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </section>

        {/* 6. Low-Fidelity Wireframes (All 3 Primary Flows / 9 Screens) */}
        <section id="wireframes" className="scroll-mt-6 space-y-6">
          <SectionHeader
            title="6. Low-Fidelity Wireframes (All 3 Primary Flows)"
            action={<Badge onCanvas>9 Grayscale Screens · Numbered Annotations</Badge>}
          />

          {USER_FLOWS.map((flow) => {
            const screens = WIREFRAME_SCREENS.filter((w) => w.flowId === flow.id);
            return (
              <div key={flow.id} className="space-y-4">
                <Card className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5">
                  <div className="flex items-center gap-2.5">
                    <Layers size={16} className="text-ink-2" />
                    <div>
                      <h3 className="text-sm font-medium text-ink">
                        Flow {flow.number} Wireframes — {flow.title}
                      </h3>
                      <p className="text-xs text-ink-2">
                        Grayscale structural layouts with callout pins matching the annotations
                        below each screen.
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="secondary"
                    size="xs"
                    onClick={() => handleDownloadFlowWireframes(flow.id)}
                  >
                    <Download />
                    Export Flow {flow.number} Strip SVG
                  </Button>
                </Card>

                <div className="grid gap-4 lg:grid-cols-3">
                  {screens.map((wf) => (
                    <div key={wf.id} className="flex flex-col gap-3">
                      <DiagramViewer
                        svg={wireframeScreenSvgs[wf.id]}
                        alt={`${wf.screenCode}: ${wf.title}`}
                        downloadName={`${wf.id}-${wf.route.replace(/[^a-z0-9]+/gi, '-')}.svg`}
                        className="flex-1"
                      />
                      <Card className="p-4">
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="text-sm font-medium text-ink">
                            {wf.screenCode} · {wf.title}
                          </h4>
                          <span className="rounded-full bg-muted px-2 py-0.5 font-mono text-[11px] text-ink-2">
                            {wf.route}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-ink-2">{wf.purpose}</p>
                        <ol className="mt-3 space-y-2 border-t border-ink/[0.06] pt-3">
                          {wf.annotations.map((ann) => (
                            <li key={ann.num} className="flex items-start gap-2 text-xs">
                              <span className="mt-0.5 inline-flex size-4 shrink-0 items-center justify-center rounded-full bg-ink text-[10px] font-medium text-canvas tabular-nums">
                                {ann.num}
                              </span>
                              <div>
                                <span className="font-medium text-ink">{ann.title}: </span>
                                <span className="text-ink-2">{ann.rationale}</span>
                              </div>
                            </li>
                          ))}
                        </ol>
                      </Card>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </section>

        {/* 7. Design Decisions & Annotations */}
        <section id="annotations" className="scroll-mt-6 space-y-4">
          <SectionHeader
            title="7. Validation Process, Design Decisions & Annotations"
            action={<Badge onCanvas>4 Decision Pillars</Badge>}
          />

          <div className="grid gap-4 md:grid-cols-2">
            {DESIGN_DECISIONS.map((group) => (
              <Card key={group.id} className="p-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-medium text-ink">{group.title}</h3>
                  <Badge>{group.badge}</Badge>
                </div>
                <div className="mt-4 space-y-4">
                  {group.items.map((item) => (
                    <div
                      key={item.heading}
                      className="rounded-field bg-muted p-3.5"
                    >
                      <h4 className="text-xs font-medium text-ink">{item.heading}</h4>
                      <p className="mt-1 text-xs text-ink-2">{item.rationale}</p>
                      <p className="mt-2 font-mono text-[11px] text-ink-2">
                        Evidence: {item.evidence}
                      </p>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
