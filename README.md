# Portofolio Moch. Firmansyah (v2)

Personal portfolio website built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Turso (`@libsql/client`)**, featuring a bilingual **EN / ID** interface and a Soft Figma Editorial visual system.

## Tech Stack

- **Framework:** Next.js 16.3.2 (App Router) & React 19.2.8
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS v4 & custom local/Google fonts (`Flux Variable`, `Inter`, `DM Mono`, `Just Me Again Down Here`)
- **Motion & Scroll:** Framer Motion 13 & Lenis
- **Icons:** Lucide React
- **Database:** Turso / libSQL (`@libsql/client`) with static fallback data

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start development server on port 3000 |
| `npm run build` | Build production bundle |
| `npm run start` | Run production server |
| `npm run lint` | Run ESLint across the repository |

## Environment Variables

Configure these variables in `.env.local` (never commit secrets):

- `TURSO_DATABASE_URL` — libSQL database URL (server-only)
- `TURSO_AUTH_TOKEN` — Turso auth token (server-only)
- `RESEND_API_KEY` — Resend API key for forwarding `/contact` messages to Gmail (server-only)
- `CONTACT_TO_EMAIL` — Optional recipient email override (defaults to `PERSONAL_INFO.email`)
- `RESEND_FROM_EMAIL` — Optional sender address (defaults to `Portfolio Contact <onboarding@resend.dev>`)
- `NEXT_PUBLIC_SITE_URL` — Optional canonical site URL for metadata

Without Turso env vars, portfolio pages automatically fall back to static data in `src/data/portfolioData.ts`.

## Documentation

Full project context for future updates lives in [`docs/`](./docs/README.md):

- [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md) — Routing, folder layout, server/client separation & security headers
- [`docs/DATA_AND_DATABASE.md`](./docs/DATA_AND_DATABASE.md) — Turso schema, API endpoints & fallback data
- [`docs/DESIGN_SYSTEM.md`](./docs/DESIGN_SYSTEM.md) — Colors, typography, Figma frames & responsive rules
- [`docs/UPDATE_GUIDE.md`](./docs/UPDATE_GUIDE.md) — How to update projects, experience, certificates & translations
