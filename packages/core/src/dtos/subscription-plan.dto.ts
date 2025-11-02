import { IsOptional, IsString, MinLength, IsBoolean, IsNumber, IsEnum, IsDate, IsUUID } from 'class-validator';

export class CreateSubscriptionPlanDto {
  @IsString()
  @MinLength(1)
  name!: string;

  @IsNumber()
  price!: number;

  @IsOptional()
  features?: Record<string, unknown>;

}

export class UpdateSubscriptionPlanDto {
  @IsOptional()
  @IsString()
  @MinLength(1)
  name?: string | undefined;

  @IsOptional()
  @IsNumber()
  price?: number | undefined;

  @IsOptional()
  @IsOptional()
  features?: Record<string, unknown> | undefined;

}

export class SubscriptionPlanResponseDto {
  id!: string;
  name!: string;
  price!: number;
  features?: Record<string, unknown>;
  createdAt!: Date;
  updatedAt!: Date;
}
