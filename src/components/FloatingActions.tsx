import { Phone } from 'lucide-react';

/**
 * Fixed bottom-right floating Call & WhatsApp action buttons with hover glow effects.
 */
export function FloatingActions() {
  return (
    <div
      aria-label="Quick contact actions"
      className="fixed bottom-5 right-4 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6"
    >
      {/* 1st: Call Floating Button */}
      <a
        href="tel:+919885337337"
        aria-label="Call Zaro Pharmcy at 9885 337 337"
        className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-b from-[#0A98D6] to-[#078BC5] text-white shadow-[0_6px_20px_rgba(7,139,197,0.45)] ring-2 ring-white/85 transition-all duration-200 hover:-translate-y-0.5 hover:scale-110 hover:shadow-[0_0_26px_rgba(7,139,197,0.9)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078BC5] focus-visible:ring-offset-2"
      >
        <span className="pointer-events-none absolute right-14 hidden rounded-full bg-[#15334A] px-3 py-1 text-xs font-bold text-white whitespace-nowrap opacity-0 shadow-md transition-all duration-200 group-hover:opacity-100 sm:block">
          Call 9885 337 337
        </span>
        <Phone className="h-5 w-5" aria-hidden="true" />
      </a>

      {/* 2nd: WhatsApp Floating Button */}
      <a
        href="https://wa.me/919885337337"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Zaro Pharmcy on WhatsApp"
        className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_6px_20px_rgba(37,211,102,0.45)] ring-2 ring-white/85 transition-all duration-200 hover:-translate-y-0.5 hover:scale-110 hover:shadow-[0_0_26px_rgba(37,211,102,0.9)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
      >
        <span className="pointer-events-none absolute right-14 hidden rounded-full bg-[#15334A] px-3 py-1 text-xs font-bold text-white whitespace-nowrap opacity-0 shadow-md transition-all duration-200 group-hover:opacity-100 sm:block">
          WhatsApp Us
        </span>
        <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.12c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.93-4.37-.14-.19-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2.01.89 2.16.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.31.38-.44.51-.14.14-.29.3-.12.59.17.29.75 1.24 1.61 2.01 1.11.99 2.04 1.3 2.33 1.44.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.7-.17 1.38z" />
        </svg>
      </a>
    </div>
  );
}
