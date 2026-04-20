import type { IUserRepository } from '../repositories/IUserRepository';
import type { Email } from '../value-objects/Email';
import { ValidationException } from '../exceptions/ValidationException';

/**
 * Domain Service — UserUniquenessService
 *
 * Handles uniqueness validation that cannot be owned by a single entity,
 * because it requires coordination with the repository interface.
 * Receives its dependency via constructor (DI-friendly).
 */
export class UserUniquenessService {
  constructor(private readonly userRepository: IUserRepository) {}

  /**
   * Throws a ValidationException if the given email is already registered.
   */
  async assertEmailIsUnique(email: Email): Promise<void> {
    const exists = await this.userRepository.existsByEmail(email);
    if (exists) {
      throw new ValidationException(
        'email',
        `The email address "${email.value}" is already registered.`,
      );
    }
  }
}
