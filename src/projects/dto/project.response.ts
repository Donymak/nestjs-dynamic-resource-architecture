import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { Project } from '../entities/project.entity';
import { EntityResponse } from '@app/core/typeorm/entity-interface';

export class ProjectResponse implements EntityResponse<Project> {
  @ApiProperty()
  @Expose()
  id: number;

  @ApiProperty()
  @Expose()
  name: string;

  @ApiProperty()
  @Expose()
  companyId: number;

  @ApiProperty()
  @Expose()
  createdAt: Date;

  @ApiProperty()
  @Expose()
  updatedAt: Date;
}
