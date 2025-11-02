import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { Data } from '@saas-template/database';
import type { CreateDataDto, UpdateDataDto } from '@saas-template/core';

@Injectable()
export class DatasRepository extends Repository<Data> {
  constructor(private dataSource: DataSource) {
    super(Data, dataSource.createEntityManager());
  }

  async findAll(userId: string): Promise<Data[]> {
    return this.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });
  }

  async findById(id: string, userId: string): Promise<Data | null> {
    return this.findOne({
      where: { id, userId },
    });
  }

  async create(userId: string, dto: CreateDataDto): Promise<Data> {
    const data = this.create({
      ...dto,
      userId,
    });
    return this.save(data);
  }

  async update(id: string, userId: string, dto: UpdateDataDto): Promise<Data | null> {
    const data = await this.findById(id, userId);
    if (!data) {
      return null;
    }

    Object.assign(data, dto);
    return this.save(data);
  }

  async remove(id: string, userId: string): Promise<boolean> {
    const data = await this.findById(id, userId);
    if (!data) {
      return false;
    }

    await this.softRemove(data);
    return true;
  }
}
