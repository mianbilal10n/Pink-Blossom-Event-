export interface SiteImageAsset {
  id: string;
  src: string;
  alt: string;
  category: 'Mehndi' | 'Mayoun' | 'Nikkah' | 'Walima' | 'Birthdays';
  titleEn: string;
  titleUr: string;
  captionEn: string;
  captionUr: string;
}

/**
 * ============================================================================
 * PINK BLOSSOM EVENT — SINGLE SOURCE OF TRUTH CONFIGURATION
 * ============================================================================
 * Edit business details, WhatsApp number, optional stats, Instagram handle,
 * and image URLs right here. Every link, QR code, and section updates
 * automatically across the entire website.
 */
export const SITE_CONFIG = {
  // Core Business Identity
  name: 'Pink Blossom Event',
  tagline: 'EVENT & DÉCOR',
  city: 'Faisalabad, Punjab, Pakistan',
  address: 'Gosia Road, Al Najaf Colony, Faisalabad',
  plusCode: 'C43F+P6W',
  mapsQuery: 'Pink Blossom Event, Gosia Road, Al Najaf Colony, Faisalabad',

  /**
   * WhatsApp & Call Number:
   * Replace "[ADD NUMBER]" with digits in format 92XXXXXXXXXX (e.g. "923001234567").
   * Every WhatsApp link builds https://wa.me/{whatsappNumber}?text=...
   * Every Call link builds tel:+{whatsappNumber}
   */
  whatsappNumber: '[ADD NUMBER]',

  /**
   * Optional Business Stats:
   * Leave as "" to hide. Only rendered if filled in by the owner.
   */
  optionalStats: {
    foundedYear: '', // e.g., "2018"
    yearsExperience: '', // e.g., "7+ Years"
    eventsDelivered: '', // e.g., "350+"
  },

  /**
   * Optional Instagram Handle:
   * Leave as "" to hide the Instagram strip. Add e.g. "pinkblossomevent.fsd" to display it.
   */
  instagramHandle: '',
  instagramUrl: '',

  /**
   * Centralized Gallery & Editorial Image Assets:
   * Swap any path below with your own high-resolution photography.
   */
  images: [
    {
      id: 'hero-stage',
      src: '/src/assets/images/hero_blossom_stage_1796748993229.jpg',
      alt: 'Luxury Pakistani wedding stage draped in cascading pink cherry blossom trees, ivory silk curtains, and warm candlelight in Faisalabad',
      category: 'Walima',
      titleEn: 'Sakura Arch Grand Stage',
      titleUr: 'ساکورا آرچ شاہی اسٹیج',
      captionEn: 'Cascading cherry blossom trees framing gilded arches and candlelit ivory seating',
      captionUr: 'سنہری محرابوں اور شمعوں کی روشنی میں ساکورا پھولوں کا دلکش اسٹیج',
    },
    {
      id: 'nikkah-pavilion',
      src: '/src/assets/images/nikkah_garden_floral_1796748993298.jpg',
      alt: 'Intimate Pakistani garden Nikkah pavilion with blush pink blossoms, crystal chandeliers, and flowing sheer ivory organza drapes',
      category: 'Nikkah',
      titleEn: 'Garden Nikkah Pavilion',
      titleUr: 'باغ میں نکاح پویلین',
      captionEn: 'Golden-hour Nikkah sanctuary beneath pale sakura blooms and crystal chandeliers',
      captionUr: 'قدرتی روشنی اور نازک پھولوں کے سائے میں پُرسکون نکاح کی تقریب',
    },
    {
      id: 'mehndi-courtyard',
      src: '/src/assets/images/mehndi_vibrant_decor_1796748994555.jpg',
      alt: 'Pakistani Mehndi and Mayoun courtyard decorated with marigold garlands, deep rose florals, brass lanterns, and carved wooden swing',
      category: 'Mehndi',
      titleEn: 'Marigold & Rose Mehndi Swing',
      titleUr: 'گیندے اور گلاب کا مہندی جھولا',
      captionEn: 'Hand-woven marigold garlands, brass lanterns, and warm fairy-light canopy at dusk',
      captionUr: 'گیندے کے ہار، پیتل کی لالٹینیں اور جھلملاتی روشنیوں کی خوبصورت شام',
    },
    {
      id: 'walima-banquet',
      src: '/src/assets/images/walima_candlelit_banquet_1796748993930.jpg',
      alt: 'Luxury Walima banquet dining tables styled with tall cherry blossom centerpieces, champagne gold flatware, and glowing taper candles',
      category: 'Walima',
      titleEn: 'Candlelit Walima Reception',
      titleUr: 'شمعوں سے سجا ولیمہ عشائیہ',
      captionEn: 'Towering floral centerpieces, champagne gold tableware, and warm hurricane candlelight',
      captionUr: 'بلند پھولوں کے گلدستے، سنہری برتن اور نرم شمعوں کا پُروقار اہتمام',
    },
    {
      id: 'mayoun-sanctuary',
      src: '/src/assets/images/mehndi_vibrant_decor_1796748994555.jpg',
      alt: 'Traditional Pakistani Mayoun floral decor with saffron textiles, fresh rose accents, and illuminated courtyard seating',
      category: 'Mayoun',
      titleEn: 'Saffron & Rose Mayoun Courtyard',
      titleUr: 'زعفرانی اور گلابی مائیوں صحن',
      captionEn: 'Intimate courtyard styling with heirloom cushions, brass diyas, and fresh florals',
      captionUr: 'روایتی کشیدہ کاری، دیے اور تازہ پھولوں سے سجی مائیوں کی محفل',
    },
    {
      id: 'birthday-soiree',
      src: '/src/assets/images/decorated_venue_after_1796748994924.jpg',
      alt: 'Blush cherry blossom ceiling canopy with warm fairy lights and crystal chandeliers for milestone celebrations and birthdays',
      category: 'Birthdays',
      titleEn: 'Blossom Canopy Soirée',
      titleUr: 'پھولوں کی چھت تلے تقریب',
      captionEn: 'Overhead sakura canopy, crystal chandeliers, and bespoke celebration seating',
      captionUr: 'چھت پر پھیلے گلابی پھول، فانوس اور خاص تقریب کے لیے نفیس نشستیں',
    },
  ] as SiteImageAsset[],

  beforeAfter: {
    beforeSrc: '/src/assets/images/empty_venue_before_1796748995518.jpg',
    beforeAlt: 'Empty banquet hall in Faisalabad before event styling and floral installation',
    afterSrc: '/src/assets/images/decorated_venue_after_1796748994924.jpg',
    afterAlt: 'Transformed luxury cherry blossom wedding venue with floral ceiling canopy and illuminated stage',
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encoded}`;
}

export function buildTelUrl(): string {
  return `tel:+${SITE_CONFIG.whatsappNumber}`;
}

export function buildMapsDirectionsUrl(): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE_CONFIG.mapsQuery)}`;
}

export function buildMapsEmbedUrl(): string {
  return `https://maps.google.com/maps?q=${encodeURIComponent(SITE_CONFIG.mapsQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
}

export function trackWhatsAppClick(context: string, url: string): void {
  if (typeof window === 'undefined') return;
  const payload = {
    context,
    url,
    timestamp: new Date().toISOString(),
  };
  window.dispatchEvent(new CustomEvent('pinkblossom:whatsapp_click', { detail: payload }));
  const win = window as unknown as { dataLayer?: Array<Record<string, unknown>> };
  if (Array.isArray(win.dataLayer)) {
    win.dataLayer.push({
      event: 'whatsapp_inquiry_click',
      inquiry_context: context,
    });
  }
}

export function downloadSaveTheDateIcs(params: {
  dateStr: string;
  eventType: string;
  styleMood: string;
  guestRange: string;
  clientName?: string;
}): void {
  const cleanDate = params.dateStr ? params.dateStr.replace(/-/g, '') : '';
  if (!cleanDate || cleanDate.length !== 8) return;

  const year = Number(cleanDate.slice(0, 4));
  const month = Number(cleanDate.slice(4, 6)) - 1;
  const day = Number(cleanDate.slice(6, 8));
  const nextDayObj = new Date(year, month, day + 1);
  const nextY = nextDayObj.getFullYear();
  const nextM = String(nextDayObj.getMonth() + 1).padStart(2, '0');
  const nextD = String(nextDayObj.getDate()).padStart(2, '0');
  const dtEnd = `${nextY}${nextM}${nextD}`;

  const title = `${params.eventType} — ${SITE_CONFIG.name}`;
  const description = [
    `Celebration planned with ${SITE_CONFIG.name} (${SITE_CONFIG.city}).`,
    `Style Mood: ${params.styleMood}`,
    `Estimated Guests: ${params.guestRange}`,
    params.clientName ? `Host: ${params.clientName}` : '',
    `Address: ${SITE_CONFIG.address} (${SITE_CONFIG.plusCode})`,
  ]
    .filter(Boolean)
    .join('\\n');

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Pink Blossom Event//Faisalabad//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:pb-${cleanDate}-${Date.now()}@pinkblossomevent`,
    `DTSTAMP:${cleanDate}T090000Z`,
    `DTSTART;VALUE=DATE:${cleanDate}`,
    `DTEND;VALUE=DATE:${dtEnd}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${SITE_CONFIG.address}, ${SITE_CONFIG.city}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `Pink-Blossom-Save-The-Date-${params.dateStr}.ics`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
