import { Module } from "@nestjs/common";
import { BaseDomainModule } from "../core/base.module";

@Module({
  imports: [BaseDomainModule.register("reviews")]
})
export class ReviewsModule {}
