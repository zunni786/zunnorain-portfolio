import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { BRAND } from '@/src/constants';
import GlassCard from '@/src/components/GlassCard';
import Button from '@/src/components/Button';
import ScrollReveal from '@/src/components/ScrollReveal';

export default function PrivacyPolicy() {
  return (
    <div className="bg-white pb-16 sm:pb-24">
      <section className="container mx-auto px-4 sm:px-6 max-w-4xl pt-4 sm:pt-8 space-y-8">
        <ScrollReveal className="space-y-3">
          <Link
            to="/"
            className="inline-flex items-center text-xs font-semibold text-slate-600 hover:text-slate-950 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 mr-1.5" aria-hidden="true" />
            Back to Home
          </Link>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-950">Privacy Policy</h1>
          <p className="text-sm text-slate-500">
            Last updated: {new Date().getFullYear()} · {BRAND.name}
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.05}>
          <GlassCard hover={false} className="p-6 sm:p-8 space-y-6 text-sm text-slate-600 leading-relaxed">
            <div className="space-y-2">
              <h2 className="text-lg font-bold text-slate-950">1. Contact &amp; Project Inquiries</h2>
              <p>
                Information shared via the contact form, email ({BRAND.email}), WhatsApp, or LinkedIn (such as your name, company website, and SEO goals) is used solely to evaluate and respond to your inquiry or prepare a campaign proposal.
              </p>
            </div>

            <div className="space-y-2">
              <h2 className="text-lg font-bold text-slate-950">2. Client Confidentiality &amp; NDA Protection</h2>
              <p>
                Client domains, partner databases, outreach email logs, and internal analytics remain strictly confidential. Public case studies and internal tool previews on this website conceal partner details and client identities unless written permission is granted.
              </p>
            </div>

            <div className="space-y-2">
              <h2 className="text-lg font-bold text-slate-950">3. Data Sharing &amp; Storage</h2>
              <p>
                Contact details submitted through this portfolio are never sold, rented, or shared with third-party brokers or marketing lists. Inquiry forms open directly through your local email client rather than storing form submissions in third-party databases.
              </p>
            </div>

            <div className="space-y-2">
              <h2 className="text-lg font-bold text-slate-950">4. Questions or Removal Requests</h2>
              <p>
                If you would like previously shared project files removed or have any privacy questions, reach out directly at{' '}
                <a href={`mailto:${BRAND.email}`} className="text-slate-950 font-semibold underline underline-offset-2">
                  {BRAND.email}
                </a>
                .
              </p>
            </div>

            <div className="pt-2">
              <Link to="/contact">
                <Button variant="outline" size="md">
                  Let&apos;s Talk
                </Button>
              </Link>
            </div>
          </GlassCard>
        </ScrollReveal>
      </section>
    </div>
  );
}
