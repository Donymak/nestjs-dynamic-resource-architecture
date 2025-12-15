import { Injectable, BadRequestException } from '@nestjs/common';
import { DataSource, EntityManager } from 'typeorm';
import { CrudService, CrudActionParams } from '@app/core/crud/crud.service';
import { Project } from './entities/project.entity';
import {
  CreateProjectDto,
  UpdateProjectDto,
  ProjectListDto,
} from './dto/project.dto';
import { projectOptions } from './projects.options';
import { Inject } from '@nestjs/common';
import { AccessControlToken } from '@app/core/access/access.control';
import type { AccessControl } from '@app/core/access/access.control';

@Injectable()
export class ProjectsService extends CrudService<
  Project,
  CreateProjectDto,
  UpdateProjectDto,
  ProjectListDto
> {
  constructor(
    dataSource: DataSource,
    @Inject(AccessControlToken) acl: AccessControl<Project>,
  ) {
    super(dataSource, projectOptions, undefined, acl);
  }

  protected async beforeWrite(
    entity: Project,
    params: CrudActionParams<CreateProjectDto>,
    manager: EntityManager,
  ) {
    const { auth, body } = params;

    // If user has a companyId, force assignment (Tenant isolation)
    if (auth['companyId']) {
      entity.companyId = auth['companyId'];
    } else if (auth['userType'] === 'ADMIN') {
      // Admins can optionally set companyId
      if (body.companyId) {
        entity.companyId = body.companyId;
      } else if (!entity.companyId) {
        // If update, might already exist
        // For CREATE by Admin, companyId is mandatory if not inferred
        throw new BadRequestException(
          'Company ID is required for Admin creation',
        );
      }
    } else {
      // Fallback
      throw new BadRequestException('Cannot determine Company context');
    }
  }
}
