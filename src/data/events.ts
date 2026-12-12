import type { Localised } from './wedding';

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  CEREMONY SCHEDULE
 *
 *  Only events with `confirmed: true` are shown to guests.
 *  While nothing is confirmed, chapter 6 shows an elegant "Details Coming Soon".
 *
 *  To publish an event: fill in its date / time / venue and set confirmed: true.
 *  Times are free text so they can be written naturally in both languages.
 *  Leave `venue` as null to use the main wedding venue.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export interface WeddingEvent {
  id: string;
  name: Localised;
  /** Shown beneath the main name in the *other* script, e.g. "শুভদৃষ্টি" under "Shubho Drishti". */
  nativeName: string;
  /** ISO date YYYY-MM-DD, or null while unknown. */
  date: string | null;
  time: Localised | null;
  description: Localised;
  venue: Localised | null;
  confirmed: boolean;
}

export const events: WeddingEvent[] = [
  {
    id: 'rituals',
    name: { en: 'Wedding Rituals', bn: 'বিবাহের আচার-অনুষ্ঠান' },
    nativeName: 'আচার-অনুষ্ঠান',
    date: null,
    time: null,
    description: {
      en: 'The traditional rites that bless the couple before the wedding.',
      bn: 'বিবাহের আগে নবদম্পতির মঙ্গলকামনায় প্রথাগত আচার-অনুষ্ঠান।',
    },
    venue: null,
    confirmed: false,
  },
  {
    id: 'ceremony',
    name: { en: 'Wedding Ceremony', bn: 'শুভবিবাহ' },
    nativeName: 'শুভবিবাহ',
    date: '2027-01-29',
    // the wedding lagna, as printed on the family's card
    time: { en: 'Lagna: 6:24 PM – 8:34 PM', bn: 'লগ্ন: সন্ধ্যা ৬টা ২৪ মিনিট থেকে রাত্রি ৮টা ৩৪ মিনিটের মধ্যে' },
    description: {
      en: 'The sacred wedding ceremony.',
      bn: 'পবিত্র বিবাহ অনুষ্ঠান।',
    },
    venue: null,
    confirmed: true,
  },
  {
    id: 'shubho-drishti',
    name: { en: 'Shubho Drishti', bn: 'শুভদৃষ্টি' },
    nativeName: 'শুভদৃষ্টি',
    date: null,
    time: null,
    description: {
      en: 'The auspicious first glance between the bride and groom.',
      bn: 'বর ও কনের প্রথম শুভ দৃষ্টিবিনিময়।',
    },
    venue: null,
    confirmed: false,
  },
  {
    id: 'mala-bodol',
    name: { en: 'Mala Bodol', bn: 'মালাবদল' },
    nativeName: 'মালাবদল',
    date: null,
    time: null,
    description: {
      en: 'The exchange of garlands.',
      bn: 'বর ও কনের মালা বিনিময়।',
    },
    venue: null,
    confirmed: false,
  },
  {
    id: 'saat-paak',
    name: { en: 'Saat Paak', bn: 'সাতপাক' },
    nativeName: 'সাতপাক',
    date: null,
    time: null,
    description: {
      en: 'Seven sacred circles that bind the couple together.',
      bn: 'সাতটি পবিত্র প্রদক্ষিণে দুজনের চিরবন্ধন।',
    },
    venue: null,
    confirmed: false,
  },
  {
    id: 'reception',
    name: { en: 'Wedding Feast', bn: 'প্রীতিভোজ' },
    nativeName: 'প্রীতিভোজ',
    date: '2027-01-29',
    // the card says only "evening" — no exact time is given
    time: { en: 'Evening', bn: 'সন্ধ্যায়' },
    description: {
      en: 'An evening of celebration with family and friends.',
      bn: 'আত্মীয়-বন্ধুদের সঙ্গে আনন্দের সন্ধ্যা।',
    },
    venue: null,
    confirmed: true,
  },
];

export const confirmedEvents = (): WeddingEvent[] => events.filter((e) => e.confirmed);
