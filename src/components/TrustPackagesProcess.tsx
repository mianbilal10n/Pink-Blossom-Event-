import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Check, MessageCircle } from 'lucide-react';
import { Lang, TranslationContent } from '../config/translations';
import { buildWhatsAppUrl, trackWhatsAppClick } from '../config/siteConfig';
import { MagneticButton } from './LuxuryPrimitives';

/**
 * Section 10: Why Choose Us — Deep Forest Green Contrast Section
 */
export function WhyChooseUsSection({ t, lang }: { t: TranslationContent; lang: Lang }) {
  return (
    <section className="py-20 sm:py-28 bg-[#2C3B33] text-[#FFF9F5] relative overflow-hidden">
      {/* Subtle botanical ambient radial */}
      <div
        aria-hidden="true"
        className="absolute -top-24 -end-24 w-96 h-96 rounded-full bg-[#F3B6C8]/8 blur-3xl pointer-events-none"
      />
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-14">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-[11px] uppercase tracking-[0.26em] text-[#F3B6C8] font-medium">
                {t.whyUs.sectionNum}
              </span>
              <span className="text-[#C9A24B]" aria-hidden="true">·</span>
              <span className="text-[11px] uppercase tracking-[0.26em] text-[#FBE4EA]/75">
                {t.whyUs.kicker}
              </span>
            </div>
            <h2
              className={`font-serif-display font-normal text-balance ${
                lang === 'ur' ? 'font-urdu text-3xl sm:text-5xl' : 'text-4xl sm:text-5xl lg:text-6xl'
              }`}
            >
              {t.whyUs.heading}{' '}
              <span className="italic text-[#F3B6C8]">{t.whyUs.headingAccent}</span>
            </h2>
          </div>

          <div className="lg:col-span-6 lg:pt-8">
            <p className="text-[#FFF9F5]/80 text-base sm:text-lg font-light leading-relaxed max-w-xl">
              {t.whyUs.intro}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.whyUs.points.map((pt, idx) => (
            <motion.article
              key={pt.num}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="p-7 rounded-2xl border border-[#C9A24B]/30 bg-[#FFF9F5]/[0.03] hover:border-[#F3B6C8]/60 transition-colors"
            >
              <span className="font-serif-display italic text-2xl text-[#C9A24B] block mb-4 tabular-nums">
                {pt.num}
              </span>
              <h3 className="font-serif-display text-2xl text-[#FFF9F5] mb-3">{pt.title}</h3>
              <p className="text-sm text-[#FFF9F5]/75 leading-relaxed font-light">{pt.body}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Section 11: Packages — 3 Tiers (Essential, Signature highlighted, Royal), NO Prices
 */
export function PackagesSection({ t, lang }: { t: TranslationContent; lang: Lang }) {
  return (
    <section className="py-20 sm:py-28 bg-[#FFF9F5] border-b border-[#C9A24B]/20">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="text-[11px] uppercase tracking-[0.26em] text-[#C2456E] font-medium">
              {t.packages.sectionNum}
            </span>
            <span className="text-[#C9A24B]" aria-hidden="true">·</span>
            <span className="text-[11px] uppercase tracking-[0.26em] text-[#6A5A62]">
              {t.packages.kicker}
            </span>
          </div>
          <h2
            className={`font-serif-display text-[#2C3B33] font-normal text-balance mb-4 ${
              lang === 'ur' ? 'font-urdu text-3xl sm:text-5xl' : 'text-4xl sm:text-5xl lg:text-6xl'
            }`}
          >
            {t.packages.heading}{' '}
            <span className="italic text-[#C2456E]">{t.packages.headingAccent}</span>
          </h2>
          <p className="text-[#6A5A62] text-sm sm:text-base leading-relaxed">{t.packages.intro}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
          {t.packages.tiers.map((tier) => {
            const waUrl = buildWhatsAppUrl(tier.whatsappMsg);
            const isFeatured = Boolean(tier.featured);

            return (
              <article
                key={tier.id}
                className={`rounded-3xl p-8 sm:p-9 flex flex-col justify-between transition-all duration-300 ${
                  isFeatured
                    ? 'bg-[#2C3B33] text-[#FFF9F5] border border-[#C9A24B] shadow-[0_26px_65px_-26px_rgba(44,59,51,0.38)] lg:-translate-y-2'
                    : 'bg-[#FFF9F5] text-[#2C3B33] border border-[#C9A24B]/30'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4 mb-2">
                    <h3 className="font-serif-display text-3xl sm:text-4xl">{tier.name}</h3>
                    {tier.badgeLabel && (
                      <span className="text-[11px] uppercase tracking-[0.22em] text-[#F3B6C8] font-medium">
                        {tier.badgeLabel}
                      </span>
                    )}
                  </div>
                  <p
                    className={`text-sm mb-7 pb-6 border-b ${
                      isFeatured
                        ? 'text-[#FBE4EA]/80 border-[#FFF9F5]/15'
                        : 'text-[#6A5A62] border-[#F3B6C8]/45'
                    }`}
                  >
                    {tier.subtitle}
                  </p>

                  <ul className="space-y-3.5 mb-9">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3 text-sm leading-relaxed">
                        <Check
                          className={`w-4 h-4 mt-1 shrink-0 ${
                            isFeatured ? 'text-[#F3B6C8]' : 'text-[#C2456E]'
                          }`}
                        />
                        <span className={isFeatured ? 'text-[#FFF9F5]/90' : 'text-[#2C3B33]'}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <MagneticButton
                    variant={isFeatured ? 'primary' : 'gold'}
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackWhatsAppClick(`package_${tier.id}`, waUrl)}
                    className="w-full"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{t.packages.ctaBtn}</span>
                  </MagneticButton>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/**
 * Section 12: How It Works — 4 Animated Steps Connected by a Scroll-Drawn Branch Line
 */
export function ProcessSection({ t, lang }: { t: TranslationContent; lang: Lang }) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.75', 'center 0.35'],
  });
  const branchProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      ref={sectionRef}
      className="py-20 sm:py-28 bg-[#FBE4EA]/30 border-b border-[#C9A24B]/20 relative overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-[11px] uppercase tracking-[0.26em] text-[#C2456E] font-medium">
              {t.process.sectionNum}
            </span>
            <span className="text-[#C9A24B]" aria-hidden="true">·</span>
            <span className="text-[11px] uppercase tracking-[0.26em] text-[#6A5A62]">
              {t.process.kicker}
            </span>
          </div>
          <h2
            className={`font-serif-display text-[#2C3B33] font-normal text-balance ${
              lang === 'ur' ? 'font-urdu text-3xl sm:text-5xl' : 'text-4xl sm:text-5xl lg:text-6xl'
            }`}
          >
            {t.process.heading}{' '}
            <span className="italic text-[#C2456E]">{t.process.headingAccent}</span>
          </h2>
        </div>

        <div className="relative">
          {/* Desktop Scroll-Drawn Sakura Branch Line connecting the 4 nodes */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-8 left-10 right-10 h-12 pointer-events-none"
          >
            <svg viewBox="0 0 1120 48" fill="none" className="w-full h-full">
              <motion.path
                d="M 10 24 Q 190 6, 370 24 T 740 24 T 1110 24"
                stroke="#C9A24B"
                strokeWidth="1.25"
                strokeLinecap="round"
                style={prefersReduced ? undefined : { pathLength: branchProgress }}
              />
            </svg>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {t.process.steps.map((st, idx) => (
              <motion.article
                key={st.num}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex flex-col"
              >
                <div className="w-16 h-16 rounded-full bg-[#FFF9F5] border border-[#C9A24B]/60 flex items-center justify-center mb-6 shadow-[0_8px_24px_-12px_rgba(194,69,110,0.3)]">
                  <span className="font-serif-display italic text-2xl text-[#C2456E] tabular-nums">
                    {st.num}
                  </span>
                </div>
                <h3 className="font-serif-display text-2xl text-[#2C3B33] mb-2.5">{st.title}</h3>
                <p className="text-sm text-[#6A5A62] leading-relaxed">{st.body}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
