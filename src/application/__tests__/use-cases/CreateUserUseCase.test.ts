import { CreateUserUseCase } from '../../use-cases/CreateUserUseCase';
import { InMemoryUserRepository } from '@/infrastructure/repositories/InMemoryUserRepository';
import type { ILogger } from '../../ports/ILogger';

const makeLogger = (): ILogger => ({
  info: jest.fn(),
  warn: jest.fn(),
  error: jest.fn(),
  debug: jest.fn(),
});

describe('CreateUserUseCase', () => {
  let repository: InMemoryUserRepository;
  let useCase: CreateUserUseCase;

  beforeEach(() => {
    repository = new InMemoryUserRepository();
    useCase = new CreateUserUseCase(repository, makeLogger());
  });

  it('creates and persists a new user, returning a DTO', async () => {
    const dto = {
      id: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
      name: 'Alice Smith',
      email: 'alice@example.com',
    };

    const result = await useCase.execute(dto);

    expect(result.id).toBe(dto.id);
    expect(result.name).toBe('Alice Smith');
    expect(result.email).toBe('alice@example.com');
    expect(result.isActive).toBe(true);
    expect(repository.count()).toBe(1);
  });

  it('throws a ValidationException if the email is already registered', async () => {
    const dto = {
      id: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
      name: 'Alice',
      email: 'alice@example.com',
    };

    await useCase.execute(dto);

    await expect(
      useCase.execute({
        id: 'a1b2c3d4-e5f6-4789-abcd-ef0123456789',
        name: 'Alice Clone',
        email: 'alice@example.com',
      }),
    ).rejects.toThrow('already registered');
  });

  it('throws a ValidationException on an invalid email format', async () => {
    await expect(
      useCase.execute({
        id: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
        name: 'Bob',
        email: 'not-an-email',
      }),
    ).rejects.toThrow();
  });
});
