import { motion, useReducedMotion } from 'framer-motion';
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Navigation,
  Phone,
} from 'lucide-react';
import { COMPANY_INFO, STORES } from '../data/pharmacyData';
import { SafeImage } from './SafeImage';
import { SectionHeading } from './SectionHeading';

export function StoresSection() {
  const reduce = useReducedMotion();

  return (
    <section
      id="stores"
      className="scroll-mt-24 border-t border-[#D4E8F2] bg-gradient-to-b from-[#EAF7FC]/65 via-[#F4FAFD] to-[#EAF7FC]/45 py-4 sm:py-5 lg:py-6"
    >
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Our Stores"
            title="Find a Zaro Pharmcy near you"
            subtitle="Quality generic medicines at honest prices across 6 neighbourhood stores in Andhra Pradesh."
          />

          <div className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-[#D4E8F2] bg-white px-4 py-2 text-xs font-bold text-[#15334A] shadow-[0_2px_10px_rgba(7,139,197,0.08)]">
            <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.75)]" aria-hidden="true" />
            <span>Open Daily: {COMPANY_INFO.workingHours}</span>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {STORES.map((store, idx) => (
            <motion.article
              key={store.id}
              initial={{ opacity: 0, y: reduce ? 0 : 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.38,
                delay: Math.min(idx * 0.04, 0.2),
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#D4E8F2] bg-white shadow-[0_6px_22px_rgba(21,51,74,0.05)] transition-all duration-200 hover:-translate-y-1 hover:border-[#078BC5]/55 hover:shadow-[0_14px_32px_rgba(7,139,197,0.14)]"
            >
              {/* Top Gradient Accent Bar */}
              <div className="h-1 w-full bg-gradient-to-r from-[#0A98D6] via-[#078BC5] to-[#2DD4BF]" />

              {store.image && (
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAF7FC]">
                  <SafeImage
                    src={store.image}
                    alt={`${store.name} storefront`}
                    fallbackLabel={store.name}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#15334A]/35 via-transparent to-transparent"
                  />
                </div>
              )}

              <div className="flex flex-1 flex-col justify-between p-5">
                <div className="flex flex-1 flex-col">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF7FC] px-2.5 py-1 text-[11px] font-bold tabular-nums text-[#078BC5]">
                      <MapPin className="h-3 w-3" aria-hidden="true" />
                      Store {store.number}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#466278]">
                      <Clock className="h-3 w-3 text-[#078BC5]" aria-hidden="true" />
                      8:30 AM – 10:00 PM
                    </span>
                  </div>

                  <h3 className="mt-3 text-[17px] font-extrabold tracking-tight text-[#15334A] transition-colors group-hover:text-[#078BC5]">
                    {store.name}
                  </h3>

                  <p className="mt-1.5 min-h-[42px] text-[13px] leading-relaxed text-[#466278]">
                    {store.address}
                  </p>

                  {/* Uniform-height Structured Contact Box */}
                  <div className="mt-auto pt-3.5">
                    <div className="flex min-h-[68px] flex-col justify-center space-y-1.5 rounded-xl border border-[#D4E8F2]/70 bg-[#EAF7FC]/45 p-3">
                      <a
                        href={`tel:+91${store.phone.replace(/\s+/g, '')}`}
                        className="flex items-center gap-2 text-xs font-bold tabular-nums text-[#15334A] transition-colors hover:text-[#078BC5]"
                      >
                        <Phone className="h-3.5 w-3.5 shrink-0 text-[#078BC5]" aria-hidden="true" />
                        {store.phone}
                      </a>
                      <a
                        href={`mailto:${store.email ?? COMPANY_INFO.email}`}
                        className="flex items-center gap-2 text-xs font-medium text-[#466278] transition-colors hover:text-[#078BC5]"
                      >
                        <Mail className="h-3.5 w-3.5 shrink-0 text-[#078BC5]" aria-hidden="true" />
                        <span className="truncate">{store.email ?? COMPANY_INFO.email}</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Suggested Layout: Full-width WhatsApp button on top, Call + Directions below */}
                <div className="mt-4 space-y-2 border-t border-[#EAF7FC] pt-3.5">
                  <a
                    href={`https://wa.me/91${store.phone.replace(/\s+/g, '')}?text=${encodeURIComponent(`Hello Zaro Pharmcy (${store.name}), I would like to inquire about medicines.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-3 py-2 text-xs font-bold text-white shadow-sm transition-all hover:bg-[#15803D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 fill-current" aria-hidden="true">
                      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.12c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.93-4.37-.14-.19-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2.01.89 2.16.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.31.38-.44.51-.14.14-.29.3-.12.59.17.29.75 1.24 1.61 2.01 1.11.99 2.04 1.3 2.33 1.44.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.7-.17 1.38z" />
                    </svg>
                    WhatsApp store
                  </a>
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={`tel:+91${store.phone.replace(/\s+/g, '')}`}
                      className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl border border-[#D4E8F2] bg-white px-3 py-2 text-xs font-bold text-[#15334A] transition-colors hover:border-[#078BC5] hover:bg-[#EAF7FC]/50 hover:text-[#078BC5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078BC5]"
                    >
                      <Phone className="h-3.5 w-3.5 shrink-0 text-[#078BC5]" aria-hidden="true" />
                      Call
                    </a>
                    <a
                      href={store.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#0A98D6] to-[#078BC5] px-3 py-2 text-xs font-bold text-white shadow-[0_4px_12px_rgba(7,139,197,0.25)] transition-all hover:shadow-[0_6px_18px_rgba(7,139,197,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078BC5]"
                    >
                      <Navigation className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      Directions
                      <ExternalLink className="h-3 w-3 shrink-0 opacity-85" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Premium Closing Message Banner with 6 Store Picker Pills */}
        <div className="relative mt-6 flex flex-col items-start justify-between gap-5 overflow-hidden rounded-2xl bg-gradient-to-r from-[#15334A] via-[#123D5A] to-[#078BC5] p-5 text-white shadow-[0_14px_34px_rgba(21,51,74,0.18)] sm:p-6 lg:flex-row lg:items-center">
          <div className="relative z-10 max-w-xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#BAE6FD]">
              Visit Us Today
            </span>
            <h3 className="mt-2 text-xl font-extrabold tracking-tight text-white sm:text-2xl">
              Bring your prescription. Ask us about generics.
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-[#EAF7FC]/90">
              Choose your store to call or WhatsApp, and our team will show you the generic options available for your prescription.
            </p>
          </div>
          <div className="relative z-10 grid w-full grid-cols-2 gap-2 sm:grid-cols-3 lg:w-auto lg:min-w-[440px]">
            {STORES.map((store) => {
              const shortLabel = store.name
                .replace('Visakhapatnam – ', '')
                .replace('College Road', 'College Rd')
                .replace('Main Road', 'Main Rd');
              return (
                <a
                  key={store.id}
                  href={`https://wa.me/91${store.phone.replace(/\s+/g, '')}?text=${encodeURIComponent(`Hello Zaro Pharmcy (${store.name}), I would like to ask about generic options for my prescription.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center justify-center rounded-full bg-white px-2.5 py-1.5 text-center text-[11px] font-bold leading-tight text-[#15334A] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#EAF7FC] hover:text-[#078BC5] sm:px-3.5 sm:text-xs"
                >
                  {shortLabel}
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
