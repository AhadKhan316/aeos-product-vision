export interface CustomerSegment {
  slug: string;
  label: string;
}

export interface ProductModule {
  slug: string;
  title: string;
  phase: string;
  summary: string;
  capabilities: string[];
}

export interface TechChoice {
  layer: string;
  choice: string;
  why: string;
}

export interface RoadmapPhase {
  window: string;
  title: string;
  goal: string;
}

export interface PricingTier {
  name: string;
  price: string;
  description: string;
}

export const customerSegments: CustomerSegment[] = [
  { slug: "arts-councils", label: "Arts Councils" },
  { slug: "ngos", label: "NGOs" },
  { slug: "universities", label: "Universities" },
  { slug: "schools", label: "Schools" },
  { slug: "training", label: "Training Institutes" },
  { slug: "conferences", label: "Conferences" },
  { slug: "film-festivals", label: "Film Festivals" },
  { slug: "corporate", label: "Corporate Events" },
  { slug: "chambers", label: "Chambers of Commerce" },
  { slug: "government", label: "Government Programs" },
  { slug: "exhibitions", label: "Exhibitions & Trade Shows" },
];

export const productModules: ProductModule[] = [
  {
    slug: "event-management",
    title: "Event Management",
    phase: "Phase 1",
    summary: "Create and operate public, paid, hybrid and invite-only events.",
    capabilities: [
      "Dynamic forms and conditional fields",
      "Group, team and family registration",
      "QR tickets, add-ons and VIP categories",
      "Offline check-in with instant sync",
    ],
  },
  {
    slug: "whatsapp-assistant",
    title: "AI WhatsApp Assistant",
    phase: "Phase 2",
    summary: "Register users, answer questions and send tickets without manual staff work.",
    capabilities: [
      "Event search and self-service registration",
      "Payment guidance and ticket delivery",
      "English, Urdu and Arabic language handling",
      "Knowledge base answers from uploaded PDFs and rules",
    ],
  },
  {
    slug: "crm",
    title: "CRM",
    phase: "Phase 1",
    summary: "Turn attendees into leads, members, donors and long-term participants.",
    capabilities: [
      "Lead profiles and event history",
      "Interest tracking and segmentation",
      "Lead scoring and donor potential signals",
      "Retention-ready contact timelines",
    ],
  },
  {
    slug: "memberships",
    title: "Membership System",
    phase: "Phase 2",
    summary: "Support cards, renewals, family plans and QR verification in one flow.",
    capabilities: [
      "Digital membership cards",
      "Renewal and expiry automation",
      "Family membership structures",
      "Verification endpoint and wallet view",
    ],
  },
  {
    slug: "certificates",
    title: "Certificate Automation",
    phase: "Phase 2",
    summary: "Generate, deliver and verify certificates automatically after attendance.",
    capabilities: [
      "Template-based generation",
      "QR verification pages",
      "Issuance logs by event",
      "Participant self-service retrieval",
    ],
  },
  {
    slug: "ai-marketing",
    title: "AI Marketing",
    phase: "Phase 2",
    summary: "Write and orchestrate reminders, promotions and reactivation campaigns.",
    capabilities: [
      "WhatsApp campaigns",
      "Email copy generation",
      "Follow-up automation",
      "Audience-specific campaign variants",
    ],
  },
  {
    slug: "content-creator",
    title: "AI Content Creator",
    phase: "Phase 2",
    summary: "Generate descriptions, captions, press releases and social copy from event data.",
    capabilities: [
      "Event description generation",
      "LinkedIn and Facebook copy",
      "Press release drafts",
      "Localized variants",
    ],
  },
  {
    slug: "donations",
    title: "Donations & Fundraising",
    phase: "Phase 3",
    summary: "Run one-time and recurring donor journeys with AI-assisted insight.",
    capabilities: [
      "Campaign pages and donation records",
      "Recurring donor support",
      "Donor scoring and retention probability",
      "Cross-over between attendance and giving",
    ],
  },
  {
    slug: "film-festival",
    title: "Film Festival Module",
    phase: "Phase 3",
    summary: "Replace fragmented festival tooling with submissions, jury review and schedules.",
    capabilities: [
      "Film submissions",
      "Jury scoring",
      "Screening schedules",
      "Awards workflow",
    ],
  },
  {
    slug: "community",
    title: "Community Platform",
    phase: "Phase 3",
    summary: "Keep relationships alive between events through groups and discussions.",
    capabilities: [
      "Groups and forums",
      "Discussion threads",
      "Networking surfaces",
      "Volunteer coordination spaces",
    ],
  },
  {
    slug: "analytics",
    title: "Analytics",
    phase: "Phase 3",
    summary: "Measure registrations, attendance, revenue and engagement with explanations.",
    capabilities: [
      "Attendance and revenue dashboards",
      "Campaign attribution",
      "AI trend explanations",
      "Operational benchmark tracking",
    ],
  },
  {
    slug: "recommendations",
    title: "Recommendation Engine",
    phase: "Phase 4",
    summary: "Suggest events, memberships and workshops based on live user behavior.",
    capabilities: [
      "Next best event suggestions",
      "Membership upgrade prompts",
      "Workshop affinity mapping",
      "Personalized discovery",
    ],
  },
  {
    slug: "voice-ai",
    title: "Voice AI and planner agents",
    phase: "Phase 4",
    summary: "Move from workflows to autonomous assistants for calls, planning and volunteers.",
    capabilities: [
      "Voice registration assistant",
      "AI event planning",
      "Volunteer assignment engine",
      "Autonomous reports and summaries",
    ],
  },
];

export const techStack: TechChoice[] = [
  {
    layer: "Web frontend",
    choice: "Next.js 16 + React 19 + TypeScript",
    why: "Strong SSR, app router and long-term product surface flexibility.",
  },
  {
    layer: "Mobile app",
    choice: "Expo Router on React Native",
    why: "Shared React skillset and fast mobile iteration for one multi-tenant app.",
  },
  {
    layer: "Backend",
    choice: "NestJS on Node.js",
    why: "Modular architecture for enterprise APIs, AI orchestration and integrations.",
  },
  {
    layer: "Data layer",
    choice: "PostgreSQL + Prisma ORM",
    why: "Relational consistency for tenants, registrations, CRM and analytics.",
  },
  {
    layer: "Caching & queues",
    choice: "Redis",
    why: "OTP, session, queue and notification use cases map directly to Redis strengths.",
  },
  {
    layer: "Object storage",
    choice: "Cloudflare R2 or Amazon S3",
    why: "Media, certificates, documents and exports need cheap blob storage.",
  },
];

export const roadmapPhases: RoadmapPhase[] = [
  {
    window: "2026",
    title: "Foundation launch",
    goal: "Ship events, CRM, check-in, tickets and organization management.",
  },
  {
    window: "2027",
    title: "Engagement layer",
    goal: "Add memberships, certificates, campaigns and WhatsApp assistant flows.",
  },
  {
    window: "2028-2029",
    title: "Monetization & niche depth",
    goal: "Expand donations, festivals, community and analytics into differentiated vertical workflows.",
  },
  {
    window: "2030-2035",
    title: "Autonomous event OS",
    goal: "Turn historical data and workflows into planner, voice and volunteer AI agents.",
  },
];

export const pricingTiers: PricingTier[] = [
  {
    name: "Starter",
    price: "PKR 10,000 / month",
    description: "For teams starting with events, registrations and basic CRM operations.",
  },
  {
    name: "Growth",
    price: "PKR 25,000 / month",
    description: "Adds memberships, certificates, campaigns and richer operational reporting.",
  },
  {
    name: "Pro",
    price: "PKR 50,000 / month",
    description: "Unlocks AI assistant, donor journeys, content generation and advanced analytics.",
  },
  {
    name: "Enterprise",
    price: "PKR 100,000+ / month",
    description: "Custom workflows, integrations, governance and high-scale multi-program delivery.",
  },
];

