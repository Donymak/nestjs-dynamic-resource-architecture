import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { Company } from '../entities/company.entity';
import { EntityResponse } from '@app/core/typeorm/entity-interface';

export class CompanyResponse implements EntityResponse<Company> {
  @ApiProperty()
  @Expose()
  id: number;

  @ApiProperty()
  @Expose()
  name: string;

  @ApiProperty({ nullable: true })
  @Expose()
  description?: string;

  @ApiProperty({ nullable: true })
  @Expose()
  domain?: string;

  @ApiProperty()
  @Expose()
  enabled: boolean;

  @ApiProperty()
  @Expose()
  createdAt: Date;

  @ApiProperty()
  @Expose()
  updatedAt: Date;
}
