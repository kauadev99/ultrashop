import { Module } from "@nestjs/common";
import { AnalyticsModule } from "./modules/analytics/analytics.module";
import { AuthModule } from "./modules/auth/auth.module";
import { CouponsModule } from "./modules/coupons/coupons.module";
import { DisputesModule } from "./modules/disputes/disputes.module";
import { NotificationsModule } from "./modules/notifications/notifications.module";
import { OrdersModule } from "./modules/orders/orders.module";
import { PaymentsModule } from "./modules/payments/payments.module";
import { ProductsModule } from "./modules/products/products.module";
import { ReviewsModule } from "./modules/reviews/reviews.module";
import { SellersModule } from "./modules/sellers/sellers.module";
import { ShippingModule } from "./modules/shipping/shipping.module";
import { UsersModule } from "./modules/users/users.module";

@Module({
  imports: [
    AuthModule,
    UsersModule,
    SellersModule,
    ProductsModule,
    OrdersModule,
    PaymentsModule,
    ShippingModule,
    ReviewsModule,
    CouponsModule,
    AnalyticsModule,
    DisputesModule,
    NotificationsModule
  ]
})
export class AppModule {}
