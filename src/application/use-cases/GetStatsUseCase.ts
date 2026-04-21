import type { IUserRepository } from '@/domain/repositories/IUserRepository';
import type { StatsDTO } from '../dtos/StatsDTO';
import type { ILogger } from '../ports/ILogger';

/**
 * Use Case — GetStatsUseCase
 *
 * Returns aggregate statistics about users in the system:
 * total count, active count, and inactive count.
 */
export class GetStatsUseCase {
  constructor(
    private readonly userRepository: IUserRepository,
    private readonly logger: ILogger,
  ) {}

  async execute(): Promise<StatsDTO> {
    this.logger.info('GetStatsUseCase.execute');

    const activeUsers = await this.userRepository.findAllActive();
    const activeCount = activeUsers.length;
    const totalCount = await this.userRepository.countAll();

    return {
      totalUsers: totalCount,
      activeUsers: activeCount,
      inactiveUsers: totalCount - activeCount,
    };
  }
}
