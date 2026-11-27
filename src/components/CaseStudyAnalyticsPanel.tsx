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

const CHART_COLORS = {
  tooltipBg: '#ffffff',
  tooltipBorder: '#e2e8f0',
  tooltipInk: '#0f172a',
  grid: '#f1f5f9',
  axis: '#94a3b8',
  gscClicks: '#4285F4',
  gscImpressions: '#7c3aed',
  ga4Users: '#1A73E8',
  ga4Engaged: '#0F9D58',
  ahrefsDomains: '#2563EB',
  ahrefsDr: '#FF7A00',
  ahrefsRightAxis: '#fb923c',
  semrushTraffic: '#FF642D',
  semrushKeywords: '#93C5FD',
  semrushRightAxis: '#60a5fa',
} as const;

const TOOLTIP_STYLE = {
  backgroundColor: CHART_COLORS.tooltipBg,
  border: `1px solid ${CHART_COLORS.tooltipBorder}`,
  borderRadius: '12px',
  color: CHART_COLORS.tooltipInk,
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
            <span aria-hidden="true" className="w-2.5 h-2.5 rounded-full bg-gsc shrink-0" />
            <span className="text-xs font-bold text-slate-900 truncate">
              Google Search Console
            </span>
          </div>
          <span className="text-xs font-medium text-slate-500 shrink-0">Performance</span>
        </div>

        <div className={cn('grid gap-2', compact ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-4')}>
          <div className="rounded-xl bg-gsc/8 border border-gsc/20 p-2 sm:p-2.5">
            <div className="text-[11px] font-medium text-slate-600">Total clicks</div>
            <div className="text-xs sm:text-base font-bold text-gsc mt-0.5 tabular-nums">
              {study.gscSummary.clicks}
            </div>
          </div>
          <div className="rounded-xl bg-gsc-purple/8 border border-gsc-purple/20 p-2 sm:p-2.5">
            <div className="text-[11px] font-medium text-slate-600">Impressions</div>
            <div className="text-xs sm:text-base font-bold text-gsc-purple mt-0.5 tabular-nums">
              {study.gscSummary.impressions}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-2 sm:p-2.5">
            <div className="text-[11px] font-medium text-slate-600">Avg. CTR</div>
            <div className="text-xs sm:text-base font-bold text-slate-900 mt-0.5 tabular-nums">
              {study.gscSummary.avgCtr}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-2 sm:p-2.5">
            <div className="text-[11px] font-medium text-slate-600">Avg. position</div>
            <div className="text-xs sm:text-base font-bold text-slate-900 mt-0.5 tabular-nums">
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
                  <stop offset="5%" stopColor={CHART_COLORS.gscClicks} stopOpacity={0.2} />
                  <stop offset="95%" stopColor={CHART_COLORS.gscClicks} stopOpacity={0.01} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} vertical={false} />
              <XAxis
                dataKey="period"
                tickFormatter={formatMonthTick}
                stroke={CHART_COLORS.axis}
                fontSize={10}
                tickLine={false}
                axisLine={false}
                interval={0}
                padding={{ left: 6, right: 10 }}
              />
              <YAxis
                yAxisId="left"
                tickFormatter={formatCompact}
                stroke={CHART_COLORS.axis}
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
                stroke={CHART_COLORS.gscClicks}
                fill={`url(#gscClicks-${study.id})`}
                strokeWidth={2.25}
                dot={false}
                activeDot={{ r: 4, fill: CHART_COLORS.gscClicks, strokeWidth: 0 }}
              />
              <Area
                yAxisId="right"
                type="monotone"
                dataKey="gscImpressions"
                name="Impressions"
                stroke={CHART_COLORS.gscImpressions}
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
            <span aria-hidden="true" className="w-2 h-2 rounded-full bg-gsc" /> Clicks
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden="true" className="w-3 border-t-2 border-dashed border-gsc-purple" /> Impressions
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
            <span aria-hidden="true" className="w-2.5 h-2.5 rounded-full bg-ga4-amber shrink-0" />
            <span className="text-xs font-bold text-slate-900 truncate">
              Google Analytics (GA4)
            </span>
          </div>
          <span className="text-xs font-medium text-slate-500 shrink-0">Organic traffic</span>
        </div>

        <div className={cn('grid gap-2', compact ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-4')}>
          <div className="rounded-xl bg-ga4-blue/8 border border-ga4-blue/20 p-2 sm:p-2.5">
            <div className="text-[11px] font-medium text-slate-600">Organic users</div>
            <div className="text-xs sm:text-base font-bold text-ga4-blue mt-0.5 tabular-nums">
              {study.gaSummary.users}
            </div>
          </div>
          <div className="rounded-xl bg-emerald-50/90 border border-emerald-200/80 p-2 sm:p-2.5">
            <div className="text-[11px] font-medium text-slate-600">Sessions</div>
            <div className="text-xs sm:text-base font-bold text-emerald-700 mt-0.5 tabular-nums">
              {study.gaSummary.sessions}
            </div>
          </div>
          <div className="rounded-xl bg-amber-50/70 border border-amber-200/70 p-2 sm:p-2.5">
            <div className="text-[11px] font-medium text-slate-600">Engaged rate</div>
            <div className="text-xs sm:text-base font-bold text-amber-700 mt-0.5 tabular-nums">
              {study.gaSummary.engagementRate}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-2 sm:p-2.5">
            <div className="text-[11px] font-medium text-slate-600">Key events</div>
            <div className="text-xs sm:text-base font-bold text-slate-900 mt-0.5 tabular-nums">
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
                  <stop offset="5%" stopColor={CHART_COLORS.ga4Users} stopOpacity={0.18} />
                  <stop offset="95%" stopColor={CHART_COLORS.ga4Users} stopOpacity={0.01} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} vertical={false} />
              <XAxis
                dataKey="period"
                tickFormatter={formatMonthTick}
                stroke={CHART_COLORS.axis}
                fontSize={10}
                tickLine={false}
                axisLine={false}
                interval={0}
                padding={{ left: 6, right: 10 }}
              />
              <YAxis
                tickFormatter={formatCompact}
                stroke={CHART_COLORS.axis}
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
                stroke={CHART_COLORS.ga4Users}
                fill={`url(#gaUsers-${study.id})`}
                strokeWidth={2.25}
                dot={false}
                activeDot={{ r: 4, fill: CHART_COLORS.ga4Users, strokeWidth: 0 }}
              />
              <Area
                type="monotone"
                dataKey="gaEngagedSessions"
                name="Engaged Sessions"
                stroke={CHART_COLORS.ga4Engaged}
                fillOpacity={0}
                strokeWidth={1.85}
                strokeDasharray="5 3"
                dot={false}
                activeDot={{ r: 3.5, fill: CHART_COLORS.ga4Engaged, strokeWidth: 0 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="flex items-center justify-end gap-4 text-[11px] text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden="true" className="w-2 h-2 rounded-full bg-ga4-blue" /> Organic users
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden="true" className="w-3 border-t-2 border-dashed border-ga4-green" /> Engaged sessions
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
            <span aria-hidden="true" className="w-2.5 h-2.5 rounded-full bg-ahrefs shrink-0" />
            <span className="text-xs font-bold text-slate-900 truncate">
              Ahrefs Site Explorer
            </span>
          </div>
          <span className="text-xs font-medium text-slate-500 shrink-0">DR &amp; domains</span>
        </div>

        <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
          <div className="rounded-xl bg-orange-50/80 border border-orange-200/70 p-2 sm:p-2.5">
            <div className="text-[11px] font-medium text-slate-600">DR growth</div>
            <div className="text-[11px] sm:text-[13px] font-bold text-orange-600 mt-0.5 whitespace-nowrap tabular-nums">
              {study.ahrefsSummary.dr}
            </div>
          </div>
          <div className="rounded-xl bg-blue-50/80 border border-blue-200/70 p-2 sm:p-2.5">
            <div className="text-[11px] font-medium text-slate-600">Ref. domains</div>
            <div className="text-[11px] sm:text-[13px] font-bold text-blue-700 mt-0.5 tabular-nums">
              {study.ahrefsSummary.refDomains}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-2 sm:p-2.5">
            <div className="text-[11px] font-medium text-slate-600">Backlinks</div>
            <div className="text-[11px] sm:text-[13px] font-bold text-slate-900 mt-0.5 tabular-nums">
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
                  <stop offset="5%" stopColor={CHART_COLORS.ahrefsDomains} stopOpacity={0.18} />
                  <stop offset="95%" stopColor={CHART_COLORS.ahrefsDomains} stopOpacity={0.01} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} vertical={false} />
              <XAxis
                dataKey="period"
                tickFormatter={formatMonthTick}
                stroke={CHART_COLORS.axis}
                fontSize={10}
                tickLine={false}
                axisLine={false}
                interval={0}
                padding={{ left: 6, right: 10 }}
              />
              <YAxis
                yAxisId="left"
                stroke={CHART_COLORS.axis}
                fontSize={10}
                tickLine={false}
                axisLine={false}
                width={32}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                domain={['dataMin - 4', 'dataMax + 3']}
                stroke={CHART_COLORS.ahrefsRightAxis}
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
                stroke={CHART_COLORS.ahrefsDomains}
                fill={`url(#ahrefsRef-${study.id})`}
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 3.5, fill: CHART_COLORS.ahrefsDomains, strokeWidth: 0 }}
              />
              <Line
                yAxisId="right"
                type="stepAfter"
                dataKey="ahrefsDR"
                name="Domain Rating (DR)"
                stroke={CHART_COLORS.ahrefsDr}
                strokeWidth={2.25}
                dot={false}
                activeDot={{ r: 4, fill: CHART_COLORS.ahrefsDr, strokeWidth: 0 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <div className="flex items-center justify-end gap-4 text-[11px] text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden="true" className="w-2 h-2 rounded-full bg-ahrefs-blue" /> Ref. domains
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden="true" className="w-3 border-t-2 border-ahrefs" /> DR (step)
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
            <span aria-hidden="true" className="w-2.5 h-2.5 rounded-full bg-semrush shrink-0" />
            <span className="text-xs font-bold text-slate-900 truncate">
              Semrush Organic Research
            </span>
          </div>
          <span className="text-xs font-medium text-slate-500 shrink-0">Traffic &amp; keywords</span>
        </div>

        <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
          <div className="rounded-xl bg-semrush/8 border border-semrush/20 p-2 sm:p-2.5">
            <div className="text-[11px] font-medium text-slate-600">Org. traffic</div>
            <div className="text-[11px] sm:text-[13px] font-bold text-semrush-ink mt-0.5 whitespace-nowrap tabular-nums">
              {study.semrushSummary.traffic}
            </div>
          </div>
          <div className="rounded-xl bg-sky-50 border border-sky-200/70 p-2 sm:p-2.5">
            <div className="text-[11px] font-medium text-slate-600">Keywords</div>
            <div className="text-[11px] sm:text-[13px] font-bold text-sky-700 mt-0.5 tabular-nums">
              {study.semrushSummary.keywords}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-2 sm:p-2.5">
            <div className="text-[11px] font-medium text-slate-600">Top 10</div>
            <div className="text-[11px] sm:text-[13px] font-bold text-slate-900 mt-0.5 tabular-nums">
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
                  <stop offset="5%" stopColor={CHART_COLORS.semrushTraffic} stopOpacity={0.22} />
                  <stop offset="95%" stopColor={CHART_COLORS.semrushTraffic} stopOpacity={0.01} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} vertical={false} />
              <XAxis
                dataKey="period"
                tickFormatter={formatMonthTick}
                stroke={CHART_COLORS.axis}
                fontSize={10}
                tickLine={false}
                axisLine={false}
                interval={0}
                padding={{ left: 6, right: 10 }}
              />
              <YAxis
                yAxisId="left"
                tickFormatter={formatCompact}
                stroke={CHART_COLORS.axis}
                fontSize={10}
                tickLine={false}
                axisLine={false}
                width={34}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                tickFormatter={formatCompact}
                stroke={CHART_COLORS.semrushRightAxis}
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
                fill={CHART_COLORS.semrushKeywords}
                fillOpacity={0.7}
                barSize={7}
                radius={[3, 3, 0, 0]}
              />
              <Area
                yAxisId="left"
                type="monotone"
                dataKey="semrushTraffic"
                name="Est. Organic Traffic"
                stroke={CHART_COLORS.semrushTraffic}
                fill={`url(#semrushTraffic-${study.id})`}
                strokeWidth={2.25}
                dot={false}
                activeDot={{ r: 4, fill: CHART_COLORS.semrushTraffic, strokeWidth: 0 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <div className="flex items-center justify-end gap-4 text-[11px] text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden="true" className="w-2 h-2 rounded-full bg-semrush" /> Org. traffic
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden="true" className="w-2.5 h-2 rounded-xs bg-semrush-bar" /> Keywords
          </span>
        </div>
      </div>
    </div>
  );
}

const PLATFORMS: { key: PlatformKey; label: string; dotClass: string }[] = [
  { key: 'gsc', label: 'Search Console', dotClass: 'bg-gsc' },
  { key: 'ga4', label: 'Google Analytics', dotClass: 'bg-ga4-amber' },
  { key: 'ahrefs', label: 'Ahrefs', dotClass: 'bg-ahrefs' },
  { key: 'semrush', label: 'Semrush', dotClass: 'bg-semrush' },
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
        <p className="text-[11px] text-slate-500 text-right">
          Estimated Google Search Console, Google Analytics (GA4), Ahrefs, and Semrush campaign progression snapshots.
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
            <span aria-hidden="true" className={cn('w-1.5 h-1.5 rounded-full shrink-0', p.dotClass)} />
            {p.label}
          </button>
        ))}
      </div>

      {activePlatform === 'gsc' && <GscPanel study={study} compact />}
      {activePlatform === 'ga4' && <Ga4Panel study={study} compact />}
      {activePlatform === 'ahrefs' && <AhrefsPanel study={study} />}
      {activePlatform === 'semrush' && <SemrushPanel study={study} />}

      <p className="text-[11px] text-slate-500">
        Estimated Google Search Console, Google Analytics (GA4), Ahrefs, and Semrush progression snapshot.
      </p>
    </div>
  );
}
