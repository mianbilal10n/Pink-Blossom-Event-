import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, MessageCircle, Check } from 'lucide-react';
import { TranslationContent, Lang } from '../config/translations';
import { buildWhatsAppUrl, trackWhatsAppClick } from '../config/siteConfig';
import { BlossomImage, MagneticButton, TiltCard } from './LuxuryPrimitives';

/**
 * Section 5: Asymmetrical Bento Grid of Services
 */
export function ServicesSection({ t, lang }: { t: TranslationContent; lang: Lang }) {
  return (
    <section id="services" className="py-20 sm:py-28 bg-[#FFF9F5] border-t border-[#C9A24B]/18">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-[11px] uppercase tracking-[0.26em] text-[#C2456E] font-medium">
                {t.services.sectionNum}
              </span>
              <span className="text-[#C9A24B]" aria-hidden="true">·</span>
              <span className="text-[11px] uppercase tracking-[0.26em] text-[#6A5A62]">
                {t.services.kicker}
              </span>
            </div>
            <h2
              className={`font-serif-display text-[#2C3B33] font-normal text-balance ${
                lang === 'ur' ? 'font-urdu text-3xl sm:text-5xl' : 'text-4xl sm:text-5xl lg:text-6xl'
              }`}
            >
              {t.services.heading}{' '}
              <span className="italic text-[#C2456E]">{t.services.headingAccent}</span>
            </h2>
          </div>
          <p className="text-[#6A5A62] max-w-md text-sm sm:text-base leading-relaxed">
            {t.services.intro}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-7">
          {t.services.items.map((service) => {
            const waUrl = buildWhatsAppUrl(service.whatsappMsg);
            return (
              <TiltCard key={service.id} className={`${service.spanClass} h-full`}>
                <article className="group h-full flex flex-col bg-[#FFF9F5] border border-[#C9A24B]/28 rounded-2xl overflow-hidden shadow-[0_12px_36px_-22px_rgba(44,59,51,0.18)] hover:border-[#C2456E]/45 transition-colors duration-300">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <BlossomImage
                      src={service.imageSrc}
                      alt={service.imageAlt}
                      className="w-full h-full"
                      imgClassName="group-hover:scale-105 transition-transform duration-700"
                      cursorLabel="view"
                    />
                  </div>
                  <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
                    <div>
                      <div className="flex items-center gap-2.5 text-xs text-[#6A5A62] mb-2">
                        <span className="font-serif-display italic text-base text-[#C2456E] tabular-nums">
                          {service.num}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="uppercase tracking-[0.2em]">{service.subtitle}</span>
                      </div>
                      <h3 className="font-serif-display text-2xl sm:text-[1.75rem] text-[#2C3B33] mb-2.5">
                        {service.title}
                      </h3>
                      <p className="text-sm text-[#6A5A62] leading-relaxed mb-5">
                        {service.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#F3B6C8]/35 flex items-center justify-between">
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackWhatsAppClick(`service_${service.id}`, waUrl)}
                        className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#C2456E] hover:text-[#2C3B33] transition-colors"
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                        <span>{t.services.inquireLabel}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    </div>
                  </div>
                </article>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/**
 * Section 6: Signature Styles (Desktop Tabbed Gallery -> Stacked List on Mobile)
 */
export function SignatureStylesSection({ t, lang }: { t: TranslationContent; lang: Lang }) {
  const [activeId, setActiveId] = useState(t.styles.items[0].id);
  const activeStyle = t.styles.items.find((s) => s.id === activeId) || t.styles.items[0];

  const makeStyleWaUrl = (styleName: string) =>
    buildWhatsAppUrl(
      lang === 'ur'
        ? `السلام علیکم! ہمیں "${styleName}" اسٹائل تھیم میں دلچسپی ہے۔`
        : `Assalam-o-Alaikum! We love the "${styleName}" signature style and would like to discuss it for our event.`
    );

  return (
    <section className="py-20 sm:py-28 bg-[#FBE4EA]/38 border-y border-[#C9A24B]/20">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-[11px] uppercase tracking-[0.26em] text-[#C2456E] font-medium">
              {t.styles.sectionNum}
            </span>
            <span className="text-[#C9A24B]" aria-hidden="true">·</span>
            <span className="text-[11px] uppercase tracking-[0.26em] text-[#6A5A62]">
              {t.styles.kicker}
            </span>
          </div>
          <h2
            className={`font-serif-display text-[#2C3B33] font-normal text-balance mb-4 ${
              lang === 'ur' ? 'font-urdu text-3xl sm:text-5xl' : 'text-4xl sm:text-5xl lg:text-6xl'
            }`}
          >
            {t.styles.heading}{' '}
            <span className="italic text-[#C2456E]">{t.styles.headingAccent}</span>
          </h2>
          <p className="text-[#6A5A62] text-sm sm:text-base leading-relaxed">{t.styles.intro}</p>
        </div>

        {/* Desktop Tabbed Gallery */}
        <div className="hidden lg:block">
          <div
            role="tablist"
            aria-label="Signature wedding decoration styles"
            className="flex items-center gap-2 p-1.5 rounded-full bg-[#FFF9F5] border border-[#C9A24B]/28 w-fit mb-10"
          >
            {t.styles.items.map((style) => {
              const isSelected = style.id === activeId;
              return (
                <button
                  key={style.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(style.id)}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-[#C2456E] text-[#FFF9F5] shadow-sm'
                      : 'text-[#6A5A62] hover:text-[#2C3B33]'
                  }`}
                >
                  {style.name}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeStyle.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-12 gap-10 items-stretch bg-[#FFF9F5] border border-[#C9A24B]/28 rounded-3xl p-8"
            >
              <div className="col-span-7 relative rounded-2xl overflow-hidden min-h-[430px]">
                <BlossomImage
                  src={activeStyle.imageSrc}
                  alt={activeStyle.imageAlt}
                  className="w-full h-full"
                  cursorLabel="view"
                />
              </div>

              <div className="col-span-5 flex flex-col justify-between py-2">
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-[#C2456E] mb-2">
                    {activeStyle.tagline}
                  </p>
                  <h3 className="font-serif-display text-4xl text-[#2C3B33] mb-4">
                    {activeStyle.name}
                  </h3>
                  <p className="text-[#6A5A62] text-sm sm:text-base leading-relaxed mb-7">
                    {activeStyle.description}
                  </p>

                  {/* Palette Swatches */}
                  <div className="flex flex-wrap items-center gap-4 mb-7 pb-6 border-b border-[#F3B6C8]/40">
                    {activeStyle.palette.map((sw) => (
                      <div key={sw.label} className="flex items-center gap-2">
                        <span
                          className="w-5 h-5 rounded-full border border-[#2C3B33]/15 shrink-0"
                          style={{ backgroundColor: sw.hex }}
                          aria-hidden="true"
                        />
                        <span className="text-xs text-[#6A5A62]">{sw.label}</span>
                      </div>
                    ))}
                  </div>

                  {/* Signature Elements */}
                  <ul className="space-y-2.5 mb-8">
                    {activeStyle.details.map((det) => (
                      <li key={det} className="flex items-start gap-2.5 text-sm text-[#2C3B33]">
                        <Check className="w-4 h-4 text-[#C2456E] mt-0.5 shrink-0" />
                        <span>{det}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <MagneticButton
                    variant="primary"
                    href={makeStyleWaUrl(activeStyle.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackWhatsAppClick(`style_${activeStyle.id}`, makeStyleWaUrl(activeStyle.name))
                    }
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{t.styles.ctaLabel}</span>
                  </MagneticButton>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Mobile Stacked List */}
        <div className="lg:hidden space-y-6">
          {t.styles.items.map((style) => (
            <article
              key={style.id}
              className="bg-[#FFF9F5] border border-[#C9A24B]/28 rounded-2xl overflow-hidden"
            >
              <div className="aspect-[16/10]">
                <BlossomImage src={style.imageSrc} alt={style.imageAlt} className="w-full h-full" />
              </div>
              <div className="p-5 sm:p-6">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#C2456E] mb-1.5">
                  {style.tagline}
                </p>
                <h3 className="font-serif-display text-2xl text-[#2C3B33] mb-2">{style.name}</h3>
                <p className="text-sm text-[#6A5A62] leading-relaxed mb-4">{style.description}</p>
                <div className="flex flex-wrap gap-3 mb-5">
                  {style.palette.map((sw) => (
                    <div key={sw.label} className="flex items-center gap-1.5">
                      <span
                        className="w-4 h-4 rounded-full border border-[#2C3B33]/15"
                        style={{ backgroundColor: sw.hex }}
                        aria-hidden="true"
                      />
                      <span className="text-xs text-[#6A5A62]">{sw.label}</span>
                    </div>
                  ))}
                </div>
                <a
                  href={makeStyleWaUrl(style.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackWhatsAppClick(`mobile_style_${style.id}`, makeStyleWaUrl(style.name))
                  }
                  className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-full bg-[#C2456E] text-[#FFF9F5] text-sm font-medium"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.styles.ctaLabel}</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
