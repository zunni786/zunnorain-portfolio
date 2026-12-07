export interface StudioStat {
  value: string;
  label: string;
  detail: string;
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

export interface AgentSpec {
  id: string;
  code: string;
  name: string;
  category: 'core' | 'media';
  department: string;
  module: string;
  jd: string;
  bullets: string[];
  outputLabel: string;
  accent: 'slate' | 'blue' | 'emerald' | 'amber' | 'violet';
}

export interface ArchitectureLayer {
  title: string;
  role: string;
  stack: string;
  details: string[];
}

export const AI_STUDIO_URL = 'https://toolty-ai-studio.vercel.app';
export const AI_STUDIO_TARGET_SITE = 'https://toolty.online';
export const AI_STUDIO_PDF_URL = '/ai-studio-case-study.pdf';

export const STUDIO_STATS: StudioStat[] = [
  { value: '67', label: 'Articles Live', detail: 'Published on toolty.online' },
  { value: '86', label: '18-Part Dossiers', detail: '23-Section SEO/AEO/GEO spec' },
  { value: '147', label: 'Tasks Processed', detail: 'Autonomous multi-agent queue' },
  { value: '30', label: 'Video Episodes', detail: '3 FB Reels & 4 TikTok live' },
  { value: '76', label: 'Unique Assets', detail: 'Collision-free cover registry' },
];

export const STUDIO_SCREENSHOTS: StudioScreenshot[] = [
  {
    id: 'overview',
    tabLabel: '3D Operations Campus',
    title: 'Interactive 3D Executive Operations Campus (9 Agents)',
    subtitle:
      'Real-time WebGL Three.js digital twin uniting Executive Command, SEO & Growth, and the Media Studio South Wing with live telemetry pills, compact entrance gate rules, and voice command dock.',
    webpSrc: '/ai-studio/studio-overview.webp',
    jpgSrc: '/ai-studio/studio-overview.jpg',
    alt: 'Interactive 3D Three.js Operations Campus displaying all 9 AI agents across Executive Command, SEO and Growth, and Media Studio pods',
  },
  {
    id: 'tracker',
    tabLabel: 'Operations Tracker',
    title: 'Operations Tracker, Gmail Quotas & Intervention Console',
    subtitle:
      'Live KPI cards tracking published articles, dual-Gmail 85/15 send caps (7/hr), Media Studio buffer counts, human-in-the-loop CAPTCHA/token recovery controls, and MongoDB queue inspection.',
    webpSrc: '/ai-studio/operations-tracker.webp',
    jpgSrc: '/ai-studio/operations-tracker.jpg',
    alt: 'Operations Tracker modal showing live completed KPIs, dual-Gmail quota allocations, and MongoDB media queue rows',
  },
  {
    id: 'agent2',
    tabLabel: 'Publishing Lead (Agent 2)',
    title: 'Publishing Lead (Agent 2) — Technical SEO & Schema.org Suite',
    subtitle:
      'Dedicated specialist suite displaying real-time production status (67 articles live on toolty.online), smoked-walnut credenza, and dual technical SEO analytics displays.',
    webpSrc: '/ai-studio/publishing-lead.webp',
    jpgSrc: '/ai-studio/publishing-lead.jpg',
    alt: 'Agent 2 Publishing Lead 3D workspace showing 67 articles live on toolty.online inside the live Inspector drawer',
  },
  {
    id: 'ceo',
    tabLabel: 'Managing Director',
    title: 'Managing Director Executive Suite & Live Desk Inspector',
    subtitle:
      'Nero Marquina executive dais with live Desk Inspector drawer, cross-wing visibility across all 9 active specialists, and natural-language / Urdu directive delegation.',
    webpSrc: '/ai-studio/managing-director.webp',
    jpgSrc: '/ai-studio/managing-director.jpg',
    alt: 'Managing Director Suite with open Desk Inspector drawer and executive dais overlooking the operations floor',
  },
  {
    id: 'media',
    tabLabel: 'Media Studio Wing',
    title: 'Media Studio Department — Automated Short-Form Video Production',
    subtitle:
      'South Wing editing bays equipped with dual NLE color-grading screens, reference studio monitors, and dedicated pods for Script Writer, Visual Director, Post Producer, and Distribution Lead.',
    webpSrc: '/ai-studio/media-studio.webp',
    jpgSrc: '/ai-studio/media-studio.jpg',
    alt: 'Media Studio South Wing showing Script Writer, Visual Director, and Post Producer 3D editing bays',
  },
];

export const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    title: '3D Frontend & Executive UI',
    role: 'factory_ui/ (Three.js WebGL + Matte Chrome)',
    stack: 'Three.js • PMREM Lighting • /api/state • Voice AI',
    details: [
      'Custom twilight WebGL campus with procedural reflections, Nero Marquina executive dais, dual NLE grading displays, and compact entrance gate.',
      'Animated Managing Director avatar physically walks to specialist desks upon delegation, synced live with desk status pills and Intervention Center alerts.',
      'Executive header navigation with single-row department camera bar, Manual Automation toggle, Operations Tracker modal, and Voice STT/TTS dock.',
    ],
  },
  {
    title: 'Hybrid Cloud & Render Architecture',
    role: 'factory_server.py • GitHub Actions • worker_daemon.py',
    stack: 'Vercel Serverless • Apps Script • MongoDB Atlas • FFmpeg',
    details: [
      'Control Plane (Vercel Python Serverless): Serves the 3D UI, parses English/Urdu commands, exposes /api/state telemetry, and syncs editorial rules.',
      'Autonomous Content Cloud (GitHub Actions): Hourly content-worker.yml runs (12/12 healthy today, 0 failures) triggered by Google Apps Script with [skip ci] filtering.',
      'Local Render Plane + MongoDB Atlas: Executes Playwright automation, Edge-TTS, and FFmpeg 1080×1920 mastering backed by 7 shared MongoDB Atlas collections.',
    ],
  },
];

export const AGENT_ROSTER: AgentSpec[] = [
  {
    id: 'agent-1',
    code: 'Agent 1',
    name: 'Content Strategist & Semantic SEO Researcher',
    category: 'core',
    department: 'SEO & Growth',
    module: 'agent1_content.py • editorial_guidelines.py',
    jd: '23-Section Master SEO/AEO/GEO Guidelines & 4-Stage Semantic Drafting',
    bullets: [
      'Audits live toolty.online inventory (151 URLs), scrapes 5+ organic SERP competitors, and prevents keyword cannibalization.',
      'Builds 10-group keyword clusters, maps named semantic entities, and verifies Tier 1–3 citations.',
      'Executes H1→H2→H3 blueprints, 3-pass mechanical + factual QA, and outputs 18-deliverable dossiers (v2026.12.06-master-v3).',
    ],
    outputLabel: '18-deliverable dossier + Content_Ready Markdown',
    accent: 'blue',
  },
  {
    id: 'agent-2',
    code: 'Agent 2',
    name: 'Publishing Lead & Schema Architect',
    category: 'core',
    department: 'SEO & Growth',
    module: 'agent2_publisher.py',
    jd: 'On-Page Guardrails, Official Schema.org JSON-LD & CMS Release',
    bullets: [
      'Deterministically enforces main keyword placement in URL slug (ensure_keyword_in_slug), Title (50–60 chars), and Meta Description (140–160 chars).',
      'Generates official Schema.org @graph JSON-LD combining WebPage, BlogPosting/TechArticle, BreadcrumbList, ImageObject, and up to 40 cluster keywords.',
      'Reserves collision-free 1200×630 Unsplash covers in MongoDB image_usage and publishes directly to toolty.online.',
    ],
    outputLabel: '67 live toolty.online articles + @graph JSON-LD',
    accent: 'amber',
  },
  {
    id: 'agent-3',
    code: 'Agent 3',
    name: 'Partner Relations & Outreach Specialist',
    category: 'core',
    department: 'SEO & Growth',
    module: 'agent3_outreach.py',
    jd: 'Digital PR & Dual-Identity Throttled Email Outreach',
    bullets: [
      'Routes weighted outbound campaigns (85% primary persona / 15% secondary persona) over SSL Gmail SMTP & IMAP.',
      'Enforces strict 7 emails/hour/account rate limits and rotates across 4 anti-spam outreach templates every 3 sends.',
      'Scans IMAP inboxes for real prospect replies and triggers automated 2–3 day follow-ups tracked in outreach_logs.',
    ],
    outputLabel: 'Tracked threads & follow-ups in outreach_logs',
    accent: 'emerald',
  },
  {
    id: 'agent-4',
    code: 'Agent 4 (Executive)',
    name: 'Managing Director / CEO Agent',
    category: 'core',
    department: 'Executive Command (Tier 1)',
    module: 'ceo_agent.py',
    jd: 'Strategic Direction, Natural-Language & Urdu Command Parsing',
    bullets: [
      'Acts as the sole operator command boundary, interpreting English, Urdu, and Roman Urdu text/voice directives.',
      'Uses structured Gemini JSON parsing (gemini_helper.py) with deterministic rule fallbacks to create prioritized missions.',
      'Dispatches structured plans into tasks_queue, triggers 3D desk walk choreography, and aggregates cross-wing KPI reports.',
    ],
    outputLabel: 'Structured multi-agent plans & executive briefings',
    accent: 'slate',
  },
  {
    id: 'agent-5',
    code: 'Agent 5 (Orchestrator)',
    name: 'Chief of Staff / General Company Manager',
    category: 'core',
    department: 'Executive Command (Tier 2)',
    module: 'company_manager.py • content_guard.py',
    jd: 'Pipeline Orchestration, SHA-256 Deduplication & Quota Gating',
    bullets: [
      'Executes synchronized department cycles dispatching queued tasks to Agent 1 and chaining Content_Ready drafts straight to Agent 2.',
      'Enforces SHA-256 content hashing and shingle similarity guards (content_guard.py) plus live inventory checks before release.',
      'Monitors Agent 3 outreach caps and paces Media Studio publishing (VIDEO_DAILY_TARGET=15, 3600s episode interval).',
    ],
    outputLabel: 'Audited cycle summaries & escalation alerts',
    accent: 'violet',
  },
  {
    id: 'worker-1',
    code: 'Video Worker 1',
    name: 'Script Writer',
    category: 'media',
    department: 'Media Studio',
    module: 'video_studio/v_agent1_story.py',
    jd: 'Viral Trend Research & Serialized Urdu/Hindi Scripting',
    bullets: [
      'Mines trending historical and scientific anomalies via Wikipedia and Google News RSS feeds while deduplicating past series.',
      'Writes 3–5 connected 60s cliffhanger episodes in broadcast Urdu narration alongside Roman Urdu social captions.',
      'Generates 14-beat 9:16 vertical storyboard scene prompts tailored for dynamic short-form retention.',
    ],
    outputLabel: 'Multi-part episode scripts & 14-beat prompts',
    accent: 'blue',
  },
  {
    id: 'worker-2',
    code: 'Video Worker 2',
    name: 'Visual Director',
    category: 'media',
    department: 'Media Studio',
    module: 'video_studio/v_agent2_visuals.py',
    jd: '1080×1920 Vertical Storyboard Synthesis & QA',
    bullets: [
      'Sources 14–16 vertical 9:16 documentary and atmospheric frames per episode using quota-cached Unsplash queries and open archives.',
      'Incorporates Wikipedia/NASA/Openverse imagery with Pollinations and procedural fallbacks for resilient pipeline completion.',
      'Validates resolution, aspect integrity, and decode health via automated PIL checks before audio-video assembly.',
    ],
    outputLabel: '14–16 validated 1080×1920 storyboard frames/ep',
    accent: 'violet',
  },
  {
    id: 'worker-3',
    code: 'Video Worker 3',
    name: 'Post Producer',
    category: 'media',
    department: 'Media Studio',
    module: 'video_studio/v_agent3_editor.py',
    jd: 'Neural Voiceover, Ken Burns Motion & FFmpeg Mastering',
    bullets: [
      'Synthesizes broadcast-grade Urdu narration using edge_tts neural voices (ur-PK-AsadNeural) timed per scene beat.',
      'Applies 4-mode FFmpeg Ken Burns zoom/pan camera motion, smooth crossfade transitions, and burned-in synchronized captions.',
      'Masters publication-ready 1080×1920@30fps MP4 reels (typically 18–38 MB per 52–69s episode).',
    ],
    outputLabel: 'Broadcast 1080×1920@30fps mastered MP4 reels',
    accent: 'amber',
  },
  {
    id: 'worker-4',
    code: 'Video Worker 4',
    name: 'Distribution Lead',
    category: 'media',
    department: 'Media Studio',
    module: 'video_studio/v_agent4_publisher.py',
    jd: 'Sequential Facebook Reels & TikTok Studio Publishing',
    bullets: [
      'Publishes series episodes sequentially (Part 1 → N) to Facebook Reels via Meta Graph API v21.0 3-step resumable upload.',
      'Automates TikTok Studio uploads through persistent Playwright browser contexts with human-in-the-loop CAPTCHA safety gates.',
      'Logs live permalink URLs and platform states directly back into MongoDB video_queue and the Studio Intervention Center.',
    ],
    outputLabel: 'Live Facebook Reel & TikTok video URLs',
    accent: 'emerald',
  },
];

export const AGENT1_SAMPLE = {
  dossierTopic: 'Automated Database Migration Testing Tools for Zero Downtime Deployments',
  clusters: [
    'automated database migration testing tools for zero downtime deployments',
    'zero downtime database migration strategy',
    'database backward compatibility testing',
    'automated schema migration validation',
    'CI/CD database testing tools',
    'blue-green deployment database synchronization',
    'how to test database migrations for zero downtime',
    'automated tools for expand-contract database pattern',
  ],
  entities: [
    {
      name: 'Expand-Contract Pattern',
      description:
        'Three-step migration strategy (Expand, Migrate, Contract) supporting two application versions simultaneously.',
    },
    {
      name: 'Backward Compatibility',
      description:
        'Requirement ensuring a new schema does not break the currently running application release.',
    },
    {
      name: 'Schema Drift',
      description:
        'Discrepancy between expected schema definitions in source control and live production state.',
    },
    {
      name: 'Transactional DDL',
      description:
        'Relational capability (e.g., PostgreSQL) allowing schema changes to roll back cleanly on failure.',
    },
  ],
  draftKeyword: 'automated database query optimization tools for high-throughput applications',
  draftWordCount: 1096,
  draftSnippet: `Meta Title: Automated Database Query Optimization Tools for High-Throughput Applications
Meta Description: Explore automated database query optimization tools for high-throughput applications. Learn how AI query tuning software reduces latency and bottlenecks.
URL Slug: automated-database-query-optimization-tools-for-high-throughput-applications
Primary Keyword: automated database query optimization tools for high-throughput applications
Secondary Keywords: automated query tuning software, database performance monitoring for high concurrency, AI query optimization tools, SQL execution plan analyzers
Image Filename: database-query-optimization-dashboard.png
Image Search Query: software engineer analyzing database query performance metrics on dual monitors workspace`,
};

export const RECENT_PUBLICATIONS = [
  {
    title: 'Automated Database Query Optimization Tools for High-Throughput Applications',
    url: 'https://toolty.online/blog/automated-database-query-optimization-tools-for-high-throughput-applications',
    publishedAt: '2026-12-07 06:40 UTC',
  },
  {
    title: 'Automated Code Complexity Analysis Tools for Enterprise Python Applications',
    url: 'https://toolty.online/blog/automated-code-complexity-analysis-tools-enterprise-python',
    publishedAt: '2026-12-07 05:40 UTC',
  },
  {
    title: 'Automated Code Coverage Tracking for Rust Microservices',
    url: 'https://toolty.online/blog/automated-code-coverage-tracking-for-rust-microservices',
    publishedAt: '2026-12-07 04:40 UTC',
  },
  {
    title: 'Automated API Security Testing Tools for CI/CD Pipelines',
    url: 'https://toolty.online/blog/automated-api-security-testing-tools-for-cicd-pipelines',
    publishedAt: '2026-12-07 03:41 UTC',
  },
  {
    title: 'Automated Dead Code Elimination Tools for Modern JavaScript Bundles',
    url: 'https://toolty.online/blog/automated-dead-code-elimination-tools-modern-javascript-bundles',
    publishedAt: '2026-12-07 02:40 UTC',
  },
];

export const SCHEMA_PREVIEW = `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://toolty.online/blog/automated-database-query-optimization-tools-for-high-throughput-applications",
      "name": "Automated Database Query Optimization Tools for High-Throughput Applications",
      "keywords": "automated database query optimization tools for high-throughput applications, ... (+35 cluster keywords & entities)",
      "inLanguage": "en-US",
      "datePublished": "2026-12-07T20:21:47+05:00",
      "isPartOf": { "@type": "WebSite", "name": "TOOLty", "url": "https://toolty.online" },
      "speakable": { "@type": "SpeakableSpecification", "cssSelector": ["h1", ".article-body"] }
    },
    {
      "@type": "BlogPosting",
      "@id": "https://toolty.online/blog/automated-database-query-optimization-tools-for-high-throughput-applications#article",
      "wordCount": 1096,
      "timeRequired": "PT6M",
      "author": { "@type": "Organization", "name": "TOOLty Editorial Team", "knowsAbout": ["...15 mapped topics"] }
    },
    { "@type": "BreadcrumbList", "@id": "...#breadcrumb" }
  ]
}`;

export const OUTREACH_LOGS_SAMPLE = [
  {
    recipient: 'zu***@gmail.com',
    domain: 'toolty.online',
    subject: "Quick question regarding toolty.online's developer resources",
    status: 'FollowUp_Sent',
    timestamp: '2026-12-01 14:07 UTC',
  },
  {
    recipient: 'zu***@gmail.com',
    domain: 'toolty.online',
    subject: "Quick question regarding toolty.online's developer resources",
    status: 'FollowUp_Sent',
    timestamp: '2026-12-01 14:07 UTC',
  },
];

export const SCHEDULER_TELEMETRY = {
  cadence: '24 articles/day (hourly GitHub Actions content-worker.yml via Google Apps Script)',
  runsToday: 12,
  failuresToday: 0,
  latestKeyword: 'automated database query optimization tools for high-throughput applications',
};

export const VIDEO_OUTPUTS_SAMPLE = [
  {
    series: 'The 4,500-Year-Old Secret Inside Giza',
    part: 'Part 2',
    spec: '63.63s / 34.25 MB',
    fbStatus: 'Published',
    tiktokStatus: 'Published',
    url: 'https://www.facebook.com/reel/1209504278276545',
  },
  {
    series: 'Mars Ke Chhupay Huay Samandar',
    part: 'Part 1',
    spec: '52.67s / 25.06 MB',
    fbStatus: 'Pending',
    tiktokStatus: 'Published',
    url: 'https://www.tiktok.com/@sophia.collins014/video/7715716498320297223',
  },
  {
    series: 'Mars Ke Chhupay Huay Samandar',
    part: 'Part 2',
    spec: '58.1s / 18.73 MB',
    fbStatus: 'Pending',
    tiktokStatus: 'Pending',
    url: 'Rendered MP4 Master Ready',
  },
  {
    series: 'The 1908 Siberian Sky Blast: What Really Hit Earth?',
    part: 'Part 1',
    spec: '68.81s / 37.43 MB',
    fbStatus: 'Published',
    tiktokStatus: 'Published',
    url: 'https://www.facebook.com/reel/1194888799557804',
  },
];

export const URDU_SCRIPT_SAMPLE =
  'کیا آپ فرعون خوفو کا یہ حیرت انگیز معمار جانتے ہیں؟ اس عظیم مقبرے کی تعمیر چھبیس سو قبل مسیح میں ہوئی۔ دو اعشاریہ تین ملین بڑے پتھروں سے یہ ڈھانچہ بنا۔ ان میں اسی ٹن وزنی گرینائٹ کے بلاکس بھی شامل ہیں۔ یہ بھاری پتھر نیل ندی کے ذریعے یہاں لائے گئے۔';
