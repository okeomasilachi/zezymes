import { Module } from "@nestjs/common";
import { ProductsModule } from "./products/products.module";
import { LeadsModule } from "./leads/leads.module";
import { OrdersModule } from "./orders/orders.module";
import { PaymentsModule } from "./payments/payments.module";
import { SettingsModule } from "./settings/settings.module";

@Module({
  imports: [
    ProductsModule,
    LeadsModule,
    OrdersModule,
    PaymentsModule,
    SettingsModule,
  ],
})
export class AppModule {}
