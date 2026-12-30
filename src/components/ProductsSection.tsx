import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Baby,
  Cross,
  Droplets,
  FileText,
  HeartHandshake,
  Leaf,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Syringe,
  Tablets,
} from 'lucide-react';
import {
  PRODUCT_CATEGORIES,
  type ProductCategoryItem,
  type ProductFilter,
} from '../data/pharmacyData';
import { SafeImage } from './SafeImage';
import { SectionHeading } from './SectionHeading';

interface ProductsSectionProps {
  onSelectProduct: (product: ProductCategoryItem) => void;
}

const PRODUCT_ICONS: Record<
  ProductCategoryItem['icon'],
  React.ComponentType<{ className?: string }>
> = {
  fileMedical: FileText,
  tablets: Tablets,
  sparkles: Sparkles,
  droplet: Droplets,
  baby: Baby,
  firstAid: Cross,
  stethoscope: Stethoscope,
  leaf: Leaf,
  syringe: Syringe,
  heartHand: HeartHandshake,
};

const PRODUCT_IMAGES: Record<string, { src: string; pos?: string }> = {
  medicines: {
    src: '/src/assets/images/navbar_capsules_bg_1798606665642.jpg',
    pos: 'center center',
  },
  vaccines: {
    src: '/src/assets/images/prod_vaccines.jpg',
    pos: 'center center',
  },
  'surgical-and-first-aid': {
    src: '/src/assets/images/prod_surgical.jpg',
    pos: 'center center',
  },
  'health-devices': {
    src: '/src/assets/images/speaking_health_awareness_1798605637580.jpg',
    pos: 'center 30%',
  },
  'supports-and-home-care': {
    src: '/src/assets/images/prod_supports.jpg',
    pos: 'center center',
  },
  'healthy-food-and-nutrition': {
    src: '/src/assets/images/editorial_preventive_care_1798605636594.jpg',
    pos: 'center center',
  },
  'ayurvedic-products': {
    src: '/src/assets/images/prod_ayurvedic.jpg',
    pos: 'center center',
  },
  'mother-and-baby-care': {
    src: '/src/assets/images/prod_baby_care.jpg',
    pos: 'center center',
  },
  'personal-care-and-hygiene': {
    src: '/src/assets/images/hero_wellness_essentials_1798605637187.jpg',
    pos: 'center center',
  },
};

const FILTERS: ProductFilter[] = ['All', 'Prescription-Only', 'OTC & Wellness'];

export function ProductsSection({ onSelectProduct }: ProductsSectionProps) {
  const [filter, setFilter] = useState<ProductFilter>('All');
  const reduce = useReducedMotion();

  const items =
    filter === 'All'
      ? PRODUCT_CATEGORIES
      : PRODUCT_CATEGORIES.filter((item) => item.classification === filter);

  return (
    <section
      id="products"
      className="relative overflow-hidden bg-gradient-to-b from-[#EAF7FC]/75 via-[#F4FAFD] to-[#EAF7FC]/55 py-5 sm:py-6 lg:py-7"
    >
      {/* Subtle decorative medical '+' watermarks in section background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-6 top-8 text-5xl font-black text-[#078BC5]/10 select-none"
      >
        +
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-10 top-10 text-6xl font-black text-[#078BC5]/10 select-none"
      >
        +
      </div>

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Our Products"
            title="Everything your family needs, under one roof"
            subtitle="Along with quality generic medicines, our stores stock surgical items, vaccines, healthy food and Ayurvedic products."
          />

          <div
            role="tablist"
            aria-label="Filter product categories"
            className="inline-flex w-fit shrink-0 flex-wrap items-center gap-1 rounded-full border border-[#D4E8F2] bg-white/90 p-1 shadow-sm backdrop-blur-sm"
          >
            {FILTERS.map((option) => {
              const active = filter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(option)}
                  className={`min-h-[34px] rounded-full px-4 py-1.5 text-xs font-bold whitespace-nowrap transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078BC5] ${
                    active
                      ? 'bg-gradient-to-r from-[#0A98D6] to-[#078BC5] text-white shadow-sm'
                      : 'text-[#15334A] hover:bg-[#EAF7FC] hover:text-[#078BC5]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clear regulatory transparency banner */}
        <div className="mt-4 rounded-xl border border-[#D4E8F2] bg-white/85 px-4 py-2.5 text-[12.5px] leading-relaxed text-[#15334A] shadow-sm backdrop-blur-sm">
          <span className="font-bold text-[#078BC5]">Availability Notice:</span> Availability may vary by store. Please call your nearest store to check. Prescription medicines and vaccines are supplied only against a valid prescription.
        </div>

        {/* Reference-Matched Curved-Wave Product Cards (3-column balanced grid) */}
        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((product, idx) => {
            const Icon = PRODUCT_ICONS[product.icon];
            const isRx = product.classification === 'Prescription-Only';
            const img = PRODUCT_IMAGES[product.id] ?? {
              src: '/src/assets/images/hero_wellness_essentials_1798605637187.jpg',
              pos: 'center center',
            };

            return (
              <motion.article
                key={product.id}
                layout
                initial={{ opacity: 0, y: reduce ? 0 : 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.34,
                  delay: Math.min(idx * 0.03, 0.16),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-[#D4E8F2] bg-gradient-to-b from-[#F4FAFD] via-[#EAF7FC]/75 to-[#E2F3FB] shadow-[0_10px_28px_rgba(21,51,74,0.06)] transition-all duration-200 hover:-translate-y-1.5 hover:border-[#078BC5]/60 hover:shadow-[0_0_30px_rgba(7,139,197,0.32)]"
              >
                {/* Top Photo with Sweeping Curved Wave Cutout (taller for clear visibility) */}
                <div className="relative h-56 w-full overflow-hidden bg-[#EAF7FC] sm:h-60">
                  <SafeImage
                    src={img.src}
                    alt={product.title}
                    fallbackLabel={product.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    style={{ objectPosition: img.pos ?? 'center center' }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#15334A]/35 via-transparent to-[#15334A]/20"
                  />

                  {/* Top Pill Badge */}
                  <span
                    className={`absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold tracking-wide shadow-md backdrop-blur-md ${
                      isRx
                        ? 'bg-[#0F3B4C]/92 text-white'
                        : 'bg-white/95 text-[#0D9488]'
                    }`}
                  >
                    {isRx ? (
                      <ShieldCheck className="h-3.5 w-3.5 text-[#5EEAD4]" aria-hidden="true" />
                    ) : (
                      <Leaf className="h-3.5 w-3.5 text-[#0D9488]" aria-hidden="true" />
                    )}
                    {isRx ? 'Prescription Required' : 'OTC & Wellness'}
                  </span>

                  {/* Sweeping Curved Wave Seam into White Card Body */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 400 54"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute -bottom-px left-0 h-11 w-full"
                  >
                    <path
                      d="M0 18 Q130 52 400 8 L400 54 L0 54 Z"
                      fill="#0D9488"
                      fillOpacity="0.9"
                    />
                    <path
                      d="M0 24 Q140 54 400 18 L400 54 L0 54 Z"
                      fill="#F4FAFD"
                    />
                  </svg>
                </div>

                {/* Floating Circular Gradient Icon Badge overlapping the wave */}
                <div className="relative z-10 -mt-9 ml-5 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#2DD4BF] via-[#0D9488] to-[#078BC5] text-white shadow-[0_8px_20px_rgba(7,139,197,0.36)] ring-4 ring-white transition-transform duration-200 group-hover:scale-105">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>

                {/* Card Body */}
                <div className="relative z-10 flex flex-1 flex-col justify-between px-5 pb-5 pt-3">
                  <div>
                    <h3 className="text-lg font-extrabold tracking-tight text-[#15334A] transition-colors group-hover:text-[#078BC5]">
                      {product.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-[#466278]">
                      {product.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="inline-flex min-h-[36px] items-center gap-2 rounded-full bg-gradient-to-r from-[#0F3B4C] to-[#078BC5] px-4 py-1.5 text-xs font-bold text-white shadow-[0_4px_14px_rgba(7,139,197,0.28)] transition-all hover:shadow-[0_6px_20px_rgba(7,139,197,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078BC5]"
                    >
                      View Details
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>

                {/* Bottom-Right Subtle Teal Curve Accent inside card */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 120 70"
                  className="pointer-events-none absolute bottom-0 right-0 h-14 w-24 opacity-85"
                >
                  <path
                    d="M35 70 Q80 55 120 10 L120 70 Z"
                    fill="#0D9488"
                    fillOpacity="0.14"
                  />
                  <path
                    d="M65 70 Q95 55 120 26 L120 70 Z"
                    fill="#078BC5"
                    fillOpacity="0.22"
                  />
                </svg>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
