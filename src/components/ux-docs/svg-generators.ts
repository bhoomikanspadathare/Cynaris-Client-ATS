/**
 * Deterministic standalone SVG generators for Source ATS UX documentation.
 * Used both for crisp inline rendering in the frontend and for the
 * client-side ZIP documentation export so displayed and exported assets match.
 */

function esc(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const FONT = 'Geist, Inter, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif';
const MONO = 'Fragment Mono, ui-monospace, Menlo, Consolas, monospace';

/* -------------------------------------------------------------------------- */
/* 1. Information Architecture Sitemap SVG                                    */
/* -------------------------------------------------------------------------- */

type SitemapCol = {
  title: string;
  route: string;
  children: string[];
};

const WORKSPACE_ROW_1: SitemapCol[] = [
  { title: 'Dashboard', route: '/dashboard', children: ['Upcoming interviews', 'Approvals (Admin)', 'Setup checklist', 'Ask AI card'] },
  { title: 'Search', route: '/search · ⌘K', children: ['Ask AI modal', 'Contacts & resumes', 'Transcripts & notes', 'Postings match'] },
  { title: 'Review', route: '/review', children: ['AI-ranked queue', 'Role filter chips', 'Advance / Reject', 'Candidate drawer'] },
  { title: 'Pipeline', route: '/pipeline', children: ['Stage tabs + counts', 'Posting/Client filter', 'Add candidate', 'Candidate drawer'] },
  { title: 'Contacts', route: '/contacts', children: ['Talent network table', 'Static talent pools', 'Dynamic segments', 'Add candidate'] },
  { title: 'Referrals', route: '/referrals', children: ['Refer someone form', 'Submitted list', 'Live stage status'] },
  { title: 'Postings', route: '/postings', children: ['Open/Archived roles', 'Create posting', 'Detail & Match', 'Interview plan + Req'] },
];

const WORKSPACE_ROW_2: SitemapCol[] = [
  { title: 'Interviews', route: '/interviews', children: ['Upcoming schedule', 'Notetaker review', 'Interview Kit (/id)', 'Scorecard form'] },
  { title: 'Tasks', route: '/tasks', children: ['Overdue tasks', 'Open to-dos', 'Snoozed candidates'] },
  { title: 'Newsletters', route: '/newsletters', children: ['Audience eligibility', 'Compose (/id)', 'HTML preview', 'Delivery progress'] },
  { title: 'Reports', route: '/reports', children: ['Funnel pass-through', 'Time in stage', 'Report Builder', 'CSV & Digest export'] },
  { title: 'Settings', route: '/settings', children: ['Personal: Integrations', 'Org: Business & Brand', 'Org: Hiring & Team', 'Import & Audit log'] },
  { title: 'UX Documentation', route: '/ux-documentation', children: ['IA Sitemap', '3 User Flows', 'Card Sorting (5)', 'Wireframes & ZIP'] },
];

const EXTERNAL_GROUPS: SitemapCol[] = [
  { title: 'Auth & Onboarding', route: '/login · /signup', children: ['Sign in / Google OAuth', 'Workspace picker', 'Org signup', 'Onboarding wizard'] },
  { title: 'Careers & Apply', route: '/careers/[org]', children: ['Branded job board', 'Job detail & apply', 'Resume + EEO self-ID', 'Status link request'] },
  { title: 'Candidate Portals', route: '/portal · /schedule', children: ['Status portal (/portal)', 'Self-schedule (/schedule)', 'Offer & e-sign (/offer)', 'Unsubscribe'] },
  { title: 'Client & System', route: '/share · /system', children: ['Client pipeline share', 'Candidate presentation', 'Design system (/system)'] },
];

export function generateSitemapSvg(): string {
  const W = 1480;
  const H = 980;
  const parts: string[] = [];

  parts.push(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="${FONT}">`,
    `<rect width="${W}" height="${H}" fill="#F5F4F2"/>`,
    `<text x="48" y="48" font-size="22" font-weight="600" fill="#0A0A0A">Source ATS — Website Information Architecture &amp; Sitemap</text>`,
    `<text x="48" y="72" font-size="13" fill="#6B6A67">Grounded in App Router routes · Authenticated Workspace Navigation (Left Sidebar) + Public Candidate &amp; Client Surfaces</text>`,
    `<line x1="48" y1="88" x2="${W - 48}" y2="88" stroke="#0A0A0A" stroke-opacity="0.09" stroke-width="1"/>`,
  );

  // Root node
  parts.push(
    `<rect x="590" y="108" width="300" height="48" rx="14" fill="#0A0A0A"/>`,
    `<text x="740" y="137" font-size="14" font-weight="600" fill="#FFFFFF" text-anchor="middle">Source ATS Platform (Root)</text>`,
    `<line x1="740" y1="156" x2="740" y2="184" stroke="#6B6A67" stroke-width="1.5"/>`,
  );

  // Workspace container banner
  parts.push(
    `<rect x="48" y="184" width="${W - 96}" height="494" rx="14" fill="#FFFFFF" stroke="#0A0A0A" stroke-opacity="0.08"/>`,
    `<text x="68" y="210" font-size="12" font-weight="600" fill="#0A0A0A">AUTHENTICATED WORKSPACE — LEFT SIDEBAR NAVIGATION ((app) LAYOUT)</text>`,
    `<text x="1412" y="210" font-size="11" fill="#6B6A67" text-anchor="end">Contextual overlay: Candidate Profile Drawer (@modal/(.)candidates/[id])</text>`,
  );

  const renderRow = (cols: SitemapCol[], startY: number, colStep: number, startX: number) => {
    const boxW = Math.min(182, colStep - 14);
    const firstCx = startX + boxW / 2;
    const lastCx = startX + (cols.length - 1) * colStep + boxW / 2;
    parts.push(
      `<line x1="${firstCx}" y1="${startY - 14}" x2="${lastCx}" y2="${startY - 14}" stroke="#9B9A96" stroke-width="1.2"/>`,
    );
    cols.forEach((col, i) => {
      const x = startX + i * colStep;
      const cx = x + boxW / 2;
      parts.push(
        `<line x1="${cx}" y1="${startY - 14}" x2="${cx}" y2="${startY}" stroke="#9B9A96" stroke-width="1.2"/>`,
        `<rect x="${x}" y="${startY}" width="${boxW}" height="44" rx="10" fill="#0A0A0A"/>`,
        `<text x="${cx}" y="${startY + 19}" font-size="12.5" font-weight="600" fill="#FFFFFF" text-anchor="middle">${esc(col.title)}</text>`,
        `<text x="${cx}" y="${startY + 35}" font-size="10" font-family="${MONO}" fill="#D4D4D0" text-anchor="middle">${esc(col.route)}</text>`,
        `<line x1="${cx}" y1="${startY + 44}" x2="${cx}" y2="${startY + 44 + col.children.length * 34}" stroke="#D6D5D1" stroke-width="1.2"/>`,
      );
      col.children.forEach((child, j) => {
        const cy = startY + 54 + j * 34;
        parts.push(
          `<rect x="${x + 6}" y="${cy}" width="${boxW - 12}" height="28" rx="7" fill="#F5F4F2" stroke="#0A0A0A" stroke-opacity="0.08"/>`,
          `<text x="${cx}" y="${cy + 18}" font-size="11" fill="#0A0A0A" text-anchor="middle">${esc(child)}</text>`,
        );
      });
    });
  };

  renderRow(WORKSPACE_ROW_1, 240, 194, 68);
  renderRow(WORKSPACE_ROW_2, 472, 224, 68);

  // External & Public section
  parts.push(
    `<line x1="740" y1="678" x2="740" y2="704" stroke="#6B6A67" stroke-width="1.5" stroke-dasharray="4 3"/>`,
    `<rect x="48" y="704" width="${W - 96}" height="248" rx="14" fill="#FFFFFF" stroke="#0A0A0A" stroke-opacity="0.08"/>`,
    `<text x="68" y="730" font-size="12" font-weight="600" fill="#0A0A0A">AUTH, CANDIDATE-FACING &amp; CLIENT SHARE SURFACES (OUTSIDE SIDEBAR CHROME)</text>`,
  );

  renderRow(EXTERNAL_GROUPS, 756, 338, 68);

  parts.push(`</svg>`);
  return parts.join('\n');
}

/* -------------------------------------------------------------------------- */
/* 2. Three Primary User Flow Diagrams (SVG)                                  */
/* -------------------------------------------------------------------------- */

type FlowDiagramNode =
  | { kind: 'pill'; id: string; x: number; y: number; w: number; h: number; title: string; sub?: string; tone?: 'dark' | 'positive' }
  | { kind: 'box'; id: string; x: number; y: number; w: number; h: number; tag: string; title: string; sub: string }
  | { kind: 'diamond'; id: string; cx: number; cy: number; rx: number; ry: number; line1: string; line2?: string };

type FlowDiagramEdge = {
  points: string;
  label?: string;
  lx?: number;
  ly?: number;
  dashed?: boolean;
};

type FlowDiagramSpec = {
  title: string;
  subtitle: string;
  width: number;
  height: number;
  nodes: FlowDiagramNode[];
  edges: FlowDiagramEdge[];
};

const FLOW_SPECS: Record<'flow-1' | 'flow-2' | 'flow-3', FlowDiagramSpec> = {
  'flow-1': {
    title: 'User Flow 1 — Job Creation, Interview Plan & Publishing',
    subtitle: 'Actor: Recruiter / Hiring Manager · Screens: /dashboard → /postings/new → /postings/[id] → /careers/[org]/[posting]',
    width: 1080,
    height: 1120,
    nodes: [
      { kind: 'pill', id: 'start', x: 260, y: 146, w: 320, h: 48, title: 'START: Approved hiring need', tone: 'dark' },
      { kind: 'box', id: 's1', x: 220, y: 230, w: 400, h: 66, tag: 'DASHBOARD / POSTINGS', title: 'Click "+ Add new job"', sub: 'From /postings header or /dashboard setup checklist' },
      { kind: 'box', id: 's2', x: 220, y: 332, w: 400, h: 74, tag: 'SCREEN: /postings/new', title: 'Complete NewPostingForm', sub: 'Title, Dept/Client, Location, Workplace, Salary, Description' },
      { kind: 'diamond', id: 'd1', cx: 420, cy: 486, rx: 148, ry: 44, line1: 'Required fields', line2: 'pass validation?' },
      { kind: 'box', id: 's2err', x: 670, y: 452, w: 320, h: 68, tag: 'INLINE VALIDATION', title: 'Show FieldValidation note', sub: 'Highlight missing field and keep form state' },
      { kind: 'box', id: 's3', x: 220, y: 572, w: 400, h: 76, tag: 'SCREEN: /postings/[id]', title: 'Configure Posting Detail', sub: 'Assign Recruiter, link Requisition, Match Criteria & Interview Plan' },
      { kind: 'diamond', id: 'd2', cx: 420, cy: 730, rx: 158, ry: 46, line1: 'Org requires', line2: 'posting approval?' },
      { kind: 'box', id: 's4app', x: 670, y: 694, w: 340, h: 74, tag: 'ADMIN APPROVAL QUEUE', title: 'Submit PENDING_APPROVAL', sub: 'Admin reviews on /dashboard → Approve or Request edits' },
      { kind: 'box', id: 's4pub', x: 220, y: 822, w: 400, h: 68, tag: 'POSTING STATE MENU', title: 'Publish role (PUBLISHED / INTERNAL)', sub: 'Updates state and generates public careers URL & RSS/XML feed' },
      { kind: 'pill', id: 'end', x: 220, y: 934, w: 400, h: 52, title: 'OUTCOME: Live on /careers/[org]/[posting]', tone: 'positive' },
    ],
    edges: [
      { points: '420,194 420,230' },
      { points: '420,296 420,332' },
      { points: '420,406 420,442' },
      { points: '568,486 670,486', label: 'No', lx: 615, ly: 476 },
      { points: '830,452 830,369 620,369', dashed: true },
      { points: '420,530 420,572', label: 'Yes', lx: 444, ly: 554 },
      { points: '420,648 420,684' },
      { points: '578,730 670,730', label: 'Yes (Non-admin)', lx: 624, ly: 718 },
      { points: '840,768 840,856 620,856', label: 'Approved', lx: 760, ly: 846 },
      { points: '420,776 420,822', label: 'No / Admin', lx: 464, ly: 802 },
      { points: '420,890 420,934' },
    ],
  },
  'flow-2': {
    title: 'User Flow 2 — Candidate Triage, Pipeline Progression & Evaluation',
    subtitle: 'Actor: Recruiter / Sourcer · Screens: /review or /pipeline → @modal/(.)candidates/[id]',
    width: 1080,
    height: 1160,
    nodes: [
      { kind: 'pill', id: 'start', x: 240, y: 146, w: 360, h: 48, title: 'START: New application or Pipeline review', tone: 'dark' },
      { kind: 'box', id: 's1', x: 220, y: 230, w: 400, h: 72, tag: 'SCREEN: /review OR /pipeline', title: 'Filter & inspect candidate list', sub: 'Filter by Role, Stage, or Client; view AI match score or SLA aging' },
      { kind: 'box', id: 's2', x: 220, y: 338, w: 400, h: 72, tag: 'DRAWER: @modal/(.)candidates/[id]', title: 'Open Candidate Profile Drawer', sub: 'Slide-over preserves list filters and scroll position underneath' },
      { kind: 'box', id: 's3', x: 220, y: 446, w: 400, h: 74, tag: 'CANDIDATE PROFILE', title: 'Review resume, AI eval & history', sub: 'Parsed experience/skills, criteria evidence, notes, multi-role apps' },
      { kind: 'diamond', id: 'd1', cx: 420, cy: 600, rx: 146, ry: 44, line1: 'Duplicate contact', line2: 'detected?' },
      { kind: 'box', id: 's3dup', x: 670, y: 566, w: 330, h: 68, tag: 'DUPLICATES BANNER', title: 'Inspect & merge duplicate', sub: 'Combine matching email/phone records into one Contact' },
      { kind: 'diamond', id: 'd2', cx: 420, cy: 736, rx: 150, ry: 44, line1: 'Advance candidate', line2: 'to next stage?' },
      { kind: 'box', id: 's4rej', x: 670, y: 702, w: 330, h: 72, tag: 'ARCHIVE / REJECT', title: 'Select ArchiveReason & archive', sub: 'Set ARCHIVED status; queue optional delayed rejection email' },
      { kind: 'box', id: 's4adv', x: 220, y: 826, w: 400, h: 72, tag: 'CANDIDATE STATUS CONTROLS', title: 'Move stage (Screen / On-site / Offer)', sub: 'Update Stage, add Tags, Notes (@mentions), or follow-up Task' },
      { kind: 'pill', id: 'end', x: 200, y: 944, w: 440, h: 52, title: 'OUTCOME: StageTransition & Event logged; optional auto-schedule sent', tone: 'positive' },
    ],
    edges: [
      { points: '420,194 420,230' },
      { points: '420,302 420,338' },
      { points: '420,410 420,446' },
      { points: '420,520 420,556' },
      { points: '566,600 670,600', label: 'Yes', lx: 618, ly: 590 },
      { points: '835,634 835,668 420,668', dashed: true },
      { points: '420,644 420,692', label: 'No', lx: 440, ly: 672 },
      { points: '570,736 670,736', label: 'No (Archive)', lx: 618, ly: 724 },
      { points: '420,780 420,826', label: 'Yes (Advance)', lx: 472, ly: 805 },
      { points: '420,898 420,944' },
    ],
  },
  'flow-3': {
    title: 'User Flow 3 — Interview Scheduling, Interview Kit & Structured Feedback',
    subtitle: 'Actor: Coordinator + Candidate + Panelist · Screens: /candidates/[id] → /schedule/[token] → /interviews/[id]',
    width: 1080,
    height: 1160,
    nodes: [
      { kind: 'pill', id: 'start', x: 240, y: 146, w: 360, h: 48, title: 'START: Candidate enters interview stage', tone: 'dark' },
      { kind: 'box', id: 's1', x: 220, y: 230, w: 400, h: 68, tag: 'PROFILE → INTERVIEWS SECTION', title: 'Open scheduling controls', sub: 'Choose between direct booking or sending a self-schedule link' },
      { kind: 'diamond', id: 'd1', cx: 420, cy: 380, rx: 158, ry: 44, line1: 'Direct schedule or', line2: 'self-schedule link?' },
      { kind: 'box', id: 's2self', x: 670, y: 344, w: 340, h: 74, tag: 'PUBLIC: /schedule/[token]', title: 'Mint link → Candidate picks slot', sub: 'Built-in slots (local TZ) or personal Calendly/Cal.com URL' },
      { kind: 'box', id: 's2dir', x: 220, y: 470, w: 400, h: 72, tag: 'SCHEDULE FORM', title: 'Prefill from Plan & invite panel', sub: 'Select InterviewPlanStep (copies focus areas), time & panelists' },
      { kind: 'box', id: 's3', x: 220, y: 586, w: 400, h: 72, tag: 'HUB: /interviews → /interviews/[id]', title: 'Panelist opens Interview Kit', sub: 'Reviews candidate summary, resume link, focus areas & notes' },
      { kind: 'diamond', id: 'd2', cx: 420, cy: 738, rx: 162, ry: 46, line1: 'Independent scorecards', line2: 'enabled on org?' },
      { kind: 'box', id: 's4hide', x: 670, y: 702, w: 340, h: 74, tag: 'BIAS CONTROL', title: 'Hide teammates’ scorecards', sub: 'Other ratings stay locked until panelist submits own scorecard' },
      { kind: 'box', id: 's4sub', x: 220, y: 830, w: 400, h: 70, tag: 'FEEDBACK SECTION', title: 'Submit 1–4 Scorecard & Summary', sub: 'Overall rating (Strong no → Strong yes) + custom org questions' },
      { kind: 'pill', id: 'end', x: 210, y: 944, w: 420, h: 52, title: 'OUTCOME: Feedback saved on InterviewFeed for debrief/Offer', tone: 'positive' },
    ],
    edges: [
      { points: '420,194 420,230' },
      { points: '420,298 420,336' },
      { points: '578,380 670,380', label: 'Self-schedule', lx: 624, ly: 368 },
      { points: '840,418 840,622 620,622', label: 'Booked (.ics)', lx: 760, ly: 612 },
      { points: '420,424 420,470', label: 'Direct', lx: 446, ly: 448 },
      { points: '420,542 420,586' },
      { points: '420,658 420,692' },
      { points: '582,738 670,738', label: 'Yes', lx: 622, ly: 728 },
      { points: '840,776 840,865 620,865', dashed: true },
      { points: '420,784 420,830', label: 'No / Ready', lx: 462, ly: 808 },
      { points: '420,900 420,944' },
    ],
  },
};

export function generateUserFlowSvg(flowId: 'flow-1' | 'flow-2' | 'flow-3'): string {
  const spec = FLOW_SPECS[flowId];
  const parts: string[] = [];

  parts.push(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${spec.width} ${spec.height}" width="${spec.width}" height="${spec.height}" font-family="${FONT}">`,
    `<defs><marker id="arrow-${flowId}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#0A0A0A"/></marker></defs>`,
    `<rect width="${spec.width}" height="${spec.height}" fill="#F5F4F2"/>`,
    `<text x="48" y="46" font-size="20" font-weight="600" fill="#0A0A0A">${esc(spec.title)}</text>`,
    `<text x="48" y="68" font-size="12.5" fill="#6B6A67">${esc(spec.subtitle)}</text>`,
    `<line x1="48" y1="84" x2="${spec.width - 48}" y2="84" stroke="#0A0A0A" stroke-opacity="0.09"/>`,
    // Legend
    `<rect x="48" y="98" width="24" height="14" rx="7" fill="#0A0A0A"/>`,
    `<text x="80" y="109" font-size="11" fill="#6B6A67">Start / Outcome</text>`,
    `<rect x="190" y="98" width="24" height="14" rx="4" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="1.2"/>`,
    `<text x="222" y="109" font-size="11" fill="#6B6A67">Screen / Action</text>`,
    `<polygon points="344,96 358,105 344,114 330,105" fill="#EDECE9" stroke="#0A0A0A" stroke-width="1.2"/>`,
    `<text x="366" y="109" font-size="11" fill="#6B6A67">Decision Point</text>`,
    `<line x1="470" y1="105" x2="504" y2="105" stroke="#0A0A0A" stroke-width="1.4" marker-end="url(#arrow-${flowId})"/>`,
    `<text x="512" y="109" font-size="11" fill="#6B6A67">Navigation / Transition</text>`,
  );

  for (const edge of spec.edges) {
    parts.push(
      `<polyline points="${edge.points}" fill="none" stroke="#0A0A0A" stroke-width="1.5" ${
        edge.dashed ? 'stroke-dasharray="5 4" ' : ''
      }marker-end="url(#arrow-${flowId})"/>`,
    );
    if (edge.label && edge.lx !== undefined && edge.ly !== undefined) {
      const bw = Math.max(36, edge.label.length * 6.8 + 14);
      parts.push(
        `<rect x="${edge.lx - bw / 2}" y="${edge.ly - 11}" width="${bw}" height="18" rx="6" fill="#F5F4F2" stroke="#0A0A0A" stroke-opacity="0.12"/>`,
        `<text x="${edge.lx}" y="${edge.ly + 2}" font-size="10.5" font-weight="600" fill="#0A0A0A" text-anchor="middle">${esc(edge.label)}</text>`,
      );
    }
  }

  for (const node of spec.nodes) {
    if (node.kind === 'pill') {
      const fill = node.tone === 'positive' ? '#3F8F5F' : '#0A0A0A';
      parts.push(
        `<rect x="${node.x}" y="${node.y}" width="${node.w}" height="${node.h}" rx="${node.h / 2}" fill="${fill}"/>`,
        `<text x="${node.x + node.w / 2}" y="${node.y + node.h / 2 + 4.5}" font-size="12.5" font-weight="600" fill="#FFFFFF" text-anchor="middle">${esc(node.title)}</text>`,
      );
    } else if (node.kind === 'box') {
      parts.push(
        `<rect x="${node.x}" y="${node.y}" width="${node.w}" height="${node.h}" rx="12" fill="#FFFFFF" stroke="#0A0A0A" stroke-opacity="0.16" stroke-width="1.2"/>`,
        `<text x="${node.x + 16}" y="${node.y + 20}" font-size="10" font-weight="600" font-family="${MONO}" fill="#6B6A67">${esc(node.tag)}</text>`,
        `<text x="${node.x + 16}" y="${node.y + 39}" font-size="13.5" font-weight="600" fill="#0A0A0A">${esc(node.title)}</text>`,
        `<text x="${node.x + 16}" y="${node.y + 56}" font-size="11.5" fill="#6B6A67">${esc(node.sub)}</text>`,
      );
    } else {
      const pts = `${node.cx},${node.cy - node.ry} ${node.cx + node.rx},${node.cy} ${node.cx},${node.cy + node.ry} ${node.cx - node.rx},${node.cy}`;
      parts.push(
        `<polygon points="${pts}" fill="#EDECE9" stroke="#0A0A0A" stroke-width="1.4"/>`,
        `<text x="${node.cx}" y="${node.line2 ? node.cy - 4 : node.cy + 4}" font-size="12" font-weight="600" fill="#0A0A0A" text-anchor="middle">${esc(node.line1)}</text>`,
        ...(node.line2
          ? [`<text x="${node.cx}" y="${node.cy + 13}" font-size="12" font-weight="600" fill="#0A0A0A" text-anchor="middle">${esc(node.line2)}</text>`]
          : []),
      );
    }
  }

  parts.push(`</svg>`);
  return parts.join('\n');
}

/* -------------------------------------------------------------------------- */
/* 3. Grayscale Low-Fidelity Wireframes (SVG)                                 */
/* -------------------------------------------------------------------------- */

function wfPin(x: number, y: number, num: number): string {
  return (
    `<circle cx="${x}" cy="${y}" r="10" fill="#171717"/>` +
    `<text x="${x}" y="${y + 3.5}" font-size="10" font-weight="700" fill="#FFFFFF" text-anchor="middle">${num}</text>`
  );
}

function wfShell(title: string, route: string, activeNav: string, body: string): string {
  const navItems = ['Dashboard', 'Search', 'Review', 'Pipeline', 'Contacts', 'Postings', 'Interviews', 'Reports', 'Settings'];
  const navSvg = navItems
    .map((item, i) => {
      const y = 78 + i * 26;
      const active = item === activeNav;
      return (
        `<rect x="12" y="${y}" width="84" height="20" rx="6" fill="${active ? '#FFFFFF' : 'transparent'}" ${
          active ? 'stroke="#525252" stroke-width="1"' : ''
        }/>` +
        `<rect x="20" y="${y + 7}" width="8" height="6" rx="1" fill="${active ? '#262626' : '#A3A3A3'}"/>` +
        `<text x="33" y="${y + 13.5}" font-size="8.5" font-weight="${active ? '600' : '400'}" fill="${active ? '#171717' : '#525252'}">${item}</text>`
      );
    })
    .join('');

  return `
  <rect width="560" height="380" rx="10" fill="#FFFFFF" stroke="#D4D4D4" stroke-width="1.2"/>
  <rect width="560" height="28" rx="10" fill="#F5F5F4"/>
  <rect y="18" width="560" height="10" fill="#F5F5F4"/>
  <line x1="0" y1="28" x2="560" y2="28" stroke="#D4D4D4" stroke-width="1"/>
  <circle cx="14" cy="14" r="3.5" fill="#A3A3A3"/>
  <circle cx="25" cy="14" r="3.5" fill="#A3A3A3"/>
  <circle cx="36" cy="14" r="3.5" fill="#A3A3A3"/>
  <text x="52" y="17.5" font-size="9.5" font-weight="600" fill="#262626">${esc(title)}</text>
  <text x="546" y="17.5" font-size="8.5" font-family="${MONO}" fill="#737373" text-anchor="end">${esc(route)}</text>
  <!-- Left sidebar rail -->
  <rect x="0" y="28" width="108" height="352" fill="#F5F5F4"/>
  <line x1="108" y1="28" x2="108" y2="380" stroke="#E5E5E5" stroke-width="1"/>
  <rect x="14" y="42" width="80" height="22" rx="4" fill="#E5E5E5" stroke="#A3A3A3" stroke-dasharray="2 2"/>
  <text x="54" y="56" font-size="8" fill="#525252" text-anchor="middle">ORG / LOGO</text>
  ${navSvg}
  <!-- Main canvas -->
  <rect x="108" y="28" width="452" height="352" fill="#FAFAFA"/>
  ${body}`;
}

function wfInnerScreen(screenId: string): string {
  switch (screenId) {
    case 'wf-1a':
      return wfShell(
        'Screen 1A · Postings Index (Lo-Fi)',
        '/postings',
        'Postings',
        `
        <text x="126" y="54" font-size="13" font-weight="600" fill="#171717">Postings</text>
        <rect x="126" y="61" width="140" height="5" rx="2" fill="#D4D4D4"/>
        <rect x="448" y="42" width="96" height="24" rx="12" fill="#262626"/>
        <text x="496" y="57" font-size="8.5" font-weight="600" fill="#FFFFFF" text-anchor="middle">+ Add new job</text>
        ${wfPin(544, 42, 1)}
        <!-- Segmented + Chips + Search -->
        <rect x="126" y="78" width="92" height="20" rx="10" fill="#E5E5E5"/>
        <rect x="129" y="80" width="44" height="16" rx="8" fill="#FFFFFF" stroke="#A3A3A3"/>
        <text x="151" y="91" font-size="8" fill="#171717" text-anchor="middle">Active</text>
        <text x="195" y="91" font-size="8" fill="#525252" text-anchor="middle">Archived</text>
        <rect x="226" y="78" width="58" height="20" rx="10" fill="#FFFFFF" stroke="#737373"/>
        <text x="255" y="91" font-size="7.5" fill="#171717" text-anchor="middle">All open</text>
        <rect x="290" y="78" width="54" height="20" rx="10" fill="#FFFFFF" stroke="#D4D4D4"/>
        <text x="317" y="91" font-size="7.5" fill="#525252" text-anchor="middle">External</text>
        <rect x="350" y="78" width="54" height="20" rx="10" fill="#FFFFFF" stroke="#D4D4D4"/>
        <text x="377" y="91" font-size="7.5" fill="#525252" text-anchor="middle">Internal</text>
        <rect x="414" y="78" width="130" height="20" rx="5" fill="#E5E5E5"/>
        <text x="424" y="91" font-size="8" fill="#737373">Search roles...</text>
        ${wfPin(232, 74, 2)}
        <!-- Table -->
        <rect x="126" y="108" width="418" height="148" rx="8" fill="#FFFFFF" stroke="#D4D4D4"/>
        <line x1="126" y1="130" x2="544" y2="130" stroke="#E5E5E5"/>
        <text x="140" y="122" font-size="8" font-weight="600" fill="#737373">Role</text>
        <text x="275" y="122" font-size="8" font-weight="600" fill="#737373">Team / Client</text>
        <text x="365" y="122" font-size="8" font-weight="600" fill="#737373">Location</text>
        <text x="455" y="122" font-size="8" font-weight="600" fill="#737373">State</text>
        ${[0, 1, 2, 3].map((r) => {
          const y = 136 + r * 29;
          return `
            <circle cx="144" cy="${y + 12}" r="7" fill="#E5E5E5" stroke="#A3A3A3"/>
            <rect x="158" y="${y + 7}" width="92" height="7" rx="2" fill="#525252"/>
            <rect x="275" y="${y + 8}" width="64" height="6" rx="2" fill="#A3A3A3"/>
            <rect x="365" y="${y + 8}" width="68" height="6" rx="2" fill="#D4D4D4"/>
            <rect x="455" y="${y + 5}" width="52" height="14" rx="7" fill="#F5F5F4" stroke="#A3A3A3"/>
            <rect x="520" y="${y + 7}" width="14" height="10" rx="2" fill="#E5E5E5"/>
            ${r < 3 ? `<line x1="134" y1="${y + 26}" x2="536" y2="${y + 26}" stroke="#F5F5F4"/>` : ''}
          `;
        }).join('')}
        ${wfPin(518, 126, 3)}
        <!-- Drafts & Requisitions -->
        <text x="126" y="274" font-size="9" font-weight="600" fill="#737373">DRAFTS &amp; REQUISITIONS</text>
        <rect x="126" y="282" width="132" height="80" rx="8" fill="#FFFFFF" stroke="#D4D4D4"/>
        <circle cx="144" cy="300" r="9" fill="#E5E5E5" stroke="#A3A3A3"/>
        <rect x="208" y="294" width="38" height="12" rx="6" fill="#E5E5E5"/>
        <rect x="136" y="328" width="90" height="7" rx="2" fill="#525252"/>
        <rect x="136" y="342" width="60" height="5" rx="2" fill="#A3A3A3"/>
        <rect x="268" y="282" width="276" height="80" rx="8" fill="#FFFFFF" stroke="#D4D4D4" stroke-dasharray="3 2"/>
        <text x="406" y="325" font-size="9" fill="#737373" text-anchor="middle">[ Requisitions Headcount Table ]</text>
        ${wfPin(256, 282, 4)}
      `,
      );

    case 'wf-1b':
      return wfShell(
        'Screen 1B · Create New Posting (Lo-Fi)',
        '/postings/new',
        'Postings',
        `
        <text x="126" y="54" font-size="13" font-weight="600" fill="#171717">New posting</text>
        <text x="126" y="68" font-size="8.5" fill="#737373">Drafts are private until you publish</text>
        <rect x="126" y="80" width="320" height="282" rx="10" fill="#FFFFFF" stroke="#D4D4D4"/>
        ${wfPin(446, 84, 1)}
        <text x="142" y="100" font-size="8" font-weight="600" fill="#262626">Title</text>
        <rect x="142" y="106" width="288" height="22" rx="5" fill="#E5E5E5"/>
        <text x="150" y="120" font-size="8" fill="#737373">Senior Product Designer</text>
        <!-- 2x2 grid -->
        <text x="142" y="144" font-size="8" font-weight="600" fill="#262626">Department / Client</text>
        <rect x="142" y="150" width="138" height="22" rx="5" fill="#E5E5E5"/>
        <text x="292" y="144" font-size="8" font-weight="600" fill="#262626">Location</text>
        <rect x="292" y="150" width="138" height="22" rx="5" fill="#E5E5E5"/>
        <text x="142" y="188" font-size="8" font-weight="600" fill="#262626">Workplace</text>
        <rect x="142" y="194" width="138" height="22" rx="5" fill="#E5E5E5"/>
        <text x="292" y="188" font-size="8" font-weight="600" fill="#262626">Commitment</text>
        <rect x="292" y="194" width="138" height="22" rx="5" fill="#E5E5E5"/>
        ${wfPin(438, 172, 2)}
        <!-- 3-col salary -->
        <text x="142" y="232" font-size="8" font-weight="600" fill="#262626">Salary Min / Max / Currency</text>
        <rect x="142" y="238" width="90" height="20" rx="5" fill="#E5E5E5"/>
        <rect x="241" y="238" width="90" height="20" rx="5" fill="#E5E5E5"/>
        <rect x="340" y="238" width="90" height="20" rx="5" fill="#E5E5E5"/>
        <!-- Description -->
        <text x="142" y="274" font-size="8" font-weight="600" fill="#262626">Description</text>
        <rect x="142" y="280" width="288" height="44" rx="5" fill="#E5E5E5"/>
        <!-- Submit -->
        <rect x="344" y="332" width="86" height="22" rx="11" fill="#262626"/>
        <text x="387" y="346" font-size="8.5" font-weight="600" fill="#FFFFFF" text-anchor="middle">Create draft</text>
        ${wfPin(430, 336, 3)}
      `,
      );

    case 'wf-1c':
      return wfShell(
        'Screen 1C · Posting Detail & Plan (Lo-Fi)',
        '/postings/[id]',
        'Postings',
        `
        <text x="126" y="48" font-size="8.5" fill="#525252">← Postings</text>
        <rect x="126" y="58" width="418" height="106" rx="10" fill="#FFFFFF" stroke="#D4D4D4"/>
        <circle cx="148" cy="80" r="12" fill="#E5E5E5" stroke="#A3A3A3"/>
        <rect x="478" y="68" width="54" height="16" rx="8" fill="#E5E5E5"/>
        <text x="505" y="79" font-size="7.5" fill="#262626" text-anchor="middle">Draft</text>
        <text x="138" y="108" font-size="11.5" font-weight="600" fill="#171717">Senior Product Designer</text>
        <rect x="138" y="116" width="160" height="6" rx="2" fill="#D4D4D4"/>
        <rect x="138" y="132" width="90" height="20" rx="10" fill="#F5F5F4" stroke="#A3A3A3"/>
        <text x="183" y="145" font-size="7.5" fill="#262626" text-anchor="middle">Recruiter: Demo</text>
        <rect x="236" y="132" width="96" height="20" rx="10" fill="#F5F5F4" stroke="#A3A3A3"/>
        <text x="284" y="145" font-size="7.5" fill="#262626" text-anchor="middle">Share client link</text>
        ${wfPin(542, 62, 1)}
        <!-- Match Criteria -->
        <text x="126" y="184" font-size="9" font-weight="600" fill="#737373">MATCH CRITERIA</text>
        <rect x="464" y="172" width="80" height="18" rx="9" fill="#FFFFFF" stroke="#A3A3A3"/>
        <text x="504" y="184" font-size="7.5" fill="#262626" text-anchor="middle">Edit criteria</text>
        <rect x="126" y="194" width="110" height="18" rx="9" fill="#FFFFFF" stroke="#525252"/>
        <text x="181" y="206" font-size="7.5" fill="#171717" text-anchor="middle">Design systems · must</text>
        <rect x="244" y="194" width="96" height="18" rx="9" fill="#FFFFFF" stroke="#D4D4D4"/>
        <text x="292" y="206" font-size="7.5" fill="#525252" text-anchor="middle">B2B SaaS · nice</text>
        ${wfPin(354, 194, 2)}
        <!-- Interview Plan -->
        <text x="126" y="234" font-size="9" font-weight="600" fill="#737373">INTERVIEW PLAN</text>
        <rect x="126" y="244" width="418" height="122" rx="10" fill="#FFFFFF" stroke="#D4D4D4"/>
        ${[
          ['1. Portfolio review', '60 min · Craft, Storytelling'],
          ['2. Product thinking', '45 min · Problem framing, Metrics'],
          ['3. Team fit', '30 min · Collaboration, Culture'],
        ]
          .map(([t, s], i) => {
            const y = 254 + i * 36;
            return `
              <rect x="138" y="${y}" width="394" height="28" rx="6" fill="#F5F5F4"/>
              <text x="148" y="${y + 13}" font-size="8.5" font-weight="600" fill="#171717">${t}</text>
              <text x="148" y="${y + 23}" font-size="7.5" fill="#737373">${s}</text>
              <rect x="492" y="${y + 7}" width="30" height="14" rx="4" fill="#E5E5E5"/>
            `;
          })
          .join('')}
        ${wfPin(542, 246, 3)}
      `,
      );

    case 'wf-2a':
      return wfShell(
        'Screen 2A · Review Queue (Lo-Fi)',
        '/review',
        'Review',
        `
        <text x="126" y="54" font-size="13" font-weight="600" fill="#171717">Review</text>
        <rect x="126" y="61" width="160" height="5" rx="2" fill="#D4D4D4"/>
        <rect x="444" y="42" width="100" height="22" rx="11" fill="#FFFFFF" stroke="#737373"/>
        <text x="494" y="56" font-size="8" fill="#171717" text-anchor="middle">Batch AI evaluate</text>
        <!-- Chips -->
        <rect x="126" y="78" width="76" height="20" rx="10" fill="#FFFFFF" stroke="#525252"/>
        <text x="164" y="91" font-size="7.5" font-weight="600" fill="#171717" text-anchor="middle">All roles · 14</text>
        <rect x="208" y="78" width="96" height="20" rx="10" fill="#FFFFFF" stroke="#D4D4D4"/>
        <text x="256" y="91" font-size="7.5" fill="#525252" text-anchor="middle">Product Designer</text>
        <rect x="310" y="78" width="92" height="20" rx="10" fill="#FFFFFF" stroke="#D4D4D4"/>
        <text x="356" y="91" font-size="7.5" fill="#525252" text-anchor="middle">Founding Eng</text>
        ${wfPin(410, 78, 1)}
        <!-- Ranked list -->
        <rect x="126" y="108" width="418" height="232" rx="10" fill="#FFFFFF" stroke="#D4D4D4"/>
        ${[
          ['Maya Chen', 'Strong yes · 92% match', '+ Design systems   − Dense tables'],
          ['Jordan Alvarez', 'Yes · 86% match', '+ ATS pipeline   − Reporting timing'],
          ['Priya Nair', 'Yes · 78% match', '+ Accessibility   − Management track'],
        ]
          .map(([name, badges, signals], i) => {
            const y = 116 + i * 74;
            return `
              <circle cx="148" cy="${y + 18}" r="11" fill="#E5E5E5" stroke="#A3A3A3"/>
              <text x="166" y="${y + 16}" font-size="9.5" font-weight="600" fill="#171717">${name}</text>
              <rect x="242" y="${y + 6}" width="112" height="14" rx="7" fill="#F5F5F4" stroke="#A3A3A3"/>
              <text x="298" y="${y + 16}" font-size="7.2" fill="#262626" text-anchor="middle">${badges}</text>
              <rect x="166" y="${y + 26}" width="240" height="6" rx="2" fill="#D4D4D4"/>
              <rect x="166" y="${y + 36}" width="200" height="6" rx="2" fill="#E5E5E5"/>
              <text x="166" y="${y + 54}" font-size="7.5" fill="#525252">${signals}</text>
              <rect x="444" y="${y + 10}" width="48" height="20" rx="10" fill="#262626"/>
              <text x="468" y="${y + 23}" font-size="7.5" fill="#FFFFFF" text-anchor="middle">Advance</text>
              <rect x="496" y="${y + 10}" width="40" height="20" rx="10" fill="#E5E5E5"/>
              <text x="516" y="${y + 23}" font-size="7.5" fill="#262626" text-anchor="middle">Reject</text>
              ${i < 2 ? `<line x1="136" y1="${y + 68}" x2="534" y2="${y + 68}" stroke="#F5F5F4"/>` : ''}
            `;
          })
          .join('')}
        ${wfPin(360, 118, 2)}
        ${wfPin(538, 122, 3)}
        <text x="126" y="358" font-size="7.5" fill="#737373">Note: AI reviews are advisory — never move a candidate automatically.</text>
      `,
      );

    case 'wf-2b':
      return wfShell(
        'Screen 2B · Pipeline Stage List (Lo-Fi)',
        '/pipeline',
        'Pipeline',
        `
        <text x="126" y="54" font-size="13" font-weight="600" fill="#171717">Pipeline</text>
        <rect x="342" y="42" width="104" height="22" rx="11" fill="#FFFFFF" stroke="#D4D4D4"/>
        <text x="394" y="56" font-size="8" fill="#525252" text-anchor="middle">Filters ▾</text>
        <rect x="454" y="42" width="90" height="22" rx="11" fill="#262626"/>
        <text x="499" y="56" font-size="8" font-weight="600" fill="#FFFFFF" text-anchor="middle">+ Add candidate</text>
        ${wfPin(342, 44, 2)}
        <!-- Stage tabs -->
        ${['All 24', 'Lead 4', 'Applicant 7', 'Screen 6', 'On-site 4', 'Offer 3']
          .map((s, i) => {
            const x = 126 + i * 70;
            const sel = i === 3;
            return `
              <rect x="${x}" y="76" width="64" height="22" rx="11" fill="${sel ? '#FFFFFF' : '#F5F5F4'}" stroke="${sel ? '#262626' : '#D4D4D4'}"/>
              <text x="${x + 32}" y="90" font-size="7.5" font-weight="${sel ? '600' : '400'}" fill="${sel ? '#171717' : '#525252'}" text-anchor="middle">${s}</text>
            `;
          })
          .join('')}
        ${wfPin(400, 74, 1)}
        <!-- Candidate rows -->
        <rect x="126" y="108" width="418" height="256" rx="10" fill="#FFFFFF" stroke="#D4D4D4"/>
        ${[
          ['Maya Chen', 'Senior Product Designer · Sourced', 'Screen', '2d in stage'],
          ['Diego Ramos', 'Founding Engineer · Applied', 'Screen', '9d · SLA alert'],
          ['Alex Kim', 'Design Engineer · Applied', 'Screen', '2d in stage'],
          ['Jordan Alvarez', 'Senior Product Designer · Referred', 'On-site', '4d in stage'],
          ['Sam Whitfield', 'Founding Engineer · Sourced', 'Offer', '1d in stage'],
        ]
          .map(([n, meta, st, age], i) => {
            const y = 118 + i * 48;
            return `
              <rect x="140" y="${y + 12}" width="12" height="12" rx="3" fill="#FFFFFF" stroke="#737373"/>
              <circle cx="170" cy="${y + 18}" r="10" fill="#E5E5E5" stroke="#A3A3A3"/>
              <text x="188" y="${y + 15}" font-size="9" font-weight="600" fill="#171717">${n}</text>
              <text x="188" y="${y + 27}" font-size="7.5" fill="#737373">${meta}</text>
              <rect x="382" y="${y + 10}" width="54" height="16" rx="8" fill="#F5F5F4" stroke="#A3A3A3"/>
              <text x="409" y="${y + 21}" font-size="7.5" fill="#262626" text-anchor="middle">${st}</text>
              <text x="530" y="${y + 21}" font-size="7.5" font-weight="${age.includes('SLA') ? '700' : '400'}" fill="${age.includes('SLA') ? '#171717' : '#737373'}" text-anchor="end">${age}</text>
              ${i < 4 ? `<line x1="136" y1="${y + 42}" x2="534" y2="${y + 42}" stroke="#F5F5F4"/>` : ''}
            `;
          })
          .join('')}
        ${wfPin(142, 120, 3)}
      `,
      );

    case 'wf-2c':
      return wfShell(
        'Screen 2C · Candidate Profile Drawer (Lo-Fi)',
        '@modal/(.)candidates/[id]',
        'Pipeline',
        `
        <!-- Dimmed pipeline backdrop -->
        <rect x="108" y="28" width="76" height="352" fill="#E5E5E5" opacity="0.7"/>
        <!-- Slide-over drawer -->
        <rect x="176" y="34" width="376" height="340" rx="12" fill="#F5F5F4" stroke="#525252" stroke-width="1.4"/>
        ${wfPin(178, 48, 1)}
        <!-- Header card -->
        <rect x="188" y="46" width="352" height="70" rx="8" fill="#FFFFFF" stroke="#D4D4D4"/>
        <circle cx="212" cy="70" r="14" fill="#E5E5E5" stroke="#A3A3A3"/>
        <text x="234" y="68" font-size="10.5" font-weight="600" fill="#171717">Jordan Alvarez</text>
        <text x="234" y="80" font-size="7.5" fill="#737373">Senior Designer · Senior Product Designer</text>
        <rect x="466" y="56" width="64" height="16" rx="8" fill="#F5F5F4" stroke="#A3A3A3"/>
        <text x="498" y="67" font-size="7" fill="#262626" text-anchor="middle">Presentation</text>
        <rect x="200" y="92" width="72" height="16" rx="8" fill="#262626"/>
        <text x="236" y="103" font-size="7" fill="#FFFFFF" text-anchor="middle">On-site ▾</text>
        <rect x="278" y="92" width="46" height="16" rx="8" fill="#E5E5E5"/>
        <text x="301" y="103" font-size="7" fill="#262626" text-anchor="middle">Archive</text>
        <rect x="330" y="92" width="46" height="16" rx="8" fill="#E5E5E5"/>
        <text x="353" y="103" font-size="7" fill="#262626" text-anchor="middle">Snooze</text>
        <rect x="382" y="92" width="54" height="16" rx="8" fill="#F5F5F4" stroke="#D4D4D4"/>
        <text x="409" y="103" font-size="7" fill="#525252" text-anchor="middle">+ Tag</text>
        ${wfPin(536, 98, 2)}
        <!-- Left column -->
        <rect x="188" y="124" width="212" height="58" rx="8" fill="#FFFFFF" stroke="#D4D4D4"/>
        <text x="198" y="138" font-size="8" font-weight="600" fill="#171717">AI Evaluation (Advisory)</text>
        <rect x="198" y="146" width="186" height="6" rx="2" fill="#D4D4D4"/>
        <rect x="198" y="156" width="150" height="6" rx="2" fill="#E5E5E5"/>
        <rect x="188" y="190" width="212" height="58" rx="8" fill="#FFFFFF" stroke="#D4D4D4"/>
        <text x="198" y="204" font-size="8" font-weight="600" fill="#171717">Interviews &amp; Transcripts</text>
        <rect x="198" y="212" width="180" height="24" rx="4" fill="#F5F5F4"/>
        <rect x="188" y="256" width="212" height="50" rx="8" fill="#FFFFFF" stroke="#D4D4D4"/>
        <text x="198" y="270" font-size="8" font-weight="600" fill="#171717">Scorecards &amp; Notes</text>
        <rect x="198" y="278" width="186" height="18" rx="4" fill="#E5E5E5"/>
        <rect x="188" y="314" width="212" height="50" rx="8" fill="#FFFFFF" stroke="#D4D4D4"/>
        <text x="198" y="328" font-size="8" font-weight="600" fill="#171717">Emails</text>
        <rect x="198" y="336" width="160" height="6" rx="2" fill="#D4D4D4"/>
        ${wfPin(396, 134, 3)}
        <!-- Right column -->
        <rect x="408" y="124" width="132" height="66" rx="8" fill="#FFFFFF" stroke="#525252"/>
        <text x="416" y="138" font-size="8" font-weight="600" fill="#171717">Applications (1)</text>
        <rect x="416" y="146" width="114" height="12" rx="3" fill="#F5F5F4"/>
        <rect x="416" y="164" width="76" height="4" rx="2" fill="#262626"/>
        <rect x="494" y="164" width="36" height="4" rx="2" fill="#D4D4D4"/>
        <rect x="408" y="198" width="132" height="56" rx="8" fill="#FFFFFF" stroke="#D4D4D4"/>
        <text x="416" y="212" font-size="8" font-weight="600" fill="#171717">Contact &amp; Resume</text>
        <rect x="416" y="220" width="90" height="5" rx="2" fill="#D4D4D4"/>
        <rect x="416" y="230" width="60" height="14" rx="7" fill="#E5E5E5"/>
        <rect x="408" y="262" width="132" height="102" rx="8" fill="#FFFFFF" stroke="#D4D4D4"/>
        <text x="416" y="276" font-size="8" font-weight="600" fill="#171717">Tasks · Offers · Activity</text>
        <rect x="416" y="286" width="114" height="18" rx="4" fill="#F5F5F4"/>
        <rect x="416" y="310" width="114" height="18" rx="4" fill="#F5F5F4"/>
        <rect x="416" y="334" width="114" height="18" rx="4" fill="#F5F5F4"/>
        ${wfPin(536, 134, 4)}
      `,
      );

    case 'wf-3a':
      return wfShell(
        'Screen 3A · Interview Scheduling Panel (Lo-Fi)',
        '/candidates/[id]',
        'Interviews',
        `
        <text x="126" y="54" font-size="11" font-weight="600" fill="#171717">Interviews (inside Candidate Profile)</text>
        <rect x="334" y="40" width="102" height="20" rx="10" fill="#FFFFFF" stroke="#A3A3A3"/>
        <text x="385" y="53" font-size="7.5" fill="#262626" text-anchor="middle">Self-schedule link</text>
        <rect x="442" y="40" width="102" height="20" rx="10" fill="#262626"/>
        <text x="493" y="53" font-size="7.5" font-weight="600" fill="#FFFFFF" text-anchor="middle">Schedule</text>
        ${wfPin(336, 42, 1)}
        <!-- Schedule Form -->
        <rect x="126" y="72" width="418" height="214" rx="10" fill="#FFFFFF" stroke="#D4D4D4"/>
        <text x="142" y="92" font-size="8" font-weight="600" fill="#737373">From plan:</text>
        <rect x="192" y="80" width="76" height="16" rx="8" fill="#FFFFFF" stroke="#262626"/>
        <text x="230" y="91" font-size="7.2" font-weight="600" fill="#171717" text-anchor="middle">Portfolio review</text>
        <rect x="274" y="80" width="76" height="16" rx="8" fill="#F5F5F4" stroke="#D4D4D4"/>
        <text x="312" y="91" font-size="7.2" fill="#525252" text-anchor="middle">Product thinking</text>
        ${wfPin(358, 86, 2)}
        <text x="142" y="114" font-size="8" font-weight="600" fill="#262626">Title</text>
        <rect x="142" y="120" width="386" height="22" rx="5" fill="#E5E5E5"/>
        <text x="142" y="156" font-size="8" font-weight="600" fill="#262626">Date &amp; time</text>
        <rect x="142" y="162" width="186" height="22" rx="5" fill="#E5E5E5"/>
        <text x="342" y="156" font-size="8" font-weight="600" fill="#262626">Duration (min)</text>
        <rect x="342" y="162" width="186" height="22" rx="5" fill="#E5E5E5"/>
        <text x="142" y="198" font-size="8" font-weight="600" fill="#262626">Location / Video link</text>
        <rect x="142" y="204" width="386" height="22" rx="5" fill="#E5E5E5"/>
        <text x="142" y="240" font-size="8" font-weight="600" fill="#262626">Panelists</text>
        <rect x="142" y="246" width="68" height="18" rx="9" fill="#FFFFFF" stroke="#262626"/>
        <text x="176" y="258" font-size="7.5" fill="#171717" text-anchor="middle">Demo Recruiter</text>
        <rect x="216" y="246" width="64" height="18" rx="9" fill="#E5E5E5"/>
        <text x="248" y="258" font-size="7.5" fill="#525252" text-anchor="middle">Riley Chen</text>
        <rect x="430" y="250" width="98" height="22" rx="11" fill="#262626"/>
        <text x="479" y="264" font-size="8" font-weight="600" fill="#FFFFFF" text-anchor="middle">Schedule interview</text>
        <!-- Alt Self-schedule toggle card -->
        <rect x="126" y="296" width="418" height="68" rx="10" fill="#FFFFFF" stroke="#D4D4D4" stroke-dasharray="3 2"/>
        <rect x="142" y="308" width="150" height="18" rx="9" fill="#E5E5E5"/>
        <rect x="144" y="310" width="74" height="14" rx="7" fill="#FFFFFF"/>
        <text x="181" y="320" font-size="7" fill="#171717" text-anchor="middle">Built-in link</text>
        <text x="252" y="320" font-size="7" fill="#525252" text-anchor="middle">Booking page</text>
        <text x="142" y="346" font-size="8" fill="#525252">Alt mode: mints /schedule/[token] or copies personal Calendly / Cal.com link</text>
        ${wfPin(534, 304, 3)}
      `,
      );

    case 'wf-3b':
      return `
      <rect width="560" height="380" rx="10" fill="#FFFFFF" stroke="#D4D4D4" stroke-width="1.2"/>
      <rect width="560" height="28" rx="10" fill="#F5F5F4"/>
      <rect y="18" width="560" height="10" fill="#F5F5F4"/>
      <line x1="0" y1="28" x2="560" y2="28" stroke="#D4D4D4" stroke-width="1"/>
      <text x="16" y="17.5" font-size="9.5" font-weight="600" fill="#262626">Screen 3B · Candidate Self-Scheduling (Lo-Fi Public Shell)</text>
      <text x="544" y="17.5" font-size="8.5" font-family="${MONO}" fill="#737373" text-anchor="end">/schedule/[token]</text>
      <rect x="0" y="28" width="560" height="352" fill="#FAFAFA"/>
      <!-- Centered narrow column -->
      <text x="110" y="64" font-size="8.5" font-weight="600" fill="#737373">DEMO CO</text>
      <text x="110" y="84" font-size="15" font-weight="600" fill="#171717">Phone screen</text>
      <rect x="110" y="94" width="60" height="16" rx="8" fill="#FFFFFF" stroke="#D4D4D4"/>
      <text x="140" y="105" font-size="7.5" fill="#525252" text-anchor="middle">30 min</text>
      <text x="178" y="105" font-size="8.5" fill="#737373">Senior Product Designer</text>
      ${wfPin(318, 84, 1)}
      <!-- Slot Picker Card -->
      <rect x="110" y="122" width="340" height="196" rx="10" fill="#FFFFFF" stroke="#D4D4D4"/>
      <text x="128" y="144" font-size="9" font-weight="600" fill="#171717">Thu, Dec 3</text>
      ${['9:00 AM', '9:30 AM', '11:00 AM', '2:00 PM']
        .map((t, i) => {
          const x = 128 + i * 76;
          const sel = i === 1;
          return `
            <rect x="${x}" y="154" width="68" height="24" rx="12" fill="${sel ? '#262626' : '#F5F5F4'}"/>
            <text x="${x + 34}" y="169" font-size="8" font-weight="${sel ? '600' : '400'}" fill="${sel ? '#FFFFFF' : '#262626'}" text-anchor="middle">${t}</text>
          `;
        })
        .join('')}
      <text x="128" y="202" font-size="9" font-weight="600" fill="#171717">Fri, Dec 4</text>
      ${['10:00 AM', '1:30 PM', '3:00 PM', '4:00 PM']
        .map((t, i) => {
          const x = 128 + i * 76;
          return `
            <rect x="${x}" y="212" width="68" height="24" rx="12" fill="#F5F5F4"/>
            <text x="${x + 34}" y="227" font-size="8" fill="#262626" text-anchor="middle">${t}</text>
          `;
        })
        .join('')}
      ${wfPin(444, 158, 2)}
      <line x1="128" y1="256" x2="432" y2="256" stroke="#E5E5E5"/>
      <text x="128" y="276" font-size="8" fill="#737373">Selected: Thu Dec 3 at 9:30 AM (Local Timezone)</text>
      <rect x="332" y="284" width="100" height="22" rx="11" fill="#262626"/>
      <text x="382" y="298" font-size="8" font-weight="600" fill="#FFFFFF" text-anchor="middle">Confirm time</text>
      ${wfPin(438, 290, 3)}
      <text x="110" y="342" font-size="7.5" fill="#737373">Times are shown in your local timezone · Powered by Source</text>
      `;

    case 'wf-3c':
    default:
      return wfShell(
        'Screen 3C · Interview Kit & Scorecard (Lo-Fi)',
        '/interviews/[id]',
        'Interviews',
        `
        <text x="126" y="48" font-size="8.5" fill="#525252">← Candidate profile</text>
        ${wfPin(216, 45, 1)}
        <!-- Kit Context Card -->
        <rect x="126" y="58" width="418" height="122" rx="10" fill="#FFFFFF" stroke="#D4D4D4"/>
        <text x="142" y="76" font-size="11" font-weight="600" fill="#171717">Portfolio review</text>
        <rect x="236" y="65" width="54" height="14" rx="7" fill="#E5E5E5"/>
        <text x="263" y="75" font-size="7" fill="#262626" text-anchor="middle">Scheduled</text>
        <text x="142" y="90" font-size="7.5" fill="#737373">Thu, Dec 3 · 60 min · Video link · with Demo Recruiter</text>
        <circle cx="154" cy="112" r="11" fill="#E5E5E5" stroke="#A3A3A3"/>
        <text x="172" y="110" font-size="9" font-weight="600" fill="#171717">Jordan Alvarez</text>
        <text x="172" y="121" font-size="7.5" fill="#737373">Senior Designer · On-site stage</text>
        <rect x="466" y="102" width="62" height="18" rx="9" fill="#E5E5E5"/>
        <text x="497" y="114" font-size="7.5" fill="#262626" text-anchor="middle">Resume</text>
        <text x="142" y="142" font-size="7.5" font-weight="600" fill="#737373">YOUR FOCUS AREAS</text>
        <rect x="142" y="148" width="90" height="16" rx="8" fill="#F5F5F4" stroke="#D4D4D4"/>
        <text x="187" y="159" font-size="7" fill="#262626" text-anchor="middle">Craft &amp; visual quality</text>
        <rect x="238" y="148" width="66" height="16" rx="8" fill="#F5F5F4" stroke="#D4D4D4"/>
        <text x="271" y="159" font-size="7" fill="#262626" text-anchor="middle">Storytelling</text>
        ${wfPin(538, 64, 2)}
        <!-- Scorecard Card -->
        <text x="126" y="198" font-size="8.5" font-weight="600" fill="#737373">FEEDBACK / SCORECARD</text>
        <rect x="126" y="206" width="418" height="122" rx="10" fill="#FFFFFF" stroke="#D4D4D4"/>
        <text x="142" y="224" font-size="8" font-weight="600" fill="#262626">Overall rating</text>
        <rect x="142" y="230" width="186" height="20" rx="5" fill="#E5E5E5"/>
        <text x="150" y="243" font-size="7.5" fill="#525252">4 Strong yes / 3 Yes / 2 No / 1 Strong no</text>
        <text x="342" y="224" font-size="8" font-weight="600" fill="#262626">Interview</text>
        <rect x="342" y="230" width="186" height="20" rx="5" fill="#E5E5E5"/>
        <text x="142" y="264" font-size="8" font-weight="600" fill="#262626">Summary &amp; Rubric Questions</text>
        <rect x="142" y="270" width="386" height="26" rx="5" fill="#E5E5E5"/>
        <rect x="430" y="301" width="98" height="20" rx="10" fill="#262626"/>
        <text x="479" y="314" font-size="7.5" font-weight="600" fill="#FFFFFF" text-anchor="middle">Submit feedback</text>
        ${wfPin(538, 212, 3)}
        <!-- Bias notice -->
        <rect x="126" y="336" width="418" height="28" rx="8" fill="#F5F5F4" stroke="#A3A3A3" stroke-dasharray="3 2"/>
        <text x="140" y="353" font-size="7.5" fill="#525252">Independent scorecards: teammate ratings stay hidden until you submit yours.</text>
        ${wfPin(538, 342, 4)}
      `,
      );
  }
}

export function generateWireframeScreenSvg(screenId: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 380" width="560" height="380" font-family="${FONT}">${wfInnerScreen(screenId)}</svg>`;
}

export function generateWireframeFlowSvg(flowId: 'flow-1' | 'flow-2' | 'flow-3'): string {
  const map: Record<'flow-1' | 'flow-2' | 'flow-3', { title: string; ids: [string, string, string] }> = {
    'flow-1': { title: 'Flow 1 Low-Fidelity Wireframes — Job Creation, Interview Plan & Publishing', ids: ['wf-1a', 'wf-1b', 'wf-1c'] },
    'flow-2': { title: 'Flow 2 Low-Fidelity Wireframes — Candidate Triage, Pipeline & Profile Drawer', ids: ['wf-2a', 'wf-2b', 'wf-2c'] },
    'flow-3': { title: 'Flow 3 Low-Fidelity Wireframes — Scheduling, Self-Schedule & Interview Kit', ids: ['wf-3a', 'wf-3b', 'wf-3c'] },
  };
  const { title, ids } = map[flowId];
  const W = 1800;
  const H = 468;
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="${FONT}">`,
    `<defs><marker id="wf-arr-${flowId}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#262626"/></marker></defs>`,
    `<rect width="${W}" height="${H}" fill="#F5F5F4"/>`,
    `<text x="32" y="38" font-size="18" font-weight="600" fill="#171717">${esc(title)}</text>`,
    `<text x="32" y="56" font-size="12" fill="#525252">Grayscale structural wireframes with numbered UX annotations</text>`,
    `<g transform="translate(32, 72)">${wfInnerScreen(ids[0])}</g>`,
    `<line x1="598" y1="262" x2="628" y2="262" stroke="#262626" stroke-width="1.8" marker-end="url(#wf-arr-${flowId})"/>`,
    `<g transform="translate(634, 72)">${wfInnerScreen(ids[1])}</g>`,
    `<line x1="1200" y1="262" x2="1230" y2="262" stroke="#262626" stroke-width="1.8" marker-end="url(#wf-arr-${flowId})"/>`,
    `<g transform="translate(1236, 72)">${wfInnerScreen(ids[2])}</g>`,
    `</svg>`,
  ].join('\n');
}
