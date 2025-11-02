import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SubscriptionPlan } from '@saas-template/database';
import { DatabaseModule } from '@/core/database/database.module';
import { SubscriptionPlansController } from './subscription-plans.controller';
import { SubscriptionPlansService } from './subscription-plans.service';
import { SubscriptionPlansRepository } from './subscription-plans.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([SubscriptionPlan]),
    DatabaseModule,
  ],
  controllers: [SubscriptionPlansController],
  providers: [SubscriptionPlansService, SubscriptionPlansRepository],
  exports: [SubscriptionPlansService],
})
export class SubscriptionPlansModule {}
