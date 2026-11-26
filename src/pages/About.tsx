import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Award, Calendar, ArrowRight } from 'lucide-react';
import { BRAND, TOOLS, CERTIFICATIONS } from '@/src/constants';
import Button from '@/src/components/Button';
import GlassCard from '@/src/components/GlassCard';
import SectionHeading from '@/src/components/SectionHeading';

export default function About() {
  return (
    <div className="bg-white pb-24 space-y-24">
      {/* Intro */}
      <section className="pt-8 pb-6 bg-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7 space-y-6"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                About Me
              </p>
              <h1 className="text-4xl md:text-5xl font-bold text-slate-950 leading-tight">
                {BRAND.title}
              </h1>
              <p className="max-w-xl text-base md:text-lg text-slate-600 leading-relaxed">
                I&apos;m {BRAND.name} — helping SaaS companies, AI tools, and B2B teams earn high-authority backlinks through manual outreach and white-hat off-page strategy.
              </p>
              <p className="max-w-xl text-sm md:text-base text-slate-600 leading-relaxed">
                Every placement is vetted for editorial standards, topical relevance, and genuine organic search impact — with zero shortcuts or automated spam.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link to="/contact">
                  <Button size="lg">
                    Work With Me <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
                <a href={`mailto:${BRAND.email}`}>
                  <Button variant="outline" size="lg">
                    Send an Email
                  </Button>
                </a>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4">
                <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4">
                  <p className="text-xs uppercase tracking-wider text-slate-500 font-semibold">Focus</p>
                  <p className="mt-2 text-xl font-bold text-slate-950">Off-Page SEO</p>
                </div>
                <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4">
                  <p className="text-xs uppercase tracking-wider text-slate-500 font-semibold">Niches</p>
                  <p className="mt-2 text-xl font-bold text-slate-950">SaaS + AI</p>
                </div>
                <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4">
                  <p className="text-xs uppercase tracking-wider text-slate-500 font-semibold">Method</p>
                  <p className="mt-2 text-xl font-bold text-slate-950">100% White-Hat</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-sm">
                <picture>
                  <source srcSet="/profile.avif" type="image/avif" />
                  <source srcSet="/profile.webp" type="image/webp" />
                  <img
                    src="/profile.png"
                    alt="Portrait of Zunnorain Ali"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto object-cover"
                  />
                </picture>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="container mx-auto px-6 max-w-6xl">
        <SectionHeading subtitle="Credentials" title="Licenses & Certifications" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CERTIFICATIONS.map((cert, i) => (
            <GlassCard key={i} delay={i * 0.05} className="flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-slate-100 flex items-center justify-center">
                    <Award className="w-5 h-5 text-slate-900" />
                  </div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 flex items-center">
                    <Calendar className="w-3.5 h-3.5 mr-1.5" /> {cert.date}
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-950 mb-1">{cert.title}</h3>
                  <p className="text-sm font-medium text-slate-600">{cert.issuer}</p>
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  {cert.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-full bg-slate-100 text-[11px] font-medium text-slate-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="text-[11px] font-mono text-slate-500">ID: {cert.id}</div>
                {cert.expiry && (
                  <span className="text-[11px] text-slate-500">Valid until {cert.expiry}</span>
                )}
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Philosophy */}
      <section className="container mx-auto px-6 max-w-6xl">
        <SectionHeading subtitle="Philosophy" title="Why Work With Me" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'Quality Over Volume',
              desc: 'I prioritize placements on relevant, authoritative domains that improve rankings rather than chasing vanity link counts.',
            },
            {
              title: 'White-Hat Only',
              desc: 'Manual outreach and editorial collaboration only — no PBNs, no link farms, and no tactics that put your domain at risk.',
            },
            {
              title: 'Strategic Alignment',
              desc: 'Every outreach campaign aligns with your target pages, keyword gaps, and commercial search intent.',
            },
          ].map((item, i) => (
            <GlassCard key={i} delay={i * 0.05}>
              <h3 className="text-lg font-bold text-slate-950 mb-2.5">{item.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Tools Stack */}
      <section className="container mx-auto px-6 max-w-6xl">
        <SectionHeading subtitle="Stack" title="Tools I Work With" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {TOOLS.map((tool, i) => (
            <div
              key={i}
              className="bg-white border border-slate-200/80 p-5 rounded-2xl flex items-center justify-center text-center text-sm font-semibold text-slate-800 hover:border-slate-900 transition-colors"
            >
              {tool}
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="container mx-auto px-6 max-w-4xl text-center">
        <SectionHeading subtitle="Connect" title="Let's Discuss Your Growth Goals" />
        <p className="text-slate-600 max-w-xl mx-auto mb-8 text-base">
          Whether you run a SaaS product or lead SEO at an agency, I can support your off-page outreach.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link to="/contact">
            <Button size="lg">Book a Strategy Call</Button>
          </Link>
          <Link to="/results">
            <Button variant="outline" size="lg">
              View My Results <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
