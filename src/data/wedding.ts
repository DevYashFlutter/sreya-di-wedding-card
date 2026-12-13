/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  WEDDING CONFIGURATION — the single source of truth for every personal detail.
 *
 *  Edit this file (and events.ts for the ceremony schedule) to change anything
 *  about the wedding. No component contains names, dates or places of its own.
 *
 *  Bengali spellings (`bn`) come from the family's printed Bengali card. Where a
 *  `bn` value is empty, the Bengali version shows the English text instead —
 *  nothing is guessed.
 * ─────────────────────────────────────────────────────────────────────────────
 */

/** Text that can differ between English and Bengali. Empty `bn` falls back to `en`. */
export interface Localised {
  en: string;
  bn: string;
}

export interface Person {
  /** Full official name. */
  fullName: Localised;
  /** Name used in warm, informal lines ("Sreya begins a new chapter…"). */
  firstName: Localised;
}

export interface FamilyMember {
  /** e.g. { en: 'Brother', bn: 'ভাই' } */
  relation: Localised;
  name: Localised;
}

export interface Family {
  father: Person['fullName'];
  mother: Person['fullName'];
  /** Optional — only shown when the family adds people here. Never invented. */
  otherMembers: FamilyMember[];
  /** Optional family residence, e.g. { en: 'Behala, Kolkata', bn: '' }. */
  residence: Localised | null;
}

export interface Contact {
  label: Localised;
  /** Displayed as written and dialled as tel: */
  phone: string;
}

/** One photograph in four sizes: full (1024 px wide) and small (640 px), WebP + JPEG fallback. */
export interface PortraitImage {
  webp: string;
  jpg: string;
  webpSmall: string;
  jpgSmall: string;
  alt: Localised;
}

export interface WeddingConfig {
  bride: Person;
  groom: Person;
  brideFamily: Family;
  groomFamily: Family;
  /** ISO date, YYYY-MM-DD. Formatted per language automatically. */
  weddingDate: string;
  /** Main ceremony / lagna time, e.g. { en: '7:30 PM', bn: 'সন্ধ্যা ৭টা ৩০' }. null = "To be confirmed". */
  ceremonyTime: Localised | null;
  /** The same lagna as clock times (24 h, local), used for "Add to Calendar". null = all-day event. */
  ceremonyClock: { start: string; end: string; utcOffset: string } | null;
  venue: {
    name: Localised;
    /** One entry per printed line. */
    addressLines: Localised[];
    /** Address text used for the calendar entry. */
    mapsQuery: string;
    /** Exact pin supplied by the family — the map, "Get Directions" and "Open in Google Maps" all use it. */
    coordinates: { lat: number; lng: number };
  };
  portraits: {
    /** The original couple portrait. `src` = full size, `srcSmall` ≈ 640 px wide. */
    couple: { webp: string; jpg: string; webpSmall: string; jpgSmall: string; alt: Localised };
    /** Individual portraits (2:3, shown whole). null shows an ornamental placeholder frame. */
    bride: PortraitImage | null;
    groom: PortraitImage | null;
  };
  /** Who is sending the invitation, e.g. { en: 'The Mondal Family', bn: '' }. null = placeholder. */
  sender: Localised | null;
  /** RSVP / enquiries contacts. Empty = section hidden. Never invented. */
  contacts: Contact[];
  /**
   * The formal invitation letter, exactly as printed on the family's cards
   * (the English card in English, the Bengali card in Bengali).
   * `greeting` lines open the letter; `paragraphs` follow.
   */
  invitationLetter: Record<'en' | 'bn', { greeting: string[]; paragraphs: string[] }>;
  /**
   * WhatsApp number that receives the guests' blessings ("Send My Blessings").
   * `number` is the full international form used by WhatsApp (country code, no + or spaces).
   */
  blessingsWhatsApp: { display: string; number: string };
  rsvp: {
    /** Reply-by date (ISO). null = not shown. */
    deadline: string | null;
    /** Upper limit for "number of guests accompanying you". */
    maxAccompanyingGuests: number;
  };
  /**
   * Optional sounds, as files in public/audio/ (e.g. './audio/ulu-shankha.mp3').
   * null = that sound (and its button) is simply not used. Only add recordings
   * the family has the right to use. Keep them short and small (≤ 1 MB).
   */
  audio: {
    /** Played once when the envelope is opened — e.g. ulu-dhwani and shankha. */
    opening: string | null;
    /** Soft background music (e.g. shehnai), looped, with an on/off button. */
    music: string | null;
  };
}


export const wedding: WeddingConfig = {
  // Bengali spellings below are copied from the family's printed Bengali card.
  bride: {
    fullName: { en: 'Sreya Mondal', bn: 'শ্রেয়া মন্ডল' },
    firstName: { en: 'Sreya', bn: 'শ্রেয়া' },
  },
  groom: {
    fullName: { en: 'Tamal Das', bn: 'তমাল দাস' },
    firstName: { en: 'Tamal', bn: 'তমাল' },
  },

  brideFamily: {
    father: { en: 'Pradip Kumar Mondal', bn: 'প্রদীপ কুমার মন্ডল' },
    mother: { en: 'Shima Kolay Mondal', bn: 'সীমা কোলে মন্ডল' },
    otherMembers: [],
    residence: { en: '96/18, P. Majumdar Road, Kolkata - 700078', bn: '৯৬/১৮, পি. মজুমদার রোড, কোলকাতা - ৭০০০৭৮' },
  },
  groomFamily: {
    father: { en: 'Tapan Das', bn: 'তপন দাস' },
    mother: { en: 'Maya Das', bn: 'মায়া দাস' },
    otherMembers: [],
    residence: { en: '5B, Cornfield Road, Kolkata - 700019', bn: '৫বি, কর্ণফিল্ড রোড, কোলকাতা - ৭০০০১৯' },
  },

  weddingDate: '2027-01-29',
  ceremonyTime: {
    en: '6:24 PM – 8:34 PM',
    bn: 'সন্ধ্যা ৬টা ২৪ মিনিট থেকে রাত্রি ৮টা ৩৪ মিনিটের মধ্যে',
  },
  ceremonyClock: { start: '18:24', end: '20:34', utcOffset: '+05:30' },

  venue: {
    name: { en: 'Moitri Sangha', bn: 'মৈত্রী সংঘ' },
    addressLines: [
      { en: '112, P. Majumdar Road,', bn: '১১২, পি. মজুমদার রোড,' },
      { en: 'Haltu, Kolkata,', bn: 'হালতু, কোলকাতা,' },
      { en: 'West Bengal - 700078,', bn: 'পশ্চিমবঙ্গ - ৭০০০৭৮,' },
      { en: 'India.', bn: 'ভারত।' },
    ],
    mapsQuery: 'Moitri Sangha, 112, P. Majumdar Road, Haltu, Kolkata, West Bengal 700078, India',
    coordinates: { lat: 22.5101089, lng: 88.3927265 },
  },

  portraits: {
    couple: {
      webp: './images/couple-portrait.webp',
      jpg: './images/couple-portrait.jpg',
      webpSmall: './images/couple-portrait-640.webp',
      jpgSmall: './images/couple-portrait-640.jpg',
      alt: {
        en: 'Sreya and Tamal in their wedding attire, greeting with folded hands before a floral backdrop',
        bn: 'বিয়ের সাজে শ্রদ্ধাভরে করজোড়ে দাঁড়িয়ে নবদম্পতি, পিছনে ফুলের সাজ',
      },
    },
    // Masters: src/assets/images/{bride,groom}-portrait-original.jpg (4000 × 6000)
    bride: {
      webp: './images/bride-portrait.webp',
      jpg: './images/bride-portrait.jpg',
      webpSmall: './images/bride-portrait-640.webp',
      jpgSmall: './images/bride-portrait-640.jpg',
      alt: {
        en: 'Sreya in a magenta Banarasi saree, smiling before a floral backdrop',
        bn: 'ম্যাজেন্টা রঙের বেনারসি শাড়িতে হাসিমুখে শ্রেয়া, পিছনে ফুলের সাজ',
      },
    },
    groom: {
      webp: './images/groom-portrait.webp',
      jpg: './images/groom-portrait.jpg',
      webpSmall: './images/groom-portrait-640.webp',
      jpgSmall: './images/groom-portrait-640.jpg',
      alt: {
        en: 'Tamal in a plum and cream embroidered kurta, smiling before a floral backdrop',
        bn: 'বেগুনি ও সাদা কারুকাজ করা পাঞ্জাবিতে হাসিমুখে তমাল, পিছনে ফুলের সাজ',
      },
    },
  },

  // Bride's-family version of the card (sreya-di-card): Sreya's parents are the hosts.
  sender: { en: 'Mr. Pradip Kumar Mondal & Mrs. Shima Kolay Mondal', bn: 'শ্রী প্রদীপ কুমার মন্ডল ও শ্রীমতি সীমা কোলে মন্ডল' },
  contacts: [
    { label: { en: 'Mobile', bn: 'মোবাইল' }, phone: '9830583014' },
    { label: { en: 'Mobile', bn: 'মোবাইল' }, phone: '9830470451' },
  ],

  // DRAFT for the bride's-family card: the groom's family's printed wording with the two
  // families' places exchanged (only confirmed names used; no new place added for the groom's
  // family). Replace with the bride's family's own printed card when it is supplied.
  invitationLetter: {
    en: {
      greeting: [],
      paragraphs: [
        'Mr. Pradip Kumar Mondal & Mrs. Shima Kolay Mondal cordially request the pleasure of your gracious presence & blessings on the auspicious occasion of the Wedding Ceremony of our beloved daughter Sreya with Tamal, son of Mr. Tapan Das & Mrs. Maya Das, on 29th January, 2027 (Friday) evening.',
      ],
    },
    bn: {
      greeting: ['সবিনয় নিবেদন,', 'মহাশয়/মহাশয়া,'],
      paragraphs: [
        'আগামী ১৪ই মাঘ, ১৪৩৩ (ইং ২৯শে জানুয়ারী, ২০২৭) শুক্রবার আমাদের কন্যা কল্যাণীয়া শ্রেয়া-র সহিত কোলকাতা নিবাসী শ্রী তপন দাস মহাশয় ও শ্রীমতি মায়া দাস মহাশয়ার পুত্র কল্যাণীয় তমাল-এর শুভ পরিণয় সুসম্পন্ন হইবে।',
        'এতদুপলক্ষে উক্ত দিবসে সন্ধ্যায় আপনি/সবান্ধবে আয়োজিত বিবাহ বাসরে উপস্থিত থাকিয়া ও প্রীতিভোজে অংশগ্রহণ করিয়া নবদম্পতিকে আশীর্বাদ দানে বাধিত করিবেন।',
        'পত্রদ্বারা নিমন্ত্রণের ত্রুটি মার্জনীয়।',
      ],
    },
  },

  blessingsWhatsApp: { display: '9830583014', number: '919830583014' },

  rsvp: {
    deadline: null,
    maxAccompanyingGuests: 10,
  },

  audio: {
    opening: null,
    music: null,
  },
};

/** Google Maps links built from the exact coordinates the family supplied, so every
 *  "Get Directions" / "Open in Google Maps" tap lands on the same pin. */
const pin = `${wedding.venue.coordinates.lat},${wedding.venue.coordinates.lng}`;
export const mapsLinks = {
  search: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(pin)}`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(pin)}`,
  embed: `https://maps.google.com/maps?q=${encodeURIComponent(pin)}&z=17&output=embed`,
};
