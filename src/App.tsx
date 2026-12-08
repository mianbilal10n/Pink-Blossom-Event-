import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'motion/react';
import { Lang, TRANSLATIONS } from './config/translations';
import { CustomCursor } from './components/LuxuryPrimitives';
import { Navbar } from './components/Navbar';
import {
  BrandStatementSection,
  HeroSection,
  MarqueeStrip,
} from './components/HeroAndStatement';
import {
  ServicesSection,
  SignatureStylesSection,
} from './components/ServicesAndStyles';
import { EventPlannerSection } from './components/EventPlanner';
import {
  BeforeAfterSection,
  PortfolioSection,
} from './components/PortfolioAndTransform';
import {
  PackagesSection,
  ProcessSection,
  WhyChooseUsSection,
} from './components/TrustPackagesProcess';
import {
  ContactLocationSection,
  FaqSection,
  FooterSection,
  InstagramStrip,
  TestimonialsSection,
} from './components/ReviewsFaqContactFooter';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

const LANG_STORAGE_KEY = 'pb_lang';

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    if (typeof window === 'undefined') return 'en';
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    return saved === 'ur' ? 'ur' : 'en';
  });

  const lenisRef = useRef<Lenis | null>(null);
  const t = TRANSLATIONS[lang];

  // Persist language & apply RTL direction cleanly on <html>
  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    document.documentElement.dir = t.dir;
    document.documentElement.lang = lang;
  }, [lang, t.dir]);

  // Lenis-style smooth scrolling while preserving native body scroll
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (x) => Math.min(1, 1.001 - Math.pow(2, -10 * x)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleToggleLang = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'ur' : 'en'));
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -64 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div
        dir={t.dir}
        className="min-h-screen bg-[#FFF9F5] text-[#2C3B33] paper-grain relative"
      >
        <CustomCursor />

        <Navbar
          t={t}
          lang={lang}
          onToggleLang={handleToggleLang}
          onScrollToSection={scrollToSection}
        />

        <main>
          {/* 2. Cinematic Hero */}
          <HeroSection
            t={t}
            lang={lang}
            onPlanClick={() => scrollToSection('planner')}
          />

          {/* 3. Marquee Strip */}
          <MarqueeStrip t={t} />

          {/* 4. Brand Statement */}
          <BrandStatementSection t={t} lang={lang} />

          {/* 5. Services Bento Grid */}
          <ServicesSection t={t} lang={lang} />

          {/* 6. Signature Styles */}
          <SignatureStylesSection t={t} lang={lang} />

          {/* 7. Plan My Event Inline 5-Step Planner */}
          <EventPlannerSection t={t} lang={lang} />

          {/* 8. Portfolio (Pinned Horizontal Strip on Desktop / Masonry on Mobile + Lightbox) */}
          <PortfolioSection t={t} lang={lang} />

          {/* 9. Before / After Transformation Slider */}
          <BeforeAfterSection t={t} lang={lang} />

          {/* 10. Why Choose Us */}
          <WhyChooseUsSection t={t} lang={lang} />

          {/* 11. Packages (No Prices) */}
          <PackagesSection t={t} lang={lang} />

          {/* 12. How It Works (Scroll-Drawn Branch Line) */}
          <ProcessSection t={t} lang={lang} />

          {/* 13. Testimonials */}
          <TestimonialsSection t={t} lang={lang} />

          {/* Optional Instagram Strip (hidden unless handle is set in config) */}
          <InstagramStrip t={t} />

          {/* 14. FAQ Accordion */}
          <FaqSection t={t} lang={lang} />

          {/* 15. Contact + Location + QR + Embedded Map */}
          <ContactLocationSection t={t} lang={lang} />
        </main>

        {/* 16. Deep Forest Footer */}
        <FooterSection t={t} onScrollToSection={scrollToSection} />

        {/* Persistent Floating WhatsApp Conversion System */}
        <FloatingWhatsApp t={t} />
      </div>
    </MotionConfig>
  );
}
