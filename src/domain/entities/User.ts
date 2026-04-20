import { Email } from '../value-objects/Email';
import { UniqueId } from '../value-objects/UniqueId';
import { UserName } from '../value-objects/UserName';
import { ValidationException } from '../exceptions/ValidationException';

/**
 * Entity — User
 *
 * Core domain entity representing an application user.
 * Protects its own invariants inside the constructor and mutating methods.
 * Never exposes raw primitives where value objects are appropriate.
 */
export class User {
  private readonly _id: UniqueId;
  private _name: UserName;
  private _email: Email;
  private _isActive: boolean;
  private readonly _createdAt: Date;
  private _updatedAt: Date;

  constructor(params: {
    id: UniqueId;
    name: UserName;
    email: Email;
    isActive?: boolean;
    createdAt?: Date;
    updatedAt?: Date;
  }) {
    this._id = params.id;
    this._name = params.name;
    this._email = params.email;
    this._isActive = params.isActive ?? true;
    this._createdAt = params.createdAt ?? new Date();
    this._updatedAt = params.updatedAt ?? new Date();
  }

  // ── Getters ──────────────────────────────────────────────────────────────

  get id(): UniqueId {
    return this._id;
  }

  get name(): UserName {
    return this._name;
  }

  get email(): Email {
    return this._email;
  }

  get isActive(): boolean {
    return this._isActive;
  }

  get createdAt(): Date {
    return this._createdAt;
  }

  get updatedAt(): Date {
    return this._updatedAt;
  }

  // ── Domain Behaviours ─────────────────────────────────────────────────────

  /**
   * Updates the user's display name.
   * Invariant: a deactivated user cannot be updated.
   */
  rename(newName: UserName): void {
    this.assertActive('rename');
    this._name = newName;
    this._updatedAt = new Date();
  }

  /**
   * Updates the user's email address.
   * Invariant: a deactivated user cannot be updated.
   */
  changeEmail(newEmail: Email): void {
    this.assertActive('changeEmail');
    this._email = newEmail;
    this._updatedAt = new Date();
  }

  /**
   * Deactivates the user account.
   * Invariant: idempotent — deactivating an already deactivated user is an error.
   */
  deactivate(): void {
    if (!this._isActive) {
      throw new ValidationException('User.isActive', 'User is already deactivated.');
    }
    this._isActive = false;
    this._updatedAt = new Date();
  }

  /**
   * Reactivates a previously deactivated user account.
   */
  reactivate(): void {
    if (this._isActive) {
      throw new ValidationException('User.isActive', 'User is already active.');
    }
    this._isActive = true;
    this._updatedAt = new Date();
  }

  /**
   * Checks structural equality by identity.
   */
  equals(other: User): boolean {
    return this._id.equals(other._id);
  }

  // ── Private Guards ────────────────────────────────────────────────────────

  private assertActive(operation: string): void {
    if (!this._isActive) {
      throw new ValidationException(
        'User.isActive',
        `Cannot perform "${operation}" on a deactivated user.`,
      );
    }
  }
}
