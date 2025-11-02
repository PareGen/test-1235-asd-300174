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
import type { CreateDataDto, DataResponseDto, UpdateDataDto } from '@saas-template/core';
import type { User } from '@saas-template/database';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { DatasService } from './datas.service';

@Controller('datas')
@UseGuards(JwtAuthGuard)
export class DatasController {
  constructor(private readonly datasService: DatasService) {}

  @Get()
  async findAll(@CurrentUser() user: User): Promise<DataResponseDto[]> {
    return this.datasService.findAll(user.id);
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @CurrentUser() user: User): Promise<DataResponseDto> {
    return this.datasService.findOne(id, user.id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(
    @Body() dto: CreateDataDto,
    @CurrentUser() user: User
  ): Promise<DataResponseDto> {
    return this.datasService.create(user.id, dto);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateDataDto,
    @CurrentUser() user: User
  ): Promise<DataResponseDto> {
    return this.datasService.update(id, user.id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string, @CurrentUser() user: User): Promise<void> {
    return this.datasService.remove(id, user.id);
  }
}
