/**
 * DTO — CreateUserDTO
 *
 * Inbound data transfer object for the CreateUserUseCase.
 * Raw strings — validation and construction of Value Objects
 * happen inside the use case / domain layer.
 */
export interface CreateUserDTO {
  id: string;
  name: string;
  email: string;
}
