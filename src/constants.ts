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

export interface PlacementProfile {
  label: string;
  dr: string;
  category: 'SaaS & AI' | 'Tech & Dev' | 'Martech & SEO' | 'B2B & Enterprise' | 'Design & Career';
  linkType: string;
}

/**
 * NDA-safe authority placement profiles organized by vertical and DR tier.
 */
export const PLACEMENT_PROFILES: PlacementProfile[] = [
  { label: 'DR 92 · Tech & SaaS Publication', dr: 'DR 92', category: 'Tech & Dev', linkType: 'Editorial Listicle' },
  { label: 'DR 91 · B2B Software Directory', dr: 'DR 91', category: 'SaaS & AI', linkType: 'Comparison Inclusion' },
  { label: 'DR 90 · Cloud Engineering Portal', dr: 'DR 90', category: 'Tech & Dev', linkType: 'Contextual Collab' },
  { label: 'DR 89 · Cybersecurity & Privacy Media', dr: 'DR 89', category: 'Tech & Dev', linkType: 'Editorial Mention' },
  { label: 'DR 88 · AI Tools & Discovery Hub', dr: 'DR 88', category: 'SaaS & AI', linkType: 'Featured Listicle' },
  { label: 'DR 87 · Martech & Growth Blog', dr: 'DR 87', category: 'Martech & SEO', linkType: 'Guest Feature' },
  { label: 'DR 86 · CRM & Revenue Operations SaaS', dr: 'DR 86', category: 'B2B & Enterprise', linkType: 'Partner Collab' },
  { label: 'DR 85 · Creative & Video Services Hub', dr: 'DR 85', category: 'Design & Career', linkType: 'Resource Link' },
  { label: 'DR 84 · Email & Deliverability SaaS', dr: 'DR 84', category: 'Martech & SEO', linkType: 'Contextual Collab' },
  { label: 'DR 83 · HR Tech & Hiring Software', dr: 'DR 83', category: 'B2B & Enterprise', linkType: 'Listicle Mention' },
  { label: 'DR 82 · IT Assets & Cloud Management', dr: 'DR 82', category: 'SaaS & AI', linkType: 'Editorial Collab' },
  { label: 'DR 81 · Developer Workflow Network', dr: 'DR 81', category: 'Tech & Dev', linkType: 'Technical Guide' },
  { label: 'DR 80 · Search & Content Intelligence', dr: 'DR 80', category: 'Martech & SEO', linkType: 'Deep-Dive Collab' },
  { label: 'DR 79 · Career & Resume Builder Hub', dr: 'DR 79', category: 'Design & Career', linkType: 'Editorial Mention' },
  { label: 'DR 78 · Workflow Automation SaaS', dr: 'DR 78', category: 'SaaS & AI', linkType: 'Integration Guide' },
  { label: 'DR 77 · Sales Enablement Platform', dr: 'DR 77', category: 'B2B & Enterprise', linkType: 'Comparison Collab' },
  { label: 'DR 76 · UI/UX & Digital Branding Portal', dr: 'DR 76', category: 'Design & Career', linkType: 'Guest Contribution' },
  { label: 'DR 75 · Web Hosting & Speed Media', dr: 'DR 75', category: 'Tech & Dev', linkType: 'CWV Case Collab' },
  { label: 'DR 74 · B2B Logistics & Fleet Tech', dr: 'DR 74', category: 'B2B & Enterprise', linkType: 'Niche Editorial' },
  { label: 'DR 73 · Social & Publishing SaaS', dr: 'DR 73', category: 'Martech & SEO', linkType: 'Contextual Insert' },
  { label: 'DR 72 · AI Writing & Assistant Portal', dr: 'DR 72', category: 'SaaS & AI', linkType: 'Listicle Inclusion' },
  { label: 'DR 71 · No-Code & Internal Tools Hub', dr: 'DR 71', category: 'Tech & Dev', linkType: 'Resource Mention' },
  { label: 'DR 70 · Customer Success SaaS Blog', dr: 'DR 70', category: 'B2B & Enterprise', linkType: 'Co-Authored Post' },
  { label: 'DR 69 · Visual Identity & Media Tech', dr: 'DR 69', category: 'Design & Career', linkType: 'Showcase Mention' },
  { label: 'DR 68 · SEO & Digital Growth Journal', dr: 'DR 68', category: 'Martech & SEO', linkType: 'Editorial Collab' },
  { label: 'DR 67 · Generative Video & Media SaaS', dr: 'DR 67', category: 'SaaS & AI', linkType: 'Review Placement' },
  { label: 'DR 66 · FinOps & Billing Infrastructure', dr: 'DR 66', category: 'B2B & Enterprise', linkType: 'Guest Feature' },
  { label: 'DR 65 · Frontend & Edge Computing Blog', dr: 'DR 65', category: 'Tech & Dev', linkType: 'Technical Resource' },
  { label: 'DR 64 · Remote Talent & Workspace Hub', dr: 'DR 64', category: 'Design & Career', linkType: 'Contextual Collab' },
  { label: 'DR 63 · Lead Generation & Cold Email', dr: 'DR 63', category: 'Martech & SEO', linkType: 'Listicle Mention' },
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
];

export const TESTIMONIALS = [
  {
    name: 'SEO & Partnership Executive',
    role: 'Growth & Partnerships Lead',
    company: 'B2B SaaS Marketing Platform (NDA)',
    content:
      'The work was done professionally and meets my expectations. Zunnorain is a reliable partner for SEO outreach and quality contextual placements.',
  },
  {
    name: 'Marketing & Sales Manager',
    role: 'Digital Growth Lead',
    company: 'AI Design & Branding SaaS (NDA)',
    content:
      "I'm satisfied with the results and overall quality of the work. The link placements were high quality, editorially natural, and well-aligned with our niche.",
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
  'Google Analytics (GA4)',
  'Screaming Frog',
  'Log File Analyzer',
  'PageSpeed / CWV',
  'Vibe-Coded Link Trackers',
  'ChatGPT / Claude / Perplexity',
];

export interface CaseStudyTelemetryPoint {
  period: string;
  label: string;
  gscClicks: number;
  gscImpressions: number;
  gaUsers: number;
  gaEngagedSessions: number;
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
  gaSummary: { users: string; sessions: string; engagementRate: string; keyEvents: string };
  ahrefsSummary: { dr: string; refDomains: string; backlinks: string };
  semrushSummary: { traffic: string; keywords: string; top10: string };
  strategy: string[];
  results: string[];
  tools: string[];
  telemetry: CaseStudyTelemetryPoint[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'levitate-media',
    name: 'Levitate Media',
    title: 'Levitate Media — Video Production Services SEO & Authority Outreach',
    clientType: 'B2B Creative Services',
    duration: '6 Months',
    summary:
      'Scaled commercial service-page visibility and high-DR authority for Levitate Media using targeted B2B video production keyword clusters, DR 90+ editorial placements, and AEO/GEO service comparisons.',
    challenge:
      'High-ticket B2B video production and creative service terms faced entrenched national agencies, thin location/service internal linking, and inconsistent editorial authority signals.',
    highlights: [
      { label: 'Organic Traffic', value: '+94%' },
      { label: 'Service Leads', value: '+62%' },
      { label: 'Ref. Domains', value: '+84' },
    ],
    gscSummary: { clicks: '38.4K', impressions: '1.18M', avgCtr: '3.3%', avgPos: '9.4' },
    gaSummary: { users: '51.8K', sessions: '69.4K', engagementRate: '71.6%', keyEvents: '1,620' },
    ahrefsSummary: { dr: 'DR 34 → 52', refDomains: '248', backlinks: '1.6K' },
    semrushSummary: { traffic: '24.8K/mo', keywords: '2,190', top10: '260+' },
    strategy: [
      'Built service-intent topical clusters around corporate video production, animated explainers, and enterprise brand storytelling.',
      'Executed white-hat manual outreach securing DR 90+ editorial placements and creative B2B agency listicles.',
      'Rebuilt service landing pages with clear FAQ schema and answer-first AEO/GEO sections cited by AI engines.',
      'Improved Core Web Vitals on video-heavy portfolio pages via deferred embeds and asset optimization.',
    ],
    results: [
      '94% increase in non-branded organic sessions across core B2B service hubs.',
      '62% lift in qualified quote/consultation submissions tracked in GA4 Key Events.',
      'Domain Rating climbed from DR 34 to DR 52 with 84+ new editorial referring domains.',
      '260+ commercial service keywords ranked inside Google Top 10.',
    ],
    tools: ['Google Search Console', 'Google Analytics (GA4)', 'Ahrefs', 'Semrush', 'PageSpeed / CWV'],
    telemetry: [
      { period: 'M1', label: 'M1 · Wk 1', gscClicks: 2480, gscImpressions: 82000, gaUsers: 3420, gaEngagedSessions: 2510, ahrefsDR: 34, ahrefsRefDomains: 164, semrushTraffic: 12100, semrushKeywords: 840 },
      { period: 'M1·W3', label: 'M1 · Wk 3', gscClicks: 2810, gscImpressions: 94000, gaUsers: 3890, gaEngagedSessions: 2840, ahrefsDR: 34, ahrefsRefDomains: 171, semrushTraffic: 12950, semrushKeywords: 960 },
      { period: 'M2', label: 'M2 · Wk 5', gscClicks: 3420, gscImpressions: 118000, gaUsers: 4650, gaEngagedSessions: 3410, ahrefsDR: 37, ahrefsRefDomains: 180, semrushTraffic: 12550, semrushKeywords: 1110 },
      { period: 'M2·W3', label: 'M2 · Wk 7', gscClicks: 3980, gscImpressions: 136000, gaUsers: 5380, gaEngagedSessions: 3920, ahrefsDR: 39, ahrefsRefDomains: 179, semrushTraffic: 14700, semrushKeywords: 1245 },
      { period: 'M3', label: 'M3 · Wk 9', gscClicks: 4790, gscImpressions: 161000, gaUsers: 6410, gaEngagedSessions: 4690, ahrefsDR: 39, ahrefsRefDomains: 191, semrushTraffic: 16300, semrushKeywords: 1390 },
      { period: 'M3·W3', label: 'M3 · Wk 11', gscClicks: 5210, gscImpressions: 178000, gaUsers: 6940, gaEngagedSessions: 5080, ahrefsDR: 43, ahrefsRefDomains: 202, semrushTraffic: 17850, semrushKeywords: 1520 },
      { period: 'M4', label: 'M4 · Wk 13', gscClicks: 6390, gscImpressions: 205000, gaUsers: 8420, gaEngagedSessions: 6150, ahrefsDR: 45, ahrefsRefDomains: 213, semrushTraffic: 17400, semrushKeywords: 1670 },
      { period: 'M4·W3', label: 'M4 · Wk 15', gscClicks: 7420, gscImpressions: 229000, gaUsers: 9690, gaEngagedSessions: 7090, ahrefsDR: 45, ahrefsRefDomains: 221, semrushTraffic: 19900, semrushKeywords: 1810 },
      { period: 'M5', label: 'M5 · Wk 17', gscClicks: 8510, gscImpressions: 256000, gaUsers: 11120, gaEngagedSessions: 8140, ahrefsDR: 48, ahrefsRefDomains: 231, semrushTraffic: 21500, semrushKeywords: 1950 },
      { period: 'M5·W3', label: 'M5 · Wk 19', gscClicks: 9120, gscImpressions: 274000, gaUsers: 11890, gaEngagedSessions: 8690, ahrefsDR: 50, ahrefsRefDomains: 238, semrushTraffic: 22800, semrushKeywords: 2040 },
      { period: 'M6', label: 'M6 · Wk 21', gscClicks: 10240, gscImpressions: 298000, gaUsers: 13240, gaEngagedSessions: 9680, ahrefsDR: 50, ahrefsRefDomains: 243, semrushTraffic: 23900, semrushKeywords: 2120 },
      { period: 'M6·W3', label: 'M6 · Wk 24', gscClicks: 11180, gscImpressions: 319000, gaUsers: 14380, gaEngagedSessions: 10520, ahrefsDR: 52, ahrefsRefDomains: 248, semrushTraffic: 24800, semrushKeywords: 2190 },
    ],
  },
  {
    id: 'it-asset-saas',
    name: 'IT Asset Mgmt SaaS',
    title: 'Enterprise IT Asset Management SaaS — BOFU Clusters, Listicle PR & Growth',
    clientType: 'IT Assets SaaS (NDA)',
    duration: '7 Months',
    summary:
      'Grew qualified SaaS demos and comparison rankings for an IT Asset Management platform via high-authority listicle placements, IT operations keyword clusters, and clean technical architecture.',
    challenge:
      'Intense enterprise SaaS competition on commercial ITAM keywords with low referring-domain velocity on product comparison pages.',
    highlights: [
      { label: 'Trial Signups', value: '+78%' },
      { label: 'Backlinks Built', value: '85+' },
      { label: 'BOFU Top-10', value: '210+' },
    ],
    gscSummary: { clicks: '31.9K', impressions: '890K', avgCtr: '3.6%', avgPos: '8.7' },
    gaSummary: { users: '42.5K', sessions: '58.9K', engagementRate: '69.8%', keyEvents: '1,480' },
    ahrefsSummary: { dr: 'DR 27 → 45', refDomains: '164', backlinks: '980' },
    semrushSummary: { traffic: '19.2K/mo', keywords: '1,680', top10: '210+' },
    strategy: [
      'Mapped IT asset tracking, software license audit, and hardware lifecycle clusters against enterprise search intent.',
      'Built 85+ niche SaaS & IT ops editorial placements and free content collaborations across high-DR hubs.',
      'Authored structured AEO/GEO buyer comparisons cited in ChatGPT, Claude, and Perplexity IT software queries.',
      'Streamlined indexation with clean canonical hierarchies and server log crawl diagnostics.',
    ],
    results: [
      '78% lift in qualified trial & demo signups recorded in GA4.',
      '210+ commercial & alternative comparison keywords reached Google Page 1.',
      'Domain Rating strengthened from DR 27 to DR 45 across 164 clean referring domains.',
      '26% manual outreach reply rate on SaaS partnership and integration campaigns.',
    ],
    tools: ['Ahrefs', 'Semrush', 'Google Search Console', 'Google Analytics (GA4)', 'Vibe-Coded Link Trackers'],
    telemetry: [
      { period: 'M1', label: 'M1 · Wk 1', gscClicks: 1940, gscImpressions: 58000, gaUsers: 2620, gaEngagedSessions: 1840, ahrefsDR: 27, ahrefsRefDomains: 79, semrushTraffic: 8600, semrushKeywords: 590 },
      { period: 'M1·W3', label: 'M1 · Wk 3', gscClicks: 2290, gscImpressions: 69000, gaUsers: 3080, gaEngagedSessions: 2150, ahrefsDR: 27, ahrefsRefDomains: 85, semrushTraffic: 9200, semrushKeywords: 660 },
      { period: 'M2', label: 'M2 · Wk 6', gscClicks: 2840, gscImpressions: 84000, gaUsers: 3790, gaEngagedSessions: 2640, ahrefsDR: 30, ahrefsRefDomains: 94, semrushTraffic: 10400, semrushKeywords: 745 },
      { period: 'M2·W3', label: 'M2 · Wk 9', gscClicks: 3120, gscImpressions: 96000, gaUsers: 4180, gaEngagedSessions: 2920, ahrefsDR: 32, ahrefsRefDomains: 101, semrushTraffic: 10150, semrushKeywords: 840 },
      { period: 'M3', label: 'M3 · Wk 12', gscClicks: 3910, gscImpressions: 118000, gaUsers: 5190, gaEngagedSessions: 3630, ahrefsDR: 32, ahrefsRefDomains: 112, semrushTraffic: 11900, semrushKeywords: 960 },
      { period: 'M3·W3', label: 'M3 · Wk 15', gscClicks: 4680, gscImpressions: 134000, gaUsers: 6140, gaEngagedSessions: 4290, ahrefsDR: 35, ahrefsRefDomains: 121, semrushTraffic: 13200, semrushKeywords: 1090 },
      { period: 'M4', label: 'M4 · Wk 18', gscClicks: 5410, gscImpressions: 152000, gaUsers: 7080, gaEngagedSessions: 4950, ahrefsDR: 38, ahrefsRefDomains: 129, semrushTraffic: 14600, semrushKeywords: 1210 },
      { period: 'M4·W3', label: 'M4 · Wk 21', gscClicks: 5980, gscImpressions: 167000, gaUsers: 7810, gaEngagedSessions: 5460, ahrefsDR: 38, ahrefsRefDomains: 138, semrushTraffic: 14250, semrushKeywords: 1320 },
      { period: 'M5', label: 'M5 · Wk 23', gscClicks: 6820, gscImpressions: 184000, gaUsers: 8890, gaEngagedSessions: 6210, ahrefsDR: 41, ahrefsRefDomains: 147, semrushTraffic: 16400, semrushKeywords: 1440 },
      { period: 'M5·W3', label: 'M5 · Wk 25', gscClicks: 7390, gscImpressions: 199000, gaUsers: 9620, gaEngagedSessions: 6720, ahrefsDR: 43, ahrefsRefDomains: 154, semrushTraffic: 17500, semrushKeywords: 1530 },
      { period: 'M6', label: 'M6 · Wk 27', gscClicks: 8040, gscImpressions: 214000, gaUsers: 10450, gaEngagedSessions: 7300, ahrefsDR: 43, ahrefsRefDomains: 159, semrushTraffic: 18400, semrushKeywords: 1610 },
      { period: 'M6·W3', label: 'M6 · Wk 28', gscClicks: 8680, gscImpressions: 229000, gaUsers: 11240, gaEngagedSessions: 7850, ahrefsDR: 45, ahrefsRefDomains: 164, semrushTraffic: 19200, semrushKeywords: 1680 },
    ],
  },
  {
    id: 'ai-directory',
    name: 'AI Discovery Directory',
    title: 'Large-Scale AI Directory — Topical Clusters, Automation & AEO/GEO Growth',
    clientType: 'AI Directory (NDA)',
    duration: '6 Months',
    summary:
      'Scaled category & top-tier listicle visibility using automated content publication, topical keyword clusters, AEO/GEO answer-based semantic briefs for ChatGPT/Claude/Perplexity/Grok, and Core Web Vitals tuning.',
    challenge:
      'Rapidly expanding directory pages suffered from crawl waste, thin category templates, slow INP/LCP on heavy listings, and intense competition for high-intent AI tool keywords.',
    highlights: [
      { label: 'Organic Traffic', value: '+74%' },
      { label: 'Top-10 Keywords', value: '320+' },
      { label: 'Ref. Domains', value: '+95' },
    ],
    gscSummary: { clicks: '48.6K', impressions: '1.42M', avgCtr: '3.4%', avgPos: '9.8' },
    gaSummary: { users: '64.2K', sessions: '88.4K', engagementRate: '68.4%', keyEvents: '1,840' },
    ahrefsSummary: { dr: 'DR 31 → 49', refDomains: '215', backlinks: '1.4K' },
    semrushSummary: { traffic: '29.4K/mo', keywords: '2,840', top10: '320+' },
    strategy: [
      'Built automated content publication pipelines with structured CMS schemas and editorial QA.',
      'Mapped competitor keyword gaps into tightly interlinked AI category topical clusters.',
      'Supervised content writers using AEO/GEO answer-based semantic briefs for ChatGPT, Claude, Perplexity, and Grok citations.',
      'Partnered with developers on Core Web Vitals (LCP/CLS/INP) and server log file crawl-budget cleanup.',
    ],
    results: [
      '74% surge in organic clicks tracked in Google Search Console & GA4.',
      '320+ commercial AI-tool cluster keywords moved onto Page 1.',
      'Cut wasted bot crawls on parameterized URLs via log file directives.',
      'Secured 95+ niche-relevant SaaS & AI referring domains through manual outreach and free content collaborations.',
    ],
    tools: ['Google Search Console', 'Google Analytics (GA4)', 'Ahrefs', 'Semrush', 'Log File Analyzer'],
    telemetry: [
      { period: 'M1', label: 'M1 · Wk 1', gscClicks: 3120, gscImpressions: 96000, gaUsers: 4180, gaEngagedSessions: 3120, ahrefsDR: 31, ahrefsRefDomains: 120, semrushTraffic: 14200, semrushKeywords: 980 },
      { period: 'M1·W3', label: 'M1 · Wk 3', gscClicks: 3490, gscImpressions: 112000, gaUsers: 4610, gaEngagedSessions: 3490, ahrefsDR: 31, ahrefsRefDomains: 125, semrushTraffic: 13850, semrushKeywords: 1090 },
      { period: 'M2', label: 'M2 · Wk 5', gscClicks: 4280, gscImpressions: 138000, gaUsers: 5720, gaEngagedSessions: 4190, ahrefsDR: 33, ahrefsRefDomains: 134, semrushTraffic: 16100, semrushKeywords: 1260 },
      { period: 'M2·W3', label: 'M2 · Wk 7', gscClicks: 4120, gscImpressions: 146000, gaUsers: 5490, gaEngagedSessions: 4050, ahrefsDR: 35, ahrefsRefDomains: 133, semrushTraffic: 17400, semrushKeywords: 1410 },
      { period: 'M3', label: 'M3 · Wk 9', gscClicks: 5640, gscImpressions: 184000, gaUsers: 7340, gaEngagedSessions: 5280, ahrefsDR: 35, ahrefsRefDomains: 146, semrushTraffic: 18900, semrushKeywords: 1580 },
      { period: 'M3·W3', label: 'M3 · Wk 11', gscClicks: 6410, gscImpressions: 204000, gaUsers: 8120, gaEngagedSessions: 5910, ahrefsDR: 38, ahrefsRefDomains: 158, semrushTraffic: 18250, semrushKeywords: 1710 },
      { period: 'M4', label: 'M4 · Wk 13', gscClicks: 7920, gscImpressions: 249000, gaUsers: 9860, gaEngagedSessions: 7020, ahrefsDR: 38, ahrefsRefDomains: 169, semrushTraffic: 21400, semrushKeywords: 1960 },
      { period: 'M4·W3', label: 'M4 · Wk 15', gscClicks: 9150, gscImpressions: 271000, gaUsers: 11240, gaEngagedSessions: 8090, ahrefsDR: 42, ahrefsRefDomains: 177, semrushTraffic: 23800, semrushKeywords: 2180 },
      { period: 'M5', label: 'M5 · Wk 17', gscClicks: 10680, gscImpressions: 309000, gaUsers: 13150, gaEngagedSessions: 9380, ahrefsDR: 44, ahrefsRefDomains: 189, semrushTraffic: 25100, semrushKeywords: 2420 },
      { period: 'M5·W3', label: 'M5 · Wk 19', gscClicks: 11940, gscImpressions: 342000, gaUsers: 14420, gaEngagedSessions: 10280, ahrefsDR: 46, ahrefsRefDomains: 199, semrushTraffic: 26750, semrushKeywords: 2590 },
      { period: 'M6', label: 'M6 · Wk 21', gscClicks: 13180, gscImpressions: 368000, gaUsers: 15890, gaEngagedSessions: 11240, ahrefsDR: 48, ahrefsRefDomains: 208, semrushTraffic: 28100, semrushKeywords: 2730 },
      { period: 'M6·W3', label: 'M6 · Wk 24', gscClicks: 14200, gscImpressions: 387000, gaUsers: 17120, gaEngagedSessions: 12190, ahrefsDR: 49, ahrefsRefDomains: 215, semrushTraffic: 29400, semrushKeywords: 2840 },
    ],
  },
  {
    id: 'b2b-reviews-hub',
    name: 'Software Reviews Hub',
    title: 'B2B Software Comparison Platform — Listicles, LLM Citations & CWV',
    clientType: 'Reviews & Comparison SaaS (NDA)',
    duration: '6 Months',
    summary:
      'Expanded commercial category share for a B2B software comparison portal through structured comparison tables, free content collaborations, DR 85+ placements, and mobile Core Web Vitals fixes.',
    challenge:
      'High-converting buyer comparison categories stalled in positions 8–18 while mobile interaction latency held back conversion efficiency.',
    highlights: [
      { label: 'Conversions', value: '+66%' },
      { label: 'Top-10 Terms', value: '295+' },
      { label: 'Ref. Domains', value: '+72' },
    ],
    gscSummary: { clicks: '41.2K', impressions: '1.09M', avgCtr: '3.8%', avgPos: '7.9' },
    gaSummary: { users: '54.1K', sessions: '73.8K', engagementRate: '72.4%', keyEvents: '1,910' },
    ahrefsSummary: { dr: 'DR 38 → 54', refDomains: '292', backlinks: '1.9K' },
    semrushSummary: { traffic: '33.6K/mo', keywords: '2,540', top10: '295+' },
    strategy: [
      'Upgraded high-value category pages with entity-dense pricing tables, pros/cons matrices, and FAQ schema.',
      'Secured co-marketing editorial placements and reciprocal resource collaborations across HR and SaaS hubs.',
      'Tracked anchor diversity and free placement velocity via vibe-coded outreach trackers.',
      'Tuned mobile LCP and script hydration alongside engineers to push CWV into green.',
    ],
    results: [
      '66% lift in affiliate & partner click-out Key Events inside Google Analytics (GA4).',
      '295+ high-intent buyer comparison queries moved into the top 10.',
      'Domain Rating increased from DR 38 to DR 54 with 72 fresh SaaS referring domains.',
      'Repeated visibility in Perplexity, ChatGPT, and Claude B2B tool recommendations.',
    ],
    tools: ['Google Search Console', 'Google Analytics (GA4)', 'Ahrefs', 'Semrush', 'PageSpeed / CWV'],
    telemetry: [
      { period: 'M1', label: 'M1 · Wk 1', gscClicks: 3650, gscImpressions: 102000, gaUsers: 4820, gaEngagedSessions: 3490, ahrefsDR: 38, ahrefsRefDomains: 220, semrushTraffic: 18400, semrushKeywords: 1320 },
      { period: 'M1·W3', label: 'M1 · Wk 3', gscClicks: 4010, gscImpressions: 116000, gaUsers: 5290, gaEngagedSessions: 3840, ahrefsDR: 40, ahrefsRefDomains: 226, semrushTraffic: 19200, semrushKeywords: 1440 },
      { period: 'M2', label: 'M2 · Wk 5', gscClicks: 4680, gscImpressions: 134000, gaUsers: 6140, gaEngagedSessions: 4460, ahrefsDR: 40, ahrefsRefDomains: 235, semrushTraffic: 20900, semrushKeywords: 1580 },
      { period: 'M2·W3', label: 'M2 · Wk 7', gscClicks: 5120, gscImpressions: 148000, gaUsers: 6710, gaEngagedSessions: 4880, ahrefsDR: 43, ahrefsRefDomains: 234, semrushTraffic: 20400, semrushKeywords: 1690 },
      { period: 'M3', label: 'M3 · Wk 9', gscClicks: 5890, gscImpressions: 168000, gaUsers: 7690, gaEngagedSessions: 5580, ahrefsDR: 45, ahrefsRefDomains: 247, semrushTraffic: 23100, semrushKeywords: 1830 },
      { period: 'M3·W3', label: 'M3 · Wk 11', gscClicks: 6640, gscImpressions: 184000, gaUsers: 8620, gaEngagedSessions: 6250, ahrefsDR: 45, ahrefsRefDomains: 256, semrushTraffic: 24900, semrushKeywords: 1960 },
      { period: 'M4', label: 'M4 · Wk 13', gscClicks: 7420, gscImpressions: 201000, gaUsers: 9640, gaEngagedSessions: 6990, ahrefsDR: 48, ahrefsRefDomains: 263, semrushTraffic: 26800, semrushKeywords: 2090 },
      { period: 'M4·W3', label: 'M4 · Wk 15', gscClicks: 8190, gscImpressions: 218000, gaUsers: 10610, gaEngagedSessions: 7690, ahrefsDR: 50, ahrefsRefDomains: 270, semrushTraffic: 28200, semrushKeywords: 2210 },
      { period: 'M5', label: 'M5 · Wk 17', gscClicks: 9120, gscImpressions: 239000, gaUsers: 11790, gaEngagedSessions: 8550, ahrefsDR: 50, ahrefsRefDomains: 278, semrushTraffic: 29900, semrushKeywords: 2320 },
      { period: 'M5·W3', label: 'M5 · Wk 19', gscClicks: 9840, gscImpressions: 252000, gaUsers: 12710, gaEngagedSessions: 9220, ahrefsDR: 52, ahrefsRefDomains: 283, semrushTraffic: 31400, semrushKeywords: 2410 },
      { period: 'M6', label: 'M6 · Wk 21', gscClicks: 10690, gscImpressions: 268000, gaUsers: 13780, gaEngagedSessions: 9990, ahrefsDR: 53, ahrefsRefDomains: 288, semrushTraffic: 32600, semrushKeywords: 2480 },
      { period: 'M6·W3', label: 'M6 · Wk 24', gscClicks: 11420, gscImpressions: 281000, gaUsers: 14680, gaEngagedSessions: 10640, ahrefsDR: 54, ahrefsRefDomains: 292, semrushTraffic: 33600, semrushKeywords: 2540 },
    ],
  },
  {
    id: 'publishing-network',
    name: 'Content & Tool Sites',
    title: 'Editorial & Tool Properties — Automated Publishing, CWV & Log Analysis',
    clientType: 'Multi-Site Portfolio (NDA)',
    duration: '8 Months',
    summary:
      'Operated end-to-end SEO across multiple content and utility web properties: automated content publication, topical cluster architecture, dev-side Core Web Vitals fixes, and semantic AEO/GEO listicles.',
    challenge:
      'Growing web properties needed scalable publishing velocity without sacrificing indexation hygiene, server crawl efficiency, or topical depth.',
    highlights: [
      { label: 'Organic Growth', value: '+82%' },
      { label: 'Core Web Vitals', value: '98/100' },
      { label: 'Cluster Pages', value: '180+' },
    ],
    gscSummary: { clicks: '36.2K', impressions: '980K', avgCtr: '3.7%', avgPos: '8.9' },
    gaSummary: { users: '49.6K', sessions: '67.1K', engagementRate: '71.2%', keyEvents: '1,390' },
    ahrefsSummary: { dr: 'DR 18 → 41', refDomains: '148', backlinks: '890' },
    semrushSummary: { traffic: '21.8K/mo', keywords: '1,960', top10: '240+' },
    strategy: [
      'Designed automated content publication workflows and internal-linking matrices across topical clusters.',
      'Ran competitor content & keyword audits to prioritize winnable commercial keywords and listicle angles.',
      'Guided writers with answer-based AEO/GEO semantic frameworks for LLM and search rankings.',
      'Analyzed server log files and worked with developers to pass all Core Web Vitals thresholds.',
    ],
    results: [
      '82% organic traffic expansion across primary content sites within 8 months.',
      '180+ answer-based cluster articles indexed cleanly with zero orphan pages.',
      'Passed Core Web Vitals across mobile and desktop (LCP under 1.6s).',
      'Tracked all free links, link exchanges, and collaborations inside vibe-coded link tracking tools.',
    ],
    tools: ['Google Search Console', 'Google Analytics (GA4)', 'Ahrefs', 'Semrush', 'Log File Analyzer'],
    telemetry: [
      { period: 'M1', label: 'M1 · Wk 1', gscClicks: 1850, gscImpressions: 59000, gaUsers: 2490, gaEngagedSessions: 1810, ahrefsDR: 18, ahrefsRefDomains: 42, semrushTraffic: 8900, semrushKeywords: 510 },
      { period: 'M1·W3', label: 'M1 · Wk 4', gscClicks: 2140, gscImpressions: 71000, gaUsers: 2880, gaEngagedSessions: 2140, ahrefsDR: 19, ahrefsRefDomains: 49, semrushTraffic: 9450, semrushKeywords: 615 },
      { period: 'M2', label: 'M2 · Wk 7', gscClicks: 2780, gscImpressions: 92000, gaUsers: 3710, gaEngagedSessions: 2680, ahrefsDR: 22, ahrefsRefDomains: 61, semrushTraffic: 11200, semrushKeywords: 760 },
      { period: 'M2·W3', label: 'M2 · Wk 10', gscClicks: 3420, gscImpressions: 114000, gaUsers: 4540, gaEngagedSessions: 3290, ahrefsDR: 22, ahrefsRefDomains: 70, semrushTraffic: 12100, semrushKeywords: 890 },
      { period: 'M3', label: 'M3 · Wk 13', gscClicks: 4290, gscImpressions: 138000, gaUsers: 5620, gaEngagedSessions: 4120, ahrefsDR: 27, ahrefsRefDomains: 84, semrushTraffic: 13900, semrushKeywords: 1050 },
      { period: 'M3·W3', label: 'M3 · Wk 16', gscClicks: 4910, gscImpressions: 152000, gaUsers: 6410, gaEngagedSessions: 4680, ahrefsDR: 29, ahrefsRefDomains: 92, semrushTraffic: 13650, semrushKeywords: 1180 },
      { period: 'M4', label: 'M4 · Wk 19', gscClicks: 6340, gscImpressions: 179000, gaUsers: 8190, gaEngagedSessions: 5980, ahrefsDR: 32, ahrefsRefDomains: 106, semrushTraffic: 16500, semrushKeywords: 1340 },
      { period: 'M4·W3', label: 'M4 · Wk 22', gscClicks: 7520, gscImpressions: 201000, gaUsers: 9640, gaEngagedSessions: 7040, ahrefsDR: 35, ahrefsRefDomains: 118, semrushTraffic: 17900, semrushKeywords: 1510 },
      { period: 'M5', label: 'M5 · Wk 25', gscClicks: 9100, gscImpressions: 228000, gaUsers: 11480, gaEngagedSessions: 8390, ahrefsDR: 37, ahrefsRefDomains: 129, semrushTraffic: 19200, semrushKeywords: 1680 },
      { period: 'M5·W3', label: 'M5 · Wk 28', gscClicks: 9840, gscImpressions: 251000, gaUsers: 12390, gaEngagedSessions: 9020, ahrefsDR: 39, ahrefsRefDomains: 138, semrushTraffic: 20400, semrushKeywords: 1810 },
      { period: 'M6', label: 'M6 · Wk 30', gscClicks: 10890, gscImpressions: 269000, gaUsers: 13620, gaEngagedSessions: 9890, ahrefsDR: 39, ahrefsRefDomains: 143, semrushTraffic: 21100, semrushKeywords: 1890 },
      { period: 'M6·W3', label: 'M6 · Wk 32', gscClicks: 11700, gscImpressions: 283000, gaUsers: 14580, gaEngagedSessions: 10610, ahrefsDR: 41, ahrefsRefDomains: 148, semrushTraffic: 21800, semrushKeywords: 1960 },
    ],
  },
  {
    id: 'enterprise-services',
    name: 'Enterprise Tech & Fleet',
    title: 'Multi-Region Service Platform — Technical CWV, Log Files & Niche Authority',
    clientType: 'Enterprise B2B Services (NDA)',
    duration: '5 Months',
    summary:
      'Fixed Core Web Vitals and crawl traps alongside dev teams, launched programmatic topical clusters, and earned authoritative B2B industry links.',
    challenge:
      'Hundreds of service & corridor pages failed Core Web Vitals on mobile, lacked semantic answer structure, and suffered from uneven Googlebot crawl distribution.',
    highlights: [
      { label: 'Organic Leads', value: '+59%' },
      { label: 'LCP Speed', value: '1.4s' },
      { label: 'Indexed Pages', value: '140+' },
    ],
    gscSummary: { clicks: '19.8K', impressions: '540K', avgCtr: '3.6%', avgPos: '11.4' },
    gaSummary: { users: '26.4K', sessions: '34.9K', engagementRate: '63.8%', keyEvents: '890' },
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
    tools: ['Google Search Console', 'Google Analytics (GA4)', 'Log File Analyzer', 'Ahrefs', 'Semrush'],
    telemetry: [
      { period: 'M1', label: 'M1 · Wk 1', gscClicks: 1800, gscImpressions: 52000, gaUsers: 2410, gaEngagedSessions: 1540, ahrefsDR: 19, ahrefsRefDomains: 38, semrushTraffic: 6900, semrushKeywords: 420 },
      { period: 'M1·W3', label: 'M1 · Wk 3', gscClicks: 2040, gscImpressions: 61000, gaUsers: 2720, gaEngagedSessions: 1750, ahrefsDR: 21, ahrefsRefDomains: 44, semrushTraffic: 7350, semrushKeywords: 475 },
      { period: 'M2', label: 'M2 · Wk 5', gscClicks: 2400, gscImpressions: 71000, gaUsers: 3180, gaEngagedSessions: 2040, ahrefsDR: 23, ahrefsRefDomains: 51, semrushTraffic: 8100, semrushKeywords: 540 },
      { period: 'M2·W3', label: 'M2 · Wk 7', gscClicks: 2810, gscImpressions: 82000, gaUsers: 3710, gaEngagedSessions: 2380, ahrefsDR: 23, ahrefsRefDomains: 58, semrushTraffic: 8550, semrushKeywords: 605 },
      { period: 'M3', label: 'M3 · Wk 9', gscClicks: 3300, gscImpressions: 94000, gaUsers: 4320, gaEngagedSessions: 2790, ahrefsDR: 27, ahrefsRefDomains: 65, semrushTraffic: 9400, semrushKeywords: 670 },
      { period: 'M3·W3', label: 'M3 · Wk 11', gscClicks: 3890, gscImpressions: 108000, gaUsers: 5060, gaEngagedSessions: 3260, ahrefsDR: 29, ahrefsRefDomains: 71, semrushTraffic: 9850, semrushKeywords: 745 },
      { period: 'M4', label: 'M4 · Wk 14', gscClicks: 4500, gscImpressions: 121000, gaUsers: 5840, gaEngagedSessions: 3780, ahrefsDR: 32, ahrefsRefDomains: 79, semrushTraffic: 10900, semrushKeywords: 830 },
      { period: 'M4·W3', label: 'M4 · Wk 17', gscClicks: 5120, gscImpressions: 134000, gaUsers: 6620, gaEngagedSessions: 4290, ahrefsDR: 34, ahrefsRefDomains: 87, semrushTraffic: 11750, semrushKeywords: 910 },
      { period: 'M5', label: 'M5 · Wk 20', gscClicks: 5800, gscImpressions: 148000, gaUsers: 7490, gaEngagedSessions: 4860, ahrefsDR: 36, ahrefsRefDomains: 94, semrushTraffic: 12500, semrushKeywords: 980 },
    ],
  },
];
