import {
  Entity,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';
import { TextColumn, BooleanColumn } from '@app/core/typeorm/decorators';
import { EntityInterface } from '@app/core/typeorm/entity-interface';
import { CrudEntity } from '@app/core/crud/crud.utils';

@Entity()
export class Company extends CrudEntity implements EntityInterface {
  static sortableBy = ['createdAt'];
  static searchableBy = ['name', 'domain'];

  @ApiProperty({ description: 'Company ID' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ description: 'Company Name' })
  @TextColumn()
  @IsString()
  name: string;

  @ApiPropertyOptional({ description: 'Company Description' })
  @TextColumn({ nullable: true })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ description: 'Company Domain' })
  @TextColumn({ nullable: true })
  @IsOptional()
  @IsString()
  domain?: string;

  @ApiProperty({ description: 'Is Company Enabled?' })
  @BooleanColumn({ default: true })
  enabled: boolean;

  @ApiProperty()
  @CreateDateColumn()
  createdAt: Date;

  @ApiProperty()
  @UpdateDateColumn()
  updatedAt: Date;
}
