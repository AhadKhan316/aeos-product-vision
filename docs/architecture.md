# AEOS Architecture Blueprint

AEOS is now scaffolded as a product monorepo instead of only a landing page.

## Workspace map

- `apps/web`
  Marketing, founder blueprint and future admin workspace in Next.js 16.
- `apps/api`
  NestJS backend with module boundaries for events, CRM, memberships and automation.
- `apps/mobile`
  Expo Router mobile shell for tickets, memberships, calendar and AI assistant flows.
- `packages/contracts`
  Shared product definitions, pricing tiers, modules and roadmap metadata.
- `packages/database`
  Prisma schema for organizations, events, memberships, donations, certificates and film festivals.

## Core bounded contexts

1. Organization & identity
   Multi-tenant organizations, staff roles, attendee identities and membership records.
2. Event operations
   Event setup, registration, tickets, check-in, attendance and certificates.
3. CRM & growth
   Leads, engagement scores, donations, campaigns and memberships.
4. AI orchestration
   WhatsApp assistant, content generation, knowledge base answers and recommendations.
5. Community & festivals
   Groups, discussions, film submissions, jury review and awards.

## Delivery phases

1. Foundation
   Multi-tenant org model, events, registrations, tickets, check-in and CRM base.
2. Engagement
   Memberships, certificates, AI WhatsApp assistant, campaigns and notifications.
3. Monetization
   Donations, paid tickets, recurring memberships and sponsor workflows.
4. Deep intelligence
   Recommendations, donor retention, voice AI and autonomous planning assistants.

## Deployment suggestion

- Web
  Vercel for fast Next.js iteration or Cloudflare/VPS if self-hosting is preferred.
- API
  Railway, Render, Fly.io, VPS Docker, or Kubernetes depending on organization scale.
- Database
  Managed PostgreSQL with daily backups.
- Cache / queues
  Redis Cloud or managed Redis.
- Storage
  Cloudflare R2 for documents, certificates and media.
- Mobile
  Expo EAS for preview, Android and iOS release pipelines.

