# CLAUDE.md — "A Beautiful Beginning"
## The wedding invitation of Sreya Mondal & Tamal Das

Read this whole file before making any change. It explains what this project is, what must never change without being asked, and how the code is organised.

---

## 1. What this project is (and is not)

This is a **personal family wedding invitation**, not a commercial product, SaaS app, startup MVP or portfolio piece. It is a digital version of a traditional Bengali wedding card, built as an interactive storybook of eight chapters that guests page through on their phones.

- **Who uses it:** wedding guests — relatives and friends of all ages, many of them older and not technical — who open a link sent on **WhatsApp**, almost always on a **phone**.
- **What it must feel like:** a luxurious, handcrafted Bengali wedding card — warm, respectful, emotional, culturally authentic. Every guest should feel personally invited.
- **What it must never feel like:** a website, a dashboard, a landing page, a corporate app or a template.

Think like a **wedding stationery designer who also writes clean code**, not like a product engineer. When choosing between "technically impressive" and "simple, beautiful and works on an old Android phone", choose the second.

**Do NOT add** (unless the person explicitly asks): login/accounts, admin panels, analytics or tracking, cookie banners, payments, ads, newsletters, chatbots, heavy libraries, backend servers, or any "growth" feature.

---

## 2. Confirmed wedding facts — never change spellings

| | |
|---|---|
| Bride | **Sreya Mondal** |
| Bride's father | **Pradip Kumar Mondal** |
| Bride's mother | **Shima Kolay Mondal** |
| Groom | **Tamal Das** |
| Groom's father | **Tapan Das** |
| Groom's mother | **Maya Das** |
| Wedding date | **29 January 2027** (a Friday) |
| Venue | **Moitri Sangha**, 112, P. Majumdar Road, Haltu, Kolkata, West Bengal - 700078, India |

### Content integrity rules (very important)
1. **Never invent** family members, ceremony times, event schedules, personal stories, personality traits, biographies, contact numbers, accommodation, sender names, or map coordinates.
2. **Never "correct" or change** a supplied name or spelling. English spellings above are official.
3. **Bengali spellings come from the family's printed Bengali card** (তমাল দাস, শ্রেয়া মন্ডল, তপন দাস, মায়া দাস, প্রদীপ কুমার মন্ডল, সীমা কোলে মন্ডল, মৈত্রী সংঘ). Keep them exactly; never "correct" them (e.g. মন্ডল, not মণ্ডল). Any new Bengali name must come from the family.

### From the family's printed cards (confirmed)
- Lagna: 6:24 PM – 8:34 PM (সন্ধ্যা ৬টা ২৪ মিনিট থেকে রাত্রি ৮টা ৩৪ মিনিটের মধ্যে); events: শুভবিবাহ ও প্রীতিভোজ, Friday evening.
- Inviting family / sender: Mr. Tapan Das & Mrs. Maya Das. Contacts: 9051915013, 8902040731.
- Homes: groom 5B, Cornfield Road, Kolkata - 700019; bride 96/18, P. Majumdar Road, Kolkata - 700078.
- Venue pin (from the family): **22.5101089, 88.3927265** — map, Get Directions and Open in Google Maps all use it (`wedding.ts › venue.coordinates`). Never change it.
- The invitation letter (chapter 8) shows the cards' own wording: `wedding.ts › invitationLetter` (English card in English, Bengali card in Bengali).
4. Where information is missing, keep the existing **elegant placeholder** (e.g. "To be confirmed", "Details Coming Soon", "Inviting family — to be added"). Don't replace a placeholder with made-up content.
5. Only events with `confirmed: true` in `src/data/events.ts` are shown to guests.
6. If a request would require a fact you don't have, **ask** rather than guess.

### The couple portrait
`public/images/couple-portrait*.webp|jpg` (master copy: `src/assets/images/couple-portrait-original.png`) is the real photograph of Sreya and Tamal — she in a magenta-red Banarasi saree, he in a plum kurta with a cream panel and dhoti, both with jasmine (rajanigandha) garlands, hands folded, in front of a red-rose floral arch.

- **Never** crop into their figures, distort proportions, recolour, filter, retouch, regenerate, replace with stock imagery, or overlay anything on their faces.
- Frames, borders and decorations go **around** the photo, never on it.
- It is used in chapter 2 (announcement), chapter 10 (final blessing) and the WhatsApp preview `public/og-image.jpg`.
- Chapters 3 and 4 show the **individual portraits** supplied by the family: Tamal (plum & cream embroidered kurta, seated) and Sreya (magenta Banarasi saree, standing), both before the same floral backdrop. Web copies: `public/images/{groom,bride}-portrait*.webp|jpg` (1024 px and 640 px, 2:3 — shown whole in the arch frame); masters: `src/assets/images/{groom,bride}-portrait-original.jpg`. The same never-crop / never-retouch rules apply to them.

---

## 3. The experience — eight chapters, in order

| # | Chapter | Folder | Key content |
|---|---|---|---|
| 01 | Welcome | `chapters/Welcome` | Sealed envelope with wax seal, "শুভ বিবাহ", "A Beautiful Beginning", "Open Invitation" button. Opening animates the envelope, then turns to chapter 2. |
| 02 | Announcement | `chapters/Announcement` | Couple portrait in an arch frame; "Two Hearts, Two Families, One Beautiful Beginning"; names; date. |
| 03 | The Groom | `chapters/GroomFamily` → `ProfileChapter.tsx` | "কল্যাণীয়", "Introducing Our Wonderful Groom", Tamal, his parents, blessing line. Topor emblem. Maroon accent. |
| 04 | The Bride | `chapters/BrideFamily` → `ProfileChapter.tsx` | "কল্যাণীয়া", mirror of chapter 3. Shankha-pola emblem. Sindoor-red accent. **Bride and groom pages must always have equal visual weight.** |

**Order — this branch (`sreya-di-card`) is the BRIDE'S-FAMILY version of the card:** the bride and her family come before the groom and his family — the bride's page before the groom's page, and the bride's family card first. The couple's names are written bride first: "Sreya Mondal & Tamal Das" / "Sreya & Tamal" (and `{bride} … {groom}` in translations). Sender is Mr. Pradip Kumar Mondal & Mrs. Shima Kolay Mondal. The invitation letter in `wedding.ts` is a DRAFT (the groom's card wording with the families exchanged) until the bride's family's printed card is supplied; contacts on this branch are the bride's family's: 9830583014, 9830470451 (the first also receives WhatsApp blessings). (The groom's-family version, `dadai_card`, keeps groom first.) (The translation keys `ch3`/`ch4` are only title lookups; the order is set in `App.tsx › CHAPTERS`.)
| 06 | Ceremonies | `chapters/WeddingSchedule` | Timeline of confirmed events; "Details Coming Soon" while none are confirmed. |
| 07 | Venue | `chapters/Venue` | Venue illustration, address, date, ceremony time, tap-to-load Google map, working "Get Directions" link (built from the exact coordinates the family supplied). |
| 08 | Your Invitation | `chapters/GuestInvitation` | Personal invitation letter that unfolds like paper, with a mandap illustration and marigold toran. |
| 09 | Final Blessing | `chapters/FinalCelebration` | Portrait with alpana halo, diyas already lit (family's request), falling petals, final blessings, sender line. (Share / Revisit buttons removed at the family's request.) |

**Removed at the family's request:** the Two Families chapter (`chapters/FamilyUnion`, code kept; re-add in `App.tsx › CHAPTERS`), and the RSVP & Blessings chapter. Its code (`chapters/RSVP`, `chapters/Blessings`, `services/*Service.ts`, `backend.ts`) is kept but not shown; re-adding it is one line in `App.tsx › CHAPTERS`. A web page cannot send a WhatsApp message by itself (only via the paid WhatsApp Business API with a server), which is why it was removed.

The order, the chapter titles and the quoted lines were written by the family. Keep them unless asked to change them.

---

## 4. Tech stack and commands

- **React 19 + TypeScript + Vite**, plain CSS (no Tailwind, no UI kit).
- **No animation or icon libraries:** animations are CSS (`src/styles/animations.css`); icons are small inline SVGs (`src/components/Icons/Icons.tsx`, Lucide-style). Keep it that way unless asked — the bundle must stay light for WhatsApp guests on mobile data.
- **Fonts are self-hosted and subset** (`src/assets/fonts/*.woff`, declared in `src/styles/fonts.css`): Cormorant Garamond (English headings), Noto Serif Bengali (all Bengali), Inter (body/UI), Caveat (handwritten blessing card). No Google Fonts requests.

```bash
npm install        # once
npm run dev        # live preview at http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # preview the built site
```

`tools/build-offline.mjs` is a fallback build using only esbuild (for machines without npm access). Vite remains the normal build.

---

## 5. Where things live

```
src/
  data/
    wedding.ts        ← ALL personal details: names, parents, date, venue, ceremony time,
                        portraits, sender, contacts, RSVP settings, Google Maps links
    events.ts         ← ceremony schedule (only confirmed: true is shown)
    translations.ts   ← EVERY visible sentence, English + Bengali, with {bride} {groom} {name} placeholders
    blessings.ts      ← blessing length limits
  chapters/           ← one folder per chapter (+ ProfileChapter.tsx shared by bride & groom)
  components/
    Envelope/         ← envelope + wax seal + opening animation
    FloralDecorations/← SVG lotus, marigold, jasmine, rosebud, diya, mandap, toran,
                        shankha-pola, topor, venue illustration, falling petals
    Alpana/           ← alpana mandala + page-corner ornaments
    PageTransition/   ← ChapterFrame, ChapterHeading (focus target), delay()/cssVars() helpers
    Portrait/         ← CouplePortrait, PersonPortrait, ornamental placeholder, arch frame
    Navigation/, ProgressIndicator/, LanguageToggle/, Icons/
  hooks/
    useLanguage.ts            ← language context: t(), loc(), num() (Bengali digits), date()
    useInvitationNavigation.ts← chapter index, visited chapters, leave/enter transition
    useAutoAdvance.ts         ← 10-second automatic page turn (pause button; off on RSVP; restarts on scroll/tap)
    useReducedMotion.ts, useParallax.ts (mouse, or phone tilt on Android — decorations only)
  services/
    backend.ts        ← the ONE integration point for RSVP/blessing storage
    rsvpService.ts, blessingService.ts
    personal.ts       ← ?to= guest name, countdown, Add-to-Calendar (.ics / Google), share URL
    sound.ts          ← optional opening sound + music from wedding.ts › audio (null = off)
  styles/
    designTokens.css  ← palette, fonts, type scale, spacing
    global.css        ← shell, buttons, typography, forms
    animations.css    ← all motion + reduced-motion rules
    fonts.css
  App.tsx             ← chapter list, top bar, swipe/keyboard, focus on page turn
```

**Golden rule:** components never contain personal information. Names, dates, places and every sentence come from `src/data/`. If you find yourself typing a name or a sentence inside a component, put it in `wedding.ts` or `translations.ts` instead.

---

## 6. Design language

**Direction:** traditional Bengali heritage × contemporary luxury. Premium handmade wedding stationery, not a web template.

**Palette** (tokens in `designTokens.css` — always use the variables, never new hex codes):
- Warm ivory `--ivory #F8F1E6` (page), antique gold `--gold #B99555` (lines, ornaments), sindoor red `--sindoor #A52B32` (accents, primary buttons), deep maroon `--maroon #63232D` (headings, envelope).
- Secondary: dusty rose `--rose #D8B4AD`, muted sage `--sage #9BA78D`, warm beige `--beige #E9DDCC`.
- Derived helpers: `--gold-text` (gold that is readable on ivory), `--paper`, `--rose-wash`, `--marigold*`, `--jasmine`, `--ink`, `--ink-soft`.
- The photo's outfits are magenta/plum, so maroon and rose sit closest to it.

**Avoid:** heavy gold gradients, glitter, neon, glassmorphism, drop-shadow-heavy cards, emoji, stock clip-art, corporate blue/grey UI, crowded decoration.

**Motifs:** alpana, lotus, shankha & pola, marigold & jasmine, toran, mandap, diyas, floral dividers, subtle paper texture. Decoration should be delicate and placed with restraint.

**Typography:** English headings in Cormorant Garamond (names in italic); Bengali always in Noto Serif Bengali (never italic); body and buttons in Inter; Caveat only for the handwritten blessing. Bengali text needs more line height — use the existing `[data-lang='bn']` rules and `--display-scale`.

---

## 7. Bilingual rules (English / বাংলা)

- Every visible string exists in **both** `en` and `bn` in `translations.ts`. When adding text, add both.
- Bengali must be **natural, warm invitation language** as a Bengali family would write it — not word-for-word translation. Keep the respectful register (আপনি for guests; elders' blessings to the couple may use তোমরা/তোমাদের).
- **English mode shows no Bengali script** (family's request). The small headings above page titles come from `translations.ts › mark*` keys: Bengali in Bengali mode (শুভ বিবাহ, কল্যাণীয়, কল্যাণীয়া, অনুষ্ঠানসূচি, বিবাহস্থল), plain English in English mode (styled as small spaced capitals in `global.css`). Exceptions: the language button, which says "বাংলা" so Bengali readers can find it, and **শুভ বিবাহ on the Welcome page (heading + envelope card), which is always in Bengali** (family's request).
- Digits and dates appear in Bengali numerals in Bengali mode via `num()` / `date()` — don't hard-code dates.
- Mark Bengali text with `lang="bn"` where it appears inside English content.
- After any text change, check Bengali for broken conjuncts (e.g. শুভ, আশীর্বাদ, স্নেহের, শুক্রবার render as joined letters).

---

## 8. RSVP and blessings — honesty requirement

**Current setup:** blessings are sent through WhatsApp — the button opens WhatsApp with the message written, and the guest presses Send there (the page says so; it never claims the blessing was delivered). The RSVP form is hidden. The notes below apply if the RSVP form or stored blessings are brought back.

There is **no backend yet**. In preview mode, replies are stored only in the guest's own browser (localStorage), and the page clearly says so (a "Preview" banner plus a note after each submission).

- **Never** make the UI claim a reply was "sent to the family" unless a real backend is configured.
- Real storage is switched on only through `src/services/backend.ts` via environment variables (`VITE_BACKEND=supabase` with URL + anon key, or `VITE_BACKEND=webhook` with a URL). The README has the Supabase SQL. Keep all backend logic in that one file.

---

## 9. Non-negotiable quality bar

- **Mobile first:** test at **360–390 px wide** before anything else. No horizontal scrolling ever. Touch targets ≥ 44 px. Inputs ≥ 16 px font (prevents iOS zoom).
- **Both languages:** check every change in English and Bengali.
- **Reduced motion:** every animation must stop for `prefers-reduced-motion` (handled in `animations.css`; new animations must be covered there).
- **Accessibility:** each chapter has one `ChapterHeading` (focus moves to it on page turn); real `<button>`/`<a>`/`<label>`; decorative SVGs `aria-hidden`; the portrait has meaningful alt text in both languages.
- **Performance:** no new heavy dependencies; images optimised (resize/compress, keep aspect ratio); lazy-load anything below the first screen.
- **Navigation must keep working:** next/previous buttons, swipe, ← → keys, chapter list (visited chapters only), "start again", envelope → chapter 2.

---

## 10. How to work on change requests

The person asking for changes is the family (or someone helping them), not a developer. They may describe things visually ("make the names bigger", "the flowers look too crowded", "add my uncle's name").

1. **Restate briefly** what you'll change, especially if it touches names, dates, or wording.
2. **Make the smallest change that does the job**, in the right place (data first, then CSS, then components). Don't refactor or "improve" unrelated code.
3. **Preserve the design system** — use existing tokens, components and patterns (`delay()`, `.rise`, `.paper-card`, `FloralDivider`, etc.).
4. For any new text, add **both English and Bengali**. If unsure of the Bengali, write your best natural version and say so, so the family can check it. **Never** guess Bengali spellings of names.
5. After the change, mentally (or actually) check: phone width, both languages, reduced motion, no console errors, `npm run build` passes.
6. Explain the result in plain, friendly language — no jargon.

### Common requests → where to do them
- Add/change a ceremony → `events.ts` (set `confirmed: true` to show it).
- Add ceremony/lagna time → `wedding.ts › ceremonyTime`.
- Add sender ("With Love & Blessings — …") → `wedding.ts › sender`.
- Add contact numbers for RSVP → `wedding.ts › contacts`.
- Add grandparents/siblings → `brideFamily.otherMembers` / `groomFamily.otherMembers`.
- Add Bengali spellings of names → the `bn` fields in `wedding.ts` (only as provided).
- Add individual photos → `public/images/` + `wedding.ts › portraits.bride/groom`.
- Change any wording → `translations.ts` (both languages).
- Change colours → `designTokens.css` tokens only.

---

## 10b. Phone interactions (keep working when changing things)
- Pages turn by themselves every 10 s (not on chapter 1 or the last chapter); scrolling or tapping restarts the count, typing stops it for that page.
- On phones the portraits and ornaments are sized by screen height (`dvh`) so names and dates show on the first screen — scale only, never crop the photograph.
- Elements where a finger drag means something else carry `data-no-swipe` so the page-turn swipe ignores them.
- Decorative effects (petal bursts, tilt) must stay behind or around the couple's photograph, never over it.

## 11. Still to be provided by the family

See `REMAINING-DETAILS.md`. In short: optional other family members, and the final website address (for the WhatsApp preview `og:image` / `og:url` in `index.html`).

## 12. Deployment

**This copy (bride's-family card):** GitHub `DevYashFlutter/sreya-di-wedding-card`, production branch **`main`**, Cloudflare Worker project **`sreya-di-wedding-card`** (`wrangler.jsonc › name`). Never set the name to `wedding-card`: that is the groom's-family site and deploying would replace it.

**Groom's-family card:** **Cloudflare Workers** (free, no badge), built from GitHub `DevYashFlutter/wedding-card`, production branch **`dadai_card`**.
- Build command `npm run build:cloudflare`, deploy command `npx wrangler deploy` (settings in `wrangler.jsonc`; its `name` must equal the Cloudflare project name).
- **Link preview (WhatsApp etc.):** the Open Graph tags in `index.html` use `%SITE_URL%`. The Cloudflare build leaves it as `__SITE_ORIGIN__`, and `worker/index.js` writes the visitor's actual address in, so the big preview picture works on any address (workers.dev, preview links, a custom domain) with nothing to update.
- Preview picture: `public/og-image.jpg` (1200 × 630) — a capture of the real Welcome-page envelope on an ivory card. If you change it, bump `?v=` in the og:image tags so WhatsApp fetches the new one.
- Other hosts: `npm run build` uses `SITE_URL` / Netlify's `URL` / the fallback in `vite.config.ts` instead. (Netlify's free plan adds a "Powered by Netlify" badge over the page, which is why the site moved.)
