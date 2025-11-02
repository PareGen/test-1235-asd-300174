import { UnitOfWork } from '@/core/database/unit-of-work.service';
import { Injectable, NotFoundException } from '@nestjs/common';
import type { CreateDataDto, DataResponseDto, UpdateDataDto } from '@saas-template/core';
import type { Data } from '@saas-template/database';
import { DatasRepository } from './datas.repository';

@Injectable()
export class DatasService {
  constructor(
    private readonly datasRepository: DatasRepository,
    private readonly uow: UnitOfWork
  ) {}

  async findAll(userId: string): Promise<DataResponseDto[]> {
    const datas = await this.datasRepository.findAll(userId);
    return datas.map((data: Data) => this.toResponseDto(data));
  }

  async findOne(id: string, userId: string): Promise<DataResponseDto> {
    const data = await this.datasRepository.findById(id, userId);
    if (!data) {
      throw new NotFoundException('Data not found');
    }
    return this.toResponseDto(data);
  }

  async create(userId: string, dto: CreateDataDto): Promise<DataResponseDto> {
    return this.uow.execute(async () => {
      const data = await this.datasRepository.create(userId, dto);
      return this.toResponseDto(data);
    });
  }

  async update(id: string, userId: string, dto: UpdateDataDto): Promise<DataResponseDto> {
    return this.uow.execute(async () => {
      const data = await this.datasRepository.update(id, userId, dto);
      if (!data) {
        throw new NotFoundException('Data not found');
      }
      return this.toResponseDto(data);
    });
  }

  async remove(id: string, userId: string): Promise<void> {
    return this.uow.execute(async () => {
      const deleted = await this.datasRepository.remove(id, userId);
      if (!deleted) {
        throw new NotFoundException('Data not found');
      }
    });
  }

  private toResponseDto(data: Data): DataResponseDto {
    return {
      id: data.id,
      userId: data.userId,
      content: data.content,
      createdAt: data.createdAt,
      updatedAt: data.updatedAt,
    };
  }
}
