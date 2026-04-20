import { NextResponse } from 'next/server';
import { ValidationException } from '@/domain/exceptions/ValidationException';
import { NotFoundException } from '@/domain/exceptions/NotFoundException';
import { DomainException } from '@/domain/exceptions/DomainException';

/**
 * Helper — apiResponse
 *
 * Centralises HTTP response construction and error-to-status-code mapping.
 * Controllers stay thin by delegating serialisation here.
 */

export function okResponse<T>(data: T, status = 200): NextResponse {
  return NextResponse.json({ success: true, data }, { status });
}

export function createdResponse<T>(data: T): NextResponse {
  return NextResponse.json({ success: true, data }, { status: 201 });
}

export function noContentResponse(): NextResponse {
  return new NextResponse(null, { status: 204 });
}

export function errorResponse(error: unknown): NextResponse {
  if (error instanceof NotFoundException) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 404 },
    );
  }

  if (error instanceof ValidationException) {
    return NextResponse.json(
      { success: false, error: error.message, field: error.field },
      { status: 422 },
    );
  }

  if (error instanceof DomainException) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 400 },
    );
  }

  // Unknown / unexpected error — do not leak internals
  return NextResponse.json(
    { success: false, error: 'An unexpected error occurred.' },
    { status: 500 },
  );
}
