import { motion, useReducedMotion } from 'framer-motion';
import {
  Activity,
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Sun,
  Users,
} from 'lucide-react';
import { SPEAKING_IMAGE, SPEAKING_TOPICS, type SpeakingTopic } from '../data/pharmacyData';
import { SafeImage } from './SafeImage';
import { SectionHeading } from './SectionHeading';

interface SpeakingSectionProps {
  onSelectTopic: (topic: SpeakingTopic) => void;
}

const TOPIC_ICONS: Record<SpeakingTopic['icon'], React.ComponentType<{ className?: string }>> = {
  shield: ShieldCheck,
  check: CheckCircle2,
  alert: AlertCircle,
  sun: Sun,
  activity: Activity,
  users: Users,
};

export function SpeakingSection({ onSelectTopic }: SpeakingSectionProps) {
  const reduce = useReducedMotion();

  const scrollToTopics = () => {
    const el = document.getElementById('awareness-topics');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="speaking" className="bg-white py-10 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Speaking"
          title="Healthcare Awareness & Education"
          subtitle="Plain-language health awareness themes for everyday wellness and safe medicine habits."
        />

        {/* Editorial Feature Split */}
        <div className="mt-6 grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <p className="max-w-[58ch] text-sm leading-relaxed text-[#466278] sm:text-[15px]">
              Sharing clear health education helps households navigate everyday wellness routines, read medication labels carefully, and know when to consult qualified medical professionals.
            </p>
            <p className="mt-2.5 max-w-[58ch] text-[13px] leading-relaxed text-[#466278]">
              Topics below present general educational focus areas curated for community health awareness rather than scheduled events or speaker listings.
            </p>

            <div className="mt-5">
              <button
                type="button"
                onClick={scrollToTopics}
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#078BC5] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#0674A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078BC5] focus-visible:ring-offset-2"
              >
                Explore Health Awareness
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative h-full min-h-[200px] max-h-[250px] overflow-hidden rounded-2xl bg-[#EAF7FC]">
              <SafeImage
                src={SPEAKING_IMAGE.src}
                alt={SPEAKING_IMAGE.alt}
                fallbackLabel="Health Awareness Education"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </motion.div>
        </div>

        {/* Educational Topic Cards */}
        <div
          id="awareness-topics"
          className="mt-7 grid grid-cols-1 gap-4 border-t border-[#D4E8F2] pt-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SPEAKING_TOPICS.map((topic, idx) => {
            const Icon = TOPIC_ICONS[topic.icon];
            return (
              <motion.article
                key={topic.id}
                initial={{ opacity: 0, y: reduce ? 0 : 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.38, delay: Math.min(idx * 0.04, 0.2), ease: [0.16, 1, 0.3, 1] }}
                className="flex h-full flex-col justify-between rounded-xl border border-[#D4E8F2] bg-white p-4 transition-colors hover:border-[#078BC5]/55 hover:bg-[#EAF7FC]/35"
              >
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EAF7FC] text-[#078BC5]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-semibold tabular-nums text-[#078BC5]">
                      Topic {topic.number}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-base font-bold text-[#15334A] lg:whitespace-nowrap">{topic.title}</h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-[#466278]">
                    {topic.summary}
                  </p>
                </div>

                <div className="mt-3">
                  <button
                    type="button"
                    onClick={() => onSelectTopic(topic)}
                    className="inline-flex min-h-[32px] items-center gap-1.5 text-[13px] font-semibold text-[#078BC5] transition-colors hover:text-[#0674A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078BC5] rounded"
                  >
                    Read Overview
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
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
