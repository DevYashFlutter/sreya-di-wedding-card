# A Beautiful Beginning
### The wedding invitation of Sreya Mondal & Tamal Das · 29 January 2027

An interactive, bilingual (English / বাংলা) digital wedding invitation that unfolds as a ten-chapter storybook — from a sealed envelope to a final blessing. Built for phones first, because most guests will open it from WhatsApp.

---

## 1. Run it on your computer

You need **Node.js 20 or newer** (https://nodejs.org).

```bash
npm install
npm run dev
```

Open the address it prints (usually http://localhost:5173). Changes to any file appear instantly.

## 2. Build for production

```bash
npm run build      # type-checks, then writes the finished site to dist/
npm run preview    # optional: view the built site locally
```

`dist/` is a plain static website — every path in it is relative, so it can be hosted anywhere.

> **No npm access?** `tools/build-offline.mjs` builds the same `dist/` with only esbuild:
> `ESBUILD=/path/to/esbuild NODE_PATH=/path/to/node_modules node tools/build-offline.mjs`

## 3. Deploy on Netlify (free)

1. `npm run build`
2. Open https://app.netlify.com/drop, sign in (free account), and drag the **`dist`** folder onto the page.
3. In the new site: **Site configuration → Change site name** → `tamal-weds-sreya`.
   The invitation is then at **https://nimble-haupia-3529b4.netlify.app**.

The WhatsApp link preview (big picture + title) is already set up for that address.
If you choose a different site name, change the fallback address in `vite.config.ts`
(or build with `SITE_URL=https://your-name.netlify.app npm run build`), build again and re-upload.
If the site is connected to a Git repository instead, Netlify fills the address in automatically (`netlify.toml`).

To check the preview before sending: paste the link into
https://developers.facebook.com/tools/debug/ (WhatsApp uses the same tags), or send it to yourself.

## 4. Changing any detail — no component edits needed

| What | Where |
|---|---|
| Names, parents, date, venue, address, ceremony time, sender, contacts, RSVP settings | `src/data/wedding.ts` |
| Ceremony schedule (Shubho Drishti, Mala Bodol, Saat Paak, reception…) | `src/data/events.ts` |
| Every sentence in English and Bengali | `src/data/translations.ts` |
| Blessing length limits | `src/data/blessings.ts` |
| Colours, type scale, spacing | `src/styles/designTokens.css` |

**Bengali spellings of names** are left empty (`bn: ''`) on purpose. Until the family fills them in, the Bengali version shows the official English spelling — nothing is guessed. Example once confirmed:

```ts
bride: { fullName: { en: 'Sreya Mondal', bn: '…confirmed Bengali spelling…' }, … }
```

**Publishing a ceremony:** in `events.ts`, fill in `date` (YYYY-MM-DD), `time`, optionally `venue`, then set `confirmed: true`. While no event is confirmed, chapter 6 shows an elegant "Details Coming Soon" card with the confirmed date and venue.

**Ceremony time on the venue page:** set `ceremonyTime: { en: '7:30 PM', bn: 'সন্ধ্যা ৭টা ৩০' }` in `wedding.ts`.

**Individual portraits (chapters 3 & 4):** put the photos in `public/images/` and set
`portraits.bride = { src: './images/sreya.jpg', alt: { en: '…', bn: '…' } }` (same for `groom`). Until then, an ornamental alpana frame with the initial is shown.

**Personal links for each guest:** add `?to=` and the guest's name to the invitation address, using `+` for spaces:

```
https://your-invitation-address/?to=Banerjee+Family
https://your-invitation-address/?to=Mr+%26+Mrs+Sen        (%26 is "&")
```

The name appears on the envelope ("Specially for …"), as "Dear …," at the top of the invitation letter. The name can be in Bengali, too. Nothing is stored, and the calendar entry always uses the plain address without the name.

**Sound (optional):** put short audio files in `public/audio/` and set them in `wedding.ts › audio`, e.g. `opening: './audio/ulu-shankha.mp3'` (plays once when the envelope is opened) and `music: './audio/shehnai.mp3'` (soft, looped, with an on/off button in the top bar). Both are `null` by default, so nothing plays and no button is shown. Use only recordings the family has the right to use, and keep each file small (under about 1 MB).

---

## 5. Collecting real RSVPs and blessings

> The RSVP & Blessings page is currently **removed** at the family's request (its code is kept). This section only applies if it is added back in `src/App.tsx`.

Out of the box the invitation is in **preview mode**: replies and blessings are kept only in the guest's own browser, and the page says so clearly (a "Preview" banner and an honest note after each submission). Nothing pretends to be sent.

To receive real replies, choose one option and set environment variables before `npm run build` (e.g. in a `.env` file or your host's settings). The single integration point is `src/services/backend.ts`.

### Option A — Supabase (free tier)
1. Create a project at https://supabase.com and run this SQL:

```sql
create table rsvps (
  id bigint generated always as identity primary key,
  name text not null, attendance text not null check (attendance in ('accept','decline')),
  "accompanyingGuests" int not null default 0, contact text, language text,
  "submittedAt" timestamptz not null default now()
);
create table blessings (
  id bigint generated always as identity primary key,
  name text not null, message text not null, language text,
  "submittedAt" timestamptz not null default now()
);
alter table rsvps enable row level security;
alter table blessings enable row level security;
create policy "guests can reply" on rsvps for insert to anon with check (true);
create policy "guests can bless" on blessings for insert to anon with check (true);
```

2. Set:
```
VITE_BACKEND=supabase
VITE_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR-ANON-KEY
```
Guests can only *add* rows; the family reads them in the Supabase dashboard.

### Option B — any webhook (Google Sheets via Apps Script, Formspree, Make, Zapier, a Firebase Function…)
```
VITE_BACKEND=webhook
VITE_WEBHOOK_URL=https://your-endpoint
```
Each submission is POSTed as JSON with `type: "rsvps"` or `type: "blessings"`.

When a backend is configured, the preview banner disappears automatically and guests see "Your reply has reached the families."

---

## 6. Project structure

```
public/
  images/            couple portrait (web-optimised copies; original untouched)
  og-image.jpg       WhatsApp / social preview
src/
  assets/fonts/      self-hosted, subset fonts + their open licences
  assets/images/     the original portrait as supplied (master copy, not bundled)
  components/
    Envelope/        animated envelope with wax seal
    FloralDecorations/  lotus, marigold, jasmine, diya, mandap, shankha-pola, topor, toran, petals
    Alpana/          alpana mandala + page-corner ornaments
    PageTransition/  chapter frame, heading focus, stagger helpers
    LanguageToggle/  English ⇄ বাংলা
    ProgressIndicator/  lotus-bud markers (desktop) / chapter list (phone)
    Navigation/      large previous / next controls
    Portrait/        portrait with graceful placeholder
    Icons/           minimal local line icons
  chapters/          one folder per chapter (01 Welcome … 10 FinalCelebration)
  data/              wedding.ts · events.ts · translations.ts · blessings.ts
  hooks/             useLanguage · useInvitationNavigation · useReducedMotion · useParallax
  services/          backend.ts (integration point) · rsvpService · blessingService
  styles/            fonts · designTokens · global · animations
tools/build-offline.mjs
```

## 7. Notes on the build

- **Portrait integrity:** the supplied couple portrait is used exactly as given — only resized/compressed for the web. It is never cropped into the figures, recoloured, retouched or regenerated; frames are drawn around it.
- **Navigation:** next / previous buttons, swipe on phones, ← → keys on computers, a chapter list to revisit any chapter already seen, and "start again" from the top bar or the final page.
- **Motion:** envelope opening, paper unfolding, staggered fades, floral blooms, pointer parallax and falling petals — all CSS. Everything is switched off for guests who ask their device for reduced motion.
- **Animation & icon libraries:** this build uses CSS animations and a small set of local SVG icons instead of Framer Motion and Lucide React. That keeps the download small for WhatsApp guests; both libraries can be added later without changing the content system.
- **Fonts:** Cormorant Garamond, Noto Serif Bengali (with full Bengali conjunct shaping), Inter and Caveat are self-hosted and subset — no third-party font requests.
- **Accessibility:** one focusable heading per chapter (focus moves on every page turn), real buttons and labels, 44 px+ touch targets, visible focus rings, `lang="bn"` on Bengali text.
#   s r e y a - d i - w e d d i n g - c a r d  
 #   s r e y a - d i - w e d d i n g - c a r d  
 