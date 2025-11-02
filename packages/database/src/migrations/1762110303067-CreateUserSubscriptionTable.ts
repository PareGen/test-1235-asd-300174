import { type MigrationInterface, type QueryRunner, Table, TableIndex, TableForeignKey } from 'typeorm';

export class CreateUserSubscriptionTable implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'user_subscriptions',
        columns: [
          {
            name: 'id',
            type: 'uuid',
            isPrimary: true,
            generationStrategy: 'uuid',
            default: 'uuid_generate_v4()',
          },
          {
            name: 'user_id',
            type: 'uuid',
            isNullable: false,
          },
          {
            name: 'subscription_plan_id',
            type: 'uuid',
            isNullable: false,
          },
          {
            name: 'start_date',
            type: 'timestamp with time zone',
            isNullable: false,
          },
          {
            name: 'end_date',
            type: 'timestamp with time zone',
            isNullable: false,
          },
          {
            name: 'created_at',
            type: 'timestamp with time zone',
            default: 'now()',
            isNullable: false,
          },
          {
            name: 'updated_at',
            type: 'timestamp with time zone',
            default: 'now()',
            isNullable: false,
          },
          {
            name: 'deleted_at',
            type: 'timestamp with time zone',
            isNullable: true,
          }
        ],
      }),
      true
    );


    await queryRunner.createForeignKey(
      'user_subscriptions',
      new TableForeignKey({
        name: 'fk_user_subscriptions_user_id',
        columnNames: ['user_id'],
        referencedTableName: 'users',
        referencedColumnNames: ['id'],
        onDelete: 'RESTRICT',
        onUpdate: 'CASCADE',
      })
    );

    await queryRunner.createForeignKey(
      'user_subscriptions',
      new TableForeignKey({
        name: 'fk_user_subscriptions_subscription_plan_id',
        columnNames: ['subscription_plan_id'],
        referencedTableName: 'subscription_plans',
        referencedColumnNames: ['id'],
        onDelete: 'RESTRICT',
        onUpdate: 'CASCADE',
      })
    );

    await queryRunner.createIndex(
      'user_subscriptions',
      new TableIndex({
        name: 'idx_user_subscriptions_user_id',
        columnNames: ['user_id'],
      })
    );

    await queryRunner.createIndex(
      'user_subscriptions',
      new TableIndex({
        name: 'idx_user_subscriptions_user_id',
        columnNames: ['user_id'],
      })
    );

    await queryRunner.createIndex(
      'user_subscriptions',
      new TableIndex({
        name: 'idx_user_subscriptions_subscription_plan_id',
        columnNames: ['subscription_plan_id'],
      })
    );

    await queryRunner.createIndex(
      'user_subscriptions',
      new TableIndex({
        name: 'idx_user_subscriptions_subscription_plan_id',
        columnNames: ['subscription_plan_id'],
      })
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropIndex('user_subscriptions', 'idx_user_subscriptions_user_id');
    await queryRunner.dropIndex('user_subscriptions', 'idx_user_subscriptions_subscription_plan_id');
    await queryRunner.dropForeignKey('user_subscriptions', 'fk_user_subscriptions_user_id');
    await queryRunner.dropForeignKey('user_subscriptions', 'fk_user_subscriptions_subscription_plan_id');
    await queryRunner.dropTable('user_subscriptions');
  }
}
