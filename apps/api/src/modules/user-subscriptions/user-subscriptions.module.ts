import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserSubscription } from '@saas-template/database';
import { DatabaseModule } from '@/core/database/database.module';
import { UserSubscriptionsController } from './user-subscriptions.controller';
import { UserSubscriptionsService } from './user-subscriptions.service';
import { UserSubscriptionsRepository } from './user-subscriptions.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([UserSubscription]),
    DatabaseModule,
  ],
  controllers: [UserSubscriptionsController],
  providers: [UserSubscriptionsService, UserSubscriptionsRepository],
  exports: [UserSubscriptionsService],
})
export class UserSubscriptionsModule {}
