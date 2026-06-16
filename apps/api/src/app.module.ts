import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { AutomationModule } from "./modules/automation/automation.module";
import { CrmModule } from "./modules/crm/crm.module";
import { EventsModule } from "./modules/events/events.module";
import { HealthModule } from "./modules/health/health.module";
import { MembershipsModule } from "./modules/memberships/memberships.module";
import { PlatformModule } from "./modules/platform/platform.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    HealthModule,
    PlatformModule,
    EventsModule,
    CrmModule,
    MembershipsModule,
    AutomationModule,
  ],
})
export class AppModule {}

