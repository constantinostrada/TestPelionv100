import type { User } from '@/domain/entities/User';
import type { Email } from '@/domain/value-objects/Email';
import type { UniqueId } from '@/domain/value-objects/UniqueId';
import type { IUserRepository } from '@/domain/repositories/IUserRepository';

/**
 * Infrastructure — InMemoryUserRepository
 *
 * In-memory implementation of IUserRepository.
 * Suitable for development, testing, and initial scaffolding.
 * Replace with a real DB-backed implementation (e.g., PrismaUserRepository)
 * without changing any application or domain code.
 */
export class InMemoryUserRepository implements IUserRepository {
  private readonly store = new Map<string, User>();

  async save(user: User): Promise<void> {
    this.store.set(user.id.value, user);
  }

  async findById(id: UniqueId): Promise<User | null> {
    return this.store.get(id.value) ?? null;
  }

  async findByEmail(email: Email): Promise<User | null> {
    for (const user of this.store.values()) {
      if (user.email.equals(email)) {
        return user;
      }
    }
    return null;
  }

  async findAllActive(): Promise<User[]> {
    return Array.from(this.store.values()).filter((user) => user.isActive);
  }

  async countAll(): Promise<number> {
    return this.store.size;
  }

  async delete(id: UniqueId): Promise<void> {
    this.store.delete(id.value);
  }

  async existsByEmail(email: Email): Promise<boolean> {
    for (const user of this.store.values()) {
      if (user.email.equals(email)) {
        return true;
      }
    }
    return false;
  }

  /** Test helper — clears the store between test runs. */
  clear(): void {
    this.store.clear();
  }

  /** Test helper — returns the current count of stored users. */
  count(): number {
    return this.store.size;
  }
}
