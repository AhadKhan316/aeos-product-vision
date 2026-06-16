import { Controller, Get } from "@nestjs/common";

@Controller("automation")
export class AutomationController {
  @Get("blueprint")
  getBlueprint() {
    return {
      assistantChannels: ["WhatsApp", "email", "mobile notifications"],
      languages: ["English", "Urdu", "Arabic"],
      aiJobs: [
        "event search and registration",
        "ticket delivery",
        "campaign copy",
        "knowledge base answers",
        "recommendation engine",
      ],
    };
  }
}

