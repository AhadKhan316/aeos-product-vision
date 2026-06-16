import { Controller, Get } from "@nestjs/common";

@Controller("events")
export class EventsController {
  @Get("blueprint")
  getBlueprint() {
    return {
      eventTypes: [
        "public",
        "private",
        "invite-only",
        "paid",
        "free",
        "hybrid",
        "online",
      ],
      registrationModes: [
        "dynamic forms",
        "conditional fields",
        "group registration",
        "team registration",
        "family registration",
      ],
      operations: ["qr tickets", "vip categories", "mobile check-in", "offline sync"],
    };
  }
}

