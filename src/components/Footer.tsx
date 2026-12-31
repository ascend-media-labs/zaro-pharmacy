import { ChevronRight, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/pharmacyData';
import { NAV_ITEMS } from './Navbar';

interface FooterProps {
  onNavigate: (id: string) => void;
  onOpenLegal: (doc: 'privacy' | 'terms') => void;
}

function SocialIcon({ name }: { name: 'instagram' | 'facebook' }) {
  switch (name) {
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" className="h-9 w-9" aria-hidden="true">
          <defs>
            <radialGradient id="ig-grad" cx="30%" cy="107%" r="150%">
              <stop offset="0%" stopColor="#fdf497" />
              <stop offset="5%" stopColor="#fdf497" />
              <stop offset="45%" stopColor="#fd5949" />
              <stop offset="60%" stopColor="#d6249f" />
              <stop offset="90%" stopColor="#285AEB" />
            </radialGradient>
          </defs>
          <rect x="2" y="2" width="20" height="20" rx="5.5" fill="url(#ig-grad)" />
          <rect x="5.5" y="5.5" width="13" height="13" rx="3.8" fill="none" stroke="#FFFFFF" strokeWidth="1.7" />
          <circle cx="12" cy="12" r="3.1" fill="none" stroke="#FFFFFF" strokeWidth="1.7" />
          <circle cx="16" cy="8" r="1" fill="#FFFFFF" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" className="h-9 w-9" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#1877F2" />
          <path
            d="M13.5 19v-6h2l.3-2.3h-2.3V9.2c0-.67.19-1.12 1.15-1.12H16V6.03C15.79 6 15.08 5.93 14.27 5.93c-1.71 0-2.88 1.04-2.88 2.96v1.81H9.45V13h1.94v6h2.11z"
            fill="#FFFFFF"
          />
        </svg>
      );
  }
}

export function Footer({ onNavigate, onOpenLegal }: FooterProps) {
  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    onNavigate(id);
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/20 bg-gradient-to-br from-[#078BC5] via-[#0677AA] to-[#0B4F75] text-white">
      <div className="w-full px-4 py-7 sm:px-6 sm:py-8 lg:px-10 xl:px-12">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-12 lg:gap-7">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              onClick={(e) => scrollTo(e, 'home')}
              className="inline-block rounded-xl bg-white px-3.5 py-2 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-label="Zaro Pharmcy Home"
            >
              <img
                src="/assets/zaro-logo.png"
                alt="Zaro Pharmcy – Your Health Partner"
                className="h-7 w-auto object-contain sm:h-8"
              />
            </a>
            <p className="mt-2.5 max-w-sm text-[12.5px] leading-relaxed text-[#EAF7FC]/95">
              A retail generic pharmacy chain serving families across Andhra Pradesh with quality generic medicines at honest prices.
            </p>

            {/* Direct Verified Contact Pills */}
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <a
                href="https://wa.me/919885337337"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-xs font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#1EB958] hover:shadow-[0_0_16px_rgba(37,211,102,0.65)]"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.12c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.93-4.37-.14-.19-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2.01.89 2.16.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.31.38-.44.51-.14.14-.29.3-.12.59.17.29.75 1.24 1.61 2.01 1.11.99 2.04 1.3 2.33 1.44.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.7-.17 1.38z" />
                </svg>
                WhatsApp Support
              </a>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-bold text-white backdrop-blur-sm transition-all hover:bg-white hover:text-[#078BC5]"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                  <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
                Email Us
              </a>
            </div>

            {/* Real Full-Color Social Media Icons (Instagram & Facebook only) */}
            <div className="mt-4 flex items-center gap-3.5" aria-label="Social media channels">
              {[
                {
                  name: 'instagram' as const,
                  label: 'Instagram',
                  glow: 'hover:drop-shadow-[0_0_12px_rgba(225,48,108,0.85)]',
                },
                {
                  name: 'facebook' as const,
                  label: 'Facebook',
                  glow: 'hover:drop-shadow-[0_0_12px_rgba(24,119,242,0.85)]',
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#contact"
                  onClick={(e) => scrollTo(e, 'contact')}
                  aria-label={social.label}
                  title={social.label}
                  className={`inline-flex items-center justify-center rounded-lg transition-all duration-200 hover:-translate-y-0.5 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${social.glow}`}
                >
                  <SocialIcon name={social.name} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 border-b border-white/15 pb-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#7DD3FC]" aria-hidden="true" />
              <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#BAE6FD]">
                Quick Links
              </h3>
            </div>
            <ul className="mt-2.5 space-y-0.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => scrollTo(e, item.id)}
                    className="group -mx-2 flex items-center gap-1.5 rounded-lg px-2 py-1 text-[13px] font-medium text-[#EAF7FC] transition-all hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <ChevronRight
                      className="h-3.5 w-3.5 shrink-0 text-[#7DD3FC]/80 transition-transform group-hover:translate-x-0.5 group-hover:text-white"
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 border-b border-white/15 pb-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#7DD3FC]" aria-hidden="true" />
              <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#BAE6FD]">
                Explore
              </h3>
            </div>
            <ul className="mt-2.5 space-y-0.5">
              <li>
                <a
                  href="#stores"
                  onClick={(e) => scrollTo(e, 'stores')}
                  className="group -mx-2 flex items-center gap-1.5 rounded-lg px-2 py-1 text-[13px] font-medium text-[#EAF7FC] transition-all hover:bg-white/10 hover:text-white"
                >
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#7DD3FC]/80 transition-transform group-hover:translate-x-0.5 group-hover:text-white" aria-hidden="true" />
                  <span>Our Stores (6)</span>
                </a>
              </li>
              <li>
                <a
                  href="#products"
                  onClick={(e) => scrollTo(e, 'products')}
                  className="group -mx-2 flex items-center gap-1.5 rounded-lg px-2 py-1 text-[13px] font-medium text-[#EAF7FC] transition-all hover:bg-white/10 hover:text-white"
                >
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#7DD3FC]/80 transition-transform group-hover:translate-x-0.5 group-hover:text-white" aria-hidden="true" />
                  <span>Product Categories</span>
                </a>
              </li>
              <li>
                <a
                  href="#company-details"
                  onClick={(e) => scrollTo(e, 'company-details')}
                  className="group -mx-2 flex items-center gap-1.5 rounded-lg px-2 py-1 text-[13px] font-medium text-[#EAF7FC] transition-all hover:bg-white/10 hover:text-white"
                >
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#7DD3FC]/80 transition-transform group-hover:translate-x-0.5 group-hover:text-white" aria-hidden="true" />
                  <span>Drug Licences</span>
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('privacy')}
                  className="group -mx-2 flex w-full items-center gap-1.5 rounded-lg px-2 py-1 text-left text-[13px] font-medium text-[#EAF7FC] transition-all hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#7DD3FC]/80 transition-transform group-hover:translate-x-0.5 group-hover:text-white" aria-hidden="true" />
                  <span>Privacy Policy</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('terms')}
                  className="group -mx-2 flex w-full items-center gap-1.5 rounded-lg px-2 py-1 text-left text-[13px] font-medium text-[#EAF7FC] transition-all hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#7DD3FC]/80 transition-transform group-hover:translate-x-0.5 group-hover:text-white" aria-hidden="true" />
                  <span>Terms &amp; Conditions</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Store Contact Column */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-white/15 bg-white/8 p-4 backdrop-blur-sm">
              <div className="flex items-center gap-2 border-b border-white/15 pb-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#7DD3FC]" aria-hidden="true" />
                <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#BAE6FD]">
                  Our Stores &amp; Contact
                </h3>
              </div>
              <ul className="mt-3 space-y-2.5 text-[12.5px] text-[#EAF7FC]">
                <li className="flex items-start gap-2.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white/12 text-[#BAE6FD]">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="leading-snug">
                    Amalapuram (Main Rd &amp; College Rd), Pasarlapudi, Mummidivaram, Kothapeta &amp; Visakhapatnam (Arilova)
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white/12 text-[#BAE6FD]">
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <div className="flex flex-col gap-0.5 tabular-nums">
                    {COMPANY_INFO.partners.map((partner) => (
                      <a
                        key={partner.phone}
                        href={`tel:+91${partner.phone.replace(/\s+/g, '')}`}
                        className="font-semibold hover:text-white hover:underline underline-offset-4"
                      >
                        {partner.phone} ({partner.name})
                      </a>
                    ))}
                  </div>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white/12 text-[#BAE6FD]">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>Working Hours: {COMPANY_INFO.workingHours}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white/12 text-[#BAE6FD]">
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="break-all font-semibold hover:text-white hover:underline underline-offset-4"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Compact Footer Note */}
        <p className="mt-5 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-[11.5px] leading-relaxed text-[#EAF7FC]/95 backdrop-blur-sm">
          {COMPANY_INFO.footerNote}
        </p>

        {/* Bottom Legal Bar */}
        <div className="mt-4 flex flex-col items-start justify-between gap-2 border-t border-white/15 pt-4 text-[11.5px] text-[#EAF7FC]/90 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {COMPANY_INFO.legalName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-white hover:underline underline-offset-4"
            >
              Privacy Policy
            </button>
            <span aria-hidden="true" className="text-white/40">·</span>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-white hover:underline underline-offset-4"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
