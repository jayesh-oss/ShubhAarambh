# ShubhAarambh — Development Plan

## Project goal
Create a personal, royal-classic digital wedding invitation that feels like an editorial wedding keepsake. It must be responsive, easy to personalize, interactive, and hostable on GitHub Pages.

## Product constraints
- One couple's invitation website, not a multi-tenant invitation builder.
- Next.js + React + TypeScript for component structure and maintainability.
- Static export only (`output: "export"`) so GitHub Pages can host it.
- No runtime Node server, database, authentication or server-side form submission.
- RSVP is handed off to WhatsApp; guests explicitly send the prepared message.

## Experience and features

### Invitation entry
- Royal invitation cover with monogram and couple names.
- Open invitation action reveals the page.
- Personal greeting through `?to=Guest%20Name`.

### Main invitation
- Hero with couple names, date and call to RSVP / save date.
- Couple profiles with editable descriptions and images.
- Our story timeline.
- Family names and blessing message.
- Wedding events with time, venue and descriptions.
- Live countdown to the configured wedding date.
- Photo gallery with responsive grid and accessible lightbox.
- Venue, address, dress code and Google Maps directions.
- Closing invitation and share actions.

### Guest interactions
- English / Marathi text switch.
- RSVP modal with attendance, guest count, phone and note.
- Pre-filled WhatsApp RSVP; no automatic storage.
- `.ics` calendar download.
- Native share API with copy-link fallback.
- Copy venue address.
- Optional background music with explicit user control.
- Keyboard support for gallery navigation and reduced-motion styling.

## Visual direction
- Palette: burgundy, antique gold, ivory, champagne and espresso.
- Typography: Cormorant Garamond, DM Sans and Great Vibes.
- Design language: framed invitation card, arches, ornamental dividers, generous whitespace, editorial typography, restrained transitions.
- Mobile-first responsive behavior; no sideways overflow.

## Technology
- Next.js 16 App Router
- React 19
- TypeScript
- CSS (custom design system; no UI framework required)
- GitHub Actions for static deployment

## Milestones

### M1 — Foundation
- [x] Create Next.js project structure.
- [x] Configure static export and GitHub Pages base path.
- [x] Define centralized wedding content configuration.

### M2 — Visual experience
- [x] Build invitation opening screen.
- [x] Build royal hero and responsive header.
- [x] Add couple profiles, story, family and events sections.
- [x] Add gallery, venue and closing sections.

### M3 — Interactions
- [x] Live countdown.
- [x] Personal guest greeting.
- [x] English / Marathi toggle.
- [x] RSVP-to-WhatsApp handoff.
- [x] Calendar download.
- [x] Share and copy-address actions.
- [x] Gallery lightbox and keyboard navigation.
- [x] Optional music toggle.

### M4 — Release preparation
- [ ] Replace all demo couple / family / event / date / venue details.
- [ ] Replace sample photos with photos the couple has permission to use.
- [ ] Add a licensed / permitted MP3 if music is wanted.
- [ ] Set the correct WhatsApp RSVP number.
- [ ] Test date and timezone, all links, RSVP on phone, gallery and small-screen layouts.
- [ ] Run `npm install`, `npm run build`, and deploy via GitHub Actions.

## Acceptance checklist
- [ ] Website opens at the repository's GitHub Pages URL.
- [ ] Next.js static assets load under the repository base path.
- [ ] Every section fits mobile, tablet and desktop widths.
- [ ] Countdown reaches zero at the configured local wedding time.
- [ ] Calendar file contains the right date, time and venue.
- [ ] RSVP composes the correct message to the correct WhatsApp number.
- [ ] Personalized links show the intended guest name.
- [ ] Language control works without page reload.
- [ ] Gallery closes with Escape and moves with arrow keys.
- [ ] No personal facts or demo placeholders remain before sharing publicly.
