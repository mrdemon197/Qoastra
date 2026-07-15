# Qoastra — Landing & Waitlist

Marketing site and waitlist for **Qoastra**, an AI copilot for global trade compliance. Built with
Next.js 15 (App Router), React 19, TypeScript, and Tailwind CSS.

---

## Installation

Requires Node.js 18.18+ (Node 20 LTS recommended).

```bash
npm install
```

## Running locally

```bash
cp .env.example .env.local   # then fill in values as needed — see "Environment variables" below
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The app works with **zero configuration**: the
waitlist form submits successfully and logs entries to your terminal until you connect a real backend
(see below).

Other scripts:

```bash
npm run build      # production build
npm run start       # run the production build locally
npm run lint         # ESLint (next/core-web-vitals + next/typescript)
npm run typecheck   # tsc --noEmit
```

> **A note on verification:** this project was written and manually reviewed in a sandboxed environment
> without internet access, so `npm install` / `npm run build` could not be executed here to produce a
> machine-verified "zero errors" guarantee. The code has been carefully hand-reviewed for correctness
> (consistent imports, matching types, no leftover dead code), but please run `npm install && npm run
> build` yourself as the first step — and open an issue/fix forward if anything surfaces.

---

## Deployment on Vercel

1. Push this project to a GitHub/GitLab/Bitbucket repo.
2. Import it at [vercel.com/new](https://vercel.com/new).
3. Vercel auto-detects Next.js — no build settings need to change.
4. Add the environment variables you need under **Project Settings → Environment Variables**
   (see below). At minimum, set `NEXT_PUBLIC_SITE_URL` to your production domain.
5. Deploy. Every push to your main branch redeploys automatically.

You can also deploy from the CLI:

```bash
npm i -g vercel
vercel
```

---

## Environment variables

Copy `.env.example` to `.env.local` and fill in what you need. Full reference:

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Recommended | Used in metadata, canonical URLs, sitemap, and OG tags. Defaults to `http://localhost:3000`. |
| `WAITLIST_FORMSPREE_ENDPOINT` | Optional | If set, waitlist submissions POST to this [Formspree](https://formspree.io) endpoint. |
| `WAITLIST_SUPABASE_URL` | Optional | If set (with the key below), submissions insert into a Supabase `waitlist` table via REST. |
| `WAITLIST_SUPABASE_ANON_KEY` | Optional | Supabase anon/public key. Safe to use here because the insert happens server-side in `app/api/waitlist/route.ts`, not in the browser. Restrict it with a Row Level Security policy that only allows `INSERT`. |

### Waitlist backend — how it decides what to use

`app/api/waitlist/route.ts` checks these in order:

1. **Formspree**, if `WAITLIST_FORMSPREE_ENDPOINT` is set.
2. **Supabase**, if both `WAITLIST_SUPABASE_URL` and `WAITLIST_SUPABASE_ANON_KEY` are set. Create a
   `waitlist` table first, with columns: `name`, `company`, `email`, `country`, `shipments`, `method`
   (all `text`), `submitted_at` (`timestamptz`).
3. **Console fallback** — logs the submission server-side and returns success, but **does not persist
   anything**. This exists purely so the form works immediately in local development. Replace it with
   option 1 or 2 (or your own backend/CRM/email service) before going live.

To swap in a different backend entirely (e.g. HubSpot, a custom database, an email service), edit the
`try` block in `app/api/waitlist/route.ts` — the client-side form in
`components/sections/waitlist.tsx` already handles loading, error, and success states and doesn't need
to change.

---

## Folder structure

```
app/                     Next.js App Router — pages, layouts, API routes
  api/waitlist/route.ts  Waitlist form submission endpoint
  about/, careers/,
  blog/, privacy/, terms/ Static content pages
  layout.tsx             Root layout: fonts, metadata, JSON-LD, theme init script
  page.tsx                Home page — composes all landing page sections
  not-found.tsx            Custom 404
  sitemap.ts, robots.ts    Generated sitemap.xml / robots.txt

components/
  layout/                 Navbar, Footer, BackToTop, SimplePage (shared shell for legal pages)
  sections/               One file per landing-page section (Hero, ProductDemo, FAQ, Waitlist, ...)
  ui/                      Reusable primitives: Button, Card, SectionLabel/Eyebrow, Reveal

lib/
  site-config.ts          Site metadata, nav links, footer links — edit copy/links here
  theme-provider.tsx       Light/dark theme context + no-flash init script
  utils.ts                  Small `cn()` class-join helper

hooks/
  use-reveal.ts             IntersectionObserver hook powering scroll-reveal animations

public/                    Static assets: favicon, manifest, OG image source
styles/globals.css          Tailwind base + CSS custom properties for the color system
```

---

## Design system notes

- **Buttons**: every CTA renders through `components/ui/button.tsx` with three variants —
  `primary` (solid navy `#0B1F3A`, white text — the default), `secondary` (white background, navy
  border and text), and `inverse` (white background, navy text — used only for CTAs placed on dark
  navy sections, like the closing banner). This keeps contrast consistent everywhere.
- **Theming**: colors are CSS custom properties defined in `styles/globals.css`, scoped to
  `html[data-theme="light"]` / `html[data-theme="dark"]`. `lib/theme-provider.tsx` sets that attribute
  on `document.documentElement` and persists the choice in `localStorage`. An inline script in
  `app/layout.tsx` applies the stored theme before hydration to avoid a flash of the wrong theme.
- **Fonts**: Inter (body/display) and IBM Plex Mono (HS codes, data, invoice numbers) are loaded via
  `next/font/google`, self-hosted at build time — no runtime Google Fonts request.

## Known placeholders to replace before launch

- `public/og-image.svg` is an SVG design reference. Several social platforms (notably Facebook) don't
  render SVG Open Graph images — export a 1200×630 PNG from it and update the `ogImage` path in
  `lib/site-config.ts`.
- Testimonials in `components/sections/testimonials.tsx` are explicitly labeled illustrative — replace
  with real quotes once you have them, and remove the "illustrative" framing at that point.
- `app/about`, `app/careers`, and `app/blog` are intentionally minimal stub pages so footer links don't
  404 — flesh them out when you have real content.
- Legal copy in `app/privacy` and `app/terms` is placeholder text, not reviewed by counsel.

## License

MIT — see `LICENSE`.
