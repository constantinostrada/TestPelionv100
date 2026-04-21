/**
 * DTO — StatsDTO
 *
 * Outbound data transfer object describing aggregate user statistics.
 * Plain serialisable data — no domain types leak out.
 */
export interface StatsDTO {
  totalUsers: number;
  activeUsers: number;
  inactiveUsers: number;
}
