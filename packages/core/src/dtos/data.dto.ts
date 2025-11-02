import { IsOptional, IsString, MinLength, IsBoolean, IsNumber, IsEnum, IsDate, IsUUID } from 'class-validator';

export class CreateDataDto {
  @IsUUID()
  userId!: string;

  content!: Record<string, unknown>;

}

export class UpdateDataDto {
  @IsOptional()
  @IsUUID()
  userId?: string | undefined;

  @IsOptional()
  content?: Record<string, unknown> | undefined;

}

export class DataResponseDto {
  id!: string;
  userId!: string;
  content!: Record<string, unknown>;
  createdAt!: Date;
  updatedAt!: Date;
}
