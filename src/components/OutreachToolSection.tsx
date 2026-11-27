import { LayoutGrid, Activity, Users, FolderKanban, Check } from 'lucide-react';
import GlassCard from '@/src/components/GlassCard';
import SectionHeading from '@/src/components/SectionHeading';
import ScrollReveal from '@/src/components/ScrollReveal';

interface SpecGroup {
  title: string;
  subtitle: string;
  icon: typeof LayoutGrid;
  bullets: string[];
}

const TOOL_SPEC_GROUPS: SpecGroup[] = [
  {
    title: 'Home Dashboard, Assignments & Priority Queue',
    subtitle: 'Screens 01 & 08 — Request intake, priority tiers, follow-ups, and edit drawer',
    icon: LayoutGrid,
    bullets: [
      'Built custom in-house with a clean blue-and-white header workspace spanning Home Dashboard, Live Links, Partners Database, Partner Inventory, Link Exchange Opportunities, Assets, In-House Requests, Settings, Logout, and a compact notification alert bell badge.',
      'Displays off-page link requests assigned by team leads or created for clients and internal sites directly on the Home queue for clear daily execution.',
      'Priority classification across P1, P2, and P3 placements so high-value backlinks and urgent targets move ahead of lower-tier tasks.',
      'Full lifecycle status tracking across Live, Pending, Follow-up Needed (triggered after 3+ days without going live), Unpublished / Stuck, and Partner Unavailable / Site Available vs Not Available.',
      'Complete Request Add & Edit Drawer supporting target site metrics, target insertion URL, target anchor text, old text vs updated text copy edits, follow-up link entry, live URL logging, and uploaded chat screenshot proofs.',
    ],
  },
  {
    title: 'Live Links Tracker & Multi-Person Capacity Control',
    subtitle: 'Screen 02 — Monthly output counts, assignee audits, and link retention checks',
    icon: Activity,
    bullets: [
      'Logs every published placement with publication date, Live Link URL, Target URL, Link Partner name, Anchor Text, and attached chat/screenshot proof for verification.',
      'Tracks This Month vs Previous Month live link counts with month-by-month filtering to review historical campaign delivery across any timeframe.',
      'Audits team-wide performance across multiple team members — monitoring how many links each person built, how many partners and sites each assignee holds, pending slots per person, and preventing over-allocation.',
      'Continuously monitors placed backlinks across campaigns so live links stay intact, properly attributed, and protected against silent removal or unpublishing.',
    ],
  },
  {
    title: 'Partners Database, Telemetry & Exchange Opportunities',
    subtitle: 'Screens 03, 04 & 05 — Partner contacts, SEO metrics, and allowable placements',
    icon: Users,
    bullets: [
      'Stores complete partner biodata in the Partners Database: partner name, WhatsApp number, LinkedIn ID / profile URL, direct chat links, active site count, and partner availability status.',
      'Maintains granular domain metrics before every pitch or swap: DR, DA, Organic Traffic, Spam Score, Ahrefs Overview, Semrush Overview, and AI Overview (%) visibility.',
      'Classifies each site by permitted collaboration types — Listicles, Guest Posts, Link Insertions, or Both — alongside real-time site availability and open slots.',
      'Dedicated Link Exchange Opportunities view to match two-way and three-way partner swaps or free content collaborations while checking anchor and pitch status.',
    ],
  },
  {
    title: 'Assets Hub & In-House Publishing Queue',
    subtitle: 'Screens 06 & 07 — Community channels, outreach accounts, and internal requests',
    icon: FolderKanban,
    bullets: [
      'Centralizes team outreach assets in one structured hub: Slack Communities (with Slack logos and active community workspace names), Outreach Email accounts, LinkedIn accounts, Facebook groups, and WhatsApp groups/numbers.',
      'Includes a separate In-House Requests tab specifically for sending, assigning, and monitoring link requests routed to our in-house editorial department.',
      'Tracks total links published from in-house sites alongside external partner exchanges so leadership sees complete off-page coverage in one place.',
      'Enforces consistent accountability from initial partner outreach and chat verification through final live publication across all internal and external channels.',
    ],
  },
];

export default function OutreachToolSection() {
  return (
    <section className="container mx-auto px-4 sm:px-6 max-w-6xl">
      <SectionHeading
        title="Custom Outreach & Backlink Tracker"
        subtitle="Internal off-page SEO tool engineered to manage partner inventories, link exchanges, live link counts, chat proofs, and team workflows."
      />

      {/* Full 8-Screen Softened Workspace Preview */}
      <ScrollReveal variant="scale" className="mb-8 sm:mb-10">
        <div className="rounded-3xl border border-slate-200/80 bg-white shadow-sm overflow-hidden">
          <div className="relative bg-slate-900 overflow-hidden select-none">
            <img
              src="/outreach-tracker-preview.jpg"
              alt="Custom Internal Outreach and Backlink Tracker workspace preview displaying 8 modules: Home Dashboard, Live Links Tracker, Partners Database, Partner Inventory, Link Exchange Opportunities, Assets and Communities, In-House Requests, and Request Edit Drawer"
              width={1024}
              height={571}
              loading="lazy"
              decoding="async"
              draggable={false}
              onContextMenu={(e) => e.preventDefault()}
              className="w-full h-auto block object-cover blur-[0.35px] contrast-[0.99] pointer-events-none select-none"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-slate-950/10 via-transparent to-transparent pointer-events-none"
            />
          </div>

          <div className="px-4 sm:px-6 py-3 sm:py-3.5 bg-slate-50/90 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-xs text-slate-600">
            <span className="font-semibold text-slate-800">
              8-Screen Internal Workspace Overview
            </span>
            <span className="text-slate-500">
              Dashboard, Live Links, Partners, Inventory, Opportunities, Assets, In-House, and Request Drawer
            </span>
          </div>
        </div>
      </ScrollReveal>

      {/* Complete Tool Specifications in Structured Bullet Points */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {TOOL_SPEC_GROUPS.map((group, idx) => (
          <ScrollReveal key={group.title} delay={(idx % 2) * 0.03} variant="up">
            <GlassCard hover={false} className="h-full p-5 sm:p-7 space-y-4">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-full bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                  <group.icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="space-y-0.5">
                  <h3 className="text-base sm:text-lg font-bold text-slate-950 leading-snug">
                    {group.title}
                  </h3>
                  <p className="text-xs font-medium text-blue-700/90">
                    {group.subtitle}
                  </p>
                </div>
              </div>

              <ul className="space-y-2.5 pt-2 border-t border-slate-100">
                {group.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed"
                  >
                    <Check
                      className="w-4 h-4 text-blue-600 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
