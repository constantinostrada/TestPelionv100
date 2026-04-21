import { okResponse, errorResponse } from '@/interfaces/http/helpers/apiResponse';

/**
 * Route Handler — /api/ping
 *
 * GET /api/ping → health-check style endpoint returning a greeting and a timestamp.
 *
 * Thin controller: no business logic, no use case needed for a liveness probe.
 */

export async function GET(): Promise<Response> {
  try {
    return okResponse({
      message: 'pong',
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    return errorResponse(error);
  }
}
