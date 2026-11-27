import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, ArrowRight, Search, ShieldCheck } from 'lucide-react';
import { PLACEMENT_PROFILES, RESULTS_STATS } from '@/src/constants';
import GlassCard from '@/src/components/GlassCard';
import SectionHeading from '@/src/components/SectionHeading';
import Button from '@/src/components/Button';
import ScrollReveal from '@/src/components/ScrollReveal';
import { cn } from '@/src/lib/utils';

const CATEGORIES = ['All', 'SaaS & AI', 'Tech & Dev', 'Martech & SEO', 'B2B & Enterprise', 'Design & Career'] as const;

export default function Results() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filteredPlacements = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PLACEMENT_PROFILES.filter((item) => {
      const matchesCat = activeCategory === 'All' || item.category === activeCategory;
      const matchesQuery =
        !q ||
        item.label.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.linkType.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [searchQuery, activeCategory]);

  return (
    <div className="bg-white pb-16 sm:pb-24 space-y-16 sm:space-y-24">
      {/* Header */}
      <section className="container mx-auto px-4 sm:px-6 max-w-6xl pt-3 sm:pt-8 text-center">
        <ScrollReveal className="max-w-2xl mx-auto space-y-3 sm:space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Results
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-950">The Proof is in the Data</h1>
          <p className="text-sm sm:text-base md:text-lg text-slate-600 leading-relaxed">
            A transparent look at the authority tiers, outreach reply rates, and organic growth delivered across campaigns.
          </p>
        </ScrollReveal>
      </section>

      {/* Stats Grid */}
      <section className="container mx-auto px-4 sm:px-6 max-w-6xl">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
          {RESULTS_STATS.map((stat, i) => (
            <ScrollReveal key={i} delay={(i % 2) * 0.07} variant="scale">
              <GlassCard className="text-center py-6 sm:py-9 px-3 sm:px-6 h-full">
                <div className="text-3xl sm:text-4xl font-display font-bold text-slate-950 mb-1.5 sm:mb-2">{stat.value}</div>
                <div className="text-slate-900 font-semibold uppercase tracking-wider text-[11px] sm:text-xs mb-1.5 sm:mb-2">
                  {stat.label}
                </div>
                <p className="text-slate-500 text-[11px] sm:text-xs">{stat.subtext}</p>
              </GlassCard>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Placement Highlights (NDA-Protected) */}
      <section className="container mx-auto px-4 sm:px-6 max-w-6xl">
        <SectionHeading
          subtitle="200+ Partners · 500+ Quality Placements"
          title="Authority Niches & Editorial Tiers"
        />

        <ScrollReveal className="flex items-center justify-center gap-2 text-xs text-slate-500 -mt-5 sm:-mt-6 mb-6 text-center">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Client and partner domain names remain confidential under NDA.</span>
        </ScrollReveal>

        <ScrollReveal className="flex flex-wrap justify-center gap-1.5 sm:gap-2 mb-5 sm:mb-6">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={cn(
                'px-3 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold transition-all duration-200 cursor-pointer',
                activeCategory === category
                  ? 'bg-slate-950 text-white shadow-xs'
                  : 'liquid-glass text-slate-700 hover:text-slate-950'
              )}
            >
              {category}
            </button>
          ))}
        </ScrollReveal>

        <ScrollReveal className="max-w-md mx-auto mb-6 sm:mb-8 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter across 500+ placements by niche or DR..."
            className="w-full rounded-full liquid-glass pl-10 pr-4 py-2.5 text-base sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/15"
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-3.5">
          {filteredPlacements.map((item, idx) => (
            <ScrollReveal key={item.label} delay={(idx % 3) * 0.05}>
              <div className="liquid-glass rounded-2xl px-3.5 sm:px-4 py-3 sm:py-3.5 flex items-center justify-between gap-2.5 sm:gap-3 hover:-translate-y-0.5 transition-all duration-200">
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                    {item.label}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    {item.category} · {item.linkType}
                  </div>
                </div>
                <span className="shrink-0 rounded-full bg-sky-50 border border-sky-200/80 px-2.5 py-0.5 text-[11px] font-bold text-sky-700">
                  {item.dr}
                </span>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Growth Snapshots */}
      <section className="container mx-auto px-4 sm:px-6 max-w-6xl">
        <SectionHeading subtitle="Evidence" title="Growth Snapshots" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {[
            { title: 'Organic Traffic Growth (Services)', metric: '+94%', sub: 'Levitate Media · 6 Months', width: '84%', barColor: 'bg-sky-600' },
            { title: 'Top 10 BOFU Keyword Gains', metric: '+210', sub: 'IT Asset Mgmt SaaS (NDA)', width: '78%', barColor: 'bg-emerald-600' },
            { title: 'Domain Rating (DR) Lift', metric: 'DR 34 → DR 52', sub: 'Editorial Outreach', width: '88%', barColor: 'bg-orange-500' },
            { title: 'Manual Outreach Reply Rate', metric: '24%', sub: 'Campaign Avg', width: '64%', barColor: 'bg-indigo-600' },
          ].map((item, i) => (
            <ScrollReveal key={i} delay={i * 0.08}>
              <GlassCard className="p-0 sm:p-0 overflow-hidden h-full" hover={false}>
                <div className="p-5 sm:p-7 space-y-2.5 sm:space-y-3">
                  <h3 className="text-base sm:text-lg font-bold text-slate-950">{item.title}</h3>
                  <div className="flex items-end gap-2.5 sm:gap-3 flex-wrap">
                    <div className="text-2xl sm:text-3xl font-bold text-slate-950">{item.metric}</div>
                    <div className="text-[11px] sm:text-xs text-slate-500 pb-0.5 sm:pb-1 font-semibold uppercase tracking-wider">
                      {item.sub}
                    </div>
                  </div>
                </div>
                <div className="px-5 sm:px-7 pb-5 sm:pb-7 pt-1 sm:pt-2 flex items-center gap-4">
                  <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      style={{ width: item.width }}
                      className={cn('h-full rounded-full transition-all duration-700', item.barColor)}
                    />
                  </div>
                  <TrendingUp className="w-4 h-4 text-slate-400 shrink-0" />
                </div>
              </GlassCard>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="container mx-auto px-4 sm:px-6 max-w-4xl text-center">
        <SectionHeading subtitle="Scale" title="Ready to Build Authority for Your Brand?" />
        <ScrollReveal>
          <Link to="/contact" className="block sm:inline-block">
            <Button size="lg" className="w-full sm:w-auto">
              Book a Strategy Call <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </ScrollReveal>
      </section>
    </div>
  );
}
