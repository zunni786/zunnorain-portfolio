import { motion } from 'motion/react';
import { ArrowRight, Check, Mail, Facebook, Instagram, Linkedin, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BRAND, SERVICES, RESULTS_STATS, PLACEMENTS, TESTIMONIALS, FAQS } from '@/src/constants';
import Button from '@/src/components/Button';
import GlassCard from '@/src/components/GlassCard';
import SectionHeading from '@/src/components/SectionHeading';
import Robot3DViewer from '@/src/components/Robot3DViewer';

const HERO_BULLETS = [
  'White-hat manual outreach & editorial placements on DR 50+ industry publications',
  'Link gap analysis, competitor backlink audits & natural anchor-text strategy',
  'Dedicated off-page SEO for SaaS, AI tools & B2B brands targeting sustainable growth',
  'Transparent reporting via Ahrefs, Semrush & Google Search Console',
];

export default function Home() {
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
                  {BRAND.name} · Off-Page SEO
                </p>
                <h1 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-slate-950 leading-[1.12] tracking-tight">
                  SEO Specialist &amp; <span className="whitespace-nowrap">Off-Page</span> Expert
                </h1>
                <p className="text-base text-slate-600 leading-relaxed max-w-md">
                  Helping SaaS, AI, and B2B companies build domain authority and earn high-intent organic traffic through editorial link building.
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

      {/* Core Expertise */}
      <section className="container mx-auto px-6 max-w-6xl">
        <SectionHeading subtitle="Expertise" title="Core Off-Page & SEO Services" />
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

      {/* Selected Placements */}
      <section className="container mx-auto px-6 max-w-6xl">
        <SectionHeading subtitle="Authority" title="Selected Link Placements" />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {PLACEMENTS.slice(0, 18).map((domain, index) => (
            <div
              key={index}
              className="bg-white border border-slate-200/80 px-4 py-3.5 rounded-xl flex items-center justify-center text-center text-xs font-semibold text-slate-700 hover:border-slate-950 hover:text-slate-950 transition-colors"
            >
              {domain}
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link to="/results">
            <Button variant="outline">View All Placements</Button>
          </Link>
        </div>
      </section>

      {/* Featured Case Study */}
      <section className="container mx-auto px-6 max-w-6xl">
        <GlassCard className="p-0 overflow-hidden" hover={false}>
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-8 md:p-12 space-y-6">
              <span className="inline-block px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold uppercase tracking-wider">
                Featured Case Study
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-950">
                SEO Growth for a SaaS AI Tools Website
              </h2>
              <p className="text-slate-600 leading-relaxed text-base">
                Built a clean, topical backlink profile through manual outreach and increased organic traffic by 48% over 6 months.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-2">
                <div>
                  <div className="text-3xl font-bold text-slate-950">48%</div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold mt-1">
                    Traffic Growth
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-slate-950">70+</div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold mt-1">
                    Backlinks Built
                  </div>
                </div>
              </div>
              <div className="pt-2">
                <Link to="/case-studies">
                  <Button>
                    Read Case Study <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </div>

            <div className="bg-slate-50 border-t lg:border-t-0 lg:border-l border-slate-200/80 p-8 md:p-12 flex items-center justify-center">
              <div className="bg-white border border-slate-200 rounded-2xl p-6 w-full max-w-md shadow-xs">
                <div className="flex items-center justify-between mb-5">
                  <span className="text-xs font-semibold text-slate-900">6-Month Organic Trajectory</span>
                  <span className="text-[11px] font-mono text-slate-500">GSC + Ahrefs</span>
                </div>
                <div className="h-32 bg-slate-50 border border-slate-100 rounded-xl flex items-end p-4 gap-2.5">
                  {[36, 48, 56, 68, 82, 94].map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      whileInView={{ height: `${h}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.45, delay: i * 0.06 }}
                      className="flex-1 bg-slate-900 rounded-t-md"
                    />
                  ))}
                </div>
                <div className="mt-4 flex justify-between text-[11px] font-mono text-slate-400">
                  <span>M1</span>
                  <span>M2</span>
                  <span>M3</span>
                  <span>M4</span>
                  <span>M5</span>
                  <span>M6</span>
                </div>
              </div>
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
            Ready to Strengthen Your Off-Page SEO?
          </h2>
          <p className="text-slate-600 text-base max-w-xl mx-auto">
            Let&apos;s discuss manual outreach, editorial backlink placements, and a clear roadmap for your organic growth.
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
