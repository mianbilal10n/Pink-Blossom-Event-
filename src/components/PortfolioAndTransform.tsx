import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, MessageCircle, MoveHorizontal, X } from 'lucide-react';
import { Lang, TranslationContent } from '../config/translations';
import { SITE_CONFIG, SiteImageAsset, buildWhatsAppUrl, trackWhatsAppClick } from '../config/siteConfig';
import { BlossomImage } from './LuxuryPrimitives';

type PortfolioFilter = 'All' | 'Mehndi' | 'Mayoun' | 'Nikkah' | 'Walima' | 'Birthdays';

/**
 * Section 8: Portfolio — Pinned horizontal scroll strip on desktop + vertical masonry on mobile,
 * filterable categories, and keyboard-accessible fullscreen Lightbox.
 */
export function PortfolioSection({ t, lang }: { t: TranslationContent; lang: Lang }) {
  const [filter, setFilter] = useState<PortfolioFilter>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const prefersReduced = useReducedMotion();

  const filteredItems: SiteImageAsset[] =
    filter === 'All'
      ? SITE_CONFIG.images
      : SITE_CONFIG.images.filter((img) => img.category === filter);

  const pinOuterRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: pinOuterRef,
    offset: ['start start', 'end end'],
  });
  const enablePin = filteredItems.length >= 3 && !prefersReduced;
  const horizontalX = useTransform(
    scrollYProgress,
    [0, 1],
    lang === 'ur' ? ['0%', '46%'] : ['0%', '-46%']
  );

  // Lightbox keyboard navigation
  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIdx(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx, filteredItems.length]);

  const activeLightboxItem =
    lightboxIdx !== null ? filteredItems[lightboxIdx] || null : null;

  const makeSimilarWaUrl = (item: SiteImageAsset) =>
    buildWhatsAppUrl(
      lang === 'ur'
        ? `السلام علیکم! ہمیں آپ کی گیلری میں "${item.titleUr}" (${item.category}) کا سیٹ اپ بہت پسند آیا۔`
        : `Assalam-o-Alaikum Pink Blossom Event! We loved the "${item.titleEn}" (${item.category}) setup in your portfolio and would like to inquire about booking something similar.`
    );

  return (
    <section id="gallery" className="bg-[#FFF9F5] py-20 sm:py-24">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-[11px] uppercase tracking-[0.26em] text-[#C2456E] font-medium">
                {t.portfolio.sectionNum}
              </span>
              <span className="text-[#C9A24B]" aria-hidden="true">·</span>
              <span className="text-[11px] uppercase tracking-[0.26em] text-[#6A5A62]">
                {t.portfolio.kicker}
              </span>
            </div>
            <h2
              className={`font-serif-display text-[#2C3B33] font-normal text-balance ${
                lang === 'ur' ? 'font-urdu text-3xl sm:text-5xl' : 'text-4xl sm:text-5xl lg:text-6xl'
              }`}
            >
              {t.portfolio.heading}{' '}
              <span className="italic text-[#C2456E]">{t.portfolio.headingAccent}</span>
            </h2>
          </div>

          {/* Interactive Category Filters */}
          <div
            role="tablist"
            aria-label="Filter gallery by celebration type"
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl sm:rounded-full bg-[#FBE4EA]/55 border border-[#F3B6C8]/50"
          >
            {t.portfolio.filters.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setFilter(cat);
                    setLightboxIdx(null);
                  }}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                    active
                      ? 'bg-[#C2456E] text-[#FFF9F5] shadow-sm'
                      : 'text-[#6A5A62] hover:text-[#2C3B33]'
                  }`}
                >
                  {t.portfolio.filterLabels[cat]}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Desktop Pinned Horizontal Strip */}
      <div
        ref={pinOuterRef}
        className={`hidden lg:block ${enablePin ? 'h-[210vh]' : 'h-auto pb-8'}`}
      >
        <div
          className={
            enablePin
              ? 'sticky top-16 h-[calc(100vh-4rem)] flex flex-col justify-center overflow-hidden'
              : 'max-w-[1320px] mx-auto px-8'
          }
        >
          <motion.div
            style={enablePin ? { x: horizontalX } : undefined}
            className={`flex gap-8 ${enablePin ? 'ps-[max(2rem,calc((100vw-1320px)/2+2rem))] pe-16' : ''}`}
          >
            {filteredItems.map((item, idx) => (
              <article
                key={item.id}
                onClick={() => setLightboxIdx(idx)}
                className="group w-[440px] xl:w-[490px] shrink-0 cursor-pointer"
              >
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#C9A24B]/25 shadow-[0_20px_50px_-24px_rgba(44,59,51,0.22)]">
                  <BlossomImage
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full"
                    imgClassName="group-hover:scale-105 transition-transform duration-700"
                    cursorLabel="view"
                  />
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#C2456E] uppercase tracking-[0.2em]">
                      {t.portfolio.filterLabels[item.category]}
                    </p>
                    <h3 className="font-serif-display text-2xl text-[#2C3B33] mt-0.5">
                      {lang === 'ur' ? item.titleUr : item.titleEn}
                    </h3>
                  </div>
                  <a
                    href={makeSimilarWaUrl(item)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      e.stopPropagation();
                      trackWhatsAppClick(`portfolio_card_${item.id}`, makeSimilarWaUrl(item));
                    }}
                    className="text-xs font-medium text-[#6A5A62] hover:text-[#C2456E] underline underline-offset-4 whitespace-nowrap shrink-0"
                  >
                    WhatsApp
                  </a>
                </div>
              </article>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Mobile & Tablet Vertical Masonry Grid */}
      <div className="lg:hidden max-w-[1320px] mx-auto px-4 sm:px-6">
        <div className="columns-1 sm:columns-2 gap-5 space-y-5">
          {filteredItems.map((item, idx) => (
            <article
              key={item.id}
              onClick={() => setLightboxIdx(idx)}
              className="break-inside-avoid bg-[#FFF9F5] border border-[#C9A24B]/25 rounded-2xl overflow-hidden cursor-pointer"
            >
              <div className={idx % 2 === 0 ? 'aspect-[4/3]' : 'aspect-[3/4]'}>
                <BlossomImage src={item.src} alt={item.alt} className="w-full h-full" />
              </div>
              <div className="p-4">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#C2456E]">
                  {t.portfolio.filterLabels[item.category]}
                </p>
                <h3 className="font-serif-display text-xl text-[#2C3B33] mt-0.5">
                  {lang === 'ur' ? item.titleUr : item.titleEn}
                </h3>
                <p className="text-xs text-[#6A5A62] mt-1">
                  {lang === 'ur' ? item.captionUr : item.captionEn}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox with Keyboard Nav */}
      <AnimatePresence>
        {activeLightboxItem && lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={lang === 'ur' ? activeLightboxItem.titleUr : activeLightboxItem.titleEn}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-[80] bg-[#2C3B33]/94 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label={t.portfolio.closeLightbox}
              className="absolute top-5 end-5 w-11 h-11 rounded-full bg-[#FFF9F5]/12 text-[#FFF9F5] hover:bg-[#C2456E] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl w-full flex flex-col gap-5"
            >
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#1e2923]">
                <img
                  src={activeLightboxItem.src}
                  alt={activeLightboxItem.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIdx(
                          (lightboxIdx - 1 + filteredItems.length) % filteredItems.length
                        )
                      }
                      aria-label="Previous image"
                      className="absolute start-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#2C3B33]/75 text-[#FFF9F5] hover:bg-[#C2456E] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5 rtl:rotate-180" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIdx((lightboxIdx + 1) % filteredItems.length)
                      }
                      aria-label="Next image"
                      className="absolute end-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#2C3B33]/75 text-[#FFF9F5] hover:bg-[#C2456E] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5 rtl:rotate-180" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[#FFF9F5]">
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-[#F3B6C8]">
                    {t.portfolio.filterLabels[activeLightboxItem.category]} ·{' '}
                    <span className="tabular-nums">
                      {lightboxIdx + 1} / {filteredItems.length}
                    </span>
                  </p>
                  <h3 className="font-serif-display text-2xl sm:text-3xl mt-1">
                    {lang === 'ur' ? activeLightboxItem.titleUr : activeLightboxItem.titleEn}
                  </h3>
                  <p className="text-sm text-[#FFF9F5]/75 mt-1">
                    {lang === 'ur' ? activeLightboxItem.captionUr : activeLightboxItem.captionEn}
                  </p>
                </div>

                <a
                  href={makeSimilarWaUrl(activeLightboxItem)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackWhatsAppClick(
                      `lightbox_${activeLightboxItem.id}`,
                      makeSimilarWaUrl(activeLightboxItem)
                    )
                  }
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#C2456E] text-[#FFF9F5] text-sm font-medium hover:bg-[#A6355A] transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.portfolio.inquireSimilar}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/**
 * Section 9: Before / After Venue Transformation Drag Slider
 */
export function BeforeAfterSection({ t, lang }: { t: TranslationContent; lang: Lang }) {
  const [position, setPosition] = useState(52);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, rawPct));
    setPosition(clamped);
  };

  return (
    <section className="py-20 sm:py-28 bg-[#FFF9F5] border-t border-[#C9A24B]/20">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-[11px] uppercase tracking-[0.26em] text-[#C2456E] font-medium">
                {t.beforeAfter.sectionNum}
              </span>
              <span className="text-[#C9A24B]" aria-hidden="true">·</span>
              <span className="text-[11px] uppercase tracking-[0.26em] text-[#6A5A62]">
                {t.beforeAfter.kicker}
              </span>
            </div>
            <h2
              className={`font-serif-display text-[#2C3B33] font-normal text-balance ${
                lang === 'ur' ? 'font-urdu text-3xl sm:text-5xl' : 'text-4xl sm:text-5xl lg:text-6xl'
              }`}
            >
              {t.beforeAfter.heading}{' '}
              <span className="italic text-[#C2456E]">{t.beforeAfter.headingAccent}</span>
            </h2>
          </div>
          <p className="text-[#6A5A62] max-w-md text-sm sm:text-base leading-relaxed">
            {t.beforeAfter.intro}
          </p>
        </div>

        {/* Interactive Comparison Frame */}
        <div
          ref={containerRef}
          dir="ltr"
          onPointerDown={(e) => {
            draggingRef.current = true;
            (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
            updateFromClientX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (!draggingRef.current) return;
            updateFromClientX(e.clientX);
          }}
          onPointerUp={() => {
            draggingRef.current = false;
          }}
          onPointerCancel={() => {
            draggingRef.current = false;
          }}
          className="relative aspect-[16/9] max-h-[640px] w-full rounded-3xl overflow-hidden border border-[#C9A24B]/35 shadow-[0_24px_64px_-24px_rgba(44,59,51,0.22)] select-none touch-none cursor-ew-resize"
        >
          {/* Base Layer: AFTER (Decorated Venue) */}
          <img
            src={SITE_CONFIG.beforeAfter.afterSrc}
            alt={SITE_CONFIG.beforeAfter.afterAlt}
            referrerPolicy="no-referrer"
            draggable={false}
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Clipped Overlay Layer: BEFORE (Bare Venue) */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <img
              src={SITE_CONFIG.beforeAfter.beforeSrc}
              alt={SITE_CONFIG.beforeAfter.beforeAlt}
              referrerPolicy="no-referrer"
              draggable={false}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          {/* Labels */}
          <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-10 px-3.5 py-1.5 rounded-full bg-[#2C3B33]/80 backdrop-blur-sm text-[#FFF9F5] text-xs tracking-wide pointer-events-none">
            {t.beforeAfter.beforeLabel}
          </div>
          <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 px-3.5 py-1.5 rounded-full bg-[#C2456E]/90 backdrop-blur-sm text-[#FFF9F5] text-xs tracking-wide pointer-events-none">
            {t.beforeAfter.afterLabel}
          </div>

          {/* Vertical Divider Line & Accessible Slider Handle */}
          <div
            style={{ left: `${position}%` }}
            className="absolute top-0 bottom-0 w-0.5 bg-[#FFF9F5] shadow-[0_0_14px_rgba(0,0,0,0.4)] z-20 -translate-x-1/2"
          >
            <button
              type="button"
              role="slider"
              aria-label={t.beforeAfter.dragHint}
              aria-valuemin={4}
              aria-valuemax={96}
              aria-valuenow={Math.round(position)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowLeft') setPosition((p) => Math.max(4, p - 4));
                if (e.key === 'ArrowRight') setPosition((p) => Math.min(96, p + 4));
              }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#FFF9F5] border-2 border-[#C9A24B] text-[#C2456E] shadow-lg flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2456E] cursor-ew-resize"
            >
              <MoveHorizontal className="w-5 h-5" />
            </button>
          </div>
        </div>

        <p className="text-center text-xs uppercase tracking-[0.2em] text-[#6A5A62] mt-4">
          {t.beforeAfter.dragHint}
        </p>
      </div>
    </section>
  );
}
