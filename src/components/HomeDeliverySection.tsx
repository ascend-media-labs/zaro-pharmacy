import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { HOME_DELIVERY_STEPS } from '../data/pharmacyData';

const DELIVERY_RIDER_BG = '/src/assets/images/home_delivery_rider.webp';

interface HomeDeliverySectionProps {
  onNavigate?: (id: string) => void;
}

const STEP_META = [
  { label: 'Place Your Order', icon: 'map' as const },
  { label: 'We Confirm', icon: 'shield' as const },
  { label: 'Get It Delivered', icon: 'home' as const },
];

function Delivery3DIcon({ type }: { type: 'map' | 'shield' | 'home' }) {
  if (type === 'map') {
    return (
      <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-b from-[#EAF7FC] to-[#D4EEFA] shadow-[inset_0_2px_6px_rgba(7,139,197,0.12)]">
        <svg viewBox="0 0 88 80" className="h-14 w-14" aria-hidden="true">
          <defs>
            <linearGradient id="hd-map-a" x1="12" y1="36" x2="36" y2="66" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#BAE6FD" />
            </linearGradient>
            <linearGradient id="hd-map-b" x1="36" y1="36" x2="54" y2="66" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#BAE6FD" />
              <stop offset="100%" stopColor="#7DD3FC" />
            </linearGradient>
            <radialGradient id="hd-pin" cx="38%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#5EEAD4" />
              <stop offset="45%" stopColor="#0D9488" />
              <stop offset="100%" stopColor="#115E59" />
            </radialGradient>
            <filter id="hd-shadow-1" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#15334A" floodOpacity="0.2" />
            </filter>
          </defs>
          <g filter="url(#hd-shadow-1)">
            <path d="M12 43 L34 37 V65 L12 71 Z" fill="url(#hd-map-a)" stroke="#FFFFFF" strokeWidth="1" />
            <path d="M34 37 L54 43 V71 L34 65 Z" fill="url(#hd-map-b)" stroke="#FFFFFF" strokeWidth="1" />
            <path d="M54 43 L76 37 V65 L54 71 Z" fill="url(#hd-map-a)" stroke="#FFFFFF" strokeWidth="1" />
            <path d="M20 60 Q36 48 46 55 T68 50" fill="none" stroke="#078BC5" strokeWidth="2.2" strokeDasharray="3 2" strokeLinecap="round" />
            <path
              d="M44 10 C35.5 10 29 16.5 29 24.8 C29 35.5 44 49 44 49 C44 49 59 35.5 59 24.8 C59 16.5 52.5 10 44 10 Z"
              fill="url(#hd-pin)"
            />
            <circle cx="44" cy="24.5" r="5.5" fill="#FFFFFF" />
            <ellipse cx="38" cy="17" rx="4" ry="1.8" transform="rotate(-25 38 17)" fill="#FFFFFF" fillOpacity="0.35" />
          </g>
        </svg>
      </div>
    );
  }

  if (type === 'shield') {
    return (
      <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-b from-[#EAF7FC] to-[#D4EEFA] shadow-[inset_0_2px_6px_rgba(7,139,197,0.12)]">
        <svg viewBox="0 0 88 80" className="h-14 w-14" aria-hidden="true">
          <defs>
            <radialGradient id="hd-shield-3d" cx="35%" cy="25%" r="75%">
              <stop offset="0%" stopColor="#5EEAD4" />
              <stop offset="45%" stopColor="#0D9488" />
              <stop offset="85%" stopColor="#078BC5" />
              <stop offset="100%" stopColor="#0C4A6E" />
            </radialGradient>
            <filter id="hd-shadow-2" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#078BC5" floodOpacity="0.24" />
            </filter>
          </defs>
          <g filter="url(#hd-shadow-2)">
            <path d="M44 12 L64 20 V38 C64 52 55 61 44 67 C33 61 24 52 24 38 V20 Z" fill="#0C4A6E" transform="translate(0,2)" />
            <path d="M44 12 L64 20 V38 C64 52 55 61 44 67 C33 61 24 52 24 38 V20 Z" fill="url(#hd-shield-3d)" />
            <path d="M44 16 L60 22.5 V38 C60 49.5 52.5 57.5 44 62.5 C35.5 57.5 28 49.5 28 38 V22.5 Z" fill="none" stroke="#CCFBF1" strokeOpacity="0.55" strokeWidth="1.2" />
            <ellipse cx="36" cy="24" rx="7" ry="2.4" transform="rotate(-24 36 24)" fill="#FFFFFF" fillOpacity="0.3" />
            <path d="M36 39 L42 45 L53 33" fill="none" stroke="#FFFFFF" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      </div>
    );
  }

  return (
    <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-b from-[#EAF7FC] to-[#D4EEFA] shadow-[inset_0_2px_6px_rgba(7,139,197,0.12)]">
      <svg viewBox="0 0 88 80" className="h-14 w-14" aria-hidden="true">
        <defs>
          <linearGradient id="hd-roof" x1="18" y1="14" x2="70" y2="42" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="50%" stopColor="#078BC5" />
            <stop offset="100%" stopColor="#0C4A6E" />
          </linearGradient>
          <linearGradient id="hd-wall" x1="24" y1="34" x2="64" y2="68" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="65%" stopColor="#E6F4FA" />
            <stop offset="100%" stopColor="#BAE6FD" />
          </linearGradient>
          <filter id="hd-shadow-3" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#15334A" floodOpacity="0.2" />
          </filter>
        </defs>
        <g filter="url(#hd-shadow-3)">
          <rect x="24" y="34" width="40" height="33" rx="5" fill="url(#hd-wall)" stroke="#B8DCF0" strokeWidth="1" />
          <path d="M16 38 L44 14 L72 38 L66 42.5 L44 23 L22 42.5 Z" fill="url(#hd-roof)" />
          <rect x="38" y="45" width="12" height="22" rx="3" fill="#078BC5" />
          <circle cx="47" cy="56" r="1.2" fill="#BAE6FD" />
          <rect x="29" y="41" width="6" height="6" rx="1.5" fill="#7DD3FC" />
          <rect x="53" y="41" width="6" height="6" rx="1.5" fill="#7DD3FC" />
        </g>
      </svg>
    </div>
  );
}

export function HomeDeliverySection({ onNavigate }: HomeDeliverySectionProps) {
  const reduce = useReducedMotion();

  const handleOpenStores = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate('stores');
    }
  };

  return (
    <section id="home-delivery" className="bg-white py-4 sm:py-5 lg:py-6">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="relative overflow-hidden rounded-[28px] border border-[#D4E8F2] bg-[#EAF7FC] shadow-[0_14px_40px_rgba(7,139,197,0.12)]">
          {/* Background Layer: Plain #EAF7FC on mobile for crisp readability; rider photo on desktop */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <img
              src={DELIVERY_RIDER_BG}
              alt=""
              className="hidden h-full w-full object-cover object-[75%_48%] lg:block lg:w-[56%] lg:object-[95%_48%]"
            />
            {/* Soft left readability gradient only behind the text on desktop */}
            <div className="hidden lg:block lg:absolute lg:inset-y-0 lg:left-0 lg:w-[38%] lg:bg-gradient-to-r lg:from-[#EAF7FC] lg:via-[#EAF7FC]/92 lg:via-[58%] lg:to-transparent" />

            {/* Clean SVG Curved Frosted Panel on the right framing all 3 cards */}
            <svg
              viewBox="0 0 600 320"
              preserveAspectRatio="none"
              className="hidden lg:block lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[54%]"
            >
              <defs>
                <linearGradient id="hd-panel-bg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#F4FAFE" stopOpacity="0.97" />
                  <stop offset="55%" stopColor="#EAF7FC" stopOpacity="0.97" />
                  <stop offset="100%" stopColor="#DCF0FA" stopOpacity="0.98" />
                </linearGradient>
                <linearGradient id="hd-curve-stroke" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2DD4BF" />
                  <stop offset="50%" stopColor="#078BC5" />
                  <stop offset="100%" stopColor="#38BDF8" />
                </linearGradient>
              </defs>
              <path
                d="M48 0 C10 95 10 225 48 320 L600 320 L600 0 Z"
                fill="url(#hd-panel-bg)"
              />
              <path
                d="M48 0 C10 95 10 225 48 320"
                fill="none"
                stroke="url(#hd-curve-stroke)"
                strokeOpacity="0.45"
                strokeWidth="3.5"
              />
            </svg>
          </div>

          {/* Foreground Layout */}
          <div className="relative z-10 grid grid-cols-1 items-center gap-6 p-5 sm:p-7 lg:grid-cols-12 lg:gap-6 lg:p-8">
            {/* Left Content Column (0-34%) */}
            <motion.div
              initial={{ opacity: 0, y: reduce ? 0 : 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-start lg:col-span-4"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#078BC5]/20 bg-white/95 px-3.5 py-1 shadow-[0_2px_10px_rgba(7,139,197,0.10)] whitespace-nowrap">
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#078BC5] shadow-[0_0_8px_rgba(7,139,197,0.75)]"
                  aria-hidden="true"
                />
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#078BC5]">
                  Home Delivery
                </span>
              </div>

              <h2 className="mt-3 text-[clamp(1.4rem,2.2vw,2.05rem)] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#15334A]">
                Call or WhatsApp.
                <br />
                We deliver to <span className="text-[#078BC5]">your home.</span>
              </h2>

              <p className="mt-2.5 max-w-xs text-[13px] leading-relaxed text-[#466278] sm:text-sm">
                Order from your nearest Zaro Pharmcy store and we will deliver anywhere in Andhra Pradesh.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a
                  href="#stores"
                  onClick={handleOpenStores}
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0A98D6] to-[#078BC5] px-5 py-2 text-xs font-bold text-white whitespace-nowrap shadow-[0_6px_18px_rgba(7,139,197,0.32)] transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(7,139,197,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078BC5] sm:text-[13px]"
                >
                  Call or WhatsApp Now
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              {/* Clear 3-Row Delivery Terms Table (Amount, Charge, Time) */}
              <div className="mt-4 w-full max-w-md overflow-hidden rounded-xl border border-[#D4E8F2] bg-white/95 text-xs shadow-sm">
                <div className="flex items-center justify-between border-b border-[#EAF7FC] px-3.5 py-2">
                  <span className="font-semibold text-[#466278]">Minimum order</span>
                  <span className="font-bold text-[#15334A]">₹300</span>
                </div>
                <div className="flex items-center justify-between border-b border-[#EAF7FC] px-3.5 py-2">
                  <span className="font-semibold text-[#466278]">Delivery charge</span>
                  <span className="font-bold text-[#15334A]">Free ≤5 km · ₹30–₹50 beyond</span>
                </div>
                <div className="flex items-center justify-between px-3.5 py-2">
                  <span className="font-semibold text-[#466278]">Delivery time</span>
                  <span className="font-bold text-[#15334A]">2–4 hrs local · 1–2 days AP</span>
                </div>
              </div>
            </motion.div>

            {/* Center Spacer (keeps the scooter rider completely visible & unobstructed!) */}
            <div className="hidden lg:block lg:col-span-2" aria-hidden="true" />

            {/* Right 3 Elevated Step Cards */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3 lg:col-span-6">
              {HOME_DELIVERY_STEPS.map((item, idx) => {
                const meta = STEP_META[idx];
                return (
                  <motion.article
                    key={item.step}
                    initial={{ opacity: 0, y: reduce ? 0 : 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.36,
                      delay: Math.min(idx * 0.06, 0.18),
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="group flex flex-col items-center rounded-2xl border border-white/95 bg-white/95 p-4 text-center shadow-[0_10px_28px_rgba(21,51,74,0.08)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(7,139,197,0.16)]"
                  >
                    <div className="transition-transform duration-200 group-hover:scale-105">
                      <Delivery3DIcon type={meta.icon} />
                    </div>
                    <span className="mt-2.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-b from-[#0A98D6] to-[#078BC5] text-[10px] font-extrabold tabular-nums text-white shadow-sm">
                      {item.step}
                    </span>
                    <h3 className="mt-2 text-sm font-bold text-[#15334A]">
                      {meta.label}
                    </h3>
                    <p className="mt-1 text-[11.5px] leading-relaxed text-[#466278]">
                      {item.title}
                    </p>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
