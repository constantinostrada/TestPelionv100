import { ValidationException } from '../exceptions/ValidationException';

/**
 * Value Object — Email
 *
 * Represents a validated, normalized email address.
 * Immutable after construction.
 */
export class Email {
  private readonly _value: string;

  constructor(value: string) {
    if (!value || value.trim().length === 0) {
      throw new ValidationException('Email', 'Email address cannot be empty.');
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const normalized = value.trim().toLowerCase();
    if (!emailRegex.test(normalized)) {
      throw new ValidationException('Email', `"${value}" is not a valid email address.`);
    }
    if (normalized.length > 254) {
      throw new ValidationException('Email', 'Email address must not exceed 254 characters.');
    }
    this._value = normalized;
  }

  get value(): string {
    return this._value;
  }

  equals(other: Email): boolean {
    return this._value === other._value;
  }

  toString(): string {
    return this._value;
  }
}
