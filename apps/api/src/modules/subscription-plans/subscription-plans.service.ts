import { UnitOfWork } from '@/core/database/unit-of-work.service';
import { Injectable, NotFoundException } from '@nestjs/common';
import type { CreateSubscriptionPlanDto, SubscriptionPlanResponseDto, UpdateSubscriptionPlanDto } from '@saas-template/core';
import type { SubscriptionPlan } from '@saas-template/database';
import { SubscriptionPlansRepository } from './subscription-plans.repository';

@Injectable()
export class SubscriptionPlansService {
  constructor(
    private readonly subscriptionPlansRepository: SubscriptionPlansRepository,
    private readonly uow: UnitOfWork
  ) {}

  async findAll(userId: string): Promise<SubscriptionPlanResponseDto[]> {
    const subscriptionPlans = await this.subscriptionPlansRepository.findAll(userId);
    return subscriptionPlans.map((subscriptionPlan: SubscriptionPlan) => this.toResponseDto(subscriptionPlan));
  }

  async findOne(id: string, userId: string): Promise<SubscriptionPlanResponseDto> {
    const subscriptionPlan = await this.subscriptionPlansRepository.findById(id, userId);
    if (!subscriptionPlan) {
      throw new NotFoundException('SubscriptionPlan not found');
    }
    return this.toResponseDto(subscriptionPlan);
  }

  async create(userId: string, dto: CreateSubscriptionPlanDto): Promise<SubscriptionPlanResponseDto> {
    return this.uow.execute(async () => {
      const subscriptionPlan = await this.subscriptionPlansRepository.create(userId, dto);
      return this.toResponseDto(subscriptionPlan);
    });
  }

  async update(id: string, userId: string, dto: UpdateSubscriptionPlanDto): Promise<SubscriptionPlanResponseDto> {
    return this.uow.execute(async () => {
      const subscriptionPlan = await this.subscriptionPlansRepository.update(id, userId, dto);
      if (!subscriptionPlan) {
        throw new NotFoundException('SubscriptionPlan not found');
      }
      return this.toResponseDto(subscriptionPlan);
    });
  }

  async remove(id: string, userId: string): Promise<void> {
    return this.uow.execute(async () => {
      const deleted = await this.subscriptionPlansRepository.remove(id, userId);
      if (!deleted) {
        throw new NotFoundException('SubscriptionPlan not found');
      }
    });
  }

  private toResponseDto(subscriptionPlan: SubscriptionPlan): SubscriptionPlanResponseDto {
    return {
      id: subscriptionPlan.id,
      name: subscriptionPlan.name,
      price: subscriptionPlan.price,
      features: subscriptionPlan.features,
      createdAt: subscriptionPlan.createdAt,
      updatedAt: subscriptionPlan.updatedAt,
    };
  }
}
