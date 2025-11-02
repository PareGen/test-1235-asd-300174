import { UnitOfWork } from '@/core/database/unit-of-work.service';
import { Injectable, NotFoundException } from '@nestjs/common';
import type { CreateUserSubscriptionDto, UserSubscriptionResponseDto, UpdateUserSubscriptionDto } from '@saas-template/core';
import type { UserSubscription } from '@saas-template/database';
import { UserSubscriptionsRepository } from './user-subscriptions.repository';

@Injectable()
export class UserSubscriptionsService {
  constructor(
    private readonly userSubscriptionsRepository: UserSubscriptionsRepository,
    private readonly uow: UnitOfWork
  ) {}

  async findAll(userId: string): Promise<UserSubscriptionResponseDto[]> {
    const userSubscriptions = await this.userSubscriptionsRepository.findAll(userId);
    return userSubscriptions.map((userSubscription: UserSubscription) => this.toResponseDto(userSubscription));
  }

  async findOne(id: string, userId: string): Promise<UserSubscriptionResponseDto> {
    const userSubscription = await this.userSubscriptionsRepository.findById(id, userId);
    if (!userSubscription) {
      throw new NotFoundException('UserSubscription not found');
    }
    return this.toResponseDto(userSubscription);
  }

  async create(userId: string, dto: CreateUserSubscriptionDto): Promise<UserSubscriptionResponseDto> {
    return this.uow.execute(async () => {
      const userSubscription = await this.userSubscriptionsRepository.create(userId, dto);
      return this.toResponseDto(userSubscription);
    });
  }

  async update(id: string, userId: string, dto: UpdateUserSubscriptionDto): Promise<UserSubscriptionResponseDto> {
    return this.uow.execute(async () => {
      const userSubscription = await this.userSubscriptionsRepository.update(id, userId, dto);
      if (!userSubscription) {
        throw new NotFoundException('UserSubscription not found');
      }
      return this.toResponseDto(userSubscription);
    });
  }

  async remove(id: string, userId: string): Promise<void> {
    return this.uow.execute(async () => {
      const deleted = await this.userSubscriptionsRepository.remove(id, userId);
      if (!deleted) {
        throw new NotFoundException('UserSubscription not found');
      }
    });
  }

  private toResponseDto(userSubscription: UserSubscription): UserSubscriptionResponseDto {
    return {
      id: userSubscription.id,
      userId: userSubscription.userId,
      subscriptionPlanId: userSubscription.subscriptionPlanId,
      startDate: userSubscription.startDate,
      endDate: userSubscription.endDate,
      createdAt: userSubscription.createdAt,
      updatedAt: userSubscription.updatedAt,
    };
  }
}
