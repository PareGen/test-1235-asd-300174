import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { UserSubscription } from '@saas-template/database';
import type { CreateUserSubscriptionDto, UpdateUserSubscriptionDto } from '@saas-template/core';

@Injectable()
export class UserSubscriptionsRepository extends Repository<UserSubscription> {
  constructor(private dataSource: DataSource) {
    super(UserSubscription, dataSource.createEntityManager());
  }

  async findAll(userId: string): Promise<UserSubscription[]> {
    return this.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });
  }

  async findById(id: string, userId: string): Promise<UserSubscription | null> {
    return this.findOne({
      where: { id, userId },
    });
  }

  async create(userId: string, dto: CreateUserSubscriptionDto): Promise<UserSubscription> {
    const userSubscription = this.create({
      ...dto,
      userId,
    });
    return this.save(userSubscription);
  }

  async update(id: string, userId: string, dto: UpdateUserSubscriptionDto): Promise<UserSubscription | null> {
    const userSubscription = await this.findById(id, userId);
    if (!userSubscription) {
      return null;
    }

    Object.assign(userSubscription, dto);
    return this.save(userSubscription);
  }

  async remove(id: string, userId: string): Promise<boolean> {
    const userSubscription = await this.findById(id, userId);
    if (!userSubscription) {
      return false;
    }

    await this.softRemove(userSubscription);
    return true;
  }
}
