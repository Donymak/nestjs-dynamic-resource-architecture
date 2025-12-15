import { createCrudOptions } from '@app/core/crud/crud.options';
import { Admin } from './entities/admin.entity';
import {
  CreateAdminDto,
  UpdateAdminDto,
  AdminListDto,
} from './dto/create-admin.dto';
import { AdminResponse } from './dto/admin.response';
import { CrudAction } from '@app/core/crud/crud.utils';

export const adminOptions = createCrudOptions({
  entity: Admin,
  path: 'admins',
  tag: 'Admins',
  dto: {
    [CrudAction.CREATE]: CreateAdminDto,
    [CrudAction.UPDATE]: UpdateAdminDto,
    [CrudAction.LIST]: AdminListDto,
  },
  response: {
    entity: AdminResponse,
  },
  relations: {}, // No relations yet
});
