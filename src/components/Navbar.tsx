import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { Lang, TranslationContent } from '../config/translations';
import { buildWhatsAppUrl, trackWhatsAppClick } from '../config/siteConfig';

interface NavbarProps {
  t: TranslationContent;
  lang: Lang;
  onToggleLang: () => void;
  onScrollToSection: (id: string) => void;
}

export function Navbar({ t, lang, onToggleLang, onScrollToSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { id: 'about', label: t.nav.about },
    { id: 'services', label: t.nav.services },
    { id: 'planner', label: t.nav.planner },
    { id: 'gallery', label: t.nav.gallery },
    { id: 'reviews', label: t.nav.reviews },
    { id: 'contact', label: t.nav.contact },
  ];

  const handleNavClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onScrollToSection(id);
  };

  const waUrl = buildWhatsAppUrl(t.hero.ctaWhatsappMsg);

  return (
    <>
      {/* Fixed 2px scroll-progress bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#F3B6C8] via-[#C2456E] to-[#C9A24B] origin-left z-[60] pointer-events-none"
        aria-hidden="true"
      />

      {/* Sticky cream navbar turning frosted-glass on scroll */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#FFF9F5]/86 backdrop-blur-md border-b border-[#C9A24B]/20 shadow-[0_4px_24px_-12px_rgba(44,59,51,0.12)] py-2.5'
            : 'bg-[#FFF9F5]/95 border-b border-[#F3B6C8]/30 py-3.5'
        }`}
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Brand Logo */}
          <a
            href="#top"
            onClick={(e) => handleNavClick(e, 'top')}
            className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C2456E] rounded-md"
            aria-label="Pink Blossom Event Home"
          >
            <BrandLogo variant="light" compact />
          </a>

          {/* Zone 2: Horizontal Desktop Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-7"
          >
            {navLinks.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className="relative py-1 text-[14px] font-normal tracking-wide text-[#2C3B33]/85 hover:text-[#C2456E] transition-colors whitespace-nowrap shrink-0 group"
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 right-0 h-px bg-[#C2456E] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                />
              </a>
            ))}
          </nav>

          {/* Zone 3: Language Toggle + Primary WhatsApp CTA (plus mobile hamburger) */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={onToggleLang}
              className="px-3 py-1.5 rounded-full border border-[#C9A24B]/45 bg-[#FFF9F5] text-xs font-medium text-[#2C3B33] hover:border-[#C2456E] hover:text-[#C2456E] transition-colors whitespace-nowrap shrink-0 min-h-[36px] cursor-pointer"
              aria-label={lang === 'en' ? 'Switch to Urdu' : 'Switch to English'}
            >
              {t.nav.langToggle}
            </button>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('navbar_book', waUrl)}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C2456E] text-[#FFF9F5] text-xs md:text-sm font-medium tracking-wide hover:bg-[#A6355A] transition-colors whitespace-nowrap shrink-0 shadow-[0_6px_18px_-6px_rgba(194,69,110,0.45)]"
            >
              <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.8} />
              <span>{t.nav.bookWhatsapp}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#C9A24B]/35 text-[#2C3B33] hover:bg-[#FBE4EA]/60 transition-colors cursor-pointer"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden overflow-hidden border-t border-[#C9A24B]/20 bg-[#FFF9F5]/98 backdrop-blur-md"
            >
              <nav
                aria-label="Mobile navigation"
                className="max-w-[1320px] mx-auto px-5 py-5 flex flex-col gap-3"
              >
                {navLinks.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className="py-2.5 text-base font-medium text-[#2C3B33] hover:text-[#C2456E] border-b border-[#F3B6C8]/25 transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    trackWhatsAppClick('mobile_menu_book', waUrl);
                    setMobileOpen(false);
                  }}
                  className="mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#C2456E] text-[#FFF9F5] text-sm font-medium"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.nav.bookWhatsapp}</span>
                </a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
