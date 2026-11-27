export type Language = 'en' | 'uz' | 'ru';

export type BookingServiceOption = 'standard' | 'express' | 'dry_cleaning' | 'combined';

export interface EstimateSummary {
  weightKg: number;
  isExpress: boolean;
  hotelDelivery: boolean;
  dryCleaningCount: number;
  estimatedUzs: number;
  serviceType: BookingServiceOption;
  summaryText: string;
}

export interface ServiceItemContent {
  num: string;
  title: string;
  description: string;
  highlight: string;
  actionLabel: string;
  targetService: BookingServiceOption;
}

export interface DryCleaningRateItem {
  id: string;
  name: string;
  priceUzs: number;
  note?: string;
}

export interface ReviewItem {
  name: string;
  origin: string;
  context: string;
  rating: number;
  quote: string;
  date: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface TranslationContent {
  langCode: Language;
  langLabel: string;
  flag: string;
  brand: {
    name: string;
    subtitle: string;
  };
  nav: {
    services: string;
    pricing: string;
    howItWorks: string;
    reviews: string;
    location: string;
    cta: string;
    menuOpen: string;
    menuClose: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    trustItems: [string, string, string];
    imageAlt: string;
    imageCaption: string;
    metrics: Array<{
      value: string;
      label: string;
    }>;
  };
  services: {
    sectionKicker: string;
    sectionTitle: string;
    sectionSubtitle: string;
    items: ServiceItemContent[];
  };
  calculator: {
    sectionKicker: string;
    sectionTitle: string;
    sectionSubtitle: string;
    widgetTitle: string;
    weightLabel: string;
    weightUnit: string;
    speedLabel: string;
    standardOption: string;
    standardRate: string;
    expressOption: string;
    expressRate: string;
    deliveryLabel: string;
    deliveryNote: string;
    dryCleanAddLabel: string;
    dryCleanAddHint: string;
    totalLabel: string;
    approxTouristNote: string;
    bookEstimateCta: string;
    rateTableTitle: string;
    rateTableSubtitle: string;
    washFoldRows: Array<{
      name: string;
      turnaround: string;
      price: string;
    }>;
    dryCleaningHeader: string;
    dryCleaningItems: DryCleaningRateItem[];
    repairRow: {
      name: string;
      note: string;
      price: string;
    };
    uzsUnit: string;
    deliveryFeeShort: string;
  };
  howItWorks: {
    sectionKicker: string;
    sectionTitle: string;
    sectionSubtitle: string;
    imageAlt: string;
    imageCaption: string;
    steps: Array<{
      stepNum: string;
      title: string;
      description: string;
    }>;
    paymentTitle: string;
    paymentMethods: string[];
  };
  reviews: {
    sectionKicker: string;
    sectionTitle: string;
    ratingScore: string;
    ratingScale: string;
    ratingSource: string;
    ratingSummary: string;
    items: ReviewItem[];
  };
  booking: {
    sectionKicker: string;
    sectionTitle: string;
    sectionSubtitle: string;
    prefilledBanner: string;
    clearPrefill: string;
    fields: {
      nameLabel: string;
      namePlaceholder: string;
      hotelLabel: string;
      hotelPlaceholder: string;
      contactLabel: string;
      contactPlaceholder: string;
      serviceLabel: string;
      serviceOptions: Record<BookingServiceOption, string>;
      pickupTimeLabel: string;
      pickupTimes: string[];
      notesLabel: string;
      notesPlaceholder: string;
    };
    submitCta: string;
    errors: {
      nameRequired: string;
      hotelRequired: string;
      contactInvalid: string;
    };
    confirmation: {
      title: string;
      subtitle: string;
      orderRefLabel: string;
      summaryLabels: {
        guest: string;
        location: string;
        contact: string;
        service: string;
        window: string;
        notes: string;
      };
      sendWhatsApp: string;
      sendTelegram: string;
      newOrder: string;
    };
    faqTitle: string;
    faqSubtitle: string;
    faqs: FaqItem[];
  };
  location: {
    sectionKicker: string;
    sectionTitle: string;
    sectionSubtitle: string;
    addressLabel: string;
    addressValue: string;
    plusCodeLabel: string;
    plusCodeValue: string;
    copyCode: string;
    copiedCode: string;
    hoursLabel: string;
    hoursValue: string;
    accessibilityNote: string;
    phoneLabel: string;
    phoneDisplay: string;
    quickActionsTitle: string;
    callNow: string;
    whatsappBtn: string;
    telegramBtn: string;
    googleMapsBtn: string;
    yandexGoBtn: string;
    mapCardTitle: string;
    mapCardNote: string;
  };
  footer: {
    tagline: string;
    copyright: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationContent> = {
  en: {
    langCode: 'en',
    langLabel: 'EN',
    flag: '🇬🇧',
    brand: {
      name: 'TASKIN',
      subtitle: 'CLEANING SERVICE',
    },
    nav: {
      services: 'Services',
      pricing: 'Pricing',
      howItWorks: 'How It Works',
      reviews: 'Reviews',
      location: 'Location',
      cta: 'Order Pickup / Delivery',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
    },
    hero: {
      kicker: 'Samarkand · Namozgoh Street · 4.3★ Google Rated',
      headline: 'Fresh, Spotless Clothes in 24 Hours in the Heart of Samarkand',
      subheadline:
        'Trusted by 4.3★ rated travelers and locals. Wash & fold by the kilo, professional dry cleaning, and direct hotel pickup & delivery.',
      primaryCta: 'Calculate Price & Book',
      secondaryCta: 'Call / WhatsApp Us',
      trustItems: [
        '24-Hour Turnaround',
        'Hotel Delivery Available',
        'Card & NFC Payments Accepted',
      ],
      imageAlt: 'Taskin Cleaning Service spotless laundry and dry cleaning studio in Samarkand',
      imageCaption: 'Open Daily 07:30 – 22:00 · 40,000 UZS / kg Standard Wash & Fold',
      metrics: [
        { value: '24 hrs', label: 'Standard Wash & Fold' },
        { value: '40,000 UZS', label: 'Per Kilogram Rate' },
        { value: '7–12 hrs', label: 'Express Same-Day Option' },
        { value: '4.3 / 5 ★', label: 'Verified Google Maps Score' },
      ],
    },
    services: {
      sectionKicker: 'Our Services',
      sectionTitle: 'Complete Garment Care for Travelers & Residents',
      sectionSubtitle:
        'From backpacker essentials washed with premium Downy detergents to tailored silk and wool dry cleaning, every order is weighed and inspected transparently.',
      items: [
        {
          num: '01.',
          title: 'Wash, Dry & Fold (By the Kilo)',
          description:
            'Ideal for travelers and backpackers. Sorted by color and fabric, washed with premium detergents, and returned neatly folded or on hangers.',
          highlight: '40,000 UZS / kg · Ready in 24h',
          actionLabel: 'Estimate Wash & Fold',
          targetService: 'standard',
        },
        {
          num: '02.',
          title: 'Professional Dry Cleaning (Ximchistka)',
          description:
            'Suits, coats, silk dresses, delicate fabrics, and stubborn stain removal handled on industrial-grade dry cleaning equipment.',
          highlight: 'Per-item pricing · Gentle care',
          actionLabel: 'Book Dry Cleaning',
          targetService: 'dry_cleaning',
        },
        {
          num: '03.',
          title: 'Express Same-Day Service',
          description:
            'Tight train or flight schedule from Samarkand? Get urgent washing, drying, and pressing completed within 7 to 12 hours.',
          highlight: '+50% express fee · 60,000 UZS / kg',
          actionLabel: 'Request Express',
          targetService: 'express',
        },
        {
          num: '04.',
          title: 'Hotel Pickup & Delivery',
          description:
            'Convenient courier or Yandex delivery straight to your hotel reception or guesthouse anywhere in Samarkand—no need to carry heavy bags.',
          highlight: 'All Samarkand hotels & guesthouses',
          actionLabel: 'Schedule Hotel Pickup',
          targetService: 'standard',
        },
        {
          num: '05.',
          title: 'Minor Repairs',
          description:
            'Loose buttons sewn back securely and quick seam stitching available upon request alongside your wash or dry-cleaning order.',
          highlight: 'Button sewing & quick stitching',
          actionLabel: 'Add to Booking',
          targetService: 'combined',
        },
      ],
    },
    calculator: {
      sectionKicker: 'Transparent Pricing',
      sectionTitle: 'Interactive Price Calculator & Rate Card',
      sectionSubtitle:
        'No hidden tourist markups. Slide to estimate your laundry weight in Uzbek Som with approximate USD and EUR equivalents.',
      widgetTitle: 'Estimate Your Order',
      weightLabel: 'Laundry Weight',
      weightUnit: 'kg',
      speedLabel: 'Turnaround Speed',
      standardOption: 'Standard 24h',
      standardRate: '40,000 UZS/kg',
      expressOption: 'Express 7–12h (+50%)',
      expressRate: '60,000 UZS/kg',
      deliveryLabel: 'Hotel Pickup & Return Delivery',
      deliveryNote: 'Round-trip courier / Yandex delivery in Samarkand (+25,000 UZS est.)',
      dryCleanAddLabel: 'Add Dry Cleaning Items (Optional)',
      dryCleanAddHint: 'Combine suits or coats with your kilo laundry',
      totalLabel: 'Estimated Total',
      approxTouristNote: 'Approx. tourist equivalents (~1 USD = 12,800 UZS · ~1 EUR = 13,600 UZS)',
      bookEstimateCta: 'Book This Estimate',
      rateTableTitle: 'Standard & Dry Cleaning Rates',
      rateTableSubtitle: 'Exact per-kilogram and per-garment pricing',
      washFoldRows: [
        {
          name: 'Standard Wash, Dry & Fold',
          turnaround: 'Ready in 24 hours',
          price: '40,000 UZS / kg',
        },
        {
          name: 'Express Same-Day Wash & Fold',
          turnaround: '7–12 hours (+50%)',
          price: '60,000 UZS / kg',
        },
      ],
      dryCleaningHeader: 'Dry Cleaning (Per Item)',
      dryCleaningItems: [
        { id: 'shirt', name: 'Shirt / Blouse', priceUzs: 35000 },
        { id: 'trousers', name: 'Trousers / Jeans', priceUzs: 45000 },
        { id: 'dress', name: 'Dress / Delicate Garment', priceUzs: 85000 },
        { id: 'suit', name: '2-Piece Suit', priceUzs: 95000 },
        { id: 'coat', name: 'Coat / Outerwear Jacket', priceUzs: 110000 },
      ],
      repairRow: {
        name: 'Minor Repairs (Buttons / Stitching)',
        note: 'Upon request',
        price: 'From 15,000 UZS',
      },
      uzsUnit: 'UZS',
      deliveryFeeShort: '+25,000 UZS delivery',
    },
    howItWorks: {
      sectionKicker: '3 Simple Steps',
      sectionTitle: 'How It Works for Samarkand Visitors',
      sectionSubtitle:
        'Spend your day exploring Registan and Shah-i-Zinda while we handle your laundry from hotel pickup to fresh return.',
      imageAlt: 'Freshly packed laundry garment bag and folded parcel at a boutique Samarkand hotel reception',
      imageCaption: 'Delivered neatly folded or on hangers directly to your hotel reception.',
      steps: [
        {
          stepNum: '01.',
          title: 'Drop Off or Request Hotel Pickup',
          description:
            'Visit us on Namozgoh St. (open 07:30–22:00) or book pickup directly from your hotel via WhatsApp, Telegram, or our online form.',
        },
        {
          stepNum: '02.',
          title: 'We Weigh, Sort, Wash & Press',
          description:
            'Your garments are weighed transparently, sorted by color and fabric, washed with premium detergents like Downy, dried, and neatly folded or pressed.',
        },
        {
          stepNum: '03.',
          title: 'Fresh Return & Easy Payment',
          description:
            'Pick up within 24 hours (or 7–12 hours Express) or receive at your hotel reception. Pay by Cash, Visa/Mastercard, Uzcard/Humo, or contactless NFC.',
        },
      ],
      paymentTitle: 'Accepted Payment Methods',
      paymentMethods: ['Cash (UZS)', 'Visa / Mastercard', 'Uzcard / Humo', 'Apple Pay / Google Pay NFC'],
    },
    reviews: {
      sectionKicker: 'Traveler & Local Proof',
      sectionTitle: 'Trusted Across Samarkand',
      ratingScore: '4.3',
      ratingScale: '/ 5.0',
      ratingSource: 'Google Maps Verified Rating',
      ratingSummary:
        'Praised for honest 40,000 UZS/kg pricing, gentle stain removal, and reliable delivery to city-center hotels.',
      items: [
        {
          name: 'Claire Bennett',
          origin: 'Traveler from UK',
          context: 'Hotel Volidam Stay · 4 kg Wash & Fold',
          rating: 5,
          quote:
            'Life-saver halfway through our Uzbekistan trip. Messaged on WhatsApp in the morning, picked up from Hotel Volidam reception, and returned spotless and folded in under 24 hours at 40,000 UZS/kg.',
          date: 'October 2026',
        },
        {
          name: 'Marco Bellini',
          origin: 'Tour Leader, Milan',
          context: 'City Center Guesthouse · Stain Removal & Suit',
          rating: 5,
          quote:
            'Removed a stubborn coffee stain from my linen blazer without damaging the fabric. Staff speak helpful English and Russian, and NFC card payment worked effortlessly.',
          date: 'September 2026',
        },
        {
          name: 'Aziza Karimova',
          origin: 'Samarkand Resident',
          context: 'Namozgoh District · Coats & Dry Cleaning',
          rating: 5,
          quote:
            'We bring our winter coats and formal wear here every season. Everything comes back smelling genuinely fresh, neatly hung, and always ready on schedule.',
          date: 'November 2026',
        },
      ],
    },
    booking: {
      sectionKicker: 'Online Booking',
      sectionTitle: 'Order Hotel Pickup or Drop-Off',
      sectionSubtitle:
        'Fill in your hotel or address details below. No upfront payment required—you pay only after weighing and inspection.',
      prefilledBanner: 'Estimate attached from calculator:',
      clearPrefill: 'Clear',
      fields: {
        nameLabel: 'Full Name',
        namePlaceholder: 'e.g., Daniel Miller',
        hotelLabel: 'Hotel Name & Room Number (or Address)',
        hotelPlaceholder: 'e.g., Hotel Volidam, Room 204 / Registan area',
        contactLabel: 'Phone, WhatsApp, or Telegram',
        contactPlaceholder: 'e.g., +998 90 123 45 67 or @username',
        serviceLabel: 'Service Type',
        serviceOptions: {
          standard: 'Standard Wash & Fold (24h · 40,000 UZS/kg)',
          express: 'Express Same-Day (7–12h · 60,000 UZS/kg)',
          dry_cleaning: 'Professional Dry Cleaning (Ximchistka)',
          combined: 'Wash & Fold + Dry Cleaning / Minor Repairs',
        },
        pickupTimeLabel: 'Preferred Pickup Time',
        pickupTimes: [
          'Morning (08:00 – 11:00)',
          'Midday (11:00 – 14:00)',
          'Afternoon (14:00 – 18:00)',
          'Evening (18:00 – 21:00)',
          'I will drop off at Namozgoh St.',
        ],
        notesLabel: 'Special Notes (Optional)',
        notesPlaceholder: 'e.g., ~4 kg laundry, delicate silk scarf, button needs sewing',
      },
      submitCta: 'Confirm Pickup Request',
      errors: {
        nameRequired: 'Please enter your name.',
        hotelRequired: 'Please enter your hotel name, room number, or street address.',
        contactInvalid: 'Please enter a valid phone number or Telegram @username.',
      },
      confirmation: {
        title: 'Pickup Request Prepared',
        subtitle:
          'Your booking summary is ready. Tap WhatsApp or Telegram below to dispatch directly to our Namozgoh desk for instant confirmation.',
        orderRefLabel: 'Reference',
        summaryLabels: {
          guest: 'Guest',
          location: 'Hotel / Address',
          contact: 'Contact',
          service: 'Service',
          window: 'Pickup Window',
          notes: 'Notes',
        },
        sendWhatsApp: 'Send via WhatsApp',
        sendTelegram: 'Send via Telegram',
        newOrder: 'Submit Another Request',
      },
      faqTitle: 'Frequently Asked Questions',
      faqSubtitle: 'Quick answers before you pack your laundry bag',
      faqs: [
        {
          question: 'How long does standard wash & fold take?',
          answer:
            'Standard wash, dry, and fold orders are ready within 24 hours. Need clothes before an evening Afrosiyob train? Choose our Express 7–12 hour service (+50%).',
        },
        {
          question: 'Can you pick up and deliver if I am out sightseeing?',
          answer:
            'Yes. You can leave your laundry bag with your hotel or guesthouse reception, and we will return the freshly packed bag back to reception with a clear weight receipt.',
        },
        {
          question: 'Which payment methods are accepted?',
          answer:
            'We accept cash in UZS, international Visa & Mastercard, local Uzcard & Humo cards, as well as contactless NFC payments (Apple Pay / Google Pay).',
        },
        {
          question: 'What detergents do you use for traveler clothes?',
          answer:
            'We sort colors carefully and wash with gentle, high-grade detergents and Downy fabric care so everyday travel clothes and delicate items stay fresh and soft.',
        },
        {
          question: 'Is there a minimum weight requirement?',
          answer:
            'Even small solo-traveler loads are welcome. Orders are weighed accurately on our counter scale and billed strictly at 40,000 UZS/kg (standard) or 60,000 UZS/kg (express).',
        },
      ],
    },
    location: {
      sectionKicker: 'Visit or Contact Us',
      sectionTitle: 'Central Samarkand Location & Daily Hours',
      sectionSubtitle:
        'Conveniently situated on Namozgoh Street near central hotels, with wheelchair-accessible entrance and customer parking.',
      addressLabel: 'Address',
      addressValue: 'Namozgoh Street, 140100, Samarkand, Uzbekistan',
      plusCodeLabel: 'Google Plus Code',
      plusCodeValue: 'JXPF+R4 Samarkand',
      copyCode: 'Copy Plus Code',
      copiedCode: 'Copied!',
      hoursLabel: 'Working Hours',
      hoursValue: 'Daily, 07:30 – 22:00',
      accessibilityNote: 'Wheelchair-accessible entrance & dedicated parking available',
      phoneLabel: 'Direct Phone',
      phoneDisplay: '+998 55 706 00 30',
      quickActionsTitle: 'Instant Navigation & Messaging',
      callNow: 'Call +998 55 706 00 30',
      whatsappBtn: 'WhatsApp',
      telegramBtn: 'Telegram',
      googleMapsBtn: 'Open in Google Maps',
      yandexGoBtn: 'Open in Yandex Go',
      mapCardTitle: 'Taskin Cleaning Service · Namozgoh St.',
      mapCardNote: '5–10 min ride from Registan Square & University Boulevard hotels',
    },
    footer: {
      tagline: 'Samarkand’s 24-hour laundry, dry cleaning & hotel pickup studio.',
      copyright: '© 2026 Taskin Tozalash Xizmati (Taskin Cleaning Service). Samarkand, Uzbekistan.',
    },
  },

  uz: {
    langCode: 'uz',
    langLabel: 'UZ',
    flag: '🇺🇿',
    brand: {
      name: 'TASKIN',
      subtitle: 'TOZALASH XIZMATI',
    },
    nav: {
      services: 'Xizmatlar',
      pricing: 'Narxlar',
      howItWorks: 'Qanday ishlaydi',
      reviews: 'Sharhlar',
      location: 'Manzil',
      cta: 'Buyurtma berish',
      menuOpen: 'Menyuni ochish',
      menuClose: 'Menyuni yopish',
    },
    hero: {
      kicker: 'Samarqand · Namozgoh ko‘chasi · Google’da 4.3★ reyting',
      headline: 'Samarqand markazida 24 soat ichida toza va beg‘ubor kiyimlar',
      subheadline:
        'Sayyohlar va mahalliy aholi ishonchini qozongan 4.3★ xizmat. Kilogramm bo‘yicha yuvish va taxlash, professional ximchistka hamda mehmonxonadan olib ketish va yetkazib berish.',
      primaryCta: 'Narxni hisoblash va buyurtma',
      secondaryCta: 'Qo‘ng‘iroq / WhatsApp',
      trustItems: [
        '24 soatda tayyor',
        'Mehmonxonaga yetkazib berish',
        'Karta va NFC to‘lovlar qabul qilinadi',
      ],
      imageAlt: 'Samarqanddagi Taskin Tozalash Xizmati zamonaviy kirxona va ximchistka studiyasi',
      imageCaption: 'Har kuni 07:30 – 22:00 · Standart yuvish 40 000 so‘m / kg',
      metrics: [
        { value: '24 soat', label: 'Standart yuvish muddati' },
        { value: '40 000 so‘m', label: '1 kilogramm narxi' },
        { value: '7–12 soat', label: 'Tezkor ekspress xizmat' },
        { value: '4.3 / 5 ★', label: 'Google Maps bahosi' },
      ],
    },
    services: {
      sectionKicker: 'Xizmatlarimiz',
      sectionTitle: 'Mehmonlar va Samarqand aholisi uchun to‘liq parvarish',
      sectionSubtitle:
        'Sifatli Downy vositalari bilan kundalik kiyimlarni yuvishdan tortib nozik ipak va jun kiyimlar ximchistkasigacha — har bir buyurtma aniq tarozida o‘lchanadi.',
      items: [
        {
          num: '01.',
          title: 'Yuvish, quritish va taxlash (Kg bo‘yicha)',
          description:
            'Sayyohlar va oilalar uchun qulay. Rang va matoga qarab saralanadi, sifatli vositalarda yuviladi va chiroyli taxlangan yoki ilgichda qaytariladi.',
          highlight: '40 000 so‘m / kg · 24 soatda tayyor',
          actionLabel: 'Narxni hisoblash',
          targetService: 'standard',
        },
        {
          num: '02.',
          title: 'Professional Ximchistka',
          description:
            'Kostyumlar, paltolar, nozik matolar va qiyin dog‘larni sanoat darajasidagi maxsus uskunalar yordamida ehtiyotkorlik bilan tozalash.',
          highlight: 'Dona narxida · Nozik parvarish',
          actionLabel: 'Ximchistka buyurtmasi',
          targetService: 'dry_cleaning',
        },
        {
          num: '03.',
          title: 'Ekspress (Shu kunning o‘zida)',
          description:
            'Poyezd yoki parvozga shoshilyapsizmi? Shoshilinch buyurtmalarni 7–12 soat ichida yuvib, quritib va dazmollab beramiz.',
          highlight: '+50% ekspress ustama · 60 000 so‘m / kg',
          actionLabel: 'Ekspress tanlash',
          targetService: 'express',
        },
        {
          num: '04.',
          title: 'Mehmonxonadan olib ketish va yetkazish',
          description:
            'Samarqanddagi istalgan mehmonxona yoki mehmon uyiga kuryer yoki Yandex orqali qulay olib ketish va qaytarib yetkazib berish.',
          highlight: 'Barcha mehmonxonalar bo‘ylab',
          actionLabel: 'Kuryer chaqirish',
          targetService: 'standard',
        },
        {
          num: '05.',
          title: 'Mayda ta’mirlash ishlari',
          description:
            'Buyurtmangiz bilan birga tushib qolgan tugmalarni tikish va mayda choklarni tezda tuzatib berish xizmati.',
          highlight: 'Tugma qadash va chok tikish',
          actionLabel: 'Buyurtmaga qo‘shish',
          targetService: 'combined',
        },
      ],
    },
    calculator: {
      sectionKicker: 'Shaffof narxlar',
      sectionTitle: 'Onlayn narx kalkulyatori va tariflar jadvali',
      sectionSubtitle:
        'Hech qanday yashirin to‘lovlarsiz. Kiyim vaznini tanlang va taxminiy narxni so‘m, USD va EUR ekvivalentida darhol ko‘ring.',
      widgetTitle: 'Buyurtma narxini hisoblash',
      weightLabel: 'Kiyimlar vazni',
      weightUnit: 'kg',
      speedLabel: 'Tayyor bo‘lish muddati',
      standardOption: 'Standart 24 soat',
      standardRate: '40 000 so‘m/kg',
      expressOption: 'Ekspress 7–12 soat (+50%)',
      expressRate: '60 000 so‘m/kg',
      deliveryLabel: 'Mehmonxonadan olib ketish va yetkazish',
      deliveryNote: 'Samarqand bo‘ylab borish-kelish kuryer / Yandex (+25 000 so‘m taxm.)',
      dryCleanAddLabel: 'Ximchistka kiyimlarini qo‘shish (Ixtiyoriy)',
      dryCleanAddHint: 'Kilogrammli yuvishga kostyum yoki palto qo‘shing',
      totalLabel: 'Taxminiy jami summa',
      approxTouristNote: 'Sayyohlar uchun taxminiy kurs (~1 USD = 12 800 so‘m · ~1 EUR = 13 600 so‘m)',
      bookEstimateCta: 'Shu hisob bilan buyurtma berish',
      rateTableTitle: 'Asosiy tariflar va ximchistka',
      rateTableSubtitle: 'Kilogramm va dona bo‘yicha aniq narxlar',
      washFoldRows: [
        {
          name: 'Standart yuvish, quritish va taxlash',
          turnaround: '24 soat ichida tayyor',
          price: '40 000 so‘m / kg',
        },
        {
          name: 'Ekspress (shu kuni) yuvish va taxlash',
          turnaround: '7–12 soat (+50%)',
          price: '60 000 so‘m / kg',
        },
      ],
      dryCleaningHeader: 'Ximchistka (Har bir kiyim uchun)',
      dryCleaningItems: [
        { id: 'shirt', name: 'Ko‘ylak / Bluzka', priceUzs: 35000 },
        { id: 'trousers', name: 'Shim / Jinsi', priceUzs: 45000 },
        { id: 'dress', name: 'Ko‘ylak (ayollar) / Nozik mato', priceUzs: 85000 },
        { id: 'suit', name: '2 qismli kostyum', priceUzs: 95000 },
        { id: 'coat', name: 'Palto / Ustki kurtka', priceUzs: 110000 },
      ],
      repairRow: {
        name: 'Mayda ta’mir (Tugma / Chok)',
        note: 'So‘rov bo‘yicha',
        price: '15 000 so‘mdan',
      },
      uzsUnit: 'so‘m',
      deliveryFeeShort: '+25 000 so‘m yetkazish',
    },
    howItWorks: {
      sectionKicker: '3 ta oddiy qadam',
      sectionTitle: 'Buyurtma berish jarayoni qanday ishlaydi',
      sectionSubtitle:
        'Siz Registon va Shohi Zindani tomosha qilayotganingizda, biz kiyimlaringizni yuvib mehmonxonangizga yetkazib beramiz.',
      imageAlt: 'Samarqanddagi mehmonxona qabulxonasida toza qadoqlangan kiyimlar to‘plami',
      imageCaption: 'Kiyimlar taxlangan yoki maxsus g‘ilofda mehmonxona qabulxonasiga topshiriladi.',
      steps: [
        {
          stepNum: '01.',
          title: 'Olib keling yoki kuryer chaqiring',
          description:
            'Namozgoh ko‘chasidagi filialimizga tashrif buyuring (07:30–22:00) yoki WhatsApp, Telegram yo sayt orqali mehmonxonadan olib ketishni buyurtma qiling.',
        },
        {
          stepNum: '02.',
          title: 'O‘lchaymiz, saralaymiz va yuvamiz',
          description:
            'Kiyimlar aniq o‘lchanadi, rangiga ko‘ra ajratiladi, Downy kabi sifatli vositalar bilan yuviladi, quritiladi va chiroyli taxlanadi.',
        },
        {
          stepNum: '03.',
          title: '24 soatda qabul qilib oling',
          description:
            '24 soat ichida (yoki Ekspress 7–12 soatda) olib keting yoxud mehmonxona resepshnida qabul qiling. Naqd, Visa/Mastercard, Uzcard/Humo yoki NFC orqali to‘lang.',
        },
      ],
      paymentTitle: 'Qulay to‘lov turlari',
      paymentMethods: ['Naqd pul (so‘m)', 'Visa / Mastercard', 'Uzcard / Humo', 'Apple Pay / Google Pay NFC'],
    },
    reviews: {
      sectionKicker: 'Mijozlar fikri',
      sectionTitle: 'Samarqand mehmonlari va aholisi bahosi',
      ratingScore: '4.3',
      ratingScale: '/ 5.0',
      ratingSource: 'Google Maps’dagi tasdiqlangan reyting',
      ratingSummary:
        '40 000 so‘m/kg halol narx, dog‘larni sifatli ketkazish va markaziy mehmonxonalarga tezkor yetkazib berish uchun yuqori baholangan.',
      items: [
        {
          name: 'Claire Bennett',
          origin: 'Buyuk Britaniyadan sayyoh',
          context: 'Hotel Volidam · 4 kg yuvish va taxlash',
          rating: 5,
          quote:
            'O‘zbekiston bo‘ylab sayohatimizning o‘rtasida juda asqatdi. Ertalab WhatsApp orqali yozdik, Hotel Volidam qabulxonasidan olib ketishdi va 24 soatga qolmay 40 000 so‘m/kg narxda top-toza qilib qaytarishdi.',
          date: 'Oktabr 2026',
        },
        {
          name: 'Marco Bellini',
          origin: 'Guruh rahbari, Milan',
          context: 'Markaziy mehmonxona · Dog‘ ketkazish',
          rating: 5,
          quote:
            'Zig‘ir matoli pidjagimdagi qiyin kofe dog‘ini matoga zarar yetkazmasdan ketkazib berishdi. Xodimlar ingliz va rus tillarida bemalol gaplashadi, NFC karta ham muammosiz ishladi.',
          date: 'Sentabr 2026',
        },
        {
          name: 'Aziza Karimova',
          origin: 'Samarqandlik mijoz',
          context: 'Namozgoh mahallasi · Palto va ximchistka',
          rating: 5,
          quote:
            'Har mavsum qishki paltolar va bayramona kiyimlarni shu yerga topshiramiz. Hidi yoqimli, dazmoli tekis va har doim aytilgan vaqtda tayyor bo‘ladi.',
          date: 'Noyabr 2026',
        },
      ],
    },
    booking: {
      sectionKicker: 'Onlayn buyurtma',
      sectionTitle: 'Olib ketish yoki topshirishga yozilish',
      sectionSubtitle:
        'Mehmonxona yoki manzilingizni kiriting. Oldindan to‘lov talab qilinmaydi — to‘lov tarozida o‘lchangandan keyin amalga oshiriladi.',
      prefilledBanner: 'Kalkulyatordan hisob biriktirildi:',
      clearPrefill: 'Tozalash',
      fields: {
        nameLabel: 'Ismingiz',
        namePlaceholder: 'Masalan, Jasur Alimov',
        hotelLabel: 'Mehmonxona nomi va xona raqami (yoki manzil)',
        hotelPlaceholder: 'Masalan, Hotel Volidam, 204-xona / Registon atrofi',
        contactLabel: 'Telefon, WhatsApp yoki Telegram',
        contactPlaceholder: 'Masalan, +998 90 123 45 67 yoki @username',
        serviceLabel: 'Xizmat turi',
        serviceOptions: {
          standard: 'Standart yuvish va taxlash (24 soat · 40 000 so‘m/kg)',
          express: 'Ekspress shu kunning o‘zida (7–12 soat · 60 000 so‘m/kg)',
          dry_cleaning: 'Professional ximchistka',
          combined: 'Yuvish + Ximchistka / Mayda ta’mir',
        },
        pickupTimeLabel: 'Qulay olib ketish vaqti',
        pickupTimes: [
          'Ertalab (08:00 – 11:00)',
          'Tushlik (11:00 – 14:00)',
          'Kunduzi (14:00 – 18:00)',
          'Kechqurun (18:00 – 21:00)',
          'O‘zim Namozgoh ko‘chasiga olib boraman',
        ],
        notesLabel: 'Qo‘shimcha izoh (Ixtiyoriy)',
        notesPlaceholder: 'Masalan, ~4 kg kir, nozik ipak ro‘mol, tugma tikish kerak',
      },
      submitCta: 'Buyurtmani tasdiqlash',
      errors: {
        nameRequired: 'Iltimos, ismingizni kiriting.',
        hotelRequired: 'Iltimos, mehmonxona nomi yoki manzilingizni kiriting.',
        contactInvalid: 'Iltimos, to‘g‘ri telefon raqami yoki Telegram @username kiriting.',
      },
      confirmation: {
        title: 'Buyurtma ma’lumoti tayyor',
        subtitle:
          'Tezkor tasdiqlash uchun quyidagi WhatsApp yoki Telegram tugmasi orqali tayyor xabarni Namozgoh filialimizga yuboring.',
        orderRefLabel: 'Buyurtma raqami',
        summaryLabels: {
          guest: 'Mijoz',
          location: 'Mehmonxona / Manzil',
          contact: 'Aloqa',
          service: 'Xizmat',
          window: 'Vaqt oralig‘i',
          notes: 'Izoh',
        },
        sendWhatsApp: 'WhatsApp orqali yuborish',
        sendTelegram: 'Telegram orqali yuborish',
        newOrder: 'Yangi buyurtma yuborish',
      },
      faqTitle: 'Ko‘p beriladigan savollar',
      faqSubtitle: 'Kiyimlaringizni topshirishdan oldin foydali ma’lumotlar',
      faqs: [
        {
          question: 'Standart yuvish va taxlash qancha vaqt oladi?',
          answer:
            'Standart buyurtmalar 24 soat ichida tayyor bo‘ladi. Agar kechki Afrosiyob poyezdigacha ulgurishingiz kerak bo‘lsa, 7–12 soatlik Ekspress xizmatimizdan (+50%) foydalaning.',
        },
        {
          question: 'Sayrda bo‘lganimda mehmonxonaga yetkazib berasizmi?',
          answer:
            'Ha, albatta. Kir xaltangizni mehmonxona qabulxonasida qoldirishingiz mumkin — biz toza kiyimlarni vazn cheki bilan resepshnga yetkazib qo‘yamiz.',
        },
        {
          question: 'Qanday to‘lov usullari mavjud?',
          answer:
            'Naqd so‘m, Visa / Mastercard, Uzcard / Humo kartalari hamda Apple Pay / Google Pay NFC orqali to‘lash mumkin.',
        },
        {
          question: 'Qanday yuvish vositalaridan foydalanasiz?',
          answer:
            'Kiyimlarni rangiga qarab ajratamiz va matoga zarar yetkazmaydigan sifatli vositalar hamda Downy konditsionerlaridan foydalanamiz.',
        },
        {
          question: 'Minimal vazn cheklovi bormi?',
          answer:
            'Yo‘q, yakka sayyohlarning kichik buyurtmalarini ham qabul qilamiz. Narx aniq tarozida 40 000 so‘m/kg (standart) yoki 60 000 so‘m/kg (ekspress) bo‘yicha hisoblanadi.',
        },
      ],
    },
    location: {
      sectionKicker: 'Manzil va aloqa',
      sectionTitle: 'Samarqand markazidagi joylashuv va ish vaqti',
      sectionSubtitle:
        'Markaziy mehmonxonalar yaqinidagi Namozgoh ko‘chasida joylashganmiz. Nogironlar aravachasi uchun kirish va avtoturargoh mavjud.',
      addressLabel: 'Manzil',
      addressValue: 'Namozgoh ko‘chasi, 140100, Samarqand, O‘zbekiston',
      plusCodeLabel: 'Google Plus Code',
      plusCodeValue: 'JXPF+R4 Samarkand',
      copyCode: 'Plus Code nusxalash',
      copiedCode: 'Nusxalandi!',
      hoursLabel: 'Ish vaqti',
      hoursValue: 'Har kuni, 07:30 – 22:00',
      accessibilityNote: 'Nogironlar aravachasi uchun qulay kirish va avtoturargoh bor',
      phoneLabel: 'Telefon raqami',
      phoneDisplay: '+998 55 706 00 30',
      quickActionsTitle: 'Tezkor xarita va messenjerlar',
      callNow: '+998 55 706 00 30 ga qo‘ng‘iroq',
      whatsappBtn: 'WhatsApp',
      telegramBtn: 'Telegram',
      googleMapsBtn: 'Google Maps’da ochish',
      yandexGoBtn: 'Yandex Go’da ochish',
      mapCardTitle: 'Taskin Tozalash Xizmati · Namozgoh ko‘chasi',
      mapCardNote: 'Registon maydoni va Universitet xiyobonidan 5–10 daqiqalik yo‘l',
    },
    footer: {
      tagline: 'Samarqanddagi 24 soatlik kirxona, ximchistka va mehmonxonaga yetkazib berish studiyasi.',
      copyright: '© 2026 Taskin Tozalash Xizmati. Samarqand, O‘zbekiston.',
    },
  },

  ru: {
    langCode: 'ru',
    langLabel: 'RU',
    flag: '🇷🇺',
    brand: {
      name: 'TASKIN',
      subtitle: 'CLEANING SERVICE',
    },
    nav: {
      services: 'Услуги',
      pricing: 'Цены',
      howItWorks: 'Как это работает',
      reviews: 'Отзывы',
      location: 'Контакты',
      cta: 'Заказать забор / доставку',
      menuOpen: 'Открыть меню',
      menuClose: 'Закрыть меню',
    },
    hero: {
      kicker: 'Самарканд · ул. Намозгох · Рейтинг 4.3★ в Google',
      headline: 'Свежая и безупречно чистая одежда за 24 часа в сердце Самарканда',
      subheadline:
        'Нам доверяют туристы и жители города (рейтинг 4.3★). Стирка и сушка на вес, профессиональная химчистка и прямая доставка в отель.',
      primaryCta: 'Рассчитать цену и заказать',
      secondaryCta: 'Позвонить / WhatsApp',
      trustItems: [
        'Готовность за 24 часа',
        'Доставка в отели',
        'Оплата картой и NFC',
      ],
      imageAlt: 'Современная прачечная и химчистка Taskin Cleaning Service в Самарканде',
      imageCaption: 'Ежедневно 07:30 – 22:00 · Стирка и складка 40 000 сум / кг',
      metrics: [
        { value: '24 часа', label: 'Стандартная готовность' },
        { value: '40 000 сум', label: 'Стоимость за килограмм' },
        { value: '7–12 часов', label: 'Экспресс-стирка день в день' },
        { value: '4.3 / 5 ★', label: 'Рейтинг на Google Картах' },
      ],
    },
    services: {
      sectionKicker: 'Наши услуги',
      sectionTitle: 'Профессиональный уход за одеждой для туристов и жителей',
      sectionSubtitle:
        'От повседневной стирки с премиальными средствами Downy до бережной химчистки костюмов и шелка — каждый заказ точно взвешивается при приеме.',
      items: [
        {
          num: '01.',
          title: 'Стирка, сушка и аккуратная складка (на кг)',
          description:
            'Идеально для путешественников. Сортируем по цвету и типу ткани, стираем качественными средствами и возвращаем аккуратно сложенными или на плечиках.',
          highlight: '40 000 сум / кг · Готовность 24 ч',
          actionLabel: 'Рассчитать стирку',
          targetService: 'standard',
        },
        {
          num: '02.',
          title: 'Профессиональная химчистка',
          description:
            'Костюмы, пальто, деликатные ткани и выведение сложных пятен на промышленном оборудовании с бережным контролем температуры.',
          highlight: 'Поштучный прайс · Бережный уход',
          actionLabel: 'Заказать химчистку',
          targetService: 'dry_cleaning',
        },
        {
          num: '03.',
          title: 'Экспресс-сервис день в день',
          description:
            'Скоро поезд или вылет? Срочная стирка, сушка и глажка будут готовы всего за 7–12 часов.',
          highlight: '+50% за срочность · 60 000 сум / кг',
          actionLabel: 'Выбрать экспресс',
          targetService: 'express',
        },
        {
          num: '04.',
          title: 'Забор и доставка в отель',
          description:
            'Удобный курьер или доставка Яндекс прямо на ресепшн вашего отеля или гостевого дома в любой точке Самарканда.',
          highlight: 'Все отели и гостевые дома города',
          actionLabel: 'Вызвать курьера',
          targetService: 'standard',
        },
        {
          num: '05.',
          title: 'Мелкий ремонт одежды',
          description:
            'Пришивание пуговиц и быстрая подшивка швов по запросу вместе с вашим основным заказом.',
          highlight: 'Пуговицы и быстрый ремонт швов',
          actionLabel: 'Добавить к заказу',
          targetService: 'combined',
        },
      ],
    },
    calculator: {
      sectionKicker: 'Прозрачные цены',
      sectionTitle: 'Интерактивный калькулятор и прайс-лист',
      sectionSubtitle:
        'Честные фиксированные тарифы без наценок. Выберите вес в килограммах и сразу увидите стоимость в сумах, а также ориентир в USD и EUR.',
      widgetTitle: 'Рассчитайте стоимость заказа',
      weightLabel: 'Вес белья',
      weightUnit: 'кг',
      speedLabel: 'Срок исполнения',
      standardOption: 'Стандарт 24 ч',
      standardRate: '40 000 сум/кг',
      expressOption: 'Экспресс 7–12 ч (+50%)',
      expressRate: '60 000 сум/кг',
      deliveryLabel: 'Забор и доставка в отель',
      deliveryNote: 'Курьер / Яндекс туда и обратно по Самарканду (+25 000 сум ориент.)',
      dryCleanAddLabel: 'Добавить вещи в химчистку (по желанию)',
      dryCleanAddHint: 'Объедините стирку на вес и химчистку костюмов',
      totalLabel: 'Ориентировочная сумма',
      approxTouristNote: 'Ориентир для туристов (~1 USD = 12 800 сум · ~1 EUR = 13 600 сум)',
      bookEstimateCta: 'Оформить по этому расчету',
      rateTableTitle: 'Тарифы на стирку и химчистку',
      rateTableSubtitle: 'Прозрачные цены за килограмм и за вещь',
      washFoldRows: [
        {
          name: 'Стандартная стирка, сушка и складка',
          turnaround: 'Готовность за 24 часа',
          price: '40 000 сум / кг',
        },
        {
          name: 'Экспресс-стирка день в день',
          turnaround: '7–12 часов (+50%)',
          price: '60 000 сум / кг',
        },
      ],
      dryCleaningHeader: 'Химчистка (за единицу)',
      dryCleaningItems: [
        { id: 'shirt', name: 'Рубашка / Блузка', priceUzs: 35000 },
        { id: 'trousers', name: 'Брюки / Джинсы', priceUzs: 45000 },
        { id: 'dress', name: 'Платье / Деликатная вещь', priceUzs: 85000 },
        { id: 'suit', name: 'Костюм-двойка', priceUzs: 95000 },
        { id: 'coat', name: 'Пальто / Куртка', priceUzs: 110000 },
      ],
      repairRow: {
        name: 'Мелкий ремонт (пуговицы / швы)',
        note: 'По запросу',
        price: 'От 15 000 сум',
      },
      uzsUnit: 'сум',
      deliveryFeeShort: '+25 000 сум доставка',
    },
    howItWorks: {
      sectionKicker: '3 простых шага',
      sectionTitle: 'Как это работает для гостей Самарканда',
      sectionSubtitle:
        'Исследуйте Регистан и Шахи-Зинду налегке, пока мы бережно стираем, гладим и доставляем вашу одежду.',
      imageAlt: 'Чистая упакованная одежда в чехлах на ресепшене бутик-отеля в Самарканде',
      imageCaption: 'Возвращаем вещи аккуратно сложенными или на плечиках прямо на ресепшн.',
      steps: [
        {
          stepNum: '01.',
          title: 'Принесите сами или закажите забор',
          description:
            'Заходите к нам на ул. Намозгох (07:30–22:00) или закажите курьера в отель через WhatsApp, Telegram или форму на сайте.',
        },
        {
          stepNum: '02.',
          title: 'Взвесим, отсортируем и постираем',
          description:
            'Честно взвешиваем заказ, сортируем по цветам, стираем с качественными средствами (включая Downy), бережно сушим и складываем.',
        },
        {
          stepNum: '03.',
          title: 'Получите через 24 часа и оплатите удобно',
          description:
            'Заберите лично или получите на ресепшене отеля через 24 ч (или 7–12 ч Экспресс). Оплата наличными, Visa/Mastercard, Uzcard/Humo или NFC.',
        },
      ],
      paymentTitle: 'Принимаемые способы оплаты',
      paymentMethods: ['Наличные (UZS)', 'Visa / Mastercard', 'Uzcard / Humo', 'Apple Pay / Google Pay NFC'],
    },
    reviews: {
      sectionKicker: 'Отзывы гостей и жителей',
      sectionTitle: 'Нас рекомендуют в Самарканде',
      ratingScore: '4.3',
      ratingScale: '/ 5.0',
      ratingSource: 'Рейтинг на Google Картах',
      ratingSummary:
        'Клиенты отмечают честный тариф 40 000 сум/кг, качественное выведение пятен и пунктуальную доставку в отели центра.',
      items: [
        {
          name: 'Claire Bennett',
          origin: 'Туристка из Великобритании',
          context: 'Отель Volidam · 4 кг стирка и складка',
          rating: 5,
          quote:
            'Настоящее спасение в середине путешествия по Узбекистану! Написали в WhatsApp утром, забрали пакет с ресепшена отеля Volidam и вернули все идеально чистым меньше чем за сутки по 40 000 сум/кг.',
          date: 'Октябрь 2026',
        },
        {
          name: 'Marco Bellini',
          origin: 'Гид-сопровождающий, Милан',
          context: 'Гостевой дом в центре · Выведение пятна',
          rating: 5,
          quote:
            'Удалили сложное пятно от кофе с льняного пиджака без следа. Персонал говорит по-английски и по-русски, а бесконтактная оплата NFC прошла за секунду.',
          date: 'Сентябрь 2026',
        },
        {
          name: 'Азиза Каримова',
          origin: 'Жительница Самарканда',
          context: 'Район Намозгох · Пальто и химчистка',
          rating: 5,
          quote:
            'Каждый сезон сдаем сюда верхнюю одежду и костюмы. Вещи всегда возвращаются свежими, аккуратно отпаренными и точно в оговоренное время.',
          date: 'Ноябрь 2026',
        },
      ],
    },
    booking: {
      sectionKicker: 'Онлайн-заказ',
      sectionTitle: 'Заказать забор из отеля или визит',
      sectionSubtitle:
        'Заполните данные отеля или адрес. Предоплата не нужна — оплата производится только после взвешивания заказа.',
      prefilledBanner: 'Прикреплен расчет из калькулятора:',
      clearPrefill: 'Очистить',
      fields: {
        nameLabel: 'Ваше имя',
        namePlaceholder: 'Например, Алексей Смирнов',
        hotelLabel: 'Название отеля и номер комнаты (или адрес)',
        hotelPlaceholder: 'Например, Hotel Volidam, номер 204 / район Регистана',
        contactLabel: 'Телефон, WhatsApp или Telegram',
        contactPlaceholder: 'Например, +998 90 123 45 67 или @username',
        serviceLabel: 'Тип услуги',
        serviceOptions: {
          standard: 'Стандартная стирка и складка (24 ч · 40 000 сум/кг)',
          express: 'Экспресс день в день (7–12 ч · 60 000 сум/кг)',
          dry_cleaning: 'Профессиональная химчистка',
          combined: 'Стирка на вес + Химчистка / Ремонт',
        },
        pickupTimeLabel: 'Удобное время забора',
        pickupTimes: [
          'Утро (08:00 – 11:00)',
          'День (11:00 – 14:00)',
          'После обеда (14:00 – 18:00)',
          'Вечер (18:00 – 21:00)',
          'Принесу сам на ул. Намозгох',
        ],
        notesLabel: 'Примечания (по желанию)',
        notesPlaceholder: 'Например, ~4 кг белья, деликатный шелк, пришить пуговицу',
      },
      submitCta: 'Подтвердить заявку',
      errors: {
        nameRequired: 'Пожалуйста, укажите ваше имя.',
        hotelRequired: 'Пожалуйста, укажите название отеля или адрес в Самарканде.',
        contactInvalid: 'Пожалуйста, введите корректный номер телефона или Telegram @username.',
      },
      confirmation: {
        title: 'Заявка сформирована',
        subtitle:
          'Данные заказа готовы. Нажмите WhatsApp или Telegram ниже, чтобы сразу отправить заявку администратору на ул. Намозгох.',
        orderRefLabel: 'Номер заявки',
        summaryLabels: {
          guest: 'Клиент',
          location: 'Отель / Адрес',
          contact: 'Контакт',
          service: 'Услуга',
          window: 'Время',
          notes: 'Комментарий',
        },
        sendWhatsApp: 'Отправить в WhatsApp',
        sendTelegram: 'Отправить в Telegram',
        newOrder: 'Создать новую заявку',
      },
      faqTitle: 'Частые вопросы',
      faqSubtitle: 'Все, что нужно знать перед передачей вещей',
      faqs: [
        {
          question: 'Сколько времени занимает стандартная стирка?',
          answer:
            'Стандартные заказы готовы в течение 24 часов. Если нужно успеть к вечернему поезду «Афросиаб», выберите экспресс-услугу за 7–12 часов (+50%).',
        },
        {
          question: 'Можете ли забрать и вернуть вещи, пока мы на экскурсии?',
          answer:
            'Да. Вы можете оставить пакет на ресепшене вашего отеля или гостевого дома — мы заберем его и вернем чистую одежду обратно на ресепшн с чеком по весу.',
        },
        {
          question: 'Какие способы оплаты вы принимаете?',
          answer:
            'Мы принимаем наличные (UZS), международные карты Visa и Mastercard, локальные карты Uzcard и Humo, а также бесконтактную оплату NFC (Apple Pay / Google Pay).',
        },
        {
          question: 'Какими средствами вы стираете?',
          answer:
            'Мы тщательно сортируем вещи по цветам и используем качественные бережные порошки, гели и кондиционеры вроде Downy.',
        },
        {
          question: 'Есть ли минимальный вес заказа?',
          answer:
            'Мы принимаем даже небольшие заказы от одного путешественника. Оплата строго по весу: 40 000 сум/кг (стандарт) или 60 000 сум/кг (экспресс).',
        },
      ],
    },
    location: {
      sectionKicker: 'Адрес и контакты',
      sectionTitle: 'Мы в центре Самарканда — открыты ежедневно',
      sectionSubtitle:
        'Удобное расположение на улице Намозгох недалеко от центральных отелей. Доступный вход для колясок и парковка.',
      addressLabel: 'Адрес',
      addressValue: 'ул. Намозгох, 140100, Самарканд, Узбекистан',
      plusCodeLabel: 'Google Plus Code',
      plusCodeValue: 'JXPF+R4 Samarkand',
      copyCode: 'Скопировать Plus Code',
      copiedCode: 'Скопировано!',
      hoursLabel: 'Часы работы',
      hoursValue: 'Ежедневно, 07:30 – 22:00',
      accessibilityNote: 'Вход с пандусом и парковка для клиентов',
      phoneLabel: 'Прямой телефон',
      phoneDisplay: '+998 55 706 00 30',
      quickActionsTitle: 'Быстрая связь и навигация',
      callNow: 'Позвонить +998 55 706 00 30',
      whatsappBtn: 'WhatsApp',
      telegramBtn: 'Telegram',
      googleMapsBtn: 'Открыть в Google Maps',
      yandexGoBtn: 'Открыть в Yandex Go',
      mapCardTitle: 'Taskin Cleaning Service · ул. Намозгох',
      mapCardNote: '5–10 минут от площади Регистан и Университетского бульвара',
    },
    footer: {
      tagline: 'Прачечная, химчистка и доставка в отели за 24 часа в Самарканде.',
      copyright: '© 2026 Taskin Tozalash Xizmati (Taskin Cleaning Service). Самарканд, Узбекистан.',
    },
  },
};
