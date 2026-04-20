import { User } from '../../entities/User';
import { Email } from '../../value-objects/Email';
import { UniqueId } from '../../value-objects/UniqueId';
import { UserName } from '../../value-objects/UserName';
import { ValidationException } from '../../exceptions/ValidationException';

const makeUser = (overrides?: Partial<ConstructorParameters<typeof User>[0]>): User =>
  new User({
    id: new UniqueId('f47ac10b-58cc-4372-a567-0e02b2c3d479'),
    name: new UserName('Alice Smith'),
    email: new Email('alice@example.com'),
    ...overrides,
  });

describe('User (Entity)', () => {
  it('creates a user with correct properties', () => {
    const user = makeUser();
    expect(user.name.value).toBe('Alice Smith');
    expect(user.email.value).toBe('alice@example.com');
    expect(user.isActive).toBe(true);
  });

  describe('rename()', () => {
    it('updates the name on an active user', () => {
      const user = makeUser();
      user.rename(new UserName('Bob Jones'));
      expect(user.name.value).toBe('Bob Jones');
    });

    it('throws when renaming a deactivated user', () => {
      const user = makeUser();
      user.deactivate();
      expect(() => user.rename(new UserName('Bob'))).toThrow(ValidationException);
    });
  });

  describe('deactivate()', () => {
    it('sets isActive to false', () => {
      const user = makeUser();
      user.deactivate();
      expect(user.isActive).toBe(false);
    });

    it('throws if already deactivated', () => {
      const user = makeUser();
      user.deactivate();
      expect(() => user.deactivate()).toThrow(ValidationException);
    });
  });

  describe('reactivate()', () => {
    it('sets isActive back to true', () => {
      const user = makeUser();
      user.deactivate();
      user.reactivate();
      expect(user.isActive).toBe(true);
    });

    it('throws if already active', () => {
      const user = makeUser();
      expect(() => user.reactivate()).toThrow(ValidationException);
    });
  });

  describe('equals()', () => {
    it('returns true for same ID', () => {
      const a = makeUser();
      const b = makeUser();
      expect(a.equals(b)).toBe(true);
    });

    it('returns false for different IDs', () => {
      const a = makeUser({ id: new UniqueId('f47ac10b-58cc-4372-a567-0e02b2c3d479') });
      const b = makeUser({ id: new UniqueId('a1b2c3d4-e5f6-4789-abcd-ef0123456789') });
      expect(a.equals(b)).toBe(false);
    });
  });
});
