import { UniqueId } from '@/domain/value-objects/UniqueId';
import { Email } from '@/domain/value-objects/Email';
import { UserName } from '@/domain/value-objects/UserName';
import { NotFoundException } from '@/domain/exceptions/NotFoundException';
import type { IUserRepository } from '@/domain/repositories/IUserRepository';
import type { UpdateUserDTO } from '../dtos/UpdateUserDTO';
import type { UserDTO } from '../dtos/UserDTO';
import { UserMapper } from '../mappers/UserMapper';
import type { ILogger } from '../ports/ILogger';

/**
 * Use Case — UpdateUserUseCase
 *
 * Updates an existing user's name and/or email.
 * Delegates mutation to the entity to preserve invariants.
 */
export class UpdateUserUseCase {
  constructor(
    private readonly userRepository: IUserRepository,
    private readonly logger: ILogger,
  ) {}

  async execute(dto: UpdateUserDTO): Promise<UserDTO> {
    this.logger.info('UpdateUserUseCase.execute', { userId: dto.id });

    const id = new UniqueId(dto.id);
    const user = await this.userRepository.findById(id);

    if (!user) {
      throw new NotFoundException('User', dto.id);
    }

    if (dto.name !== undefined) {
      user.rename(new UserName(dto.name));
    }

    if (dto.email !== undefined) {
      user.changeEmail(new Email(dto.email));
    }

    await this.userRepository.save(user);

    this.logger.info('User updated successfully', { userId: user.id.value });

    return UserMapper.toDTO(user);
  }
}
