# Details still needed

Everything below is optional — the invitation already works without it and shows tasteful placeholders. Nothing here has been guessed or invented.

## Needed before sending to guests
- [x] ~~Ceremony / lagna time~~ — 6:24 PM – 8:34 PM, from the printed card.
- [x] ~~Inviting family / sender name~~ — Mr. Tapan Das & Mrs. Maya Das, from the printed card.
- [ ] **Deployed web address** → put it in `index.html` (`og:image`, `og:url`) so WhatsApp shows the preview picture.
- [x] ~~Decide on RSVP collection~~ — the RSVP & Blessings page has been removed at the family's request. If it is ever brought back, see README §5.

## Recommended
- [x] ~~Ceremony schedule~~ — Wedding Ceremony (lagna) and Wedding Feast (evening) confirmed from the card. Other rituals (Shubho Drishti, Mala Bodol, Saat Paak…) can be added with times in `events.ts`.
- [x] ~~Bengali spellings~~ of all names, the venue and its address — from the printed Bengali card.
- [x] ~~Venue map pin~~ — 22.5101089, 88.3927265.
- [x] ~~Contact numbers~~ — 9051915013, 8902040731.
- [ ] **Reply-by date** → `wedding.ts › rsvp.deadline`.

## Optional
- [ ] **Sounds** → an ulu-dhwani + shankha clip for opening the envelope, and/or soft shehnai music (`public/audio/`, then `wedding.ts › audio`). Only recordings the family has the right to use.
- [ ] **Guest list for personal links** → one `?to=Name` link per household (README §4).
- [ ] Check the new Bengali lines added for the phone extras (countdown, calendar, diyas, "প্রিয় {name}," greeting) in `translations.ts`.
- [x] ~~Individual portraits of Sreya and of Tamal~~ — added to chapters 3 & 4.
- [ ] Other family members to mention (grandparents, siblings…) → `brideFamily.otherMembers` / `groomFamily.otherMembers`.
- [x] ~~Family residences~~ — from the printed Bengali card.
- [ ] A Bengali description (alt text) of the couple portrait is included; adjust the wording in `wedding.ts › portraits.couple.alt` if the family prefers.
