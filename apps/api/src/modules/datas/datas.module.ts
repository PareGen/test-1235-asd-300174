import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Data } from '@saas-template/database';
import { DatabaseModule } from '@/core/database/database.module';
import { DatasController } from './datas.controller';
import { DatasService } from './datas.service';
import { DatasRepository } from './datas.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([Data]),
    DatabaseModule,
  ],
  controllers: [DatasController],
  providers: [DatasService, DatasRepository],
  exports: [DatasService],
})
export class DatasModule {}
