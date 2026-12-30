import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { ARTICLE_CATEGORIES } from '../data/pharmacyData';

export interface NavItem {
  id: string;
  label: string;
  href: string;
  isCta?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About Us', href: '#about' },
  { id: 'advisory', label: 'Advisory', href: '#advisory' },
  { id: 'speaking', label: 'Speaking', href: '#speaking' },
  { id: 'the-edit', label: 'The Edit', href: '#the-edit' },
  { id: 'contact', label: "Let's Talk", href: '#contact', isCta: true },
];

const NAVBAR_BG_IMAGE = '/src/assets/images/navbar_capsules_bg_1798606665642.jpg';

interface NavbarProps {
  activeSection: string;
  onNavigate: (id: string) => void;
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [editMenuOpen, setEditMenuOpen] = useState(false);
  const editMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!editMenuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (editMenuRef.current && !editMenuRef.current.contains(e.target as Node)) {
        setEditMenuOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setEditMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, [editMenuOpen]);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    setEditMenuOpen(false);
    onNavigate(id);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, item: NavItem) => {
    e.preventDefault();
    scrollToSection(item.id);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full px-3 py-2 transition-colors duration-200 sm:px-5 lg:px-6 ${
        scrolled ? 'bg-white/85 backdrop-blur-md' : 'bg-[#EAF7FC]/65'
      }`}
    >
      {/* Floating Rounded Glassmorphic Navbar Pill with 4K Capsules Backdrop */}
      <div className="relative mx-auto flex h-[56px] max-w-[1360px] items-center justify-between gap-4 rounded-full border border-white/90 px-4 shadow-[0_8px_28px_rgba(7,139,197,0.16)] sm:h-[60px] sm:gap-6 sm:px-6 lg:h-[64px] lg:pl-7 lg:pr-3">
        {/* Background 4K Capsules Image Layer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-full bg-white"
        >
          <img
            src={NAVBAR_BG_IMAGE}
            alt=""
            className="h-full w-full object-cover object-[center_48%]"
          />
          {/* Smooth left-to-right readability veil keeping left logo pure white & right capsules luminous */}
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/88 via-[36%] to-white/10" />
          <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/75" />
        </div>

        {/* Zone 1: Exact original uploaded logo – unmodified */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, NAV_ITEMS[0])}
          className="relative z-10 flex shrink-0 items-center py-0.5 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078BC5] focus-visible:ring-offset-2"
          aria-label="Zaro Pharmacy – Your Health Partner Home"
        >
          <img
            src="/assets/zaro-logo-transparent.png"
            alt="Zaro Pharmacy – Your Health Partner"
            className="h-8 w-auto object-contain sm:h-9 lg:h-[38px]"
          />
        </a>

        {/* Zone 2: Premium Segmented Glassmorphic Pill Navigation */}
        <nav
          aria-label="Primary navigation"
          className="relative z-10 hidden items-center gap-1 rounded-full border border-white/90 bg-white/70 p-1.5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_4px_18px_rgba(21,51,74,0.07)] backdrop-blur-md lg:flex"
        >
          {NAV_ITEMS.filter((item) => !item.isCta).map((item) => {
            const isActive = activeSection === item.id;

            if (item.id === 'the-edit') {
              return (
                <div key={item.id} ref={editMenuRef} className="relative flex items-center">
                  <div
                    className={`relative flex items-center rounded-full transition-all duration-200 ${
                      isActive
                        ? 'text-white'
                        : 'text-[#15334A] hover:bg-white/85 hover:text-[#078BC5] hover:shadow-[0_2px_10px_rgba(7,139,197,0.1)]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-full bg-gradient-to-b from-[#0A98D6] to-[#078BC5] shadow-[0_4px_14px_rgba(7,139,197,0.36),inset_0_1px_0.5px_rgba(255,255,255,0.35)]"
                        aria-hidden="true"
                      />
                    )}
                    <a
                      href={item.href}
                      onClick={(e) => handleLinkClick(e, item)}
                      className="relative z-10 py-1.5 pl-4 pr-1.5 text-[14px] font-semibold tracking-[-0.01em] whitespace-nowrap shrink-0 rounded-l-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078BC5]"
                    >
                      {item.label}
                    </a>
                    <button
                      type="button"
                      onClick={() => setEditMenuOpen((prev) => !prev)}
                      aria-expanded={editMenuOpen}
                      aria-label="Toggle The Edit categories menu"
                      className={`relative z-10 mr-1.5 flex h-6 w-6 items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078BC5] ${
                        isActive
                          ? 'text-white/90 hover:bg-white/20 hover:text-white'
                          : 'text-[#15334A]/80 hover:bg-[#EAF7FC] hover:text-[#078BC5]'
                      }`}
                    >
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          editMenuOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>

                  <AnimatePresence>
                    {editMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.97 }}
                        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute right-0 top-full z-30 mt-3 w-60 overflow-hidden rounded-2xl border border-[#D4E8F2]/90 bg-white/95 p-1.5 shadow-[0_18px_42px_rgba(21,51,74,0.16)] backdrop-blur-xl"
                      >
                        {ARTICLE_CATEGORIES.filter((c) => c !== 'All').map((category) => (
                          <button
                            key={category}
                            type="button"
                            onClick={() => scrollToSection('the-edit')}
                            className="group flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold text-[#15334A] transition-all hover:bg-[#EAF7FC] hover:text-[#078BC5]"
                          >
                            <span>{category}</span>
                            <ArrowRight
                              className="h-3.5 w-3.5 opacity-0 -translate-x-1 transition-all duration-150 group-hover:opacity-100 group-hover:translate-x-0"
                              aria-hidden="true"
                            />
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item)}
                className={`relative px-4 py-1.5 text-[14px] font-semibold tracking-[-0.01em] whitespace-nowrap shrink-0 rounded-full transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078BC5] ${
                  isActive
                    ? 'text-white'
                    : 'text-[#15334A] hover:bg-white/85 hover:text-[#078BC5] hover:shadow-[0_2px_10px_rgba(7,139,197,0.1)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-b from-[#0A98D6] to-[#078BC5] shadow-[0_4px_14px_rgba(7,139,197,0.36),inset_0_1px_0.5px_rgba(255,255,255,0.35)]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Premium Pill CTA Button – Let's Talk → */}
        <div className="relative z-10 hidden shrink-0 items-center lg:flex">
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, NAV_ITEMS[5])}
            className="group inline-flex h-[46px] items-center justify-center gap-2.5 rounded-full border border-white/95 bg-white/95 pl-5 pr-2 text-[14px] font-bold tracking-[-0.01em] text-[#15334A] whitespace-nowrap shrink-0 shadow-[0_6px_20px_rgba(21,51,74,0.14),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-md transition-all duration-200 hover:-translate-y-[1px] hover:border-[#078BC5]/25 hover:bg-white hover:text-[#078BC5] hover:shadow-[0_10px_26px_rgba(7,139,197,0.24)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078BC5] focus-visible:ring-offset-2"
          >
            <span>Let&apos;s Talk</span>
            <span
              className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-b from-[#0A98D6] to-[#078BC5] text-white shadow-[0_3px_10px_rgba(7,139,197,0.35)] transition-transform duration-200 group-hover:scale-105"
              aria-hidden="true"
            >
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </span>
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#078BC5] shadow-sm transition-colors hover:bg-[#EAF7FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078BC5] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -6, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -6, height: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-2 max-w-[1360px] overflow-hidden rounded-2xl border border-[#D4E8F2] bg-white shadow-[0_14px_34px_rgba(21,51,74,0.12)] lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1 p-3 sm:p-4">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                if (item.isCta) {
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={(e) => handleLinkClick(e, item)}
                      className="mt-2 flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#078BC5] px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-[#0674A5]"
                    >
                      {item.label}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  );
                }
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item)}
                    className={`flex min-h-[44px] items-center justify-between rounded-xl px-4 py-2.5 text-base font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#EAF7FC] text-[#078BC5]'
                        : 'text-[#15334A] hover:bg-[#EAF7FC]/60 hover:text-[#078BC5]'
                    }`}
                  >
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
