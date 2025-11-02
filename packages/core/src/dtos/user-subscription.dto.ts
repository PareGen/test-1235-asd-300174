import { IsOptional, IsString, MinLength, IsBoolean, IsNumber, IsEnum, IsDate, IsUUID } from 'class-validator';

export class CreateUserSubscriptionDto {
  @IsUUID()
  userId!: string;

  @IsUUID()
  subscriptionPlanId!: string;

  @IsDate()
  startDate!: Date;

  @IsDate()
  endDate!: Date;

}

export class UpdateUserSubscriptionDto {
  @IsOptional()
  @IsUUID()
  userId?: string | undefined;

  @IsOptional()
  @IsUUID()
  subscriptionPlanId?: string | undefined;

  @IsOptional()
  @IsDate()
  startDate?: Date | undefined;

  @IsOptional()
  @IsDate()
  endDate?: Date | undefined;

}

export class UserSubscriptionResponseDto {
  id!: string;
  userId!: string;
  subscriptionPlanId!: string;
  startDate!: Date;
  endDate!: Date;
  createdAt!: Date;
  updatedAt!: Date;
}
