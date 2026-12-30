import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2, PhoneCall, Truck } from 'lucide-react';
import { HOME_DELIVERY_STEPS } from '../data/pharmacyData';
import { SectionHeading } from './SectionHeading';

export function HomeDeliverySection() {
  const reduce = useReducedMotion();

  return (
    <section id="home-delivery" className="bg-white py-10 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Home Delivery"
          title="Call or WhatsApp. We deliver to your home."
          subtitle="Order from your nearest Zaro Pharmcy store and we will deliver anywhere in Andhra Pradesh."
        />

        <div className="mt-6 rounded-2xl border border-[#D4E8F2] bg-gradient-to-br from-[#EAF7FC]/65 via-white to-[#EAF7FC]/35 p-5 sm:p-7">
          <p className="max-w-3xl text-sm leading-relaxed text-[#466278] sm:text-[15px]">
            Running low on your monthly medicines, or caring for someone at home? Order from your nearest Zaro Pharmcy store and we will deliver anywhere in Andhra Pradesh.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {HOME_DELIVERY_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: reduce ? 0 : 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.36,
                  delay: Math.min(idx * 0.05, 0.15),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col justify-between rounded-xl border border-[#D4E8F2] bg-white p-5 shadow-[0_4px_16px_rgba(21,51,74,0.04)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#EAF7FC] text-xs font-extrabold tabular-nums text-[#078BC5]">
                      {item.step}
                    </span>
                    {idx === 0 && <PhoneCall className="h-4 w-4 text-[#078BC5]" aria-hidden="true" />}
                    {idx === 1 && <CheckCircle2 className="h-4 w-4 text-[#078BC5]" aria-hidden="true" />}
                    {idx === 2 && <Truck className="h-4 w-4 text-[#078BC5]" aria-hidden="true" />}
                  </div>
                  <p className="mt-3 text-sm font-semibold leading-relaxed text-[#15334A]">
                    {item.title}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-5 flex flex-col items-start justify-between gap-3 border-t border-[#D4E8F2] pt-4 sm:flex-row sm:items-center">
            <p className="text-xs text-[#466278]">
              *Minimum order value applies. Terms and conditions apply.
            </p>
            <a
              href="#stores"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#078BC5] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#0674A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078BC5]"
            >
              Call or WhatsApp your nearest store
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
