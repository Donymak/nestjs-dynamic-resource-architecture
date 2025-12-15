import { DataSource, SelectQueryBuilder } from 'typeorm';
import { Injectable } from '@nestjs/common';

@Injectable()
export class CrudUtilsService {
  constructor(private readonly dataSource: DataSource) {}

  /**
   * Converts a relations object (e.g. { user: { joins: { profile: {} } } })
   * into an array of dot-notation paths (e.g. ['user', 'user.profile']).
   */
  relationsObjectToPaths(relations: any, prefix = ''): string[] {
    const paths: string[] = [];
    if (!relations) return paths;

    for (const key of Object.keys(relations)) {
      const currentPath = prefix ? `${prefix}.${key}` : key;
      paths.push(currentPath);

      const children = relations[key]?.joins;
      if (children) {
        paths.push(...this.relationsObjectToPaths(children, currentPath));
      }
    }
    return paths;
  }

  /**
   * Parses a dot-notation relation path into individual join parts.
   * e.g. "user.profile.image" -> ["user", "user.profile", "user.profile.image"]
   */
  parseRelationPath(path: string): string[] {
    const parts = path.split('.');
    const results: string[] = [];
    let current = '';

    for (const part of parts) {
      current = current ? `${current}.${part}` : part;
      results.push(current);
    }
    return results;
  }

  /**
   * Gets the alias for a relation.
   * TypeORM aliases are usually just the property name, but deeply nested ones need care.
   * This simple implementation assumes unique property names or manual alias handling in complex cases.
   */
  getRelationAlias(rootAlias: string, ...parts: string[]): string {
    if (parts.length === 0) return rootAlias;
    return parts[parts.length - 1]; // Simply use the last part as alias for now
  }

  /**
   * Joins relations to the QueryBuilder.
   * Checks if alias is already joined to avoid errors.
   */
  joinQbRelations(
    qb: SelectQueryBuilder<any>,
    relations: string[],
    select = false,
  ) {
    for (const relation of relations) {
      const parts = relation.split('.');
      const prop = parts[parts.length - 1]; // "profile" from "user.profile"
      const parentPath = parts.slice(0, -1).join('.'); // "user"

      // If parentPath is empty, parent is root alias
      const parentAlias = parentPath ? parts[parts.length - 2] : qb.alias;
      const alias = prop;

      // Check if already joined (this is a naive check, improved logic would check qb.expressionMap.joinAttributes)
      const isJoined = qb.expressionMap.joinAttributes.find(
        (j) => j.alias.name === alias,
      );

      if (!isJoined) {
        if (select) {
          qb.leftJoinAndSelect(`${parentAlias}.${prop}`, alias);
        } else {
          qb.leftJoin(`${parentAlias}.${prop}`, alias);
        }
      }
    }
  }
}
