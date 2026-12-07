import { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import {
  Bot,
  Check,
  ChevronLeft,
  ChevronRight,
  Expand,
  Film,
  ShieldCheck,
  X,
} from 'lucide-react';
import GlassCard from '@/src/components/GlassCard';
import ScrollReveal from '@/src/components/ScrollReveal';
import SectionHeading from '@/src/components/SectionHeading';
import {
  LEADERSHIP_TABLE,
  MEDIA_STUDIO_AGENTS,
  SEO_GROWTH_AGENTS,
  STUDIO_METRICS,
  STUDIO_SCREENSHOTS,
  type SpecialistAgentSpec,
} from '@/src/data/aiStudioShowcase';
import { cn } from '@/src/lib/utils';

const ACCENT_MAP: Record<
  SpecialistAgentSpec['accent'],
  { iconBg: string; checkColor: string; pillBg: string }
> = {
  slate: {
    iconBg: 'bg-slate-950 text-white',
    checkColor: 'text-slate-900',
    pillBg: 'bg-slate-100 text-slate-800',
  },
  blue: {
    iconBg: 'bg-sky-50 border border-sky-200 text-sky-700',
    checkColor: 'text-sky-600',
    pillBg: 'bg-sky-50 text-sky-800',
  },
  amber: {
    iconBg: 'bg-amber-50 border border-amber-200 text-amber-700',
    checkColor: 'text-amber-600',
    pillBg: 'bg-amber-50 text-amber-800',
  },
  emerald: {
    iconBg: 'bg-emerald-50 border border-emerald-200 text-emerald-700',
    checkColor: 'text-emerald-600',
    pillBg: 'bg-emerald-50 text-emerald-800',
  },
  indigo: {
    iconBg: 'bg-indigo-50 border border-indigo-200 text-indigo-700',
    checkColor: 'text-indigo-600',
    pillBg: 'bg-indigo-50 text-indigo-800',
  },
};

function SpecialistCard({
  agent,
  kind,
  delay,
}: {
  agent: SpecialistAgentSpec;
  kind: 'seo' | 'media';
  delay: number;
}) {
  const style = ACCENT_MAP[agent.accent];
  return (
    <ScrollReveal delay={delay} variant="up">
      <GlassCard hover={false} className="h-full p-5 sm:p-6 space-y-4">
        <div className="flex items-start gap-3">
          <div
            className={cn(
              'w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 mt-0.5',
              style.iconBg
            )}
          >
            {kind === 'media' ? (
              <Film className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Bot className="w-4 h-4" aria-hidden="true" />
            )}
          </div>
          <div className="space-y-1">
            <span
              className={cn(
                'inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full',
                style.pillBg
              )}
            >
              {agent.badge}
            </span>
            <h4 className="text-base sm:text-lg font-bold text-slate-950 leading-snug">
              {agent.name}
            </h4>
          </div>
        </div>

        <p className="text-xs font-semibold text-slate-700">{agent.guidelineSummary}</p>

        <ul className="space-y-2.5 pt-2.5 border-t border-slate-100">
          {agent.bullets.map((bullet) => (
            <li
              key={bullet}
              className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed"
            >
              <Check
                className={cn('w-4 h-4 shrink-0 mt-0.5', style.checkColor)}
                aria-hidden="true"
              />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </GlassCard>
    </ScrollReveal>
  );
}

export default function AIAgentsStudioSection() {
  const [activeShotId, setActiveShotId] = useState<string>(STUDIO_SCREENSHOTS[0].id);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activeIndex = useMemo(() => {
    const idx = STUDIO_SCREENSHOTS.findIndex((shot) => shot.id === activeShotId);
    return idx >= 0 ? idx : 0;
  }, [activeShotId]);

  const activeShot = STUDIO_SCREENSHOTS[activeIndex];

  const handleStepShot = (delta: number) => {
    const nextIdx = (activeIndex + delta + STUDIO_SCREENSHOTS.length) % STUDIO_SCREENSHOTS.length;
    setActiveShotId(STUDIO_SCREENSHOTS[nextIdx].id);
  };

  useEffect(() => {
    if (!lightboxOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') {
        setActiveShotId((prev) => {
          const i = STUDIO_SCREENSHOTS.findIndex((s) => s.id === prev);
          return STUDIO_SCREENSHOTS[(i + 1) % STUDIO_SCREENSHOTS.length].id;
        });
      }
      if (e.key === 'ArrowLeft') {
        setActiveShotId((prev) => {
          const i = STUDIO_SCREENSHOTS.findIndex((s) => s.id === prev);
          return STUDIO_SCREENSHOTS[(i - 1 + STUDIO_SCREENSHOTS.length) % STUDIO_SCREENSHOTS.length].id;
        });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxOpen]);

  return (
    <section
      id="ai-agents-studio"
      className="container mx-auto px-4 sm:px-6 max-w-6xl space-y-10 sm:space-y-14"
    >
      <SectionHeading
        title="Autonomous 9-Agent AI Operations & Media Studio"
        subtitle="Multi-agent AI system featuring an interactive 3D operations floor, 23-step semantically optimized SEO publishing, throttled partner outreach, and automated short-form video mastering."
        className="mb-0 sm:mb-0 md:mb-0"
      />

      {/* Core Capabilities & Metrics Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
        {STUDIO_METRICS.map((metric, idx) => (
          <ScrollReveal key={metric.title} delay={idx * 0.03} variant="scale">
            <GlassCard hover={false} className="text-center p-4 sm:p-5 h-full flex flex-col justify-center">
              <div className="text-xs font-bold uppercase tracking-wider text-sky-700">
                {metric.badge}
              </div>
              <div className="text-base sm:text-xl font-display font-bold text-slate-950 mt-1">
                {metric.title}
              </div>
              <p className="text-xs text-slate-500 mt-1 leading-snug">{metric.subtitle}</p>
            </GlassCard>
          </ScrollReveal>
        ))}
      </div>

      {/* Interactive 5-View Clickable Gallery */}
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
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={`Inspect ${activeShot.title} in full view`}
            className="group relative block w-full bg-slate-950 overflow-hidden cursor-zoom-in text-left"
          >
            <picture>
              <source srcSet={activeShot.webpSrc} type="image/webp" />
              <img
                src={activeShot.jpgSrc}
                alt={activeShot.alt}
                width={1440}
                height={900}
                loading="lazy"
                decoding="async"
                className="w-full h-auto block object-cover transition-transform duration-300 group-hover:scale-[1.01]"
              />
            </picture>
            <span className="absolute right-3.5 bottom-3.5 inline-flex items-center gap-1.5 rounded-full bg-slate-950/80 backdrop-blur-sm text-white px-3 py-1.5 text-xs font-semibold border border-white/15 shadow-sm">
              <Expand className="w-3.5 h-3.5" aria-hidden="true" />
              Click to Enlarge
            </span>
          </button>

          <div className="px-4 sm:px-6 py-3.5 sm:py-4 bg-slate-50/90 border-t border-slate-200/80 space-y-0.5">
            <div className="text-xs sm:text-sm font-bold text-slate-950">{activeShot.title}</div>
            <p className="text-xs text-slate-600 leading-relaxed">{activeShot.subtitle}</p>
          </div>

          <div className="p-3 sm:p-4 bg-white border-t border-slate-100 grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {STUDIO_SCREENSHOTS.map((shot) => {
              const isSelected = shot.id === activeShotId;
              return (
                <button
                  key={shot.id}
                  type="button"
                  onClick={() => {
                    setActiveShotId(shot.id);
                    setLightboxOpen(true);
                  }}
                  className={cn(
                    'group text-left rounded-xl overflow-hidden border transition-all cursor-pointer bg-slate-950',
                    isSelected
                      ? 'border-slate-950 ring-2 ring-slate-950/15'
                      : 'border-slate-200/90 opacity-85 hover:opacity-100 hover:border-slate-400'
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
                      className="w-full aspect-[16/10] object-cover block"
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

      {/* Separate Executive Command Table (CEO & Manager Agents) */}
      <ScrollReveal variant="up">
        <GlassCard hover={false} className="p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-slate-950 text-white flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-950">
                Executive Command &amp; Orchestration Layer
              </h3>
              <p className="text-xs text-slate-500">
                Supervisory leadership agents coordinating planning, priority queues, and quality gates
              </p>
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200/80 bg-white">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-slate-950 text-white text-xs">
                  <th className="py-3 px-4 font-semibold">Leadership Agent</th>
                  <th className="py-3 px-4 font-semibold">Mandate</th>
                  <th className="py-3 px-4 font-semibold">Guidelines &amp; Responsibilities</th>
                  <th className="py-3 px-4 font-semibold">Key Output</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {LEADERSHIP_TABLE.map((row) => (
                  <tr key={row.role} className="hover:bg-slate-50/70 align-top">
                    <td className="py-3.5 px-4 font-bold text-slate-950 whitespace-nowrap">
                      {row.role}
                    </td>
                    <td className="py-3.5 px-4 font-medium text-slate-800">{row.mandate}</td>
                    <td className="py-3.5 px-4 text-slate-600 leading-relaxed">{row.guidelines}</td>
                    <td className="py-3.5 px-4">
                      <span className="inline-block px-2.5 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-semibold whitespace-nowrap">
                        {row.deliverable}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </ScrollReveal>

      {/* Department 1: SEO & Growth Agents */}
      <div className="space-y-5">
        <div className="space-y-1">
          <h3 className="text-xl sm:text-2xl font-bold text-slate-950 tracking-tight">
            SEO &amp; Growth Agents
          </h3>
          <p className="text-xs sm:text-sm text-slate-600">
            Specialists responsible for competitive research, semantic content creation, on-page optimization, and partner outreach
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {SEO_GROWTH_AGENTS.map((agent, idx) => (
            <SpecialistCard key={agent.id} agent={agent} kind="seo" delay={idx * 0.03} />
          ))}
        </div>
      </div>

      {/* Department 2: Media Studio Agents */}
      <div className="space-y-5">
        <div className="space-y-1">
          <h3 className="text-xl sm:text-2xl font-bold text-slate-950 tracking-tight">
            Media Studio Agents
          </h3>
          <p className="text-xs sm:text-sm text-slate-600">
            Four-stage short-form production team automating serialized scripting, vertical visuals, voiceover assembly, and distribution
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {MEDIA_STUDIO_AGENTS.map((agent, idx) => (
            <SpecialistCard
              key={agent.id}
              agent={agent}
              kind="media"
              delay={(idx % 2) * 0.03}
            />
          ))}
        </div>
      </div>

      {/* Lightbox Modal for Clicking Screenshots */}
      {lightboxOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeShot.title}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[999] bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-6xl rounded-3xl overflow-hidden bg-slate-950 border border-white/20 shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-white/10 text-white bg-slate-950">
                <div className="min-w-0">
                  <div className="text-sm sm:text-base font-bold truncate">{activeShot.title}</div>
                  <p className="text-xs text-slate-300 truncate">{activeShot.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close image preview"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="relative bg-black">
                <picture>
                  <source srcSet={activeShot.webpSrc} type="image/webp" />
                  <img
                    src={activeShot.jpgSrc}
                    alt={activeShot.alt}
                    className="w-full max-h-[78vh] object-contain mx-auto block"
                  />
                </picture>

                <button
                  type="button"
                  onClick={() => handleStepShot(-1)}
                  aria-label="Previous screenshot"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-950/85 hover:bg-slate-900 text-white border border-white/20 flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleStepShot(1)}
                  aria-label="Next screenshot"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-950/85 hover:bg-slate-900 text-white border border-white/20 flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
