import { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  Line,
  Bar,
  ComposedChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import type { CaseStudy, CaseStudyTelemetryPoint } from '@/src/constants';
import { cn } from '@/src/lib/utils';

type PlatformKey = 'gsc' | 'ga4' | 'ahrefs' | 'semrush';

interface CaseStudyAnalyticsPanelProps {
  study: CaseStudy;
  layout?: 'tabs' | 'grid';
}

const TOOLTIP_STYLE = {
  backgroundColor: '#ffffff',
  border: '1px solid #e2e8f0',
  borderRadius: '12px',
  color: '#0f172a',
  fontSize: '12px',
  boxShadow: '0 10px 26px -8px rgba(15,23,42,0.14)',
  padding: '8px 12px',
};

function formatCompact(value: number): string {
  if (value >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  }
  if (value >= 1_000) {
    return `${(value / 1_000).toFixed(value >= 10_000 ? 0 : 1).replace(/\.0$/, '')}K`;
  }
  return String(value);
}

function formatMonthTick(period: string): string {
  return period.includes('·') ? '' : period;
}

function resolvePeriodLabel(data: CaseStudyTelemetryPoint[], period: string): string {
  return data.find((d) => d.period === period)?.label ?? period;
}

function GscPanel({ study, compact = false }: { study: CaseStudy; compact?: boolean }) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4 shadow-2xs min-w-0 flex flex-col justify-between">
      <div className="space-y-3 sm:space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-[#4285F4] shrink-0" />
            <span className="text-xs font-bold text-slate-900 truncate">
              Google Search Console
            </span>
          </div>
          <span className="text-[11px] font-mono text-slate-400 shrink-0">Performance</span>
        </div>

        <div className={cn('grid gap-2', compact ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-4')}>
          <div className="rounded-xl bg-[#4285F4]/8 border border-[#4285F4]/20 p-2 sm:p-2.5">
            <div className="text-[10px] sm:text-[11px] font-medium text-slate-600">Total Clicks</div>
            <div className="text-xs sm:text-base font-bold text-[#1a73e8] mt-0.5">
              {study.gscSummary.clicks}
            </div>
          </div>
          <div className="rounded-xl bg-[#7c3aed]/8 border border-[#7c3aed]/20 p-2 sm:p-2.5">
            <div className="text-[10px] sm:text-[11px] font-medium text-slate-600">Impressions</div>
            <div className="text-xs sm:text-base font-bold text-[#6d28d9] mt-0.5">
              {study.gscSummary.impressions}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-2 sm:p-2.5">
            <div className="text-[10px] sm:text-[11px] font-medium text-slate-600">Avg. CTR</div>
            <div className="text-xs sm:text-base font-bold text-slate-900 mt-0.5">
              {study.gscSummary.avgCtr}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-2 sm:p-2.5">
            <div className="text-[10px] sm:text-[11px] font-medium text-slate-600">Avg. Position</div>
            <div className="text-xs sm:text-base font-bold text-slate-900 mt-0.5">
              {study.gscSummary.avgPos}
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <div className="h-[168px] sm:h-[185px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={study.telemetry} margin={{ top: 8, right: 6, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id={`gscClicks-${study.id}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4285F4" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#4285F4" stopOpacity={0.01} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis
                dataKey="period"
                tickFormatter={formatMonthTick}
                stroke="#94a3b8"
                fontSize={10}
                tickLine={false}
                axisLine={false}
                interval={0}
                padding={{ left: 6, right: 10 }}
              />
              <YAxis
                yAxisId="left"
                tickFormatter={formatCompact}
                stroke="#94a3b8"
                fontSize={10}
                tickLine={false}
                axisLine={false}
                width={34}
              />
              <YAxis yAxisId="right" orientation="right" hide />
              <Tooltip
                contentStyle={TOOLTIP_STYLE}
                labelFormatter={(label) => resolvePeriodLabel(study.telemetry, String(label))}
              />
              <Area
                yAxisId="left"
                type="monotone"
                dataKey="gscClicks"
                name="Clicks"
                stroke="#4285F4"
                fill={`url(#gscClicks-${study.id})`}
                strokeWidth={2.25}
                dot={false}
                activeDot={{ r: 4, fill: '#4285F4', strokeWidth: 0 }}
              />
              <Area
                yAxisId="right"
                type="monotone"
                dataKey="gscImpressions"
                name="Impressions"
                stroke="#7c3aed"
                fillOpacity={0}
                strokeWidth={1.75}
                strokeDasharray="4 3"
                dot={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="flex items-center justify-end gap-4 text-[11px] text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#4285F4]" /> Clicks
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 border-t-2 border-dashed border-[#7c3aed]" /> Impressions
          </span>
        </div>
      </div>
    </div>
  );
}

function Ga4Panel({ study, compact = false }: { study: CaseStudy; compact?: boolean }) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4 shadow-2xs min-w-0 flex flex-col justify-between">
      <div className="space-y-3 sm:space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-[#F9AB00] shrink-0" />
            <span className="text-xs font-bold text-slate-900 truncate">
              Google Analytics (GA4)
            </span>
          </div>
          <span className="text-[11px] font-mono text-slate-400 shrink-0">Organic Traffic</span>
        </div>

        <div className={cn('grid gap-2', compact ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-4')}>
          <div className="rounded-xl bg-[#1A73E8]/8 border border-[#1A73E8]/20 p-2 sm:p-2.5">
            <div className="text-[10px] sm:text-[11px] font-medium text-slate-600">Organic Users</div>
            <div className="text-xs sm:text-base font-bold text-[#1A73E8] mt-0.5">
              {study.gaSummary.users}
            </div>
          </div>
          <div className="rounded-xl bg-emerald-50/90 border border-emerald-200/80 p-2 sm:p-2.5">
            <div className="text-[10px] sm:text-[11px] font-medium text-slate-600">Sessions</div>
            <div className="text-xs sm:text-base font-bold text-emerald-700 mt-0.5">
              {study.gaSummary.sessions}
            </div>
          </div>
          <div className="rounded-xl bg-amber-50/70 border border-amber-200/70 p-2 sm:p-2.5">
            <div className="text-[10px] sm:text-[11px] font-medium text-slate-600">Engaged Rate</div>
            <div className="text-xs sm:text-base font-bold text-amber-700 mt-0.5">
              {study.gaSummary.engagementRate}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-2 sm:p-2.5">
            <div className="text-[10px] sm:text-[11px] font-medium text-slate-600">Key Events</div>
            <div className="text-xs sm:text-base font-bold text-slate-900 mt-0.5">
              {study.gaSummary.keyEvents}
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <div className="h-[168px] sm:h-[185px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={study.telemetry} margin={{ top: 8, right: 6, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id={`gaUsers-${study.id}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1A73E8" stopOpacity={0.18} />
                  <stop offset="95%" stopColor="#1A73E8" stopOpacity={0.01} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis
                dataKey="period"
                tickFormatter={formatMonthTick}
                stroke="#94a3b8"
                fontSize={10}
                tickLine={false}
                axisLine={false}
                interval={0}
                padding={{ left: 6, right: 10 }}
              />
              <YAxis
                tickFormatter={formatCompact}
                stroke="#94a3b8"
                fontSize={10}
                tickLine={false}
                axisLine={false}
                width={34}
              />
              <Tooltip
                contentStyle={TOOLTIP_STYLE}
                labelFormatter={(label) => resolvePeriodLabel(study.telemetry, String(label))}
              />
              <Area
                type="monotone"
                dataKey="gaUsers"
                name="Organic Users"
                stroke="#1A73E8"
                fill={`url(#gaUsers-${study.id})`}
                strokeWidth={2.25}
                dot={false}
                activeDot={{ r: 4, fill: '#1A73E8', strokeWidth: 0 }}
              />
              <Area
                type="monotone"
                dataKey="gaEngagedSessions"
                name="Engaged Sessions"
                stroke="#0F9D58"
                fillOpacity={0}
                strokeWidth={1.85}
                strokeDasharray="5 3"
                dot={false}
                activeDot={{ r: 3.5, fill: '#0F9D58', strokeWidth: 0 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="flex items-center justify-end gap-4 text-[11px] text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#1A73E8]" /> Organic Users
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 border-t-2 border-dashed border-[#0F9D58]" /> Engaged Sessions
          </span>
        </div>
      </div>
    </div>
  );
}

function AhrefsPanel({ study }: { study: CaseStudy }) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4 shadow-2xs min-w-0 flex flex-col justify-between">
      <div className="space-y-3 sm:space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF7A00] shrink-0" />
            <span className="text-xs font-bold text-slate-900 truncate">
              Ahrefs Site Explorer
            </span>
          </div>
          <span className="text-[11px] font-mono text-slate-400 shrink-0">DR &amp; Domains</span>
        </div>

        <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
          <div className="rounded-xl bg-orange-50/80 border border-orange-200/70 p-2 sm:p-2.5">
            <div className="text-[10px] font-medium text-slate-600">DR Growth</div>
            <div className="text-[11px] sm:text-[13px] font-bold text-orange-600 mt-0.5 whitespace-nowrap">
              {study.ahrefsSummary.dr}
            </div>
          </div>
          <div className="rounded-xl bg-blue-50/80 border border-blue-200/70 p-2 sm:p-2.5">
            <div className="text-[10px] font-medium text-slate-600">Ref. Domains</div>
            <div className="text-[11px] sm:text-[13px] font-bold text-blue-700 mt-0.5">
              {study.ahrefsSummary.refDomains}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-2 sm:p-2.5">
            <div className="text-[10px] font-medium text-slate-600">Backlinks</div>
            <div className="text-[11px] sm:text-[13px] font-bold text-slate-900 mt-0.5">
              {study.ahrefsSummary.backlinks}
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <div className="h-[168px] sm:h-[185px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={study.telemetry} margin={{ top: 8, right: 2, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id={`ahrefsRef-${study.id}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563EB" stopOpacity={0.18} />
                  <stop offset="95%" stopColor="#2563EB" stopOpacity={0.01} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis
                dataKey="period"
                tickFormatter={formatMonthTick}
                stroke="#94a3b8"
                fontSize={10}
                tickLine={false}
                axisLine={false}
                interval={0}
                padding={{ left: 6, right: 10 }}
              />
              <YAxis
                yAxisId="left"
                stroke="#94a3b8"
                fontSize={10}
                tickLine={false}
                axisLine={false}
                width={32}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                domain={['dataMin - 4', 'dataMax + 3']}
                stroke="#fb923c"
                fontSize={10}
                tickLine={false}
                axisLine={false}
                width={28}
                tickFormatter={(v) => `${v}`}
              />
              <Tooltip
                contentStyle={TOOLTIP_STYLE}
                labelFormatter={(label) => resolvePeriodLabel(study.telemetry, String(label))}
              />
              <Area
                yAxisId="left"
                type="monotone"
                dataKey="ahrefsRefDomains"
                name="Referring Domains"
                stroke="#2563EB"
                fill={`url(#ahrefsRef-${study.id})`}
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 3.5, fill: '#2563EB', strokeWidth: 0 }}
              />
              <Line
                yAxisId="right"
                type="stepAfter"
                dataKey="ahrefsDR"
                name="Domain Rating (DR)"
                stroke="#FF7A00"
                strokeWidth={2.25}
                dot={false}
                activeDot={{ r: 4, fill: '#FF7A00', strokeWidth: 0 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <div className="flex items-center justify-end gap-4 text-[11px] text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#2563EB]" /> Ref. Domains
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 border-t-2 border-[#FF7A00]" /> DR (Step)
          </span>
        </div>
      </div>
    </div>
  );
}

function SemrushPanel({ study }: { study: CaseStudy }) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4 shadow-2xs min-w-0 flex flex-col justify-between">
      <div className="space-y-3 sm:space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF642D] shrink-0" />
            <span className="text-xs font-bold text-slate-900 truncate">
              Semrush Organic Research
            </span>
          </div>
          <span className="text-[11px] font-mono text-slate-400 shrink-0">Traffic &amp; Keywords</span>
        </div>

        <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
          <div className="rounded-xl bg-[#FF642D]/8 border border-[#FF642D]/20 p-2 sm:p-2.5">
            <div className="text-[10px] font-medium text-slate-600">Org. Traffic</div>
            <div className="text-[11px] sm:text-[13px] font-bold text-[#e24e1b] mt-0.5 whitespace-nowrap">
              {study.semrushSummary.traffic}
            </div>
          </div>
          <div className="rounded-xl bg-sky-50 border border-sky-200/70 p-2 sm:p-2.5">
            <div className="text-[10px] font-medium text-slate-600">Keywords</div>
            <div className="text-[11px] sm:text-[13px] font-bold text-sky-700 mt-0.5">
              {study.semrushSummary.keywords}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-2 sm:p-2.5">
            <div className="text-[10px] font-medium text-slate-600">Top 10</div>
            <div className="text-[11px] sm:text-[13px] font-bold text-slate-900 mt-0.5">
              {study.semrushSummary.top10}
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <div className="h-[168px] sm:h-[185px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={study.telemetry} margin={{ top: 8, right: 2, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id={`semrushTraffic-${study.id}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FF642D" stopOpacity={0.22} />
                  <stop offset="95%" stopColor="#FF642D" stopOpacity={0.01} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis
                dataKey="period"
                tickFormatter={formatMonthTick}
                stroke="#94a3b8"
                fontSize={10}
                tickLine={false}
                axisLine={false}
                interval={0}
                padding={{ left: 6, right: 10 }}
              />
              <YAxis
                yAxisId="left"
                tickFormatter={formatCompact}
                stroke="#94a3b8"
                fontSize={10}
                tickLine={false}
                axisLine={false}
                width={34}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                tickFormatter={formatCompact}
                stroke="#60a5fa"
                fontSize={10}
                tickLine={false}
                axisLine={false}
                width={32}
              />
              <Tooltip
                contentStyle={TOOLTIP_STYLE}
                labelFormatter={(label) => resolvePeriodLabel(study.telemetry, String(label))}
              />
              <Bar
                yAxisId="right"
                dataKey="semrushKeywords"
                name="Ranking Keywords"
                fill="#93C5FD"
                fillOpacity={0.7}
                barSize={7}
                radius={[3, 3, 0, 0]}
              />
              <Area
                yAxisId="left"
                type="monotone"
                dataKey="semrushTraffic"
                name="Est. Organic Traffic"
                stroke="#FF642D"
                fill={`url(#semrushTraffic-${study.id})`}
                strokeWidth={2.25}
                dot={false}
                activeDot={{ r: 4, fill: '#FF642D', strokeWidth: 0 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <div className="flex items-center justify-end gap-4 text-[11px] text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#FF642D]" /> Org. Traffic
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2 rounded-xs bg-[#93C5FD]" /> Keywords
          </span>
        </div>
      </div>
    </div>
  );
}

const PLATFORMS: { key: PlatformKey; label: string; dotColor: string }[] = [
  { key: 'gsc', label: 'Search Console', dotColor: 'bg-[#4285F4]' },
  { key: 'ga4', label: 'Google Analytics', dotColor: 'bg-[#F9AB00]' },
  { key: 'ahrefs', label: 'Ahrefs', dotColor: 'bg-[#FF7A00]' },
  { key: 'semrush', label: 'Semrush', dotColor: 'bg-[#FF642D]' },
];

export default function CaseStudyAnalyticsPanel({
  study,
  layout = 'tabs',
}: CaseStudyAnalyticsPanelProps) {
  const [activePlatform, setActivePlatform] = useState<PlatformKey>('gsc');

  if (layout === 'grid') {
    return (
      <div className="space-y-3">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 items-stretch">
          <GscPanel study={study} />
          <Ga4Panel study={study} />
          <AhrefsPanel study={study} />
          <SemrushPanel study={study} />
        </div>
        <p className="text-[11px] text-slate-400 text-right">
          Estimated Google Search Console, Google Analytics (GA4), Ahrefs &amp; Semrush campaign progression snapshots.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full space-y-3">
      <div className="grid grid-cols-2 sm:inline-flex items-center gap-1 rounded-2xl sm:rounded-full bg-white border border-slate-200 p-1 w-full sm:w-auto">
        {PLATFORMS.map((p) => (
          <button
            key={p.key}
            type="button"
            onClick={() => setActivePlatform(p.key)}
            className={cn(
              'inline-flex items-center justify-center sm:justify-start gap-1.5 px-3 py-2 sm:py-1.5 rounded-xl sm:rounded-full text-[11px] sm:text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap',
              activePlatform === p.key
                ? 'bg-slate-950 text-white'
                : 'text-slate-600 hover:text-slate-950'
            )}
          >
            <span className={cn('w-1.5 h-1.5 rounded-full shrink-0', p.dotColor)} />
            {p.label}
          </button>
        ))}
      </div>

      {activePlatform === 'gsc' && <GscPanel study={study} compact />}
      {activePlatform === 'ga4' && <Ga4Panel study={study} compact />}
      {activePlatform === 'ahrefs' && <AhrefsPanel study={study} />}
      {activePlatform === 'semrush' && <SemrushPanel study={study} />}

      <p className="text-[11px] text-slate-400">
        Estimated Google Search Console, Google Analytics (GA4), Ahrefs &amp; Semrush progression snapshot.
      </p>
    </div>
  );
}
