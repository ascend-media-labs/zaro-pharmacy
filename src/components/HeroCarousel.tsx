import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  ShieldCheck,
  Tag,
  Truck,
} from 'lucide-react';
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
      aria-label="Zaro Pharmcy featured showcase"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="relative w-full overflow-hidden bg-[#15334A]"
    >
      <div className="relative flex h-[calc(100svh-72px)] min-h-[360px] max-h-[480px] w-full flex-col justify-center overflow-hidden lg:h-[calc(100svh-80px)] lg:min-h-[400px] lg:max-h-[520px]">
        {/* Background photography with smooth circular mask reveal transition */}
        <AnimatePresence initial={false} mode="sync">
          <motion.div
            key={current.id}
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { clipPath: 'circle(0% at 82% 50%)', scale: 1.07, opacity: 0.85, zIndex: 2 }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { clipPath: 'circle(150% at 82% 50%)', scale: 1, opacity: 1, zIndex: 2 }
            }
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, zIndex: 1, transition: { duration: 0.5, delay: 0.55 } }
            }
            transition={{
              duration: shouldReduceMotion ? 0.15 : 1.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute inset-0 will-change-[clip-path,transform]"
          >
            <SafeImage
              src={current.image}
              alt={current.alt}
              loading="eager"
              fallbackLabel="Zaro Pharmcy Healthcare Showcase"
              className="h-full w-full object-cover"
              style={{ objectPosition: current.imagePosition ?? 'center center' }}
            />
          </motion.div>
        </AnimatePresence>

        {/* Measured Navy / Zaro scrim for WCAG AA text legibility (stronger on mobile for plain readability) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 bg-[#0F293D]/80 sm:bg-transparent sm:bg-gradient-to-r sm:from-[#0F293D]/80 sm:via-[#15334A]/54 sm:via-[42%] sm:to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 bg-gradient-to-t from-[#0F293D]/50 via-transparent to-transparent"
        />

        {/* Bottom-Left Subtle Curved Teal Accent */}
        <svg
          aria-hidden="true"
          viewBox="0 0 220 90"
          className="pointer-events-none absolute bottom-0 left-0 z-10 h-14 w-36 sm:h-16 sm:w-44"
        >
          <path d="M0 30 Q75 55 150 90 L0 90 Z" fill="#078BC5" fillOpacity="0.45" />
          <path d="M0 52 Q60 68 115 90 L0 90 Z" fill="#2DD4BF" fillOpacity="0.35" />
        </svg>

        {/* Bottom-Right Curved Teal & White Wave + Hollow Plus + Realistic Animated Leaves */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 z-10 hidden overflow-hidden lg:block"
        >
          <svg viewBox="0 0 420 150" className="h-28 w-[320px] xl:h-32 xl:w-[360px]">
            <defs>
              <linearGradient id="hero-wave-teal" x1="20" y1="150" x2="420" y2="25" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#078BC5" />
                <stop offset="55%" stopColor="#0D9488" />
                <stop offset="100%" stopColor="#2DD4BF" />
              </linearGradient>
            </defs>
            {/* Outer sweeping teal curve */}
            <path d="M10 150 C145 138 270 85 420 28 L420 150 Z" fill="url(#hero-wave-teal)" />
            {/* Inner crisp white curve */}
            <path d="M55 150 C180 140 290 96 420 48 L420 150 Z" fill="#FFFFFF" />
            {/* Hollow medical plus outline — positioned cleanly clear of the leaves */}
            <path
              d="M276 106 H288 V94 H298 V106 H310 V116 H298 V128 H288 V116 H276 Z"
              fill="#F0F9FF"
              stroke="#BAE6FD"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          </svg>

          {/* Realistic Transparent PNG Botanical Leaves with gentle breeze sway */}
          <motion.img
            src="/src/assets/images/hero_leaves.webp"
            alt=""
            animate={
              shouldReduceMotion
                ? undefined
                : { rotate: [0, 2.5, -1.5, 0], y: [0, -2, 1, 0] }
            }
            transition={{
              duration: 5.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{ transformOrigin: 'bottom right' }}
            className="pointer-events-none absolute -bottom-1 right-1 h-18 w-18 object-contain opacity-90 blur-[1.2px] drop-shadow-[0_6px_14px_rgba(21,51,74,0.14)] xl:h-20 xl:w-20"
          />
        </div>

        {/* Foreground Content */}
        <div className="relative z-20 flex w-full flex-col justify-center px-5 pb-12 pt-4 sm:px-14 sm:pb-12 sm:pt-6 lg:px-16 xl:px-20">
          <div className="max-w-3xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -8 }}
                transition={{ duration: shouldReduceMotion ? 0.15 : 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-[#EAF7FC] backdrop-blur-md">
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8] shadow-[0_0_8px_rgba(56,189,248,0.85)]"
                    aria-hidden="true"
                  />
                  <span>{current.kicker}</span>
                  <span className="text-[#EAF7FC]/60" aria-hidden="true">·</span>
                  <span>Your Health Partner</span>
                </div>

                <h1 className="text-[clamp(1.85rem,3.6vw,3.35rem)] font-extrabold leading-[1.08] tracking-[-0.02em] text-white drop-shadow-[0_3px_12px_rgba(7,22,36,0.92)]">
                  {current.headline.includes('Close to home.') ? (
                    <>
                      <span className="block">
                        {current.headline.replace(' Close to home.', '')}
                      </span>
                      <span className="mt-1 block text-[#7DD3FC] drop-shadow-[0_3px_12px_rgba(7,22,36,0.95)]">
                        Close to home.
                      </span>
                    </>
                  ) : (
                    current.headline
                  )}
                </h1>

                <p className="mt-3 max-w-xl text-sm font-semibold leading-relaxed text-white drop-shadow-[0_2px_8px_rgba(7,22,36,0.95)] sm:mt-4 sm:text-base lg:text-[17px]">
                  {current.description}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-6 sm:gap-4">
              <button
                type="button"
                onClick={() => scrollTo('stores')}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0A98D6] to-[#078BC5] px-6 py-2.5 text-sm font-bold text-white whitespace-nowrap shadow-[0_8px_24px_rgba(7,139,197,0.45)] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(7,139,197,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:py-3 sm:text-[15px]"
              >
                Call or WhatsApp your nearest store
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollTo('stores')}
                className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-white/40 bg-white/12 px-6 py-2.5 text-sm font-bold text-white whitespace-nowrap backdrop-blur-md transition-all hover:-translate-y-0.5 hover:bg-white hover:text-[#15334A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:py-3 sm:text-[15px]"
              >
                Find your nearest store
              </button>
            </div>

            {/* Glassmorphic 4-Feature Trust Bar */}
            <div className="mt-5 hidden w-fit items-center divide-x divide-white/20 rounded-full border border-white/25 bg-[#15334A]/55 px-4 py-2.5 shadow-[0_10px_28px_rgba(15,41,61,0.28)] backdrop-blur-md sm:inline-flex">
              <div className="flex items-center gap-2.5 pr-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 text-[#7DD3FC]">
                  <ShieldCheck className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div className="leading-tight">
                  <p className="text-xs font-bold text-white">Trusted Care</p>
                  <p className="text-[11px] text-[#EAF7FC]/85">for Your Family</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 px-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 text-[#7DD3FC]">
                  <Tag className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="leading-tight">
                  <p className="text-xs font-bold text-white">Affordable</p>
                  <p className="text-[11px] text-[#EAF7FC]/85">Prices</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 px-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 text-[#7DD3FC]">
                  <Truck className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div className="leading-tight">
                  <p className="text-xs font-bold text-white">Fast Home</p>
                  <p className="text-[11px] text-[#EAF7FC]/85">Delivery</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 pl-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 text-[#7DD3FC]">
                  <MapPin className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div className="leading-tight">
                  <p className="text-xs font-bold text-white">Across Andhra</p>
                  <p className="text-[11px] text-[#EAF7FC]/85">Pradesh</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel Navigation Arrows */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous slide"
          className="absolute left-3 top-1/2 z-30 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/35 bg-[#15334A]/45 text-white backdrop-blur-sm transition-colors hover:bg-[#078BC5] hover:border-[#078BC5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:flex lg:left-5 lg:h-11 lg:w-11"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Next slide"
          className="absolute right-3 top-1/2 z-30 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/35 bg-[#15334A]/45 text-white backdrop-blur-sm transition-colors hover:bg-[#078BC5] hover:border-[#078BC5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:flex lg:right-5 lg:h-11 lg:w-11"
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
