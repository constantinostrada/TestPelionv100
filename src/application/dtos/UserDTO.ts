/**
 * DTO — UserDTO
 *
 * Outbound data transfer object returned by use cases.
 * Plain serialisable data — no domain types leak out.
 */
export interface UserDTO {
  id: string;
  name: string;
  email: string;
  isActive: boolean;
  createdAt: string; // ISO 8601
  updatedAt: string; // ISO 8601
}
