/**
 * DTO — UpdateUserDTO
 *
 * Inbound data transfer object for the UpdateUserUseCase.
 * All fields are optional — only provided fields are updated.
 */
export interface UpdateUserDTO {
  id: string;
  name?: string;
  email?: string;
}
