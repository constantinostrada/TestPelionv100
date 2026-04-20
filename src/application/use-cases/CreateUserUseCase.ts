import { User } from '@/domain/entities/User';
import { Email } from '@/domain/value-objects/Email';
import { UniqueId } from '@/domain/value-objects/UniqueId';
import { UserName } from '@/domain/value-objects/UserName';
import { UserUniquenessService } from '@/domain/services/UserUniquenessService';
import type { IUserRepository } from '@/domain/repositories/IUserRepository';
import type { CreateUserDTO } from '../dtos/CreateUserDTO';
import type { UserDTO } from '../dtos/UserDTO';
import { UserMapper } from '../mappers/UserMapper';
import type { ILogger } from '../ports/ILogger';

/**
 * Use Case — CreateUserUseCase
 *
 * Registers a new user in the system.
 * Delegates uniqueness enforcement to the domain service.
 * Returns a DTO — never a raw domain entity.
 */
export class CreateUserUseCase {
  private readonly uniquenessService: UserUniquenessService;

  constructor(
    private readonly userRepository: IUserRepository,
    private readonly logger: ILogger,
  ) {
    this.uniquenessService = new UserUniquenessService(userRepository);
  }

  async execute(dto: CreateUserDTO): Promise<UserDTO> {
    this.logger.info('CreateUserUseCase.execute', { email: dto.email });

    const id = new UniqueId(dto.id);
    const name = new UserName(dto.name);
    const email = new Email(dto.email);

    await this.uniquenessService.assertEmailIsUnique(email);

    const user = new User({ id, name, email });

    await this.userRepository.save(user);

    this.logger.info('User created successfully', { userId: user.id.value });

    return UserMapper.toDTO(user);
  }
}
