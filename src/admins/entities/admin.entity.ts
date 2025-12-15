import {
  Entity,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, IsEmail } from 'class-validator';
import { TextColumn, BooleanColumn } from '@app/core/typeorm/decorators';
import { EntityInterface } from '@app/core/typeorm/entity-interface';
import { CrudEntity } from '@app/core/crud/crud.utils';

@Entity()
export class Admin extends CrudEntity implements EntityInterface {
  static sortableBy = ['createdAt', 'email', 'firstName', 'lastName'];
  static searchableBy = ['email', 'firstName', 'lastName'];

  @ApiProperty({ description: 'Admin ID' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ description: 'Email Address' })
  @TextColumn({ unique: true })
  @IsEmail()
  email: string;

  @ApiProperty({ description: 'Hashed Password' })
  @TextColumn()
  @IsString()
  password: string;

  @ApiPropertyOptional({ description: 'First Name' })
  @TextColumn({ nullable: true })
  @IsOptional()
  @IsString()
  firstName?: string;

  @ApiPropertyOptional({ description: 'Last Name' })
  @TextColumn({ nullable: true })
  @IsOptional()
  @IsString()
  lastName?: string;

  @ApiProperty({ description: 'Is Admin Enabled?' })
  @BooleanColumn({ default: true })
  enabled: boolean;

  @ApiProperty()
  @CreateDateColumn()
  createdAt: Date;

  @ApiProperty()
  @UpdateDateColumn()
  updatedAt: Date;
}
