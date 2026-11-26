import { FormEvent, useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Linkedin, Send, MessageSquare, Globe, CheckCircle2 } from 'lucide-react';
import { BRAND } from '@/src/constants';
import Button from '@/src/components/Button';
import GlassCard from '@/src/components/GlassCard';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [website, setWebsite] = useState('');
  const [goals, setGoals] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`SEO Outreach Inquiry${company ? ` — ${company}` : ''}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nCompany: ${company}\nWebsite: ${website}\n\nGoals:\n${goals}`
    );
    window.location.href = `mailto:${BRAND.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <div className="bg-white pb-24 space-y-16">
      {/* Header */}
      <section className="container mx-auto px-6 max-w-6xl pt-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mx-auto space-y-4"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Contact</p>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-950">Let&apos;s Talk Growth</h1>
          <p className="text-base md:text-lg text-slate-600 leading-relaxed">
            Reach out directly by email, WhatsApp, or LinkedIn — or send your project details below.
          </p>
        </motion.div>
      </section>

      {/* Contact Content */}
      <section className="container mx-auto px-6 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Info */}
          <div className="space-y-8">
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-slate-950">Direct Contact</h2>
              <p className="text-slate-600 text-base leading-relaxed">
                Open for monthly off-page retainers, link building sprints, and agency partnerships.
              </p>
            </div>

            <div className="space-y-4">
              <a
                href={`mailto:${BRAND.email}`}
                className="flex items-center p-4 rounded-2xl border border-slate-200/80 bg-white hover:border-slate-950 transition-colors group"
              >
                <div className="w-11 h-11 rounded-xl bg-slate-100 flex items-center justify-center mr-4 group-hover:bg-slate-950 group-hover:text-white transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">Email</div>
                  <div className="text-sm sm:text-base text-slate-950 font-semibold">{BRAND.email}</div>
                </div>
              </a>

              <a
                href={`https://wa.me/${BRAND.whatsapp.replace(/\D/g, '')}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center p-4 rounded-2xl border border-slate-200/80 bg-white hover:border-slate-950 transition-colors group"
              >
                <div className="w-11 h-11 rounded-xl bg-slate-100 flex items-center justify-center mr-4 group-hover:bg-slate-950 group-hover:text-white transition-colors">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">WhatsApp</div>
                  <div className="text-sm sm:text-base text-slate-950 font-semibold">{BRAND.whatsapp}</div>
                </div>
              </a>

              <a
                href={BRAND.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center p-4 rounded-2xl border border-slate-200/80 bg-white hover:border-slate-950 transition-colors group"
              >
                <div className="w-11 h-11 rounded-xl bg-slate-100 flex items-center justify-center mr-4 group-hover:bg-slate-950 group-hover:text-white transition-colors">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">LinkedIn</div>
                  <div className="text-sm sm:text-base text-slate-950 font-semibold">{BRAND.name}</div>
                </div>
              </a>
            </div>

            <GlassCard hover={false} className="bg-slate-50/70">
              <h4 className="text-slate-950 font-bold mb-1.5 flex items-center text-sm">
                <Globe className="w-4 h-4 mr-2 text-slate-900" /> Global Availability
              </h4>
              <p className="text-slate-600 text-sm">
                Working with teams across the US, UK, Canada, and Europe in your preferred timezone.
              </p>
            </GlassCard>
          </div>

          {/* Form */}
          <GlassCard hover={false} className="p-7 md:p-9">
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-950 focus:outline-none focus:border-slate-950 transition-colors"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@company.com"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-950 focus:outline-none focus:border-slate-950 transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Company Name
                  </label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Acme Inc."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-950 focus:outline-none focus:border-slate-950 transition-colors"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Website URL
                  </label>
                  <input
                    type="url"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    placeholder="https://acme.com"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-950 focus:outline-none focus:border-slate-950 transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Project Goals
                </label>
                <textarea
                  rows={4}
                  required
                  value={goals}
                  onChange={(e) => setGoals(e.target.value)}
                  placeholder="Share your target pages, timeline, and off-page SEO goals..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-950 focus:outline-none focus:border-slate-950 transition-colors resize-none"
                />
              </div>

              <Button type="submit" className="w-full py-3.5">
                Send Inquiry <Send className="ml-2 w-4 h-4" />
              </Button>

              {submitted ? (
                <p className="text-center text-emerald-700 text-xs font-medium flex items-center justify-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> Your email client opened with your inquiry details.
                </p>
              ) : (
                <p className="text-center text-slate-500 text-xs">Typical response time: under 24 hours.</p>
              )}
            </form>
          </GlassCard>
        </div>
      </section>
    </div>
  );
}
