# Habits Pioneer — Landing page

Marketing landing for the Habits Pioneer app, built with **Astro** (static, zero-runtime).
Trilingual (ES / EN / PT) with per-locale routes + `hreflang`, fully responsive, and
Lighthouse **100 / 100 / 100 / 100** (Performance · Accessibility · Best-Practices · SEO) on mobile.

## Develop

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static output → dist/
npm run preview    # serve the built dist/
```

## Structure

- `src/pages/{index,en/index,pt/index}.astro` — one route per language (ES at `/`, EN at `/en`, PT at `/pt`).
- `src/components/Landing.astro` — the whole page (all sections + scoped styles).
- `src/data/strings.ts` — all copy for the 3 locales (rioplatense voseo in ES).
- `src/styles/tokens.css` — design tokens from the handoff (+ WCAG-AA color adjustments).
- `src/scripts/steps.ts` — the scroll-driven "six steps" path + reveal-on-scroll (respects `prefers-reduced-motion`).
- `src/components/ThemeToggle.astro` — light/dark switch (class `dark` on `<html>`, stored in `localStorage.theme`, circular reveal via View Transitions; same behaviour as sergiolopez.dev). The pre-paint script lives in `layouts/Base.astro` and `LegalLayout.astro`.
- `src/components/ThemedShot.astro` — renders the light and dark capture of a screen and shows the one matching the theme.
- `public/screenshots/<name>-{light,dark}.webp` — app screenshots from the portfolio kit (1.0.3 demo). `coach.webp` and `habits.webp` are older light-only captures.
- `public/og/og-cover.png`, `favicon.svg`, `apple-touch-icon.png`, `icon-*.png`, `site.webmanifest`, `robots.txt`.
- `scripts/convert-shots.mjs` (reads the kit in `sergiolopez.dev/portfolio-kit/habits-pioneer/screenshots`, override with `KIT_DIR`), `scripts/gen-icons.mjs` — regenerate screenshots / icons / OG image with sharp.

## Before deploy — TODO

1. Set the real production domain in `astro.config.mjs` (`site`) and in `public/robots.txt`.
2. Google Play: set `SHOW_GOOGLE_PLAY = true` in `src/data/config.ts` once the app has a public listing. The App Store id is the real one (`id6762151349`).
3. `coach.webp` and `habits.webp` are old light-only captures; replace them with 1.0.3 captures (light and dark) when available.

## Deploy

Static output — host `dist/` anywhere: **Vercel / Netlify / Cloudflare Pages / EAS Hosting**.
Most hosts auto-detect Astro; otherwise: build command `npm run build`, output dir `dist`.
# habits-pioneer-landing
