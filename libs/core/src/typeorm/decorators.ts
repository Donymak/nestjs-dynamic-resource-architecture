import { isEmpty } from 'class-validator';
import { Column, ColumnOptions, FindOperator } from 'typeorm';

/**
 * Creates a text column.
 * @param options - Standard TypeORM ColumnOptions.
 */
export const TextColumn = (options?: ColumnOptions) =>
  Column({ ...options, type: 'text' });

/**
 * Creates a float8 column.
 * @param options - Standard TypeORM ColumnOptions.
 */
export const FloatColumn = (options?: ColumnOptions) =>
  Column({ ...options, type: 'float8' });

/**
 * Creates an enum column.
 * @param options - Standard TypeORM ColumnOptions.
 */
export const EnumColumn = (options?: ColumnOptions) =>
  Column({ ...options, type: 'simple-enum' }); // SQLite compatible substitute for 'enum'

/**
 * Creates a date column.
 * @param options - Standard TypeORM ColumnOptions.
 */
export const DateColumn = (options?: ColumnOptions) =>
  Column({ ...options, type: 'date' });

/**
 * Creates a time column.
 * @param options - Standard TypeORM ColumnOptions.
 */
export const TimeColumn = (options?: ColumnOptions) =>
  Column({ ...options, type: 'time' });

/**
 * Creates an interval column.
 * Note: SQLite does not support intervals natively. This uses a simple string fallback for the showcase.
 * @param options - Standard TypeORM ColumnOptions.
 */
export const IntervalColumn = (options?: ColumnOptions) =>
  Column({
    ...options,
    type: 'varchar',
    transformer: {
      to: (value: any) => value,
      from: (value: any) => (value === null ? null : value),
    },
  });

/**
 * Creates a boolean column.
 * @param options - Standard TypeORM ColumnOptions.
 */
export const BooleanColumn = (options?: ColumnOptions) =>
  Column({ ...options, type: 'boolean' });

/**
 * Creates a JSON column.
 * Note: Uses 'simple-json' for SQLite compatibility.
 * @param options - Standard TypeORM ColumnOptions.
 */
export const JsonColumn = (options?: ColumnOptions) =>
  Column({ ...options, type: 'simple-json' });

/**
 * Creates an array column.
 * Note: Uses 'simple-array' for SQLite compatibility.
 * @param options - Standard TypeORM ColumnOptions.
 */
export const ArrayColumn = (options?: ColumnOptions) =>
  Column({ ...options, type: 'simple-array' });

/**
 * Creates a smallint column.
 * @param options - Standard TypeORM ColumnOptions.
 */
export const SmallIntColumn = (options?: ColumnOptions) =>
  Column({ ...options, type: 'smallint' });

/**
 * Creates a JSONB column.
 * Note: Maps to 'simple-json' for SQLite compatibility.
 * @param options - Standard TypeORM ColumnOptions.
 */
export const JsonbColumn = (options?: ColumnOptions) =>
  Column({ ...options, type: 'simple-json' });

/**
 * Helper to round numbers to a specific scale.
 * @param value - The number to round.
 * @param scale - The number of decimal places.
 */
export const roundToDecimal = (value: number, scale: number) => {
  return Number(value.toPrecision(Math.floor(value).toString().length + scale));
};

/**
 * Creates a decimal column with specific scale.
 * @param options - Standard TypeORM ColumnOptions.
 * @param scale - The number of decimal places (default 2).
 */
export const DecimalColumn = (options?: ColumnOptions, scale?: number) => {
  return Column({
    ...options,
    type: 'decimal',
    precision: 10,
    scale,
    transformer: {
      to: (value: number | FindOperator<any>) => {
        if (value instanceof FindOperator) return value;
        return isEmpty(value) ? value : roundToDecimal(value, scale || 2);
      },
      from: (value: string | number) =>
        isEmpty(value) ? value : Number(value),
    },
  });
};

/**
 * Creates a generic price column (Decimal with scale 2).
 * @param options - Standard TypeORM ColumnOptions.
 */
export const PriceColumn = (options?: ColumnOptions) =>
  DecimalColumn(options, 2);
