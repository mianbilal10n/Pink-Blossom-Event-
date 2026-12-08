import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { TranslationContent } from '../config/translations';
import { buildWhatsAppUrl, trackWhatsAppClick } from '../config/siteConfig';

export function FloatingWhatsApp({ t }: { t: TranslationContent }) {
  const [showBubble, setShowBubble] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowBubble(true);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, []);

  const waUrl = buildWhatsAppUrl(t.floatingWa.defaultMessage);

  return (
    <div
      className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-50 flex items-end gap-3"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      {/* Dismissible greeting bubble after 3s */}
      <AnimatePresence>
        {showBubble && !dismissed && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.94 }}
            transition={{ duration: 0.25 }}
            className="hidden sm:flex items-center gap-2.5 max-w-[280px] bg-[#FFF9F5] border border-[#C9A24B]/40 text-[#2C3B33] text-xs sm:text-[13px] leading-snug px-4 py-3 rounded-2xl shadow-[0_14px_34px_-12px_rgba(44,59,51,0.28)]"
          >
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('floating_bubble', waUrl)}
              className="hover:text-[#C2456E] transition-colors"
            >
              {t.floatingWa.bubbleText}
            </a>
            <button
              type="button"
              onClick={() => setDismissed(true)}
              aria-label={t.floatingWa.dismissLabel}
              className="p-1 rounded-full text-[#6A5A62] hover:text-[#2C3B33] hover:bg-[#FBE4EA] transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Official Green Circular WhatsApp Button (60px) */}
      <div className="relative animate-wa-bounce">
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366]/45 animate-wa-ring pointer-events-none"
        />
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsAppClick('floating_button', waUrl)}
          aria-label={t.floatingWa.ariaLabel}
          className="relative w-[60px] h-[60px] rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-[0_10px_28px_-6px_rgba(37,211,102,0.65)] hover:scale-105 transition-transform focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366]"
        >
          {/* Official WhatsApp SVG glyph */}
          <svg
            width="30"
            height="30"
            viewBox="0 0 32 32"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path d="M16.004 3.2C8.94 3.2 3.2 8.94 3.2 16.004c0 2.256.592 4.46 1.716 6.404L3.08 29.12l6.876-1.804a12.748 12.748 0 0 0 6.048 1.536h.004c7.064 0 12.804-5.74 12.804-12.804 0-3.42-1.332-6.636-3.752-9.056A12.72 12.72 0 0 0 16.004 3.2Zm7.46 18.212c-.312.88-1.824 1.688-2.52 1.792-.648.096-1.464.136-2.364-.148-.544-.176-1.244-.404-2.14-.792-3.764-1.624-6.224-5.412-6.412-5.66-.188-.248-1.532-2.04-1.532-3.892 0-1.852.968-2.764 1.312-3.14.344-.376.752-.468 1-.468.252 0 .504.004.724.012.232.012.544-.088.852.648.312.752 1.064 2.604 1.156 2.792.092.188.156.408.032.656-.124.252-.188.408-.376.628-.188.22-.396.492-.564.66-.188.188-.384.392-.164.768.22.376.976 1.612 2.096 2.612 1.44 1.284 2.656 1.684 3.032 1.872.376.188.596.156.816-.096.22-.252.94-1.096 1.192-1.472.252-.376.5-.312.844-.188.344.124 2.192 1.036 2.568 1.224.376.188.628.28.72.436.092.156.092.904-.22 1.784Z" />
          </svg>

          {/* Red Notification Badge "1" */}
          <span
            aria-hidden="true"
            className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full bg-[#DC2626] text-white text-[11px] font-semibold flex items-center justify-center border-2 border-[#FFF9F5] tabular-nums"
          >
            1
          </span>
        </a>
      </div>
    </div>
  );
}
