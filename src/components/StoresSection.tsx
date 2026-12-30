import { motion, useReducedMotion } from 'framer-motion';
import {
  Building2,
  ExternalLink,
  Mail,
  MapPin,
  Navigation,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { COMPANY_INFO, STORES } from '../data/pharmacyData';
import { SectionHeading } from './SectionHeading';

export function StoresSection() {
  const reduce = useReducedMotion();

  return (
    <section id="stores" className="border-t border-[#D4E8F2] bg-[#EAF7FC]/45 py-10 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Stores"
          title="Find a Zaro Pharmcy near you"
          subtitle="Quality generic medicines at honest prices across 6 neighbourhood stores in Andhra Pradesh."
        />

        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
              className="group flex h-full flex-col justify-between rounded-2xl border border-[#D4E8F2] bg-white p-5 shadow-[0_4px_18px_rgba(21,51,74,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#078BC5]/45 hover:shadow-[0_10px_26px_rgba(7,139,197,0.10)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF7FC] px-2.5 py-1 text-[11px] font-bold tabular-nums text-[#078BC5]">
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    Store {store.number}
                  </span>
                  <a
                    href={`tel:+91${store.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D4E8F2] bg-white px-2.5 py-1 text-xs font-semibold tabular-nums text-[#15334A] transition-colors hover:border-[#078BC5] hover:text-[#078BC5]"
                  >
                    <Phone className="h-3 w-3 text-[#078BC5]" aria-hidden="true" />
                    {store.phone}
                  </a>
                </div>

                <h3 className="mt-3 text-base font-bold text-[#15334A] sm:text-[17px]">
                  {store.name}
                </h3>

                <p className="mt-1.5 text-[13px] leading-relaxed text-[#466278]">
                  {store.address}
                </p>

                {store.email && (
                  <a
                    href={`mailto:${store.email}`}
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#078BC5] hover:underline"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    {store.email}
                  </a>
                )}
              </div>

              <div className="mt-4 border-t border-[#EAF7FC] pt-3.5">
                <a
                  href={store.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[38px] w-full items-center justify-center gap-2 rounded-xl bg-[#EAF7FC] px-4 py-2 text-xs font-bold text-[#078BC5] transition-colors hover:bg-[#078BC5] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078BC5]"
                >
                  <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                  Get directions
                  <ExternalLink className="h-3 w-3 opacity-80" aria-hidden="true" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Closing Message Banner */}
        <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-2xl bg-[#15334A] p-6 text-white shadow-[0_12px_30px_rgba(21,51,74,0.16)] sm:p-8 lg:flex-row lg:items-center">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#7DD3FC]">
              Visit Us
            </p>
            <h3 className="mt-1 text-xl font-extrabold tracking-tight text-white sm:text-2xl">
              Bring your prescription. Ask us about generics.
            </h3>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#EAF7FC]/90">
              Visit your nearest Zaro Pharmcy store, or call or WhatsApp us, and our team will show you the generic options available for your prescription.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="tel:+919618134566"
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#078BC5] px-4 py-2.5 text-xs font-bold text-white whitespace-nowrap transition-colors hover:bg-[#0674A5]"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              Call or WhatsApp your nearest store
            </a>
            <a
              href={STORES[0].mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-4 py-2.5 text-xs font-bold text-white whitespace-nowrap transition-colors hover:bg-white hover:text-[#15334A]"
            >
              <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
              Get directions
            </a>
          </div>
        </div>

        {/* Company Details & Retail Drug Licences */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-[#D4E8F2] bg-white p-5 sm:p-6 lg:col-span-5">
            <div className="flex items-center gap-2 text-[#078BC5]">
              <Building2 className="h-4.5 w-4.5" aria-hidden="true" />
              <p className="text-[11px] font-bold uppercase tracking-[0.12em]">Company Details</p>
            </div>
            <h3 className="mt-1.5 text-lg font-bold text-[#15334A]">Company information</h3>

            <dl className="mt-4 space-y-2.5 text-[13px]">
              <div className="flex flex-col border-b border-[#EAF7FC] pb-2">
                <dt className="text-xs font-semibold text-[#466278]">Legal name</dt>
                <dd className="font-bold text-[#15334A]">{COMPANY_INFO.legalName}</dd>
              </div>
              <div className="flex flex-col border-b border-[#EAF7FC] pb-2">
                <dt className="text-xs font-semibold text-[#466278]">LLP identification number</dt>
                <dd className="font-semibold tabular-nums text-[#15334A]">{COMPANY_INFO.llpId}</dd>
              </div>
              <div className="flex flex-col border-b border-[#EAF7FC] pb-2">
                <dt className="text-xs font-semibold text-[#466278]">GSTIN</dt>
                <dd className="font-semibold tabular-nums text-[#15334A]">{COMPANY_INFO.gstin}</dd>
              </div>
              <div className="flex flex-col border-b border-[#EAF7FC] pb-2">
                <dt className="text-xs font-semibold text-[#466278]">Principal place of business</dt>
                <dd className="leading-relaxed text-[#15334A]">{COMPANY_INFO.principalAddress}</dd>
              </div>
              <div className="flex flex-col">
                <dt className="text-xs font-semibold text-[#466278]">Email</dt>
                <dd>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="font-semibold text-[#078BC5] hover:underline"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-2xl border border-[#D4E8F2] bg-white p-5 sm:p-6 lg:col-span-7">
            <div className="flex items-center gap-2 text-[#078BC5]">
              <ShieldCheck className="h-4.5 w-4.5" aria-hidden="true" />
              <p className="text-[11px] font-bold uppercase tracking-[0.12em]">
                Regulatory Compliance
              </p>
            </div>
            <h3 className="mt-1.5 text-lg font-bold text-[#15334A]">Retail drug licences</h3>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[460px] border-collapse text-left text-xs sm:text-[13px]">
                <thead>
                  <tr className="border-b border-[#D4E8F2] bg-[#EAF7FC]/60 text-[#15334A]">
                    <th className="rounded-tl-lg px-3 py-2.5 font-bold">Store</th>
                    <th className="px-3 py-2.5 font-bold">Form 20 licence</th>
                    <th className="rounded-tr-lg px-3 py-2.5 font-bold">Form 21 licence</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAF7FC]">
                  {STORES.map((store) => (
                    <tr key={store.id} className="hover:bg-[#EAF7FC]/30">
                      <td className="px-3 py-2.5 font-semibold text-[#15334A]">{store.name}</td>
                      <td className="px-3 py-2.5 font-mono text-xs tabular-nums text-[#466278]">
                        {store.form20Licence}
                      </td>
                      <td className="px-3 py-2.5 font-mono text-xs tabular-nums text-[#466278]">
                        {store.form21Licence}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
