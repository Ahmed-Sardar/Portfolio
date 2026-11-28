# Ahmed Sardar — Cinematic MERN Developer Portfolio

A production-ready personal portfolio combining a premium **light glassmorphism** design
(Mint Aqua · Sky Blue · Lavender · Soft Pink · Peach, balanced with Midnight Navy, Deep Teal,
Deep Plum and restrained Champagne Gold), a **scroll-controlled multi-angle portrait turn**,
and three polished MERN project showcases.

## Quick start

```bash
npm install        # installs client + server dependencies
npm run dev        # Express API on :5000  +  Vite dev server on :5173/5174
```

The Vite dev server proxies `/api/*` to `http://localhost:5000`.

```bash
npm run build      # production build → dist/
npm run preview    # frontend-only preview (no API)
npm start          # serve dist/ and /api together on PORT (default 5000)
npm test           # server regression tests (run build first)
```

> Note: this machine presets `PORT=0`; the server ignores `0` and uses 5000.

## What was built

| Area | Details |
| --- | --- |
| Hero | Full-screen glass scene: gradient name, glass-framed front portrait, floating glass chips, animated pastel light blobs, scroll indicator, sticky glass navbar |
| Cinematic turn | Scroll-pinned GSAP timeline that grows the portrait card into the viewport while crossfading real portrait angles (front → 3⁄4 → far 3⁄4 → profile), moving the name in coordination and settling it as a foreground composition |
| About | Editorial layout with the three-quarter portrait, resume facts, B.Tech/CGPA card |
| Skills | Four glass clusters (Frontend / Backend / Databases / Tools) from the resume |
| Projects | CRM, E-Commerce and ERP showcases with hand-built CSS/JSX app mockups (lead pipeline + table, storefront + cart, records + form), verified features only |
| Experience | Alternating timeline with Datavalley.ai internship and education |
| Contact | Animated aurora background, glass form wired to the Express backend, email/location cards |
| Assistant | Floating chat that asks the server LLM endpoint if configured, otherwise answers **locally from the resume data** (never invents experience) |

All resume facts (Datavalley.ai internship Aug 2025–Present, All Saints College of Technology
2021–2025, CGPA 7.61, skill list, three projects) come from the supplied resume data.
Project repo/demo links render **only if** you set real URLs (see below) — nothing fabricated.

## Portrait assets

The supplied contact sheet (1536×1024, 5×2 grid) was sliced with a `sharp` script:

- `scripts/extract-portraits.mjs` — extracts 10 portraits into `public/portraits/*.jpg`
  (gutter-safe crops, no stretching, sharp mozjpeg exports).
- The cinematic sequence uses the first four angles (front, quarter, far-quarter, profile)
  because they keep the face clearly recognisable; the sheet's rear/back views were skipped
  deliberately.
- Blending uses CSS `mix-blend-mode: multiply` (white studio backgrounds melt into the pastel
  scene) plus a radial mask so no rectangular edges appear in the big scene.

Design tokens live in `tailwind.config.js`; typography is **Sora** (display) +
**Plus Jakarta Sans** (body) via Google Fonts.

## Animation architecture

- Single scrubbed GSAP timeline pinned for ~240% viewport height (`end: "+=240%"`,
  `scrub: 1`) → fully reversible by scrolling (verified in-browser forward and backward).
- The portrait is **images + crossfades + transforms, not 3D geometry** — the illusion of a
  turn comes from the real sequential angles.
- `gsap.matchMedia()` gives desktop/mobile variants; contexts re-apply sizes on resize and
  are cleaned up on unmount/StrictMode double-mount.
- Simple sections use lightweight `IntersectionObserver` reveals (`Reveal.jsx`) so GSAP is
  reserved for the cinematic scene.
- `prefers-reduced-motion: reduce` disables the pin/scrub entirely and shows the static hero.

## Backend (Express)

`server/index.js` — no database, only genuine functionality:

- `POST /api/contact` — validates input and emails with nodemailer when `SMTP_*` variables
  are configured. Missing SMTP returns 503; failed delivery returns 502. Success is returned
  only after SMTP accepts a recipient. The UI always offers direct email.
- `POST /api/assistant` — uses Gemini or an OpenAI-compatible API **only if** a key is set
  (`GEMINI_API_KEY` / `OPENAI_API_KEY`), strictly grounded in the resume context
  (`server/resume-context.js`). Without a key it returns 503 and the client answers locally.
- `GET /api/health` — liveness + AI-configuration flag.

Keys live server-side only. Copy `.env.example` to `.env` for local development; the server
loads it automatically. Hosting environment variables take precedence. SMTP configuration
is required for contact form delivery; AI keys are optional because chat has a local fallback.

## Config TODO (editable in `src/config/site.js`)

The resume supplied for this build did not include LinkedIn/GitHub URLs, so they stay
configurable and are hidden until set:

```js
linkedin: "", // e.g. "https://www.linkedin.com/in/<handle>"
github: "",   // e.g. "https://github.com/<handle>"
```

## Verification

Run `npm run build` followed by `npm test`. Tests cover frontend and asset serving, SPA
fallback, API 404s, input validation, malformed and oversized bodies, missing SMTP,
SMTP acceptance and rejection using a local test server, and API rate limits. No real
emails or paid AI calls are made. Run `npm audit` to check dependency advisories.

## Deployment

Use Node.js 22.12 or newer on a Node host (Render, Railway, or a VPS).

1. Install dependencies with `npm ci` (including dev dependencies for the build).
2. Run `npm run build`.
3. Set hosting environment variables from `.env.example`. Configure `SMTP_HOST`,
   `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and `CONTACT_TO` for contact delivery.
   Port 465 uses implicit TLS; port 587 uses STARTTLS when offered by the SMTP server.
4. Run `npm start`. One process serves the built frontend and `/api` on the host's `PORT`.
5. Verify `/api/health`, load the site, and submit a real contact message to verify inbox delivery.

Do not use `vite preview` as the production server: it does not run the API.
Static-only Vercel/Netlify uploads need a separate API deployment and routing configuration;
this repository is configured for a single Node process.

Contact requests are limited to 5 per IP per 15 minutes; assistant requests to 30.
Limits use process memory and reset on restart. Use a shared rate-limit store when running
multiple instances. Behind a reverse proxy, set `TRUST_PROXY` to the actual trusted proxy
IP/CIDR(s), or a known Express subnet name (for example `loopback` for local nginx).
Leave it blank for direct hosting; never blindly trust all forwarded IP headers.
See the [rate limiter configuration](https://express-rate-limit.mintlify.app/reference/configuration).

`.env` files, build output, and dependencies are excluded by `.gitignore`. Never put SMTP
or AI credentials in frontend `VITE_*` variables. Keep HTTPS enabled through your host.

## Project structure

```
├── index.html
├── vite.config.js            # React + /api proxy → :5000
├── tailwind.config.js        # pastel/dark design tokens
├── public/portraits/         # extracted angle portraits
├── assets/source/            # original supplied contact sheet
├── scripts/                  # sharp-based portrait extraction/proof tooling
├── server/                   # Express API (contact + assistant)
└── src/
    ├── config/site.js        # name, role, email, configurable social URLs
    ├── data/resume.js        # resume facts (single source)
    ├── styles/               # globals + cinematic hero styles
    ├── components/           # Navbar, Reveal, TiltCard, Footer, Assistant, mockups/
    └── sections/             # Hero (pinned cinema), About, Skills, Projects,
                              # Experience, Contact
```
