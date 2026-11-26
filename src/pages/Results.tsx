import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { TrendingUp, ArrowRight } from 'lucide-react';
import { PLACEMENTS, RESULTS_STATS } from '@/src/constants';
import GlassCard from '@/src/components/GlassCard';
import SectionHeading from '@/src/components/SectionHeading';
import Button from '@/src/components/Button';

export default function Results() {
  return (
    <div className="bg-white pb-24 space-y-24">
      {/* Header */}
      <section className="container mx-auto px-6 max-w-6xl pt-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mx-auto space-y-4"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Results
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-950">The Proof is in the Data</h1>
          <p className="text-base md:text-lg text-slate-600 leading-relaxed">
            A transparent look at the authority placements, reply rates, and organic growth delivered for clients.
          </p>
        </motion.div>
      </section>

      {/* Stats Grid */}
      <section className="container mx-auto px-6 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {RESULTS_STATS.map((stat, i) => (
            <GlassCard key={i} className="text-center py-9">
              <div className="text-4xl font-display font-bold text-slate-950 mb-2">{stat.value}</div>
              <div className="text-slate-900 font-semibold uppercase tracking-wider text-xs mb-2">
                {stat.label}
              </div>
              <p className="text-slate-500 text-xs">{stat.subtext}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Placement Highlights */}
      <section className="container mx-auto px-6 max-w-6xl">
        <SectionHeading subtitle="Placements" title="Where I've Secured Links" />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5">
          {PLACEMENTS.map((domain, index) => (
            <div
              key={index}
              className="bg-white border border-slate-200/80 p-4 rounded-xl flex items-center justify-center text-center text-xs font-semibold text-slate-700 hover:border-slate-950 hover:text-slate-950 transition-colors"
            >
              {domain}
            </div>
          ))}
        </div>
      </section>

      {/* Growth Snapshots */}
      <section className="container mx-auto px-6 max-w-6xl">
        <SectionHeading subtitle="Evidence" title="Growth Snapshots" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { title: 'Organic Traffic Growth (SaaS)', metric: '+48%', sub: '6 Months', width: '75%' },
            { title: 'Top 10 Keyword Improvements', metric: '+120', sub: '3 Months', width: '65%' },
            { title: 'Domain Rating (DR) Increase', metric: 'DR 24 → DR 42', sub: '8 Months', width: '85%' },
            { title: 'Manual Outreach Reply Rate', metric: '16.4%', sub: 'Lifetime Avg', width: '58%' },
          ].map((item, i) => (
            <GlassCard key={i} className="p-0 overflow-hidden" hover={false}>
              <div className="p-7 space-y-3">
                <h3 className="text-lg font-bold text-slate-950">{item.title}</h3>
                <div className="flex items-end gap-3">
                  <div className="text-3xl font-bold text-slate-950">{item.metric}</div>
                  <div className="text-xs text-slate-500 pb-1 font-semibold uppercase tracking-wider">
                    {item.sub}
                  </div>
                </div>
              </div>
              <div className="px-7 pb-7 pt-2 flex items-center gap-4">
                <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: item.width }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="h-full bg-slate-900 rounded-full"
                  />
                </div>
                <TrendingUp className="w-4 h-4 text-slate-400 shrink-0" />
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="container mx-auto px-6 max-w-4xl text-center">
        <SectionHeading subtitle="Scale" title="Ready to Build Authority for Your Brand?" />
        <Link to="/contact">
          <Button size="lg">
            Book a Strategy Call <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </Link>
      </section>
    </div>
  );
}
