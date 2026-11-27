import { useState, useMemo, lazy, Suspense } from 'react';
import { ArrowRight, Check, Mail, Facebook, Instagram, Linkedin, Star, Search, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  BRAND,
  SERVICES,
  RESULTS_STATS,
  PLACEMENT_PROFILES,
  TESTIMONIALS,
  FAQS,
  CASE_STUDIES,
} from '@/src/constants';
import Button from '@/src/components/Button';
import GlassCard from '@/src/components/GlassCard';
import SectionHeading from '@/src/components/SectionHeading';
import Robot3DViewer from '@/src/components/Robot3DViewer';
import CertifiedMarquee from '@/src/components/CertifiedMarquee';
import ScrollReveal from '@/src/components/ScrollReveal';
import { cn } from '@/src/lib/utils';

const CaseStudyAnalyticsPanel = lazy(() => import('@/src/components/CaseStudyAnalyticsPanel'));

const HERO_BULLETS = [
  'White-hat manual outreach, DR 90+ editorial placements, top-tier listicles & free content collaborations',
  'Full SEO content strategy & keyword research built for topical clusters and commercial intent',
  'AEO, GEO & LLM optimization to rank across ChatGPT, Claude, Perplexity, and Grok',
  'Custom vibe-coded tools to track off-page links, link exchanges, free links & content collaborations',
  'Technical Core Web Vitals optimization, dev-side SEO fixes & server log file analysis',
];

const DR_BADGE_COLORS: Record<string, string> = {
  'DR 9': 'bg-sky-50 text-sky-700 border-sky-200/80',
  'DR 8': 'bg-indigo-50 text-indigo-700 border-indigo-200/80',
  'DR 7': 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
  'DR 6': 'bg-amber-50 text-amber-700 border-amber-200/80',
};

function getDrBadgeStyle(dr: string): string {
  const prefix = dr.slice(0, 4);
  return DR_BADGE_COLORS[prefix] ?? 'bg-slate-100 text-slate-700 border-slate-200';
}

export default function Home() {
  const [showAllPlacements, setShowAllPlacements] = useState(false);
  const [placementSearch, setPlacementSearch] = useState('');
  const [activeStudyId, setActiveStudyId] = useState(CASE_STUDIES[0].id);

  const visiblePlacements = useMemo(() => {
    const query = placementSearch.trim().toLowerCase();
    if (query) {
      return PLACEMENT_PROFILES.filter(
        (item) =>
          item.label.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query) ||
          item.linkType.toLowerCase().includes(query)
      );
    }
    return showAllPlacements ? PLACEMENT_PROFILES : PLACEMENT_PROFILES.slice(0, 18);
  }, [showAllPlacements, placementSearch]);

  const activeStudy = useMemo(
    () => CASE_STUDIES.find((study) => study.id === activeStudyId) ?? CASE_STUDIES[0],
    [activeStudyId]
  );

  return (
    <div className="bg-white space-y-16 sm:space-y-22 md:space-y-28 pb-16 sm:pb-24">
      {/* Hero Section: Left SEO Specialist & Off-Page Expert | Right Clean 3D Robot */}
      <section className="relative bg-white pt-2 pb-4 sm:pt-4 sm:pb-8 lg:pt-6 lg:pb-12 overflow-x-clip">
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-6 items-start">
            {/* Left Column */}
            <div className="lg:col-span-5 pt-1 sm:pt-2 lg:pt-7 space-y-5 sm:space-y-6">
              <div className="space-y-3">
                <h1 className="text-[28px] sm:text-4xl lg:text-[42px] font-bold text-slate-950 leading-[1.12] tracking-tight">
                  SEO Specialist &amp; <span className="whitespace-nowrap">Off-Page</span> Expert
                </h1>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-md">
                  SEO content, keyword research, DR 90+ editorial placements, and AEO/GEO optimization built to rank across Google Search, ChatGPT, Claude, Perplexity, and Grok.
                </p>
              </div>

              <ul className="space-y-2 sm:space-y-2.5 max-w-md">
                {HERO_BULLETS.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                    <Check className="w-4 h-4 text-slate-950 shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link to="/contact" className="w-full sm:w-auto">
                  <Button size="md" className="w-full sm:w-auto">
                    Book a Strategy Call <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
              </div>

              {/* Icon-only email & social redirect row */}
              <div className="flex items-center gap-2.5 pt-1 sm:pt-2">
                <a
                  href={`mailto:${BRAND.email}`}
                  aria-label="Send email"
                  title="Send email"
                  className="social-icon"
                >
                  <Mail className="w-4 h-4" />
                </a>
                <a
                  href="https://www.facebook.com/zunnorainrajpoot7"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="social-icon"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href="https://www.instagram.com/zunnorainrajpoot7/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="social-icon"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={BRAND.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="social-icon"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right Column: Clean 3D Robot */}
            <div className="lg:col-span-7 flex items-start justify-center lg:justify-end overflow-visible -mt-1 lg:-mt-6">
              <div className="w-full max-w-[680px] lg:max-w-none overflow-visible">
                <Robot3DViewer className="w-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Brand Marquee + Practical Courses */}
      <CertifiedMarquee />

      {/* Core Expertise */}
      <section className="container mx-auto px-4 sm:px-6 max-w-6xl">
        <SectionHeading
          subtitle="Full-Stack SEO"
          title="Core On-Page, Off-Page & Technical SEO Services"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {SERVICES.slice(0, 6).map((service, idx) => (
            <ScrollReveal key={service.id} delay={(idx % 3) * 0.06}>
              <GlassCard className="h-full">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-slate-950 text-white flex items-center justify-center mb-4 sm:mb-5 shadow-xs">
                  <service.icon className="w-5 h-5" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-950 mb-2 sm:mb-2.5">{service.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4 sm:mb-5">{service.description}</p>
                <ul className="space-y-1.5 sm:space-y-2 border-t border-slate-100/90 pt-3.5 sm:pt-4">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center text-xs font-medium text-slate-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-900 mr-2.5 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </ScrollReveal>
          ))}
        </div>
        <ScrollReveal delay={0.08} className="text-center mt-8 sm:mt-10">
          <Link to="/services">
            <Button variant="outline">
              Explore All Services <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </ScrollReveal>
      </section>

      {/* Results Snapshot */}
      <section className="py-4 sm:py-10">
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
          <SectionHeading subtitle="Track Record" title="Measured Campaign Results" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
            {RESULTS_STATS.map((stat, index) => (
              <ScrollReveal key={index} delay={(index % 2) * 0.06} variant="scale">
                <GlassCard className="text-center py-6 sm:py-8 px-3 sm:px-6 space-y-1.5 sm:space-y-2 h-full">
                  <div className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-slate-950">
                    {stat.value}
                  </div>
                  <div className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-slate-900">
                    {stat.label}
                  </div>
                  <p className="text-slate-500 text-[11px] sm:text-xs">{stat.subtext}</p>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Authority Link Placements — NDA-Protected Niche & DR Tiers */}
      <section className="container mx-auto px-4 sm:px-6 max-w-6xl">
        <SectionHeading
          subtitle="200+ Partners · 500+ Quality Placements"
          title="Authority Placement Tiers & Niches"
        />

        <ScrollReveal className="flex items-center justify-center gap-2 text-xs text-slate-500 -mt-5 sm:-mt-6 mb-6 sm:mb-7 text-center">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Client &amp; partner domains kept confidential under NDA.</span>
        </ScrollReveal>

        {showAllPlacements && (
          <ScrollReveal className="max-w-md mx-auto mb-5 sm:mb-6 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={placementSearch}
              onChange={(e) => setPlacementSearch(e.target.value)}
              placeholder="Filter across 500+ placements by niche or DR..."
              className="w-full rounded-full liquid-glass pl-10 pr-4 py-2.5 text-base sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/15"
            />
          </ScrollReveal>
        )}

        <div className="relative">
          <div
            className={cn(
              'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-3.5 transition-all duration-300',
              !showAllPlacements && 'max-h-[260px] overflow-hidden'
            )}
          >
            {visiblePlacements.map((item, idx) => (
              <ScrollReveal key={item.label} delay={(idx % 3) * 0.05}>
                <div className="liquid-glass rounded-2xl px-3.5 sm:px-4 py-3 sm:py-3.5 flex items-center justify-between gap-2.5 sm:gap-3 hover:-translate-y-0.5 transition-all duration-200">
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                      {item.label}
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">{item.linkType}</div>
                  </div>
                  <span
                    className={cn(
                      'shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-bold',
                      getDrBadgeStyle(item.dr)
                    )}
                  >
                    {item.dr}
                  </span>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {!showAllPlacements && (
            <button
              type="button"
              onClick={() => setShowAllPlacements(true)}
              aria-label="Reveal remaining placement categories"
              className="group absolute inset-x-0 bottom-0 h-24 sm:h-28 bg-gradient-to-t from-white via-white/92 to-transparent flex items-end justify-center pb-2 cursor-pointer"
            >
              <span className="text-xs font-semibold text-slate-500 group-hover:text-slate-950 transition-colors">
                Click to reveal more placement niches ↓
              </span>
            </button>
          )}
        </div>

        {showAllPlacements && (
          <ScrollReveal className="flex flex-wrap items-center justify-center gap-3 mt-7 sm:mt-8">
            <Button
              variant="secondary"
              onClick={() => {
                setShowAllPlacements(false);
                setPlacementSearch('');
              }}
            >
              Show Less
            </Button>
            <Link to="/results">
              <Button variant="outline">
                Full Placement Breakdown <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </ScrollReveal>
        )}
      </section>

      {/* Featured Case Studies with GSC, GA4, Ahrefs & Semrush Views */}
      <section className="container mx-auto px-4 sm:px-6 max-w-6xl">
        <SectionHeading
          subtitle="Case Studies"
          title="Multi-Platform SEO Campaign Case Studies"
        />

        <ScrollReveal className="flex flex-wrap justify-center gap-1.5 sm:gap-2 mb-6 sm:mb-8">
          {CASE_STUDIES.map((study) => (
            <button
              key={study.id}
              type="button"
              onClick={() => setActiveStudyId(study.id)}
              className={cn(
                'px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-semibold transition-all duration-200 cursor-pointer',
                activeStudyId === study.id
                  ? 'bg-slate-950 text-white shadow-sm'
                  : 'liquid-glass text-slate-700 hover:text-slate-950'
              )}
            >
              {study.name}
            </button>
          ))}
        </ScrollReveal>

        <ScrollReveal variant="scale">
          <GlassCard className="p-0 sm:p-0 overflow-hidden" hover={false}>
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 p-5 sm:p-8 md:p-10 space-y-5 sm:space-y-6">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-3 py-1 rounded-full bg-slate-100/90 text-slate-800 text-[11px] sm:text-xs font-semibold uppercase tracking-wider">
                    {activeStudy.clientType}
                  </span>
                  <span className="text-xs font-mono text-slate-500">{activeStudy.duration}</span>
                </div>

                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-950 leading-snug">
                  {activeStudy.title}
                </h3>

                <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                  {activeStudy.summary}
                </p>

                <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-2 border-t border-slate-100">
                  {activeStudy.highlights.map((item) => (
                    <div key={item.label}>
                      <div className="text-lg sm:text-xl md:text-2xl font-bold text-slate-950">{item.value}</div>
                      <div className="text-[10px] sm:text-[11px] text-slate-500 uppercase tracking-wider font-semibold mt-0.5 leading-tight">
                        {item.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-1 sm:pt-2">
                  <Link to="/case-studies" className="block sm:inline-block">
                    <Button className="w-full sm:w-auto">
                      Inspect Full Case Studies <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7 bg-slate-50/50 border-t lg:border-t-0 lg:border-l border-slate-200/60 p-4 sm:p-6 md:p-8 flex items-center min-h-[340px]">
                <Suspense
                  fallback={
                    <div className="w-full h-[260px] flex items-center justify-center">
                      <div className="w-6 h-6 rounded-full border-2 border-slate-200 border-t-slate-900 animate-spin" />
                    </div>
                  }
                >
                  <CaseStudyAnalyticsPanel study={activeStudy} layout="tabs" />
                </Suspense>
              </div>
            </div>
          </GlassCard>
        </ScrollReveal>
      </section>

      {/* Testimonials */}
      <section className="container mx-auto px-4 sm:px-6 max-w-6xl">
        <SectionHeading subtitle="Partner Feedback" title="What Teams Say" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {TESTIMONIALS.map((t, i) => (
            <ScrollReveal key={i} delay={i * 0.08}>
              <GlassCard className="flex flex-col justify-between h-full">
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex gap-1 text-amber-500">
                    {[...Array(5)].map((_, starIdx) => (
                      <Star key={starIdx} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">&ldquo;{t.content}&rdquo;</p>
                </div>
                <div className="mt-5 sm:mt-6 pt-4 sm:pt-5 border-t border-slate-100 flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-slate-950 text-white flex items-center justify-center text-sm font-bold shrink-0">
                    {t.name.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-slate-950">{t.name}</div>
                    <div className="text-xs text-slate-500 truncate">
                      {t.role} · {t.company}
                    </div>
                  </div>
                </div>
              </GlassCard>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="container mx-auto px-4 sm:px-6 max-w-3xl">
        <SectionHeading subtitle="FAQ" title="Common Questions" />
        <div className="space-y-3">
          {FAQS.map((faq, i) => (
            <ScrollReveal key={i} delay={i * 0.05}>
              <GlassCard hover={false} className="p-0 sm:p-0 overflow-hidden">
                <details className="group">
                  <summary className="p-4 sm:p-5 flex items-center justify-between cursor-pointer list-none">
                    <span className="text-sm sm:text-base font-semibold text-slate-950 pr-4">{faq.question}</span>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-open:rotate-90 transition-transform shrink-0" />
                  </summary>
                  <div className="px-4 sm:px-5 pb-4 sm:pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3.5">
                    {faq.answer}
                  </div>
                </details>
              </GlassCard>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="container mx-auto px-4 sm:px-6 max-w-6xl">
        <ScrollReveal variant="scale">
          <GlassCard hover={false} className="py-10 sm:py-14 px-5 sm:px-8 md:px-12 text-center space-y-4 sm:space-y-5">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-950">
              Ready to Scale On-Page, Technical &amp; Off-Page SEO?
            </h2>
            <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto">
              Let&apos;s discuss DR 90+ placements, listicle collaborations, Core Web Vitals, and AEO/GEO growth across search and AI engines.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link to="/contact" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto">Book a Strategy Call</Button>
              </Link>
              <a href={`mailto:${BRAND.email}`} aria-label="Send an email" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  <Mail className="w-4 h-4 mr-2" /> Send an Email
                </Button>
              </a>
            </div>
          </GlassCard>
        </ScrollReveal>
      </section>
    </div>
  );
}
