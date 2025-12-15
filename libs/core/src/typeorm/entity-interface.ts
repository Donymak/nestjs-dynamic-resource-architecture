import { BaseEntity } from 'typeorm';

/**
 * Interface that all Crud Entities must implement.
 * Defines static metadata for listing operations.
 */
export class EntityInterface {
  /**
   * List of fields that allow sorting.
   */
  static readonly sortableBy: string[];

  /**
   * List of fields that allow searching/filtering.
   */
  static readonly searchableBy: string[];
}

/**
 * Type alias for a "Sanitized" entity response.
 * Removes internal TypeORM methods (save, remove, etc.) from the type definition
 * so they don't leak into API responses.
 */
export type EntityResponse<Entity extends BaseEntity> = Omit<
  Entity,
  'hasId' | 'recover' | 'reload' | 'remove' | 'save' | 'softRemove'
>;
