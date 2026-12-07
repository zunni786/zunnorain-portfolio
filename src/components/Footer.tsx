import { Link } from 'react-router-dom';
import { Mail, Linkedin, Phone, ArrowUpRight, Facebook, Instagram } from 'lucide-react';
import { BRAND, NAVIGATION } from '@/src/constants';
import ScrollReveal from '@/src/components/ScrollReveal';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 pt-12 sm:pt-16 pb-10 text-slate-600">
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 mb-10 sm:mb-14">
          <ScrollReveal delay={0} className="space-y-5">
            <Link to="/" className="text-xl font-display font-bold text-slate-950 tracking-tight">
              Zunnorain Ali
            </Link>
            <p className="text-sm text-slate-600 max-w-xs leading-relaxed">
              {BRAND.title} helping SaaS, AI, and B2B teams build lasting organic authority.
            </p>
            <div className="flex space-x-3">
              <a
                href="https://www.facebook.com/zunnorainrajpoot7"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="social-icon"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/zunnorainrajpoot7/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="social-icon"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={BRAND.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="social-icon"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a href={`mailto:${BRAND.email}`} aria-label="Email" className="social-icon">
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.07}>
            <h4 className="text-sm font-semibold text-slate-950 mb-5">Navigation</h4>
            <ul className="space-y-3 text-sm">
              {NAVIGATION.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-slate-600 hover:text-slate-950 transition-colors inline-flex items-center group"
                  >
                    {item.name}
                    <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          <ScrollReveal delay={0.14}>
            <h4 className="text-sm font-semibold text-slate-950 mb-5">SEO Focus</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/services" className="text-slate-600 hover:text-slate-950 transition-colors">
                  On-Page &amp; Topical Clusters
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-slate-600 hover:text-slate-950 transition-colors">
                  Off-Page &amp; Link Building
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-slate-600 hover:text-slate-950 transition-colors">
                  AEO, GEO &amp; Semantic Content
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-slate-600 hover:text-slate-950 transition-colors">
                  Technical CWV &amp; Log Analysis
                </Link>
              </li>
            </ul>
          </ScrollReveal>

          <ScrollReveal delay={0.21}>
            <h4 className="text-sm font-semibold text-slate-950 mb-5">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center space-x-2.5 text-slate-600">
                <Mail className="w-4 h-4 text-slate-900 shrink-0" />
                <a href={`mailto:${BRAND.email}`} className="hover:text-slate-950 transition-colors break-all">
                  {BRAND.email}
                </a>
              </li>
              <li className="flex items-center space-x-2.5 text-slate-600">
                <Phone className="w-4 h-4 text-slate-900 shrink-0" />
                <a
                  href={`https://wa.me/${BRAND.whatsapp.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-slate-950 transition-colors"
                >
                  {BRAND.whatsapp}
                </a>
              </li>
              <li className="pt-2">
                <p className="text-xs text-slate-500 font-medium">Availability</p>
                <p className="text-slate-900 text-sm font-medium mt-0.5">Open for new retainers</p>
              </li>
            </ul>
          </ScrollReveal>
        </div>

        <ScrollReveal variant="fade" className="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <div className="flex flex-wrap items-center gap-3">
            <p>© {new Date().getFullYear()} {BRAND.name}</p>
            <span aria-hidden="true" className="text-slate-300">|</span>
            <Link to="/privacy-policy" className="hover:text-slate-950 transition-colors">
              Privacy Policy
            </Link>
          </div>
          <p>{BRAND.location}</p>
        </ScrollReveal>
      </div>
    </footer>
  );
}
