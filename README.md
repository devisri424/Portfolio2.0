# Personal Portfolio — Interactive Editorial Edition

An original, interactive personal portfolio built with React + Vite + Framer Motion.
Its interaction design, motion language, and editorial composition are *inspired by*
Shopify Editions Winter '26 (immersive full-screen sections, black/cream contrast,
editorial typography, thin geometric lines, scroll-driven reveals) — no Shopify
copy, assets, or layouts are reused.

## Quick start

```bash
npm install
npm run dev       # local dev server
npm run build     # production build → dist/
npm run preview   # preview the production build
```

## Structure

```
src/
├── components/       one component + one stylesheet per section
├── data/              all editable content lives here — no content is hardcoded in components
├── hooks/useReveal.js scroll-triggered reveal hook (IntersectionObserver)
├── assets/            drop your images into profile/, projects/, certifications/, achievements/
├── App.jsx            composes the page + tracks the active section for navigation
└── index.css          design tokens (color, type, easing) + global reset
```

## Fill in your content

Everything you need to personalize lives in `src/data/`:

| File | What to edit |
|---|---|
| `profile.js` | name, role, age, intro, status, social links, resume URL |
| `education.js` | your degree history, in timeline order |
| `skills.js` | skill categories and items, revealed inside the interactive orb |
| `projects.js` | your 4 (or more) projects — title, description, tech, GitHub link, and a `theme` (`network`/`data`/`ai`/`code`) that picks the animated background |
| `blogs.js` | writing samples with an optional external link |
| `certifications.js` | certificate title, issuer, year, and optional verification link |
| `achievements.js` | hackathons, awards, and events, with an optional LinkedIn link |

Drop real photos into `src/assets/profile`, `projects`, `certifications`, `achievements`,
then reference them from the matching data file (e.g. `photo: '/src/assets/profile/photo.jpg'`)
in place of the `null` placeholder.

## Design system

- **Colors** — ink `#0a0a0a`, bone `#f2ede2`, paper `#fbf9f4`, pewter `#a9a291`, moss green `#3a5f4f` (used only as the Skills-section accent).
- **Type** — Fraunces (editorial display serif) + Space Grotesk (body/labels), loaded from Google Fonts.
- **Motion** — Framer Motion drives the intro reveal, hero stagger, scroll reveals, the interactive skills orb, and hover states. All continuous/non-essential motion respects `prefers-reduced-motion`.

## Notes on the first two sections

- The site opens on a **black screen** with thin animated geometric lines. The name,
  photo, and content stay hidden until the visitor clicks/taps "Enter" — at that point
  the frame animates outward and the hero reveals progressively (`IntroReveal.jsx` + `Hero.jsx`).
- The **Education/About** section that follows switches to a warm cream background with
  a flowing line motif in the background and a numbered timeline (`Education.jsx`).

## Deploying

The build output in `dist/` after `npm run build` is a static site — deploy it to
Vercel, Netlify, GitHub Pages, or any static host.
