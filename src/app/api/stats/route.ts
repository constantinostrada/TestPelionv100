import { makeGetStatsUseCase } from '@/infrastructure/container/container';
import { errorResponse, okResponse } from '@/interfaces/http/helpers/apiResponse';

/**
 * Route Handler — /api/stats
 *
 * GET /api/stats → aggregate user statistics
 *
 * Thin controller: call use case → serialize output.
 * No business logic lives here.
 */

export async function GET(): Promise<Response> {
  try {
    const getStats = makeGetStatsUseCase();
    const stats = await getStats.execute();
    return okResponse(stats);
  } catch (error) {
    return errorResponse(error);
  }
}
