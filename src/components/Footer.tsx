import { Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/pharmacyData';
import { NAV_ITEMS } from './Navbar';

interface FooterProps {
  onNavigate: (id: string) => void;
  onOpenLegal: (doc: 'privacy' | 'terms') => void;
}

export function Footer({ onNavigate, onOpenLegal }: FooterProps) {
  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    onNavigate(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="bg-[#078BC5] text-white">
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column with unmodified original logo inside pure white frame */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              onClick={(e) => scrollTo(e, 'home')}
              className="inline-block rounded-xl bg-white px-4 py-2.5 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-label="Zaro Pharmacy Home"
            >
              <img
                src="/assets/zaro-logo.png"
                alt="Zaro Pharmacy – Your Health Partner"
                className="h-8 w-auto object-contain sm:h-9"
              />
            </a>
            <p className="mt-3 text-sm font-semibold text-[#EAF7FC]">
              Your Health Partner
            </p>
            <p className="mt-2 max-w-sm text-[13px] leading-relaxed text-white/90">
              A modern, customer-focused pharmacy website presenting essential healthcare categories, general advisory guidance, health awareness education, and wellness reading.
            </p>

            {/* Social Media Placeholder Icons */}
            <div className="mt-4 flex items-center gap-2.5" aria-label="Social media channels">
              {[
                { label: 'Instagram (placeholder)', abbr: 'IG' },
                { label: 'Facebook (placeholder)', abbr: 'FB' },
                { label: 'LinkedIn (placeholder)', abbr: 'IN' },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#contact"
                  onClick={(e) => scrollTo(e, 'contact')}
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/30 bg-white/10 text-xs font-bold tracking-wide text-white transition-colors hover:bg-white hover:text-[#078BC5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  {social.abbr}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-white">Quick Links</h3>
            <ul className="mt-3.5 space-y-1.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => scrollTo(e, item.id)}
                    className="inline-flex min-h-[28px] items-center text-[13px] text-[#EAF7FC] transition-colors hover:text-white hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Column */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-white">Explore</h3>
            <ul className="mt-3.5 space-y-1.5">
              <li>
                <a
                  href="#stores"
                  onClick={(e) => scrollTo(e, 'stores')}
                  className="inline-flex min-h-[28px] items-center text-[13px] text-[#EAF7FC] transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  Our Stores (6 Locations)
                </a>
              </li>
              <li>
                <a
                  href="#products"
                  onClick={(e) => scrollTo(e, 'products')}
                  className="inline-flex min-h-[28px] items-center text-[13px] text-[#EAF7FC] transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  Product Categories
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('privacy')}
                  className="inline-flex min-h-[28px] items-center text-[13px] text-[#EAF7FC] transition-colors hover:text-white hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('terms')}
                  className="inline-flex min-h-[28px] items-center text-[13px] text-[#EAF7FC] transition-colors hover:text-white hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded"
                >
                  Terms &amp; Conditions
                </button>
              </li>
            </ul>
          </div>

          {/* Store Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-white">Our Stores</h3>
            <ul className="mt-3.5 space-y-2.5 text-[13px] text-[#EAF7FC]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white" aria-hidden="true" />
                <span>
                  Amalapuram (Main Rd &amp; College Rd), Pasarlapudi, Mummidivaram, Kothapeta &amp; Visakhapatnam (Arilova)
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-white" aria-hidden="true" />
                <div className="flex flex-col gap-0.5 tabular-nums">
                  <a href="tel:+919618134566" className="hover:text-white hover:underline underline-offset-4">
                    96181 34566 (Visakhapatnam)
                  </a>
                  <a href="tel:+919618634566" className="hover:text-white hover:underline underline-offset-4">
                    96186 34566 (Amalapuram)
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-white" aria-hidden="true" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="break-all hover:text-white hover:underline underline-offset-4"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Note */}
        <p className="mt-7 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-xs leading-relaxed text-[#EAF7FC]">
          {COMPANY_INFO.footerNote}
        </p>

        {/* Bottom Legal Bar */}
        <div className="mt-5 flex flex-col items-start justify-between gap-3 border-t border-white/25 pt-5 text-xs text-[#EAF7FC] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {COMPANY_INFO.legalName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-white hover:underline underline-offset-4"
            >
              Privacy Policy
            </button>
            <span aria-hidden="true" className="text-white/50">·</span>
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
