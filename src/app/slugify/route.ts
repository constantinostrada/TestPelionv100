import { NextResponse } from 'next/server';
import { slugify } from '@/application/services/SlugifyService';

/**
 * Interface — POST /slugify
 *
 * Public endpoint (no auth). Converts an arbitrary text into a URL slug.
 *
 * Request body: { text: string }   (text must be a string ≤ 500 chars)
 * Response 200: { slug: string }
 * Response 400: { error: string }  (invalid input)
 */
const MAX_TEXT_LENGTH = 500;

export async function POST(request: Request): Promise<NextResponse> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  if (!body || typeof body !== 'object') {
    return NextResponse.json({ error: 'Body must be a JSON object.' }, { status: 400 });
  }

  const { text } = body as { text?: unknown };

  if (typeof text !== 'string') {
    return NextResponse.json(
      { error: 'Field "text" is required and must be a string.' },
      { status: 400 },
    );
  }

  if (text.length > MAX_TEXT_LENGTH) {
    return NextResponse.json(
      { error: `Field "text" must not exceed ${MAX_TEXT_LENGTH} characters.` },
      { status: 400 },
    );
  }

  const slug = slugify(text);
  return NextResponse.json({ slug }, { status: 200 });
}
