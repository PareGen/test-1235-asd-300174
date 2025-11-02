import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { SubscriptionPlan } from '@saas-template/database';
import type { CreateSubscriptionPlanDto, UpdateSubscriptionPlanDto } from '@saas-template/core';

@Injectable()
export class SubscriptionPlansRepository extends Repository<SubscriptionPlan> {
  constructor(private dataSource: DataSource) {
    super(SubscriptionPlan, dataSource.createEntityManager());
  }

  async findAll(userId: string): Promise<SubscriptionPlan[]> {
    return this.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });
  }

  async findById(id: string, userId: string): Promise<SubscriptionPlan | null> {
    return this.findOne({
      where: { id, userId },
    });
  }

  async create(userId: string, dto: CreateSubscriptionPlanDto): Promise<SubscriptionPlan> {
    const subscriptionPlan = this.create({
      ...dto,
      userId,
    });
    return this.save(subscriptionPlan);
  }

  async update(id: string, userId: string, dto: UpdateSubscriptionPlanDto): Promise<SubscriptionPlan | null> {
    const subscriptionPlan = await this.findById(id, userId);
    if (!subscriptionPlan) {
      return null;
    }

    Object.assign(subscriptionPlan, dto);
    return this.save(subscriptionPlan);
  }

  async remove(id: string, userId: string): Promise<boolean> {
    const subscriptionPlan = await this.findById(id, userId);
    if (!subscriptionPlan) {
      return false;
    }

    await this.softRemove(subscriptionPlan);
    return true;
  }
}
