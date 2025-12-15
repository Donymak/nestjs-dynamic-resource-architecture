import { Injectable } from '@nestjs/common';
import { BaseEntity, EntityManager } from 'typeorm';
import { AccessControl, AccessControlAction } from './access.control';
import { UserContext } from '../crud/crud.utils';

@Injectable()
export class RolesAccessControl<
  Entity extends BaseEntity,
> implements AccessControl<Entity> {
  async can(
    action: AccessControlAction,
    user: UserContext,
    entity?: Entity,
    manager?: EntityManager,
  ): Promise<boolean> {
    if (!user) return false;

    // 1. SUPERUSER CHECK
    if (user['userType'] === 'ADMIN') {
      return true;
    }

    // 2. COMPANY USER CHECK
    // If user is not admin, they must belong to a company to see anything?
    // Let's assume standard users have a `companyId`.
    const userCompanyId = user['companyId'];
    if (!userCompanyId) {
      // A user without a company (and not admin) likely has no access
      // unless it's a public resource (not covered here yet).
      return false;
    }

    // 3. ENTITY OWNERSHIP CHECK
    if (entity) {
      // Case A: The Entity IS a Company (e.g. GET /companies/:id)
      if (entity.constructor.name === 'Company') {
        // User can only access THEIR company
        return (entity as any).id === userCompanyId;
      }

      // Case B: The Entity BELONGS to a Company (e.g. Project, Order)
      // Check if entity has `companyId` property
      if ('companyId' in entity) {
        return (entity as any).companyId === userCompanyId;
      }

      // Case C: Entity has a Relation to Company (e.g. `company` property)
      // This requires the relation to be loaded.
      if ('company' in entity && (entity as any).company?.id) {
        return (entity as any).company.id === userCompanyId;
      }

      // Fallback: If entity has no recognizable company link, deny access to safe side.
      // Or allow READ if it's considered "Shared/Public"?
      // For multi-tenant, DENY is safer.
      return false;
    }

    // 4. LIST/CREATE CHECKS (No Entity instance yet)
    // For LIST, we usually filter by companyId in the Service (Action 'LIST'),
    // so generic 'can' might allow it, but the query must be scoped.
    // This ACL method is primarily for "Can I perform this action generally?"
    // OR "Can I touch this specific entity?".

    switch (action) {
      case AccessControlAction.LIST:
        return true; // Use service-level filtering!
      case AccessControlAction.WRITE: // Create
        // User can create if they belong to a company.
        // The service MUST ensure the created entity is assigned to `user.companyId`.
        return true;
      case AccessControlAction.READ:
      case AccessControlAction.DELETE:
      case AccessControlAction.MANAGE:
        // Without an entity, we can't check ownership.
        // Usually these actions come WITH an entity in `retrieve`, `update`, `delete` methods.
        // If called without entity, it's a general permission check.
        return true;
    }

    return false;
  }
}
