import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CrudModule } from '@app/core/crud/crud.module';
import { Company } from './entities/company.entity';
import { companyOptions } from './company.options';

@Module({
  imports: [
    TypeOrmModule.forFeature([Company]),
    CrudModule.register({
      options: companyOptions,
    }),
  ],
})
export class CompaniesModule {}
