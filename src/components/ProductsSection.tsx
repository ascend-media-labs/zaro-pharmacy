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

const FILTERS: ProductFilter[] = ['All', 'Prescription-Only', 'OTC & Wellness'];

export function ProductsSection({ onSelectProduct }: ProductsSectionProps) {
  const [filter, setFilter] = useState<ProductFilter>('All');
  const reduce = useReducedMotion();

  const items =
    filter === 'All'
      ? PRODUCT_CATEGORIES
      : PRODUCT_CATEGORIES.filter((item) => item.classification === filter);

  return (
    <section id="products" className="bg-white py-10 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Products"
          title="Everything your family needs, under one roof"
          subtitle="Along with quality generic medicines, our stores stock surgical items, vaccines, healthy food and Ayurvedic products."
        />

          <div
            role="tablist"
            aria-label="Filter product categories"
            className="mt-4 inline-flex w-fit flex-wrap items-center gap-1 rounded-xl bg-[#EAF7FC] p-1"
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
                  className={`min-h-[34px] rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078BC5] ${
                    active
                      ? 'bg-white text-[#078BC5] shadow-sm'
                      : 'text-[#15334A] hover:text-[#078BC5]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>

        {/* Clear regulatory transparency banner */}
        <div className="mt-5 rounded-xl border border-[#D4E8F2] bg-[#EAF7FC]/55 px-4 py-3 text-[13px] leading-relaxed text-[#15334A]">
          <span className="font-semibold">Availability Notice:</span> Availability may vary by store. Please call your nearest store to check. Prescription medicines and vaccines are supplied only against a valid prescription.
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((product, idx) => {
            const Icon = PRODUCT_ICONS[product.icon];
            const isRx = product.classification === 'Prescription-Only';
            return (
              <motion.article
                key={product.id}
                layout
                initial={{ opacity: 0, y: reduce ? 0 : 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.32, delay: Math.min(idx * 0.03, 0.16), ease: [0.16, 1, 0.3, 1] }}
                className="group flex h-full flex-col justify-between rounded-xl border border-[#D4E8F2] bg-white p-4 sm:p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#078BC5]/55 hover:shadow-[0_8px_22px_rgba(21,51,74,0.06)]"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EAF7FC] text-[#078BC5] transition-colors group-hover:bg-[#078BC5] group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>

                  {/* Quiet unboxed classification text (Zero-Pill discipline) */}
                  <p
                    className={`mt-3 text-[11px] font-semibold ${
                      isRx ? 'text-[#15334A]' : 'text-[#078BC5]'
                    }`}
                  >
                    {isRx ? 'Prescription Required' : 'OTC & Wellness'}
                  </p>

                  <h3 className="mt-1 text-[15px] font-bold leading-snug text-[#15334A] lg:whitespace-nowrap">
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
                    className="inline-flex min-h-[32px] items-center gap-1.5 text-[13px] font-semibold text-[#078BC5] transition-colors hover:text-[#0674A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078BC5] rounded"
                  >
                    View Details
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
