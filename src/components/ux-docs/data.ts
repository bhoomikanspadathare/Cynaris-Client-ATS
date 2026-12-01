/**
 * Structured UX Research & Design Documentation data for Source ATS.
 * Grounded in the actual routes, components, and workflows of this codebase.
 * Note: Card sorting records are explicitly marked as illustrative/sample data
 * for IA modeling; no external participant sessions were conducted here.
 */

export type SitemapSection = {
  id: string;
  label: string;
  route: string;
  category: 'Core Workspace' | 'Talent & Hiring' | 'Analytics & Comms' | 'Configuration' | 'Public & Auth';
  description: string;
  children: { label: string; route: string; kind: 'page' | 'drawer' | 'section' }[];
};

export const SITEMAP_SECTIONS: SitemapSection[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    route: '/dashboard',
    category: 'Core Workspace',
    description: 'Recruiter home: upcoming interviews, global search, admin approvals, setup checklist, Ask AI.',
    children: [
      { label: 'Upcoming interviews', route: '/dashboard', kind: 'section' },
      { label: 'Approval queue (Admin)', route: '/dashboard', kind: 'section' },
      { label: 'Setup checklist', route: '/dashboard', kind: 'section' },
      { label: 'Ask your corpus', route: '/search', kind: 'page' },
    ],
  },
  {
    id: 'search',
    label: 'Search',
    route: '/search',
    category: 'Core Workspace',
    description: 'Global Ask AI & keyword search across contacts, resumes, notes, transcripts, and postings (⌘K).',
    children: [
      { label: 'Ask AI modal (⌘K)', route: '/search', kind: 'drawer' },
      { label: 'Keyword results', route: '/search?q=...', kind: 'page' },
    ],
  },
  {
    id: 'review',
    label: 'Review',
    route: '/review',
    category: 'Talent & Hiring',
    description: 'Early-stage applicant triage queue ranked by advisory AI recommendation and match score.',
    children: [
      { label: 'Role filter chips', route: '/review?posting=...', kind: 'section' },
      { label: 'Advance / Reject actions', route: '/review', kind: 'section' },
      { label: 'Candidate drawer', route: '/candidates/[id]', kind: 'drawer' },
    ],
  },
  {
    id: 'pipeline',
    label: 'Pipeline',
    route: '/pipeline',
    category: 'Talent & Hiring',
    description: 'Stage-segmented pipeline across Lead, Applicant, Screen, On-site, Offer, Hired, and Archived.',
    children: [
      { label: 'Stage tabs & counts', route: '/pipeline?stage=...', kind: 'section' },
      { label: 'Add candidate', route: '/contacts/new', kind: 'page' },
      { label: 'Candidate profile drawer', route: '/candidates/[id]', kind: 'drawer' },
    ],
  },
  {
    id: 'contacts',
    label: 'Contacts',
    route: '/contacts',
    category: 'Talent & Hiring',
    description: 'Talent CRM directory with static talent pools, dynamic saved segments, and bulk pool actions.',
    children: [
      { label: 'Talent pools & segments', route: '/contacts?pool=...', kind: 'section' },
      { label: 'Add candidate', route: '/contacts/new', kind: 'page' },
    ],
  },
  {
    id: 'referrals',
    label: 'Referrals',
    route: '/referrals',
    category: 'Talent & Hiring',
    description: 'Employee referral submission form and live pipeline status tracking.',
    children: [
      { label: 'Refer someone form', route: '/referrals', kind: 'section' },
      { label: 'Submitted referrals', route: '/referrals', kind: 'section' },
    ],
  },
  {
    id: 'postings',
    label: 'Postings',
    route: '/postings',
    category: 'Talent & Hiring',
    description: 'Job postings lifecycle (Draft, Pending Approval, Published, Internal, Closed) & headcount requisitions.',
    children: [
      { label: 'Create posting', route: '/postings/new', kind: 'page' },
      { label: 'Role detail & interview plan', route: '/postings/[id]', kind: 'page' },
      { label: 'Requisitions manager', route: '/postings', kind: 'section' },
    ],
  },
  {
    id: 'interviews',
    label: 'Interviews',
    route: '/interviews',
    category: 'Talent & Hiring',
    description: 'Upcoming and recent interview schedule, notetaker meeting suggestions, and panelist kits.',
    children: [
      { label: 'Notetaker suggestions', route: '/interviews', kind: 'section' },
      { label: 'Interview kit & scorecard', route: '/interviews/[id]', kind: 'page' },
    ],
  },
  {
    id: 'tasks',
    label: 'Tasks',
    route: '/tasks',
    category: 'Core Workspace',
    description: 'Overdue and open recruiting to-dos alongside snoozed candidates.',
    children: [
      { label: 'Overdue & open tasks', route: '/tasks', kind: 'section' },
      { label: 'Snoozed candidates', route: '/tasks', kind: 'section' },
    ],
  },
  {
    id: 'newsletters',
    label: 'Newsletters',
    route: '/newsletters',
    category: 'Analytics & Comms',
    description: 'Bulk candidate newsletters featuring published roles with live HTML preview and delivery tracking.',
    children: [
      { label: 'Compose / edit newsletter', route: '/newsletters/[id]', kind: 'page' },
      { label: 'Delivery progress', route: '/newsletters/[id]', kind: 'section' },
    ],
  },
  {
    id: 'reports',
    label: 'Reports',
    route: '/reports',
    category: 'Analytics & Comms',
    description: 'Conversion funnel, stage dwell time, velocity, interviewer load, offer acceptance, and EEO reports.',
    children: [
      { label: 'Custom report builder', route: '/reports/builder', kind: 'page' },
      { label: 'Saved & scheduled reports', route: '/reports', kind: 'section' },
    ],
  },
  {
    id: 'settings',
    label: 'Settings',
    route: '/settings',
    category: 'Configuration',
    description: 'Personal (Integrations, Email) and Organization (Business, Hiring, Team, Data & privacy) settings.',
    children: [
      { label: 'ATS importer', route: '/settings/import', kind: 'page' },
      { label: 'Import job progress', route: '/settings/import/[id]', kind: 'page' },
      { label: 'Audit log', route: '/settings/audit', kind: 'page' },
    ],
  },
  {
    id: 'ux-documentation',
    label: 'UX Documentation',
    route: '/ux-documentation',
    category: 'Configuration',
    description: 'Information architecture sitemap, 3 user flows, illustrative card sorting, lo-fi wireframes, and ZIP export.',
    children: [
      { label: 'IA Sitemap & User Flows', route: '/ux-documentation#sitemap', kind: 'section' },
      { label: 'Card Sorting & Wireframes', route: '/ux-documentation#wireframes', kind: 'section' },
    ],
  },
];

export const PUBLIC_SURFACES = [
  {
    group: 'Auth & Onboarding',
    routes: [
      { label: 'Sign in', route: '/login', note: 'Email/password, Google OAuth, or Demo workspace' },
      { label: 'Workspace picker', route: '/login/workspace', note: 'Multi-org Google sign-in selector' },
      { label: 'Sign up', route: '/signup', note: 'Company or staffing agency workspace creation' },
      { label: 'Onboarding wizard', route: '/onboarding', note: 'Org kind, departments/clients, pipeline stages' },
    ],
  },
  {
    group: 'Candidate-Facing Surfaces',
    routes: [
      { label: 'Careers board', route: '/careers/[org]', note: 'Branded public job board with team/location/type filters' },
      { label: 'Job detail & apply', route: '/careers/[org]/[posting]', note: 'Role description, resume upload, consent & EEO' },
      { label: 'Status magic-link request', route: '/careers/[org]/status', note: 'Candidate requests 14-day status link' },
      { label: 'Candidate portal', route: '/portal/[token]', note: 'Application status tracker & talent network consent' },
      { label: 'Self-scheduling', route: '/schedule/[token]', note: 'Single-use slot picker in local timezone' },
      { label: 'Offer letter & e-sign', route: '/offer/[token]', note: 'Typed ESIGN acceptance or decline' },
      { label: 'Newsletter unsubscribe', route: '/unsubscribe/[token]', note: 'Scanner-safe two-step opt-out' },
    ],
  },
  {
    group: 'Client & System',
    routes: [
      { label: 'Client share view', route: '/share/[token]', note: 'Read-only posting/client pipeline or candidate presentation' },
      { label: 'Design system specimen', route: '/system', note: 'Living reference for tokens, orbs, motion, and charts' },
    ],
  },
];

export type FlowStep = {
  step: string;
  screen: string;
  kind: 'start' | 'action' | 'decision' | 'outcome';
  title: string;
  detail: string;
  branchYes?: string;
  branchNo?: string;
};

export type UserFlowDef = {
  id: 'flow-1' | 'flow-2' | 'flow-3';
  number: number;
  title: string;
  subtitle: string;
  actor: string;
  entryPoint: string;
  screens: string[];
  outcome: string;
  steps: FlowStep[];
};

export const USER_FLOWS: UserFlowDef[] = [
  {
    id: 'flow-1',
    number: 1,
    title: 'Job Creation, Interview Plan & Publishing',
    subtitle: 'Creating a role draft, configuring structured interview steps and match criteria, handling approval, and publishing to the careers board.',
    actor: 'Recruiter / Hiring Manager (with Admin approver branch)',
    entryPoint: 'Dashboard (/dashboard) or Postings (/postings) → "+ Add new job"',
    screens: ['/dashboard', '/postings', '/postings/new', '/postings/[id]', '/careers/[org]/[posting]'],
    outcome: 'Posting is live on the branded careers site (/careers/[org]/[posting]) with structured criteria and an interview plan.',
    steps: [
      {
        step: '01',
        screen: 'Dashboard / Postings',
        kind: 'start',
        title: 'Initiate new role',
        detail: 'Recruiter selects "+ Add new job" from /postings or the setup checklist on /dashboard.',
      },
      {
        step: '02',
        screen: '/postings/new',
        kind: 'action',
        title: 'Complete job posting form',
        detail: 'Enter Title, Department/Client company, Location, Workplace type, Commitment, Salary band, and Description, then click "Create draft".',
      },
      {
        step: '03',
        screen: '/postings/new',
        kind: 'decision',
        title: 'Required fields valid?',
        detail: 'Inline FieldValidation checks title and form constraints.',
        branchYes: 'Creates DRAFT posting and routes to /postings/[id].',
        branchNo: 'Inline error note prompts correction before submission.',
      },
      {
        step: '04',
        screen: '/postings/[id]',
        kind: 'action',
        title: 'Configure owner, match criteria & interview plan',
        detail: 'Assign Recruiter owner, upload optional client logo, define must-have/nice-to-have Match Criteria, and build ordered Interview Plan steps with durations and focus areas.',
      },
      {
        step: '05',
        screen: '/postings/[id] · /postings',
        kind: 'decision',
        title: 'Org requires posting approval?',
        detail: 'Checks Organization.requirePostingApproval and whether actor is Admin.',
        branchYes: 'Submits to PENDING_APPROVAL → Admin approves in Dashboard Approval Queue.',
        branchNo: 'Recruiter publishes directly via PostingStateMenu (PUBLISHED or INTERNAL).',
      },
      {
        step: '06',
        screen: '/careers/[org]/[posting]',
        kind: 'outcome',
        title: 'Live on careers page',
        detail: 'Role appears on public careers board and accepts applications with resume upload and UTM attribution.',
      },
    ],
  },
  {
    id: 'flow-2',
    number: 2,
    title: 'Candidate Triage, Pipeline Progression & Evaluation',
    subtitle: 'Reviewing incoming applications, inspecting the full candidate profile in a non-destructive drawer, resolving duplicates, and advancing or archiving.',
    actor: 'Recruiter / Sourcer',
    entryPoint: 'Review Queue (/review) or Pipeline (/pipeline)',
    screens: ['/review', '/pipeline', '@modal/(.)candidates/[id]', '/candidates/[id]'],
    outcome: 'Candidate is advanced to the next stage (triggering optional auto-schedule) or archived with a structured reason and audit event.',
    steps: [
      {
        step: '01',
        screen: '/review · /pipeline',
        kind: 'start',
        title: 'Open triage queue or pipeline board',
        detail: 'Filter by role, stage tab, or client company; inspect advisory AI recommendation, match score, or stage-aging SLA indicators.',
      },
      {
        step: '02',
        screen: '@modal/(.)candidates/[id]',
        kind: 'action',
        title: 'Open Candidate Profile Drawer',
        detail: 'Clicking a candidate row intercepts navigation and slides open the profile drawer over the list so scroll and filters stay intact.',
      },
      {
        step: '03',
        screen: '/candidates/[id]',
        kind: 'action',
        title: 'Evaluate profile & history',
        detail: 'Inspect parsed resume (Experience, Education, Skills), AI Criteria evidence, multi-role ApplicationList, Notes, and Activity feed.',
      },
      {
        step: '04',
        screen: '/candidates/[id]',
        kind: 'decision',
        title: 'Duplicate contact detected?',
        detail: 'Checks DuplicatesBanner for matching email, phone, or links.',
        branchYes: 'Review and merge duplicate records before continuing.',
        branchNo: 'Proceed directly to stage decision.',
      },
      {
        step: '05',
        screen: '/candidates/[id]',
        kind: 'decision',
        title: 'Advance or archive candidate?',
        detail: 'Recruiter decides next pipeline state using CandidateStatusControls.',
        branchYes: 'Advance stage (Applicant → Screen → On-site → Offer); add tags, notes, or tasks.',
        branchNo: 'Select ArchiveReason (e.g., Underqualified, Withdrew); optionally schedule delayed rejection email.',
      },
      {
        step: '06',
        screen: '/pipeline · /candidates/[id]',
        kind: 'outcome',
        title: 'StageTransition & Event logged',
        detail: 'Pipeline stage counts update immediately; if auto-schedule is enabled for Screen/On-site, a self-schedule link is emailed.',
      },
    ],
  },
  {
    id: 'flow-3',
    number: 3,
    title: 'Interview Scheduling, Interview Kit & Structured Feedback',
    subtitle: 'Booking interviews directly or via candidate self-scheduling, equipping panelists with an Interview Kit, and enforcing independent scorecards.',
    actor: 'Coordinator / Recruiter + Candidate + Panelist',
    entryPoint: 'Candidate Profile Drawer → Interviews section',
    screens: ['/candidates/[id]', '/schedule/[token]', '/interviews', '/interviews/[id]'],
    outcome: 'Structured 1–4 scorecard is recorded on the candidate profile, unlocking team debrief visibility and offer readiness.',
    steps: [
      {
        step: '01',
        screen: '/candidates/[id]',
        kind: 'start',
        title: 'Initiate interview scheduling',
        detail: 'Open the Interviews section on an active candidate profile.',
      },
      {
        step: '02',
        screen: '/candidates/[id]',
        kind: 'decision',
        title: 'Direct schedule or self-schedule link?',
        detail: 'Coordinator picks between booking a fixed slot or letting the candidate choose.',
        branchYes: 'Direct Schedule: click "Schedule", optionally prefill from Interview Plan step, pick time & panelists.',
        branchNo: 'Self-Schedule: mint built-in /schedule/[token] link (or copy Calendly/Cal.com URL) and send to candidate.',
      },
      {
        step: '03',
        screen: '/schedule/[token]',
        kind: 'action',
        title: 'Candidate selects open slot (self-schedule path)',
        detail: 'Candidate views available slots in their local timezone and confirms; system creates Interview and sends .ics calendar invite.',
      },
      {
        step: '04',
        screen: '/interviews · /interviews/[id]',
        kind: 'action',
        title: 'Panelist opens Interview Kit',
        detail: 'From Dashboard or /interviews, panelist opens /interviews/[id] to review candidate summary, resume link, assigned focus areas, and recent notes.',
      },
      {
        step: '05',
        screen: '/interviews/[id]',
        kind: 'decision',
        title: 'Independent scorecards enabled?',
        detail: 'Checks Organization.hideFeedbackUntilSubmitted to prevent anchoring bias.',
        branchYes: 'Teammates’ scorecards stay hidden until the panelist submits their own rating and summary.',
        branchNo: 'Submitted scorecards are visible alongside the feedback form.',
      },
      {
        step: '06',
        screen: '/interviews/[id] · /candidates/[id]',
        kind: 'outcome',
        title: 'Scorecard submitted to profile',
        detail: 'Overall 1–4 rating ("Strong no" to "Strong yes"), summary, and custom scorecard answers feed the candidate InterviewFeed for debrief or Offer.',
      },
    ],
  },
];

export type CardSortParticipant = {
  id: string;
  archetype: string;
  context: string;
  categoriesCreated: number;
  categoryNames: string[];
  groupings: { category: string; cards: string[] }[];
  observation: string;
};

export const CARD_SORT_DISCLAIMER = {
  badge: 'Illustrative / Sample Data',
  title: 'Simulated Card Sorting Dataset — Not Live User Research',
  description:
    'Actual external participant sessions were not conducted in this repository. The 5 participant records and agreement metrics below are clearly labeled illustrative/sample modeling data derived from Source ATS’s domain entities to document and verify the resulting navigation hierarchy.',
};

export const CARD_SORT_PARTICIPANTS: CardSortParticipant[] = [
  {
    id: 'P1',
    archetype: 'Recruiting Lead (Illustrative)',
    context: 'In-house SaaS team · ~150 employees',
    categoriesCreated: 6,
    categoryNames: ['Home & Triage', 'Active Pipeline', 'CRM & Sourcing', 'Jobs & Reqs', 'Analytics', 'Admin & Setup'],
    groupings: [
      { category: 'Home & Triage', cards: ['Dashboard', 'Global Search', 'Review Queue', 'Tasks & Snoozed'] },
      { category: 'Active Pipeline', cards: ['Pipeline Board', 'Candidate Drawer', 'Stage Transitions', 'Offers & Approvals'] },
      { category: 'CRM & Sourcing', cards: ['Contacts Directory', 'Talent Pools', 'Referrals', 'Newsletters'] },
      { category: 'Jobs & Reqs', cards: ['Postings List', 'Create Posting', 'Interview Plans', 'Requisitions'] },
      { category: 'Analytics', cards: ['Funnel Reports', 'Report Builder', 'Schedule Digest'] },
      { category: 'Admin & Setup', cards: ['Pipeline Stages', 'Email Templates', 'ATS Import', 'Audit Log', 'Team & Roles'] },
    ],
    observation: 'Grouped Review Queue near Dashboard/Pipeline because daily triage happens first thing in the morning.',
  },
  {
    id: 'P2',
    archetype: 'Talent Coordinator (Illustrative)',
    context: 'High-volume scheduling & candidate comms',
    categoriesCreated: 6,
    categoryNames: ['Daily Work', 'Candidates', 'Scheduling & Interviews', 'Roles', 'Outreach', 'Settings'],
    groupings: [
      { category: 'Daily Work', cards: ['Dashboard', 'Tasks & Snoozed', 'Global Search'] },
      { category: 'Candidates', cards: ['Review Queue', 'Pipeline Board', 'Candidate Drawer', 'Contacts Directory', 'Referrals'] },
      { category: 'Scheduling & Interviews', cards: ['Interviews Hub', 'Interview Kits', 'Self-Schedule Links', 'Scorecards'] },
      { category: 'Roles', cards: ['Postings List', 'Create Posting', 'Interview Plans', 'Requisitions'] },
      { category: 'Outreach', cards: ['Newsletters', 'Email Templates', 'Talent Pools'] },
      { category: 'Settings', cards: ['Notetaker & Calendar', 'Pipeline Stages', 'Team & Roles', 'Audit Log'] },
    ],
    observation: 'Elevated Interviews to a top-level destination rather than burying all interview logistics inside individual profiles.',
  },
  {
    id: 'P3',
    archetype: 'Hiring Manager (Illustrative)',
    context: 'Engineering Manager · approves roles & interviews',
    categoriesCreated: 5,
    categoryNames: ['Overview & Approvals', 'Applicants', 'My Interviews', 'Open Roles', 'Reports'],
    groupings: [
      { category: 'Overview & Approvals', cards: ['Dashboard', 'Tasks & Snoozed', 'Global Search'] },
      { category: 'Applicants', cards: ['Review Queue', 'Pipeline Board', 'Candidate Drawer', 'Referrals'] },
      { category: 'My Interviews', cards: ['Interviews Hub', 'Interview Kits', 'Scorecards'] },
      { category: 'Open Roles', cards: ['Postings List', 'Create Posting', 'Interview Plans', 'Requisitions', 'Match Criteria'] },
      { category: 'Reports', cards: ['Funnel Reports', 'Report Builder', 'Team & Roles', 'Audit Log'] },
    ],
    observation: 'Expected Match Criteria and Interview Plans to live directly inside each Posting rather than in global Settings.',
  },
  {
    id: 'P4',
    archetype: 'Technical Interviewer (Illustrative)',
    context: 'Senior Engineer · light ATS user',
    categoriesCreated: 5,
    categoryNames: ['Today', 'Interviews & Feedback', 'Referrals', 'Search & People', 'Preferences'],
    groupings: [
      { category: 'Today', cards: ['Dashboard', 'Tasks & Snoozed'] },
      { category: 'Interviews & Feedback', cards: ['Interviews Hub', 'Interview Kits', 'Scorecards', 'Notetaker Recordings'] },
      { category: 'Referrals', cards: ['Referrals', 'Postings List'] },
      { category: 'Search & People', cards: ['Global Search', 'Pipeline Board', 'Contacts Directory', 'Candidate Drawer'] },
      { category: 'Preferences', cards: ['Notetaker & Calendar', 'Personal Booking URL', 'Email Templates'] },
    ],
    observation: 'Needed a direct path from Dashboard/Interviews straight to Interview Kit without navigating Pipeline filters.',
  },
  {
    id: 'P5',
    archetype: 'Agency Recruiter (Illustrative)',
    context: 'Staffing agency · manages client companies',
    categoriesCreated: 6,
    categoryNames: ['Command Center', 'Pipeline', 'Talent Network', 'Client Roles', 'Growth & Reports', 'Workspace Settings'],
    groupings: [
      { category: 'Command Center', cards: ['Dashboard', 'Global Search', 'Review Queue', 'Tasks & Snoozed'] },
      { category: 'Pipeline', cards: ['Pipeline Board', 'Candidate Drawer', 'Interviews Hub', 'Offers & Approvals'] },
      { category: 'Talent Network', cards: ['Contacts Directory', 'Talent Pools', 'Referrals', 'Newsletters'] },
      { category: 'Client Roles', cards: ['Postings List', 'Create Posting', 'Client Share Links', 'Requisitions'] },
      { category: 'Growth & Reports', cards: ['Funnel Reports', 'Report Builder'] },
      { category: 'Workspace Settings', cards: ['Client Companies', 'Brand Kit', 'ATS Import', 'API Keys & Webhooks', 'Audit Log'] },
    ],
    observation: 'Confirmed that Client Share Links belong on Posting/Candidate headers and Client Companies belong in Settings → Business.',
  },
];

export type CardAgreementRow = {
  card: string;
  resultingNav: string;
  agreement: string;
  rationale: string;
};

export const CARD_SORT_MATRIX: CardAgreementRow[] = [
  { card: 'Upcoming interviews & approvals', resultingNav: 'Dashboard (/dashboard)', agreement: '5 / 5 (100%)', rationale: 'Universal starting anchor for daily priorities and pending approvals.' },
  { card: 'Corpus & keyword lookup', resultingNav: 'Search (/search · ⌘K)', agreement: '5 / 5 (100%)', rationale: 'Cross-cutting lookup across candidates, resumes, notes, transcripts, and roles.' },
  { card: 'New applicant AI-ranked triage', resultingNav: 'Review (/review)', agreement: '4 / 5 (80%)', rationale: 'Separating early LEAD/APPLICANT triage prevents flooding the main stage board.' },
  { card: 'Stage board & bulk moves', resultingNav: 'Pipeline (/pipeline)', agreement: '5 / 5 (100%)', rationale: 'Core recruiting workspace for moving active opportunities through stages.' },
  { card: 'Candidate details, notes, offers', resultingNav: 'Candidate Drawer (/candidates/[id])', agreement: '5 / 5 (100%)', rationale: 'Contextual slide-over keeps Pipeline/Review scroll and filter state intact.' },
  { card: 'Talent pools & saved segments', resultingNav: 'Contacts (/contacts)', agreement: '4 / 5 (80%)', rationale: 'Separates long-term CRM people records from role-specific opportunities.' },
  { card: 'Employee referral submission', resultingNav: 'Referrals (/referrals)', agreement: '4 / 5 (80%)', rationale: 'Dedicated self-serve entry point for teammates and referrers.' },
  { card: 'Job editor, plans & requisitions', resultingNav: 'Postings (/postings)', agreement: '5 / 5 (100%)', rationale: 'Role configuration (owner, match criteria, interview plan) belongs on the posting.' },
  { card: 'Schedule, kits & scorecards', resultingNav: 'Interviews (/interviews)', agreement: '4 / 5 (80%)', rationale: 'Gives coordinators and panelists direct one-click access to Interview Kits.' },
  { card: 'To-dos & snoozed candidates', resultingNav: 'Tasks (/tasks)', agreement: '4 / 5 (80%)', rationale: 'Combines overdue follow-ups and resurfacing snoozed candidates in one queue.' },
  { card: 'Candidate bulk email blasts', resultingNav: 'Newsletters (/newsletters)', agreement: '4 / 5 (80%)', rationale: 'Distinct campaign workflow separate from 1:1 candidate messaging.' },
  { card: 'Funnels, velocity & builder', resultingNav: 'Reports (/reports)', agreement: '5 / 5 (100%)', rationale: 'Consolidated analytics hub with prebuilt charts and custom Report Builder.' },
  { card: 'Integrations, stages, team, GDPR', resultingNav: 'Settings (/settings)', agreement: '5 / 5 (100%)', rationale: 'Split into Personal (Integrations, Email) and Organization (Business, Hiring, Team, Data).' },
];

export type WireframeAnnotation = {
  num: number;
  title: string;
  rationale: string;
};

export type WireframeScreenDef = {
  id: string;
  flowId: 'flow-1' | 'flow-2' | 'flow-3';
  flowTitle: string;
  screenCode: string;
  title: string;
  route: string;
  purpose: string;
  annotations: WireframeAnnotation[];
};

export const WIREFRAME_SCREENS: WireframeScreenDef[] = [
  // Flow 1
  {
    id: 'wf-1a',
    flowId: 'flow-1',
    flowTitle: 'Flow 1 · Job Creation & Publishing',
    screenCode: 'Screen 1A',
    title: 'Postings Index',
    route: '/postings',
    purpose: 'Hub for active/archived roles, visibility filtering, draft cards, and headcount requisitions.',
    annotations: [
      { num: 1, title: 'Single primary CTA', rationale: '"+ Add new job" sits top-right as the only solid dark pill button, matching Source’s one-primary-action rule.' },
      { num: 2, title: 'Segmented + Chip filtering', rationale: 'Active/Archived segmented switch paired with External/Internal chips keeps state filtering scannable above the table.' },
      { num: 3, title: 'Borderless table + State menu', rationale: 'Rows separate with hairline dividers and expose quick Publish/Close actions without leaving the list.' },
      { num: 4, title: 'Drafts grid & Requisitions', rationale: 'Unpublished drafts surface below as clickable cards alongside headcount requisition tracking.' },
    ],
  },
  {
    id: 'wf-1b',
    flowId: 'flow-1',
    flowTitle: 'Flow 1 · Job Creation & Publishing',
    screenCode: 'Screen 1B',
    title: 'Create New Posting Form',
    route: '/postings/new',
    purpose: 'Focused single-column creation form that saves a private draft before configuration.',
    annotations: [
      { num: 1, title: 'Constrained 640px measure', rationale: 'Single-column card layout minimizes eye travel and prevents form fatigue during role intake.' },
      { num: 2, title: 'Grouped metadata grid', rationale: 'Department/Client, Location, Workplace, and Commitment pair in a 2×2 grid; Salary min/max/currency share a 3-up row.' },
      { num: 3, title: 'Safe "Create draft" default', rationale: 'Saving creates a private DRAFT first so recruiters can attach match criteria and interview plans before publishing.' },
    ],
  },
  {
    id: 'wf-1c',
    flowId: 'flow-1',
    flowTitle: 'Flow 1 · Job Creation & Publishing',
    screenCode: 'Screen 1C',
    title: 'Posting Detail & Interview Plan',
    route: '/postings/[id]',
    purpose: 'Configure role owner, client share link, match criteria, and ordered interview plan steps.',
    annotations: [
      { num: 1, title: 'Role identity & Share link', rationale: 'Summary card holds recruiter assignment, optional client logo, and read-only client share link generator.' },
      { num: 2, title: 'Match Criteria badges', rationale: 'Must-have vs. nice-to-have role criteria are managed here and later power advisory AI candidate scoring.' },
      { num: 3, title: 'Structured Interview Plan', rationale: 'Ordered steps (title, duration, focus areas) pre-fill future interviews and flow onto panelist Interview Kits.' },
    ],
  },
  // Flow 2
  {
    id: 'wf-2a',
    flowId: 'flow-2',
    flowTitle: 'Flow 2 · Candidate Triage & Evaluation',
    screenCode: 'Screen 2A',
    title: 'Review Queue',
    route: '/review',
    purpose: 'AI-ranked intake queue for early Lead and Applicant stage triage.',
    annotations: [
      { num: 1, title: 'Role filter chips + queue count', rationale: 'Recruiters slice the queue by open role with live counts while keeping "All roles" as the default.' },
      { num: 2, title: 'Advisory AI signals', rationale: 'Recommendation label, match %, strengths, and concerns appear inline with an explicit disclaimer that AI never auto-moves candidates.' },
      { num: 3, title: 'One-click triage controls', rationale: 'Advance to next stage or Reject directly from the row with optimistic row removal.' },
    ],
  },
  {
    id: 'wf-2b',
    flowId: 'flow-2',
    flowTitle: 'Flow 2 · Candidate Triage & Evaluation',
    screenCode: 'Screen 2B',
    title: 'Pipeline Stage List',
    route: '/pipeline',
    purpose: 'High-volume stage navigation, posting/client filtering, SLA aging cues, and bulk actions.',
    annotations: [
      { num: 1, title: 'Stage tabs with live counts', rationale: 'Horizontal stage rail shows active volume per stage (Lead → Hired) without horizontal kanban scrolling overhead.' },
      { num: 2, title: 'Contextual Posting/Client filters', rationale: 'Left or toolbar filter controls narrow the list by posting or agency client without reloading.' },
      { num: 3, title: 'Stage-aging & Bulk selection', rationale: 'Checkboxes unlock bulk stage move/archive/tag; days-in-stage highlights stalled candidates.' },
    ],
  },
  {
    id: 'wf-2c',
    flowId: 'flow-2',
    flowTitle: 'Flow 2 · Candidate Triage & Evaluation',
    screenCode: 'Screen 2C',
    title: 'Candidate Profile Drawer',
    route: '@modal/(.)candidates/[id]',
    purpose: 'Two-column slide-over workspace for full candidate evaluation without losing list context.',
    annotations: [
      { num: 1, title: 'Intercepted slide-over drawer', rationale: 'Opens over Pipeline/Review/Search so closing returns instantly to the exact scroll position and filters.' },
      { num: 2, title: 'Header status & action bar', rationale: 'Stage selector, Archive/Hire, Snooze, Tags, and Client Presentation share link stay pinned in the top card.' },
      { num: 3, title: 'Left column: active workflow', rationale: 'AI Evaluation, Completed Interview Feed, Upcoming Interviews, Emails, Transcripts, Feedback, and Notes.' },
      { num: 4, title: 'Right column: dossier & artifacts', rationale: 'Multi-role Applications switcher with stage progress bar, Recruiter owner, Contact card, Parsed Resume, Tasks, Offers, Activity.' },
    ],
  },
  // Flow 3
  {
    id: 'wf-3a',
    flowId: 'flow-3',
    flowTitle: 'Flow 3 · Interview Scheduling & Feedback',
    screenCode: 'Screen 3A',
    title: 'Interview Scheduling Panel',
    route: '/candidates/[id] (Interviews)',
    purpose: 'Inline scheduling inside the Candidate Profile supporting both direct booking and self-schedule links.',
    annotations: [
      { num: 1, title: 'Mode toggle in section header', rationale: 'Recruiter chooses "Self-schedule link" or "Schedule" directly within the Interviews card without leaving the profile.' },
      { num: 2, title: '"From plan" prefill pills', rationale: 'Selecting a Posting Interview Plan step auto-populates title, duration, and focus areas onto the new interview.' },
      { num: 3, title: 'Built-in vs. Personal booking link', rationale: 'Self-schedule segmented switch supports Source’s native /schedule/[token] slots or the user’s Calendly/Cal.com URL.' },
    ],
  },
  {
    id: 'wf-3b',
    flowId: 'flow-3',
    flowTitle: 'Flow 3 · Interview Scheduling & Feedback',
    screenCode: 'Screen 3B',
    title: 'Candidate Self-Scheduling Page',
    route: '/schedule/[token]',
    purpose: 'Distraction-free public page where candidates pick an open interview slot in their local timezone.',
    annotations: [
      { num: 1, title: 'Shallow public boundary', rationale: 'Displays only org name, role title, interview title, and duration—internal panelist names and notes never leak.' },
      { num: 2, title: 'Local-timezone slot grid', rationale: 'Available times automatically format in the candidate’s browser timezone with clear date grouping.' },
      { num: 3, title: 'Single-use atomic booking', rationale: 'Confirming a slot books the Interview, sends calendar invites, and locks the token against duplicate bookings.' },
    ],
  },
  {
    id: 'wf-3c',
    flowId: 'flow-3',
    flowTitle: 'Flow 3 · Interview Scheduling & Feedback',
    screenCode: 'Screen 3C',
    title: 'Interview Kit & Scorecard',
    route: '/interviews/[id]',
    purpose: 'Focused panelist workspace uniting candidate context, focus areas, resume, and structured scorecard.',
    annotations: [
      { num: 1, title: 'Return path to Candidate Profile', rationale: 'Top-left back button connects the focused interviewer view back to the full candidate dossier when permitted.' },
      { num: 2, title: 'Context + Focus Areas card', rationale: 'Combines interview time/location, candidate headline, Resume link, Focus Areas copied from the plan, and recent notes.' },
      { num: 3, title: 'Structured 1–4 Scorecard', rationale: 'Overall rating ("Strong no" to "Strong yes"), summary, and org-configured rating/text questions.' },
      { num: 4, title: 'Independent scorecards bias control', rationale: 'When enabled on the org, teammates’ feedback remains hidden until the viewer submits their own scorecard.' },
    ],
  },
];

export type DesignDecisionGroup = {
  id: string;
  title: string;
  badge: string;
  items: { heading: string; rationale: string; evidence: string }[];
};

export const DESIGN_DECISIONS: DesignDecisionGroup[] = [
  {
    id: 'validation',
    title: '1. Validation Process & Research Transparency',
    badge: 'Methodology',
    items: [
      {
        heading: 'Codebase-grounded IA audit',
        rationale:
          'Every node in the sitemap, every step in the three user-flow diagrams, and all nine low-fidelity wireframe screens were derived directly from the implemented App Router routes, form controls, and component boundaries in src/app and src/components.',
        evidence: 'Verified against src/components/sidebar.tsx, src/app/(app)/*, src/app/careers/*, src/app/schedule/*, and src/app/offer/*.',
      },
      {
        heading: 'Honest labeling of illustrative card sorting',
        rationale:
          'Because no live external participant sessions were conducted for this repository revision, the 5-participant card sorting dataset is explicitly labeled as Illustrative / Sample Data rather than presented as completed empirical field research.',
        evidence: 'Recommended next step: run 5 moderated 20-minute open/hybrid card-sorting sessions with target recruiters, coordinators, and hiring managers to validate Review vs. Pipeline mental models.',
      },
    ],
  },
  {
    id: 'ia',
    title: '2. Information Architecture & Navigation Decisions',
    badge: 'IA & Sitemap',
    items: [
      {
        heading: 'Flat 12+1 sidebar with contextual drawers',
        rationale:
          'Recruiting teams switch rapidly between high-frequency views (Dashboard, Review, Pipeline, Contacts, Postings, Interviews). A flat primary sidebar avoids nested accordions while moving deep candidate evaluation into an intercepted drawer (@modal/(.)candidates/[id]).',
        evidence: 'src/components/sidebar.tsx + src/app/(app)/@modal/(.)candidates/[id]/page.tsx.',
      },
      {
        heading: 'Personal vs. Organization split in Settings',
        rationale:
          'Individual preferences (Notetaker integrations, personal booking link, Email templates) are separated from admin-level Organization configuration (Business info, Brand kit, Hiring stages/scorecards, Team, Data & privacy/Imports/Audit).',
        evidence: 'src/app/(app)/settings/page.tsx.',
      },
      {
        heading: 'Segregated public candidate & client boundaries',
        rationale:
          'External pages (/careers/[org], /portal/[token], /schedule/[token], /offer/[token], /share/[token]) live outside the authenticated sidebar shell and strictly omit internal notes, scorecards, and team identities.',
        evidence: 'src/middleware.ts & src/app/share/[token]/page.tsx.',
      },
    ],
  },
  {
    id: 'flows',
    title: '3. Workflow & Interaction Decisions',
    badge: 'User Flows',
    items: [
      {
        heading: 'Dedicated Review queue separate from Pipeline',
        rationale:
          'Separating early-stage LEAD/APPLICANT triage (/review) from the full Pipeline (/pipeline) lets recruiters process high-volume inbound applications with AI-ranked recommendations without cluttering active interview stages.',
        evidence: 'src/app/(app)/review/screen.tsx & src/app/(app)/pipeline/screen.tsx.',
      },
      {
        heading: 'Human-in-the-loop AI guardrails',
        rationale:
          'AI Evaluations and Review scores are explicitly framed as advisory summaries and criteria evidence; advancing or rejecting a candidate always requires an explicit human action.',
        evidence: 'src/app/(app)/review/screen.tsx & src/components/ai-evaluation-section.tsx.',
      },
      {
        heading: 'Independent scorecards & focus-area continuity',
        rationale:
          'Interview Plan steps on a Posting carry focus areas into scheduled Interviews and panelist Interview Kits (/interviews/[id]), while optional hideFeedbackUntilSubmitted prevents groupthink before feedback submission.',
        evidence: 'src/components/plan-editor.tsx, src/components/interview-section.tsx, and src/app/(app)/interviews/[id]/page.tsx.',
      },
    ],
  },
  {
    id: 'visual',
    title: '4. Design System & Grayscale Wireframe Discipline',
    badge: 'System Alignment',
    items: [
      {
        heading: 'Value-based surface hierarchy (docs/09)',
        rationale:
          'The live UI uses warm canvas (#F5F4F2), borderless white surfaces (#FFFFFF), and recessed fields (#EDECE9) with a single dark ink primary action per screen. Low-fidelity wireframes preserve these structural proportions strictly in grayscale.',
        evidence: 'src/app/globals.css, docs/09-design-system.md, and Section 6 Wireframes.',
      },
      {
        heading: 'Mobile parity via floating pill + overflow menu',
        rationale:
          'Mobile viewports keep the 4 highest-frequency routes (Dashboard, Pipeline, Postings, Interviews) in a floating bottom pill while placing secondary tools—including UX Documentation—inside the accessible More menu.',
        evidence: 'src/components/sidebar.tsx.',
      },
    ],
  },
];
