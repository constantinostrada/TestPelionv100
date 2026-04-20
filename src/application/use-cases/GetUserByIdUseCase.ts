import { UniqueId } from '@/domain/value-objects/UniqueId';
import { NotFoundException } from '@/domain/exceptions/NotFoundException';
import type { IUserRepository } from '@/domain/repositories/IUserRepository';
import type { UserDTO } from '../dtos/UserDTO';
import { UserMapper } from '../mappers/UserMapper';
import type { ILogger } from '../ports/ILogger';

export interface GetUserByIdDTO {
  id: string;
}

/**
 * Use Case — GetUserByIdUseCase
 *
 * Retrieves a single user by their unique identifier.
 * Throws NotFoundException if no user matches.
 */
export class GetUserByIdUseCase {
  constructor(
    private readonly userRepository: IUserRepository,
    private readonly logger: ILogger,
  ) {}

  async execute(dto: GetUserByIdDTO): Promise<UserDTO> {
    this.logger.info('GetUserByIdUseCase.execute', { userId: dto.id });

    const id = new UniqueId(dto.id);
    const user = await this.userRepository.findById(id);

    if (!user) {
      throw new NotFoundException('User', dto.id);
    }

    return UserMapper.toDTO(user);
  }
}
