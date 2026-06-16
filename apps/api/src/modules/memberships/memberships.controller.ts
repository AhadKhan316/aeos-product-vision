import { Controller, Get } from "@nestjs/common";

@Controller("memberships")
export class MembershipsController {
  @Get("blueprint")
  getBlueprint() {
    return {
      capabilities: [
        "membership cards",
        "qr verification",
        "renewal automation",
        "expiry tracking",
        "family memberships",
      ],
      surfaces: ["web admin", "mobile wallet", "verification endpoint"],
    };
  }
}

