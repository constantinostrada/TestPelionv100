import { UniqueId } from '@/domain/value-objects/UniqueId';
import { NotFoundException } from '@/domain/exceptions/NotFoundException';
import type { IUserRepository } from '@/domain/repositories/IUserRepository';
import type { ILogger } from '../ports/ILogger';

export interface DeleteUserDTO {
  id: string;
}

/**
 * Use Case — DeleteUserUseCase
 *
 * Permanently removes a user from the system.
 * Verifies the user exists before attempting deletion.
 */
export class DeleteUserUseCase {
  constructor(
    private readonly userRepository: IUserRepository,
    private readonly logger: ILogger,
  ) {}

  async execute(dto: DeleteUserDTO): Promise<void> {
    this.logger.info('DeleteUserUseCase.execute', { userId: dto.id });

    const id = new UniqueId(dto.id);
    const user = await this.userRepository.findById(id);

    if (!user) {
      throw new NotFoundException('User', dto.id);
    }

    await this.userRepository.delete(id);

    this.logger.info('User deleted successfully', { userId: dto.id });
  }
}
