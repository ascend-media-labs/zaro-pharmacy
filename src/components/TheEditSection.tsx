import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, BookOpen } from 'lucide-react';
import {
  ARTICLE_CATEGORIES,
  EDITORIAL_ARTICLES,
  type ArticleCategory,
  type ArticleItem,
} from '../data/pharmacyData';
import { SafeImage } from './SafeImage';
import { SectionHeading } from './SectionHeading';

interface TheEditSectionProps {
  onSelectArticle: (article: ArticleItem) => void;
}

export function TheEditSection({ onSelectArticle }: TheEditSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ArticleCategory>('All');
  const reduce = useReducedMotion();

  const filtered =
    selectedCategory === 'All'
      ? EDITORIAL_ARTICLES
      : EDITORIAL_ARTICLES.filter((a) => a.category === selectedCategory);

  const featured = filtered.find((a) => a.featured) ?? filtered[0];
  const rest = filtered.filter((a) => a.id !== featured?.id);

  return (
    <section id="the-edit" className="bg-[#EAF7FC]/65 py-10 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="The Edit"
          title="Health & Wellness Knowledge Hub"
          subtitle="Educational notes on everyday wellbeing, seasonal care, and safe medicine habits."
          note="General educational articles only — no unverified statistics or personal treatment advice."
        />

        {/* Interactive Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter articles by category"
          className="mt-5 flex flex-wrap items-center gap-1.5"
        >
          {ARTICLE_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[34px] rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078BC5] ${
                  active
                    ? 'bg-[#078BC5] text-white'
                    : 'bg-white text-[#15334A] hover:bg-[#EAF7FC] hover:text-[#078BC5]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Featured Editorial Story */}
        {featured && (
          <motion.article
            key={featured.id}
            initial={{ opacity: 0, y: reduce ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 grid grid-cols-1 items-stretch overflow-hidden rounded-2xl bg-white shadow-[0_6px_24px_rgba(21,51,74,0.05)] lg:grid-cols-12"
          >
            {featured.image ? (
              <div className="relative min-h-[200px] max-h-[260px] overflow-hidden bg-[#EAF7FC] lg:col-span-5 lg:max-h-[270px]">
                <SafeImage
                  src={featured.image}
                  alt={featured.imageAlt ?? featured.title}
                  fallbackLabel={featured.category}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
            ) : (
              <div className="flex min-h-[180px] flex-col justify-between bg-[#078BC5] p-6 text-white lg:col-span-4">
                <BookOpen className="h-7 w-7 text-[#EAF7FC]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-[#EAF7FC]">Featured Article</p>
                  <p className="mt-0.5 text-base font-bold">{featured.category}</p>
                </div>
              </div>
            )}

            <div
              className={`flex flex-col justify-center p-5 sm:p-7 ${
                featured.image ? 'lg:col-span-7' : 'lg:col-span-8'
              }`}
            >
              <p className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#078BC5]">
                <span>{featured.category}</span>
                <span aria-hidden="true" className="text-[#466278]/50">·</span>
                <span className="font-medium text-[#466278]">{featured.readTime}</span>
              </p>
              <h3 className="mt-2 text-lg font-bold leading-snug tracking-tight text-[#15334A] sm:text-xl lg:whitespace-nowrap">
                {featured.title}
              </h3>
              <p className="mt-2 max-w-[58ch] text-sm leading-relaxed text-[#466278]">
                {featured.excerpt}
              </p>
              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => onSelectArticle(featured)}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#078BC5] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0674A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078BC5] focus-visible:ring-offset-2"
                >
                  Read More
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.article>
        )}

        {/* Secondary Editorial Cards Grid */}
        {rest.length > 0 && (
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((article, idx) => (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, y: reduce ? 0 : 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.34, delay: Math.min(idx * 0.04, 0.16), ease: [0.16, 1, 0.3, 1] }}
                className="group flex h-full flex-col justify-between rounded-xl bg-white p-5 shadow-[0_4px_16px_rgba(21,51,74,0.04)] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <p className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#078BC5]">
                    <span>{article.category}</span>
                    <span aria-hidden="true" className="text-[#466278]/50">·</span>
                    <span className="font-medium text-[#466278]">{article.readTime}</span>
                  </p>
                  <h3 className="mt-2 text-base font-bold leading-snug text-[#15334A] transition-colors group-hover:text-[#078BC5]">
                    {article.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#466278]">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-4 border-t border-[#EAF7FC] pt-3">
                  <button
                    type="button"
                    onClick={() => onSelectArticle(article)}
                    className="inline-flex min-h-[32px] items-center gap-1.5 text-[13px] font-semibold text-[#078BC5] transition-colors hover:text-[#0674A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078BC5] rounded"
                  >
                    Read More
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
