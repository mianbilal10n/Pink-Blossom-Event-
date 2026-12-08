import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  Instagram,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Quote,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { Lang, TranslationContent } from '../config/translations';
import {
  SITE_CONFIG,
  buildMapsDirectionsUrl,
  buildMapsEmbedUrl,
  buildTelUrl,
  buildWhatsAppUrl,
  trackWhatsAppClick,
} from '../config/siteConfig';
import { BrandLogo } from './BrandLogo';
import { BlossomImage, MagneticButton } from './LuxuryPrimitives';

/**
 * Section 13: Testimonials Large-Quote Carousel (Editable Placeholders)
 */
export function TestimonialsSection({ t, lang }: { t: TranslationContent; lang: Lang }) {
  const [idx, setIdx] = useState(0);
  const items = t.testimonials.items;
  const active = items[idx];

  return (
    <section id="reviews" className="py-20 sm:py-28 bg-[#FFF9F5] border-b border-[#C9A24B]/20">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-[11px] uppercase tracking-[0.26em] text-[#C2456E] font-medium">
                {t.testimonials.sectionNum}
              </span>
              <span className="text-[#C9A24B]" aria-hidden="true">·</span>
              <span className="text-[11px] uppercase tracking-[0.26em] text-[#6A5A62]">
                {t.testimonials.kicker}
              </span>
            </div>
            <h2
              className={`font-serif-display text-[#2C3B33] font-normal text-balance ${
                lang === 'ur' ? 'font-urdu text-3xl sm:text-5xl' : 'text-4xl sm:text-5xl lg:text-6xl'
              }`}
            >
              {t.testimonials.heading}{' '}
              <span className="italic text-[#C2456E]">{t.testimonials.headingAccent}</span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIdx((prev) => (prev - 1 + items.length) % items.length)}
              aria-label="Previous client review"
              className="w-11 h-11 rounded-full border border-[#C9A24B]/45 flex items-center justify-center text-[#2C3B33] hover:border-[#C2456E] hover:text-[#C2456E] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5 rtl:rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => setIdx((prev) => (prev + 1) % items.length)}
              aria-label="Next client review"
              className="w-11 h-11 rounded-full border border-[#C9A24B]/45 flex items-center justify-center text-[#2C3B33] hover:border-[#C2456E] hover:text-[#C2456E] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5 rtl:rotate-180" />
            </button>
          </div>
        </div>

        <div className="bg-[#FBE4EA]/40 border border-[#F3B6C8]/55 rounded-3xl p-8 sm:p-14 relative overflow-hidden">
          <Quote
            className="w-10 h-10 text-[#C9A24B]/60 mb-6"
            strokeWidth={1.2}
            aria-hidden="true"
          />

          <AnimatePresence mode="wait">
            <motion.blockquote
              key={idx}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="max-w-4xl"
            >
              <p className="font-serif-display italic text-2xl sm:text-4xl lg:text-[2.65rem] text-[#2C3B33] leading-[1.3] mb-8">
                &ldquo;{active.quote}&rdquo;
              </p>
              <footer className="flex flex-wrap items-center gap-3 text-sm text-[#6A5A62]">
                <span className="font-medium text-[#2C3B33]">{active.author}</span>
                <span aria-hidden="true">·</span>
                <span>{active.event}</span>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/**
 * Optional Instagram Strip:
 * Hidden automatically if SITE_CONFIG.instagramHandle is empty.
 */
export function InstagramStrip({ t }: { t: TranslationContent }) {
  if (!SITE_CONFIG.instagramHandle.trim()) return null;

  const tiles = SITE_CONFIG.images.slice(0, 4);
  const igUrl =
    SITE_CONFIG.instagramUrl || `https://instagram.com/${SITE_CONFIG.instagramHandle.replace('@', '')}`;

  return (
    <section className="py-16 bg-[#FFF9F5] border-b border-[#C9A24B]/20">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#C2456E]">
              {t.instagram.kicker}
            </p>
            <h3 className="font-serif-display text-3xl text-[#2C3B33] mt-1">
              {t.instagram.heading}
            </h3>
          </div>
          <a
            href={igUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#C9A24B]/45 text-sm text-[#2C3B33] hover:border-[#C2456E] hover:text-[#C2456E] transition-colors"
          >
            <Instagram className="w-4 h-4" />
            <span>@{SITE_CONFIG.instagramHandle.replace('@', '')}</span>
          </a>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {tiles.map((tile) => (
            <a
              key={tile.id}
              href={igUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="aspect-square rounded-2xl overflow-hidden border border-[#C9A24B]/25 group"
            >
              <BlossomImage
                src={tile.src}
                alt={tile.alt}
                className="w-full h-full"
                imgClassName="group-hover:scale-105 transition-transform duration-500"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Section 14: FAQ Accordion
 */
export function FaqSection({ t, lang }: { t: TranslationContent; lang: Lang }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-20 sm:py-28 bg-[#FFF9F5] border-b border-[#C9A24B]/20">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-[11px] uppercase tracking-[0.26em] text-[#C2456E] font-medium">
                {t.faq.sectionNum}
              </span>
              <span className="text-[#C9A24B]" aria-hidden="true">·</span>
              <span className="text-[11px] uppercase tracking-[0.26em] text-[#6A5A62]">
                {t.faq.kicker}
              </span>
            </div>
            <h2
              className={`font-serif-display text-[#2C3B33] font-normal text-balance ${
                lang === 'ur' ? 'font-urdu text-3xl sm:text-5xl' : 'text-4xl sm:text-5xl'
              }`}
            >
              {t.faq.heading}{' '}
              <span className="italic text-[#C2456E]">{t.faq.headingAccent}</span>
            </h2>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#C9A24B]/25 border-y border-[#C9A24B]/25">
            {t.faq.items.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={item.q} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-start py-1 cursor-pointer group"
                  >
                    <span className="font-serif-display text-xl sm:text-2xl text-[#2C3B33] group-hover:text-[#C2456E] transition-colors">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#C2456E] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3 pb-2 text-sm sm:text-base text-[#6A5A62] leading-relaxed max-w-2xl">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Section 15: Contact + Location (Copy Number Toast, QR Code desktop-only, Embedded Google Map)
 */
export function ContactLocationSection({ t, lang }: { t: TranslationContent; lang: Lang }) {
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (label: string) => {
    setToastMsg(label);
    window.setTimeout(() => setToastMsg(null), 2600);
  };

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(t.contact.copiedToast);
    } catch {
      showToast(t.contact.copiedToast);
    }
  };

  const waUrl = buildWhatsAppUrl(t.floatingWa.defaultMessage);
  const telUrl = buildTelUrl();
  const directionsUrl = buildMapsDirectionsUrl();
  const mapEmbedUrl = buildMapsEmbedUrl();

  return (
    <section id="contact" className="py-20 sm:py-28 bg-[#FFF9F5] relative">
      {/* Subtle Copy Toast */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[75] px-5 py-2.5 rounded-full bg-[#2C3B33] text-[#FFF9F5] text-xs sm:text-sm font-medium shadow-lg inline-flex items-center gap-2"
          >
            <Check className="w-4 h-4 text-[#F3B6C8]" />
            <span>{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-[11px] uppercase tracking-[0.26em] text-[#C2456E] font-medium">
              {t.contact.sectionNum}
            </span>
            <span className="text-[#C9A24B]" aria-hidden="true">·</span>
            <span className="text-[11px] uppercase tracking-[0.26em] text-[#6A5A62]">
              {t.contact.kicker}
            </span>
          </div>
          <h2
            className={`font-serif-display text-[#2C3B33] font-normal text-balance mb-4 ${
              lang === 'ur' ? 'font-urdu text-3xl sm:text-5xl' : 'text-4xl sm:text-5xl lg:text-6xl'
            }`}
          >
            {t.contact.heading}{' '}
            <span className="italic text-[#C2456E]">{t.contact.headingAccent}</span>
          </h2>
          <p className="text-[#6A5A62] text-sm sm:text-base leading-relaxed">{t.contact.intro}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Card: Direct Line + QR Code (hidden on mobile) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6 bg-[#FBE4EA]/45 border border-[#C9A24B]/30 rounded-3xl p-7 sm:p-9">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#C2456E] font-medium mb-2">
                {t.contact.whatsappTitle}
              </p>
              <p
                dir="ltr"
                className="font-serif-display text-3xl sm:text-4xl text-[#2C3B33] tabular-nums mb-6"
              >
                {SITE_CONFIG.whatsappNumber}
              </p>

              <div className="flex flex-wrap gap-3 mb-7">
                <button
                  type="button"
                  onClick={() => handleCopy(SITE_CONFIG.whatsappNumber)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#FFF9F5] border border-[#C9A24B]/45 text-xs sm:text-sm font-medium text-[#2C3B33] hover:border-[#C2456E] transition-colors cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5 text-[#C2456E]" />
                  <span>{t.contact.copyNumber}</span>
                </button>

                <a
                  href={telUrl}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#FFF9F5] border border-[#C9A24B]/45 text-xs sm:text-sm font-medium text-[#2C3B33] hover:border-[#C2456E] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#C2456E]" />
                  <span>{t.contact.callNow}</span>
                </a>
              </div>

              <MagneticButton
                variant="primary"
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick('contact_section_chat', waUrl)}
                className="w-full"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.contact.chatWhatsapp}</span>
              </MagneticButton>
            </div>

            {/* QR Code Block — Hidden on Mobile per specification */}
            <div className="hidden md:flex items-center gap-5 pt-6 border-t border-[#C9A24B]/25">
              <div className="p-3 bg-[#FFF9F5] rounded-2xl border border-[#C9A24B]/35 shrink-0">
                <QRCodeSVG
                  value={waUrl}
                  size={104}
                  bgColor="#FFF9F5"
                  fgColor="#2C3B33"
                  level="M"
                />
              </div>
              <div>
                <h3 className="font-serif-display text-xl text-[#2C3B33] mb-1">
                  {t.contact.qrTitle}
                </h3>
                <p className="text-xs text-[#6A5A62] leading-relaxed">{t.contact.qrSubtitle}</p>
              </div>
            </div>
          </div>

          {/* Right Card: Address, Copy Address, Get Directions & Embedded Map */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-[#FFF9F5] border border-[#C9A24B]/30 rounded-3xl overflow-hidden">
            <div className="p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-5 border-b border-[#C9A24B]/20">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#C2456E] font-medium mb-1.5">
                  {t.contact.findUsTitle}
                </p>
                <p className="font-serif-display text-2xl sm:text-3xl text-[#2C3B33]">
                  {SITE_CONFIG.address}
                </p>
                <p className="text-xs text-[#6A5A62] mt-1 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#C9A24B]" />
                  <span>
                    {SITE_CONFIG.city} · Plus Code: {SITE_CONFIG.plusCode}
                  </span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(`${SITE_CONFIG.address}, ${SITE_CONFIG.city} (${SITE_CONFIG.plusCode})`)
                  }
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#C9A24B]/45 text-xs font-medium text-[#2C3B33] hover:border-[#C2456E] transition-colors cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5 text-[#C2456E]" />
                  <span>{t.contact.copyAddress}</span>
                </button>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#2C3B33] text-[#FFF9F5] text-xs font-medium hover:bg-[#C2456E] transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>{t.contact.getDirections}</span>
                </a>
              </div>
            </div>

            <div className="relative h-72 sm:h-80 w-full bg-[#FBE4EA]/35">
              <iframe
                title="Pink Blossom Event Location Map in Faisalabad"
                src={mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Section 16: Footer — Deep Forest Green with Giant Outlined Wordmark Framed by Blossom Branch Line-Art
 */
export function FooterSection({
  t,
  onScrollToSection,
}: {
  t: TranslationContent;
  onScrollToSection: (id: string) => void;
}) {
  const navLinks = [
    { id: 'about', label: t.nav.about },
    { id: 'services', label: t.nav.services },
    { id: 'planner', label: t.nav.planner },
    { id: 'gallery', label: t.nav.gallery },
    { id: 'reviews', label: t.nav.reviews },
    { id: 'contact', label: t.nav.contact },
  ];

  return (
    <footer className="bg-[#2C3B33] text-[#FFF9F5] pt-16 sm:pt-20 pb-10 overflow-hidden relative">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[#FFF9F5]/14">
          <div className="md:col-span-5">
            <BrandLogo variant="dark" />
            <p
              dir="rtl"
              className="font-urdu text-xl sm:text-2xl text-[#FBE4EA]/90 mt-6 leading-loose"
            >
              {t.footer.urduBlessing}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#F3B6C8] mb-4">
              {t.footer.quickLinksTitle}
            </p>
            <ul className="space-y-2.5 text-sm text-[#FFF9F5]/80">
              {navLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onScrollToSection(item.id);
                    }}
                    className="hover:text-[#F3B6C8] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#F3B6C8] mb-4">
              {t.footer.visitTitle}
            </p>
            <p className="text-sm text-[#FFF9F5]/85 leading-relaxed">
              {SITE_CONFIG.address}
              <br />
              {SITE_CONFIG.city} ({SITE_CONFIG.plusCode})
            </p>
            <p dir="ltr" className="text-sm text-[#FBE4EA] mt-3 tabular-nums">
              WhatsApp: {SITE_CONFIG.whatsappNumber}
            </p>
          </div>
        </div>

        {/* Giant Outlined Wordmark Framed by Blossom Branch Line-Art */}
        <div className="relative py-10 sm:py-14 flex items-center justify-center">
          <svg
            aria-hidden="true"
            viewBox="0 0 220 80"
            fill="none"
            className="hidden sm:block w-36 lg:w-48 opacity-65 shrink-0"
          >
            <path
              d="M10 60 C 65 55, 120 22, 200 28"
              stroke="#C9A24B"
              strokeWidth="1"
              strokeLinecap="round"
            />
            <circle cx="135" cy="31" r="4" fill="#F3B6C8" fillOpacity="0.65" />
            <circle cx="200" cy="28" r="5" fill="#FBE4EA" fillOpacity="0.7" />
          </svg>

          <p className="font-serif-display italic text-[11vw] sm:text-[5.2rem] lg:text-[7.2rem] leading-none text-stroke-gold tracking-tight text-center select-none px-4">
            Pink Blossom
          </p>

          <svg
            aria-hidden="true"
            viewBox="0 0 220 80"
            fill="none"
            className="hidden sm:block w-36 lg:w-48 opacity-65 shrink-0 scale-x-[-1]"
          >
            <path
              d="M10 60 C 65 55, 120 22, 200 28"
              stroke="#C9A24B"
              strokeWidth="1"
              strokeLinecap="round"
            />
            <circle cx="135" cy="31" r="4" fill="#F3B6C8" fillOpacity="0.65" />
            <circle cx="200" cy="28" r="5" fill="#FBE4EA" fillOpacity="0.7" />
          </svg>
        </div>

        <div className="pt-6 border-t border-[#FFF9F5]/12 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FFF9F5]/60">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.name}. {t.footer.copyright}
          </p>
          <p>{SITE_CONFIG.city}</p>
        </div>
      </div>
    </footer>
  );
}
