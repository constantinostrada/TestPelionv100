import { InMemoryUserRepository } from '../../repositories/InMemoryUserRepository';
import { User } from '@/domain/entities/User';
import { Email } from '@/domain/value-objects/Email';
import { UniqueId } from '@/domain/value-objects/UniqueId';
import { UserName } from '@/domain/value-objects/UserName';

const makeUser = (id: string, email: string): User =>
  new User({
    id: new UniqueId(id),
    name: new UserName('Test User'),
    email: new Email(email),
  });

const ID_A = 'f47ac10b-58cc-4372-a567-0e02b2c3d479';
const ID_B = 'a1b2c3d4-e5f6-4789-abcd-ef0123456789';

describe('InMemoryUserRepository', () => {
  let repo: InMemoryUserRepository;

  beforeEach(() => {
    repo = new InMemoryUserRepository();
  });

  it('saves and retrieves a user by id', async () => {
    const user = makeUser(ID_A, 'a@test.com');
    await repo.save(user);
    const found = await repo.findById(new UniqueId(ID_A));
    expect(found).not.toBeNull();
    expect(found?.id.value).toBe(ID_A);
  });

  it('returns null for an unknown id', async () => {
    const result = await repo.findById(new UniqueId(ID_A));
    expect(result).toBeNull();
  });

  it('finds a user by email', async () => {
    const user = makeUser(ID_A, 'a@test.com');
    await repo.save(user);
    const found = await repo.findByEmail(new Email('a@test.com'));
    expect(found?.id.value).toBe(ID_A);
  });

  it('existsByEmail returns true when email is taken', async () => {
    await repo.save(makeUser(ID_A, 'a@test.com'));
    expect(await repo.existsByEmail(new Email('a@test.com'))).toBe(true);
  });

  it('findAllActive excludes deactivated users', async () => {
    const active = makeUser(ID_A, 'a@test.com');
    const inactive = makeUser(ID_B, 'b@test.com');
    inactive.deactivate();

    await repo.save(active);
    await repo.save(inactive);

    const result = await repo.findAllActive();
    expect(result).toHaveLength(1);
    expect(result[0].id.value).toBe(ID_A);
  });

  it('deletes a user', async () => {
    const user = makeUser(ID_A, 'a@test.com');
    await repo.save(user);
    await repo.delete(new UniqueId(ID_A));
    expect(await repo.findById(new UniqueId(ID_A))).toBeNull();
  });
});
