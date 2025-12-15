import { Injectable } from '@nestjs/common';
import { DataSource, EntityManager } from 'typeorm';
import { CrudService } from '@app/core/crud/crud.service';
import { Admin } from './entities/admin.entity';
import {
  CreateAdminDto,
  UpdateAdminDto,
  AdminListDto,
} from './dto/create-admin.dto';
import { adminOptions } from './admin.options';
import { CrudActionParams } from '@app/core/crud/crud.service';
import { randomBytes, scrypt as _scrypt } from 'crypto';
import { promisify } from 'util';

const scrypt = promisify(_scrypt);

@Injectable()
export class AdminsService extends CrudService<
  Admin,
  CreateAdminDto,
  UpdateAdminDto,
  AdminListDto
> {
  constructor(dataSource: DataSource) {
    // We will inject the options from the module definition, but for the super call
    // we need to reference them. Circular dependency risk if options imports service?
    // No, options file usually doesn't import service.
    // BUT we need to pass options to super.
    // We will handle this by importing the options object here.
    super(dataSource, adminOptions);
  }

  /**
   * Hook to handle Password Hashing before Create or Update.
   */
  protected async beforeWrite(
    entity: Admin,
    params: CrudActionParams<CreateAdminDto | UpdateAdminDto>,
    manager: EntityManager,
  ) {
    const { body } = params;

    if (body.password) {
      // Logic for hashing (Simulated for showcase using built-in crypto)
      const salt = randomBytes(8).toString('hex');
      const hash = (await scrypt(body.password, salt, 32)) as Buffer;

      // In a real app we'd store the salt too, but for this showcase:
      entity.password = `${salt}:${hash.toString('hex')}`;
    }
  }
}
