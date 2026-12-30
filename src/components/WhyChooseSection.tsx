import { motion, useReducedMotion } from 'framer-motion';
import {
  BookOpen,
  Handshake,
  MapPin,
  Phone,
  ShieldCheck,
  Tag,
  Truck,
} from 'lucide-react';
import { WHY_CHOOSE_ITEMS, type WhyChooseItem } from '../data/pharmacyData';
import { SectionHeading } from './SectionHeading';

const ICONS: Record<WhyChooseItem['icon'], React.ComponentType<{ className?: string }>> = {
  tag: Tag,
  shieldCheck: ShieldCheck,
  bookOpen: BookOpen,
  handshake: Handshake,
  mapPin: MapPin,
  phone: Phone,
  truck: Truck,
};

export function WhyChooseSection() {
  const reduce = useReducedMotion();

  return (
    <section className="border-y border-[#D4E8F2] bg-[#EAF7FC]/45 py-10 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Why families choose Zaro"
          subtitle="Quality generic medicines, clear guidance, and neighbourhood care across Andhra Pradesh."
        />

        <div className="mt-7 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = ICONS[item.icon];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: reduce ? 0 : 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.36,
                  delay: Math.min(idx * 0.03, 0.16),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col border-t border-[#D4E8F2] pt-4"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-[#078BC5] shadow-sm">
                  <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                </div>
                <h3 className="mt-3 text-base font-bold text-[#15334A] lg:whitespace-nowrap">
                  {item.title}
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-[#466278]">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <p className="mt-6 text-xs text-[#466278]">
          *Minimum order value applies. Terms and conditions apply.
        </p>
      </div>
    </section>
  );
}
