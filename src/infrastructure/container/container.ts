import { InMemoryUserRepository } from '../repositories/InMemoryUserRepository';
import { ConsoleLogger } from '../logger/ConsoleLogger';
import { UUIDGenerator } from '../id-generator/UUIDGenerator';
import { CreateUserUseCase } from '@/application/use-cases/CreateUserUseCase';
import { GetUserByIdUseCase } from '@/application/use-cases/GetUserByIdUseCase';
import { UpdateUserUseCase } from '@/application/use-cases/UpdateUserUseCase';
import { DeleteUserUseCase } from '@/application/use-cases/DeleteUserUseCase';
import { ListActiveUsersUseCase } from '@/application/use-cases/ListActiveUsersUseCase';
import { GetStatsUseCase } from '@/application/use-cases/GetStatsUseCase';

/**
 * Infrastructure — Dependency Injection Container
 *
 * Manually wires up all dependencies (poor-man's DI container).
 * In a larger application, replace with a DI framework (e.g., tsyringe, inversify).
 *
 * This file is the only place where infrastructure implementations are
 * connected to application use cases. Nothing outside this file
 * should instantiate infrastructure classes directly.
 */

// ── Singletons ────────────────────────────────────────────────────────────────
const logger = new ConsoleLogger('TestPelionv100');
const userRepository = new InMemoryUserRepository();
const idGenerator = new UUIDGenerator();

// ── Use Case Factories ────────────────────────────────────────────────────────
export const makeCreateUserUseCase = (): CreateUserUseCase =>
  new CreateUserUseCase(userRepository, logger);

export const makeGetUserByIdUseCase = (): GetUserByIdUseCase =>
  new GetUserByIdUseCase(userRepository, logger);

export const makeUpdateUserUseCase = (): UpdateUserUseCase =>
  new UpdateUserUseCase(userRepository, logger);

export const makeDeleteUserUseCase = (): DeleteUserUseCase =>
  new DeleteUserUseCase(userRepository, logger);

export const makeListActiveUsersUseCase = (): ListActiveUsersUseCase =>
  new ListActiveUsersUseCase(userRepository, logger);

export const makeGetStatsUseCase = (): GetStatsUseCase =>
  new GetStatsUseCase(userRepository, logger);

// ── Exported helpers (for testing / seeding) ──────────────────────────────────
export { idGenerator };
