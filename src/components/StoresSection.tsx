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
import { SectionHeading } from './SectionHeading';

export function StoresSection() {
  const reduce = useReducedMotion();

  return (
    <section
      id="stores"
      className="border-t border-[#D4E8F2] bg-gradient-to-b from-[#EAF7FC]/65 via-[#F4FAFD] to-[#EAF7FC]/45 py-4 sm:py-5 lg:py-6"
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

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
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

                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#466278]">
                    {store.address}
                  </p>

                  {/* Structured Contact Box */}
                  <div className="mt-3.5 space-y-1.5 rounded-xl border border-[#D4E8F2]/70 bg-[#EAF7FC]/45 p-3">
                    <a
                      href={`tel:+91${store.phone.replace(/\s+/g, '')}`}
                      className="flex items-center gap-2 text-xs font-bold tabular-nums text-[#15334A] transition-colors hover:text-[#078BC5]"
                    >
                      <Phone className="h-3.5 w-3.5 shrink-0 text-[#078BC5]" aria-hidden="true" />
                      {store.phone}
                    </a>
                    {store.email && (
                      <a
                        href={`mailto:${store.email}`}
                        className="flex items-center gap-2 text-xs font-medium text-[#466278] transition-colors hover:text-[#078BC5]"
                      >
                        <Mail className="h-3.5 w-3.5 shrink-0 text-[#078BC5]" aria-hidden="true" />
                        <span className="truncate">{store.email}</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Dual-Action Footer */}
                <div className="mt-4 grid grid-cols-2 gap-2 border-t border-[#EAF7FC] pt-3.5">
                  <a
                    href={`tel:+91${store.phone.replace(/\s+/g, '')}`}
                    className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl border border-[#D4E8F2] bg-white px-3 py-2 text-xs font-bold text-[#15334A] transition-colors hover:border-[#078BC5] hover:bg-[#EAF7FC]/50 hover:text-[#078BC5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078BC5]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#078BC5]" aria-hidden="true" />
                    Call Store
                  </a>
                  <a
                    href={store.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#0A98D6] to-[#078BC5] px-3 py-2 text-xs font-bold text-white shadow-[0_4px_12px_rgba(7,139,197,0.25)] transition-all hover:shadow-[0_6px_18px_rgba(7,139,197,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078BC5]"
                  >
                    <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                    Directions
                    <ExternalLink className="h-3 w-3 opacity-85" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Premium Closing Message Banner */}
        <div className="relative mt-6 flex flex-col items-start justify-between gap-4 overflow-hidden rounded-2xl bg-gradient-to-r from-[#15334A] via-[#123D5A] to-[#078BC5] p-5 text-white shadow-[0_14px_34px_rgba(21,51,74,0.18)] sm:p-6 lg:flex-row lg:items-center">
          <div className="relative z-10">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#BAE6FD]">
              Visit Us Today
            </span>
            <h3 className="mt-2 text-xl font-extrabold tracking-tight text-white sm:text-2xl">
              Bring your prescription. Ask us about generics.
            </h3>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[#EAF7FC]/90">
              Visit your nearest Zaro Pharmcy store, or call or WhatsApp us, and our team will show you the generic options available for your prescription.
            </p>
          </div>
          <div className="relative z-10 flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="tel:+919618134566"
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-[#15334A] whitespace-nowrap shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#EAF7FC]"
            >
              <Phone className="h-3.5 w-3.5 text-[#078BC5]" aria-hidden="true" />
              Call or WhatsApp your nearest store
            </a>
            <a
              href={STORES[0].mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full border border-white/35 bg-white/10 px-5 py-2.5 text-xs font-bold text-white whitespace-nowrap backdrop-blur-sm transition-all hover:bg-white hover:text-[#15334A]"
            >
              <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
              Get directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
