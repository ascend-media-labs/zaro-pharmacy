import { motion, useReducedMotion } from 'framer-motion';
import { ABOUT_IMAGE, HOW_WE_WORK, VISION_MISSION } from '../data/pharmacyData';
import { SafeImage } from './SafeImage';
import { SectionHeading } from './SectionHeading';

export function AboutSection() {
  const reduce = useReducedMotion();

  return (
    <section id="about" className="bg-white py-10 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Us"
          title="Good health should not strain the family budget"
          subtitle="Zaro Pharmcy was built on a simple belief: no family should have to choose between their health and their household budget."
        />

        <div className="mt-7 grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12 lg:gap-10">
          {/* Photography Column */}
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-4 lg:col-span-5"
          >
            <div className="relative h-full min-h-[240px] max-h-[320px] overflow-hidden rounded-2xl bg-[#EAF7FC]">
              <SafeImage
                src={ABOUT_IMAGE.src}
                alt={ABOUT_IMAGE.alt}
                fallbackLabel="Zaro Pharmcy Consultation"
                className="h-full w-full object-cover object-top"
              />
            </div>

            {/* Our Vision & Our Mission */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <div className="rounded-xl border border-[#D4E8F2] bg-[#EAF7FC]/45 p-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#078BC5]">
                  Our Vision
                </p>
                <p className="mt-1 border-l-2 border-[#078BC5] pl-3 text-[13px] font-semibold leading-relaxed text-[#15334A]">
                  {VISION_MISSION.vision}
                </p>
              </div>
              <div className="rounded-xl border border-[#D4E8F2] bg-[#EAF7FC]/45 p-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#078BC5]">
                  Our Mission
                </p>
                <p className="mt-1 border-l-2 border-[#078BC5] pl-3 text-[13px] font-semibold leading-relaxed text-[#15334A]">
                  {VISION_MISSION.mission}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Editorial Content Column */}
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <div className="space-y-4 text-sm leading-relaxed text-[#466278] sm:text-[15px]">
              <p>
                For many families, medicines are a monthly expense that never stops. Generic medicines ease that burden. They contain the same active ingredients as their branded equivalents, usually at a much lower price. Our job is to make them easy to find, easy to understand and easy to trust.
              </p>
              <p>
                Today we serve customers through six stores in Amalapuram, Pasarlapudi, Mummidivaram, Kothapeta and Visakhapatnam. In small towns and in the city, our aim is the same: clear prices, a clean and organised store, and friendly staff who take time to explain your medicines. If you cannot come to us, call or WhatsApp your nearest store and we will deliver to your home, anywhere in Andhra Pradesh.
              </p>
            </div>

            {/* How we work towards it */}
            <div className="mt-6 border-t border-[#D4E8F2] pt-5">
              <h3 className="text-base font-bold text-[#15334A]">How we work towards it</h3>
              <div className="mt-3.5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {HOW_WE_WORK.map((step, idx) => (
                  <div
                    key={step}
                    className="flex items-start gap-3 rounded-xl border border-[#D4E8F2]/80 bg-[#EAF7FC]/25 p-3.5"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#078BC5] text-xs font-bold tabular-nums text-white">
                      {idx + 1}
                    </span>
                    <p className="text-[13px] font-medium leading-relaxed text-[#15334A]">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
