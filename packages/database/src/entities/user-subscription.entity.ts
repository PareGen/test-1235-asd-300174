import { Column, Entity, Index, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { BaseEntity } from './base.entity';
import type { SubscriptionPlan } from './subscription-plan.entity';
import type { User } from './user.entity';

@Entity({ name: 'user_subscriptions' })
export class UserSubscription extends BaseEntity {
  @Column({ type: 'timestamp with time zone', name: 'start_date' })
  startDate!: Date;

  @Column({ type: 'timestamp with time zone', name: 'end_date' })
  endDate!: Date;

  @ManyToOne('User', 'userSubscriptions')
  @Column({ name: 'user_id' })
  userId!: string;

  @Index('idx_user_subscriptions_user_id')
  @JoinColumn({ name: 'user_id' })
  user!: User;

  @ManyToOne('SubscriptionPlan', 'userSubscriptions')
  @Column({ name: 'subscription_plan_id' })
  subscriptionPlanId!: string;

  @Index('idx_user_subscriptions_subscription_plan_id')
  @JoinColumn({ name: 'subscription_plan_id' })
  subscriptionPlan!: SubscriptionPlan;

}
