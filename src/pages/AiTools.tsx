import { ArrowRight, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import AIAgentsStudioSection from '@/src/components/AIAgentsStudioSection';
import Button from '@/src/components/Button';
import GlassCard from '@/src/components/GlassCard';
import OutreachToolSection from '@/src/components/OutreachToolSection';
import ScrollReveal from '@/src/components/ScrollReveal';
import { BRAND } from '@/src/constants';

export default function AiTools() {
  return (
    <div className="bg-white pb-16 sm:pb-24 space-y-16 sm:space-y-22 md:space-y-28">
      {/* Page Header */}
      <section className="container mx-auto px-4 sm:px-6 max-w-6xl pt-4 sm:pt-8 text-center">
        <ScrollReveal className="max-w-3xl mx-auto space-y-3 sm:space-y-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-950 tracking-tight">
            AI Agents &amp; Custom SEO Tools
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-slate-600 leading-relaxed">
            In-house multi-agent automation systems and custom off-page outreach software engineered to scale semantic SEO publishing, link exchange accountability, partner PR, and short-form media workflows.
          </p>
        </ScrollReveal>
      </section>

      {/* Section 1: 9-Agent AI Operations & Media Studio */}
      <AIAgentsStudioSection />

      {/* Section 2: Custom Outreach & Backlink Tracker */}
      <OutreachToolSection />

      {/* CTA */}
      <section className="container mx-auto px-4 sm:px-6 max-w-6xl">
        <ScrollReveal variant="scale">
          <GlassCard
            hover={false}
            className="py-10 sm:py-14 px-5 sm:px-8 md:px-12 text-center space-y-4 sm:space-y-5"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-950">
              Want Custom SEO Systems Built for Your Growth Team?
            </h2>
            <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto">
              Let&apos;s discuss automated editorial pipelines, white-hat link acquisition workflows, or custom outreach &amp; QA tooling.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link to="/contact" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto">
                  Let&apos;s Talk <ArrowRight className="ml-2 w-4 h-4" aria-hidden="true" />
                </Button>
              </Link>
              <a href={`mailto:${BRAND.email}`} aria-label="Send an email" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  <Mail className="w-4 h-4 mr-2" aria-hidden="true" /> Send an Email
                </Button>
              </a>
            </div>
          </GlassCard>
        </ScrollReveal>
      </section>
    </div>
  );
}
