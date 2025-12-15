import { DynamicModule, Module, Provider, Type } from '@nestjs/common';
import { CrudOptions, CrudServiceKey, CrudEntity } from './crud.utils';
import { createCrudController } from './crud.controller';
import { createCrudService } from './crud.service';
import { AccessControl, AccessControlToken } from '../access/access.control';
import { RolesAccessControl } from '../access/roles.access.control';

/**
 * Interface for registering a CrudModule.
 */
export interface CrudModuleOptions<E extends CrudEntity, C, U, L> {
  options: CrudOptions<E, C, U, L>;
  service?: Type<any>;
  controller?: Type<any>;
  providers?: Provider[];
  imports?: DynamicModule['imports'];
  acl?: Type<AccessControl<E>>;
}

@Module({})
export class CrudModule {
  static register<E extends CrudEntity, C, U, L>(
    params: CrudModuleOptions<E, C, U, L>,
  ): DynamicModule {
    const { options, providers = [], imports = [], acl } = params;

    const ServiceClass = params.service || createCrudService(options);
    const ControllerClass = params.controller || createCrudController(options);

    // Default ACL if none provided
    const AclClass = acl || RolesAccessControl;

    const serviceProvider: Provider = {
      provide: CrudServiceKey,
      useClass: ServiceClass,
    };

    const aclProvider: Provider = {
      provide: AccessControlToken,
      useClass: AclClass,
    };

    return {
      module: CrudModule,
      imports: [...imports],
      controllers: [ControllerClass],
      providers: [serviceProvider, aclProvider, ...providers],
      exports: [serviceProvider, aclProvider],
    };
  }
}
