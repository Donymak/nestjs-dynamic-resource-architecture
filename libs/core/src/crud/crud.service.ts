import {
  BadRequestException,
  ForbiddenException,
  Inject,
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
  Type,
} from '@nestjs/common';
import {
  DataSource,
  DeepPartial,
  EntityManager,
  FindOptionsRelations,
  Repository,
} from 'typeorm';
import {
  CrudAction,
  CrudEntity,
  CrudEntityIdType,
  CrudOptions,
  UserContext,
} from './crud.utils';
import { CrudUtilsService } from './crud.utils.service';
import {
  AccessControlAction,
  AccessControlToken,
  DefaultAccessControl,
} from '../access/access.control';
import type { AccessControl } from '../access/access.control';

/**
 * Parameters for a CRUD action.
 */
export interface CrudActionParams<Body = any, Query = any> {
  auth: UserContext;
  body: Body;
  query: Query;
  id?: CrudEntityIdType;
}

/**
 * The Generic CRUD Service.
 * Provides default implementation for Create, Read, Update, Delete, and List operations.
 */
export class CrudService<
  Entity extends CrudEntity = any,
  CreateDto = any,
  UpdateDto = any,
  ListDto = any,
> {
  protected readonly logger: Logger;
  protected readonly acl: AccessControl<Entity>;
  protected readonly utils: CrudUtilsService;
  protected readonly eagerRelations: FindOptionsRelations<Entity>;

  constructor(
    protected readonly dataSource: DataSource,
    protected readonly options: CrudOptions<
      Entity,
      CreateDto,
      UpdateDto,
      ListDto
    >,
    utils?: CrudUtilsService,
    acl?: AccessControl<Entity>,
  ) {
    this.logger = new Logger(`CrudService:${options.entity.name}`);
    this.acl = acl || new DefaultAccessControl();
    this.utils = utils || new CrudUtilsService(dataSource);

    // Calculate eager relations from options
    this.eagerRelations = {};
    if (options.relations) {
      for (const key of Object.keys(options.relations)) {
        // @ts-ignore - Index signature complexity
        if (options.relations[key]?.eager) {
          // @ts-ignore
          this.eagerRelations[key] = options.relations[key]?.joins ?? true;
        }
      }
    }
  }

  /**
   * Main entry point for performing an action.
   */
  async action(action: CrudAction, params: CrudActionParams) {
    try {
      if (action === CrudAction.CREATE) return await this.create(params);
      if (action === CrudAction.RETRIEVE) return await this.retrieve(params);
      if (action === CrudAction.UPDATE) return await this.update(params);
      if (action === CrudAction.DELETE) return await this.delete(params);
      if (action === CrudAction.LIST) return await this.list(params);

      throw new BadRequestException(`Action ${action} not implemented`);
    } catch (error) {
      if (error instanceof Error && (error as any).status) throw error;
      this.logger.error(error);
      throw new InternalServerErrorException((error as Error).message);
    }
  }

  protected async create(params: CrudActionParams<CreateDto>): Promise<Entity> {
    const { body, auth } = params;

    if (!(await this.acl.can(AccessControlAction.WRITE, auth))) {
      throw new ForbiddenException('Cannot create entity');
    }

    return this.dataSource.transaction(async (manager) => {
      const repo = manager.getRepository(this.options.entity);
      const entity = repo.create(body as unknown as DeepPartial<Entity>);

      await this.beforeWrite(entity, params, manager);
      await repo.save(entity);

      return entity;
    });
  }

  protected async retrieve(params: CrudActionParams): Promise<Entity> {
    const entity = await this.getEntity(params.id!);

    if (!(await this.acl.can(AccessControlAction.READ, params.auth, entity))) {
      throw new ForbiddenException();
    }

    return entity;
  }

  protected async update(params: CrudActionParams<UpdateDto>): Promise<Entity> {
    return this.dataSource.transaction(async (manager) => {
      const entity = await this.getEntity(params.id!, manager);

      if (
        !(await this.acl.can(AccessControlAction.MANAGE, params.auth, entity))
      ) {
        throw new ForbiddenException();
      }

      const repo = manager.getRepository(this.options.entity);
      repo.merge(entity, params.body as unknown as DeepPartial<Entity>);

      await this.beforeWrite(entity, params, manager);
      await repo.save(entity);

      return entity;
    });
  }

  protected async delete(params: CrudActionParams): Promise<void> {
    return this.dataSource.transaction(async (manager) => {
      const entity = await this.getEntity(params.id!, manager);

      if (
        !(await this.acl.can(AccessControlAction.DELETE, params.auth, entity))
      ) {
        throw new ForbiddenException();
      }

      const repo = manager.getRepository(this.options.entity);
      await repo.remove(entity);
    });
  }

  protected async list(
    params: CrudActionParams<any, ListDto>,
  ): Promise<{ items: Entity[]; total: number }> {
    const repo = this.dataSource.getRepository(this.options.entity);
    const qb = repo.createQueryBuilder(this.options.entity.name.toLowerCase());

    const page = (params.query as any).page || 1;
    const limit = (params.query as any).limit || 10;
    qb.take(limit).skip((page - 1) * limit);

    const [items, total] = await qb.getManyAndCount();

    return { items, total };
  }

  protected getRepository(manager?: EntityManager): Repository<Entity> {
    return manager
      ? manager.getRepository(this.options.entity)
      : this.dataSource.getRepository(this.options.entity);
  }

  protected async getEntity(
    id: CrudEntityIdType,
    manager?: EntityManager,
  ): Promise<Entity> {
    const repo = this.getRepository(manager);
    const entity = await repo.findOne({
      where: { id } as any,
      relations: this.eagerRelations,
    });
    if (!entity)
      throw new NotFoundException(`${this.options.entity.name} not found`);
    return entity;
  }

  protected async beforeWrite(
    entity: Entity,
    params: CrudActionParams,
    manager: EntityManager,
  ) {}
}

/**
 * Factory to create a customized CrudService class.
 */
export function createCrudService<Entity extends CrudEntity, C, U, L>(
  options: CrudOptions<Entity, C, U, L>,
): Type<CrudService<Entity, C, U, L>> {
  @Injectable()
  class GeneratedCrudService extends CrudService<Entity, C, U, L> {
    constructor(
      dataSource: DataSource,
      @Inject(AccessControlToken) acl: AccessControl<Entity>,
    ) {
      super(dataSource, options, undefined, acl);
    }
  }

  Object.defineProperty(GeneratedCrudService, 'name', {
    value: `${options.entity.name}CrudService`,
  });

  return GeneratedCrudService;
}
