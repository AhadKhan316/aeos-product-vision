# AEOS Platform Setup

This repository now has **two layers**:

1. The live public preview at the repo root.
   - `index.html`
   - `styles.css`
   - `script.js`
   - `assets/concepts/`
2. The actual product scaffold for the AEOS SaaS platform.
   - `apps/web` - Next.js 16 founder / product workspace
   - `apps/api` - NestJS backend skeleton
   - `apps/mobile` - Expo Router mobile shell
   - `packages/contracts` - shared product definitions
   - `packages/database` - Prisma schema and client package
   - `docs/architecture.md` - system direction and rollout map

## Why this setup

Your original brief was much bigger than a landing page:

- events
- community
- CRM
- memberships
- certificates
- WhatsApp AI
- donations
- film festival workflows
- analytics
- recommendation engine
- mobile app

So the repo is now structured like a real product base instead of a single static site.

## Recommended local setup

1. Copy `.env.example` to `.env`
2. Start infrastructure:
   - `docker compose up -d`
3. Install dependencies:
   - `npm install`
4. Generate Prisma client:
   - `npm run db:generate`
5. Start the apps you need:
   - `npm run dev:web`
   - `npm run dev:api`
   - `npm run dev:mobile`

## Notes

- The root static preview remains useful for GitHub Pages and investor / stakeholder sharing.
- The Next.js app is where the full product web experience should continue.
- The NestJS app is the API foundation where each domain module can now grow.
- The Prisma schema already models the major AEOS business entities.

## Public preview

- GitHub repo: [AhadKhan316/aeos-product-vision](https://github.com/AhadKhan316/aeos-product-vision)
- Live page: [ahadkhan316.github.io/aeos-product-vision](https://ahadkhan316.github.io/aeos-product-vision/)
