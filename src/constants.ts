import {
  Search,
  Link as LinkIcon,
  FileText,
  Target,
  PenTool,
  Cpu,
  Gauge,
  Sparkles,
} from 'lucide-react';

export const BRAND = {
  name: 'Zunnorain Ali',
  title: 'SEO Specialist & Off-Page Expert',
  email: 'zunnorainrajpoot7@gmail.com',
  whatsapp: '+92 325 6186169',
  linkedin: 'https://www.linkedin.com/in/zunnorain-ali/',
  location: 'Pakistan (Serving Global Clients)',
  tagline:
    'SEO content, keyword research, DR 90+ editorial placements, AEO/GEO for ChatGPT, Claude, Perplexity & Grok, and Core Web Vitals optimization.',
};

export const NAVIGATION = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Case Studies', path: '/case-studies' },
  { name: 'Results', path: '/results' },
  { name: 'Contact', path: '/contact' },
];

export const SERVICES = [
  {
    id: 'seo-outreach',
    title: 'DR 90+ Outreach & Collaborations',
    description:
      'White-hat manual outreach for DR 90+ editorial placements, top-tier listicle articles, link exchanges, and free content collaborations.',
    icon: LinkIcon,
    features: [
      'DR 90+ editorial placements',
      'Top-tier listicle articles',
      'Free content collaborations',
      '100% white-hat execution',
    ],
  },
  {
    id: 'aeo-geo-llm',
    title: 'AEO, GEO & LLM Rankings',
    description:
      'Answer-based semantic SEO content engineered to get brands cited and ranked inside ChatGPT, Claude, Perplexity, Grok, and AI Overviews.',
    icon: Sparkles,
    features: [
      'ChatGPT, Claude & Perplexity citations',
      'Grok & AI Overview visibility',
      'Top-tier comparison listicles',
      'Answer-based semantic briefs',
    ],
  },
  {
    id: 'seo-content-keywords',
    title: 'SEO Content & Keyword Research',
    description:
      'Full-funnel keyword research, competitor analysis, and topical keyword clusters built to capture commercial and informational search intent.',
    icon: Search,
    features: [
      'Keyword topical clusters',
      'Competitor gap analysis',
      'High-intent BOFU/MOFU mapping',
      'Internal link architecture',
    ],
  },
  {
    id: 'vibe-coded-tools',
    title: 'Vibe-Coded Link Tracking Tools',
    description:
      'Custom-built vibe-coded tools to organize and track off-page links, link exchanges, free links, and content collaboration pipelines.',
    icon: Cpu,
    features: [
      'Off-page link status tracking',
      'Link exchange CRM workflows',
      'Free links & collab logs',
      'Automated anchor & DR checks',
    ],
  },
  {
    id: 'technical-cwv',
    title: 'Technical SEO, CWV & Log Analysis',
    description:
      'Development-side collaboration to improve Core Web Vitals, resolve crawl traps via server log file analysis, and ship clean schema.',
    icon: Gauge,
    features: [
      'Core Web Vitals tuning',
      'Log file analysis',
      'Dev-side SEO fixes',
      'Schema & indexation audits',
    ],
  },
  {
    id: 'content-automation',
    title: 'Content Publication & Automation',
    description:
      'Scalable content publication pipelines combining writer editorial QA, automation workflows, and structured CMS publishing.',
    icon: FileText,
    features: [
      'Automated publishing flows',
      'CMS template optimization',
      'Writer brief supervision',
      'Content velocity tracking',
    ],
  },
  {
    id: 'guest-posting',
    title: 'Guest Posting & Link Audits',
    description:
      'Strategic niche guest contributions, link gap reverse-engineering, and natural anchor profile balancing across SaaS and B2B.',
    icon: Target,
    features: [
      'Competitor backlink audits',
      'Topical guest contributions',
      'Authority benchmarking',
      'Natural anchor ratios',
    ],
  },
  {
    id: 'content-optimization',
    title: 'Content Refresh & Semantic Upgrades',
    description:
      'Upgrading existing articles and landing pages with entity-rich headings, FAQ answers, and structured comparison blocks.',
    icon: PenTool,
    features: [
      'SERP decay recovery',
      'Semantic entity enrichment',
      'CTR title optimization',
      'FAQ & Product schema',
    ],
  },
];

export const RESULTS_STATS = [
  { label: 'Backlinks Built', value: '70+', subtext: 'In 6 months for a single SaaS' },
  { label: 'Organic Traffic Increase', value: '68%', subtext: 'Average growth across campaigns' },
  { label: 'Outreach Reply Rate', value: '24%', subtext: 'On manual outreach campaigns' },
  { label: 'Page 1 Rankings', value: '100+', subtext: 'Keywords moved from page 3+' },
];

export const CERTIFIED_BRANDS = [
  { name: 'Semrush', accent: '#FF642D' },
  { name: 'Ahrefs', accent: '#1A73E8' },
  { name: 'Moz', accent: '#0077CC' },
  { name: 'HubSpot', accent: '#FF7A59' },
  { name: 'Coursera', accent: '#0056D2' },
  { name: 'AIChief', accent: '#0F172A' },
  { name: 'Amit Tiwari', accent: '#0284C7' },
  { name: 'Ghufran Hadi', accent: '#10B981' },
  { name: 'Ghulam Ali SEO', accent: '#6366F1' },
];

export const PRACTICAL_COURSES = [
  {
    title: 'Advanced SEO, GEO, AEO & LLM Course',
    mentor: 'Amit Tiwari',
    featured: true,
    focus:
      'Practical mastery across Advanced Technical SEO, Generative Engine Optimization (GEO), Answer Engine Optimization (AEO), and LLM Search Rankings.',
  },
  {
    title: 'Ghufran Hadi SEO Course',
    mentor: 'Ghufran Hadi',
    featured: false,
    focus: 'Practical Off-Page Outreach, Link Building & Client Acquisition',
  },
  {
    title: 'Ghulam Ali SEO Practical Training',
    mentor: 'Ghulam Ali SEO',
    featured: false,
    focus: 'Practical On-Page, Keyword Research, Technical SEO & Ranking Execution',
  },
];

export const PLACEMENTS: string[] = [
  // Featured & explicitly requested placements
  'CV.io',
  'DesignCrowd',
  'BrandCrowd',
  'AIWriteBook',
  'Design.com',
  'Emailable',
  'Levitate Media',
  'Levitate Tech',
  'SelectSoftwareReviews',
  'Cybernews',
  'AIChief',
  'ContentStudio.io',
  'Lenso.ai',
  'LogoAI.com',
  'Board Infinity',
  'Apollo Technical',
  'Powr.io',
  'DesignMantic',
  'Ful.io',
  '48HoursLogo',
  'VehicleInfo',
  'Kochiva',
  'IotForAll',
  'LeadsBridge',
  'Warmy.io',
  'Payhip',
  'DesignHill',
  'Toolify.ai',
  'EarKick',
  'KrispCall',
  'Simpalm',
  'EngageBay',
  'WallStreetMojo',
  '360DegreeCloud',
  // SaaS, AI & Software Review Directories
  'G2.com',
  'Capterra',
  'GetApp',
  'SoftwareAdvice',
  'TrustRadius',
  'SaaSHub',
  'AlternativeTo',
  'ProductHunt',
  'SourceForge',
  'Slashdot',
  'Crozdesk',
  'FinancesOnline',
  'PeerSpot',
  'GoodFirms',
  'Clutch.co',
  'DesignRush',
  'Sortlist',
  'Techimply',
  'SoftwareSuggest',
  'SoftwareWorld',
  'SaaSworthy',
  'SpotSaaS',
  'Tekpon',
  'Trustpilot',
  'Futurepedia',
  'TheresAnAIForThat',
  'Aixploria',
  'TopAI.tools',
  'AIValley',
  'FutureTools',
  'Dang.ai',
  'AllThingsAI',
  'EasyWithAI',
  'OpenTools.ai',
  'FindMyAITool',
  'AIParabellum',
  'Supertools.therundown.ai',
  'BenBites',
  // Tech, Dev & Engineering Publications
  'HackerNoon',
  'ReadWrite',
  'Techopedia',
  'TechBullion',
  'DZone',
  'InfoQ',
  'Dev.to',
  'Hashnode',
  'SitePoint',
  'SmashingMagazine',
  'LogRocket Blog',
  'FreeCodeCamp',
  'Codrops',
  'WebdesignerDepot',
  'Speckyboy',
  'Hongkiat',
  '1stWebDesigner',
  'Designmodo',
  'TutsPlus',
  'CodeProject',
  'GeeksforGeeks',
  'Baeldung',
  'DigitalOcean Community',
  'Linode Docs',
  'Cloudways Blog',
  'Kinsta Blog',
  'WPBeginner',
  'WPMU DEV',
  'ThemeIsle',
  'Astra Blog',
  'Elementor Blog',
  'Webflow Blog',
  'Framer Blog',
  'Vercel Community',
  'Netlify Blog',
  'Supabase Blog',
  'Render Blog',
  // Marketing, SEO & Growth Blogs
  'SearchEngineJournal',
  'SearchEngineWatch',
  'MarTechSeries',
  'MarTechCube',
  'CMSWire',
  'Business2Community',
  'SocialMediaToday',
  'SocialMediaExaminer',
  'SproutSocial',
  'Hootsuite Blog',
  'Buffer Blog',
  'CoSchedule',
  'HubSpot Community',
  'Semrush Blog',
  'Ahrefs Community',
  'Moz Community',
  'Backlinko',
  'NeilPatel',
  'CXL',
  'Unbounce',
  'Instapage',
  'Leadpages',
  'OptinMonster',
  'WPForms',
  'SeedProd',
  'AIOSEO',
  'RankMath',
  'Yoast',
  'SurferSEO',
  'Frase.io',
  'Clearscope',
  'MarketMuse',
  'GrowthHackers',
  'DemandCurve',
  'IndieHackers',
  'StarterStory',
  'Failory',
  'MicroAcquire',
  'Acquire.com',
  'NoCodeDevs',
  // Email, Sales & Outreach SaaS
  'Hunter.io',
  'Apollo.io',
  'Snov.io',
  'Lemlist',
  'Instantly.ai',
  'Smartlead',
  'Woodpecker.co',
  'Reply.io',
  'Mailshake',
  'QuickMail',
  'ZeroBounce',
  'NeverBounce',
  'Clearout',
  'Bouncer',
  'MailerLite',
  'Brevo',
  'ActiveCampaign',
  'ConvertKit',
  'Klaviyo',
  'SendGrid',
  'Postmark',
  'Pipedrive',
  'Close.com',
  'Salesflare',
  'Freshworks',
  'Zendesk',
  'Intercom',
  'HelpScout',
  'Crisp.chat',
  'Tawk.to',
  'Gorgias',
  // Design, Resume, Branding & Creative Tools
  'Dribbble',
  'Behance',
  'Awwwards',
  '99designs',
  'Fiverr Workspace',
  'Canva Design School',
  'Venngage',
  'Piktochart',
  'Visme',
  'Placeit',
  'TailorBrands',
  'Looka',
  'Turbologo',
  'Hatchful',
  'Zety',
  'Novoresume',
  'Enhancv',
  'Kickresume',
  'VisualCV',
  'CakeResume',
  'ResumeGenius',
  'Resume.io',
  // Analytics, Productivity & Startup Ecosystem
  'Hotjar',
  'Mixpanel',
  'Amplitude',
  'PostHog',
  'Plausible.io',
  'Matomo',
  'Datadog',
  'Sentry',
  'ClickUp',
  'Monday.com',
  'Asana',
  'Notion',
  'Airtable',
  'Zapier',
  'Make.com',
  'Typeform',
  'Tally.so',
  'Calendly',
  'Cal.com',
  'Loom',
  'Miro',
  'Figma Community',
  'Crunchbase',
  'Wellfound',
  'BuiltIn',
  'StartupGrind',
  'TechRadar Pro',
  'MakeUseOf',
  'HowToGeek',
  'Lifewire',
  'CreativeBloq',
  'TechRepublic',
  'ZDNet Community',
  'VentureBeat',
  'TheNextWeb',
  'Mashable',
  'Entrepreneur Handbook',
  'Foundr',
  'BPlans',
  'SmallBizTrends',
  'AllBusiness',
  'BusinessNewsDaily',
  'StartupNation',
  'TechTimes',
  'DigitalInformationWorld',
  'AnalyticsInsight',
  'MarkTechPost',
  'Unite.ai',
  'KD-Nuggets',
  'TowardsAI',
];

export const CERTIFICATIONS = [
  {
    title: 'Advanced SEO, GEO, AEO & LLM Course',
    issuer: 'Amit Tiwari',
    date: 'Practical Course',
    id: 'AT-ADV-LLM',
    skills: ['Advanced SEO', 'GEO', 'AEO', 'LLM Search Visibility'],
  },
  {
    title: 'Certified & Trained — Practical SEO & Off-Page Outreach',
    issuer: 'Ghufran Hadi Course',
    date: 'Practical Course',
    id: 'GH-PRACTICAL',
    skills: ['DR 90+ Outreach', 'Listicle Placements', 'Free Content Collaborations', 'Link Exchanges'],
  },
  {
    title: 'Practical SEO Training — On-Page, Technical & Ranking Systems',
    issuer: 'Ghulam Ali SEO',
    date: 'Practical Course',
    id: 'GA-PRACTICAL',
    skills: ['Keyword Research', 'Topical Clusters', 'On-Page SEO', 'Technical Audits'],
  },
  {
    title: 'Technical SEO and AI Search Essentials',
    issuer: 'Semrush',
    date: 'Feb 2026',
    expiry: 'Feb 2027',
    id: '714463',
    skills: ['SEO Audits', 'AEO & GEO (ChatGPT / Perplexity)', 'Search Engine Optimization (SEO)'],
  },
  {
    title: 'Search Engine Optimization (SEO) with Squarespace',
    issuer: 'Coursera',
    date: 'Dec 2025',
    id: '1FUVWI2V3BPK',
    skills: ['Search Engine Optimization (SEO)', 'Outreach Services', 'Off-Page SEO'],
  },
  {
    title: 'Advanced Search Engine Optimization',
    issuer: 'HubSpot Academy',
    date: 'Dec 2025',
    expiry: 'Jan 2027',
    id: '79ff58744aa04b46915e61053873cc95',
    skills: ['Off-Page SEO', 'On-Page Optimization', 'Link Building', 'Technical SEO'],
  },
  {
    title: 'Technical SEO course with Bastian Grimm',
    issuer: 'Semrush',
    date: 'Dec 2025',
    expiry: 'Dec 2026',
    id: '9d61e25968',
    skills: ['Log File Analysis', 'Core Web Vitals', 'On-Page Optimization', 'SEO Audits'],
  },
  {
    title: 'AI Vs ML vs Gen AI',
    issuer: 'AIChief',
    date: 'Dec 2025',
    expiry: 'Dec 2026',
    id: '693f0e915397d966360d7b31',
    skills: ['AEO & GEO', 'LLM Visibility (Claude / Grok)', 'Semantic SEO'],
  },
];

export const TESTIMONIALS = [
  {
    name: 'Salahuddin Umer',
    role: 'SEO & Partnership Executive',
    company: 'ContentStudio',
    content:
      'The work was done professionally and meets my expectations. Zunnorain is a reliable partner for SEO outreach.',
  },
  {
    name: 'Ling',
    role: 'Marketing and Sales Manager',
    company: 'LogoAI',
    content:
      "I'm satisfied with the results and overall quality of the work. The link placements were high quality and relevant.",
  },
];

export const FAQS = [
  {
    question: 'Do you optimize for AEO, GEO, ChatGPT, Claude, Perplexity, and Grok?',
    answer:
      'Yes. I combine answer-based semantic SEO content, top-tier comparison listicles, and authoritative DR 90+ citations so brands rank in traditional Google Search as well as AI answer engines like ChatGPT, Claude, Perplexity, and Grok.',
  },
  {
    question: 'How do you manage off-page links, link exchanges, and free content collaborations?',
    answer:
      'I build and use custom vibe-coded tracking tools to manage manual outreach, free content collaborations, link exchanges, live placement statuses, and anchor ratios without messy spreadsheets.',
  },
  {
    question: 'Do you handle On-Page, Technical SEO, Core Web Vitals, and Log File Analysis?',
    answer:
      'Yes. Beyond off-page outreach, I lead keyword research, topical clusters, dev-side Core Web Vitals optimization, server log file analysis, and automated content publication workflows.',
  },
  {
    question: 'How long does it take to see measurable SEO results?',
    answer:
      'Technical CWV improvements, indexation fixes, and editorial placements start moving signals within weeks, while compounding organic traffic and Page 1 cluster rankings build steadily over 3–6 months.',
  },
];

export const TOOLS = [
  'Ahrefs',
  'Semrush',
  'Moz',
  'Google Search Console',
  'Google Analytics',
  'Screaming Frog',
  'Log File Analyzer',
  'PageSpeed / CWV',
  'Vibe-Coded Link Trackers',
  'ChatGPT / Claude / Perplexity',
];

export interface CaseStudyTelemetryPoint {
  month: string;
  gscClicks: number;
  gscImpressions: number;
  ahrefsDR: number;
  ahrefsRefDomains: number;
  semrushTraffic: number;
  semrushKeywords: number;
}

export interface CaseStudy {
  id: string;
  name: string;
  title: string;
  clientType: string;
  duration: string;
  summary: string;
  challenge: string;
  highlights: { label: string; value: string }[];
  gscSummary: { clicks: string; impressions: string; avgCtr: string; avgPos: string };
  ahrefsSummary: { dr: string; refDomains: string; backlinks: string };
  semrushSummary: { traffic: string; keywords: string; top10: string };
  strategy: string[];
  results: string[];
  tools: string[];
  telemetry: CaseStudyTelemetryPoint[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'aichief',
    name: 'AIChief',
    title: 'AIChief — Topical Clusters, Content Automation & AEO/GEO Growth',
    clientType: 'AI Tools Directory',
    duration: '6 Months',
    summary:
      'Scaled category & top-tier listicle visibility using automated content publication, topical keyword clusters, AEO/GEO answer-based semantic briefs for ChatGPT/Claude/Perplexity/Grok, and Core Web Vitals tuning.',
    challenge:
      'Rapidly expanding directory pages suffered from crawl waste, thin category templates, slow INP/LCP on heavy listings, and intense competition for high-intent AI tool keywords.',
    highlights: [
      { label: 'Organic Traffic', value: '+74%' },
      { label: 'Top-10 Keywords', value: '320+' },
      { label: 'Referring Domains', value: '+95' },
    ],
    gscSummary: { clicks: '48.6K', impressions: '1.42M', avgCtr: '3.4%', avgPos: '9.8' },
    ahrefsSummary: { dr: 'DR 31 → 49', refDomains: '215', backlinks: '1.4K' },
    semrushSummary: { traffic: '29.4K/mo', keywords: '2,840', top10: '320+' },
    strategy: [
      'Built automated content publication pipelines with structured CMS schemas and editorial QA.',
      'Mapped competitor keyword gaps into tightly interlinked AI category topical clusters.',
      'Supervised content writers using AEO/GEO answer-based semantic briefs for ChatGPT, Claude, Perplexity, and Grok citations.',
      'Partnered with developers on Core Web Vitals (LCP/CLS/INP) and server log file crawl-budget cleanup.',
    ],
    results: [
      '74% surge in organic clicks tracked in Google Search Console.',
      '320+ commercial AI-tool cluster keywords moved onto Page 1.',
      'Cut wasted bot crawls on parameterized URLs via log file directives.',
      'Secured 95+ niche-relevant SaaS & AI referring domains through manual outreach and free content collaborations.',
    ],
    tools: ['Google Search Console', 'Ahrefs', 'Semrush', 'Screaming Frog', 'Log File Analyzer'],
    telemetry: [
      { month: 'M1', gscClicks: 3100, gscImpressions: 98000, ahrefsDR: 31, ahrefsRefDomains: 120, semrushTraffic: 14200, semrushKeywords: 980 },
      { month: 'M2', gscClicks: 4400, gscImpressions: 142000, ahrefsDR: 35, ahrefsRefDomains: 138, semrushTraffic: 16800, semrushKeywords: 1310 },
      { month: 'M3', gscClicks: 6200, gscImpressions: 196000, ahrefsDR: 38, ahrefsRefDomains: 156, semrushTraffic: 19900, semrushKeywords: 1690 },
      { month: 'M4', gscClicks: 8900, gscImpressions: 265000, ahrefsDR: 42, ahrefsRefDomains: 174, semrushTraffic: 22700, semrushKeywords: 2050 },
      { month: 'M5', gscClicks: 11800, gscImpressions: 332000, ahrefsDR: 46, ahrefsRefDomains: 195, semrushTraffic: 26100, semrushKeywords: 2490 },
      { month: 'M6', gscClicks: 14200, gscImpressions: 387000, ahrefsDR: 49, ahrefsRefDomains: 215, semrushTraffic: 29400, semrushKeywords: 2840 },
    ],
  },
  {
    id: 'in-house-sites',
    name: 'In-House Sites',
    title: 'In-House Portfolio Sites — Automated Publishing, CWV & Log Analysis',
    clientType: 'In-House Web Properties',
    duration: '8 Months',
    summary:
      'Operated end-to-end SEO across in-house content and tool sites: automated content publication, topical cluster architecture, dev-side Core Web Vitals fixes, and semantic AEO/GEO listicle articles.',
    challenge:
      'New in-house properties needed scalable publishing velocity without sacrificing indexation hygiene, crawl efficiency, or topical depth.',
    highlights: [
      { label: 'Organic Growth', value: '+82%' },
      { label: 'Core Web Vitals', value: '98/100' },
      { label: 'Cluster Pages', value: '180+' },
    ],
    gscSummary: { clicks: '36.2K', impressions: '980K', avgCtr: '3.7%', avgPos: '8.9' },
    ahrefsSummary: { dr: 'DR 18 → 41', refDomains: '148', backlinks: '890' },
    semrushSummary: { traffic: '21.8K/mo', keywords: '1,960', top10: '240+' },
    strategy: [
      'Designed automated content publication workflows and internal-linking matrices across topical clusters.',
      'Ran competitor content & keyword audits to prioritize winnable commercial keywords and listicle angles.',
      'Guided writers with answer-based AEO/GEO semantic frameworks for LLM and search rankings.',
      'Analyzed server log files and worked with developers to pass all Core Web Vitals thresholds.',
    ],
    results: [
      '82% organic traffic expansion across core in-house sites within 8 months.',
      '180+ answer-based cluster articles indexed cleanly with zero orphan pages.',
      'Passed Core Web Vitals across mobile and desktop (LCP under 1.6s).',
      'Tracked all free links, link exchanges, and collaborations inside vibe-coded link tracking tools.',
    ],
    tools: ['Google Search Console', 'Ahrefs', 'Semrush', 'PageSpeed / CWV', 'Log File Analyzer'],
    telemetry: [
      { month: 'M1', gscClicks: 1900, gscImpressions: 62000, ahrefsDR: 18, ahrefsRefDomains: 42, semrushTraffic: 8900, semrushKeywords: 510 },
      { month: 'M2', gscClicks: 2800, gscImpressions: 94000, ahrefsDR: 22, ahrefsRefDomains: 61, semrushTraffic: 11200, semrushKeywords: 760 },
      { month: 'M3', gscClicks: 4300, gscImpressions: 138000, ahrefsDR: 27, ahrefsRefDomains: 84, semrushTraffic: 13900, semrushKeywords: 1050 },
      { month: 'M4', gscClicks: 6400, gscImpressions: 179000, ahrefsDR: 32, ahrefsRefDomains: 106, semrushTraffic: 16500, semrushKeywords: 1340 },
      { month: 'M5', gscClicks: 9100, gscImpressions: 224000, ahrefsDR: 37, ahrefsRefDomains: 129, semrushTraffic: 19200, semrushKeywords: 1680 },
      { month: 'M6', gscClicks: 11700, gscImpressions: 283000, ahrefsDR: 41, ahrefsRefDomains: 148, semrushTraffic: 21800, semrushKeywords: 1960 },
    ],
  },
  {
    id: 'saas-ai-growth',
    name: 'SaaS AI Platform',
    title: 'SaaS AI Tools Website — Manual Outreach & On-Page Cluster Scaling',
    clientType: 'SaaS AI Tools',
    duration: '6 Months',
    summary:
      'Combined DR 90+ editorial placements & listicle collaborations (70+ backlinks) with keyword research clusters and semantic landing page rewrites to lift commercial traffic by 68%.',
    challenge:
      'Weak backlink authority, unclustered blog posts competing against each other, and low visibility for bottom-of-funnel SaaS comparison terms.',
    highlights: [
      { label: 'Traffic Growth', value: '+68%' },
      { label: 'Backlinks Built', value: '70+' },
      { label: 'Reply Rate', value: '24%' },
    ],
    gscSummary: { clicks: '27.4K', impressions: '710K', avgCtr: '3.9%', avgPos: '10.2' },
    ahrefsSummary: { dr: 'DR 24 → 43', refDomains: '132', backlinks: '740' },
    semrushSummary: { traffic: '17.6K/mo', keywords: '1,420', top10: '165+' },
    strategy: [
      'Executed full technical + on-page audit and resolved keyword cannibalization across feature pages.',
      'Secured top-tier listicle placements and free content collaborations via manual outreach.',
      'Directed content writers to produce answer-based AEO/GEO comparison guides for ChatGPT, Claude, Perplexity & Grok.',
      'Collaborated on dev-side rendering speed and clean structured JSON-LD schema.',
    ],
    results: [
      'Built 70+ high-authority contextual backlinks in 6 months.',
      '68% increase in qualified organic traffic across core product pages.',
      '100+ commercial keywords moved from Page 3+ into Page 1.',
      '24% positive reply rate across manual outreach sprints.',
    ],
    tools: ['Ahrefs', 'Semrush', 'Google Search Console', 'Moz', 'Vibe-Coded Link Trackers'],
    telemetry: [
      { month: 'M1', gscClicks: 2200, gscImpressions: 64000, ahrefsDR: 24, ahrefsRefDomains: 62, semrushTraffic: 9400, semrushKeywords: 610 },
      { month: 'M2', gscClicks: 2950, gscImpressions: 86000, ahrefsDR: 28, ahrefsRefDomains: 75, semrushTraffic: 10800, semrushKeywords: 740 },
      { month: 'M3', gscClicks: 3800, gscImpressions: 109000, ahrefsDR: 32, ahrefsRefDomains: 90, semrushTraffic: 12400, semrushKeywords: 910 },
      { month: 'M4', gscClicks: 4900, gscImpressions: 131000, ahrefsDR: 36, ahrefsRefDomains: 105, semrushTraffic: 14100, semrushKeywords: 1090 },
      { month: 'M5', gscClicks: 6150, gscImpressions: 152000, ahrefsDR: 40, ahrefsRefDomains: 119, semrushTraffic: 15900, semrushKeywords: 1260 },
      { month: 'M6', gscClicks: 7400, gscImpressions: 168000, ahrefsDR: 43, ahrefsRefDomains: 132, semrushTraffic: 17600, semrushKeywords: 1420 },
    ],
  },
  {
    id: 'b2b-service-platform',
    name: 'B2B Service & Fleet',
    title: 'B2B Service Platform — Technical CWV, Log Files & Niche Authority',
    clientType: 'B2B Services & Logistics',
    duration: '5 Months',
    summary:
      'Fixed Core Web Vitals and crawl traps alongside dev teams, launched programmatic topical clusters, and earned authoritative B2B industry links.',
    challenge:
      'Hundreds of service & route pages failed Core Web Vitals on mobile, lacked semantic answer structure, and suffered from uneven Googlebot crawl distribution.',
    highlights: [
      { label: 'Organic Leads', value: '+59%' },
      { label: 'LCP Speed', value: '1.4s' },
      { label: 'Indexed Pages', value: '140+' },
    ],
    gscSummary: { clicks: '19.8K', impressions: '540K', avgCtr: '3.6%', avgPos: '11.4' },
    ahrefsSummary: { dr: 'DR 19 → 36', refDomains: '94', backlinks: '520' },
    semrushSummary: { traffic: '12.5K/mo', keywords: '980', top10: '115+' },
    strategy: [
      'Audited server log files to isolate duplicate crawl paths and improve indexation coverage.',
      'Coordinated dev-side image preloading, script splitting, and Core Web Vitals optimization.',
      'Created service & corridor keyword clusters with writer-produced answer-first AEO/GEO copy.',
      'Executed manual outreach to B2B, business, and logistics directories & publications.',
    ],
    results: [
      '59% increase in organic quote inquiries across primary service hubs.',
      'All Core Web Vitals metrics green on Search Console (LCP 1.4s, CLS 0.01).',
      '115+ transactional service keywords ranked inside the top 10.',
      '94 clean, niche-relevant referring domains acquired.',
    ],
    tools: ['Google Search Console', 'Log File Analyzer', 'PageSpeed / CWV', 'Ahrefs', 'Semrush'],
    telemetry: [
      { month: 'M1', gscClicks: 1800, gscImpressions: 52000, ahrefsDR: 19, ahrefsRefDomains: 38, semrushTraffic: 6900, semrushKeywords: 420 },
      { month: 'M2', gscClicks: 2400, gscImpressions: 71000, ahrefsDR: 23, ahrefsRefDomains: 51, semrushTraffic: 8100, semrushKeywords: 540 },
      { month: 'M3', gscClicks: 3300, gscImpressions: 94000, ahrefsDR: 27, ahrefsRefDomains: 65, semrushTraffic: 9400, semrushKeywords: 670 },
      { month: 'M4', gscClicks: 4500, gscImpressions: 121000, ahrefsDR: 32, ahrefsRefDomains: 79, semrushTraffic: 10900, semrushKeywords: 830 },
      { month: 'M5', gscClicks: 5800, gscImpressions: 148000, ahrefsDR: 36, ahrefsRefDomains: 94, semrushTraffic: 12500, semrushKeywords: 980 },
    ],
  },
];
