import { ValidationException } from '../exceptions/ValidationException';

/**
 * Value Object — UniqueId
 *
 * Represents a universally unique identifier string.
 * Equality is determined by value, not reference.
 * Immutable after construction.
 */
export class UniqueId {
  private readonly _value: string;

  constructor(value: string) {
    if (!value || value.trim().length === 0) {
      throw new ValidationException('UniqueId', 'ID cannot be empty or whitespace.');
    }
    // Basic UUID v4 format validation
    const uuidV4Regex =
      /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    if (!uuidV4Regex.test(value)) {
      throw new ValidationException('UniqueId', `"${value}" is not a valid UUID v4.`);
    }
    this._value = value;
  }

  get value(): string {
    return this._value;
  }

  equals(other: UniqueId): boolean {
    return this._value === other._value;
  }

  toString(): string {
    return this._value;
  }
}
