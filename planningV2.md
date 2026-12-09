# ShubhAarambh – Project Planning V2

**Project Name:** ShubhAarambh
**Tagline:** A Beautiful Beginning. A Lifetime of Togetherness.
**Project Type:** Digital Wedding Invitation Website
**Design Theme:** Royal Classic
**Technology:** HTML5, CSS3, Vanilla JavaScript
**Deployment:** GitHub Pages
**Version:** 2.0

---

## 1. Project Overview

ShubhAarambh is a beautifully crafted, single-page digital wedding invitation website designed to share wedding details with family, friends, and guests in an immersive, elegant format.

The website delivers a **royal classic aesthetic** inspired by luxurious Indian wedding invitations — combining elegant serif typography, ornamental gold accents, rich burgundy tones, floral motifs, and cinematic entrance animations to create a memorable first impression.

### Key Principles

- **Elegance First** — Every element should feel premium and intentional.
- **Performance Matters** — Fast load times, even on slow mobile networks.
- **Accessibility** — Readable text, proper contrast, keyboard navigation.
- **Shareability** — One URL that works perfectly everywhere.
- **Cultural Sensitivity** — Respects Indian wedding traditions and aesthetics.

---

## 2. Project Objectives

| # | Objective | Success Criteria |
|---|-----------|-----------------|
| 1 | Create an elegant digital wedding invitation | Visually on par with premium printed invitations |
| 2 | Provide all wedding information in one place | All events, venue, dates, and directions accessible |
| 3 | Deliver a premium royal classic visual experience | Consistent gold, burgundy, ivory palette throughout |
| 4 | Fully responsive design | Pixel-perfect on mobile (360px+), tablet, and desktop |
| 5 | Interactive & engaging | Smooth animations, countdown, gallery lightbox |
| 6 | Easy sharing | Single URL, WhatsApp share, optional QR code |
| 7 | Zero-cost deployment | Hosted free on GitHub Pages |
| 8 | Fast load time | First Contentful Paint < 2s on 4G |

---

## 3. Technology Stack

| Technology | Purpose | Details |
|---|---|---|
| HTML5 | Structure & semantics | Semantic tags, accessibility attributes |
| CSS3 | Styling & animations | Flexbox, Grid, CSS custom properties, keyframe animations |
| Vanilla JavaScript | Interactivity | Countdown, lightbox, scroll animations, music toggle |
| Google Fonts | Typography | Playfair Display, Cormorant Garamond, Great Vibes |
| Lucide Icons | UI icons | Lightweight SVG icon library |
| Google Maps Embed | Venue location | Embedded iframe or directions link |
| GitHub Pages | Hosting | Free static site hosting with custom domain support |

### Development Constraints

- ❌ No React, Vue, Angular, or any JS framework.
- ❌ No backend server or database.
- ❌ No authentication or user accounts.
- ❌ No build tools required (no Webpack, Vite, etc.).
- ✅ Must work as a purely static website.
- ✅ Must function without JavaScript for core content (progressive enhancement).
- ✅ All assets served locally or from trusted CDNs only.

---

## 4. Design System

### 4.1 Color Palette

| Color | Hex Code | RGB | Usage |
|---|---|---|---|
| Burgundy | `#641D2D` | 100, 29, 45 | Primary backgrounds, headers |
| Antique Gold | `#C5A15B` | 197, 161, 91 | Borders, accents, decorative elements |
| Ivory | `#F5EBDD` | 245, 235, 221 | Main page background |
| Espresso | `#29201E` | 41, 32, 30 | Body text, dark details |
| Champagne | `#E8D5B5` | 232, 213, 181 | Subtle decorative fills, card backgrounds |
| Deep Maroon | `#4A1520` | 74, 21, 32 | Darker accent for depth/shadows |
| Soft Gold | `#D4B978` | 212, 185, 120 | Hover states, lighter gold variant |
| Pure White | `#FFFFFF` | 255, 255, 255 | Text on dark backgrounds, overlays |

### 4.2 CSS Custom Properties

```css
:root {
  /* Primary Colors */
  --color-burgundy: #641D2D;
  --color-gold: #C5A15B;
  --color-ivory: #F5EBDD;
  --color-espresso: #29201E;
  --color-champagne: #E8D5B5;
  --color-deep-maroon: #4A1520;
  --color-soft-gold: #D4B978;
  --color-white: #FFFFFF;

  /* Typography */
  --font-heading: 'Playfair Display', serif;
  --font-body: 'Cormorant Garamond', serif;
  --font-decorative: 'Great Vibes', cursive;

  /* Spacing */
  --spacing-xs: 0.5rem;
  --spacing-sm: 1rem;
  --spacing-md: 2rem;
  --spacing-lg: 4rem;
  --spacing-xl: 6rem;

  /* Transitions */
  --transition-smooth: 0.3s ease-in-out;
  --transition-slow: 0.6s ease-in-out;

  /* Shadows */
  --shadow-card: 0 4px 20px rgba(100, 29, 45, 0.15);
  --shadow-elevated: 0 8px 40px rgba(100, 29, 45, 0.2);

  /* Border Radius */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 16px;
}
```

### 4.3 Typography Scale

| Element | Font Family | Weight | Size (Desktop) | Size (Mobile) |
|---|---|---|---|---|
| Page Title / Couple Names | Great Vibes | 400 | 48–64px | 32–40px |
| Section Headings | Playfair Display | 700 | 32–40px | 24–28px |
| Subheadings | Playfair Display | 600 | 24–28px | 18–22px |
| Body Text | Cormorant Garamond | 400 | 18–20px | 16–18px |
| Captions / Meta | Cormorant Garamond | 300 | 14–16px | 12–14px |
| Buttons | Cormorant Garamond | 600 | 16–18px | 14–16px |

### 4.4 Visual Style Guidelines

- **Layout:** Royal palace-inspired with generous white space and symmetrical layouts.
- **Borders:** Ornamental gold double-line borders and decorative corner frames.
- **Florals:** Subtle floral watermark elements as section dividers and backgrounds.
- **Cards:** Invitation-style cards with soft shadows and gold trim.
- **Animations:** Smooth entrance animations (fade-up, fade-in, scale) triggered on scroll using Intersection Observer.
- **Hover Effects:** Subtle gold shimmer on buttons, gentle scale on gallery images.
- **Dividers:** Ornamental SVG dividers between sections (floral, paisley, or geometric patterns).

---

## 5. Website Sections — Detailed Specification

### Section 1: Welcome / Opening Screen (Splash)

**Purpose:** Create anticipation and a dramatic reveal moment.

| Element | Description |
|---|---|
| Background | Full-viewport burgundy or dark overlay with subtle texture |
| Branding | "ShubhAarambh" in Great Vibes script |
| Tagline | "A Beautiful Beginning. A Lifetime of Togetherness." |
| Invitation Envelope | Animated envelope graphic (CSS or SVG) |
| CTA Button | "Open Invitation" — triggers envelope opening animation |
| Music Toggle | Floating icon to play/pause background shehnai music |
| Animation | Envelope flap opens → invitation card slides up → fades into Hero section |

**Interaction Flow:**
1. Page loads → Splash screen visible.
2. User clicks "Open Invitation."
3. Envelope opens with CSS animation (0.8s).
4. Content slides up from the envelope (0.6s).
5. Splash fades out, main content fades in.
6. Background music starts (if user opted in).

---

### Section 2: Hero Section

**Purpose:** Emotional first impression with couple names and date.

| Element | Description |
|---|---|
| Background | Full-width hero image with dark overlay (60% opacity) |
| Decorative Frame | Gold ornamental border around the content area |
| Names | "Bride Name" & "Groom Name" in Great Vibes, joined by decorative ampersand |
| Date | Wedding date in Playfair Display |
| Message | "Together with their families, invite you to celebrate their union" |
| Scroll Indicator | Animated downward chevron at the bottom |

---

### Section 3: Wedding Invitation Card

**Purpose:** Formal invitation with traditional blessings.

| Element | Description |
|---|---|
| Card Container | Ivory card with gold border and corner ornaments |
| Religious Symbol | ॐ or 🙏 or Ganesh motif at the top |
| Blessing | Traditional wedding shloka or blessing text |
| Family Names | "Mr. & Mrs. [Father's Name] cordially invite you..." |
| Invitation Body | Formal invitation message with bride, groom, and family details |
| Decorative Divider | Gold floral divider between blessing and invitation text |

---

### Section 4: Couple Introduction

**Purpose:** Introduce the bride and groom individually.

| Element | Description |
|---|---|
| Layout | Two-column on desktop, stacked on mobile |
| Bride Card | Circular/oval photo, name, family details, short bio |
| Groom Card | Circular/oval photo, name, family details, short bio |
| Photos | Soft gold border, subtle shadow, hover zoom effect |
| Connector | Decorative heart or infinity symbol between the two cards |

---

### Section 5: Wedding Events Timeline

**Purpose:** Display all wedding functions in chronological order.

**Events to Display:**

| Event | Typical Details |
|---|---|
| Haldi Ceremony | Turmeric ceremony, morning event |
| Mehendi Ceremony | Henna application, afternoon/evening |
| Sangeet Night | Music and dance celebration |
| Wedding Ceremony | Main wedding ritual |
| Reception | Post-wedding celebration dinner |

**Each Event Card Contains:**

- 🎉 Event name (heading)
- 📅 Date (formatted: "Saturday, 15th January 2027")
- 🕐 Time (formatted: "10:00 AM – 2:00 PM")
- 📍 Venue name and brief address
- 📝 Short description (1–2 lines)
- 🎨 Unique accent color or icon per event

**Layout:** Vertical timeline on mobile, alternating left-right timeline on desktop.

---

### Section 6: Wedding Countdown Timer

**Purpose:** Build excitement with a live countdown to the wedding day.

| Element | Description |
|---|---|
| Heading | "Counting Down to Our Special Day" |
| Timer Display | Days / Hours / Minutes / Seconds in elegant card blocks |
| Style | Gold numbers on burgundy background, with labels below each unit |
| Post-Event | Displays "🎉 We're Married! Thank You for Your Blessings!" |
| Implementation | `setInterval` updating every second, targeting wedding date/time |

**JavaScript Logic:**
```
Target Date → Calculate difference → Update DOM every 1s → Show celebration message when diff ≤ 0
```

---

### Section 7: Photo Gallery

**Purpose:** Showcase couple and family photographs.

| Element | Description |
|---|---|
| Layout | Masonry grid (CSS Grid or CSS columns) |
| Categories | Pre-wedding, Family, Couple (filterable tabs — optional) |
| Thumbnails | Rounded corners, gold border on hover |
| Lightbox | Full-screen overlay with prev/next navigation, close button |
| Lazy Loading | Images load as they enter viewport (`loading="lazy"`) |
| Count | 8–16 curated photos recommended |

**Lightbox Features:**
- Keyboard navigation (arrow keys, Escape to close).
- Touch swipe support on mobile.
- Image counter ("3 of 12").
- Smooth fade transition between images.

---

### Section 8: Venue & Location

**Purpose:** Help guests find the wedding venue easily.

| Element | Description |
|---|---|
| Venue Name | Displayed prominently |
| Full Address | Complete postal address |
| Map | Embedded Google Maps iframe (or static map image for performance) |
| Directions Button | "Get Directions" → Opens Google Maps in new tab with destination |
| Parking Info | Optional note about parking availability |
| Contact | Optional phone number for venue-related queries |

---

### Section 9: RSVP

**Purpose:** Allow guests to confirm attendance.

| Element | Description |
|---|---|
| Heading | "Will You Be Joining Us?" |
| Fields | Guest name, number of attendees (dropdown 1–5), attending (Yes/No/Maybe), personal message (optional) |
| Submit Button | Gold CTA with loading state |
| Backend | Google Forms embed, Formspree, or Web3Forms (no self-hosted backend) |
| Confirmation | Success toast message after submission |

**Recommended Services (Free Tier):**
- [Google Forms](https://forms.google.com) — Simple embed, responses in Sheets.
- [Formspree](https://formspree.io) — 50 submissions/month free.
- [Web3Forms](https://web3forms.com) — 250 submissions/month free.

---

### Section 10: Share Invitation

**Purpose:** Make it easy for guests to share the invitation with others.

| Element | Description |
|---|---|
| WhatsApp Share | Pre-formatted message with wedding URL |
| Copy Link | Copy invitation URL to clipboard with confirmation toast |
| QR Code | Auto-generated QR code (using a lightweight JS library or static image) |
| Social Share | Optional: Facebook, Twitter, Email share buttons |

---

### Section 11: Footer

**Purpose:** Closing note and branding.

| Element | Description |
|---|---|
| Couple Names | Bride & Groom names in decorative script |
| Date | Wedding date |
| Thank You | "Thank you for being a part of our journey" |
| Quote | Closing romantic quote |
| Branding | "Made with ❤️ by ShubhAarambh" |
| Back to Top | Smooth-scroll arrow to return to the top |

---

## 6. Project Folder Structure

```text
ShubhAarambh/
│
├── index.html                  # Main single-page website
├── style.css                   # All styles (or modular via @import)
├── script.js                   # All interactivity
├── README.md                   # Project documentation
├── planning.md                 # Original planning document
├── planningV2.md               # Improved planning (this file)
│
├── assets/
│   ├── images/
│   │   ├── hero.jpg            # Hero section background (1920×1080, compressed)
│   │   ├── hero-mobile.jpg     # Hero background for mobile (768×1024, compressed)
│   │   ├── bride.jpg           # Bride photo (500×500, compressed)
│   │   ├── groom.jpg           # Groom photo (500×500, compressed)
│   │   ├── og-image.jpg        # Open Graph social preview (1200×630)
│   │   ├── favicon.png         # Favicon (32×32 or 64×64)
│   │   └── gallery/
│   │       ├── photo-01.jpg
│   │       ├── photo-02.jpg
│   │       └── ...
│   │
│   ├── decorations/
│   │   ├── floral-border.svg   # SVG preferred over PNG for scalability
│   │   ├── gold-frame.svg
│   │   ├── ornamental-divider.svg
│   │   ├── corner-ornament.svg
│   │   └── envelope.svg
│   │
│   ├── icons/
│   │   └── favicon.ico
│   │
│   └── music/
│       └── shehnai.mp3         # Background music (< 1MB, compressed)
│
└── .github/
    └── workflows/              # Optional: CI/CD for GitHub Pages
```

---

## 7. Development Phases — Detailed Breakdown

### Phase 1 — Project Setup & Foundation (Day 1)

- [x] Create project directory structure.
- [ ] Initialize `index.html` with semantic HTML5 boilerplate.
- [ ] Set up `style.css` with CSS custom properties (variables).
- [ ] Create empty `script.js` with module-style organization.
- [ ] Import Google Fonts (Playfair Display, Cormorant Garamond, Great Vibes).
- [ ] Establish base typography, color palette, and reset styles.
- [ ] Set up responsive meta viewport tag.
- [ ] Add favicon and Open Graph meta tags.

### Phase 2 — Core UI Sections (Days 2–4)

- [ ] Build Welcome/Splash screen with envelope graphic.
- [ ] Create Hero section with background image and overlay.
- [ ] Design formal Invitation Card section.
- [ ] Build Couple Introduction cards (bride & groom).
- [ ] Develop Wedding Events timeline layout.
- [ ] Create Countdown Timer section UI.
- [ ] Build Photo Gallery grid layout.
- [ ] Create Venue & Location section with map placeholder.
- [ ] Build RSVP form section.
- [ ] Create Footer with branding.

### Phase 3 — Interactivity & Animations (Days 5–6)

- [ ] Implement invitation envelope opening animation (CSS + JS).
- [ ] Build live countdown timer (JavaScript).
- [ ] Implement photo gallery lightbox with keyboard navigation.
- [ ] Add smooth scrolling for internal navigation links.
- [ ] Implement scroll-triggered entrance animations (Intersection Observer).
- [ ] Add background music toggle functionality.
- [ ] Implement "Copy Link" and "WhatsApp Share" features.
- [ ] Add back-to-top button.

### Phase 4 — Responsive Design & Polish (Day 7)

- [ ] Mobile-first responsive testing (360px, 375px, 414px).
- [ ] Tablet responsive testing (768px, 1024px).
- [ ] Desktop responsive testing (1280px, 1440px, 1920px).
- [ ] Fix overflow, spacing, and alignment issues.
- [ ] Verify touch targets are ≥ 44×44px on mobile.
- [ ] Test landscape orientation on mobile.
- [ ] Cross-browser testing (Chrome, Firefox, Safari, Edge).

### Phase 5 — Optimization & Accessibility (Day 8)

- [ ] Compress all images (WebP with JPEG fallback).
- [ ] Add `loading="lazy"` to below-fold images.
- [ ] Minify CSS and JavaScript for production.
- [ ] Add proper `alt` text to all images.
- [ ] Ensure color contrast meets WCAG AA standards.
- [ ] Add `aria-labels` to interactive elements.
- [ ] Test keyboard navigation throughout.
- [ ] Validate HTML with W3C validator.
- [ ] Run Lighthouse audit (target: 90+ on all categories).

### Phase 6 — Deployment & Launch (Day 9)

- [ ] Create GitHub repository.
- [ ] Push all project files.
- [ ] Enable GitHub Pages (from `main` branch).
- [ ] Verify deployed site at `https://<username>.github.io/ShubhAarambh/`.
- [ ] Test public URL on mobile (Android + iOS).
- [ ] Test public URL on desktop (Chrome, Firefox, Safari, Edge).
- [ ] Set up custom domain (optional).
- [ ] Share final link with stakeholders.

---

## 8. Functional Requirements

| # | Feature | Priority | Status |
|---|---------|----------|--------|
| 1 | Responsive design (mobile, tablet, desktop) | 🔴 High | Pending |
| 2 | Invitation envelope opening animation | 🔴 High | Pending |
| 3 | Couple names, photos, and details | 🔴 High | Pending |
| 4 | Wedding events timeline | 🔴 High | Pending |
| 5 | Live countdown timer | 🔴 High | Pending |
| 6 | Venue with Google Maps / directions | 🔴 High | Pending |
| 7 | Scroll-triggered entrance animations | 🔴 High | Pending |
| 8 | Photo gallery with lightbox | 🟡 Medium | Pending |
| 9 | Background music toggle | 🟡 Medium | Pending |
| 10 | WhatsApp share button | 🟡 Medium | Pending |
| 11 | Copy invitation link | 🟡 Medium | Pending |
| 12 | RSVP form integration | 🟢 Optional | Pending |
| 13 | QR code generation | 🟢 Optional | Pending |
| 14 | Social media share buttons | 🟢 Optional | Pending |

---

## 9. Non-Functional Requirements

| Requirement | Target | How to Verify |
|---|---|---|
| Page load time | < 3s on 4G mobile | Lighthouse, WebPageTest |
| First Contentful Paint | < 2s | Lighthouse |
| Total page weight | < 3MB (excluding gallery images) | DevTools Network tab |
| Accessibility score | 90+ | Lighthouse Accessibility audit |
| SEO score | 90+ | Lighthouse SEO audit |
| Browser support | Chrome 90+, Firefox 90+, Safari 14+, Edge 90+ | Manual testing |
| Mobile support | iOS 14+, Android 10+ | Real device or emulator testing |
| Code quality | Clean, commented, well-organized | Code review |
| Image optimization | All images compressed, WebP preferred | Squoosh or ImageOptim |

---

## 10. SEO & Social Sharing

### Meta Tags Required

```html
<meta name="description" content="You're invited to celebrate the wedding of [Bride] & [Groom]. Join us for a beautiful celebration of love.">
<meta name="keywords" content="wedding invitation, digital invitation, ShubhAarambh, [Bride] & [Groom] wedding">

<!-- Open Graph (Facebook, WhatsApp, LinkedIn) -->
<meta property="og:title" content="ShubhAarambh – [Bride] & [Groom]'s Wedding Invitation">
<meta property="og:description" content="You're cordially invited to celebrate the wedding of [Bride] & [Groom].">
<meta property="og:image" content="https://[username].github.io/ShubhAarambh/assets/images/og-image.jpg">
<meta property="og:url" content="https://[username].github.io/ShubhAarambh/">
<meta property="og:type" content="website">

<!-- Twitter Card -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="ShubhAarambh – Wedding Invitation">
<meta name="twitter:description" content="Celebrate the wedding of [Bride] & [Groom].">
<meta name="twitter:image" content="https://[username].github.io/ShubhAarambh/assets/images/og-image.jpg">
```

---

## 11. Performance Budget

| Resource | Budget |
|---|---|
| HTML | < 30KB |
| CSS | < 50KB |
| JavaScript | < 40KB |
| Fonts | < 150KB (subset if possible) |
| Hero image | < 200KB (compressed JPEG/WebP) |
| Each gallery image | < 150KB |
| Background music | < 1MB (128kbps MP3) |
| Decoration SVGs | < 10KB each |
| **Total initial load** | **< 800KB** (before gallery) |

---

## 12. Future Enhancements (Post-Launch)

| Enhancement | Complexity | Impact |
|---|---|---|
| QR code for sharing | Low | High |
| Downloadable PDF invitation | Medium | Medium |
| Guest-specific personalized links (`?guest=name`) | Low | High |
| Multi-language support (Hindi/English toggle) | Medium | High |
| Animated wedding illustrations (Lottie) | Medium | Medium |
| Parallax scrolling effects | Low | Medium |
| Guest book / wishes wall | Medium | Medium |
| Spotify playlist embed | Low | Low |
| Dark mode toggle | Low | Low |
| Save-the-date calendar download (.ics) | Low | High |

---

## 13. Final Deliverables Checklist

- [ ] Complete royal classic wedding invitation website.
- [ ] Fully responsive across mobile, tablet, and desktop.
- [ ] Working countdown timer with auto-celebration message.
- [ ] Interactive invitation envelope opening animation.
- [ ] Wedding events timeline with all function details.
- [ ] Photo gallery with lightbox navigation.
- [ ] Venue section with Google Maps / directions.
- [ ] WhatsApp sharing and link copy functionality.
- [ ] Optimized images and fast loading performance.
- [ ] Clean, commented, well-organized source code.
- [ ] GitHub repository with proper README.
- [ ] Live GitHub Pages deployment with public URL.
- [ ] Open Graph meta tags for rich social sharing preview.

---

## 14. Project Vision

> **ShubhAarambh is not just a digital wedding invitation — it is a beautiful online experience that celebrates the beginning of a lifetime together.**

*Where every detail tells a story, every animation evokes emotion, and every invitation begins a beautiful journey.*

---

*Last updated: 30 November 2026*
