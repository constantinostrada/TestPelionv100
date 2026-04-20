/**
 * @jest-environment node
 */
import { POST } from '../route';

function makeRequest(body: unknown, { raw = false }: { raw?: boolean } = {}): Request {
  return new Request('http://localhost:3011/slugify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: raw ? (body as string) : JSON.stringify(body),
  });
}

describe('POST /slugify', () => {
  it('returns 200 with the generated slug', async () => {
    const res = await POST(makeRequest({ text: 'Hello World' }));
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json).toEqual({ slug: 'hello-world' });
  });

  it('returns 200 and empty slug for empty text', async () => {
    const res = await POST(makeRequest({ text: '' }));
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json).toEqual({ slug: '' });
  });

  it('returns 400 when text is not a string', async () => {
    const res = await POST(makeRequest({ text: 123 }));
    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json.error).toBeDefined();
  });

  it('returns 400 when text is missing', async () => {
    const res = await POST(makeRequest({}));
    expect(res.status).toBe(400);
  });

  it('returns 400 when text exceeds 500 chars', async () => {
    const res = await POST(makeRequest({ text: 'a'.repeat(501) }));
    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json.error).toBeDefined();
  });

  it('accepts exactly 500 chars', async () => {
    const res = await POST(makeRequest({ text: 'a'.repeat(500) }));
    expect(res.status).toBe(200);
  });

  it('returns 400 for invalid JSON', async () => {
    const res = await POST(makeRequest('not-json', { raw: true }));
    expect(res.status).toBe(400);
  });
});
