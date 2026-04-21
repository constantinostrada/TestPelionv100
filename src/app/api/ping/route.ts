import { NextResponse } from 'next/server';

/**
 * Route Handler — /api/ping
 *
 * GET     /api/ping  → heartbeat { message: "pong", timestamp: <ISO> }
 * OPTIONS /api/ping  → CORS preflight
 *
 * CORS is enabled for the dev front-end at http://localhost:3000 so the
 * browser can call this endpoint across origins during local development.
 */

const ALLOWED_ORIGIN = 'http://localhost:3000';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': ALLOWED_ORIGIN,
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  Vary: 'Origin',
} as const;

export async function GET(): Promise<Response> {
  return NextResponse.json(
    {
      message: 'pong',
      timestamp: new Date().toISOString(),
    },
    {
      status: 200,
      headers: CORS_HEADERS,
    },
  );
}

export async function OPTIONS(): Promise<Response> {
  return new NextResponse(null, {
    status: 204,
    headers: CORS_HEADERS,
  });
}
