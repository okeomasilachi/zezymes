import { Module } from "@nestjs/common";
import { APP_GUARD } from "@nestjs/core";
import { SecurityModule } from "./security/security.module";
import { SecurityGuard } from "./security/security.guard";
import { AuthModule } from "./auth/auth.module";
import { AccountModule } from "./account/account.module";
import { ProductsModule } from "./products/products.module";
import { LeadsModule } from "./leads/leads.module";
import { OrdersModule } from "./orders/orders.module";
import { PaymentsModule } from "./payments/payments.module";
import { SettingsModule } from "./settings/settings.module";

@Module({
  imports: [
    SecurityModule,
    AuthModule,
    AccountModule,
    ProductsModule,
    LeadsModule,
    OrdersModule,
    PaymentsModule,
    SettingsModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: SecurityGuard,
    },
  ],
})
export class AppModule {}
