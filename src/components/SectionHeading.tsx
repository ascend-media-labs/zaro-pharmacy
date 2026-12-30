import { motion, useReducedMotion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  note?: string;
}

/**
 * Shared premium section header with a single-line side-heading pill,
 * crisp single-line title, and single-line subheading across desktop/tablet viewports.
 */
export function SectionHeading({ eyebrow, title, subtitle, note }: SectionHeadingProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: reduce ? 0 : 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col items-start"
    >
      <div className="inline-flex items-center gap-2 rounded-full border border-[#078BC5]/20 bg-gradient-to-r from-[#EAF7FC] via-white to-[#EAF7FC]/70 px-3.5 py-1 shadow-[0_2px_10px_rgba(7,139,197,0.08)] whitespace-nowrap">
        <span
          className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#078BC5] shadow-[0_0_8px_rgba(7,139,197,0.75)]"
          aria-hidden="true"
        />
        <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#078BC5] whitespace-nowrap">
          {eyebrow}
        </span>
      </div>

      <h2 className="mt-2.5 text-[clamp(1.2rem,2.3vw,2.15rem)] font-extrabold leading-tight tracking-[-0.02em] text-[#15334A] md:whitespace-nowrap">
        {title}
      </h2>

      <p className="mt-1.5 text-[clamp(0.8rem,1.05vw,0.95rem)] leading-relaxed text-[#466278] md:whitespace-nowrap">
        {subtitle}
      </p>

      {note && (
        <p className="mt-1 text-xs leading-relaxed text-[#466278]/85 md:whitespace-nowrap">
          {note}
        </p>
      )}
    </motion.div>
  );
}
