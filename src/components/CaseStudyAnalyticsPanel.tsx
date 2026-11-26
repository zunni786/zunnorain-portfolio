import { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import type { CaseStudy } from '@/src/constants';
import { cn } from '@/src/lib/utils';

type PlatformKey = 'gsc' | 'ahrefs' | 'semrush';

interface CaseStudyAnalyticsPanelProps {
  study: CaseStudy;
  layout?: 'tabs' | 'grid';
}

const TOOLTIP_STYLE = {
  backgroundColor: '#ffffff',
  border: '1px solid #e2e8f0',
  borderRadius: '10px',
  color: '#0f172a',
  fontSize: '12px',
  boxShadow: '0 8px 24px -8px rgba(15,23,42,0.12)',
};

function GscPanel({ study, compact = false }: { study: CaseStudy; compact?: boolean }) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 shadow-2xs min-w-0">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2.5 h-2.5 rounded-full bg-[#4285F4] shrink-0" />
          <span className="text-xs font-bold text-slate-900 truncate">
            Google Search Console
          </span>
        </div>
        <span className="text-[11px] font-mono text-slate-400 shrink-0">Performance</span>
      </div>

      <div className={cn('grid gap-2.5', compact ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-4')}>
        <div className="rounded-xl bg-[#4285F4]/8 border border-[#4285F4]/20 p-2.5">
          <div className="text-[11px] font-medium text-slate-600">Total Clicks</div>
          <div className="text-sm sm:text-base font-bold text-[#1a73e8] mt-0.5">
            {study.gscSummary.clicks}
          </div>
        </div>
        <div className="rounded-xl bg-[#7c3aed]/8 border border-[#7c3aed]/20 p-2.5">
          <div className="text-[11px] font-medium text-slate-600">Impressions</div>
          <div className="text-sm sm:text-base font-bold text-[#6d28d9] mt-0.5">
            {study.gscSummary.impressions}
          </div>
        </div>
        <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-2.5">
          <div className="text-[11px] font-medium text-slate-600">Avg. CTR</div>
          <div className="text-sm sm:text-base font-bold text-slate-900 mt-0.5">
            {study.gscSummary.avgCtr}
          </div>
        </div>
        <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-2.5">
          <div className="text-[11px] font-medium text-slate-600">Avg. Position</div>
          <div className="text-sm sm:text-base font-bold text-slate-900 mt-0.5">
            {study.gscSummary.avgPos}
          </div>
        </div>
      </div>

      <div className="h-[180px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={study.telemetry}>
            <defs>
              <linearGradient id={`gscClicks-${study.id}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4285F4" stopOpacity={0.22} />
                <stop offset="95%" stopColor="#4285F4" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
            <XAxis
              dataKey="month"
              stroke="#64748b"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              interval={0}
              padding={{ left: 10, right: 10 }}
            />
            <YAxis yAxisId="left" hide />
            <YAxis yAxisId="right" orientation="right" hide />
            <Tooltip contentStyle={TOOLTIP_STYLE} />
            <Area
              yAxisId="left"
              type="monotone"
              dataKey="gscClicks"
              name="Clicks"
              stroke="#4285F4"
              fill={`url(#gscClicks-${study.id})`}
              strokeWidth={2.5}
            />
            <Area
              yAxisId="right"
              type="monotone"
              dataKey="gscImpressions"
              name="Impressions"
              stroke="#7c3aed"
              fillOpacity={0}
              strokeWidth={2}
              strokeDasharray="4 4"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function AhrefsPanel({ study }: { study: CaseStudy }) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 shadow-2xs min-w-0 flex flex-col justify-between">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-[#f97316] shrink-0" />
            <span className="text-xs font-bold text-slate-900 truncate">Ahrefs Authority</span>
          </div>
          <span className="text-[11px] font-mono text-slate-400 shrink-0">DR &amp; Domains</span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-xl bg-orange-50/70 border border-orange-200/70 p-2.5">
            <div className="text-[10px] font-medium text-slate-600">DR Growth</div>
            <div className="text-xs sm:text-[13px] font-bold text-orange-600 mt-0.5 whitespace-nowrap">
              {study.ahrefsSummary.dr}
            </div>
          </div>
          <div className="rounded-xl bg-blue-50/70 border border-blue-200/70 p-2.5">
            <div className="text-[10px] font-medium text-slate-600">Ref. Domains</div>
            <div className="text-xs sm:text-[13px] font-bold text-blue-700 mt-0.5">
              {study.ahrefsSummary.refDomains}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-2.5">
            <div className="text-[10px] font-medium text-slate-600">Backlinks</div>
            <div className="text-xs sm:text-[13px] font-bold text-slate-900 mt-0.5">
              {study.ahrefsSummary.backlinks}
            </div>
          </div>
        </div>
      </div>

      <div className="h-[180px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={study.telemetry}>
            <defs>
              <linearGradient id={`ahrefsRef-${study.id}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2563eb" stopOpacity={0.22} />
                <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
            <XAxis
              dataKey="month"
              stroke="#64748b"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              interval={0}
              padding={{ left: 10, right: 10 }}
            />
            <YAxis yAxisId="left" hide />
            <YAxis yAxisId="right" orientation="right" hide />
            <Tooltip contentStyle={TOOLTIP_STYLE} />
            <Area
              yAxisId="left"
              type="monotone"
              dataKey="ahrefsRefDomains"
              name="Referring Domains"
              stroke="#2563eb"
              fill={`url(#ahrefsRef-${study.id})`}
              strokeWidth={2.5}
            />
            <Area
              yAxisId="right"
              type="monotone"
              dataKey="ahrefsDR"
              name="Domain Rating (DR)"
              stroke="#f97316"
              fillOpacity={0}
              strokeWidth={2.5}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function SemrushPanel({ study }: { study: CaseStudy }) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 shadow-2xs min-w-0 flex flex-col justify-between">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff642d] shrink-0" />
            <span className="text-xs font-bold text-slate-900 truncate">Semrush Growth</span>
          </div>
          <span className="text-[11px] font-mono text-slate-400 shrink-0">Traffic &amp; Clusters</span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-xl bg-[#ff642d]/8 border border-[#ff642d]/20 p-2.5">
            <div className="text-[10px] font-medium text-slate-600">Org. Traffic</div>
            <div className="text-xs sm:text-[13px] font-bold text-[#e24e1b] mt-0.5 whitespace-nowrap">
              {study.semrushSummary.traffic}
            </div>
          </div>
          <div className="rounded-xl bg-sky-50 border border-sky-200/70 p-2.5">
            <div className="text-[10px] font-medium text-slate-600">Keywords</div>
            <div className="text-xs sm:text-[13px] font-bold text-sky-700 mt-0.5">
              {study.semrushSummary.keywords}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-2.5">
            <div className="text-[10px] font-medium text-slate-600">Top 10</div>
            <div className="text-xs sm:text-[13px] font-bold text-slate-900 mt-0.5">
              {study.semrushSummary.top10}
            </div>
          </div>
        </div>
      </div>

      <div className="h-[180px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={study.telemetry}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
            <XAxis
              dataKey="month"
              stroke="#64748b"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              interval={0}
            />
            <YAxis yAxisId="left" hide />
            <YAxis yAxisId="right" orientation="right" hide />
            <Tooltip contentStyle={TOOLTIP_STYLE} />
            <Bar
              yAxisId="left"
              dataKey="semrushTraffic"
              name="Monthly Traffic"
              fill="#ff642d"
              radius={[6, 6, 0, 0]}
            />
            <Bar
              yAxisId="right"
              dataKey="semrushKeywords"
              name="Cluster Keywords"
              fill="#0284c7"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

const PLATFORMS: { key: PlatformKey; label: string }[] = [
  { key: 'gsc', label: 'Search Console' },
  { key: 'ahrefs', label: 'Ahrefs' },
  { key: 'semrush', label: 'Semrush' },
];

export default function CaseStudyAnalyticsPanel({
  study,
  layout = 'tabs',
}: CaseStudyAnalyticsPanelProps) {
  const [activePlatform, setActivePlatform] = useState<PlatformKey>('gsc');

  if (layout === 'grid') {
    return (
      <div className="space-y-3">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
          <GscPanel study={study} compact />
          <AhrefsPanel study={study} />
          <SemrushPanel study={study} />
        </div>
        <p className="text-[11px] text-slate-400 text-right">
          Representative Search Console, Ahrefs &amp; Semrush campaign progression snapshots.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full space-y-3">
      <div className="inline-flex items-center gap-1 rounded-full bg-white border border-slate-200 p-1">
        {PLATFORMS.map((p) => (
          <button
            key={p.key}
            type="button"
            onClick={() => setActivePlatform(p.key)}
            className={cn(
              'px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer',
              activePlatform === p.key
                ? 'bg-slate-950 text-white'
                : 'text-slate-600 hover:text-slate-950'
            )}
          >
            {p.label}
          </button>
        ))}
      </div>

      {activePlatform === 'gsc' && <GscPanel study={study} />}
      {activePlatform === 'ahrefs' && <AhrefsPanel study={study} />}
      {activePlatform === 'semrush' && <SemrushPanel study={study} />}

      <p className="text-[11px] text-slate-400">
        Representative Search Console, Ahrefs &amp; Semrush progression snapshot.
      </p>
    </div>
  );
}
