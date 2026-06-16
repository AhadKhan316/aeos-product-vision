import { Controller, Get } from "@nestjs/common";

@Controller("crm")
export class CrmController {
  @Get("blueprint")
  getBlueprint() {
    return {
      leadFields: [
        "name",
        "phone",
        "email",
        "interests",
        "event history",
        "donations",
        "membership",
      ],
      aiSignals: [
        "high-value attendees",
        "potential donors",
        "frequent participants",
      ],
      growthFlows: ["segmentation", "campaign triggers", "retention scoring"],
    };
  }
}

