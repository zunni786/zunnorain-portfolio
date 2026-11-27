import { useState } from 'react';
import { Send, GitCompareArrows, ShieldCheck, Check } from 'lucide-react';
import GlassCard from '@/src/components/GlassCard';
import SectionHeading from '@/src/components/SectionHeading';
import ScrollReveal from '@/src/components/ScrollReveal';
import { cn } from '@/src/lib/utils';

type WorkflowKey = 'outreach' | 'exchange' | 'monitor';

interface ToolWorkflow {
  key: WorkflowKey;
  tabLabel: string;
  headline: string;
  description: string;
  icon: typeof Send;
  checks: { title: string; detail: string }[];
  steps: string[];
}

const TOOL_WORKFLOWS: ToolWorkflow[] = [
  {
    key: 'outreach',
    tabLabel: 'Outreach Pipeline',
    headline: 'Organize manual outreach and follow-ups in one structured tracker',
    description:
      'Built to replace scattered spreadsheets when managing high-volume manual outreach pitches, editorial replies, and live listicle negotiations across campaigns.',
    icon: Send,
    checks: [
      {
        title: 'Prospect & editor status queue',
        detail: 'Separate targets cleanly across pitched, replied, content approved, and live.',
      },
      {
        title: 'Campaign-level thread logs',
        detail: 'Keep every pitch context, contact channel, and follow-up date tied to the target domain.',
      },
      {
        title: 'Placement workflow visibility',
        detail: 'Track exact placement stages from initial outreach email to final live article URL.',
      },
    ],
    steps: [
      'Target domain & target page logged',
      'Outreach pitch & follow-up cadence tracked',
      'Editor reply & collaboration terms recorded',
      'Final placement URL verified before close',
    ],
  },
  {
    key: 'exchange',
    tabLabel: 'Off-Page Exchanges',
    headline: 'Manage link exchanges and free content collaborations cleanly',
    description:
      'Coordinates two-way and three-way link exchanges, free content collaborations, and partner deliverables without losing track of anchor context or obligations.',
    icon: GitCompareArrows,
    checks: [
      {
        title: 'Exchange & 3-way partner ledger',
        detail: 'Map outbound credits, reciprocal links, and multi-site swaps without mix-ups.',
      },
      {
        title: 'Free collaboration tracking',
        detail: 'Log co-authored articles, listicle inclusions, and mutual content swaps end to end.',
      },
      {
        title: 'Anchor & target page balance',
        detail: 'Review exact anchor phrases and destination pages before approving any placement.',
      },
    ],
    steps: [
      'Partner exchange or free collab matched',
      'Target URL & natural anchor text assigned',
      'Publication slot and attribution confirmed',
      'Both partner placements cross-verified live',
    ],
  },
  {
    key: 'monitor',
    tabLabel: 'Link Removal Guard',
    headline: 'Monitor live link placements so backlinks do not get removed',
    description:
      'Continuously checks published backlinks so placed links stay live, dofollow attributes remain intact, anchors stay accurate, and removals trigger immediate alerts.',
    icon: ShieldCheck,
    checks: [
      {
        title: 'Live URL & removal detection',
        detail: 'Spot dropped backlinks, deleted sections, or 404/410 pages immediately after changes.',
      },
      {
        title: 'Rel attribute & index checks',
        detail: 'Verify rel="nofollow", sponsored tags, canonical targets, and meta robots directives.',
      },
      {
        title: 'Placement lifecycle audit trail',
        detail: 'Maintain a clean history of every backlink placed, verified, repaired, or retained.',
      },
    ],
    steps: [
      'Published article & backlink URL registered',
      'Live HTTP status & HTML link presence checked',
      'Anchor text & link attribute integrity verified',
      'Instant flag raised if link is altered or removed',
    ],
  },
];

export default function OutreachToolSection() {
  const [activeKey, setActiveKey] = useState<WorkflowKey>('outreach');
  const active = TOOL_WORKFLOWS.find((w) => w.key === activeKey) ?? TOOL_WORKFLOWS[0];

  return (
    <section className="container mx-auto px-4 sm:px-6 max-w-6xl">
      <SectionHeading
        title="Custom Outreach & Link Tracking Tools"
        subtitle="In-house software built to manage off-page outreach, link exchanges, placement tracking, and link removal protection."
      />

      <ScrollReveal className="flex flex-wrap justify-center gap-1.5 sm:gap-2 mb-6 sm:mb-8">
        {TOOL_WORKFLOWS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            aria-pressed={activeKey === tab.key}
            onClick={() => setActiveKey(tab.key)}
            className={cn(
              'px-3.5 sm:px-4 py-2 rounded-full text-xs font-semibold transition-transform duration-150 active:scale-[0.98] cursor-pointer whitespace-nowrap',
              activeKey === tab.key
                ? 'bg-slate-950 text-white shadow-sm'
                : 'liquid-glass text-slate-700 hover:text-slate-950'
            )}
          >
            {tab.tabLabel}
          </button>
        ))}
      </ScrollReveal>

      <ScrollReveal variant="scale">
        <GlassCard hover={false} className="p-5 sm:p-8 md:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="w-11 h-11 rounded-2xl bg-slate-950 text-white flex items-center justify-center shadow-xs">
                <active.icon className="w-5 h-5" aria-hidden="true" />
              </div>

              <div className="space-y-2.5">
                <h3 className="text-xl sm:text-2xl font-bold text-slate-950 leading-snug">
                  {active.headline}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {active.description}
                </p>
              </div>

              <div className="space-y-3 pt-2 border-t border-slate-100">
                {active.checks.map((check) => (
                  <div key={check.title} className="space-y-0.5">
                    <div className="text-sm font-bold text-slate-950">{check.title}</div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{check.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-slate-50/80 border border-slate-200/80 rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="text-xs font-semibold text-slate-500">
                Tracked placement flow
              </div>
              <ol className="space-y-3">
                {active.steps.map((step, index) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 text-xs sm:text-sm font-medium text-slate-800"
                  >
                    <span className="w-6 h-6 rounded-full bg-slate-950 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                      {index + 1}
                    </span>
                    <span className="pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
              <div className="pt-3 border-t border-slate-200/80 flex items-center gap-2 text-xs font-medium text-emerald-700">
                <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Protects earned backlinks from silent removals</span>
              </div>
            </div>
          </div>
        </GlassCard>
      </ScrollReveal>
    </section>
  );
}
