export type Lang = 'en' | 'ur';

export interface ServiceItem {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  whatsappMsg: string;
  spanClass: string;
}

export interface StyleMoodItem {
  id: 'blossom-garden' | 'golden-glow' | 'pastel-minimal' | 'traditional-colors';
  name: string;
  tagline: string;
  description: string;
  palette: { hex: string; label: string }[];
  details: string[];
  imageSrc: string;
  imageAlt: string;
}

export interface PackageTier {
  id: string;
  name: string;
  subtitle: string;
  featured?: boolean;
  badgeLabel?: string;
  features: string[];
  whatsappMsg: string;
}

export interface TranslationContent {
  dir: 'ltr' | 'rtl';
  nav: {
    about: string;
    services: string;
    planner: string;
    gallery: string;
    reviews: string;
    contact: string;
    bookWhatsapp: string;
    langToggle: string;
  };
  hero: {
    kicker: string;
    headlinePrefix: string;
    headlineAccent: string;
    urduSubline: string;
    intro: string;
    ctaPlan: string;
    ctaWhatsapp: string;
    ctaWhatsappMsg: string;
    scrollCue: string;
  };
  marqueeItems: string[];
  statement: {
    kicker: string;
    sectionNum: string;
    paragraph: string;
    imageCaption: string;
    statsLabels: {
      founded: string;
      experience: string;
      events: string;
    };
  };
  services: {
    kicker: string;
    sectionNum: string;
    heading: string;
    headingAccent: string;
    intro: string;
    inquireLabel: string;
    items: ServiceItem[];
  };
  styles: {
    kicker: string;
    sectionNum: string;
    heading: string;
    headingAccent: string;
    intro: string;
    ctaLabel: string;
    items: StyleMoodItem[];
  };
  planner: {
    kicker: string;
    sectionNum: string;
    heading: string;
    headingAccent: string;
    intro: string;
    stepOf: string;
    steps: string[];
    eventTypes: string[];
    guestRanges: string[];
    dateLabel: string;
    dateHelper: string;
    saveDateBtn: string;
    saveDateSuccess: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    backBtn: string;
    nextBtn: string;
    submitWhatsappBtn: string;
    summaryHeading: string;
    validationNameDate: string;
  };
  portfolio: {
    kicker: string;
    sectionNum: string;
    heading: string;
    headingAccent: string;
    scrollHint: string;
    allFilter: string;
    filters: Array<'All' | 'Mehndi' | 'Mayoun' | 'Nikkah' | 'Walima' | 'Birthdays'>;
    filterLabels: Record<'All' | 'Mehndi' | 'Mayoun' | 'Nikkah' | 'Walima' | 'Birthdays', string>;
    inquireSimilar: string;
    closeLightbox: string;
  };
  beforeAfter: {
    kicker: string;
    sectionNum: string;
    heading: string;
    headingAccent: string;
    intro: string;
    beforeLabel: string;
    afterLabel: string;
    dragHint: string;
  };
  whyUs: {
    kicker: string;
    sectionNum: string;
    heading: string;
    headingAccent: string;
    intro: string;
    points: { num: string; title: string; body: string }[];
  };
  packages: {
    kicker: string;
    sectionNum: string;
    heading: string;
    headingAccent: string;
    intro: string;
    ctaBtn: string;
    tiers: PackageTier[];
  };
  process: {
    kicker: string;
    sectionNum: string;
    heading: string;
    headingAccent: string;
    steps: { num: string; title: string; body: string }[];
  };
  testimonials: {
    kicker: string;
    sectionNum: string;
    heading: string;
    headingAccent: string;
    items: { quote: string; author: string; event: string }[];
  };
  instagram: {
    kicker: string;
    heading: string;
    followBtn: string;
  };
  faq: {
    kicker: string;
    sectionNum: string;
    heading: string;
    headingAccent: string;
    items: { q: string; a: string }[];
  };
  contact: {
    kicker: string;
    sectionNum: string;
    heading: string;
    headingAccent: string;
    intro: string;
    whatsappTitle: string;
    copyNumber: string;
    copiedToast: string;
    callNow: string;
    chatWhatsapp: string;
    qrTitle: string;
    qrSubtitle: string;
    findUsTitle: string;
    copyAddress: string;
    getDirections: string;
  };
  footer: {
    quickLinksTitle: string;
    visitTitle: string;
    urduBlessing: string;
    copyright: string;
  };
  floatingWa: {
    bubbleText: string;
    defaultMessage: string;
    ariaLabel: string;
    dismissLabel: string;
  };
}

export const TRANSLATIONS: Record<Lang, TranslationContent> = {
  en: {
    dir: 'ltr',
    nav: {
      about: 'About',
      services: 'Services',
      planner: 'Planner',
      gallery: 'Gallery',
      reviews: 'Reviews',
      contact: 'Contact',
      bookWhatsapp: 'Book on WhatsApp',
      langToggle: 'اردو',
    },
    hero: {
      kicker: 'Faisalabad · Punjab · Bespoke Wedding & Décor Atelier',
      headlinePrefix: 'Where Every Celebration',
      headlineAccent: 'Blooms',
      urduSubline: 'جہاں ہر تقریب پھولوں کی طرح کھل اُٹھے',
      intro:
        'Art-directed weddings, luminous floral stages, and romantic Pakistani celebrations crafted with quiet grace across Faisalabad.',
      ctaPlan: 'Plan My Event',
      ctaWhatsapp: 'Chat on WhatsApp',
      ctaWhatsappMsg:
        'Assalam-o-Alaikum Pink Blossom Event! We are planning an upcoming celebration in Faisalabad and would love to discuss décor and availability.',
      scrollCue: 'Scroll to explore',
    },
    marqueeItems: [
      'Wedding Planning',
      'Mehndi & Mayoun',
      'Nikkah Pavilions',
      'Walima Receptions',
      'Floral Stage Design',
      'Birthday Soirées',
      'Corporate Galas',
    ],
    statement: {
      kicker: 'Our Philosophy',
      sectionNum: '00 / Ethos',
      paragraph:
        'We believe a Pakistani celebration should feel like stepping inside a living garden at twilight — where cascading cherry blossoms, heirloom brass, warm candlelight, and thoughtful hospitality turn fleeting family moments into enduring art.',
      imageCaption: 'Intimate Garden Nikkah · Faisalabad',
      statsLabels: {
        founded: 'Est.',
        experience: 'Craftsmanship',
        events: 'Celebrations',
      },
    },
    services: {
      kicker: 'Curated Offerings',
      sectionNum: '01 / Services',
      heading: 'Designed for Every',
      headingAccent: 'Chapter',
      intro:
        'From sunlit morning Nikkahs to candlelit Walima receptions, every setup is tailored to your venue, palette, and family traditions.',
      inquireLabel: 'Inquire on WhatsApp',
      items: [
        {
          id: 'wedding-planning',
          num: '01',
          title: 'Full Wedding Planning',
          subtitle: 'End-to-End Curation',
          description:
            'Cohesive styling, timeline orchestration, lighting direction, and full venue transformation from Dholki to Walima.',
          imageSrc: '/src/assets/images/hero_blossom_stage_1796748993229.jpg',
          imageAlt: 'Luxury Pakistani wedding stage with pink cherry blossoms and warm lighting',
          whatsappMsg:
            'Assalam-o-Alaikum! I would like to inquire about Full Wedding Planning with Pink Blossom Event.',
          spanClass: 'lg:col-span-7',
        },
        {
          id: 'mehndi-mayoun',
          num: '02',
          title: 'Mehndi & Mayoun Décor',
          subtitle: 'Heritage & Joy',
          description:
            'Hand-woven marigold and rose swings, brass lanterns, mirrorwork lounges, and vibrant folk warmth.',
          imageSrc: '/src/assets/images/mehndi_vibrant_decor_1796748994555.jpg',
          imageAlt: 'Pakistani Mehndi and Mayoun courtyard with marigold garlands and brass lanterns',
          whatsappMsg:
            'Assalam-o-Alaikum! We are interested in Mehndi & Mayoun décor styling.',
          spanClass: 'lg:col-span-5',
        },
        {
          id: 'nikkah-engagement',
          num: '03',
          title: 'Nikkah & Engagement Setups',
          subtitle: 'Serene Sanctuaries',
          description:
            'Delicate sheer drapery, fresh botanical arches, crystal chandeliers, and serene seating for intimate vows.',
          imageSrc: '/src/assets/images/nikkah_garden_floral_1796748993298.jpg',
          imageAlt: 'Outdoor Pakistani Nikkah pavilion with blush pink floral arch and sheer curtains',
          whatsappMsg:
            'Assalam-o-Alaikum! We would love details on Nikkah & Engagement setups.',
          spanClass: 'lg:col-span-5',
        },
        {
          id: 'stage-floral',
          num: '04',
          title: 'Stage & Floral Décor',
          subtitle: 'Signature Installations',
          description:
            'Architectural arches, towering sakura canopies, lush table runners, and candlelit Walima banquets.',
          imageSrc: '/src/assets/images/walima_candlelit_banquet_1796748993930.jpg',
          imageAlt: 'Walima reception table with cherry blossom centerpieces and candles',
          whatsappMsg:
            'Assalam-o-Alaikum! Please share options for custom Stage & Floral Décor.',
          spanClass: 'lg:col-span-7',
        },
        {
          id: 'birthday-setups',
          num: '05',
          title: 'Birthday Setups',
          subtitle: 'Milestone Celebrations',
          description:
            'Romantic pastel floral backdrops, bespoke dessert tables, soft fairy lighting, and refined family gatherings.',
          imageSrc: '/src/assets/images/decorated_venue_after_1796748994924.jpg',
          imageAlt: 'Blush floral canopy celebration hall for milestone birthdays',
          whatsappMsg:
            'Assalam-o-Alaikum! I am planning a Birthday setup and would like to chat.',
          spanClass: 'lg:col-span-6',
        },
        {
          id: 'corporate-events',
          num: '06',
          title: 'Corporate Events',
          subtitle: 'Executive Hospitality',
          description:
            'Polished galas, annual dinners, brand launches, and formal stage backdrops tailored for Faisalabad enterprises.',
          imageSrc: '/src/assets/images/empty_venue_before_1796748995518.jpg',
          imageAlt: 'Clean architectural banquet hall prepared for corporate gala styling',
          whatsappMsg:
            'Assalam-o-Alaikum! We are inquiring about Corporate Event styling in Faisalabad.',
          spanClass: 'lg:col-span-6',
        },
      ],
    },
    styles: {
      kicker: 'Visual Direction',
      sectionNum: '02 / Signature Styles',
      heading: 'Four Distinct',
      headingAccent: 'Atmospheres',
      intro:
        'Explore our house aesthetics — each thoughtfully tailored around your attire, floral preference, and lighting mood.',
      ctaLabel: 'Discuss This Style on WhatsApp',
      items: [
        {
          id: 'blossom-garden',
          name: 'Blossom Garden',
          tagline: 'Romantic · Sakura Canopy · Soft Bokeh',
          description:
            'Our signature sanctuary of cascading pink cherry blossoms, ivory organza draping, crystal chandeliers, and warm ambient candlelight.',
          palette: [
            { hex: '#FBE4EA', label: 'Sakura Mist' },
            { hex: '#F3B6C8', label: 'Blossom Petal' },
            { hex: '#9DB29A', label: 'Fresh Sage' },
            { hex: '#C9A24B', label: 'Champagne Gold' },
          ],
          details: [
            'Sculpted cherry blossom trees & floral ceilings',
            'Ivory silk and sheer organza backdrops',
            'Warm fairy lights & floor hurricane candles',
          ],
          imageSrc: '/src/assets/images/hero_blossom_stage_1796748993229.jpg',
          imageAlt: 'Blossom Garden luxury wedding stage with sakura trees',
        },
        {
          id: 'golden-glow',
          name: 'Golden Glow',
          tagline: 'Opulent · Candlelit · Champagne Brass',
          description:
            'Designed for grand evening Walimas and formal receptions — towering white hydrangeas, brushed brass accents, and amber table glow.',
          palette: [
            { hex: '#FFF9F5', label: 'Warm Ivory' },
            { hex: '#C9A24B', label: 'Antique Gold' },
            { hex: '#2C3B33', label: 'Deep Forest' },
            { hex: '#F3B6C8', label: 'Rose Blush' },
          ],
          details: [
            'Tall crystal & gold centerpiece towers',
            'Taper candles in glass hurricane cylinders',
            'Architectural gilded stage framing',
          ],
          imageSrc: '/src/assets/images/walima_candlelit_banquet_1796748993930.jpg',
          imageAlt: 'Golden Glow candlelit Walima reception table',
        },
        {
          id: 'pastel-minimal',
          name: 'Pastel Minimal',
          tagline: 'Airy · Botanical · Daylight Grace',
          description:
            'Clean, sunlit elegance crafted for morning Nikkahs and intimate home gardens — subtle blush blooms, eucalyptus, and breathable space.',
          palette: [
            { hex: '#FFF9F5', label: 'Soft Cream' },
            { hex: '#FBE4EA', label: 'Pale Petal' },
            { hex: '#9DB29A', label: 'Eucalyptus' },
            { hex: '#6A5A62', label: 'Muted Plum' },
          ],
          details: [
            'Asymmetric organic floral archways',
            'Sheer linen curtains catching natural breeze',
            'Refined velvet & brass ceremonial seating',
          ],
          imageSrc: '/src/assets/images/nikkah_garden_floral_1796748993298.jpg',
          imageAlt: 'Pastel Minimal Nikkah ceremony pavilion in garden sunlight',
        },
        {
          id: 'traditional-colors',
          name: 'Traditional Colors',
          tagline: 'Festive · Marigold · Artisanal Heritage',
          description:
            'Rich festive warmth for Mehndi, Mayoun, and Dholki nights — dense marigold strings, crimson roses, carved swings, and glowing brass.',
          palette: [
            { hex: '#E59F2B', label: 'Marigold' },
            { hex: '#C2456E', label: 'Deep Rose' },
            { hex: '#2C3B33', label: 'Emerald Leaf' },
            { hex: '#C9A24B', label: 'Brass Glow' },
          ],
          details: [
            'Hand-strung genda phool & rose garlands',
            'Carved wooden jhoola & silk bolsters',
            'Hanging Moroccan-inspired brass lanterns',
          ],
          imageSrc: '/src/assets/images/mehndi_vibrant_decor_1796748994555.jpg',
          imageAlt: 'Traditional Colors Pakistani Mehndi courtyard setup',
        },
      ],
    },
    planner: {
      kicker: 'Interactive Consultation',
      sectionNum: '03 / Plan My Event',
      heading: 'Compose Your',
      headingAccent: 'Celebration',
      intro:
        'Select your event details in five calm steps. When you finish, we prepare your personalized summary directly for WhatsApp.',
      stepOf: 'Step',
      steps: ['Event Type', 'Event Date', 'Guest Count', 'Style Mood', 'Your Details'],
      eventTypes: [
        'Full Wedding',
        'Mehndi / Mayoun',
        'Nikkah / Engagement',
        'Walima Reception',
        'Birthday Soirée',
        'Corporate Event',
      ],
      guestRanges: ['Intimate (Under 100)', 'Classic (100 – 250)', 'Grand (250 – 500)', 'Royal (500+ Guests)'],
      dateLabel: 'Select Preferred Date',
      dateHelper: 'Download a Save-the-Date calendar reminder for your family once you pick your date.',
      saveDateBtn: 'Save the Date (.ics)',
      saveDateSuccess: 'Calendar file downloaded',
      nameLabel: 'Your Name',
      namePlaceholder: 'e.g. Ayesha & Hamza / Family Name',
      phoneLabel: 'Phone / WhatsApp Number',
      phonePlaceholder: '03XX-XXXXXXX',
      notesLabel: 'Venue or Special Wishes (Optional)',
      notesPlaceholder: 'Marquee, farmhouse, home lawn, preferred floral colors...',
      backBtn: 'Previous',
      nextBtn: 'Continue',
      submitWhatsappBtn: 'Send Summary on WhatsApp',
      summaryHeading: 'Your Celebration Brief',
      validationNameDate: 'Please add your name so we can address you warmly on WhatsApp.',
    },
    portfolio: {
      kicker: 'Selected Works',
      sectionNum: '04 / Portfolio',
      heading: 'Moments in',
      headingAccent: 'Full Bloom',
      scrollHint: 'Scroll horizontally or filter by celebration',
      allFilter: 'All',
      filters: ['All', 'Mehndi', 'Mayoun', 'Nikkah', 'Walima', 'Birthdays'],
      filterLabels: {
        All: 'All Celebrations',
        Mehndi: 'Mehndi',
        Mayoun: 'Mayoun',
        Nikkah: 'Nikkah',
        Walima: 'Walima',
        Birthdays: 'Birthdays',
      },
      inquireSimilar: 'Book Similar Setup on WhatsApp',
      closeLightbox: 'Close gallery preview',
    },
    beforeAfter: {
      kicker: 'Spatial Alchemy',
      sectionNum: '05 / Transformation',
      heading: 'From Blank Canvas to',
      headingAccent: 'Wonderland',
      intro:
        'Drag the divider across the frame to witness how architectural bare halls transform into luminous blossom sanctuaries.',
      beforeLabel: 'Before · Bare Venue',
      afterLabel: 'After · Pink Blossom',
      dragHint: 'Drag or use arrow keys to compare',
    },
    whyUs: {
      kicker: 'The Atelier Standard',
      sectionNum: '06 / Our Promise',
      heading: 'Crafted With',
      headingAccent: 'Quiet Precision',
      intro:
        'Luxury is never loud — it lives in punctuality, fresh blooms arranged at dawn, and thoughtful care for every family.',
      points: [
        {
          num: '01',
          title: 'Personal Attention',
          body: 'Direct collaboration from first moodboard to final candle lighting, with a dedicated lead stylist overseeing your celebration.',
        },
        {
          num: '02',
          title: 'Fresh Floral Styling',
          body: 'Abundant, fragrant seasonal roses, tuberoses, eucalyptus, and bespoke sakura installations curated fresh for every event.',
        },
        {
          num: '03',
          title: 'Custom Themes',
          body: 'Never a repeated template. Every arch, drape, and color note is harmonized with your bridal attire and venue proportions.',
        },
        {
          num: '04',
          title: 'On-Time Setup',
          body: 'Disciplined production scheduling ensures your stage, floral walkways, and lighting cues are ready hours before guests arrive.',
        },
      ],
    },
    packages: {
      kicker: 'Tailored Tiers',
      sectionNum: '07 / Packages',
      heading: 'Curated',
      headingAccent: 'Collections',
      intro:
        'Every celebration varies by venue scale and floral density. Choose a starting tier and message us on WhatsApp for a bespoke quote.',
      ctaBtn: 'Get Quote on WhatsApp',
      tiers: [
        {
          id: 'essential',
          name: 'Essential',
          subtitle: 'Intimate Home & Nikkah Setups',
          features: [
            'Bespoke floral arch or focal backdrop',
            'Coordinated couple seating & cushion styling',
            'Soft warm fairy lights & ambient lanterns',
            'Fresh floral accents & welcome signage',
            'Dedicated setup & dismantle team',
          ],
          whatsappMsg:
            'Assalam-o-Alaikum! Please share details and a custom quote for the Essential Package.',
        },
        {
          id: 'signature',
          name: 'Signature',
          subtitle: 'Complete Stage, Walkway & Guest Styling',
          featured: true,
          badgeLabel: 'Most Requested',
          features: [
            'Custom architectural stage with blossom trees or floral canopy',
            'Illuminated floral aisle runner & entrance arch',
            'Table centerpieces & candle styling for guest dining',
            'Custom moodboard, palette curation & venue walkthrough',
            'On-site styling supervisor throughout setup',
          ],
          whatsappMsg:
            'Assalam-o-Alaikum! We are interested in the Signature Package and would love a custom quote.',
        },
        {
          id: 'royal',
          name: 'Royal',
          subtitle: 'Multi-Day Full Venue Transformation',
          features: [
            'Full multi-event artistic direction (Mehndi, Barat & Walima)',
            'Overhead ceiling floral canopies & crystal chandelier rigging',
            'Bespoke lounge zones, VIP tables & photo vignettes',
            'Layered architectural lighting & candlelit ambiance',
            'Priority production team & end-to-end event coordination',
          ],
          whatsappMsg:
            'Assalam-o-Alaikum! We would like to discuss the Royal Package for our upcoming celebration.',
        },
      ],
    },
    process: {
      kicker: 'How It Works',
      sectionNum: '08 / The Process',
      heading: 'From First Hello to',
      headingAccent: 'First Dance',
      steps: [
        {
          num: '01',
          title: 'Message Us',
          body: 'Share your celebration dates, venue, and preferred aesthetic on WhatsApp for an immediate friendly consultation.',
        },
        {
          num: '02',
          title: 'Concept & Moodboard',
          body: 'We craft a tailored palette, floral direction, and spatial layout aligned with your attire and guest flow.',
        },
        {
          num: '03',
          title: 'Setup & Décor',
          body: 'Our artisans arrive on schedule to build stages, suspend blossoms, dress tables, and calibrate warm lighting.',
        },
        {
          num: '04',
          title: 'Enjoy Your Event',
          body: 'Step into a serene, camera-ready setting and celebrate wholeheartedly with your loved ones.',
        },
      ],
    },
    testimonials: {
      kicker: 'Client Reflections',
      sectionNum: '09 / Kind Words',
      heading: 'Stories From',
      headingAccent: 'Faisalabad Families',
      items: [
        {
          quote: '[Add real client review]',
          author: '[Client Name & Family]',
          event: 'Walima Reception · Faisalabad',
        },
        {
          quote: '[Add real client review]',
          author: '[Client Name & Family]',
          event: 'Garden Nikkah · Faisalabad',
        },
        {
          quote: '[Add real client review]',
          author: '[Client Name & Family]',
          event: 'Mehndi & Mayoun · Faisalabad',
        },
      ],
    },
    instagram: {
      kicker: 'Studio Journal',
      heading: 'Recent Blossoms on Instagram',
      followBtn: 'Follow Studio',
    },
    faq: {
      kicker: 'Essential Details',
      sectionNum: '10 / Questions',
      heading: 'Frequently Asked',
      headingAccent: 'Questions',
      items: [
        {
          q: 'How far in advance should we reserve our wedding or event date?',
          a: 'We encourage reaching out as soon as your venue and dates are chosen—especially for peak wedding months in Faisalabad. When availability permits, we also welcome intimate celebrations on shorter notice.',
        },
        {
          q: 'Which venues in Faisalabad do you style?',
          a: 'We design across leading marquees, banquet halls, private farmhouses, clubs, and home lawns throughout Faisalabad and neighboring cities in Punjab.',
        },
        {
          q: 'Can we request a custom color palette or bespoke theme?',
          a: 'Always. Whether you envision soft sakura pink, heirloom emerald and gold, or vibrant marigold heritage tones, every setup is custom-designed around your vision.',
        },
        {
          q: 'Do you style intimate home Nikkah, Mayoun, and birthday setups?',
          a: 'Yes. Home transformations are among our favorite projects—bringing editorial florals, cozy lounges, and warm lighting directly into your courtyard or living room.',
        },
        {
          q: 'How do consultations, quotes, and payment schedules work?',
          a: 'Send us your event details on WhatsApp to discuss concepts and receive a tailored quotation. Dates are secured upon advance booking with remaining installments scheduled closer to the event.',
        },
      ],
    },
    contact: {
      kicker: 'Begin Your Conversation',
      sectionNum: '11 / Visit & Connect',
      heading: 'Let Us Bring Your',
      headingAccent: 'Vision to Life',
      intro:
        'Reach us directly on WhatsApp, call our studio, or visit our address in Al Najaf Colony, Faisalabad.',
      whatsappTitle: 'Direct Studio Line',
      copyNumber: 'Copy Number',
      copiedToast: 'Copied to clipboard',
      callNow: 'Call Studio',
      chatWhatsapp: 'Chat on WhatsApp',
      qrTitle: 'Scan to Chat on WhatsApp',
      qrSubtitle: 'Point your phone camera here to open a pre-filled WhatsApp chat immediately.',
      findUsTitle: 'Find Us in Faisalabad',
      copyAddress: 'Copy Address',
      getDirections: 'Get Directions',
    },
    footer: {
      quickLinksTitle: 'Explore',
      visitTitle: 'Atelier Address',
      urduBlessing: 'خوشیوں کے ہر لمحے میں برکت اور خوبصورتی شامل رہے',
      copyright: 'All rights reserved.',
    },
    floatingWa: {
      bubbleText: 'Assalam-o-Alaikum! Planning an event? Chat with us 👋',
      defaultMessage:
        'Assalam-o-Alaikum Pink Blossom Event! We are planning an event in Faisalabad and would love to inquire.',
      ariaLabel: 'Chat on WhatsApp',
      dismissLabel: 'Dismiss greeting',
    },
  },
  ur: {
    dir: 'rtl',
    nav: {
      about: 'ہمارا تعارف',
      services: 'خدمات',
      planner: 'ایونٹ پلانر',
      gallery: 'گیلری',
      reviews: 'تاثرات',
      contact: 'رابطہ',
      bookWhatsapp: 'واٹس ایپ پر بک کریں',
      langToggle: 'EN',
    },
    hero: {
      kicker: 'فیصل آباد · پنجاب · لگژری ویڈنگ اینڈ ڈیکور اسٹوڈیو',
      headlinePrefix: 'جہاں ہر تقریب',
      headlineAccent: 'کھِل اُٹھے',
      urduSubline: 'خوبصورت لمحات، تازہ پھول اور شاہانہ اہتمام',
      intro:
        'فیصل آباد میں خوبصورت شادیوں، دلکش پھولوں کے اسٹیج، اور پُروقار تقریبات کی آرٹ ڈائریکشن اور منفرد سجاوٹ۔',
      ctaPlan: 'میرا ایونٹ پلان کریں',
      ctaWhatsapp: 'واٹس ایپ پر بات کریں',
      ctaWhatsappMsg:
        'السلام علیکم پنک بلاسم ایونٹ! ہم فیصل آباد میں اپنی آنے والی تقریب کی سجاوٹ کے بارے میں بات کرنا چاہتے ہیں۔',
      scrollCue: 'مزید دیکھیں',
    },
    marqueeItems: [
      'ویڈنگ پلاننگ',
      'مہندی اور مائیوں',
      'نکاح کی سجاوٹ',
      'ولیمہ استقبالیہ',
      'فلورل اسٹیج ڈیزائن',
      'سالگرہ کی تقریبات',
      'کارپوریٹ ایونٹس',
    ],
    statement: {
      kicker: 'ہمارا فلسفہ',
      sectionNum: '۰۰ / انداز',
      paragraph:
        'ہمارا ماننا ہے کہ ہر پاکستانی تقریب شام کے وقت کھِلتے ہوئے باغ کی طرح محسوس ہونی چاہیے — جہاں گلابی چیری بلاسم، سنہری روشنی، تازہ پھول اور خلوصِ میزبانی یادگار لمحوں کو لازوال بنا دیں۔',
      imageCaption: 'باغ میں پُرسکون نکاح کی تقریب · فیصل آباد',
      statsLabels: {
        founded: 'قیام',
        experience: 'مہارت',
        events: 'تقریبات',
      },
    },
    services: {
      kicker: 'ہماری خدمات',
      sectionNum: '۰۱ / خدمات',
      heading: 'ہر باب کے لیے',
      headingAccent: 'منفرد انداز',
      intro:
        'صبح کی پُرسکون نکاح تقریب سے لے کر شمعوں سے سجے ولیمہ تک، ہر سیٹ اپ آپ کے لباس، مقام اور ذوق کے مطابق تیار کیا جاتا ہے۔',
      inquireLabel: 'واٹس ایپ پر معلومات لیں',
      items: [
        {
          id: 'wedding-planning',
          num: '۰۱',
          title: 'مکمل ویڈنگ پلاننگ',
          subtitle: 'شروع سے آخر تک اہتمام',
          description:
            'ڈھولکی سے ولیمہ تک مکمل تھیم ڈیزائن، روشنیوں کی ترتیب، اور مقام کی دلکش تبدیلی۔',
          imageSrc: '/src/assets/images/hero_blossom_stage_1796748993229.jpg',
          imageAlt: 'چیری بلاسم پھولوں سے سجا شادی کا اسٹیج',
          whatsappMsg: 'السلام علیکم! ہمیں مکمل ویڈنگ پلاننگ کے بارے میں معلومات درکار ہیں۔',
          spanClass: 'lg:col-span-7',
        },
        {
          id: 'mehndi-mayoun',
          num: '۰۲',
          title: 'مہندی اور مائیوں ڈیکور',
          subtitle: 'روایتی رنگ و نور',
          description:
            'گیندے اور گلاب سے سجے جھولے، پیتل کی لالٹینیں، شیشہ ورک نشستیں اور پُررونق ماحول۔',
          imageSrc: '/src/assets/images/mehndi_vibrant_decor_1796748994555.jpg',
          imageAlt: 'مہندی اور مائیوں کی خوبصورت سجاوٹ',
          whatsappMsg: 'السلام علیکم! ہمیں مہندی اور مائیوں کی سجاوٹ کے بارے میں بات کرنی ہے۔',
          spanClass: 'lg:col-span-5',
        },
        {
          id: 'nikkah-engagement',
          num: '۰۳',
          title: 'نکاح اور منگنی سیٹ اپ',
          subtitle: 'پُرسکون اور لطیف',
          description:
            'نازک سفید پردے، تازہ پھولوں کی محرابیں، کرسٹل فانوس اور نفیس نشستوں کا اہتمام۔',
          imageSrc: '/src/assets/images/nikkah_garden_floral_1796748993298.jpg',
          imageAlt: 'باغ میں نکاح پویلین کی سجاوٹ',
          whatsappMsg: 'السلام علیکم! براہ کرم نکاح اور منگنی سیٹ اپ کی تفصیلات بتائیں۔',
          spanClass: 'lg:col-span-5',
        },
        {
          id: 'stage-floral',
          num: '۰۴',
          title: 'اسٹیج اور فلورل ڈیکور',
          subtitle: 'شاہانہ ڈیزائن',
          description:
            'بلند ساکورا درخت، سنہری محرابیں، میزوں کی سجاوٹ اور شمعوں سے روشن ولیمہ ہال۔',
          imageSrc: '/src/assets/images/walima_candlelit_banquet_1796748993930.jpg',
          imageAlt: 'ولیمہ کی میزوں پر پھولوں اور شمعوں کی سجاوٹ',
          whatsappMsg: 'السلام علیکم! ہمیں کسٹم اسٹیج اور فلورل ڈیکور کے بارے میں جاننا ہے۔',
          spanClass: 'lg:col-span-7',
        },
        {
          id: 'birthday-setups',
          num: '۰۵',
          title: 'سالگرہ کی تقریبات',
          subtitle: 'خاص لمحات کا جشن',
          description:
            'پیسٹل پھولوں کے بیک ڈراپس، نفیس ڈیزرٹ ٹیبل، فیری لائٹس اور خاندانی محفلوں کی سجاوٹ۔',
          imageSrc: '/src/assets/images/decorated_venue_after_1796748994924.jpg',
          imageAlt: 'سالگرہ کی تقریب کے لیے گلابی پھولوں کی چھت',
          whatsappMsg: 'السلام علیکم! ہم سالگرہ کی تقریب کے لیے ڈیکور کروانا چاہتے ہیں۔',
          spanClass: 'lg:col-span-6',
        },
        {
          id: 'corporate-events',
          num: '۰۶',
          title: 'کارپوریٹ ایونٹس',
          subtitle: 'پروقار میزبانی',
          description:
            'فیصل آباد کے کاروباری اداروں کے لیے سالانہ عشائیے، لانچ ایونٹس اور رسمی اسٹیج ڈیزائن۔',
          imageSrc: '/src/assets/images/empty_venue_before_1796748995518.jpg',
          imageAlt: 'کارپوریٹ تقریب کے لیے تیار کشادہ ہال',
          whatsappMsg: 'السلام علیکم! ہمیں فیصل آباد میں کارپوریٹ ایونٹ ڈیکور کی ضرورت ہے۔',
          spanClass: 'lg:col-span-6',
        },
      ],
    },
    styles: {
      kicker: 'تخلیقی انداز',
      sectionNum: '۰۲ / خاص انداز',
      heading: 'چار منفرد',
      headingAccent: 'مناظر',
      intro:
        'اپنے لباس، پھولوں کے ذوق اور روشنیوں کے مطابق ہمارا پسندیدہ انداز منتخب کریں۔',
      ctaLabel: 'اس انداز پر واٹس ایپ کریں',
      items: [
        {
          id: 'blossom-garden',
          name: 'بلاسم گارڈن',
          tagline: 'رومانوی · ساکورا پھول · نرم روشنی',
          description:
            'گلابی چیری بلاسم درخت، سفید ریشمی پردے، کرسٹل فانوس اور شمعوں کی مدھم روشنی کا حسین امتزاج۔',
          palette: [
            { hex: '#FBE4EA', label: 'ساکورا مسٹ' },
            { hex: '#F3B6C8', label: 'بلاسم پنک' },
            { hex: '#9DB29A', label: 'تازہ سبز' },
            { hex: '#C9A24B', label: 'شیمپین گولڈ' },
          ],
          details: [
            'چیری بلاسم درخت اور پھولوں کی چھت',
            'سفید آرگنزا اور ریشمی پردے',
            'نرم فیری لائٹس اور شمعیں',
          ],
          imageSrc: '/src/assets/images/hero_blossom_stage_1796748993229.jpg',
          imageAlt: 'بلاسم گارڈن شادی اسٹیج',
        },
        {
          id: 'golden-glow',
          name: 'گولڈن گلو',
          tagline: 'شاہانہ · شمعوں کی روشنی · سنہری انداز',
          description:
            'شاندار ولیمہ اور شام کی تقریبات کے لیے — سفید پھول، سنہری برتن اور شمعوں کی پُروقار چمک۔',
          palette: [
            { hex: '#FFF9F5', label: 'نرم کریم' },
            { hex: '#C9A24B', label: 'قدیم سونا' },
            { hex: '#2C3B33', label: 'گہرا سبز' },
            { hex: '#F3B6C8', label: 'ہلکا گلابی' },
          ],
          details: [
            'کرسٹل اور سنہری سینٹر پیسز',
            'شیشے میں روشن لمبی شمعیں',
            'سنہری محرابوں والا اسٹیج',
          ],
          imageSrc: '/src/assets/images/walima_candlelit_banquet_1796748993930.jpg',
          imageAlt: 'گولڈن گلو ولیمہ میز',
        },
        {
          id: 'pastel-minimal',
          name: 'پیسٹل منیمل',
          tagline: 'تازہ · قدرتی · دن کی روشنی',
          description:
            'صبح کے نکاح اور گھریلو باغیچوں کے لیے نفیس سادگی — ہلکے گلابی پھول، سبز پتے اور کھلی فضا۔',
          palette: [
            { hex: '#FFF9F5', label: 'سفید کریم' },
            { hex: '#FBE4EA', label: 'نازک گلابی' },
            { hex: '#9DB29A', label: 'سبز پتے' },
            { hex: '#6A5A62', label: 'سرمئی ارغوانی' },
          ],
          details: [
            'قدرتی پھولوں کی دلکش محراب',
            'ہوا میں لہراتے ہلکے پردے',
            'مخملی اور پیتل کی نشستیں',
          ],
          imageSrc: '/src/assets/images/nikkah_garden_floral_1796748993298.jpg',
          imageAlt: 'پیسٹل منیمل نکاح پویلین',
        },
        {
          id: 'traditional-colors',
          name: 'روایتی رنگ',
          tagline: 'پُرجوش · گیندا پھول · پاکستانی ثقافت',
          description:
            'مہندی، مائیوں اور ڈھولکی کی راتوں کے لیے — گیندے کے ہار، سرخ گلاب، لکڑی کا جھولا اور لالٹینیں۔',
          palette: [
            { hex: '#E59F2B', label: 'گیندا پیلا' },
            { hex: '#C2456E', label: 'گہرا گلابی' },
            { hex: '#2C3B33', label: 'زمرد سبز' },
            { hex: '#C9A24B', label: 'پیتل چمک' },
          ],
          details: [
            'گیندے اور گلاب کے تازہ ہار',
            'نقش و نگار والا لکڑی کا جھولا',
            'روشن پیتل کی لالٹینیں',
          ],
          imageSrc: '/src/assets/images/mehndi_vibrant_decor_1796748994555.jpg',
          imageAlt: 'روایتی رنگوں سے سجی مہندی کی تقریب',
        },
      ],
    },
    planner: {
      kicker: 'ایونٹ مشاورت',
      sectionNum: '۰۳ / پلان مائی ایونٹ',
      heading: 'اپنی تقریب',
      headingAccent: 'ترتیب دیں',
      intro:
        'پانچ آسان مراحل میں اپنی تقریب کی تفصیلات منتخب کریں اور براہ راست واٹس ایپ پر بھیجیں۔',
      stepOf: 'مرحلہ',
      steps: ['تقریب کی قسم', 'تاریخ', 'مہمانوں کی تعداد', 'پسندیدہ انداز', 'آپ کی تفصیلات'],
      eventTypes: ['مکمل شادی', 'مہندی / مائیوں', 'نکاح / منگنی', 'ولیمہ', 'سالگرہ', 'کارپوریٹ ایونٹ'],
      guestRanges: ['محدود (۱۰۰ سے کم)', 'کلاسک (۱۰۰ – ۲۵۰)', 'بڑی تقریب (۲۵۰ – ۵۰۰)', 'شاہی (۵۰۰+ مہمان)'],
      dateLabel: 'تقریب کی متوقع تاریخ منتخب کریں',
      dateHelper: 'تاریخ منتخب کرنے کے بعد اپنے کیلنڈر کے لیے سیو دی ڈیٹ فائل ڈاؤن لوڈ کریں۔',
      saveDateBtn: 'تاریخ محفوظ کریں (.ics)',
      saveDateSuccess: 'کیلنڈر فائل ڈاؤن لوڈ ہو گئی',
      nameLabel: 'آپ کا نام',
      namePlaceholder: 'مثلاً عائشہ اور حمزہ / فیملی کا نام',
      phoneLabel: 'فون / واٹس ایپ نمبر',
      phonePlaceholder: '03XX-XXXXXXX',
      notesLabel: 'ہال یا خاص خواہشات (اختیاری)',
      notesPlaceholder: 'مارکی، فارم ہاؤس، گھر کا لان، پسندیدہ رنگ...',
      backBtn: 'واپس',
      nextBtn: 'آگے بڑھیں',
      submitWhatsappBtn: 'واٹس ایپ پر خلاصہ بھیجیں',
      summaryHeading: 'آپ کی تقریب کا خلاصہ',
      validationNameDate: 'براہ کرم اپنا نام درج کریں تاکہ ہم واٹس ایپ پر آپ سے مخاطب ہو سکیں۔',
    },
    portfolio: {
      kicker: 'منتخب کام',
      sectionNum: '۰۴ / پورٹ فولیو',
      heading: 'خوبصورتی کے',
      headingAccent: 'حسین مناظر',
      scrollHint: 'تقریب کے مطابق منتخب کریں یا تصویر پر کلک کریں',
      allFilter: 'All',
      filters: ['All', 'Mehndi', 'Mayoun', 'Nikkah', 'Walima', 'Birthdays'],
      filterLabels: {
        All: 'تمام تقریبات',
        Mehndi: 'مہندی',
        Mayoun: 'مائیوں',
        Nikkah: 'نکاح',
        Walima: 'ولیمہ',
        Birthdays: 'سالگرہ',
      },
      inquireSimilar: 'ایسا ہی سیٹ اپ واٹس ایپ پر بک کریں',
      closeLightbox: 'تصویر بند کریں',
    },
    beforeAfter: {
      kicker: 'سجاوٹ کا کمال',
      sectionNum: '۰۵ / تبدیلی',
      heading: 'خالی ہال سے',
      headingAccent: 'خوابوں کی دنیا تک',
      intro:
        'سلائیڈر کو دائیں بائیں گھما کر دیکھیں کہ ہم ایک سادہ ہال کو کس طرح پھولوں کی جنت میں بدل دیتے ہیں۔',
      beforeLabel: 'پہلے · خالی ہال',
      afterLabel: 'بعد میں · پنک بلاسم',
      dragHint: 'موازنہ کرنے کے لیے سلائیڈر گھمائیں',
    },
    whyUs: {
      kicker: 'ہمارا معیار',
      sectionNum: '۰۶ / ہمارا وعدہ',
      heading: 'نفاست اور',
      headingAccent: 'ذمہ داری کے ساتھ',
      intro:
        'اصل لگژری وقت کی پابندی، تازہ پھولوں کے انتخاب اور ہر خاندان کی ضروریات کا خیال رکھنے میں ہے۔',
      points: [
        {
          num: '۰۱',
          title: 'ذاتی توجہ',
          body: 'پہلی گفتگو سے تقریب کی آخری روشنی تک، ایک ماہر ڈیزائنر ذاتی طور پر آپ کی تقریب کی نگرانی کرتا ہے۔',
        },
        {
          num: '۰۲',
          title: 'تازہ پھولوں کی آرائش',
          body: 'ہر تقریب کے لیے تازہ گلاب، موتیا، یوکلپٹس اور خوبصورت ساکورا پھولوں کا خصوصی اہتمام۔',
        },
        {
          num: '۰۳',
          title: 'منفرد اور کسٹم تھیمز',
          body: 'کوئی پرانا ڈیزائن دہرایا نہیں جاتا؛ ہر اسٹیج اور رنگ آپ کے لباس اور ہال کے مطابق تیار ہوتا ہے۔',
        },
        {
          num: '۰۴',
          title: 'وقت پر مکمل تیاری',
          body: 'منظم ٹیم مہمانوں کی آمد سے کئی گھنٹے پہلے اسٹیج، روشنیوں اور پھولوں کی سجاوٹ مکمل کر لیتی ہے۔',
        },
      ],
    },
    packages: {
      kicker: 'پیکجز',
      sectionNum: '۰۷ / پیکجز',
      heading: 'منتخب',
      headingAccent: 'سہولیات',
      intro:
        'ہر تقریب کا بجٹ ہال اور پھولوں کی نوعیت کے مطابق ہوتا ہے۔ اپنا پسندیدہ پیکج منتخب کریں اور واٹس ایپ پر کوٹیشن حاصل کریں۔',
      ctaBtn: 'واٹس ایپ پر کوٹیشن لیں',
      tiers: [
        {
          id: 'essential',
          name: 'ایسنشل',
          subtitle: 'گھریلو تقریبات اور نکاح سیٹ اپ',
          features: [
            'تازہ پھولوں کی محراب یا خوبصورت بیک ڈراپ',
            'دولہا دلہن کے لیے ہم آہنگ نشستیں',
            'نرم فیری لائٹس اور خوبصورت لالٹینیں',
            'تازہ پھولوں کے گلدستے اور ویلکم بورڈ',
            'مکمل سیٹ اپ اور سمیٹنے کی ٹیم',
          ],
          whatsappMsg: 'السلام علیکم! براہ کرم ایسنشل پیکج کی تفصیلات اور قیمت بتائیں۔',
        },
        {
          id: 'signature',
          name: 'سگنیچر',
          subtitle: 'مکمل اسٹیج، واک وے اور مہمانوں کی میزیں',
          featured: true,
          badgeLabel: 'سب سے زیادہ پسندیدہ',
          features: [
            'چیری بلاسم درختوں یا پھولوں کی چھت کے ساتھ کسٹم اسٹیج',
            'روشن فلورل واک وے اور داخلی محراب',
            'مہمانوں کی میزوں کے لیے سینٹر پیسز اور شمعیں',
            'مکمل کلر پیلیٹ مشاورت اور ہال کا معائنہ',
            'تقریب کے دوران سائٹ پر نگراں موجود',
          ],
          whatsappMsg: 'السلام علیکم! ہمیں سگنیچر پیکج کے لیے کوٹیشن درکار ہے۔',
        },
        {
          id: 'royal',
          name: 'رائل',
          subtitle: 'کئی دنوں پر مشتمل مکمل شاہی سجاوٹ',
          features: [
            'مہندی، بارات اور ولیمہ کی مکمل آرٹ ڈائریکشن',
            'ہال کی پوری چھت پر پھول اور کرسٹل فانوس',
            'وی آئی پی لاؤنجز اور خصوصی فوٹو کارنرز',
            'شمعوں اور جدید روشنیوں کا دلکش امتزاج',
            'ترجیحی پروڈکشن ٹیم اور مکمل کوآرڈینیشن',
          ],
          whatsappMsg: 'السلام علیکم! ہم رائل پیکج کے بارے میں تفصیلی بات کرنا چاہتے ہیں۔',
        },
      ],
    },
    process: {
      kicker: 'طریقہ کار',
      sectionNum: '۰۸ / مراحل',
      heading: 'پہلے پیغام سے',
      headingAccent: 'حسین شام تک',
      steps: [
        {
          num: '۰۱',
          title: 'ہمیں پیغام بھیجیں',
          body: 'واٹس ایپ پر اپنی تاریخ، مقام اور پسند بتائیں تاکہ فوری مشاورت شروع ہو سکے۔',
        },
        {
          num: '۰۲',
          title: 'تصور اور موڈ بورڈ',
          body: 'ہم آپ کے لباس اور ہال کے مطابق رنگوں، پھولوں اور اسٹیج کا خاکہ تیار کرتے ہیں۔',
        },
        {
          num: '۰۳',
          title: 'سیٹ اپ اور سجاوٹ',
          body: 'ہماری ماہر ٹیم مقررہ وقت پر پہنچ کر اسٹیج، پھولوں اور روشنیوں کو حتمی شکل دیتی ہے۔',
        },
        {
          num: '۰۴',
          title: 'تقریب کا لطف اٹھائیں',
          body: 'بے فکر ہو کر اپنے پیاروں کے ساتھ خوبصورت ماحول اور یادگار لمحات کا جشن منائیں۔',
        },
      ],
    },
    testimonials: {
      kicker: 'خاندانوں کے تاثرات',
      sectionNum: '۰۹ / تعریفی کلمات',
      heading: 'فیصل آباد کے',
      headingAccent: 'خوشحال خاندان',
      items: [
        {
          quote: '[Add real client review]',
          author: '[Client Name & Family]',
          event: 'ولیمہ تقریب · فیصل آباد',
        },
        {
          quote: '[Add real client review]',
          author: '[Client Name & Family]',
          event: 'نکاح کی تقریب · فیصل آباد',
        },
        {
          quote: '[Add real client review]',
          author: '[Client Name & Family]',
          event: 'مہندی اور مائیوں · فیصل آباد',
        },
      ],
    },
    instagram: {
      kicker: 'اسٹوڈیو جرنل',
      heading: 'انسٹاگرام پر تازہ جھلکیاں',
      followBtn: 'فالو کریں',
    },
    faq: {
      kicker: 'اہم سوالات',
      sectionNum: '۱۰ / سوالات',
      heading: 'اکثر پوچھے گئے',
      headingAccent: 'سوالات',
      items: [
        {
          q: 'شادی یا تقریب کی بکنگ کتنے عرصے پہلے کرانی چاہیے؟',
          a: 'جیسے ہی آپ کی تاریخ اور ہال طے ہو، رابطہ کرنا بہتر ہے، خاص طور پر شادیوں کے مصروف موسم میں۔ گنجائش ہونے پر ہم کم وقت میں بھی نجی تقریبات کی سجاوٹ کرتے ہیں۔',
        },
        {
          q: 'آپ فیصل آباد میں کن مقامات پر سجاوٹ کرتے ہیں؟',
          a: 'ہم فیصل آباد اور گردونواح کی تمام مشہور مارکیز، بینکوئٹ ہالز، فارم ہاؤسز اور گھروں کے لان میں خدمات فراہم کرتے ہیں۔',
        },
        {
          q: 'کیا ہم اپنی مرضی کا رنگ یا منفرد تھیم بنوا سکتے ہیں؟',
          a: 'جی بالکل۔ چاہے ساکورا گلابی ہو یا روایتی گیندا اور سنہری رنگ، ہر ڈیزائن آپ کے ذوق کے مطابق نیا بنایا جاتا ہے۔',
        },
        {
          q: 'کیا آپ گھر پر نکاح، مائیوں اور سالگرہ کے چھوٹے سیٹ اپ بھی کرتے ہیں؟',
          a: 'جی ہاں، گھریلو نکاح، ڈھولکی، مائیوں اور سالگرہ کی سجاوٹ ہماری خاص مہارت ہے۔',
        },
        {
          q: 'مشاورت اور ادائیگی کا طریقہ کار کیا ہے؟',
          a: 'واٹس ایپ پر تفصیلات شیئر کر کے مفت مشاورت اور کوٹیشن حاصل کریں۔ بکنگ ایڈوانس سے محفوظ ہوتی ہے اور باقی ادائیگی طے شدہ مراحل میں کی جاتی ہے۔',
        },
      ],
    },
    contact: {
      kicker: 'گفتگو کا آغاز',
      sectionNum: '۱۱ / رابطہ اور پتہ',
      heading: 'آئیں آپ کے خواب کو',
      headingAccent: 'حقیقت بنائیں',
      intro:
        'براہ راست واٹس ایپ کریں، کال کریں، یا النجف کالونی فیصل آباد میں ہمارے اسٹوڈیو تشریف لائیں۔',
      whatsappTitle: 'براہ راست رابطہ',
      copyNumber: 'نمبر کاپی کریں',
      copiedToast: 'کاپی ہو گیا',
      callNow: 'کال کریں',
      chatWhatsapp: 'واٹس ایپ پر بات کریں',
      qrTitle: 'واٹس ایپ کے لیے اسکین کریں',
      qrSubtitle: 'فوری واٹس ایپ چیٹ کھولنے کے لیے اپنے فون کا کیمرہ یہاں رکھیں۔',
      findUsTitle: 'فیصل آباد میں ہمارا پتہ',
      copyAddress: 'پتہ کاپی کریں',
      getDirections: 'راستہ دیکھیں',
    },
    footer: {
      quickLinksTitle: 'روابط',
      visitTitle: 'اسٹوڈیو کا پتہ',
      urduBlessing: 'خوشیوں کے ہر لمحے میں برکت اور خوبصورتی شامل رہے',
      copyright: 'جملہ حقوق محفوظ ہیں۔',
    },
    floatingWa: {
      bubbleText: 'السلام علیکم! تقریب کی پلاننگ کر رہے ہیں؟ ہم سے بات کریں 👋',
      defaultMessage:
        'السلام علیکم پنک بلاسم ایونٹ! ہم فیصل آباد میں ایک تقریب کی سجاوٹ کے لیے رابطہ کر رہے ہیں۔',
      ariaLabel: 'واٹس ایپ پر بات کریں',
      dismissLabel: 'پیغام بند کریں',
    },
  },
};
