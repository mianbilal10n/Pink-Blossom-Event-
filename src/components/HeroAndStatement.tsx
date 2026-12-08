import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, AnimatePresence, MotionValue } from 'motion/react';
import { ArrowDown, MessageCircle, Sparkles } from 'lucide-react';
import { TranslationContent, Lang } from '../config/translations';
import { SITE_CONFIG, buildWhatsAppUrl, trackWhatsAppClick } from '../config/siteConfig';
import { BrandLogo } from './BrandLogo';
import {
  BlossomImage,
  BotanicalBranchLine,
  DriftingPetals,
  MagneticButton,
} from './LuxuryPrimitives';

const HERO_SLIDES = [
  {
    src: '/src/assets/images/hero_blossom_stage_1796748993229.jpg',
    alt: 'Grand Pakistani wedding stage framed by cascading blush pink cherry blossom trees and warm candlelight',
  },
  {
    src: '/src/assets/images/decorated_venue_after_1796748994924.jpg',
    alt: 'Luxury banquet hall ceiling canopy with pink sakura blossoms and crystal chandeliers',
  },
  {
    src: '/src/assets/images/walima_candlelit_banquet_1796748993930.jpg',
    alt: 'Candlelit Walima reception table with tall cherry blossom arrangements and gold tableware',
  },
];

interface HeroProps {
  t: TranslationContent;
  lang: Lang;
  onPlanClick: () => void;
}

export function HeroSection({ t, lang, onPlanClick }: HeroProps) {
  const prefersReduced = useReducedMotion();
  const [slideIdx, setSlideIdx] = useState(0);
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  useEffect(() => {
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6200);
    return () => window.clearInterval(timer);
  }, [prefersReduced]);

  const prefixWords = t.hero.headlinePrefix.split(' ');
  const waUrl = buildWhatsAppUrl(t.hero.ctaWhatsappMsg);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative min-h-[94vh] lg:min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-[#2C3B33]"
    >
      {/* Layered parallax + slow crossfade between 3 floral setup images */}
      <motion.div
        style={{ y: prefersReduced ? 0 : bgY }}
        className="absolute inset-0 scale-105"
        aria-hidden="true"
      >
        <AnimatePresence mode="sync">
          <motion.img
            key={HERO_SLIDES[slideIdx].src}
            src={HERO_SLIDES[slideIdx].src}
            alt={HERO_SLIDES[slideIdx].alt}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.6, ease: 'easeInOut' }}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>
        {/* Measured luxury contrast scrim */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#2C3B33]/70 via-[#2C3B33]/52 to-[#2C3B33]/88" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2C3B33]/72 via-[#2C3B33]/35 to-transparent" />
      </motion.div>

      <DriftingPetals />

      <motion.div
        style={{ opacity: prefersReduced ? 1 : contentOpacity }}
        className="relative z-20 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 w-full"
      >
        <div className="max-w-3xl">
          {/* Luminous Brand Emblem Lockup */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-7 inline-block"
          >
            <BrandLogo variant="dark" withGlow />
          </motion.div>

          {/* Wide-spaced Rose Label */}
          <p className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[#F3B6C8] font-medium mb-4">
            {t.hero.kicker}
          </p>

          {/* Split-text Word-by-Word Reveal Headline */}
          <h1
            className={`font-serif-display text-[#FFF9F5] font-normal leading-[1.06] tracking-tight text-balance mb-5 ${
              lang === 'ur'
                ? 'font-urdu text-4xl sm:text-5xl lg:text-6xl leading-[1.6]'
                : 'text-5xl sm:text-6xl lg:text-[4.65rem]'
            }`}
          >
            {prefixWords.map((word, idx) => (
              <span key={idx} className="inline-block overflow-hidden align-bottom me-3">
                <motion.span
                  initial={prefersReduced ? { y: 0, opacity: 1 } : { y: '100%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.12 + idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              </span>
            ))}
            <span className="inline-block overflow-hidden align-bottom">
              <motion.span
                initial={prefersReduced ? { y: 0, opacity: 1 } : { y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.75,
                  delay: 0.12 + prefixWords.length * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="inline-block italic text-[#F3B6C8]"
              >
                {t.hero.headlineAccent}
              </motion.span>
            </span>
          </h1>

          {/* Urdu Accent Subline */}
          <motion.p
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.48 }}
            dir="rtl"
            className="font-urdu text-lg sm:text-2xl text-[#FBE4EA]/95 mb-5"
          >
            {t.hero.urduSubline}
          </motion.p>

          {/* Editorial Intro */}
          <motion.p
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.58 }}
            className="text-base sm:text-lg text-[#FFF9F5]/85 font-light max-w-xl leading-relaxed mb-9"
          >
            {t.hero.intro}
          </motion.p>

          {/* Dual CTAs */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.68 }}
            className="flex flex-wrap items-center gap-4"
          >
            <MagneticButton variant="primary" onClick={onPlanClick}>
              <Sparkles className="w-4 h-4" strokeWidth={1.7} />
              <span>{t.hero.ctaPlan}</span>
            </MagneticButton>

            <MagneticButton
              variant="outlineLight"
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('hero_chat', waUrl)}
            >
              <MessageCircle className="w-4 h-4" strokeWidth={1.7} />
              <span>{t.hero.ctaWhatsapp}</span>
            </MagneticButton>
          </motion.div>
        </div>

        {/* Slide Indicator Dots + Scroll Cue */}
        <div className="mt-14 pt-6 border-t border-[#FFF9F5]/15 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onPlanClick}
            className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.24em] text-[#FBE4EA]/85 hover:text-[#FFF9F5] transition-colors cursor-pointer"
          >
            <motion.span
              animate={prefersReduced ? undefined : { y: [0, 5, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown className="w-4 h-4 text-[#F3B6C8]" />
            </motion.span>
            <span>{t.hero.scrollCue}</span>
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label="Hero showcase slides">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.src}
                type="button"
                onClick={() => setSlideIdx(idx)}
                aria-label={`View showcase slide ${idx + 1}`}
                aria-selected={slideIdx === idx}
                className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
                  slideIdx === idx ? 'w-8 bg-[#F3B6C8]' : 'w-2.5 bg-[#FFF9F5]/35 hover:bg-[#FFF9F5]/65'
                }`}
              />
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/**
 * Section 3: Infinite Slow Marquee of Event Types in Large Outlined Italic Type
 */
export function MarqueeStrip({ t }: { t: TranslationContent }) {
  const repeated = [...t.marqueeItems, ...t.marqueeItems, ...t.marqueeItems];

  return (
    <div
      className="relative py-7 sm:py-9 bg-[#FFF9F5] border-y border-[#C9A24B]/22 overflow-hidden select-none"
      aria-label="Event specialties"
    >
      <div className="animate-marquee items-center">
        {repeated.map((label, idx) => (
          <div key={idx} className="inline-flex items-center shrink-0">
            <span className="font-serif-display italic text-3xl sm:text-5xl lg:text-[3.4rem] tracking-tight text-stroke-rose px-6 sm:px-9">
              {label}
            </span>
            <span className="text-[#C9A24B] text-sm" aria-hidden="true">
              ✦
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ScrollHighlightWord({
  word,
  index,
  total,
  progress,
  isUrdu,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  isUrdu: boolean;
}) {
  const start = (index / total) * 0.78;
  const end = Math.min(1, start + 0.16);
  const opacity = useTransform(progress, [start, end], [0.24, 1]);

  return (
    <motion.span
      style={{ opacity }}
      className={`inline-block transition-colors ${isUrdu ? 'ms-2' : 'me-[0.28em]'}`}
    >
      {word}
    </motion.span>
  );
}

/**
 * Section 4: Brand Statement with Progressive Word Highlighting + Arch-Masked Image
 */
export function BrandStatementSection({ t, lang }: { t: TranslationContent; lang: Lang }) {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'center 0.35'],
  });
  const archY = useTransform(scrollYProgress, [0, 1], [32, -24]);

  const words = t.statement.paragraph.split(' ');
  const { foundedYear, yearsExperience, eventsDelivered } = SITE_CONFIG.optionalStats;
  const stats = [
    foundedYear ? { label: t.statement.statsLabels.founded, val: foundedYear } : null,
    yearsExperience ? { label: t.statement.statsLabels.experience, val: yearsExperience } : null,
    eventsDelivered ? { label: t.statement.statsLabels.events, val: eventsDelivered } : null,
  ].filter(Boolean) as { label: string; val: string }[];

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative py-20 sm:py-28 lg:py-32 bg-[#FFF9F5] watercolor-blush"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Progressive Paragraph */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4 mb-5">
              <span className="text-[11px] uppercase tracking-[0.26em] text-[#C2456E] font-medium">
                {t.statement.sectionNum}
              </span>
              <span className="h-px w-10 bg-[#C9A24B]/50" aria-hidden="true" />
              <span className="text-[11px] uppercase tracking-[0.26em] text-[#6A5A62]">
                {t.statement.kicker}
              </span>
            </div>

            <p
              className={`font-serif-display text-[#2C3B33] text-balance ${
                lang === 'ur'
                  ? 'font-urdu text-2xl sm:text-3xl lg:text-4xl leading-[2.1]'
                  : 'text-3xl sm:text-4xl lg:text-[2.85rem] leading-[1.24] tracking-tight'
              }`}
            >
              {prefersReduced
                ? t.statement.paragraph
                : words.map((word, idx) => (
                    <ScrollHighlightWord
                      key={idx}
                      word={word}
                      index={idx}
                      total={words.length}
                      progress={scrollYProgress}
                      isUrdu={lang === 'ur'}
                    />
                  ))}
            </p>

            <BotanicalBranchLine className="w-56 mt-8 opacity-85" />

            {/* Optional Stats — Strictly Hidden Unless Owner Fills Them In */}
            {stats.length > 0 && (
              <div className="mt-10 pt-8 border-t border-[#C9A24B]/25 grid grid-cols-2 sm:grid-cols-3 gap-6">
                {stats.map((st) => (
                  <div key={st.label}>
                    <p className="font-serif-display text-3xl sm:text-4xl text-[#C2456E] tabular-nums">
                      {st.val}
                    </p>
                    <p className="text-xs uppercase tracking-[0.2em] text-[#6A5A62] mt-1">
                      {st.label}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Arch-Masked Parallax Portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              style={{ y: prefersReduced ? 0 : archY }}
              className="relative w-full max-w-[420px]"
            >
              {/* Gold hairline arch offset border */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 translate-x-2.5 translate-y-2.5 arch-mask border border-[#C9A24B]/50 pointer-events-none"
              />
              <div className="relative arch-mask overflow-hidden shadow-[0_24px_60px_-20px_rgba(44,59,51,0.2)] aspect-[3/4]">
                <BlossomImage
                  src="/src/assets/images/nikkah_garden_floral_1796748993298.jpg"
                  alt="Intimate garden Nikkah ceremony pavilion styled by Pink Blossom Event in Faisalabad"
                  className="w-full h-full"
                  cursorLabel="view"
                />
              </div>
              <p className="mt-4 text-xs tracking-[0.18em] uppercase text-[#6A5A62] text-center">
                {t.statement.imageCaption}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
