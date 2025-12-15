import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { Admin } from '../entities/admin.entity';
import { EntityResponse } from '@app/core/typeorm/entity-interface';

export class AdminResponse implements Omit<EntityResponse<Admin>, 'password'> {
  @ApiProperty()
  @Expose()
  id: number;

  @ApiProperty()
  @Expose()
  email: string;

  // Password is NOT exposed

  @ApiProperty({ nullable: true })
  @Expose()
  firstName?: string;

  @ApiProperty({ nullable: true })
  @Expose()
  lastName?: string;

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
