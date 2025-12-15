/* eslint-disable @typescript-eslint/ban-types */
import {
  Body,
  Controller,
  Delete,
  Get,
  Inject,
  Param,
  Patch,
  Post,
  Query,
  Req,
  Type,
  UseGuards,
  applyDecorators,
} from '@nestjs/common';
import { ApiBearerAuth, ApiBody, ApiOperation, ApiTags } from '@nestjs/swagger';
import { FastifyRequest } from 'fastify';
import { plainToInstance } from 'class-transformer';
import {
  CrudAction,
  CrudOptions,
  CrudServiceKey,
  UserContext,
} from './crud.utils';
import { CrudService } from './crud.service';
import { createCrudListResponse } from './crud.response';
import { AuthGuard } from '../auth/auth.guard';

/**
 * Factory function to create a CRUD Controller.
 *
 * @param options - Configuration options for the controller.
 */
export function createCrudController<Entity, CreateDto, UpdateDto, ListDto>(
  options: CrudOptions<any, CreateDto, UpdateDto, ListDto>,
): Type<any> {
  const { dto, actions } = options;

  class GeneratedController {
    constructor(
      @Inject(CrudServiceKey)
      public readonly service: CrudService<any, CreateDto, UpdateDto, ListDto>,
    ) {}
    [key: string]: any;
  }

  // --- Helper to Transform Response ---
  const transform = (target: Type<any>, data: any) => {
    return plainToInstance(target, data, { excludeExtraneousValues: true });
  };

  // --- CREATE ---
  if (actions?.[CrudAction.CREATE] !== false) {
    const CreateDtoClass = dto[CrudAction.CREATE] || class {};

    GeneratedController.prototype[CrudAction.CREATE] = async function (
      body: CreateDto,
      req: FastifyRequest,
    ) {
      const result = await this.service.action(CrudAction.CREATE, {
        body,
        query: {},
        auth: (req as any).user as UserContext,
      });
      return transform(options.response.entity, result);
    };

    const decorators = [
      Post(),
      ApiOperation({ summary: `Create ${options.entity.name}` }),
      ApiBody({ type: CreateDtoClass }),
    ];
    applyDecorators(...decorators)(
      GeneratedController.prototype,
      CrudAction.CREATE,
      Object.getOwnPropertyDescriptor(
        GeneratedController.prototype,
        CrudAction.CREATE,
      ),
    );
    Body()(GeneratedController.prototype, CrudAction.CREATE, 0);
    Req()(GeneratedController.prototype, CrudAction.CREATE, 1);
  }

  // --- LIST ---
  if (actions?.[CrudAction.LIST] !== false) {
    // Generate the List Response Class once
    const ListResponseClass =
      options.response.list || createCrudListResponse(options);

    GeneratedController.prototype[CrudAction.LIST] = async function (
      query: ListDto,
      req: FastifyRequest,
    ) {
      const { items, total } = await this.service.action(CrudAction.LIST, {
        body: {},
        query,
        auth: (req as any).user as UserContext,
      });

      const response = {
        items,
        total,
        page: (query as any).page || 1,
        limit: (query as any).limit || 10,
        totalPages: Math.ceil(total / ((query as any).limit || 10)),
      };

      return transform(ListResponseClass, response);
    };

    const decorators = [
      Get(),
      ApiOperation({ summary: `List ${options.entity.name}s` }),
    ];
    applyDecorators(...decorators)(
      GeneratedController.prototype,
      CrudAction.LIST,
      Object.getOwnPropertyDescriptor(
        GeneratedController.prototype,
        CrudAction.LIST,
      ),
    );
    Query()(GeneratedController.prototype, CrudAction.LIST, 0);
    Req()(GeneratedController.prototype, CrudAction.LIST, 1);
  }

  // --- RETRIEVE ---
  if (actions?.[CrudAction.RETRIEVE] !== false) {
    GeneratedController.prototype[CrudAction.RETRIEVE] = async function (
      id: number,
      req: FastifyRequest,
    ) {
      const result = await this.service.action(CrudAction.RETRIEVE, {
        id,
        body: {},
        query: {},
        auth: (req as any).user as UserContext,
      });
      return transform(options.response.entity, result);
    };

    const decorators = [
      Get(':id'),
      ApiOperation({ summary: `Get ${options.entity.name}` }),
    ];
    applyDecorators(...decorators)(
      GeneratedController.prototype,
      CrudAction.RETRIEVE,
      Object.getOwnPropertyDescriptor(
        GeneratedController.prototype,
        CrudAction.RETRIEVE,
      ),
    );
    Param('id')(GeneratedController.prototype, CrudAction.RETRIEVE, 0);
    Req()(GeneratedController.prototype, CrudAction.RETRIEVE, 1);
  }

  // --- UPDATE ---
  if (actions?.[CrudAction.UPDATE] !== false) {
    const UpdateDtoClass = dto[CrudAction.UPDATE] || class {};

    GeneratedController.prototype[CrudAction.UPDATE] = async function (
      id: number,
      body: UpdateDto,
      req: FastifyRequest,
    ) {
      const result = await this.service.action(CrudAction.UPDATE, {
        id,
        body,
        query: {},
        auth: (req as any).user as UserContext,
      });
      return transform(options.response.entity, result);
    };

    const decorators = [
      Patch(':id'),
      ApiOperation({ summary: `Update ${options.entity.name}` }),
      ApiBody({ type: UpdateDtoClass }),
    ];
    applyDecorators(...decorators)(
      GeneratedController.prototype,
      CrudAction.UPDATE,
      Object.getOwnPropertyDescriptor(
        GeneratedController.prototype,
        CrudAction.UPDATE,
      ),
    );
    Param('id')(GeneratedController.prototype, CrudAction.UPDATE, 0);
    Body()(GeneratedController.prototype, CrudAction.UPDATE, 1);
    Req()(GeneratedController.prototype, CrudAction.UPDATE, 2);
  }

  // --- DELETE ---
  if (actions?.[CrudAction.DELETE] !== false) {
    GeneratedController.prototype[CrudAction.DELETE] = async function (
      id: number,
      req: FastifyRequest,
    ) {
      return this.service.action(CrudAction.DELETE, {
        id,
        body: {},
        query: {},
        auth: (req as any).user as UserContext,
      });
    };

    const decorators = [
      Delete(':id'),
      ApiOperation({ summary: `Delete ${options.entity.name}` }),
    ];
    applyDecorators(...decorators)(
      GeneratedController.prototype,
      CrudAction.DELETE,
      Object.getOwnPropertyDescriptor(
        GeneratedController.prototype,
        CrudAction.DELETE,
      ),
    );
    Param('id')(GeneratedController.prototype, CrudAction.DELETE, 0);
    Req()(GeneratedController.prototype, CrudAction.DELETE, 1);
  }

  // Class Decorators
  Controller(options.path)(GeneratedController);
  ApiTags(options.tag)(GeneratedController);
  // Apply AuthGuard Globally to this Controller
  UseGuards(AuthGuard)(GeneratedController);
  ApiBearerAuth()(GeneratedController); // Document that this controller uses Bearer Auth

  // Rename class
  Object.defineProperty(GeneratedController, 'name', {
    value: `${options.entity.name}Controller`,
  });

  return GeneratedController as Type<any>;
}
