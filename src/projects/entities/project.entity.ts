import {
  Entity,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Column,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsInt } from 'class-validator';
import { TextColumn } from '@app/core/typeorm/decorators';
import { EntityInterface } from '@app/core/typeorm/entity-interface';
import { CrudEntity } from '@app/core/crud/crud.utils';

@Entity()
export class Project extends CrudEntity implements EntityInterface {
  @ApiProperty({ description: 'Project ID' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ description: 'Project Name' })
  @TextColumn()
  @IsString()
  name: string;

  @ApiProperty({ description: 'Company ownership ID' })
  @Column()
  @IsInt()
  companyId: number;

  @ApiProperty()
  @CreateDateColumn()
  createdAt: Date;

  @ApiProperty()
  @UpdateDateColumn()
  updatedAt: Date;
}
