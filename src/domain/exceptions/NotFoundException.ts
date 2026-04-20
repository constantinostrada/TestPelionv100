import { DomainException } from './DomainException';

/**
 * Thrown when a requested domain entity cannot be found.
 */
export class NotFoundException extends DomainException {
  public readonly resourceType: string;
  public readonly resourceId: string;

  constructor(resourceType: string, resourceId: string) {
    super(`${resourceType} with id "${resourceId}" was not found.`);
    this.name = 'NotFoundException';
    this.resourceType = resourceType;
    this.resourceId = resourceId;
  }
}
