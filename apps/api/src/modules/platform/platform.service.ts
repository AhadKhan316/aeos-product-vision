import { Injectable } from "@nestjs/common";

const implementationPhases = [
  {
    phase: "Phase 1",
    title: "Operational foundation",
    includes: ["organizations", "events", "registrations", "tickets", "check-in", "crm"],
  },
  {
    phase: "Phase 2",
    title: "Engagement & automation",
    includes: ["memberships", "certificates", "campaigns", "whatsapp-ai", "knowledge-base"],
  },
  {
    phase: "Phase 3",
    title: "Revenue & ecosystem",
    includes: ["donations", "paid events", "sponsors", "community", "festival workflows"],
  },
  {
    phase: "Phase 4",
    title: "Intelligence layer",
    includes: ["recommendations", "voice-ai", "planner-ai", "volunteer-ai"],
  },
];

@Injectable()
export class PlatformService {
  getOverview() {
    return {
      name: "AEOS",
      positioning:
        "All-in-one operating system for events, community, CRM and AI automation.",
      targetCustomers: [
        "Arts councils",
        "NGOs",
        "Universities",
        "Schools",
        "Conferences",
        "Film festivals",
        "Corporate events",
      ],
      phases: implementationPhases,
    };
  }
}

