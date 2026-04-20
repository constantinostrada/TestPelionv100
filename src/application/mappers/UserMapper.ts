import type { User } from '@/domain/entities/User';
import type { UserDTO } from '../dtos/UserDTO';

/**
 * Mapper — UserMapper
 *
 * Converts between domain entities and DTOs.
 * Ensures domain types never leak into the interfaces layer.
 */
export class UserMapper {
  static toDTO(user: User): UserDTO {
    return {
      id: user.id.value,
      name: user.name.value,
      email: user.email.value,
      isActive: user.isActive,
      createdAt: user.createdAt.toISOString(),
      updatedAt: user.updatedAt.toISOString(),
    };
  }

  static toDTOList(users: User[]): UserDTO[] {
    return users.map(UserMapper.toDTO);
  }
}
