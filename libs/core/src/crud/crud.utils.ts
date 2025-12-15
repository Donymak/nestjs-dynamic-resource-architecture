/* eslint-disable @typescript-eslint/ban-types */
import { Type } from '@nestjs/common';
import { BaseEntity, FindOptionsRelations } from 'typeorm';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/**
 * Standard CRUD Actions.
 */
export enum CrudAction {
  CREATE = 'create',
  UPDATE = 'update',
  LIST = 'list',
  RETRIEVE = 'retrieve',
  DELETE = 'delete',
}

export type CrudEntityIdType = number;
export const CrudEntityIdKey = 'id' as const;

/**
 * Base Abstract Class for Crud Entities.
 * Must be a class to be extended.
 */
export abstract class CrudEntity extends BaseEntity {
  abstract id: CrudEntityIdType;
}

export type CrudEntityClass<Entity> = Type<Entity> & typeof BaseEntity;

export type Scalars = number | string | boolean | Date | null | undefined;

export interface CrudOptions<
  Entity extends CrudEntity,
  CreateDto = any,
  UpdateDto = any,
  ListDto = any,
  Key extends keyof Entity = keyof Entity,
> {
  entity: CrudEntityClass<Entity>;
  path: string;
  tag: string;

  relations?: {
    [key in keyof Entity]?: {
      eager?: boolean;
      joins?: FindOptionsRelations<Entity>[key];
    };
  };

  dto: {
    [CrudAction.CREATE]?: Type<CreateDto>;
    [CrudAction.UPDATE]?: Type<UpdateDto>;
    [CrudAction.LIST]?: Type<ListDto>;
  };

  response: {
    entity: Type<any>;
    list?: Type<any>;
  };

  actions?: {
    [key in CrudAction]?:
      | false
      | {
          filters?: Array<{
            queryParamName?: string;
            property: string;
            operator?: 'IN' | 'NOT IN' | '=' | '!=' | '~*' | '>=' | '<=';
            transform?: (value: any) => any;
            isArray?: boolean;
            description?: string;
            type?: any;
            required?: boolean;
          }>;
          sorts?: Array<{
            property: string;
            query?: string;
          }>;
        };
  };
}

export class CrudCommonQuery {
  @ApiPropertyOptional({
    description: 'Include relations',
    isArray: true,
    type: String,
  })
  relations?: string[];
}

export interface UserContext {
  id: number;
  [key: string]: any;
}

export const CrudServiceKey = Symbol('CrudServiceKey');
