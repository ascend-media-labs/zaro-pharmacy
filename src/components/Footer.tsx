import { ChevronRight, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/pharmacyData';
import { NAV_ITEMS } from './Navbar';

interface FooterProps {
  onNavigate: (id: string) => void;
  onOpenLegal: (doc: 'privacy' | 'terms') => void;
}

function SocialIcon({ name }: { name: 'instagram' | 'facebook' | 'youtube' | 'linkedin' | 'x' }) {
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
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" className="h-9 w-9" aria-hidden="true">
          <rect x="2" y="4.5" width="20" height="15" rx="4.2" fill="#FF0000" />
          <path d="M10 8.8L15.8 12L10 15.2V8.8Z" fill="#FFFFFF" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" className="h-9 w-9" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#0A66C2" />
          <path
            d="M7.5 10v7.5H5V10h2.5zM6.25 6.25a1.45 1.45 0 1 1 0 2.9 1.45 1.45 0 0 1 0-2.9zM19 17.5h-2.45v-3.8c0-.91-.02-2.08-1.27-2.08-1.27 0-1.46.99-1.46 2.01v3.87H11.4V10h2.35v1.02h.03c.33-.62 1.13-1.27 2.32-1.27 2.48 0 2.94 1.63 2.94 3.76v3.99z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'x':
      return (
        <svg viewBox="0 0 24 24" className="h-9 w-9" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4.5" fill="#0F172A" />
          <path
            d="M16.99 6.5h1.94l-4.24 4.85 4.99 6.65h-3.91l-3.06-4.01-3.51 4.01H7.26l4.53-5.19-4.78-6.31h4.01l2.77 3.66 3.2-3.66zm-.68 10.33h1.07l-6.9-9.18H9.33l6.98 9.18z"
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

            {/* Original Social Media Icons (No White Box) with Brand Hover Glow */}
            <div className="mt-3.5 flex items-center gap-3.5" aria-label="Social media channels">
              {[
                {
                  name: 'instagram' as const,
                  label: 'Instagram',
                  href: '#contact',
                  glow: 'hover:drop-shadow-[0_0_12px_rgba(225,48,108,0.85)]',
                },
                {
                  name: 'facebook' as const,
                  label: 'Facebook',
                  href: '#contact',
                  glow: 'hover:drop-shadow-[0_0_12px_rgba(24,119,242,0.85)]',
                },
                {
                  name: 'youtube' as const,
                  label: 'YouTube',
                  href: '#contact',
                  glow: 'hover:drop-shadow-[0_0_12px_rgba(255,0,0,0.85)]',
                },
                {
                  name: 'linkedin' as const,
                  label: 'LinkedIn',
                  href: '#contact',
                  glow: 'hover:drop-shadow-[0_0_12px_rgba(10,102,194,0.85)]',
                },
                {
                  name: 'x' as const,
                  label: 'X (Twitter)',
                  href: '#contact',
                  glow: 'hover:drop-shadow-[0_0_12px_rgba(255,255,255,0.8)]',
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  onClick={(e) => scrollTo(e, social.href.slice(1))}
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
