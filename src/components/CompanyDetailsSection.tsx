import { motion, useReducedMotion } from 'framer-motion';
import {
  Building2,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { COMPANY_INFO, STORES } from '../data/pharmacyData';
import { SectionHeading } from './SectionHeading';

export function CompanyDetailsSection() {
  const reduce = useReducedMotion();

  return (
    <section id="company-details" className="bg-white py-4 sm:py-5 lg:py-6">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12">
        <SectionHeading
          eyebrow="Company Details"
          title="Company information & Retail drug licences"
          subtitle="Registered legal details and licensed retail pharmacy compliance across Andhra Pradesh."
        />

        <div className="mt-5 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
          {/* Left Card: Registered Company Information */}
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col overflow-hidden rounded-2xl border border-[#D4E8F2] bg-white shadow-[0_6px_24px_rgba(21,51,74,0.05)] lg:col-span-5"
          >
            <div className="h-1 w-full bg-gradient-to-r from-[#0A98D6] via-[#078BC5] to-[#2DD4BF]" />

            <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-b from-[#0A98D6] to-[#078BC5] text-white shadow-sm">
                    <Building2 className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#078BC5]">
                      Registered Entity
                    </p>
                    <h3 className="text-lg font-extrabold tracking-tight text-[#15334A]">
                      {COMPANY_INFO.legalName}
                    </h3>
                  </div>
                </div>

                {/* Highlighted Registration IDs */}
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl border border-[#D4E8F2] bg-[#EAF7FC]/55 p-3">
                    <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#466278]">
                      LLP ID Number
                    </p>
                    <p className="mt-0.5 font-mono text-sm font-bold tabular-nums text-[#15334A]">
                      {COMPANY_INFO.llpId}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#D4E8F2] bg-[#EAF7FC]/55 p-3">
                    <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#466278]">
                      GSTIN
                    </p>
                    <p className="mt-0.5 font-mono text-[13px] font-bold tabular-nums text-[#15334A]">
                      {COMPANY_INFO.gstin}
                    </p>
                  </div>
                </div>

                {/* Structured Details List */}
                <dl className="mt-4 space-y-3 text-[13px]">
                  <div className="flex items-start gap-2.5 border-b border-[#EAF7FC] pb-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#078BC5]" aria-hidden="true" />
                    <div>
                      <dt className="text-[11px] font-bold uppercase tracking-wider text-[#466278]">
                        Principal place of business
                      </dt>
                      <dd className="mt-0.5 leading-relaxed text-[#15334A]">
                        {COMPANY_INFO.principalAddress}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 border-b border-[#EAF7FC] pb-2.5">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#078BC5]" aria-hidden="true" />
                    <div>
                      <dt className="text-[11px] font-bold uppercase tracking-wider text-[#466278]">
                        Official Email
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={`mailto:${COMPANY_INFO.email}`}
                          className="font-semibold text-[#078BC5] hover:underline"
                        >
                          {COMPANY_INFO.email}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 border-b border-[#EAF7FC] pb-2.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#078BC5]" aria-hidden="true" />
                    <div>
                      <dt className="text-[11px] font-bold uppercase tracking-wider text-[#466278]">
                        Working Hours
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#15334A]">
                        {COMPANY_INFO.workingHours}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Users className="mt-0.5 h-4 w-4 shrink-0 text-[#078BC5]" aria-hidden="true" />
                    <div className="w-full">
                      <dt className="text-[11px] font-bold uppercase tracking-wider text-[#466278]">
                        Partners
                      </dt>
                      <dd className="mt-1.5 space-y-1.5">
                        {COMPANY_INFO.partners.map((partner) => (
                          <div
                            key={partner.phone}
                            className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#D4E8F2]/80 bg-[#EAF7FC]/35 px-3 py-1.5"
                          >
                            <span className="text-xs font-bold text-[#15334A]">{partner.name}</span>
                            <a
                              href={`tel:+91${partner.phone.replace(/\s+/g, '')}`}
                              className="inline-flex items-center gap-1 text-xs font-bold tabular-nums text-[#078BC5] hover:underline"
                            >
                              <Phone className="h-3 w-3" aria-hidden="true" />
                              {partner.phone}
                            </a>
                          </div>
                        ))}
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>
            </div>
          </motion.div>

          {/* Right Card: Retail Drug Licences Table */}
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.38, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col overflow-hidden rounded-2xl border border-[#D4E8F2] bg-white shadow-[0_6px_24px_rgba(21,51,74,0.05)] lg:col-span-7"
          >
            <div className="h-1 w-full bg-gradient-to-r from-[#2DD4BF] via-[#078BC5] to-[#15334A]" />

            <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-b from-[#2DD4BF] to-[#0D9488] text-white shadow-sm">
                      <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#078BC5]">
                        Regulatory Compliance
                      </p>
                      <h3 className="text-lg font-extrabold tracking-tight text-[#15334A]">
                        Retail drug licences
                      </h3>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-700">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    6 Licensed Stores
                  </span>
                </div>

                <div className="mt-4 overflow-x-auto rounded-xl border border-[#D4E8F2]">
                  <table className="w-full min-w-[460px] border-collapse text-left text-xs sm:text-[13px]">
                    <thead>
                      <tr className="bg-[#15334A] text-white">
                        <th className="px-4 py-3 font-bold">Store</th>
                        <th className="px-4 py-3 font-bold">Form 20 licence</th>
                        <th className="px-4 py-3 font-bold">Form 21 licence</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#D4E8F2]/60 bg-white">
                      {STORES.map((store, idx) => (
                        <tr
                          key={store.id}
                          className={`transition-colors hover:bg-[#EAF7FC]/60 ${
                            idx % 2 === 1 ? 'bg-[#EAF7FC]/20' : ''
                          }`}
                        >
                          <td className="px-4 py-3 font-bold text-[#15334A]">{store.name}</td>
                          <td className="px-4 py-3">
                            <span className="inline-block rounded-md border border-[#D4E8F2] bg-[#EAF7FC]/75 px-2.5 py-0.5 font-mono text-[11.5px] font-semibold tabular-nums text-[#15334A]">
                              {store.form20Licence}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <span className="inline-block rounded-md border border-[#D4E8F2] bg-[#EAF7FC]/75 px-2.5 py-0.5 font-mono text-[11.5px] font-semibold tabular-nums text-[#15334A]">
                              {store.form21Licence}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <p className="mt-4 text-[11.5px] leading-relaxed text-[#466278]">
                All Zaro Pharmcy retail stores operate with valid Form 20 &amp; Form 21 retail drug licences issued in Andhra Pradesh.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
