import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { CheckCircle2, TrendingUp, BarChart3, Clock, ArrowRight } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { CASE_STUDIES } from '@/src/constants';
import GlassCard from '@/src/components/GlassCard';
import SectionHeading from '@/src/components/SectionHeading';
import Button from '@/src/components/Button';

const chartData = [
  { name: 'Month 1', traffic: 1200, links: 5 },
  { name: 'Month 2', traffic: 1450, links: 12 },
  { name: 'Month 3', traffic: 1900, links: 25 },
  { name: 'Month 4', traffic: 2400, links: 40 },
  { name: 'Month 5', traffic: 3100, links: 58 },
  { name: 'Month 6', traffic: 4500, links: 72 },
];

export default function CaseStudies() {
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
            Case Studies
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-950">Proven Campaign Growth</h1>
          <p className="text-base md:text-lg text-slate-600 leading-relaxed">
            How structured manual outreach and editorial backlink acquisition drive measurable search growth.
          </p>
        </motion.div>
      </section>

      {/* Main Case Study */}
      <section className="container mx-auto px-6 max-w-6xl">
        {CASE_STUDIES.map((cs) => (
          <div key={cs.id} className="space-y-10">
            <GlassCard className="p-0 overflow-hidden" hover={false}>
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="p-8 md:p-12 space-y-6">
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-semibold uppercase tracking-wider">
                      {cs.clientType}
                    </span>
                    <span className="flex items-center text-slate-500 text-xs font-semibold uppercase tracking-wider">
                      <Clock className="w-3.5 h-3.5 mr-1" /> {cs.duration}
                    </span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-slate-950 leading-tight">
                    {cs.title}
                  </h2>
                  <div className="space-y-2">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      The Challenge
                    </h4>
                    <p className="text-slate-600 leading-relaxed text-base">{cs.challenge}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-6 pt-2">
                    {cs.results.slice(0, 2).map((res, i) => (
                      <div key={i} className="space-y-1">
                        <div className="text-3xl font-bold text-slate-950">{res.split(' ')[0]}</div>
                        <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold">
                          {res.split(' ').slice(1).join(' ')}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-50 border-t lg:border-t-0 lg:border-l border-slate-200/80 p-8 md:p-12 flex flex-col justify-center">
                  <div className="h-[280px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={chartData}>
                        <defs>
                          <linearGradient id="colorTraffic" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#0284c7" stopOpacity={0.22} />
                            <stop offset="95%" stopColor="#0284c7" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                        <XAxis
                          dataKey="name"
                          stroke="#64748b"
                          fontSize={12}
                          tickLine={false}
                          axisLine={false}
                        />
                        <YAxis hide />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#ffffff',
                            border: '1px solid #e2e8f0',
                            borderRadius: '12px',
                            color: '#0f172a',
                            boxShadow: '0 8px 24px -8px rgba(15,23,42,0.12)',
                          }}
                        />
                        <Area
                          type="monotone"
                          dataKey="traffic"
                          stroke="#0284c7"
                          fillOpacity={1}
                          fill="url(#colorTraffic)"
                          strokeWidth={2.5}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                  <p className="mt-6 text-center text-slate-500 text-xs">
                    Illustrative 6-month organic traffic trend across outreach sprints.
                  </p>
                </div>
              </div>
            </GlassCard>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <GlassCard hover={false} className="space-y-5">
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

              <GlassCard hover={false} className="space-y-5">
                <h3 className="text-xl font-bold text-slate-950 flex items-center">
                  <BarChart3 className="w-5 h-5 mr-2.5 text-slate-900" /> Key Results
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
                    Tools Used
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
            </div>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="container mx-auto px-6 max-w-4xl text-center">
        <SectionHeading subtitle="Next Step" title="Ready for Similar Results?" />
        <p className="text-slate-600 max-w-xl mx-auto mb-8 text-base">
          Let&apos;s review your current link profile and map out realistic off-page milestones for your domain.
        </p>
        <Link to="/contact">
          <Button size="lg">
            Book a Strategy Call <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </Link>
      </section>
    </div>
  );
}
