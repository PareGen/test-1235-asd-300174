import { Column, Entity, Index, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { BaseEntity } from './base.entity';
import type { User } from './user.entity';

@Entity({ name: 'data_records' })
export class Data extends BaseEntity {
  @Column({ type: 'jsonb' })
  content!: Record<string, unknown>;

  @ManyToOne('User', 'datas')
  @Column({ name: 'user_id' })
  userId!: string;

  @Index('idx_data_records_user_id')
  @JoinColumn({ name: 'user_id' })
  user!: User;

}
