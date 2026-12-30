import { motion, useReducedMotion } from 'framer-motion';
import { Compass, Target } from 'lucide-react';
import { ABOUT_IMAGE, HOW_WE_WORK, VISION_MISSION } from '../data/pharmacyData';
import { SafeImage } from './SafeImage';
import { SectionHeading } from './SectionHeading';

export function AboutSection() {
  const reduce = useReducedMotion();

  return (
    <section id="about" className="bg-white py-4 sm:py-5 lg:py-6">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12">
        <SectionHeading
          eyebrow="About Us"
          title="Good health should not strain the family budget"
          subtitle="Zaro Pharmcy was built on a simple belief: no family should have to choose between their health and their household budget."
        />

        {/* Row 1: Equal-height Photography + Editorial Story & How We Work */}
        <div className="mt-3.5 grid grid-cols-1 items-stretch gap-4 lg:grid-cols-12 lg:gap-5">
          {/* Photography Column — matches right column height edge-to-edge */}
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4"
          >
            <div className="relative h-full min-h-[200px] overflow-hidden rounded-2xl border border-[#D4E8F2] bg-[#EAF7FC] shadow-[0_10px_26px_rgba(21,51,74,0.08)]">
              <SafeImage
                src={ABOUT_IMAGE.src}
                alt={ABOUT_IMAGE.alt}
                fallbackLabel="Zaro Pharmcy Consultation"
                className="h-full w-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#15334A]/65 via-[#15334A]/20 to-transparent"
              />
              <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 rounded-xl border border-white/30 bg-white/90 px-3 py-1.5 backdrop-blur-md shadow-sm">
                <span className="text-[11px] font-bold text-[#15334A]">
                  6 Neighbourhood Stores
                </span>
                <span className="rounded-full bg-[#EAF7FC] px-2 py-0.5 text-[10px] font-bold text-[#078BC5]">
                  Andhra Pradesh
                </span>
              </div>
            </div>
          </motion.div>

          {/* Editorial Content Column — flush top alignment, compact fit */}
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-2xl border border-[#D4E8F2]/80 bg-[#EAF7FC]/20 p-4 sm:p-5 lg:col-span-8"
          >
            <div className="space-y-2.5 text-sm font-medium leading-relaxed text-[#15334A]/90 sm:text-[15.5px]">
              <p>
                For many families, medicines are a monthly expense that never stops. Generic medicines ease that burden. They contain the same active ingredients as their branded equivalents, usually at a much lower price. Our job is to make them easy to find, easy to understand and easy to trust.
              </p>
              <p>
                Today we serve customers through six stores in Amalapuram, Pasarlapudi, Mummidivaram, Kothapeta and Visakhapatnam. In small towns and in the city, our aim is the same: clear prices, a clean and organised store, and friendly staff who take time to explain your medicines. If you cannot come to us, call or WhatsApp your nearest store and we will deliver to your home, anywhere in Andhra Pradesh.
              </p>
            </div>

            {/* How we work towards it */}
            <div className="mt-3.5 border-t border-[#D4E8F2] pt-3">
              <h3 className="text-[13px] font-extrabold uppercase tracking-[0.08em] text-[#078BC5]">
                How we work towards it
              </h3>
              <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {HOW_WE_WORK.map((step, idx) => (
                  <div
                    key={step}
                    className="flex items-start gap-2.5 rounded-xl border border-[#D4E8F2] bg-white p-3 shadow-[0_2px_8px_rgba(21,51,74,0.03)]"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-gradient-to-b from-[#0A98D6] to-[#078BC5] text-[11px] font-bold tabular-nums text-white shadow-sm">
                      {idx + 1}
                    </span>
                    <p className="text-[13px] font-semibold leading-snug text-[#15334A] sm:text-[13.5px]">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Row 2: Compact Side-by-Side Vision & Mission Cards */}
        <div className="mt-3.5 grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="flex items-start gap-3 rounded-xl border border-[#D4E8F2] bg-gradient-to-br from-[#EAF7FC]/75 via-white to-[#EAF7FC]/35 p-3.5 shadow-[0_4px_14px_rgba(21,51,74,0.04)]">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-b from-[#0A98D6] to-[#078BC5] text-white shadow-sm">
              <Compass className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#078BC5]">
                Our Vision
              </p>
              <p className="mt-0.5 text-[13.5px] font-semibold leading-relaxed text-[#15334A] sm:text-sm">
                {VISION_MISSION.vision}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-[#D4E8F2] bg-gradient-to-br from-[#EAF7FC]/75 via-white to-[#EAF7FC]/35 p-3.5 shadow-[0_4px_14px_rgba(21,51,74,0.04)]">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-b from-[#0A98D6] to-[#078BC5] text-white shadow-sm">
              <Target className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#078BC5]">
                Our Mission
              </p>
              <p className="mt-0.5 text-[13.5px] font-semibold leading-relaxed text-[#15334A] sm:text-sm">
                {VISION_MISSION.mission}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
