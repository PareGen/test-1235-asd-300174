import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import type { CreateUserSubscriptionDto, UserSubscriptionResponseDto, UpdateUserSubscriptionDto } from '@saas-template/core';
import type { User } from '@saas-template/database';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { UserSubscriptionsService } from './user-subscriptions.service';

@Controller('user-subscriptions')
@UseGuards(JwtAuthGuard)
export class UserSubscriptionsController {
  constructor(private readonly userSubscriptionsService: UserSubscriptionsService) {}

  @Get()
  async findAll(@CurrentUser() user: User): Promise<UserSubscriptionResponseDto[]> {
    return this.userSubscriptionsService.findAll(user.id);
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @CurrentUser() user: User): Promise<UserSubscriptionResponseDto> {
    return this.userSubscriptionsService.findOne(id, user.id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(
    @Body() dto: CreateUserSubscriptionDto,
    @CurrentUser() user: User
  ): Promise<UserSubscriptionResponseDto> {
    return this.userSubscriptionsService.create(user.id, dto);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateUserSubscriptionDto,
    @CurrentUser() user: User
  ): Promise<UserSubscriptionResponseDto> {
    return this.userSubscriptionsService.update(id, user.id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string, @CurrentUser() user: User): Promise<void> {
    return this.userSubscriptionsService.remove(id, user.id);
  }
}
