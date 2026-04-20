import { NextRequest } from 'next/server';
import {
  makeCreateUserUseCase,
  makeListActiveUsersUseCase,
  idGenerator,
} from '@/infrastructure/container/container';
import {
  createdResponse,
  errorResponse,
  okResponse,
} from '@/interfaces/http/helpers/apiResponse';

/**
 * Route Handler — /api/users
 *
 * GET  /api/users   → list all active users
 * POST /api/users   → create a new user
 *
 * Thin controller: validate input → call use case → serialize output.
 * No business logic lives here.
 */

export async function GET(): Promise<Response> {
  try {
    const listActiveUsers = makeListActiveUsersUseCase();
    const users = await listActiveUsers.execute();
    return okResponse(users);
  } catch (error) {
    return errorResponse(error);
  }
}

export async function POST(request: NextRequest): Promise<Response> {
  try {
    const body = (await request.json()) as Record<string, unknown>;

    const name = body.name;
    const email = body.email;

    if (typeof name !== 'string' || name.trim() === '') {
      return errorResponse(new Error('Field "name" is required and must be a non-empty string.'));
    }
    if (typeof email !== 'string' || email.trim() === '') {
      return errorResponse(new Error('Field "email" is required and must be a non-empty string.'));
    }

    const createUser = makeCreateUserUseCase();
    const user = await createUser.execute({
      id: idGenerator.generate(),
      name,
      email,
    });

    return createdResponse(user);
  } catch (error) {
    return errorResponse(error);
  }
}
