import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, Mail, Facebook, Instagram, Linkedin, Star, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BRAND, SERVICES, RESULTS_STATS, PLACEMENTS, TESTIMONIALS, FAQS, CASE_STUDIES } from '@/src/constants';
import Button from '@/src/components/Button';
import GlassCard from '@/src/components/GlassCard';
import SectionHeading from '@/src/components/SectionHeading';
import Robot3DViewer from '@/src/components/Robot3DViewer';
import CaseStudyAnalyticsPanel from '@/src/components/CaseStudyAnalyticsPanel';
import { cn } from '@/src/lib/utils';

const HERO_BULLETS = [
  'On-Page & Off-Page SEO: topical keyword clusters, competitor audits & DR 50+ outreach',
  'AEO & GEO optimization: answer-based semantic content created with content writers',
  'Technical dev-side support: Core Web Vitals optimization & server log file analysis',
  'Automated content publication pipelines with Ahrefs, Semrush & Search Console tracking',
];

export default function Home() {
  const [showAllPlacements, setShowAllPlacements] = useState(false);
  const [placementSearch, setPlacementSearch] = useState('');
  const [activeStudyId, setActiveStudyId] = useState(CASE_STUDIES[0].id);

  const visiblePlacements = useMemo(() => {
    const query = placementSearch.trim().toLowerCase();
    if (query) {
      return PLACEMENTS.filter((domain) => domain.toLowerCase().includes(query));
    }
    return showAllPlacements ? PLACEMENTS : PLACEMENTS.slice(0, 24);
  }, [showAllPlacements, placementSearch]);

  const activeStudy = useMemo(
    () => CASE_STUDIES.find((study) => study.id === activeStudyId) ?? CASE_STUDIES[0],
    [activeStudyId]
  );

  return (
    <div className="bg-white space-y-24 md:space-y-28 pb-24">
      {/* Hero Section: Left SEO Specialist & Off-Page Expert | Right Clean 3D Robot */}
      <section className="relative bg-white pt-4 pb-10 lg:pt-6 lg:pb-14 overflow-x-clip">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-start">
            {/* Left Column: Aligned horizontally with Robot's head */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-5 pt-2 lg:pt-2 space-y-6"
            >
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                  {BRAND.name} · On-Page, Off-Page &amp; Technical SEO
                </p>
                <h1 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-slate-950 leading-[1.12] tracking-tight">
                  SEO Specialist &amp; <span className="whitespace-nowrap">Off-Page</span> Expert
                </h1>
                <p className="text-base text-slate-600 leading-relaxed max-w-md">
                  Full-stack SEO for SaaS, AI tools, and in-house web properties — combining white-hat link building, topical clusters, AEO/GEO content, and technical performance.
                </p>
              </div>

              <ul className="space-y-2.5 max-w-md">
                {HERO_BULLETS.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                    <Check className="w-4 h-4 text-slate-950 shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link to="/contact">
                  <Button size="md">
                    Book a Strategy Call <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
                <Link to="/case-studies">
                  <Button variant="outline" size="md">
                    Case Studies
                  </Button>
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-100 max-w-md">
                <a
                  href={`mailto:${BRAND.email}`}
                  className="text-xs font-medium text-slate-600 hover:text-slate-950 transition-colors inline-flex items-center gap-1.5 mr-2"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{BRAND.email}</span>
                </a>
                <div className="flex items-center gap-2">
                  <a
                    href="https://www.facebook.com/zunnorainrajpoot7"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Facebook"
                    className="social-icon !w-8 !h-8"
                  >
                    <Facebook className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="https://www.instagram.com/zunnorainrajpoot7/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="social-icon !w-8 !h-8"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={BRAND.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="social-icon !w-8 !h-8"
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Clean 3D Robot with full room to extend arms & move */}
            <div className="lg:col-span-7 flex items-start justify-center lg:justify-end overflow-visible -mt-2 lg:-mt-6">
              <div className="w-full max-w-[680px] lg:max-w-none overflow-visible">
                <Robot3DViewer className="w-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Strip */}
      <section className="container mx-auto px-6 max-w-6xl">
        <div className="border-y border-slate-200/80 py-10">
          <p className="text-center text-slate-400 text-xs font-semibold uppercase tracking-[0.22em] mb-7">
            Certified &amp; Trained With
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-14">
            {['Semrush', 'Coursera', 'HubSpot', 'AIChief', 'Ahrefs'].map((brand) => (
              <span
                key={brand}
                className="text-lg md:text-xl font-display font-bold text-slate-800 tracking-tight"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Core Expertise: On-Page, Off-Page, Technical & AEO/GEO */}
      <section className="container mx-auto px-6 max-w-6xl">
        <SectionHeading
          subtitle="Full-Stack SEO"
          title="Core On-Page, Off-Page & Technical SEO Services"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.slice(0, 6).map((service, index) => (
            <GlassCard key={service.id} delay={index * 0.05}>
              <div className="w-11 h-11 rounded-xl bg-slate-950 text-white flex items-center justify-center mb-5">
                <service.icon className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-950 mb-2.5">{service.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-5">{service.description}</p>
              <ul className="space-y-2 border-t border-slate-100 pt-4">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-xs font-medium text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-900 mr-2.5" />
                    {feature}
                  </li>
                ))}
              </ul>
            </GlassCard>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link to="/services">
            <Button variant="outline">
              Explore All Services <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Results Snapshot */}
      <section className="bg-slate-50/70 border-y border-slate-200/70 py-16">
        <div className="container mx-auto px-6 max-w-6xl">
          <SectionHeading subtitle="Track Record" title="Measured Campaign Results" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {RESULTS_STATS.map((stat, index) => (
              <div
                key={index}
                className="bg-white border border-slate-200/80 rounded-2xl p-6 text-center space-y-2 shadow-2xs"
              >
                <div className="text-4xl md:text-5xl font-display font-bold text-slate-950">
                  {stat.value}
                </div>
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-900">
                  {stat.label}
                </div>
                <p className="text-slate-500 text-xs">{stat.subtext}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Link Placements (200+ Sites) */}
      <section className="container mx-auto px-6 max-w-6xl">
        <SectionHeading
          subtitle={`Authority · ${PLACEMENTS.length} Verified Sites`}
          title="Selected Link Placements"
        />

        {showAllPlacements && (
          <div className="max-w-md mx-auto mb-6 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={placementSearch}
              onChange={(e) => setPlacementSearch(e.target.value)}
              placeholder={`Search across ${PLACEMENTS.length} placements...`}
              className="w-full rounded-full border border-slate-200 bg-slate-50 pl-10 pr-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-slate-950"
            />
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {visiblePlacements.map((domain) => (
            <div
              key={domain}
              className="bg-white border border-slate-200/80 px-3 py-3 rounded-xl flex items-center justify-center text-center text-xs font-semibold text-slate-700 hover:border-slate-950 hover:text-slate-950 transition-colors"
            >
              {domain}
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 mt-10">
          <Button
            variant="secondary"
            onClick={() => {
              setShowAllPlacements((prev) => !prev);
              setPlacementSearch('');
            }}
          >
            {showAllPlacements
              ? 'Show Compact Grid (24)'
              : `View All ${PLACEMENTS.length} Placements`}
          </Button>
          <Link to="/results">
            <Button variant="outline">
              Full Placements Directory <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Featured Case Studies with GSC, Ahrefs & Semrush Views */}
      <section className="container mx-auto px-6 max-w-6xl">
        <SectionHeading
          subtitle="Case Studies"
          title="AIChief, In-House Sites & Client Case Studies"
        />

        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {CASE_STUDIES.map((study) => (
            <button
              key={study.id}
              type="button"
              onClick={() => setActiveStudyId(study.id)}
              className={cn(
                'px-4 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer',
                activeStudyId === study.id
                  ? 'bg-slate-950 text-white border-slate-950'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-950'
              )}
            >
              {study.name}
            </button>
          ))}
        </div>

        <GlassCard className="p-0 overflow-hidden" hover={false}>
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 p-8 md:p-10 space-y-6">
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-semibold uppercase tracking-wider">
                  {activeStudy.clientType}
                </span>
                <span className="text-xs font-mono text-slate-500">{activeStudy.duration}</span>
              </div>

              <h3 className="text-2xl md:text-3xl font-bold text-slate-950 leading-snug">
                {activeStudy.title}
              </h3>

              <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                {activeStudy.summary}
              </p>

              <div className="grid grid-cols-3 gap-4 pt-2 border-t border-slate-100">
                {activeStudy.highlights.map((item) => (
                  <div key={item.label}>
                    <div className="text-xl md:text-2xl font-bold text-slate-950">{item.value}</div>
                    <div className="text-[11px] text-slate-500 uppercase tracking-wider font-semibold mt-0.5">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Link to="/case-studies">
                  <Button>
                    Inspect Full Case Studies <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 bg-slate-50/70 border-t lg:border-t-0 lg:border-l border-slate-200/80 p-6 md:p-8 flex items-center">
              <CaseStudyAnalyticsPanel study={activeStudy} layout="tabs" />
            </div>
          </div>
        </GlassCard>
      </section>

      {/* Testimonials */}
      <section className="container mx-auto px-6 max-w-6xl">
        <SectionHeading subtitle="Client Feedback" title="What Partners Say" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <GlassCard key={i} className="flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex gap-1 text-slate-900">
                  {[...Array(5)].map((_, starIdx) => (
                    <Star key={starIdx} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-base text-slate-700 leading-relaxed">"{t.content}"</p>
              </div>
              <div className="mt-6 pt-5 border-t border-slate-100 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-full bg-slate-950 text-white flex items-center justify-center text-sm font-bold">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-950">{t.name}</div>
                  <div className="text-xs text-slate-500">
                    {t.role} · {t.company}
                  </div>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="container mx-auto px-6 max-w-3xl">
        <SectionHeading subtitle="FAQ" title="Common Questions" />
        <div className="space-y-3">
          {FAQS.map((faq, i) => (
            <GlassCard key={i} hover={false} className="p-0 overflow-hidden">
              <details className="group">
                <summary className="p-5 flex items-center justify-between cursor-pointer list-none">
                  <span className="text-base font-semibold text-slate-950 pr-4">{faq.question}</span>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-open:rotate-90 transition-transform shrink-0" />
                </summary>
                <div className="px-5 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3.5">
                  {faq.answer}
                </div>
              </details>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="container mx-auto px-6 max-w-6xl">
        <div className="rounded-3xl bg-slate-50 border border-slate-200/90 py-14 px-6 md:px-12 text-center space-y-5">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-950">
            Ready to Scale On-Page, Technical &amp; Off-Page SEO?
          </h2>
          <p className="text-slate-600 text-base max-w-xl mx-auto">
            Let&apos;s discuss manual outreach, topical keyword clusters, Core Web Vitals, and AEO/GEO growth for your site.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link to="/contact">
              <Button size="lg">Book a Strategy Call</Button>
            </Link>
            <a href={`mailto:${BRAND.email}`}>
              <Button variant="outline" size="lg">
                Send an Email
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
