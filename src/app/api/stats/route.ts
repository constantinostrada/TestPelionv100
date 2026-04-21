import { NextResponse } from 'next/server';

/**
 * Route Handler — /api/stats
 *
 * GET /api/stats → returns runtime statistics about the Node.js process.
 *
 * Response shape (HTTP 200):
 *   {
 *     uptime_seconds: <int>,
 *     node_version:   <string>,  // e.g. "v20.14.0"
 *     memory_mb:      <int>      // resident set size in megabytes
 *   }
 */

interface StatsResponse {
  uptime_seconds: number;
  node_version: string;
  memory_mb: number;
}

export async function GET(): Promise<Response> {
  const payload: StatsResponse = {
    uptime_seconds: Math.round(process.uptime()),
    node_version: process.version,
    memory_mb: Math.round(process.memoryUsage().rss / 1024 / 1024),
  };

  return NextResponse.json(payload, { status: 200 });
}
