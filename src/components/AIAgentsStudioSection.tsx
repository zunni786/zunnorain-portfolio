import { useState, useMemo } from 'react';
import {
  ArrowUpRight,
  Bot,
  Check,
  CheckCircle2,
  Cpu,
  Download,
  ExternalLink,
  FileText,
  Film,
  Layers,
  Mail,
  Terminal,
} from 'lucide-react';
import Button from '@/src/components/Button';
import GlassCard from '@/src/components/GlassCard';
import ScrollReveal from '@/src/components/ScrollReveal';
import SectionHeading from '@/src/components/SectionHeading';
import {
  AGENT1_SAMPLE,
  AGENT_ROSTER,
  AI_STUDIO_PDF_URL,
  AI_STUDIO_URL,
  ARCHITECTURE_LAYERS,
  OUTREACH_LOGS_SAMPLE,
  RECENT_PUBLICATIONS,
  SCHEDULER_TELEMETRY,
  SCHEMA_PREVIEW,
  STUDIO_SCREENSHOTS,
  STUDIO_STATS,
  URDU_SCRIPT_SAMPLE,
  VIDEO_OUTPUTS_SAMPLE,
  type AgentSpec,
} from '@/src/data/aiStudioShowcase';
import { cn } from '@/src/lib/utils';

type AgentFilter = 'all' | 'core' | 'media';
type OutputTab = 'agent1' | 'agent2' | 'agent3' | 'media';

const ACCENT_STYLES: Record<AgentSpec['accent'], { iconBg: string; tag: string; check: string }> = {
  slate: {
    iconBg: 'bg-slate-950 text-white',
    tag: 'bg-slate-100 text-slate-800',
    check: 'text-slate-900',
  },
  blue: {
    iconBg: 'bg-sky-50 border border-sky-200 text-sky-700',
    tag: 'bg-sky-50 text-sky-800',
    check: 'text-sky-600',
  },
  amber: {
    iconBg: 'bg-amber-50 border border-amber-200 text-amber-700',
    tag: 'bg-amber-50 text-amber-800',
    check: 'text-amber-600',
  },
  emerald: {
    iconBg: 'bg-emerald-50 border border-emerald-200 text-emerald-700',
    tag: 'bg-emerald-50 text-emerald-800',
    check: 'text-emerald-600',
  },
  violet: {
    iconBg: 'bg-indigo-50 border border-indigo-200 text-indigo-700',
    tag: 'bg-indigo-50 text-indigo-800',
    check: 'text-indigo-600',
  },
};

export default function AIAgentsStudioSection() {
  const [activeShotId, setActiveShotId] = useState<string>(STUDIO_SCREENSHOTS[0].id);
  const [agentFilter, setAgentFilter] = useState<AgentFilter>('all');
  const [outputTab, setOutputTab] = useState<OutputTab>('agent1');

  const activeShot = useMemo(
    () => STUDIO_SCREENSHOTS.find((shot) => shot.id === activeShotId) ?? STUDIO_SCREENSHOTS[0],
    [activeShotId]
  );

  const visibleAgents = useMemo(() => {
    if (agentFilter === 'all') return AGENT_ROSTER;
    return AGENT_ROSTER.filter((agent) => agent.category === agentFilter);
  }, [agentFilter]);

  return (
    <section
      id="ai-agents-studio"
      className="container mx-auto px-4 sm:px-6 max-w-6xl space-y-10 sm:space-y-12"
    >
      <div className="space-y-6">
        <SectionHeading
          title="TOOLty 9-Agent AI Operations & Media Studio"
          subtitle="Full-stack multi-agent digital factory I architected with an interactive 3D Three.js operations floor, 23-step Semantic SEO publishing, throttled partner outreach, and automated short-form video mastering."
          className="mb-0 sm:mb-0 md:mb-0"
        />

        {/* Quick Actions Bar */}
        <ScrollReveal variant="fade" className="flex flex-wrap items-center justify-center gap-3">
          <a href={AI_STUDIO_URL} target="_blank" rel="noreferrer">
            <Button size="md">
              Open Live 3D Studio <ArrowUpRight className="ml-2 w-4 h-4" aria-hidden="true" />
            </Button>
          </a>
          <a
            href={AI_STUDIO_PDF_URL}
            download="TOOLty_AI_Agents_Case_Study.pdf"
            target="_blank"
            rel="noreferrer"
          >
            <Button variant="outline" size="md">
              <Download className="mr-2 w-4 h-4" aria-hidden="true" />
              Download 6-Page PDF Case Study
            </Button>
          </a>
        </ScrollReveal>
      </div>

      {/* Verified Live Production Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
        {STUDIO_STATS.map((stat, idx) => (
          <ScrollReveal key={stat.label} delay={idx * 0.03} variant="scale">
            <GlassCard hover={false} className="text-center p-4 sm:p-5 h-full flex flex-col justify-center">
              <div className="text-2xl sm:text-3xl font-display font-bold text-slate-950 tabular-nums">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-semibold text-slate-900 mt-1">
                {stat.label}
              </div>
              <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">{stat.detail}</p>
            </GlassCard>
          </ScrollReveal>
        ))}
      </div>

      {/* Interactive 5-Screenshot 3D Studio & Console Viewer */}
      <ScrollReveal variant="scale" className="space-y-4">
        <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
          {STUDIO_SCREENSHOTS.map((shot) => (
            <button
              key={shot.id}
              type="button"
              onClick={() => setActiveShotId(shot.id)}
              className={cn(
                'px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs font-semibold transition-[background-color,color,box-shadow] duration-200 cursor-pointer whitespace-nowrap',
                activeShotId === shot.id
                  ? 'bg-slate-950 text-white shadow-sm'
                  : 'liquid-glass text-slate-700 hover:text-slate-950'
              )}
            >
              {shot.tabLabel}
            </button>
          ))}
        </div>

        <div className="rounded-3xl border border-slate-200/80 bg-white shadow-sm overflow-hidden">
          <div className="relative bg-slate-950 overflow-hidden select-none">
            <picture>
              <source srcSet={activeShot.webpSrc} type="image/webp" />
              <img
                src={activeShot.jpgSrc}
                alt={activeShot.alt}
                width={1440}
                height={900}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="w-full h-auto block object-cover"
              />
            </picture>
          </div>

          <div className="px-4 sm:px-6 py-3.5 sm:py-4 bg-slate-50/90 border-t border-slate-200/80 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2">
            <div className="space-y-0.5">
              <div className="text-xs sm:text-sm font-bold text-slate-950">
                {activeShot.title}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed max-w-4xl">
                {activeShot.subtitle}
              </p>
            </div>
            <a
              href={AI_STUDIO_PDF_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 hover:text-sky-700 whitespace-nowrap shrink-0"
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              View Full PDF Report
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>

          {/* 5-Thumbnail Quick Gallery Strip */}
          <div className="p-3 sm:p-4 bg-white border-t border-slate-100 grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {STUDIO_SCREENSHOTS.map((shot) => {
              const isSelected = shot.id === activeShotId;
              return (
                <button
                  key={shot.id}
                  type="button"
                  onClick={() => setActiveShotId(shot.id)}
                  className={cn(
                    'group text-left rounded-xl overflow-hidden border transition-all cursor-pointer bg-slate-950',
                    isSelected
                      ? 'border-slate-950 ring-2 ring-slate-950/15'
                      : 'border-slate-200/90 opacity-80 hover:opacity-100 hover:border-slate-400'
                  )}
                >
                  <picture>
                    <source srcSet={shot.webpSrc} type="image/webp" />
                    <img
                      src={shot.jpgSrc}
                      alt={shot.tabLabel}
                      width={360}
                      height={225}
                      loading="lazy"
                      decoding="async"
                      className="w-full aspect-16/10 object-cover block"
                    />
                  </picture>
                  <div className="px-2.5 py-1.5 bg-white border-t border-slate-100 text-[11px] font-semibold text-slate-800 truncate">
                    {shot.tabLabel}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </ScrollReveal>

      {/* Frontend & System Architecture */}
      <div className="space-y-4 sm:space-y-6">
        <ScrollReveal variant="up">
          <GlassCard hover={false} className="p-5 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-slate-950 text-white flex items-center justify-center shrink-0">
                  <Layers className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-950">
                    End-to-End Multi-Agent Architecture
                  </h3>
                  <p className="text-xs text-slate-500">
                    Clean separation between executive planning, deterministic SEO/quota gates, and cloud/local execution
                  </p>
                </div>
              </div>
              <span className="text-[11px] font-mono font-medium px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 self-start sm:self-center">
                Three.js + FastAPI + GitHub Actions + MongoDB Atlas
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 pt-4">
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 space-y-1">
                <div className="text-xs font-bold text-slate-950">1. 3D Command Interface</div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Three.js studio UI, desk inspector, and English/Urdu voice dock (<code className="font-mono text-[11px]">factory_ui/</code>).
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 space-y-1">
                <div className="text-xs font-bold text-slate-950">2. Tier 1 &amp; 2 Orchestration</div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Managing Director (<code className="font-mono text-[11px]">ceo_agent.py</code>) &rarr; Chief of Staff (<code className="font-mono text-[11px]">company_manager.py</code>).
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 space-y-1">
                <div className="text-xs font-bold text-slate-950">3. 7 Autonomous Workers</div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Agents 1&ndash;3 (SEO &amp; PR) + Video Workers 1&ndash;4 (Scripts, Visuals, FFmpeg, Reels).
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 space-y-1">
                <div className="text-xs font-bold text-slate-950">4. MongoDB Source of Truth</div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  7 synced collections: <code className="font-mono text-[11px]">tasks_queue</code>, <code className="font-mono text-[11px]">editorial_dossiers</code>, <code className="font-mono text-[11px]">sites_logs</code>, <code className="font-mono text-[11px]">outreach_logs</code>, <code className="font-mono text-[11px]">video_queue</code>.
                </p>
              </div>
            </div>
          </GlassCard>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {ARCHITECTURE_LAYERS.map((layer, idx) => (
            <ScrollReveal key={layer.title} delay={idx * 0.04} variant="up">
              <GlassCard hover={false} className="h-full p-5 sm:p-6 space-y-3.5">
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <h3 className="text-base sm:text-lg font-bold text-slate-950">{layer.title}</h3>
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                      {layer.stack}
                    </span>
                  </div>
                  <p className="text-xs font-mono text-slate-500">{layer.role}</p>
                </div>
                <ul className="space-y-2 pt-2 border-t border-slate-100">
                  {layer.details.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed"
                    >
                      <Check className="w-4 h-4 text-slate-900 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Complete 9-Agent Roster & Job Descriptions */}
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-950 tracking-tight">
              Agents 1&ndash;5 &amp; Media Studio Specialists
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              Complete operational job descriptions, modules, and verified deliverables across all 9 agents
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'all', label: 'All 9 Agents' },
                { id: 'core', label: 'Executive & SEO (1–5)' },
                { id: 'media', label: 'Media Studio (W1–W4)' },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setAgentFilter(btn.id)}
                className={cn(
                  'px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap',
                  agentFilter === btn.id
                    ? 'bg-slate-950 text-white'
                    : 'liquid-glass text-slate-700 hover:text-slate-950'
                )}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        <div
          className={cn(
            'grid grid-cols-1 gap-4 sm:gap-5',
            visibleAgents.length === 4 ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'
          )}
        >
          {visibleAgents.map((agent, idx) => {
            const style = ACCENT_STYLES[agent.accent];
            return (
              <ScrollReveal key={agent.id} delay={(idx % 3) * 0.03} variant="up">
                <GlassCard hover={false} className="h-full p-5 space-y-3.5 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2.5">
                      <div className="flex items-start gap-3">
                        <div
                          className={cn(
                            'w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 mt-0.5',
                            style.iconBg
                          )}
                        >
                          {agent.category === 'media' ? (
                            <Film className="w-4 h-4" aria-hidden="true" />
                          ) : (
                            <Bot className="w-4 h-4" aria-hidden="true" />
                          )}
                        </div>
                        <div className="space-y-0.5">
                          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                            {agent.code} &bull; {agent.department}
                          </div>
                          <h4 className="text-sm sm:text-base font-bold text-slate-950 leading-snug">
                            {agent.name}
                          </h4>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="text-xs font-semibold text-slate-900">{agent.jd}</div>
                      <div className="text-[11px] font-mono text-slate-500 break-all">
                        {agent.module}
                      </div>
                    </div>

                    <ul className="space-y-2 pt-2 border-t border-slate-100">
                      {agent.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2 text-xs text-slate-600 leading-relaxed"
                        >
                          <CheckCircle2
                            className={cn('w-3.5 h-3.5 shrink-0 mt-0.5', style.check)}
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2.5 border-t border-slate-100">
                    <span
                      className={cn(
                        'inline-block px-2.5 py-1 rounded-full text-[11px] font-semibold',
                        style.tag
                      )}
                    >
                      Output: {agent.outputLabel}
                    </span>
                  </div>
                </GlassCard>
              </ScrollReveal>
            );
          })}
        </div>
      </div>

      {/* Live Verified Agent Outputs Explorer */}
      <ScrollReveal variant="up">
        <GlassCard hover={false} className="p-5 sm:p-7 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 pb-4 border-b border-slate-100">
            <div className="space-y-0.5">
              <h3 className="text-lg sm:text-xl font-bold text-slate-950">
                Real Verified Production Outputs (MongoDB Atlas Logs)
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">
                Actual semantic clusters, live toolty.online articles, Schema.org JSON-LD, outreach threads, and mastered Reels produced by the agents
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'agent1', label: 'Agent 1: SEO & Dossier' },
                  { id: 'agent2', label: 'Agent 2: Live Sites & Schema' },
                  { id: 'agent3', label: 'Agent 3: Outreach & Scheduler' },
                  { id: 'media', label: 'Workers 1–4: Reels & TikTok' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setOutputTab(tab.id)}
                  className={cn(
                    'px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap',
                    outputTab === tab.id
                      ? 'bg-slate-950 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {outputTab === 'agent1' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  18-Deliverable Dossier Clusters &amp; Entities
                </div>
                <p className="text-xs text-slate-600">
                  Sample dossier topic:{' '}
                  <strong className="text-slate-900">{AGENT1_SAMPLE.dossierTopic}</strong>
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {AGENT1_SAMPLE.clusters.map((cluster) => (
                    <span
                      key={cluster}
                      className="px-2.5 py-1 rounded-full bg-sky-50 border border-sky-200/80 text-sky-900 text-[11px] font-medium"
                    >
                      {cluster}
                    </span>
                  ))}
                </div>
                <div className="space-y-2 pt-2">
                  {AGENT1_SAMPLE.entities.map((entity) => (
                    <div
                      key={entity.name}
                      className="rounded-xl bg-slate-50 border border-slate-200/80 px-3 py-2 text-xs"
                    >
                      <span className="font-bold text-slate-900">{entity.name}: </span>
                      <span className="text-slate-600">{entity.description}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Draft Metadata &amp; URL Output
                  </span>
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800">
                    {AGENT1_SAMPLE.draftWordCount} words QA-passed
                  </span>
                </div>
                <pre className="rounded-2xl bg-slate-950 text-slate-100 p-4 text-[11px] sm:text-xs font-mono leading-relaxed overflow-x-auto whitespace-pre-wrap">
                  {AGENT1_SAMPLE.draftSnippet}
                </pre>
              </div>
            </div>
          )}

          {outputTab === 'agent2' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Recent Live Publications on toolty.online (sites_logs)
                </div>
                <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200/80 overflow-hidden bg-white">
                  {RECENT_PUBLICATIONS.map((post) => (
                    <div key={post.url} className="p-3 sm:p-3.5 space-y-1">
                      <div className="flex items-start justify-between gap-2">
                        <a
                          href={post.url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs sm:text-sm font-semibold text-slate-950 hover:text-sky-700 leading-snug"
                        >
                          {post.title}
                        </a>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 shrink-0">
                          Live
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-slate-500">
                        <span className="truncate">{post.url}</span>
                        <span className="shrink-0">{post.publishedAt}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Generated Official Schema.org @graph JSON-LD
                  </span>
                  <span className="text-[11px] font-mono text-slate-500">build_schema_markup()</span>
                </div>
                <pre className="rounded-2xl bg-slate-950 text-slate-100 p-4 text-[11px] font-mono leading-relaxed overflow-x-auto whitespace-pre-wrap">
                  {SCHEMA_PREVIEW}
                </pre>
              </div>
            </div>
          )}

          {outputTab === 'agent3' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  Tracked Partner Outreach Logs (outreach_logs)
                </div>
                <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200/80 bg-white overflow-hidden">
                  {OUTREACH_LOGS_SAMPLE.map((row, index) => (
                    <div key={`${row.timestamp}-${index}`} className="p-3.5 space-y-1 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono font-semibold text-slate-900">
                          {row.recipient} &bull; {row.domain}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 text-[10px] font-bold">
                          {row.status}
                        </span>
                      </div>
                      <div className="text-slate-700">{row.subject}</div>
                      <div className="text-[11px] font-mono text-slate-500">{row.timestamp}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 sm:p-5 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
                  24/7 Autonomous Cloud Scheduler Telemetry
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                  <li>
                    <strong className="text-slate-950">Cadence:</strong> {SCHEDULER_TELEMETRY.cadence}
                  </li>
                  <li>
                    <strong className="text-slate-950">Snapshot Health:</strong>{' '}
                    {SCHEDULER_TELEMETRY.runsToday} runs completed &bull;{' '}
                    {SCHEDULER_TELEMETRY.failuresToday} failures
                  </li>
                  <li>
                    <strong className="text-slate-950">Latest Published Keyword:</strong>{' '}
                    <code className="font-mono text-xs bg-white px-2 py-0.5 rounded border border-slate-200">
                      {SCHEDULER_TELEMETRY.latestKeyword}
                    </code>
                  </li>
                </ul>
              </div>
            </div>
          )}

          {outputTab === 'media' && (
            <div className="space-y-4">
              <div className="overflow-x-auto rounded-2xl border border-slate-200/80 bg-white">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-950 text-white">
                      <th className="py-2.5 px-3.5 font-semibold">Series &amp; Episode</th>
                      <th className="py-2.5 px-3.5 font-semibold">MP4 Master</th>
                      <th className="py-2.5 px-3.5 font-semibold">Facebook</th>
                      <th className="py-2.5 px-3.5 font-semibold">TikTok</th>
                      <th className="py-2.5 px-3.5 font-semibold">Verified Output</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {VIDEO_OUTPUTS_SAMPLE.map((vid) => (
                      <tr key={`${vid.series}-${vid.part}`} className="hover:bg-slate-50/70">
                        <td className="py-2.5 px-3.5 font-semibold text-slate-950">
                          {vid.series} <span className="text-slate-500 font-normal">({vid.part})</span>
                        </td>
                        <td className="py-2.5 px-3.5 font-mono text-slate-600">{vid.spec}</td>
                        <td className="py-2.5 px-3.5">
                          <span
                            className={cn(
                              'px-2 py-0.5 rounded-full text-[10px] font-bold',
                              vid.fbStatus === 'Published'
                                ? 'bg-emerald-50 text-emerald-700'
                                : 'bg-slate-100 text-slate-600'
                            )}
                          >
                            {vid.fbStatus}
                          </span>
                        </td>
                        <td className="py-2.5 px-3.5">
                          <span
                            className={cn(
                              'px-2 py-0.5 rounded-full text-[10px] font-bold',
                              vid.tiktokStatus === 'Published'
                                ? 'bg-emerald-50 text-emerald-700'
                                : 'bg-slate-100 text-slate-600'
                            )}
                          >
                            {vid.tiktokStatus}
                          </span>
                        </td>
                        <td className="py-2.5 px-3.5 font-mono text-[11px]">
                          {vid.url.startsWith('http') ? (
                            <a
                              href={vid.url}
                              target="_blank"
                              rel="noreferrer"
                              className="text-sky-700 hover:underline inline-flex items-center gap-1"
                            >
                              {vid.url}
                              <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                            </a>
                          ) : (
                            <span className="text-slate-500">{vid.url}</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
                  Generated Broadcast Urdu Narration Sample (Worker 1 &rarr; Worker 3)
                </div>
                <p
                  dir="rtl"
                  lang="ur"
                  className="text-sm sm:text-base text-slate-800 leading-relaxed text-right font-medium"
                >
                  {URDU_SCRIPT_SAMPLE}
                </p>
              </div>
            </div>
          )}
        </GlassCard>
      </ScrollReveal>
    </section>
  );
}
