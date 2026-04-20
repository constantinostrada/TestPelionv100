import { slugify } from '../SlugifyService';

describe('slugify', () => {
  it('converts "Hello World" → "hello-world"', () => {
    expect(slugify('Hello World')).toBe('hello-world');
  });

  it('handles accents, separators and punctuation', () => {
    expect(slugify('  Café con_leche!!  ')).toBe('cafe-con-leche');
  });

  it('strips diacritics from uppercase accented chars', () => {
    expect(slugify('ÁÉÍÓÚ ñ')).toBe('aeiou-n');
  });

  it('trims leading and trailing hyphens', () => {
    expect(slugify('---abc---')).toBe('abc');
  });

  it('returns empty string for empty input', () => {
    expect(slugify('')).toBe('');
  });

  it('returns empty string for non-string input', () => {
    // @ts-expect-error — testing runtime behaviour
    expect(slugify(undefined)).toBe('');
    // @ts-expect-error — testing runtime behaviour
    expect(slugify(null)).toBe('');
  });

  it('collapses multiple consecutive separators into one hyphen', () => {
    expect(slugify('foo___bar---baz...qux')).toBe('foo-bar-baz-qux');
  });

  it('replaces slashes, commas, dots and underscores', () => {
    expect(slugify('a/b,c.d_e')).toBe('a-b-c-d-e');
  });

  it('removes characters outside [a-z0-9-]', () => {
    expect(slugify('hello!@#$%^&*()world')).toBe('helloworld');
  });

  it('truncates to 80 chars respecting word boundaries', () => {
    const input = Array.from({ length: 10 }, (_, i) => `wordabcd${i}`).join(' ');
    const result = slugify(input);
    expect(result.length).toBeLessThanOrEqual(80);
    expect(result.endsWith('-')).toBe(false);
    const originalWords = input.toLowerCase().split(' ');
    for (const segment of result.split('-')) {
      expect(originalWords).toContain(segment);
    }
  });

  it('truncates a single long word cleanly when no hyphen is present', () => {
    const input = 'a'.repeat(100);
    const result = slugify(input);
    expect(result.length).toBe(80);
    expect(result).toBe('a'.repeat(80));
  });

  it('handles already-slug input unchanged', () => {
    expect(slugify('already-a-slug')).toBe('already-a-slug');
  });

  it('handles mixed case with numbers', () => {
    expect(slugify('Product 123 Name')).toBe('product-123-name');
  });
});
