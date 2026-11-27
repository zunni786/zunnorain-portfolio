import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '@/src/constants';
import GlassCard from '@/src/components/GlassCard';
import SectionHeading from '@/src/components/SectionHeading';
import Button from '@/src/components/Button';
import ScrollReveal from '@/src/components/ScrollReveal';

export default function Services() {
  return (
    <div className="bg-white pb-24 space-y-24">
      {/* Header */}
      <section className="container mx-auto px-6 max-w-6xl pt-8 text-center">
        <ScrollReveal className="max-w-2xl mx-auto space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Services
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-950">
            On-Page, Off-Page &amp; Technical SEO Services
          </h1>
          <p className="text-base md:text-lg text-slate-600 leading-relaxed">
            DR 90+ editorial placements, listicle collaborations, vibe-coded link tracking tools, keyword research, Core Web Vitals, and AEO/GEO visibility for ChatGPT, Claude, Perplexity, and Grok.
          </p>
        </ScrollReveal>
      </section>

      {/* Main Services */}
      <section className="container mx-auto px-6 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES.map((service, i) => (
            <ScrollReveal key={service.id} delay={(i % 2) * 0.08}>
              <GlassCard className="p-7 md:p-8 h-full">
                <div className="flex flex-col sm:flex-row sm:items-start gap-5">
                  <div className="w-12 h-12 shrink-0 rounded-2xl bg-slate-950 text-white flex items-center justify-center shadow-xs">
                    <service.icon className="w-6 h-6" />
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold text-slate-950">{service.title}</h3>
                    <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                      {service.description}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-slate-100">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center text-xs font-medium text-slate-700">
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-900 mr-2.5" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </GlassCard>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Additional Expertise */}
      <section className="container mx-auto px-6 max-w-6xl">
        <SectionHeading subtitle="Capabilities" title="Specialized SEO Execution" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            'DR 90+ Listicle Articles',
            'Free Content Collaborations',
            'AEO & GEO (ChatGPT / Claude)',
            'Perplexity & Grok Citations',
            'Vibe-Coded Link Trackers',
            'Core Web Vitals & Log Files',
            'Topical Keyword Clusters',
            'Content Automation Pipelines',
          ].map((item, i) => (
            <ScrollReveal key={i} delay={(i % 4) * 0.06} variant="scale">
              <div className="liquid-glass rounded-full px-4 py-4 text-center text-xs sm:text-sm font-semibold text-slate-900">
                {item}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-6 max-w-5xl">
        <ScrollReveal variant="scale">
          <GlassCard hover={false} className="py-14 px-6 text-center space-y-5">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-950">Need a Custom SEO Plan?</h2>
            <p className="text-slate-600 text-base max-w-xl mx-auto">
              Let&apos;s align keyword clusters, DR 90+ outreach, technical CWV, and LLM visibility with your goals.
            </p>
            <div className="pt-1">
              <Link to="/contact">
                <Button size="lg">
                  Get a Custom SEO Roadmap <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
          </GlassCard>
        </ScrollReveal>
      </section>
    </div>
  );
}
