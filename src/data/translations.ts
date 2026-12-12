/**
 * Interface text in English and Bengali.
 *
 * Personal details never appear here directly — they are inserted from
 * wedding.ts through {placeholders}: {bride}, {groom}, {name}, {count}, {date}.
 * Bengali copy is written as natural invitation language, not word-for-word.
 */

const en = {
  // App / navigation
  appTitle: 'A Beautiful Beginning',
  chapterWord: 'Chapter',
  navPrevious: 'Previous',
  navNext: 'Next',
  navReplay: 'Start again',
  navAutoPause: 'Pause automatic page turning',
  navAutoResume: 'Turn pages automatically',
  navProgress: 'Invitation chapters',
  navGoTo: 'Go to chapter {count}: {name}',
  navLocked: 'Chapter {count}: {name} (not yet visited)',
  navClose: 'Close',
  langToggle: 'বাংলায় পড়ুন',
  langToggleLabel: 'Switch language to Bengali',
  swipeHint: 'Swipe or use the arrows to turn the page',

  // Chapter names (progress + header)
  ch1: 'Welcome',
  ch2: 'The Announcement',
  ch3: 'The Bride',
  ch4: 'The Groom',
  ch5: 'Two Families',
  ch6: 'The Ceremonies',
  ch7: 'The Venue',
  ch8: 'Your Invitation',
  ch9: 'RSVP & Blessings',
  ch10: 'The Final Blessing',

  // 01 Welcome
  welcomeTagline: 'A Beautiful Beginning',
  // Small headings above the page titles (Bengali in Bengali mode, English in English mode)
  // Welcome page: শুভ বিবাহ is always shown in Bengali script (family's request)
  markWelcome: 'শুভ বিবাহ',
  markAnnounce: 'The Auspicious Wedding',
  markGroom: 'Our Beloved Groom',
  markBride: 'Our Beloved Bride',
  markSchedule: 'The Wedding Rituals',
  markVenue: 'The Wedding Venue',
  welcomeCelebrationOf: 'Wedding Invitation',
  welcomeMessage:
    'With the blessings of our families, we joyfully invite you to celebrate the beginning of a beautiful journey.',
  welcomeOpen: 'Open Invitation',
  welcomeSealLabel: 'Break the seal and open the invitation',

  // 02 Announcement
  announceTitle: 'Two Hearts, Two Families, One Beautiful Beginning',
  announceJourney: 'Together, they begin a journey of love, companionship, laughter and forever.',

  // 03 Bride
  brideTitle: 'Introducing Our Beautiful Bride',
  brideRelationBefore: 'Daughter of',
  brideRelationAfter: '',
  brideBlessing:
    'With the love, guidance and blessings of her family, {bride} begins a beautiful new chapter of life.',
  bridePortraitPending: "The bride's portrait",

  // 04 Groom
  groomTitle: 'Introducing Our Wonderful Groom',
  groomRelationBefore: 'Son of',
  groomRelationAfter: '',
  groomBlessing:
    'With the love, guidance and blessings of his family, {groom} steps forward into a beautiful new chapter.',
  groomPortraitPending: "The groom's portrait",

  familyAlso: 'With love from',
  familyResidence: 'Family home',

  // 05 Families
  familiesTitle: 'Two Families Come Together',
  familiesText:
    'Two families, filled with love, traditions and blessings, come together to celebrate the beginning of a new journey.',
  familiesBrideSide: "The Bride's Family",
  familiesGroomSide: "The Groom's Family",
  father: 'Father',
  mother: 'Mother',

  // 06 Ceremonies
  ceremoniesTitle: 'The Celebration of Forever',
  ceremoniesSoonTitle: 'Details Coming Soon',
  ceremoniesSoonText:
    'The timings of the wedding rituals and celebrations will be shared here as soon as they are confirmed.',
  ceremoniesAnchor: 'The wedding day',
  eventDate: 'Date',
  eventTime: 'Time',
  eventVenue: 'Venue',
  toBeConfirmed: 'To be confirmed',

  // 07 Venue
  venueTitle: 'Where We Celebrate Together',
  venueDate: 'Date',
  venueTime: 'Ceremony time',
  venueDirections: 'Get Directions',
  venueOpenMap: 'Open in Google Maps',
  venueLoadMap: 'Show the map',
  venueMapNote: 'The map is loaded from Google Maps when you tap.',
  venueMapTitle: 'Map showing {name}',

  // 08 Invitation
  inviteTitle: 'Your Presence Means Everything',
  inviteP1: 'Some occasions become unforgettable because of the people who share them with us.',
  inviteP2:
    "As {groom} and {bride} prepare to begin one of life's most beautiful journeys, we warmly invite you to join our families in celebrating this special occasion.",
  inviteP3:
    'Your presence will bring happiness to our celebration, and your love, blessings and good wishes will remain with the couple as they begin their life together.',
  inviteP4:
    'Please join us and bless them as they take their first steps towards a lifetime of companionship, understanding and happiness.',

  // 09 RSVP
  rsvpTitle: 'Will You Join Our Celebration?',
  rsvpReplyBy: 'Kindly reply by {date}',
  rsvpName: 'Your name',
  rsvpNamePlaceholder: 'Full name',
  rsvpGuests: 'Guests accompanying you',
  rsvpGuestsHint: 'Not counting yourself',
  rsvpFewer: 'One guest fewer',
  rsvpMore: 'One more guest',
  rsvpContact: 'Phone or email',
  rsvpOptional: 'optional',
  rsvpAccept: 'Joyfully Accept',
  rsvpDecline: 'Regretfully Decline',
  rsvpNameError: 'Please write your name so the families know who is replying.',
  rsvpThanksAccept: 'Thank you, {name}! We look forward to celebrating with you.',
  rsvpThanksDecline: 'Thank you for letting us know, {name}. You will be missed, and your blessings are always welcome.',
  rsvpAnother: 'Send another reply',
  rsvpContacts: 'For any questions, please contact',

  // 09 Blessings
  blessTitle: 'Leave a Little Love for the Couple',
  blessPlaceholder: 'Write your blessings for {groom} & {bride}…',
  blessLabel: 'Your blessing',
  blessFrom: 'From',
  blessFromPlaceholder: 'Your name',
  blessSend: 'Send My Blessings',
  blessEmpty: 'Please write a few words before sending.',
  blessNameError: 'Please add your name.',
  blessThanks: 'Thank you for your beautiful words, {name}.',
  blessCount: '{count} characters left',
  blessWhatsAppMessage: 'Blessings for {groom} & {bride}\n\n{message}\n\n— {name}',
  blessWhatsAppNote: 'WhatsApp has opened with your blessing. Please press Send there so it reaches the family.',

  // Prototype honesty
  previewBadge: 'Preview',
  previewNotice:
    'This invitation is in preview. Replies and blessings are kept only in this browser and are not yet sent to the families.',
  previewSavedNote: 'Saved on this device only — not yet sent to the families.',
  liveSavedNote: 'Your reply has reached the families.',
  sendError: 'Something went wrong while sending. Please try again.',
  sending: 'Sending…',

  // 10 Final
  finalBlessing1:
    'May your home always be filled with laughter, your hearts with understanding, and your journey with endless love.',
  finalBlessing2: "Here's to a beautiful beginning and a lifetime of togetherness.",
  finalWithLove: 'With Love & Blessings',
  finalSenderPending: 'Inviting family — to be added',

  // Phone extras — sound, scroll cue, personal greeting, countdown, calendar, share, diyas
  soundOn: 'Play music',
  soundOff: 'Turn music off',
  scrollMore: 'Scroll for more',
  welcomeSwipeHint: 'Tap the seal or swipe up on the envelope to open',
  guestFor: 'Specially for',
  inviteDear: 'Dear {guest},',
  inviteClosing: 'With warm regards',
  inviteContact: 'Contact',
  countdownDays: '{count} days to go',
  countdownTomorrow: 'Tomorrow is the day',
  countdownToday: 'Today is the day',
  calendarAdd: 'Add to Calendar',
  calendarGoogle: 'Google Calendar',
  calendarFile: 'Apple / other calendar',
  calendarEventTitle: 'Wedding of {groom} & {bride}',
  calendarEventDetails: 'You are warmly invited. Invitation: {url}',
  diyaHint: 'Tap the diyas to light them',
  diyaLabel: 'Light diya {count}',
  diyaAllLit: 'May your blessings light their way',
};

export type TranslationKey = keyof typeof en;

const bn: Record<TranslationKey, string> = {
  appTitle: 'এক সুন্দর শুভারম্ভ',
  chapterWord: 'অধ্যায়',
  navPrevious: 'আগের পাতা',
  navNext: 'পরের পাতা',
  navReplay: 'আবার প্রথম থেকে',
  navAutoPause: 'নিজে থেকে পাতা ওল্টানো থামান',
  navAutoResume: 'নিজে থেকে পাতা ওল্টানো চালু করুন',
  navProgress: 'নিমন্ত্রণপত্রের অধ্যায়সমূহ',
  navGoTo: '{count} নম্বর অধ্যায়ে যান: {name}',
  navLocked: '{count} নম্বর অধ্যায়: {name} (এখনও দেখা হয়নি)',
  navClose: 'বন্ধ করুন',
  langToggle: 'Read in English',
  langToggleLabel: 'ভাষা পরিবর্তন করে ইংরেজি করুন',
  swipeHint: 'পাতা ওল্টাতে সোয়াইপ করুন বা তীরচিহ্ন ব্যবহার করুন',

  ch1: 'স্বাগতম',
  ch2: 'শুভ বার্তা',
  ch3: 'কন্যা',
  ch4: 'বর',
  ch5: 'দুই পরিবার',
  ch6: 'অনুষ্ঠানসূচি',
  ch7: 'বিবাহস্থল',
  ch8: 'সাদর আমন্ত্রণ',
  ch9: 'উত্তর ও আশীর্বাদ',
  ch10: 'শুভকামনা',

  welcomeTagline: 'এক সুন্দর শুভারম্ভ',
  markWelcome: 'শুভ বিবাহ',
  markAnnounce: 'শুভ বিবাহ',
  markGroom: 'কল্যাণীয়',
  markBride: 'কল্যাণীয়া',
  markSchedule: 'অনুষ্ঠানসূচি',
  markVenue: 'বিবাহস্থল',
  welcomeCelebrationOf: 'বিবাহের নিমন্ত্রণপত্র',
  welcomeMessage:
    'পরিবারের গুরুজনদের আশীর্বাদ নিয়ে, এক সুন্দর নতুন পথচলার শুভ সূচনায় আমরা সানন্দে আপনাকে আমন্ত্রণ জানাই।',
  welcomeOpen: 'নিমন্ত্রণপত্র খুলুন',
  welcomeSealLabel: 'সিলমোহর ভেঙে নিমন্ত্রণপত্র খুলুন',

  announceTitle: 'দুটি হৃদয়, দুটি পরিবার, এক সুন্দর শুভারম্ভ',
  announceJourney: 'ভালোবাসা, সাহচর্য আর হাসিখুশিতে ভরা এক আজীবনের পথে একসঙ্গে পা রাখতে চলেছেন দুজনে।',

  brideTitle: 'আমাদের আদরের কন্যা',
  brideRelationBefore: '',
  brideRelationAfter: 'এঁদের আদরের কন্যা',
  brideBlessing:
    'পরিবারের ভালোবাসা, পথনির্দেশ আর আশীর্বাদ সঙ্গে নিয়ে {bride} জীবনের এক সুন্দর নতুন অধ্যায়ে পা রাখছেন।',
  bridePortraitPending: 'কন্যার প্রতিকৃতি',

  groomTitle: 'আমাদের স্নেহের বর',
  groomRelationBefore: '',
  groomRelationAfter: 'এঁদের স্নেহের পুত্র',
  groomBlessing:
    'পরিবারের ভালোবাসা, পথনির্দেশ আর আশীর্বাদ সঙ্গে নিয়ে {groom} জীবনের এক সুন্দর নতুন অধ্যায়ের পথে এগিয়ে চলেছেন।',
  groomPortraitPending: 'বরের প্রতিকৃতি',

  familyAlso: 'সস্নেহে',
  familyResidence: 'বাসস্থান',

  familiesTitle: 'দুই পরিবারের মিলন',
  familiesText:
    'ভালোবাসা, ঐতিহ্য আর আশীর্বাদে ভরা দুটি পরিবার একসঙ্গে মিলিত হচ্ছে এক নতুন পথচলার শুভ সূচনা উদযাপনে।',
  familiesBrideSide: 'কন্যাপক্ষ',
  familiesGroomSide: 'বরপক্ষ',
  father: 'পিতা',
  mother: 'মাতা',

  ceremoniesTitle: 'চিরন্তন বন্ধনের উৎসব',
  ceremoniesSoonTitle: 'বিস্তারিত শীঘ্রই জানানো হবে',
  ceremoniesSoonText: 'বিবাহের আচার-অনুষ্ঠান ও উৎসবের সময়সূচি নিশ্চিত হলেই এখানে জানিয়ে দেওয়া হবে।',
  ceremoniesAnchor: 'বিবাহের দিন',
  eventDate: 'তারিখ',
  eventTime: 'সময়',
  eventVenue: 'স্থান',
  toBeConfirmed: 'শীঘ্রই জানানো হবে',

  venueTitle: 'যেখানে আমরা একসঙ্গে উদযাপন করব',
  venueDate: 'তারিখ',
  venueTime: 'বিবাহের লগ্ন',
  venueDirections: 'পথনির্দেশ দেখুন',
  venueOpenMap: 'গুগল ম্যাপে খুলুন',
  venueLoadMap: 'মানচিত্র দেখুন',
  venueMapNote: 'ট্যাপ করলে গুগল ম্যাপ থেকে মানচিত্রটি খুলবে।',
  venueMapTitle: '{name}-এর মানচিত্র',

  inviteTitle: 'আপনার উপস্থিতিই আমাদের আনন্দ',
  inviteP1: 'কিছু মুহূর্ত চিরস্মরণীয় হয়ে ওঠে সেই মানুষগুলোর জন্য, যাঁরা সেই আনন্দ আমাদের সঙ্গে ভাগ করে নেন।',
  inviteP2:
    '{groom} ও {bride} জীবনের সবচেয়ে সুন্দর পথচলাগুলির একটি শুরু করতে চলেছেন। এই শুভ মুহূর্ত উদযাপনে আমাদের দুই পরিবারের সঙ্গে যোগ দিতে আপনাকে আন্তরিক আমন্ত্রণ জানাই।',
  inviteP3:
    'আপনার উপস্থিতি আমাদের আনন্দকে পূর্ণ করবে, আর আপনার ভালোবাসা, আশীর্বাদ ও শুভকামনা নবদম্পতির নতুন জীবনের পথে চিরসঙ্গী হয়ে থাকবে।',
  inviteP4:
    'সাহচর্য, বোঝাপড়া আর সুখে ভরা এক আজীবনের পথে তাঁদের প্রথম পদক্ষেপে আশীর্বাদ জানাতে আমাদের সঙ্গে থাকুন।',

  rsvpTitle: 'আপনি কি আমাদের আনন্দে যোগ দেবেন?',
  rsvpReplyBy: 'অনুগ্রহ করে {date}-এর মধ্যে জানাবেন',
  rsvpName: 'আপনার নাম',
  rsvpNamePlaceholder: 'পুরো নাম',
  rsvpGuests: 'আপনার সঙ্গে কতজন আসবেন',
  rsvpGuestsHint: 'আপনাকে বাদ দিয়ে',
  rsvpFewer: 'একজন কম',
  rsvpMore: 'আরও একজন',
  rsvpContact: 'ফোন বা ইমেল',
  rsvpOptional: 'ঐচ্ছিক',
  rsvpAccept: 'সানন্দে আসছি',
  rsvpDecline: 'দুঃখিত, আসতে পারছি না',
  rsvpNameError: 'অনুগ্রহ করে আপনার নাম লিখুন, যাতে পরিবার জানতে পারে কে উত্তর দিচ্ছেন।',
  rsvpThanksAccept: 'অসংখ্য ধন্যবাদ, {name}! আপনার সঙ্গে আনন্দ ভাগ করে নেওয়ার অপেক্ষায় রইলাম।',
  rsvpThanksDecline: 'জানানোর জন্য ধন্যবাদ, {name}। আপনার অভাব অনুভব করব, আপনার আশীর্বাদ সবসময় কাম্য।',
  rsvpAnother: 'আরেকটি উত্তর পাঠান',
  rsvpContacts: 'যেকোনো প্রয়োজনে যোগাযোগ করুন',

  blessTitle: 'নবদম্পতির জন্য রেখে যান একটু ভালোবাসা',
  blessPlaceholder: '{groom} ও {bride}-এর জন্য আপনার আশীর্বাদ লিখুন…',
  blessLabel: 'আপনার আশীর্বাদ',
  blessFrom: 'প্রেরক',
  blessFromPlaceholder: 'আপনার নাম',
  blessSend: 'আশীর্বাদ পাঠান',
  blessEmpty: 'পাঠানোর আগে অনুগ্রহ করে দু-চার কথা লিখুন।',
  blessNameError: 'অনুগ্রহ করে আপনার নাম লিখুন।',
  blessThanks: 'আপনার সুন্দর কথাগুলির জন্য ধন্যবাদ, {name}।',
  blessCount: 'আরও {count}টি অক্ষর লেখা যাবে',
  blessWhatsAppMessage: '{groom} ও {bride}-এর জন্য আশীর্বাদ\n\n{message}\n\n— {name}',
  blessWhatsAppNote: 'আপনার আশীর্বাদ নিয়ে হোয়াটসঅ্যাপ খুলেছে। পরিবারের কাছে পৌঁছে দিতে সেখানে Send বোতামটি টিপুন।',

  previewBadge: 'প্রিভিউ',
  previewNotice:
    'এই নিমন্ত্রণপত্রটি এখন প্রিভিউ সংস্করণে আছে। উত্তর ও আশীর্বাদ শুধু এই ব্রাউজারে থাকছে, এখনও পরিবারের কাছে পৌঁছচ্ছে না।',
  previewSavedNote: 'শুধু এই ডিভাইসে রাখা হয়েছে — এখনও পরিবারের কাছে পাঠানো হয়নি।',
  liveSavedNote: 'আপনার উত্তর পরিবারের কাছে পৌঁছে গেছে।',
  sendError: 'পাঠানোর সময় একটি সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।',
  sending: 'পাঠানো হচ্ছে…',

  finalBlessing1: 'তোমাদের ঘর ভরে উঠুক হাসিতে, হৃদয় ভরে উঠুক বোঝাপড়ায়, আর পথচলা ভরে উঠুক অফুরান ভালোবাসায়।',
  finalBlessing2: 'এক সুন্দর শুভারম্ভ আর আজীবন একসঙ্গে পথচলার শুভকামনা রইল।',
  finalWithLove: 'ভালোবাসা ও আশীর্বাদ সহ',
  finalSenderPending: 'নিমন্ত্রণকর্তার নাম — শীঘ্রই যোগ করা হবে',

  soundOn: 'বাজনা চালু করুন',
  soundOff: 'বাজনা বন্ধ করুন',
  scrollMore: 'নিচে আরও আছে',
  welcomeSwipeHint: 'খুলতে সিলমোহরে ছুঁয়ে দিন বা খামটি ওপরে টানুন',
  guestFor: 'সাদর আমন্ত্রণ',
  inviteDear: 'প্রিয় {guest},',
  inviteClosing: 'বিনীত / বিনীতা',
  inviteContact: 'যোগাযোগ',
  countdownDays: 'আর {count} দিন বাকি',
  countdownTomorrow: 'আগামীকালই সেই শুভ দিন',
  countdownToday: 'আজই সেই শুভ দিন',
  calendarAdd: 'ক্যালেন্ডারে যোগ করুন',
  calendarGoogle: 'গুগল ক্যালেন্ডার',
  calendarFile: 'অ্যাপল / অন্য ক্যালেন্ডার',
  calendarEventTitle: 'শুভ বিবাহ: {groom} ও {bride}',
  calendarEventDetails: 'আপনাকে সাদর আমন্ত্রণ। নিমন্ত্রণপত্র: {url}',
  diyaHint: 'প্রদীপগুলি ছুঁয়ে জ্বালিয়ে দিন',
  diyaLabel: '{count} নম্বর প্রদীপ জ্বালান',
  diyaAllLit: 'আপনার আশীর্বাদে আলোয় ভরে উঠুক নবদম্পতির পথ',
};

export type Language = 'en' | 'bn';

export const translations: Record<Language, Record<TranslationKey, string>> = { en, bn };
