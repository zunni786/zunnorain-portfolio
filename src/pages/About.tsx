import { Link } from 'react-router-dom';
import { Award, Calendar, ArrowRight, Mail } from 'lucide-react';
import { BRAND, TOOLS, CERTIFICATIONS, PRACTICAL_COURSES } from '@/src/constants';
import Button from '@/src/components/Button';
import GlassCard from '@/src/components/GlassCard';
import SectionHeading from '@/src/components/SectionHeading';
import ScrollReveal from '@/src/components/ScrollReveal';

export default function About() {
  return (
    <div className="bg-white pb-16 sm:pb-24 space-y-16 sm:space-y-24">
      {/* Intro */}
      <section className="pt-2 sm:pt-8 pb-4 sm:pb-6 bg-white">
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
            <ScrollReveal className="lg:col-span-7 space-y-5 sm:space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                About Me
              </p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-950 leading-tight">
                {BRAND.title}
              </h1>
              <p className="max-w-xl text-sm sm:text-base md:text-lg text-slate-600 leading-relaxed">
                I&apos;m {BRAND.name} — helping brands earn DR 90+ editorial placements, listicle mentions, and top organic rankings across Google Search, ChatGPT, Claude, Perplexity, and Grok.
              </p>
              <p className="max-w-xl text-sm md:text-base text-slate-600 leading-relaxed">
                Alongside white-hat off-page outreach and vibe-coded link tracking tools, I handle SEO content, keyword research, Core Web Vitals, and server log file analysis.
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-1">
                <Link to="/contact" className="w-full sm:w-auto">
                  <Button size="lg" className="w-full sm:w-auto">
                    Work With Me <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
                <a href={`mailto:${BRAND.email}`} aria-label="Send email" className="w-full sm:w-auto">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto">
                    <Mail className="w-4 h-4 mr-2" /> Send an Email
                  </Button>
                </a>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 pt-2 sm:pt-4">
                {[
                  { label: 'Authority', value: 'DR 90+ Links', span: '' },
                  { label: 'AI Search', value: 'AEO & GEO', span: '' },
                  { label: 'Method', value: '100% White-Hat', span: 'col-span-2 sm:col-span-1' },
                ].map((item, i) => (
                  <ScrollReveal key={i} delay={i * 0.07} variant="scale" className={item.span}>
                    <GlassCard hover={false} className="p-3.5 sm:p-4 h-full">
                      <p className="text-[11px] sm:text-xs uppercase tracking-wider text-slate-500 font-semibold">{item.label}</p>
                      <p className="mt-1 sm:mt-1.5 text-lg sm:text-xl font-bold text-slate-950">{item.value}</p>
                    </GlassCard>
                  </ScrollReveal>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal className="lg:col-span-5" delay={0.08} variant="scale">
              <div className="liquid-glass overflow-hidden rounded-3xl p-2 max-w-md mx-auto lg:max-w-none">
                <picture>
                  <source srcSet="/profile.avif" type="image/avif" />
                  <source srcSet="/profile.webp" type="image/webp" />
                  <img
                    src="/profile.png"
                    alt="Portrait of Zunnorain Ali"
                    width={600}
                    height={600}
                    loading="eager"
                    decoding="sync"
                    className="w-full aspect-square object-cover rounded-2xl"
                  />
                </picture>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Practical Courses */}
      <section className="container mx-auto px-4 sm:px-6 max-w-6xl">
        <SectionHeading subtitle="Hands-On Mentorship" title="Practical Courses" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {PRACTICAL_COURSES.map((course, idx) => (
            <ScrollReveal
              key={course.mentor}
              delay={idx * 0.08}
              className={course.featured ? 'md:col-span-2' : undefined}
            >
              <GlassCard
                className={
                  course.featured
                    ? 'border-sky-200/80 bg-[linear-gradient(135deg,#ffffff_0%,#f8fafc_60%,#f0f9ff_100%)] h-full'
                    : 'flex flex-col justify-between gap-4 h-full'
                }
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="inline-block rounded-full bg-slate-950 text-white px-3.5 py-1 text-xs font-semibold">
                        {course.mentor}
                      </span>
                      {course.featured && (
                        <span className="inline-block rounded-full bg-sky-50 border border-sky-200/80 px-3 py-0.5 text-[11px] font-semibold text-sky-700">
                          Featured · SEO, GEO, AEO &amp; LLM
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-950 pt-1">{course.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl">{course.focus}</p>
                  </div>
                </div>
              </GlassCard>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section className="container mx-auto px-4 sm:px-6 max-w-6xl">
        <SectionHeading subtitle="Credentials" title="Certified & Trained With" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {CERTIFICATIONS.map((cert, i) => (
            <ScrollReveal key={i} delay={(i % 2) * 0.07}>
              <GlassCard className="flex flex-col justify-between h-full">
                <div className="space-y-3.5 sm:space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-slate-100 flex items-center justify-center">
                      <Award className="w-5 h-5 text-slate-900" />
                    </div>
                    <div className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-slate-500 flex items-center">
                      <Calendar className="w-3.5 h-3.5 mr-1.5" /> {cert.date}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-950 mb-1">{cert.title}</h3>
                    <p className="text-xs sm:text-sm font-medium text-slate-600">{cert.issuer}</p>
                  </div>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-1">
                    {cert.skills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 sm:px-3 py-1 rounded-full bg-slate-100/90 text-[11px] font-medium text-slate-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-5 sm:mt-6 pt-3.5 sm:pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div className="text-[11px] font-mono text-slate-500 truncate">ID: {cert.id}</div>
                  {cert.expiry && (
                    <span className="text-[11px] text-slate-500 shrink-0">Valid until {cert.expiry}</span>
                  )}
                </div>
              </GlassCard>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Tools Stack */}
      <section className="container mx-auto px-4 sm:px-6 max-w-6xl">
        <SectionHeading subtitle="Stack" title="Tools & Vibe-Coded Workflows" />
        <div className="grid grid-cols-2 md:grid-cols-5 gap-2.5 sm:gap-3.5">
          {TOOLS.map((tool, i) => (
            <ScrollReveal key={i} delay={(i % 5) * 0.05}>
              <div className="liquid-glass rounded-full px-3 sm:px-4 py-3 sm:py-3.5 flex items-center justify-center text-center text-xs sm:text-sm font-semibold text-slate-800 hover:scale-[1.02] transition-transform">
                {tool}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="container mx-auto px-4 sm:px-6 max-w-4xl text-center">
        <SectionHeading subtitle="Connect" title="Let's Discuss Your Growth Goals" />
        <ScrollReveal>
          <p className="text-slate-600 max-w-xl mx-auto mb-6 sm:mb-8 text-sm sm:text-base">
            Whether you need DR 90+ listicle placements, LLM citation strategy, or technical CWV support, let&apos;s connect.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link to="/contact" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto">Book a Strategy Call</Button>
            </Link>
            <Link to="/results" className="w-full sm:w-auto">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                View My Results <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
