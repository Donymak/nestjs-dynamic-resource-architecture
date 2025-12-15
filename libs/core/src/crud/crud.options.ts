import { CrudEntity, CrudOptions } from './crud.utils';

/**
 * Helper function to create CrudOptions with type inference.
 * This function mainly serves to ensure type safety when defining the options object.
 *
 * @param options - The CrudOptions configuration object.
 * @returns The same options object, but strictly typed.
 */
export function createCrudOptions<
  T extends CrudEntity,
  CreateDto,
  UpdateDto,
  ListDto,
>(
  options: CrudOptions<T, CreateDto, UpdateDto, ListDto>,
): CrudOptions<T, CreateDto, UpdateDto, ListDto> {
  return options;
}
