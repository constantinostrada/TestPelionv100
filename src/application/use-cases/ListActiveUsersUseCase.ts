import type { IUserRepository } from '@/domain/repositories/IUserRepository';
import type { UserDTO } from '../dtos/UserDTO';
import { UserMapper } from '../mappers/UserMapper';
import type { ILogger } from '../ports/ILogger';

/**
 * Use Case — ListActiveUsersUseCase
 *
 * Returns all currently active users as a list of DTOs.
 */
export class ListActiveUsersUseCase {
  constructor(
    private readonly userRepository: IUserRepository,
    private readonly logger: ILogger,
  ) {}

  async execute(): Promise<UserDTO[]> {
    this.logger.info('ListActiveUsersUseCase.execute');

    const users = await this.userRepository.findAllActive();

    return UserMapper.toDTOList(users);
  }
}
