import { BaseEntity, EntityManager } from 'typeorm';
import { UserContext } from '../crud/crud.utils';

export enum AccessControlAction {
  READ,
  WRITE,
  DELETE,
  MANAGE,
  LIST,
}
export const AccessControlToken = Symbol('AccessControlToken');

export interface AccessControl<Entity extends BaseEntity> {
  can(
    action: AccessControlAction,
    user: UserContext,
    entity?: Entity,
    manager?: EntityManager,
  ): Promise<boolean>;
}

/**
 * Mock implementation that allows everything.
 * Replace with real ACL logic later.
 */
export class DefaultAccessControl<
  Entity extends BaseEntity,
> implements AccessControl<Entity> {
  async can(): Promise<boolean> {
    return true;
  }
}
