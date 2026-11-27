import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, TrendingUp, BarChart3, Clock, ArrowRight } from 'lucide-react';
import { CASE_STUDIES } from '@/src/constants';
import GlassCard from '@/src/components/GlassCard';
import SectionHeading from '@/src/components/SectionHeading';
import Button from '@/src/components/Button';
import CaseStudyAnalyticsPanel from '@/src/components/CaseStudyAnalyticsPanel';
import ScrollReveal from '@/src/components/ScrollReveal';
import { cn } from '@/src/lib/utils';

export default function CaseStudies() {
  const [selectedId, setSelectedId] = useState<string>(CASE_STUDIES[0].id);

  const visibleStudies = useMemo(
    () =>
      selectedId === 'all'
        ? CASE_STUDIES
        : CASE_STUDIES.filter((study) => study.id === selectedId),
    [selectedId]
  );

  return (
    <div className="bg-white pb-24 space-y-20">
      {/* Header */}
      <section className="container mx-auto px-6 max-w-6xl pt-8 text-center">
        <ScrollReveal className="max-w-3xl mx-auto space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Case Studies
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-950">
            Campaign &amp; Growth Case Studies
          </h1>
          <p className="text-base md:text-lg text-slate-600 leading-relaxed">
            Anonymized Google Search Console, Google Analytics (GA4), Ahrefs, and Semrush breakdowns covering content automation, topical keyword clusters, Core Web Vitals, log file analysis, and AEO/GEO execution.
          </p>
        </ScrollReveal>

        <ScrollReveal className="flex flex-wrap justify-center gap-2 mt-8" delay={0.08}>
          <button
            type="button"
            onClick={() => setSelectedId('all')}
            className={cn(
              'px-4 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer',
              selectedId === 'all'
                ? 'bg-slate-950 text-white border-slate-950'
                : 'bg-white text-slate-700 border-slate-200 hover:border-slate-950'
            )}
          >
            All Case Studies ({CASE_STUDIES.length})
          </button>
          {CASE_STUDIES.map((cs) => (
            <button
              key={cs.id}
              type="button"
              onClick={() => setSelectedId(cs.id)}
              className={cn(
                'px-4 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer',
                selectedId === cs.id
                  ? 'bg-slate-950 text-white border-slate-950'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-950'
              )}
            >
              {cs.name}
            </button>
          ))}
        </ScrollReveal>
      </section>

      {/* Case Studies List */}
      <section className="container mx-auto px-6 max-w-6xl space-y-20">
        {visibleStudies.map((cs, csIdx) => (
          <div key={cs.id} className="space-y-8 border-b border-slate-200/80 pb-16 last:border-b-0 last:pb-0">
            <ScrollReveal delay={csIdx * 0.05} variant="scale">
              <GlassCard className="p-8 md:p-10 space-y-8" hover={false}>
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                  <div className="space-y-4 max-w-3xl">
                    <div className="flex items-center gap-3 flex-wrap">
                      <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-semibold uppercase tracking-wider">
                        {cs.clientType}
                      </span>
                      <span className="flex items-center text-slate-500 text-xs font-semibold uppercase tracking-wider">
                        <Clock className="w-3.5 h-3.5 mr-1" /> {cs.duration}
                      </span>
                    </div>
                    <h2 className="text-2xl md:text-4xl font-bold text-slate-950 leading-tight">
                      {cs.title}
                    </h2>
                    <p className="text-slate-600 leading-relaxed text-base">{cs.challenge}</p>
                  </div>

                  <div className="grid grid-cols-3 gap-4 shrink-0 bg-slate-50 border border-slate-200/80 rounded-2xl p-4 sm:p-5">
                    {cs.highlights.map((item) => (
                      <div key={item.label} className="text-center px-1">
                        <div className="text-xl sm:text-2xl font-bold text-slate-950">{item.value}</div>
                        <div className="text-[11px] text-slate-500 uppercase tracking-wider font-semibold mt-0.5">
                          {item.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* All 4 Platform Views: Search Console + Google Analytics + Ahrefs + Semrush */}
                <CaseStudyAnalyticsPanel study={cs} layout="grid" />
              </GlassCard>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ScrollReveal delay={0.08}>
                <GlassCard hover={false} className="space-y-5 h-full">
                  <h3 className="text-xl font-bold text-slate-950 flex items-center">
                    <TrendingUp className="w-5 h-5 mr-2.5 text-slate-900" /> Strategy &amp; Execution
                  </h3>
                  <ul className="space-y-3.5">
                    {cs.strategy.map((s, i) => (
                      <li key={i} className="flex items-start text-sm text-slate-600">
                        <CheckCircle2 className="w-4 h-4 mr-2.5 text-slate-900 shrink-0 mt-0.5" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </ScrollReveal>

              <ScrollReveal delay={0.14}>
                <GlassCard hover={false} className="space-y-5 h-full">
                  <h3 className="text-xl font-bold text-slate-950 flex items-center">
                    <BarChart3 className="w-5 h-5 mr-2.5 text-slate-900" /> Key Outcomes
                  </h3>
                  <ul className="space-y-3">
                    {cs.results.map((r, i) => (
                      <li key={i} className="flex items-start text-sm text-slate-800 font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-900 mr-3 mt-2 shrink-0" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-4 border-t border-slate-100">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
                      Tools &amp; Stack
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {cs.tools.map((t, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-mono"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </GlassCard>
              </ScrollReveal>
            </div>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="container mx-auto px-6 max-w-4xl text-center">
        <SectionHeading subtitle="Next Step" title="Ready for Similar Results?" />
        <ScrollReveal>
          <p className="text-slate-600 max-w-xl mx-auto mb-8 text-base">
            Let&apos;s review your Search Console, Google Analytics, Core Web Vitals, topical clusters, and backlink profile.
          </p>
          <Link to="/contact">
            <Button size="lg">
              Book a Strategy Call <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </ScrollReveal>
      </section>
    </div>
  );
}
