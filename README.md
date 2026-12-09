# ShubhAarambh — Royal Classic Wedding Invitation

A responsive, personalized wedding invitation built with **Next.js 16 + React + TypeScript** and exported as a static site for **GitHub Pages**.

> The names, dates, venue, families, story, event schedule, photo URLs and WhatsApp number currently contain demo values. Edit `lib/wedding.ts` before publishing.

## Features

- Royal burgundy, antique-gold and ivory visual system
- Animated invitation-opening screen
- Guest-specific greeting via `?to=Guest%20Name`
- English / Marathi language switch
- Couple profile cards and editable relationship timeline
- Family introduction and wedding event schedule
- Live wedding countdown
- Responsive photo gallery with lightbox, arrow-key navigation and Escape to close
- RSVP form that prepares a WhatsApp message (no database required)
- Downloadable `.ics` calendar event
- Google Maps directions and copy-address interaction
- Native share / copy-link action
- Optional background music (add an MP3 file)
- Reduced-motion support and mobile navigation

## Requirements

- Node.js 20.9 or newer (Node.js 22 LTS recommended)
- npm

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Personalize the invitation

All event content is centralized in **`lib/wedding.ts`**. Update:

1. `bride`, `groom`, `shortDate`, `dateISO`, `dateEndISO` and `timeZone`
2. `venue`, `address` and `mapQuery`
3. `whatsappNumber` (country code + number, digits only, e.g. `919876543210`)
4. `profiles`, `families`, `story`, `events`, `gallery` and `dressCode`
5. `note`, `tagline` and `musicFile`

Replace all demo content and verify the date/time zone. The countdown uses `dateISO` including its UTC offset.

### Guest-specific links

Share a personal link by adding the guest's name as a URL query parameter:

```text
https://YOUR-USERNAME.github.io/ShubhAarambh/?to=Jayesh
```

The greeting reads the `to` parameter in the browser, so each guest can receive a personalized greeting without a server or database.

### Photographs

The sample gallery and portraits use external Unsplash image URLs and therefore need an internet connection. For a private wedding, replace them with photos you own and preferably store them in `public/images/`, then reference them with paths such as `/images/couple-portrait.jpg` in `lib/wedding.ts`.

### Background music

Place an MP3 that you have permission to use at `public/music/wedding-instrumental.mp3`. The header and floating music controls will play/pause it. Browsers require a user gesture before starting audio.

### RSVP behavior

This is a static GitHub Pages site. RSVP details are placed into a pre-filled WhatsApp message addressed to `whatsappNumber`. They are **not** silently stored or sent to a database. The guest must press Send in WhatsApp. Set a valid number in `lib/wedding.ts` before launch.

## Build

```bash
npm run build
```

Next.js writes the static website to `out/`.

## Deploy to GitHub Pages

A GitHub Actions workflow is included at `.github/workflows/deploy.yml`.

1. Create a GitHub repository named `ShubhAarambh` (or change the workflow/config if you use another name).
2. Push this project to the `main` branch.
3. On GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **GitHub Actions**.
5. Push a commit to `main`; the workflow will build the static export and publish it.
6. Your project site will be available at `https://YOUR-USERNAME.github.io/ShubhAarambh/`.

The workflow sets `GITHUB_PAGES=true` and uses the repository name as Next.js `basePath`, so the generated assets work from a GitHub Pages project URL. For a user/organization site hosted at the root domain, remove the base path logic in `next.config.ts` or set `GITHUB_PAGES` to `false`.

## Important GitHub Pages limitation

Static export has no Node.js server at request time. Do not add Server Actions, API routes that depend on incoming requests, cookies, or database writes unless you also add a separate backend service. The invitation itself, countdown, gallery, calendar file and WhatsApp RSVP work fully in the browser.

## Project structure

```text
ShubhAarambh/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   └── WeddingExperience.tsx
├── lib/
│   └── wedding.ts
├── public/
│   └── music/
├── .github/workflows/deploy.yml
├── next.config.ts
├── package.json
└── README.md
```
