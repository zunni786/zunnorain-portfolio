import { FormEvent, useState } from 'react';
import { Mail, Linkedin, Send, MessageSquare, Globe, CheckCircle2 } from 'lucide-react';
import { BRAND } from '@/src/constants';
import Button from '@/src/components/Button';
import GlassCard from '@/src/components/GlassCard';
import ScrollReveal from '@/src/components/ScrollReveal';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [website, setWebsite] = useState('');
  const [goals, setGoals] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`SEO Outreach Inquiry${company ? ` (${company})` : ''}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nCompany: ${company}\nWebsite: ${website}\n\nGoals:\n${goals}`
    );
    window.location.href = `mailto:${BRAND.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <div className="bg-white pb-16 sm:pb-24 space-y-10 sm:space-y-16">
      {/* Header */}
      <section className="container mx-auto px-4 sm:px-6 max-w-6xl pt-3 sm:pt-8 text-center">
        <ScrollReveal className="max-w-2xl mx-auto space-y-3 sm:space-y-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-950">Let&apos;s Talk Growth</h1>
          <p className="text-sm sm:text-base md:text-lg text-slate-600 leading-relaxed">
            Reach out via email, WhatsApp, or LinkedIn, or send your project details below.
          </p>
        </ScrollReveal>
      </section>

      {/* Contact Content */}
      <section className="container mx-auto px-4 sm:px-6 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10">
          {/* Info */}
          <ScrollReveal className="space-y-6 sm:space-y-8">
            <div className="space-y-2.5 sm:space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-950">Direct Contact</h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Open for monthly retainers, DR 90+ outreach, link collaborations, and technical SEO sprints.
              </p>
            </div>

            <div className="space-y-3 sm:space-y-4">
              {[
                {
                  href: `mailto:${BRAND.email}`,
                  icon: Mail,
                  label: 'Email',
                  value: BRAND.email,
                  external: false,
                },
                {
                  href: `https://wa.me/${BRAND.whatsapp.replace(/\D/g, '')}`,
                  icon: MessageSquare,
                  label: 'WhatsApp',
                  value: BRAND.whatsapp,
                  external: true,
                },
                {
                  href: BRAND.linkedin,
                  icon: Linkedin,
                  label: 'LinkedIn',
                  value: BRAND.name,
                  external: true,
                },
              ].map((item, i) => (
                <ScrollReveal key={i} delay={i * 0.07}>
                  <a
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noreferrer' : undefined}
                    className="liquid-glass flex items-center p-3.5 sm:p-4 rounded-3xl hover:scale-[1.01] transition-transform duration-200 group"
                  >
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-slate-100 flex items-center justify-center mr-3.5 sm:mr-4 shrink-0 group-hover:bg-slate-950 group-hover:text-white transition-colors">
                      <item.icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-slate-500">{item.label}</div>
                      <div className="text-sm sm:text-base text-slate-950 font-semibold truncate">{item.value}</div>
                    </div>
                  </a>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal delay={0.2}>
              <GlassCard hover={false}>
                <h4 className="text-slate-950 font-bold mb-1.5 flex items-center text-sm">
                  <Globe className="w-4 h-4 mr-2 text-slate-900 shrink-0" aria-hidden="true" /> Global Availability
                </h4>
                <p className="text-slate-600 text-xs sm:text-sm">
                  Working with teams across the US, UK, Canada, and Europe in your preferred timezone.
                </p>
              </GlassCard>
            </ScrollReveal>
          </ScrollReveal>

          {/* Form */}
          <ScrollReveal delay={0.08}>
            <GlassCard hover={false} className="p-5 sm:p-7 md:p-9">
              <form className="space-y-4 sm:space-y-5" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="text-xs font-semibold text-slate-600">
                      Full name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full bg-white/80 border border-slate-200/80 rounded-2xl px-4 py-3 sm:py-2.5 text-base sm:text-sm text-slate-950 transition-colors"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="text-xs font-semibold text-slate-600">
                      Email address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full bg-white/80 border border-slate-200/80 rounded-2xl px-4 py-3 sm:py-2.5 text-base sm:text-sm text-slate-950 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-company" className="text-xs font-semibold text-slate-600">
                      Company name
                    </label>
                    <input
                      id="contact-company"
                      name="organization"
                      type="text"
                      autoComplete="organization"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Your company"
                      className="w-full bg-white/80 border border-slate-200/80 rounded-2xl px-4 py-3 sm:py-2.5 text-base sm:text-sm text-slate-950 transition-colors"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="contact-website" className="text-xs font-semibold text-slate-600">
                      Website URL
                    </label>
                    <input
                      id="contact-website"
                      name="url"
                      type="url"
                      autoComplete="url"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      placeholder="https://example.com"
                      className="w-full bg-white/80 border border-slate-200/80 rounded-2xl px-4 py-3 sm:py-2.5 text-base sm:text-sm text-slate-950 transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-goals" className="text-xs font-semibold text-slate-600">
                    Project goals
                  </label>
                  <textarea
                    id="contact-goals"
                    name="goals"
                    rows={4}
                    required
                    value={goals}
                    onChange={(e) => setGoals(e.target.value)}
                    placeholder="Share your target pages, timeline, and SEO goals..."
                    className="w-full bg-white/80 border border-slate-200/80 rounded-2xl px-4 py-3 sm:py-2.5 text-base sm:text-sm text-slate-950 transition-colors resize-none"
                  />
                </div>

                <Button type="submit" className="w-full py-3.5">
                  Send Inquiry <Send className="ml-2 w-4 h-4" aria-hidden="true" />
                </Button>

                {submitted ? (
                  <p className="text-center text-emerald-700 text-xs font-medium flex items-center justify-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" /> Email draft prepared in your mail client.
                  </p>
                ) : (
                  <p className="text-center text-slate-500 text-xs">Typical response time: under 24 hours.</p>
                )}
              </form>
            </GlassCard>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
