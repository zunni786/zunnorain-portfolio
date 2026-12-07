export interface StudioCapabilityMetric {
  badge: string;
  title: string;
  subtitle: string;
}

export interface StudioScreenshot {
  id: string;
  tabLabel: string;
  title: string;
  subtitle: string;
  webpSrc: string;
  jpgSrc: string;
  alt: string;
}

export interface LeadershipAgentRow {
  role: string;
  mandate: string;
  guidelines: string;
  deliverable: string;
}

export interface SpecialistAgentSpec {
  id: string;
  badge: string;
  name: string;
  guidelineSummary: string;
  bullets: string[];
  accent: 'slate' | 'blue' | 'amber' | 'emerald' | 'indigo';
}

export const STUDIO_METRICS: StudioCapabilityMetric[] = [
  {
    badge: '23-Step SEO',
    title: 'Article Publishing',
    subtitle: 'Semantically optimized editorial workflows',
  },
  {
    badge: 'Research + Drafts',
    title: 'Guest Post & Briefs',
    subtitle: 'Entity clustering & 3-pass editorial review',
  },
  {
    badge: '30+ Episodes',
    title: 'Video Episodes',
    subtitle: 'Automated vertical Reels & TikTok mastering',
  },
  {
    badge: 'Unique Media',
    title: 'Visual Assets',
    subtitle: 'Curated, deduplicated cover & scene libraries',
  },
];

export const STUDIO_SCREENSHOTS: StudioScreenshot[] = [
  {
    id: 'overview',
    tabLabel: '3D Operations Floor',
    title: 'Interactive 3D Operations Floor',
    subtitle:
      'Live visual workspace uniting Executive Command, SEO & Growth specialists, and Media Studio pods with real-time status pills and directive routing.',
    webpSrc: '/ai-studio/studio-overview.webp',
    jpgSrc: '/ai-studio/studio-overview.jpg',
    alt: 'Interactive 3D operations floor displaying nine specialist workstations across three coordinated departments',
  },
  {
    id: 'tracker',
    tabLabel: 'Operations Tracker',
    title: 'Operations Tracker & Health Console',
    subtitle:
      'Unified monitoring panel tracking completed deliverables, dual-account outreach pacing, media buffers, and zero-bottleneck system health.',
    webpSrc: '/ai-studio/operations-tracker.webp',
    jpgSrc: '/ai-studio/operations-tracker.jpg',
    alt: 'Operations Tracker console showing zero pending failures, outreach quotas, and clean system health status',
  },
  {
    id: 'agent2',
    tabLabel: 'Publishing Suite',
    title: 'Publishing & On-Page Optimization Suite',
    subtitle:
      'Dedicated publishing desk enforcing title, meta, URL slug, structured Schema markup rules, and live editorial readiness.',
    webpSrc: '/ai-studio/publishing-lead.webp',
    jpgSrc: '/ai-studio/publishing-lead.jpg',
    alt: 'Publishing Lead workspace displaying on-page SEO telemetry and live desk inspector',
  },
  {
    id: 'ceo',
    tabLabel: 'Managing Director',
    title: 'Managing Director Suite & Live Desk Inspector',
    subtitle:
      'Executive oversight view with live desk inspector drawer, cross-department visibility, and structured directive delegation.',
    webpSrc: '/ai-studio/managing-director.webp',
    jpgSrc: '/ai-studio/managing-director.jpg',
    alt: 'Managing Director executive suite with open desk inspector drawer and cross-department view',
  },
  {
    id: 'media',
    tabLabel: 'Media Studio Wing',
    title: 'Media Studio Department',
    subtitle:
      'Dedicated short-form production pods handling trend scripting, vertical visual direction, voiceover mastering, and scheduled release.',
    webpSrc: '/ai-studio/media-studio.webp',
    jpgSrc: '/ai-studio/media-studio.jpg',
    alt: 'Media Studio Wing showing vertical video production and editing pods',
  },
];

export const LEADERSHIP_TABLE: LeadershipAgentRow[] = [
  {
    role: 'Managing Director (CEO Agent)',
    mandate: 'Strategic Direction & Command Routing',
    guidelines:
      'Accepts natural-language instructions, prioritizes deliverables, prevents conflicting task assignments, and summarizes cross-department KPIs without micromanaging execution.',
    deliverable: 'Structured Multi-Agent Task Plans',
  },
  {
    role: 'Operations Manager (Chief of Staff)',
    mandate: 'Workflow Orchestration & Quality Gates',
    guidelines:
      'Sequences handoffs from content creation to publishing, enforces duplicate/cannibalization safety gates, governs outreach rate caps, and spaces daily video releases.',
    deliverable: 'Audited Pipeline Execution & Escalations',
  },
];

export const SEO_GROWTH_AGENTS: SpecialistAgentSpec[] = [
  {
    id: 'agent-1',
    badge: 'Agent 1',
    name: 'Content Strategist & Semantic SEO Researcher',
    guidelineSummary: 'Governed by 23-Section Master SEO / AEO / GEO Guidelines',
    bullets: [
      'Maps live site coverage and analyzes top organic SERP competitors to eliminate keyword cannibalization.',
      'Builds 10-group keyword clusters alongside named semantic entities and verified authoritative citations.',
      'Follows strict H1-to-H3 editorial prompts to write helpful, entity-dense drafts tailored for search and AI answers.',
      'Runs a 3-pass structural and accuracy quality review before clearing any article for publishing.',
    ],
    accent: 'blue',
  },
  {
    id: 'agent-2',
    badge: 'Agent 2',
    name: 'Publishing & On-Page Optimization Lead',
    guidelineSummary: 'Governed by Deterministic On-Page & Schema.org Prompt Rules',
    bullets: [
      'Enforces primary keyword placement rules inside the URL slug, SEO title (50–60 chars), and meta description (140–160 chars).',
      'Constructs official Schema.org structured data packing cluster keywords, entity topics, breadcrumbs, and speakable selectors.',
      'Pairs every post with unique, format-verified visual cover assets and validates formatting before final release.',
    ],
    accent: 'amber',
  },
  {
    id: 'agent-3',
    badge: 'Agent 3',
    name: 'Partner Relations & Outreach Specialist',
    guidelineSummary: 'Governed by Multi-Account Throttling & Anti-Spam Rules',
    bullets: [
      'Executes personalized outbound outreach across multiple sender identities for digital PR and editorial collaborations.',
      'Enforces strict hourly sending rate caps and rotates templates automatically to protect domain reputation.',
      'Monitors incoming prospect replies and automates timed 2–3 day follow-ups inside structured outreach queues.',
    ],
    accent: 'emerald',
  },
];

export const MEDIA_STUDIO_AGENTS: SpecialistAgentSpec[] = [
  {
    id: 'video-1',
    badge: 'Media Agent 1',
    name: 'Script Writer',
    guidelineSummary: 'Governed by Trend Discovery & Episodic Storytelling Prompts',
    bullets: [
      'Scans daily topic signals while filtering out recently covered stories to maintain fresh episodic variety.',
      'Drafts connected 3-to-5 part cliffhanger scripts (~60 seconds each) complete with localized voiceover narration and captions.',
      'Generates beat-by-beat 9:16 visual scene prompts synchronized to every narrative hook.',
    ],
    accent: 'blue',
  },
  {
    id: 'video-2',
    badge: 'Media Agent 2',
    name: 'Visual Director',
    guidelineSummary: 'Governed by Vertical 9:16 Framing & Asset Quality Checks',
    bullets: [
      'Curates 14–16 portrait storyboard visuals aligned directly with each script beat.',
      'Applies strict resolution, aspect-ratio, and visual integrity screening to prevent broken or mismatched frames.',
      'Prevents repetitive asset reuse across consecutive video series.',
    ],
    accent: 'indigo',
  },
  {
    id: 'video-3',
    badge: 'Media Agent 3',
    name: 'Post Producer',
    guidelineSummary: 'Governed by Pacing, Voiceover & Motion Guidelines',
    bullets: [
      'Produces natural neural voiceover narration matched cleanly to scene timings.',
      'Combines smooth zoom/pan camera motion, crossfade transitions, and burned-in synchronized subtitles.',
      'Assembles crisp 1080×1920 vertical episodes calibrated for short-form social retention.',
    ],
    accent: 'amber',
  },
  {
    id: 'video-4',
    badge: 'Media Agent 4',
    name: 'Distribution Lead',
    guidelineSummary: 'Governed by Sequential Release & Verification Safeguards',
    bullets: [
      'Publishes multi-part video series strictly in order (Part 1 through finale) across Reels and short-form video feeds.',
      'Respects daily quota limits and paced intervals between releases.',
      'Pauses safely and flags operator review whenever platform verification checks appear.',
    ],
    accent: 'emerald',
  },
];
