import type { User } from '../entities/User';
import type { Email } from '../value-objects/Email';
import type { UniqueId } from '../value-objects/UniqueId';

/**
 * Repository Interface — IUserRepository
 *
 * Describes WHAT the application can do with User persistence.
 * No implementation details — this lives in the domain layer.
 * Infrastructure provides the concrete class that satisfies this contract.
 */
export interface IUserRepository {
  /** Persist a new User or update an existing one. */
  save(user: User): Promise<void>;

  /** Retrieve a User by its unique identity. Returns null if not found. */
  findById(id: UniqueId): Promise<User | null>;

  /** Retrieve a User by their email address. Returns null if not found. */
  findByEmail(email: Email): Promise<User | null>;

  /** Retrieve all active users. */
  findAllActive(): Promise<User[]>;

  /** Count all users in the store (active and inactive). */
  countAll(): Promise<number>;

  /** Remove a User from the persistence store. */
  delete(id: UniqueId): Promise<void>;

  /** Check whether a User with the given email already exists. */
  existsByEmail(email: Email): Promise<boolean>;
}
