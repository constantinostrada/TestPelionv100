/**
 * Base class for all domain-level exceptions.
 * Domain exceptions represent rule violations or invalid states
 * within the business model.
 */
export class DomainException extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'DomainException';
    Object.setPrototypeOf(this, new.target.prototype);
  }
}
