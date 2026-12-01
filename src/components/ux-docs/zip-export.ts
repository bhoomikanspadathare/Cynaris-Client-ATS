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
} from './svg-generators';

export type ZipEntryInput = {
  path: string;
  content: string | Uint8Array;
};

/* -------------------------------------------------------------------------- */
/* Client-side PKZIP STORE (method 0) builder — zero external dependencies    */
/* -------------------------------------------------------------------------- */

const CRC32_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    crc = CRC32_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function dosDateTime(date: Date): { time: number; date: number } {
  const year = Math.max(1980, date.getFullYear());
  const time =
    ((date.getHours() & 0x1f) << 11) |
    ((date.getMinutes() & 0x3f) << 5) |
    ((date.getSeconds() >> 1) & 0x1f);
  const dosDate =
    (((year - 1980) & 0x7f) << 9) |
    (((date.getMonth() + 1) & 0x0f) << 5) |
    (date.getDate() & 0x1f);
  return { time, date: dosDate };
}

export function createZipBytes(entries: ZipEntryInput[], now = new Date()): Uint8Array {
  const encoder = new TextEncoder();
  const { time, date } = dosDateTime(now);

  const localChunks: Uint8Array[] = [];
  const centralChunks: Uint8Array[] = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBytes = encoder.encode(entry.path);
    const dataBytes =
      typeof entry.content === 'string' ? encoder.encode(entry.content) : entry.content;
    const sum = crc32(dataBytes);
    const size = dataBytes.length;

    // Local file header (30 bytes + filename)
    const localHeader = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(localHeader.buffer);
    lv.setUint32(0, 0x04034b50, true); // local file header signature
    lv.setUint16(4, 20, true); // version needed (2.0)
    lv.setUint16(6, 0x0800, true); // UTF-8 filename flag
    lv.setUint16(8, 0, true); // compression method: 0 (STORE)
    lv.setUint16(10, time, true);
    lv.setUint16(12, date, true);
    lv.setUint32(14, sum, true);
    lv.setUint32(18, size, true); // compressed size
    lv.setUint32(22, size, true); // uncompressed size
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, 0, true); // extra field length
    localHeader.set(nameBytes, 30);

    localChunks.push(localHeader, dataBytes);

    // Central directory header (46 bytes + filename)
    const centralHeader = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(centralHeader.buffer);
    cv.setUint32(0, 0x02014b50, true); // central file header signature
    cv.setUint16(4, 20, true); // version made by
    cv.setUint16(6, 20, true); // version needed
    cv.setUint16(8, 0x0800, true); // UTF-8 filename flag
    cv.setUint16(10, 0, true); // method: STORE
    cv.setUint16(12, time, true);
    cv.setUint16(14, date, true);
    cv.setUint32(16, sum, true);
    cv.setUint32(20, size, true);
    cv.setUint32(24, size, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint16(30, 0, true); // extra field length
    cv.setUint16(32, 0, true); // file comment length
    cv.setUint16(34, 0, true); // disk number start
    cv.setUint16(36, 0, true); // internal file attrs
    cv.setUint32(38, 0, true); // external file attrs
    cv.setUint32(42, offset, true); // relative offset of local header
    centralHeader.set(nameBytes, 46);

    centralChunks.push(centralHeader);
    offset += localHeader.length + dataBytes.length;
  }

  const centralSize = centralChunks.reduce((acc, c) => acc + c.length, 0);
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true); // End of central directory signature
  ev.setUint16(4, 0, true); // number of this disk
  ev.setUint16(6, 0, true); // disk where central dir starts
  ev.setUint16(8, entries.length, true);
  ev.setUint16(10, entries.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);
  ev.setUint16(20, 0, true); // comment length

  const totalSize = offset + centralSize + eocd.length;
  const archive = new Uint8Array(totalSize);
  let cursor = 0;
  for (const chunk of localChunks) {
    archive.set(chunk, cursor);
    cursor += chunk.length;
  }
  for (const chunk of centralChunks) {
    archive.set(chunk, cursor);
    cursor += chunk.length;
  }
  archive.set(eocd, cursor);
  return archive;
}

export function createZipBlob(entries: ZipEntryInput[]): Blob {
  const bytes = createZipBytes(entries);
  const buffer = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer;
  return new Blob([buffer], { type: 'application/zip' });
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* -------------------------------------------------------------------------- */
/* Structured UX Documentation ZIP Asset Package                              */
/* -------------------------------------------------------------------------- */

function csvEscape(value: string): string {
  if (/[",\n\r]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

function buildReadmeMd(): string {
  return `# Source ATS — UX Research & Design Documentation

Week 3 Milestone Deliverables: **Information Architecture + User Flows**

> **Research Transparency Note:** ${CARD_SORT_DISCLAIMER.description}

## Package Contents

- \`01_Information_Architecture/\`
  - \`source-ats-sitemap.svg\` — Visual sitemap of authenticated sidebar navigation and external candidate/client routes
  - \`sitemap-structure.md\` — Route inventory, hierarchy, and contextual drawer surfaces
- \`02_User_Flows/\`
  - \`flow-1-job-creation-publishing.svg\` — Job Creation, Interview Plan & Publishing flow diagram
  - \`flow-2-candidate-triage-evaluation.svg\` — Candidate Triage, Pipeline Progression & Evaluation flow diagram
  - \`flow-3-interview-scheduling-feedback.svg\` — Interview Scheduling, Interview Kit & Structured Feedback flow diagram
  - \`user-flows-summary.md\` — Step-by-step nodes, decisions, and outcomes for all 3 flows
- \`03_Card_Sorting/\`
  - \`card-sorting-results.csv\` — 5 illustrative participant records + agreement matrix (labeled illustrative/sample)
  - \`card-sorting-analysis.md\` — Participant breakdowns, groupings, and navigation influence
- \`04_Low_Fidelity_Wireframes/\`
  - \`flow-1-wireframes.svg\` — Screens 1A, 1B, 1C in grayscale with numbered annotations
  - \`flow-2-wireframes.svg\` — Screens 2A, 2B, 2C in grayscale with numbered annotations
  - \`flow-3-wireframes.svg\` — Screens 3A, 3B, 3C in grayscale with numbered annotations
  - \`wireframe-annotations.md\` — Screen-by-screen UX rationale and annotation reference
- \`05_Design_Decisions_and_Annotations/\`
  - \`validation-and-design-decisions.md\` — Validation methodology, IA rationale, workflow guardrails, and design-system alignment
`;
}

function buildSitemapMd(): string {
  const workspaceRows = SITEMAP_SECTIONS.map(
    (s) =>
      `### ${s.label} (\`${s.route}\`)\n- **Category:** ${s.category}\n- **Purpose:** ${s.description}\n- **Sub-pages & Sections:** ${s.children
        .map((c) => `${c.label} (\`${c.route}\`, ${c.kind})`)
        .join('; ')}`,
  ).join('\n\n');

  const publicRows = PUBLIC_SURFACES.map(
    (g) =>
      `### ${g.group}\n${g.routes
        .map((r) => `- **${r.label}** (\`${r.route}\`): ${r.note}`)
        .join('\n')}`,
  ).join('\n\n');

  return `# Information Architecture & Website Sitemap — Source ATS

## Authenticated Workspace Navigation (\`(app)\` Layout)

Contextual overlay available across Review, Pipeline, Search, and Contacts: **Candidate Profile Drawer** (\`@modal/(.)candidates/[id]\`).

${workspaceRows}

---

## Public, Auth, Candidate & Client Surfaces

${publicRows}
`;
}

function buildUserFlowsMd(): string {
  return `# Primary User Flow Diagrams — Source ATS

${USER_FLOWS.map(
  (flow) => `## User Flow ${flow.number}: ${flow.title}

- **Actor:** ${flow.actor}
- **Entry Point:** ${flow.entryPoint}
- **Screens:** ${flow.screens.map((s) => `\`${s}\``).join(' → ')}
- **Outcome:** ${flow.outcome}

### Steps & Decision Branches

${flow.steps
  .map((st) => {
    const branches =
      st.kind === 'decision'
        ? `\n  - **Yes / Primary:** ${st.branchYes}\n  - **No / Alternate:** ${st.branchNo}`
        : '';
    return `- **${st.step} [${st.kind.toUpperCase()}] ${st.title}** (\`${st.screen}\`): ${st.detail}${branches}`;
  })
  .join('\n')}
`,
).join('\n---\n\n')}
`;
}

function buildCardSortingCsv(): string {
  const header = [
    'Dataset_Status',
    'Record_Type',
    'Participant_ID',
    'Archetype',
    'Context',
    'Category_Name',
    'Grouped_Cards_or_Resulting_Nav',
    'Agreement_or_Observation',
  ].join(',');

  const participantRows = CARD_SORT_PARTICIPANTS.flatMap((p) =>
    p.groupings.map((g) =>
      [
        'ILLUSTRATIVE_SAMPLE_DATA',
        'Participant_Grouping',
        p.id,
        p.archetype,
        p.context,
        g.category,
        g.cards.join(' | '),
        p.observation,
      ]
        .map(csvEscape)
        .join(','),
    ),
  );

  const matrixRows = CARD_SORT_MATRIX.map((row) =>
    [
      'ILLUSTRATIVE_SAMPLE_DATA',
      'Agreement_Matrix',
      'ALL_5_ILLUSTRATIVE',
      'Consensus Summary',
      row.card,
      row.resultingNav,
      row.agreement,
      row.rationale,
    ]
      .map(csvEscape)
      .join(','),
  );

  return [header, ...participantRows, ...matrixRows].join('\n');
}

function buildCardSortingMd(): string {
  return `# Card Sorting Results (5 Participants) — Source ATS

> **${CARD_SORT_DISCLAIMER.badge} — ${CARD_SORT_DISCLAIMER.title}**
>
> ${CARD_SORT_DISCLAIMER.description}

## 5 Illustrative Participant Records

${CARD_SORT_PARTICIPANTS.map(
  (p) => `### ${p.id} · ${p.archetype}
- **Context:** ${p.context}
- **Categories Created:** ${p.categoriesCreated} (${p.categoryNames.join(', ')})
- **Card Groupings:**
${p.groupings.map((g) => `  - **${g.category}:** ${g.cards.join(', ')}`).join('\n')}
- **Key Observation:** ${p.observation}
`,
).join('\n')}

## Resulting Navigation Consensus Matrix (Illustrative)

| Card / Concept | Resulting Navigation Destination | Illustrative Agreement | IA Rationale |
| --- | --- | --- | --- |
${CARD_SORT_MATRIX.map(
  (r) => `| ${r.card} | ${r.resultingNav} | ${r.agreement} | ${r.rationale} |`,
).join('\n')}
`;
}

function buildWireframeAnnotationsMd(): string {
  return `# Low-Fidelity Wireframes & Screen Annotations — Source ATS

All nine wireframe screens are rendered strictly in grayscale (\`flow-1-wireframes.svg\`, \`flow-2-wireframes.svg\`, \`flow-3-wireframes.svg\`) to evaluate layout hierarchy, navigation affordances, and interaction states prior to visual polish.

${WIREFRAME_SCREENS.map(
  (wf) => `## ${wf.screenCode}: ${wf.title} (\`${wf.route}\`)
- **Flow:** ${wf.flowTitle}
- **Purpose:** ${wf.purpose}
- **Annotations:**
${wf.annotations.map((a) => `  - **[${a.num}] ${a.title}:** ${a.rationale}`).join('\n')}
`,
).join('\n')}
`;
}

function buildDesignDecisionsMd(): string {
  return `# Validation Process & Design Decisions — Source ATS

${DESIGN_DECISIONS.map(
  (group) => `## ${group.title} (${group.badge})

${group.items
  .map(
    (item) => `### ${item.heading}
${item.rationale}

- **Codebase / System Evidence:** \`${item.evidence}\`
`,
  )
  .join('\n')}
`,
).join('\n')}
`;
}

export function buildUxDocumentationZipFiles(): ZipEntryInput[] {
  const root = 'Source_ATS_UX_Documentation';
  return [
    { path: `${root}/README.md`, content: buildReadmeMd() },
    {
      path: `${root}/01_Information_Architecture/source-ats-sitemap.svg`,
      content: generateSitemapSvg(),
    },
    {
      path: `${root}/01_Information_Architecture/sitemap-structure.md`,
      content: buildSitemapMd(),
    },
    {
      path: `${root}/02_User_Flows/flow-1-job-creation-publishing.svg`,
      content: generateUserFlowSvg('flow-1'),
    },
    {
      path: `${root}/02_User_Flows/flow-2-candidate-triage-evaluation.svg`,
      content: generateUserFlowSvg('flow-2'),
    },
    {
      path: `${root}/02_User_Flows/flow-3-interview-scheduling-feedback.svg`,
      content: generateUserFlowSvg('flow-3'),
    },
    {
      path: `${root}/02_User_Flows/user-flows-summary.md`,
      content: buildUserFlowsMd(),
    },
    {
      path: `${root}/03_Card_Sorting/card-sorting-results.csv`,
      content: buildCardSortingCsv(),
    },
    {
      path: `${root}/03_Card_Sorting/card-sorting-analysis.md`,
      content: buildCardSortingMd(),
    },
    {
      path: `${root}/04_Low_Fidelity_Wireframes/flow-1-wireframes.svg`,
      content: generateWireframeFlowSvg('flow-1'),
    },
    {
      path: `${root}/04_Low_Fidelity_Wireframes/flow-2-wireframes.svg`,
      content: generateWireframeFlowSvg('flow-2'),
    },
    {
      path: `${root}/04_Low_Fidelity_Wireframes/flow-3-wireframes.svg`,
      content: generateWireframeFlowSvg('flow-3'),
    },
    {
      path: `${root}/04_Low_Fidelity_Wireframes/wireframe-annotations.md`,
      content: buildWireframeAnnotationsMd(),
    },
    {
      path: `${root}/05_Design_Decisions_and_Annotations/validation-and-design-decisions.md`,
      content: buildDesignDecisionsMd(),
    },
  ];
}

export const ZIP_MANIFEST: string[] = [
  'Source_ATS_UX_Documentation/README.md',
  'Source_ATS_UX_Documentation/01_Information_Architecture/source-ats-sitemap.svg',
  'Source_ATS_UX_Documentation/01_Information_Architecture/sitemap-structure.md',
  'Source_ATS_UX_Documentation/02_User_Flows/flow-1-job-creation-publishing.svg',
  'Source_ATS_UX_Documentation/02_User_Flows/flow-2-candidate-triage-evaluation.svg',
  'Source_ATS_UX_Documentation/02_User_Flows/flow-3-interview-scheduling-feedback.svg',
  'Source_ATS_UX_Documentation/02_User_Flows/user-flows-summary.md',
  'Source_ATS_UX_Documentation/03_Card_Sorting/card-sorting-results.csv',
  'Source_ATS_UX_Documentation/03_Card_Sorting/card-sorting-analysis.md',
  'Source_ATS_UX_Documentation/04_Low_Fidelity_Wireframes/flow-1-wireframes.svg',
  'Source_ATS_UX_Documentation/04_Low_Fidelity_Wireframes/flow-2-wireframes.svg',
  'Source_ATS_UX_Documentation/04_Low_Fidelity_Wireframes/flow-3-wireframes.svg',
  'Source_ATS_UX_Documentation/04_Low_Fidelity_Wireframes/wireframe-annotations.md',
  'Source_ATS_UX_Documentation/05_Design_Decisions_and_Annotations/validation-and-design-decisions.md',
];
