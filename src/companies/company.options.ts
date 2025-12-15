import { createCrudOptions } from '@app/core/crud/crud.options';
import { Company } from './entities/company.entity';
import {
  CreateCompanyDto,
  UpdateCompanyDto,
  CompanyListDto,
} from './dto/create-company.dto';
import { CompanyResponse } from './dto/company.response';
import { CrudAction } from '@app/core/crud/crud.utils';

export const companyOptions = createCrudOptions({
  entity: Company,
  path: 'companies',
  tag: 'Companies',
  dto: {
    [CrudAction.CREATE]: CreateCompanyDto,
    [CrudAction.UPDATE]: UpdateCompanyDto,
    [CrudAction.LIST]: CompanyListDto,
  },
  response: {
    entity: CompanyResponse,
  },
  relations: {}, // No relations yet
});
