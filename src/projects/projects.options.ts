import { createCrudOptions } from '@app/core/crud/crud.options';
import { Project } from './entities/project.entity';
import {
  CreateProjectDto,
  UpdateProjectDto,
  ProjectListDto,
} from './dto/project.dto';
import { ProjectResponse } from './dto/project.response';
import { CrudAction } from '@app/core/crud/crud.utils';

export const projectOptions = createCrudOptions({
  entity: Project,
  path: 'projects',
  tag: 'Projects',
  dto: {
    [CrudAction.CREATE]: CreateProjectDto,
    [CrudAction.UPDATE]: UpdateProjectDto,
    [CrudAction.LIST]: ProjectListDto,
  },
  response: {
    entity: ProjectResponse,
  },
  relations: {},
});
