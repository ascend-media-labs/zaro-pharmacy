import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/pharmacyData';
import { SafeImage } from './SafeImage';

interface HeroCarouselProps {
  onNavigate: (sectionId: string) => void;
}

export function HeroCarousel({ onNavigate }: HeroCarouselProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const slideCount = HERO_SLIDES.length;

  useEffect(() => {
    if (paused || shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % slideCount);
    }, 6200);
    return () => window.clearInterval(timer);
  }, [paused, shouldReduceMotion, slideCount]);

  const current = HERO_SLIDES[index];

  const goPrev = () => setIndex((prev) => (prev - 1 + slideCount) % slideCount);
  const goNext = () => setIndex((prev) => (prev + 1) % slideCount);

  const scrollTo = (id: string) => {
    onNavigate(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      aria-label="Zaro Pharmacy featured showcase"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="relative w-full overflow-hidden bg-[#15334A]"
    >
      <div className="relative flex h-[calc(100svh-72px)] min-h-[360px] max-h-[640px] w-full flex-col justify-center overflow-hidden lg:h-[calc(100svh-80px)] lg:min-h-[440px] lg:max-h-[680px]">
        {/* Background photography crossfade */}
        <AnimatePresence initial={false} mode="sync">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.15 : 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <SafeImage
              src={current.image}
              alt={current.alt}
              loading="eager"
              fallbackLabel="Zaro Pharmacy Healthcare Showcase"
              className="h-full w-full object-cover"
              style={{ objectPosition: current.imagePosition ?? 'center center' }}
            />
          </motion.div>
        </AnimatePresence>

        {/* Measured Navy / Zaro scrim for WCAG AA text legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#15334A]/85 via-[#15334A]/58 to-[#15334A]/18"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#15334A]/55 via-transparent to-transparent"
        />

        {/* Foreground Content */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-col justify-center px-5 pb-12 pt-4 sm:px-16 sm:pb-14 sm:pt-6 lg:px-20">
          <div className="max-w-4xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -8 }}
                transition={{ duration: shouldReduceMotion ? 0.15 : 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="mb-2 text-xs font-semibold tracking-wide text-[#EAF7FC] sm:text-sm sm:whitespace-nowrap">
                  {current.kicker}
                  <span className="mx-2 text-[#EAF7FC]/60" aria-hidden="true">·</span>
                  <span>Your Health Partner</span>
                </p>
                <h1 className="text-[clamp(1.65rem,3.4vw,3.1rem)] font-extrabold leading-[1.1] tracking-tight text-white md:whitespace-nowrap">
                  {current.headline}
                </h1>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#EAF7FC]/95 sm:mt-4 sm:text-base lg:text-[17px]">
                  {current.description}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-7 sm:gap-4">
              <button
                type="button"
                onClick={() => scrollTo('stores')}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#078BC5] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#0674A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:px-6 sm:py-3 sm:text-[15px]"
              >
                Call or WhatsApp your nearest store
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollTo('stores')}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-white/75 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap backdrop-blur-sm transition-colors hover:bg-white hover:text-[#15334A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:px-6 sm:py-3 sm:text-[15px]"
              >
                Find your nearest store
              </button>
            </div>
          </div>

          {/* Exact original logo emblem plate on larger screens */}
          <div className="pointer-events-none hidden lg:absolute lg:bottom-4 lg:right-20 lg:block">
            <div className="rounded-xl bg-white/95 px-5 py-2.5 shadow-lg backdrop-blur-sm">
              <img
                src="/assets/zaro-logo.png"
                alt="Zaro Pharmacy original logo"
                className="h-8 w-auto object-contain xl:h-9"
              />
            </div>
          </div>
        </div>

        {/* Carousel Navigation Arrows */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous slide"
          className="absolute left-3 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/35 bg-[#15334A]/45 text-white backdrop-blur-sm transition-colors hover:bg-[#078BC5] hover:border-[#078BC5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:flex lg:left-5 lg:h-11 lg:w-11"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Next slide"
          className="absolute right-3 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/35 bg-[#15334A]/45 text-white backdrop-blur-sm transition-colors hover:bg-[#078BC5] hover:border-[#078BC5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:flex lg:right-5 lg:h-11 lg:w-11"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Pagination Dots + Mobile Prev/Next */}
        <div className="absolute bottom-4 left-0 right-0 z-20 mx-auto flex max-w-[1360px] items-center justify-between px-5 sm:bottom-5 sm:px-16 lg:px-20">
          <div className="flex items-center gap-2.5" role="tablist" aria-label="Slide selector">
            {HERO_SLIDES.map((slide, idx) => {
              const active = idx === index;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Show slide ${idx + 1}: ${slide.kicker}`}
                  onClick={() => setIndex(idx)}
                  className={`h-2.5 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    active ? 'w-9 bg-white' : 'w-2.5 bg-white/45 hover:bg-white/75'
                  }`}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-2 sm:hidden">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-[#15334A]/50 text-white backdrop-blur-sm"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next slide"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-[#15334A]/50 text-white backdrop-blur-sm"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
