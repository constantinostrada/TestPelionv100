import { GetUserByIdUseCase } from '../../use-cases/GetUserByIdUseCase';
import { CreateUserUseCase } from '../../use-cases/CreateUserUseCase';
import { InMemoryUserRepository } from '@/infrastructure/repositories/InMemoryUserRepository';
import { NotFoundException } from '@/domain/exceptions/NotFoundException';
import type { ILogger } from '../../ports/ILogger';

const makeLogger = (): ILogger => ({
  info: jest.fn(),
  warn: jest.fn(),
  error: jest.fn(),
  debug: jest.fn(),
});

const USER_ID = 'f47ac10b-58cc-4372-a567-0e02b2c3d479';

describe('GetUserByIdUseCase', () => {
  let repository: InMemoryUserRepository;
  let getUser: GetUserByIdUseCase;

  beforeEach(async () => {
    repository = new InMemoryUserRepository();
    getUser = new GetUserByIdUseCase(repository, makeLogger());

    const createUser = new CreateUserUseCase(repository, makeLogger());
    await createUser.execute({ id: USER_ID, name: 'Alice', email: 'alice@example.com' });
  });

  it('returns the correct user DTO when found', async () => {
    const result = await getUser.execute({ id: USER_ID });
    expect(result.id).toBe(USER_ID);
    expect(result.email).toBe('alice@example.com');
  });

  it('throws NotFoundException for an unknown id', async () => {
    await expect(
      getUser.execute({ id: 'a1b2c3d4-e5f6-4789-abcd-ef0123456789' }),
    ).rejects.toThrow(NotFoundException);
  });
});
