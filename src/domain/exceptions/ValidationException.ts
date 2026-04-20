import { DomainException } from './DomainException';

/**
 * Thrown when a domain object fails its invariant checks.
 */
export class ValidationException extends DomainException {
  public readonly field: string;

  constructor(field: string, reason: string) {
    super(`Validation failed for "${field}": ${reason}`);
    this.name = 'ValidationException';
    this.field = field;
  }
}
