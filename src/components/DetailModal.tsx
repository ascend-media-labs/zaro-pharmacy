import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

interface DetailModalProps {
  open: boolean;
  onClose: () => void;
  kicker?: string;
  title: string;
  meta?: string;
  children: React.ReactNode;
}

export function DetailModal({
  open,
  onClose,
  kicker,
  title,
  meta,
  children,
}: DetailModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="zaro-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-[#15334A]/55 backdrop-blur-[2px]"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex max-h-[92vh] w-full max-w-[720px] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#D4E8F2] px-6 py-4 sm:px-7">
              <div className="min-w-0">
                {(kicker || meta) && (
                  <p className="mb-1.5 flex flex-wrap items-center gap-2 text-xs font-semibold text-[#078BC5]">
                    {kicker && <span>{kicker}</span>}
                    {kicker && meta && <span aria-hidden="true">·</span>}
                    {meta && <span className="font-medium text-[#466278]">{meta}</span>}
                  </p>
                )}
                <h3
                  id="zaro-modal-title"
                  className="text-xl font-bold tracking-tight text-[#15334A] sm:text-2xl"
                >
                  {title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close dialog"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4E8F2] text-[#15334A] transition-colors hover:bg-[#EAF7FC] hover:text-[#078BC5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078BC5]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="overflow-y-auto px-6 py-4 sm:px-7 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {children}
            </div>

            <div className="flex items-center justify-end border-t border-[#D4E8F2] bg-[#EAF7FC]/45 px-6 py-3 sm:px-7">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg bg-[#078BC5] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0674A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#078BC5] focus-visible:ring-offset-2"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
