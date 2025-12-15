/* eslint-disable @typescript-eslint/ban-types */
import { Type, applyDecorators } from '@nestjs/common';
import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type as TypeTransformer } from 'class-transformer';
import { CrudEntity, CrudOptions } from './crud.utils';

/**
 * Base class for List Responses.
 * Includes standard pagination metadata.
 */
export class CrudListResponse<T> {
  @ApiProperty({ description: 'List of items', isArray: true })
  @Expose()
  items: T[];

  @ApiProperty({ description: 'Total number of items' })
  @Expose()
  total: number;

  @ApiProperty({ description: 'Current page number', default: 1 })
  @Expose()
  page: number;

  @ApiProperty({ description: 'Items per page', default: 10 })
  @Expose()
  limit: number;

  @ApiProperty({ description: 'Total pages' })
  @Expose()
  totalPages: number;
}

/**
 * Factory to create a concrete List Response class for Swagger and Serialization.
 */
export function createCrudListResponse<Entity extends CrudEntity, C, U, L>(
  options: CrudOptions<Entity, C, U, L>,
): Type<CrudListResponse<any>> {
  const EntityResponseClass = options.response.entity;

  class GeneratedListResponse extends CrudListResponse<any> {
    @ApiProperty({ type: EntityResponseClass, isArray: true })
    @Expose()
    @TypeTransformer(() => EntityResponseClass)
    declare items: any[];
  }

  // Rename class for Swagger
  Object.defineProperty(GeneratedListResponse, 'name', {
    value: `${options.entity.name}ListResponse`,
  });

  return GeneratedListResponse;
}
