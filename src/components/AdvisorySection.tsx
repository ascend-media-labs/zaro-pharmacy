import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  BookOpen,
  ClipboardList,
  Headphones,
  HeartPulse,
  Info,
  Pill,
} from 'lucide-react';
import { ADVISORY_ITEMS, type AdvisoryItem } from '../data/pharmacyData';
import { SectionHeading } from './SectionHeading';

interface AdvisorySectionProps {
  onSelectAdvisory: (item: AdvisoryItem) => void;
}

const ICON_MAP: Record<AdvisoryItem['icon'], React.ComponentType<{ className?: string }>> = {
  pill: Pill,
  clipboard: ClipboardList,
  heart: HeartPulse,
  info: Info,
  book: BookOpen,
  headphones: Headphones,
};

export function AdvisorySection({ onSelectAdvisory }: AdvisorySectionProps) {
  const reduce = useReducedMotion();

  return (
    <section id="advisory" className="bg-[#EAF7FC] py-10 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Advisory"
          title="Pharmacy Guidance & Customer Assistance"
          subtitle="General educational categories supporting responsible product understanding and informed care."
          note="Informational resource only — does not replace personalized medical consultation or diagnosis."
        />

        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ADVISORY_ITEMS.map((item, idx) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: reduce ? 0 : 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.2), ease: [0.16, 1, 0.3, 1] }}
                className="group flex h-full flex-col justify-between rounded-xl bg-white p-5 shadow-[0_4px_18px_rgba(21,51,74,0.04)] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EAF7FC] text-[#078BC5] transition-colors group-hover:bg-[#078BC5] group-hover:text-white">
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-semibold tabular-nums text-[#466278]/75">
                      {item.number}.
                    </span>
                  </div>
                  <h3 className="mt-3.5 text-[17px] font-bold tracking-tight text-[#15334A] lg:whitespace-nowrap">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#466278]">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-4 border-t border-[#EAF7FC] pt-3">
                  <button
                    type="button"
                    onClick={() => onSelectAdvisory(item)}
                    className="inline-flex min-h-[34px] items-center gap-1.5 text-[13px] font-semibold text-[#078BC5] transition-colors hover:text-[#0674A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078BC5] rounded"
                  >
                    Learn More
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
