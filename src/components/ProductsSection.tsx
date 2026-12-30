import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Baby,
  Cross,
  Droplets,
  FileText,
  HeartHandshake,
  Leaf,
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
    src: '/src/assets/images/hero_pharmacist_consultation_1798605637661.jpg',
    pos: 'center 25%',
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
    <section id="products" className="bg-white py-4 sm:py-5 lg:py-6">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Our Products"
            title="Everything your family needs, under one roof"
            subtitle="Along with quality generic medicines, our stores stock surgical items, vaccines, healthy food and Ayurvedic products."
          />

          <div
            role="tablist"
            aria-label="Filter product categories"
            className="inline-flex w-fit shrink-0 flex-wrap items-center gap-1 rounded-xl border border-[#D4E8F2] bg-[#EAF7FC]/75 p-1"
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
                  className={`min-h-[34px] rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078BC5] ${
                    active
                      ? 'bg-[#078BC5] text-white shadow-sm'
                      : 'text-[#15334A] hover:bg-white/70 hover:text-[#078BC5]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clear regulatory transparency banner */}
        <div className="mt-4 rounded-xl border border-[#D4E8F2] bg-[#EAF7FC]/55 px-4 py-2.5 text-[12.5px] leading-relaxed text-[#15334A]">
          <span className="font-bold text-[#078BC5]">Availability Notice:</span> Availability may vary by store. Please call your nearest store to check. Prescription medicines and vaccines are supplied only against a valid prescription.
        </div>

        {/* Balanced 3-column Premium Photo Cards Grid */}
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
                  duration: 0.32,
                  delay: Math.min(idx * 0.03, 0.16),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#D4E8F2] bg-white shadow-[0_4px_18px_rgba(21,51,74,0.04)] transition-all duration-200 hover:-translate-y-1 hover:border-[#078BC5]/50 hover:shadow-[0_14px_32px_rgba(7,139,197,0.12)]"
              >
                {/* Card Photography Header */}
                <div className="relative h-36 w-full overflow-hidden bg-[#EAF7FC]">
                  <SafeImage
                    src={img.src}
                    alt={product.title}
                    fallbackLabel={product.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    style={{ objectPosition: img.pos ?? 'center center' }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#15334A]/65 via-[#15334A]/15 to-transparent"
                  />

                  {/* Top-left Classification Pill */}
                  <span
                    className={`absolute left-3 top-3 rounded-full px-2.5 py-0.5 text-[10.5px] font-bold tracking-wide backdrop-blur-md shadow-sm ${
                      isRx
                        ? 'bg-[#15334A]/90 text-white'
                        : 'bg-white/95 text-[#078BC5]'
                    }`}
                  >
                    {isRx ? 'Prescription Required' : 'OTC & Wellness'}
                  </span>

                  {/* Bottom-left Floating Icon Badge */}
                  <div className="absolute bottom-3 left-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white/95 text-[#078BC5] shadow-md backdrop-blur-md transition-colors group-hover:bg-[#078BC5] group-hover:text-white">
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </div>
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                  <div>
                    <h3 className="text-base font-bold leading-snug text-[#15334A] transition-colors group-hover:text-[#078BC5]">
                      {product.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-[#466278]">
                      {product.summary}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-[#EAF7FC] pt-3">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="inline-flex min-h-[30px] items-center gap-1.5 text-[13px] font-bold text-[#078BC5] transition-colors hover:text-[#0674A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078BC5] rounded"
                    >
                      View Details
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
