import { WHY_CHOOSE_ITEMS, type WhyChooseItem } from '../data/pharmacyData';
import { SectionHeading } from './SectionHeading';

const CAPSULES_BG = '/src/assets/images/navbar_capsules_bg_1798606665642.jpg';

/**
 * Shared 3D light-blue circular pedestal base matching the reference card aesthetic.
 */
function Pedestal({ id }: { id: string }) {
  return (
    <g>
      {/* Soft ambient shadow on card */}
      <ellipse cx="48" cy="77" rx="30" ry="7" fill="#078BC5" fillOpacity="0.14" />
      {/* 3D Cylinder side */}
      <path
        d="M20 67 C20 72.5 32.5 77 48 77 C63.5 77 76 72.5 76 67 L76 71.5 C76 77 63.5 81.5 48 81.5 C32.5 81.5 20 77 20 71.5 Z"
        fill={`url(#pedestal-side-${id})`}
      />
      {/* Top disc face */}
      <ellipse cx="48" cy="67" rx="28" ry="8.5" fill={`url(#pedestal-top-${id})`} />
      {/* Specular rim highlight */}
      <ellipse
        cx="48"
        cy="67"
        rx="27.2"
        ry="8"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.85"
        strokeWidth="1"
      />
      {/* Inner contact shadow */}
      <ellipse cx="48" cy="66.5" rx="16" ry="4.5" fill="#078BC5" fillOpacity="0.18" />
      <defs>
        <linearGradient id={`pedestal-top-${id}`} x1="20" y1="59" x2="76" y2="75" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5FBFE" />
          <stop offset="55%" stopColor="#D8EFFA" />
          <stop offset="100%" stopColor="#B8E1F5" />
        </linearGradient>
        <linearGradient id={`pedestal-side-${id}`} x1="20" y1="67" x2="76" y2="67" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9CD3EE" />
          <stop offset="50%" stopColor="#CBE8F7" />
          <stop offset="100%" stopColor="#89C7E8" />
        </linearGradient>
      </defs>
    </g>
  );
}

function Realistic3DIcon({ icon }: { icon: WhyChooseItem['icon'] }) {
  switch (icon) {
    case 'tag':
      // 3D Realistic Gold Coins Stack with metallic ridges & specular shine
      return (
        <svg viewBox="0 0 96 88" className="h-20 w-20" aria-hidden="true">
          <defs>
            <radialGradient id="coin-top" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFFBEB" />
              <stop offset="35%" stopColor="#FDE047" />
              <stop offset="75%" stopColor="#EAB308" />
              <stop offset="100%" stopColor="#B45309" />
            </radialGradient>
            <linearGradient id="coin-side" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#92400E" />
              <stop offset="25%" stopColor="#F59E0B" />
              <stop offset="50%" stopColor="#FEF08A" />
              <stop offset="78%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#78350F" />
            </linearGradient>
            <filter id="soft-shadow-coin" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#15334A" floodOpacity="0.18" />
            </filter>
          </defs>
          <Pedestal id="coins" />
          <g filter="url(#soft-shadow-coin)">
            {/* Back tall stack (7 coins) */}
            {[59, 53.5, 48, 42.5, 37, 31.5, 26].map((y, idx) => (
              <g key={y}>
                <path
                  d={`M40 ${y} A14 4.8 0 0 0 68 ${y} L68 ${y + 4.4} A14 4.8 0 0 1 40 ${y + 4.4} Z`}
                  fill="url(#coin-side)"
                />
                {/* Coin rim ridges */}
                <line x1="45" y1={y + 3.2} x2="45" y2={y + 6.8} stroke="#78350F" strokeOpacity="0.35" strokeWidth="0.8" />
                <line x1="50" y1={y + 4.2} x2="50" y2={y + 7.8} stroke="#78350F" strokeOpacity="0.35" strokeWidth="0.8" />
                <line x1="56" y1={y + 4.3} x2="56" y2={y + 7.9} stroke="#78350F" strokeOpacity="0.35" strokeWidth="0.8" />
                <line x1="62" y1={y + 3.5} x2="62" y2={y + 7.1} stroke="#78350F" strokeOpacity="0.35" strokeWidth="0.8" />
                <ellipse cx="54" cy={y} rx="14" ry="4.8" fill="url(#coin-top)" />
                <ellipse cx="54" cy={y} rx="11.5" ry="3.6" fill="none" stroke="#FEF9C3" strokeOpacity="0.7" strokeWidth="0.8" />
                {idx === 6 && (
                  <ellipse cx="50" cy={y - 1} rx="4" ry="1.2" fill="#FFFFFF" fillOpacity="0.55" />
                )}
              </g>
            ))}
            {/* Front shorter stack (4 coins) */}
            {[62, 56.5, 51, 45.5].map((y, idx) => (
              <g key={y}>
                <path
                  d={`M25 ${y} A12.5 4.4 0 0 0 50 ${y} L50 ${y + 4.2} A12.5 4.4 0 0 1 25 ${y + 4.2} Z`}
                  fill="url(#coin-side)"
                />
                <line x1="30" y1={y + 3.1} x2="30" y2={y + 6.5} stroke="#78350F" strokeOpacity="0.35" strokeWidth="0.8" />
                <line x1="36" y1={y + 4} x2="36" y2={y + 7.4} stroke="#78350F" strokeOpacity="0.35" strokeWidth="0.8" />
                <line x1="42" y1={y + 3.8} x2="42" y2={y + 7.2} stroke="#78350F" strokeOpacity="0.35" strokeWidth="0.8" />
                <ellipse cx="37.5" cy={y} rx="12.5" ry="4.4" fill="url(#coin-top)" />
                <ellipse cx="37.5" cy={y} rx="10" ry="3.2" fill="none" stroke="#FEF9C3" strokeOpacity="0.75" strokeWidth="0.8" />
                {idx === 3 && (
                  <ellipse cx="34" cy={y - 0.8} rx="3.5" ry="1" fill="#FFFFFF" fillOpacity="0.6" />
                )}
              </g>
            ))}
          </g>
        </svg>
      );

    case 'shieldCheck':
      // 3D Realistic Glossy Teal Quality Ribbon Badge
      return (
        <svg viewBox="0 0 96 88" className="h-20 w-20" aria-hidden="true">
          <defs>
            <radialGradient id="ribbon-teal-3d" cx="35%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#5EEAD4" />
              <stop offset="45%" stopColor="#14B8A6" />
              <stop offset="85%" stopColor="#0F766E" />
              <stop offset="100%" stopColor="#115E59" />
            </radialGradient>
            <linearGradient id="ribbon-tails-3d" x1="34" y1="48" x2="62" y2="68" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0F766E" />
              <stop offset="50%" stopColor="#14B8A6" />
              <stop offset="100%" stopColor="#042F2E" />
            </linearGradient>
            <filter id="soft-shadow-ribbon" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#0F766E" floodOpacity="0.24" />
            </filter>
          </defs>
          <Pedestal id="ribbon" />
          <g filter="url(#soft-shadow-ribbon)">
            <path d="M39 48 L32 66 L41 61.5 L46 67 L47.5 48 Z" fill="url(#ribbon-tails-3d)" />
            <path d="M57 48 L64 66 L55 61.5 L50 67 L48.5 48 Z" fill="url(#ribbon-tails-3d)" />
            <circle cx="48" cy="36.5" r="19" fill="#0D5C56" />
            <circle cx="48" cy="34.5" r="18.5" fill="url(#ribbon-teal-3d)" />
            <circle cx="48" cy="34.5" r="14.2" fill="none" stroke="#CCFBF1" strokeOpacity="0.65" strokeWidth="1.4" />
            <ellipse cx="42" cy="24" rx="8" ry="3.2" transform="rotate(-20 42 24)" fill="#FFFFFF" fillOpacity="0.32" />
            <path d="M41.2 34.8 L46 39.5 L55.5 29.5" fill="none" stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      );

    case 'bookOpen':
      // 3D Realistic Pharmacist Bust with Coat Lapels, Facial Features & Stethoscope
      return (
        <svg viewBox="0 0 96 88" className="h-20 w-20" aria-hidden="true">
          <defs>
            <linearGradient id="coat-3d" x1="28" y1="42" x2="68" y2="66" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="65%" stopColor="#E6F4FA" />
              <stop offset="100%" stopColor="#BFDFF0" />
            </linearGradient>
            <radialGradient id="skin-3d" cx="40%" cy="35%" r="68%">
              <stop offset="0%" stopColor="#FFE0C8" />
              <stop offset="65%" stopColor="#F1B893" />
              <stop offset="100%" stopColor="#D18E67" />
            </radialGradient>
            <radialGradient id="hair-3d" cx="35%" cy="25%" r="70%">
              <stop offset="0%" stopColor="#475569" />
              <stop offset="55%" stopColor="#1E293B" />
              <stop offset="100%" stopColor="#0F172A" />
            </radialGradient>
            <filter id="soft-shadow-doc" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#15334A" floodOpacity="0.18" />
            </filter>
          </defs>
          <Pedestal id="pharmacist" />
          <g filter="url(#soft-shadow-doc)">
            {/* Lab Coat Shoulders */}
            <path d="M27 65 C27 49 35 44 48 44 C61 44 69 49 69 65 Z" fill="url(#coat-3d)" stroke="#B8DCF0" strokeWidth="0.9" />
            {/* Shirt & Tie/V-neck */}
            <path d="M41.5 44 L48 56.5 L54.5 44 Z" fill="#078BC5" />
            {/* Coat Lapels */}
            <path d="M41.5 44 L37.5 52 L43 56 L48 56.5 Z" fill="#FFFFFF" stroke="#CBE5F4" strokeWidth="0.7" />
            <path d="M54.5 44 L58.5 52 L53 56 L48 56.5 Z" fill="#FFFFFF" stroke="#CBE5F4" strokeWidth="0.7" />
            {/* Stethoscope */}
            <path d="M38.5 45 C37 54 41.5 59.5 48 59.5 C54.5 59.5 59 54 57.5 45" fill="none" stroke="#1E3A5F" strokeWidth="2.6" strokeLinecap="round" />
            <circle cx="48" cy="60.5" r="3.2" fill="#0EA5E9" stroke="#FFFFFF" strokeWidth="1.2" />
            {/* Neck & Shadow */}
            <rect x="44" y="37" width="8" height="8" rx="3" fill="#D99B75" />
            {/* Ears */}
            <circle cx="36.8" cy="29.5" r="2.2" fill="#E5A67E" />
            <circle cx="59.2" cy="29.5" r="2.2" fill="#E5A67E" />
            {/* Head */}
            <circle cx="48" cy="29" r="11.2" fill="url(#skin-3d)" />
            {/* Hair */}
            <path d="M36.5 28.5 C36.5 18.5 42 15 48 15 C54.5 15 59.5 18.5 59.5 27.5 C57 22 52.5 20.5 48 20.5 C42.5 20.5 38.5 23 36.5 28.5 Z" fill="url(#hair-3d)" />
            {/* Subtle Eyes & Friendly Smile */}
            <circle cx="44" cy="29.5" r="1.1" fill="#1E293B" />
            <circle cx="52" cy="29.5" r="1.1" fill="#1E293B" />
            <path d="M45.2 33.5 Q48 35.5 50.8 33.5" fill="none" stroke="#9A5B3C" strokeWidth="1.2" strokeLinecap="round" />
          </g>
        </svg>
      );

    case 'handshake':
      // 3D Realistic Protective Shield with Glossy Bevel
      return (
        <svg viewBox="0 0 96 88" className="h-20 w-20" aria-hidden="true">
          <defs>
            <radialGradient id="shield-3d-grad" cx="35%" cy="25%" r="75%">
              <stop offset="0%" stopColor="#6EE7B7" />
              <stop offset="45%" stopColor="#10B981" />
              <stop offset="85%" stopColor="#059669" />
              <stop offset="100%" stopColor="#065F46" />
            </radialGradient>
            <filter id="soft-shadow-shield" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#059669" floodOpacity="0.24" />
            </filter>
          </defs>
          <Pedestal id="shield" />
          <g filter="url(#soft-shadow-shield)">
            <path d="M48 16 L66 23 V39 C66 51 58 59 48 64 C38 59 30 51 30 39 V23 Z" fill="#064E3B" transform="translate(0,2)" />
            <path d="M48 16 L66 23 V39 C66 51 58 59 48 64 C38 59 30 51 30 39 V23 Z" fill="url(#shield-3d-grad)" />
            <path d="M48 19.5 L62.5 25 V39 C62.5 48.5 56 55.5 48 60 C40 55.5 33.5 48.5 33.5 39 V25 Z" fill="none" stroke="#D1FAE5" strokeOpacity="0.55" strokeWidth="1.2" />
            <ellipse cx="41" cy="27" rx="7" ry="2.5" transform="rotate(-25 41 27)" fill="#FFFFFF" fillOpacity="0.28" />
            <path d="M41 39 L46 44 L56 33.5" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      );

    case 'mapPin':
      // 3D Realistic Pharmacy Store House
      return (
        <svg viewBox="0 0 96 88" className="h-20 w-20" aria-hidden="true">
          <defs>
            <linearGradient id="house-roof-3d" x1="24" y1="20" x2="72" y2="42" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#7DD3FC" />
              <stop offset="45%" stopColor="#078BC5" />
              <stop offset="100%" stopColor="#0C4A6E" />
            </linearGradient>
            <linearGradient id="house-wall-3d" x1="30" y1="36" x2="66" y2="65" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="65%" stopColor="#E6F4FA" />
              <stop offset="100%" stopColor="#C2E2F2" />
            </linearGradient>
            <filter id="soft-shadow-house" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#078BC5" floodOpacity="0.2" />
            </filter>
          </defs>
          <Pedestal id="house" />
          <g filter="url(#soft-shadow-house)">
            <rect x="30" y="36" width="36" height="28" rx="4.5" fill="url(#house-wall-3d)" stroke="#B8DCF0" strokeWidth="1" />
            <path d="M23 39.5 L48 19 L73 39.5 L67.5 43.5 L48 27 L28.5 43.5 Z" fill="url(#house-roof-3d)" />
            <rect x="39.5" y="42.5" width="17" height="17" rx="4.5" fill="#0D9488" />
            <path d="M48 46.5 V55.5 M43.5 51 H52.5" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          </g>
        </svg>
      );

    case 'phone':
      // 3D Realistic Glossy Blue Pharmacy Bag
      return (
        <svg viewBox="0 0 96 88" className="h-20 w-20" aria-hidden="true">
          <defs>
            <radialGradient id="bag-blue-3d" cx="35%" cy="25%" r="75%">
              <stop offset="0%" stopColor="#7DD3FC" />
              <stop offset="45%" stopColor="#0EA5E9" />
              <stop offset="85%" stopColor="#078BC5" />
              <stop offset="100%" stopColor="#0C4A6E" />
            </radialGradient>
            <filter id="soft-shadow-bag" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#078BC5" floodOpacity="0.24" />
            </filter>
          </defs>
          <Pedestal id="bag" />
          <g filter="url(#soft-shadow-bag)">
            <path d="M40 31 V25 C40 20.5 43.5 18 48 18 C52.5 18 56 20.5 56 25 V31" fill="none" stroke="#0369A1" strokeWidth="3.4" strokeLinecap="round" />
            <rect x="31" y="29" width="34" height="35" rx="6.5" fill="url(#bag-blue-3d)" />
            <rect x="34" y="31.5" width="28" height="3.2" rx="1.6" fill="#FFFFFF" fillOpacity="0.35" />
            <path d="M48 40 V54 M41 47 H55" stroke="#FFFFFF" strokeWidth="4.4" strokeLinecap="round" />
          </g>
        </svg>
      );

    case 'truck':
      // 3D Realistic Pharmacy Delivery Van
      return (
        <svg viewBox="0 0 96 88" className="h-20 w-20" aria-hidden="true">
          <defs>
            <linearGradient id="van-body-3d" x1="24" y1="30" x2="66" y2="58" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="70%" stopColor="#E1F2FA" />
              <stop offset="100%" stopColor="#BDDFEF" />
            </linearGradient>
            <linearGradient id="van-cab-3d" x1="56" y1="36" x2="72" y2="58" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#7DD3FC" />
              <stop offset="50%" stopColor="#078BC5" />
              <stop offset="100%" stopColor="#0C4A6E" />
            </linearGradient>
            <filter id="soft-shadow-van" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#15334A" floodOpacity="0.2" />
            </filter>
          </defs>
          <Pedestal id="van" />
          <g filter="url(#soft-shadow-van)">
            <rect x="24" y="31" width="34" height="26" rx="5.5" fill="url(#van-body-3d)" stroke="#B8DCF0" strokeWidth="1" />
            <path d="M56 37 H65 C68.5 37 72 41 72 46 V57 H56 Z" fill="url(#van-cab-3d)" />
            <path d="M59 40 H64.5 C66.5 40 68.5 42.5 68.5 45.5 H59 Z" fill="#E0F2FE" />
            <path d="M41 39 V49 M36 44 H46" stroke="#0D9488" strokeWidth="3.4" strokeLinecap="round" />
            <circle cx="35" cy="58" r="5.2" fill="#15334A" />
            <circle cx="35" cy="58" r="2.2" fill="#BAE6FD" />
            <circle cx="63" cy="58" r="5.2" fill="#15334A" />
            <circle cx="63" cy="58" r="2.2" fill="#BAE6FD" />
          </g>
        </svg>
      );
  }
}

export function WhyChooseSection() {
  const marqueeItems = [...WHY_CHOOSE_ITEMS, ...WHY_CHOOSE_ITEMS];

  return (
    <section className="bg-white py-4 sm:py-5 lg:py-6">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12">
        {/* Reference-matched Rounded Glassmorphic Showcase Container */}
        <div className="relative overflow-hidden rounded-[28px] border border-[#D4E8F2] bg-gradient-to-b from-[#EAF7FC] via-[#F2FAFE] to-[#E4F4FB] px-4 py-8 shadow-[0_14px_40px_rgba(7,139,197,0.10)] sm:px-7 sm:py-9 lg:px-8">
          {/* Subtle Top-Right Blurred Capsules Backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 h-44 w-72 overflow-hidden opacity-35"
            style={{
              maskImage: 'radial-gradient(ellipse at top right, black 20%, transparent 75%)',
              WebkitMaskImage: 'radial-gradient(ellipse at top right, black 20%, transparent 75%)',
            }}
          >
            <img src={CAPSULES_BG} alt="" className="h-full w-full object-cover object-center blur-[1px]" />
          </div>

          {/* Subtle Top-Left Medical Plus Watermark */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-5 top-5 text-3xl font-black text-[#078BC5]/10 select-none"
          >
            +
          </div>

          {/* Soft Curved Background Wave */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 180"
            preserveAspectRatio="none"
            className="pointer-events-none absolute bottom-0 left-0 h-32 w-full opacity-55"
          >
            <path
              d="M0 95 C260 20 520 150 860 65 C1030 25 1130 60 1200 85 L1200 180 L0 180 Z"
              fill="#D6EEF9"
            />
          </svg>

          {/* Left-Aligned Header matching website theme */}
          <div className="relative z-10">
            <SectionHeading
              eyebrow="Why Choose Us"
              title="Why families choose Zaro"
              subtitle="Quality generic medicines, clear guidance, and neighbourhood care across Andhra Pradesh."
            />
          </div>

          {/* Single-Line Infinite Scrolling Marquee of 7 Elevated Cards */}
          <div
            className="group/marquee relative z-10 mt-6 overflow-hidden py-2"
            style={{
              maskImage: 'linear-gradient(to right, transparent, black 3%, black 97%, transparent)',
              WebkitMaskImage:
                'linear-gradient(to right, transparent, black 3%, black 97%, transparent)',
            }}
          >
            <div className="animate-zaro-marquee flex w-max gap-4 group-hover/marquee:[animation-play-state:paused] motion-reduce:animate-none">
              {marqueeItems.map((item, idx) => (
                <article
                  key={`${item.id}-${idx}`}
                  aria-hidden={idx >= WHY_CHOOSE_ITEMS.length}
                  className="group flex w-[210px] shrink-0 flex-col items-center rounded-2xl border border-white/95 bg-white/95 px-4 pb-5 pt-4 text-center shadow-[0_8px_24px_rgba(21,51,74,0.06)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(7,139,197,0.14)] sm:w-[225px]"
                >
                  <div className="transition-transform duration-200 group-hover:scale-105">
                    <Realistic3DIcon icon={item.icon} />
                  </div>
                  <h3 className="mt-1 text-[13.5px] font-bold leading-snug text-[#15334A]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[12px] leading-relaxed text-[#466278]">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <p className="relative z-10 mt-4 text-left text-[11px] text-[#466278]">
            *Minimum order value applies. Terms and conditions apply.
          </p>
        </div>
      </div>
    </section>
  );
}
