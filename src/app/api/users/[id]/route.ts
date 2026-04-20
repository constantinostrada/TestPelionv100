import { NextRequest } from 'next/server';
import {
  makeGetUserByIdUseCase,
  makeUpdateUserUseCase,
  makeDeleteUserUseCase,
} from '@/infrastructure/container/container';
import {
  errorResponse,
  noContentResponse,
  okResponse,
} from '@/interfaces/http/helpers/apiResponse';

type RouteContext = { params: { id: string } };

/**
 * Route Handler — /api/users/[id]
 *
 * GET    /api/users/:id  → retrieve a user by ID
 * PATCH  /api/users/:id  → update a user's name and/or email
 * DELETE /api/users/:id  → delete a user
 */

export async function GET(
  _request: NextRequest,
  { params }: RouteContext,
): Promise<Response> {
  try {
    const getUserById = makeGetUserByIdUseCase();
    const user = await getUserById.execute({ id: params.id });
    return okResponse(user);
  } catch (error) {
    return errorResponse(error);
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: RouteContext,
): Promise<Response> {
  try {
    const body = (await request.json()) as Record<string, unknown>;

    const updateUser = makeUpdateUserUseCase();
    const user = await updateUser.execute({
      id: params.id,
      name: typeof body.name === 'string' ? body.name : undefined,
      email: typeof body.email === 'string' ? body.email : undefined,
    });

    return okResponse(user);
  } catch (error) {
    return errorResponse(error);
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: RouteContext,
): Promise<Response> {
  try {
    const deleteUser = makeDeleteUserUseCase();
    await deleteUser.execute({ id: params.id });
    return noContentResponse();
  } catch (error) {
    return errorResponse(error);
  }
}
