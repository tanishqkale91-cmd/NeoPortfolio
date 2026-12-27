# KAGE (影) — The Wandering Architect

Neo-brutalist Japanese manga editorial portfolio for **Tanishq Kale**, built with Next.js App Router, React, TypeScript, Tailwind CSS v4, GSAP + ScrollTrigger, Framer Motion, and Lenis.

## Chapters

- **Chapter 00 — The Awakening:** Asset-backed preloader with Japanese seal stamp, brushstroke draw, drifting maple leaf, and twin manga-panel curtain split.
- **Chapter 01 — The Wandering Architect:** Split-screen editorial hero with staggered `KAGE` display typography, gold offset wordmark, red ink brushstroke, clip-mask samurai illustration, and pointer-depth maple foliage.
- **Chapter 02 — The Philosophy:** Asymmetric editorial spread, drafting-desk illustration plate, ruled engineering principles, and practitioner dossier.
- **Chapter 03 — The Arsenal:** Filterable samurai inventory ledger across Frontend, Backend, Databases, Programming Languages, and Tools (no invented percentages).
- **Chapter 04 — The Forge:** Varied editorial showcases for Threadhub, Geekstober, BHASHINI Negotiation Engine, Emergency Route Management System, and Faculty Upgradation Platform — with a desktop scroll-linked horizontal archive rail and slide-over project dossier sheet.
- **Chapter 05 — The Journey:** Chronological vertical manga timeline with scroll-scrubbed crimson ink spine and stamped act seals.
- **Chapter 06 — The Final Letter:** Unfolding correspondence envelope, validated contact form backed by `POST /api/contact`, and direct channel ledger.
- **Final Chapter — The Afterword:** High-contrast colophon footer with navigation and return-to-top interaction.

## Personal Data & Configuration

All copy, links, projects, skills, and milestones live centrally in `src/data/`:

- `src/data/portfolio.ts` — Identity, email, GitHub/LinkedIn URLs, about narrative, and hero tags.
- `src/data/skills.ts` — Technical inventory (confirm or remove entries flagged `confirmed: false`).
- `src/data/projects.ts` — Project descriptions, contributions, tech stacks, GitHub URLs, and verified live URLs.
- `src/data/experience.ts` — Verified milestones and optional tenure dates.

### Optional Email Delivery

Create `.env.local` to enable real delivery in `src/app/api/contact/route.ts`:

```env
RESEND_API_KEY=re_your_key_here
CONTACT_TO_EMAIL=your@email.com
CONTACT_FROM_EMAIL="KAGE Portfolio <onboarding@resend.dev>"
```

When unset, the endpoint validates payloads and returns an honest `503` setup notice rather than faking delivery.

## Scripts

```bash
npm run dev
npm run lint
npx tsc --noEmit
npm run build
```
