/**
 * Application Service — SlugifyService
 *
 * Pure utility that converts arbitrary text into a URL-friendly slug.
 *
 * Rules:
 * - Lowercase
 * - Replace spaces and separators (_, -, ., ,, /) with a single hyphen
 * - Strip accents/diacritics (e.g. "Café" → "cafe")
 * - Remove any char that is not [a-z0-9-]
 * - Collapse consecutive hyphens into one
 * - Trim leading/trailing hyphens
 * - Max length 80 chars (truncate without cutting a "word" in half)
 */

const MAX_LENGTH = 80;
const SEPARATORS_REGEX = /[\s_\-.,/]+/g;

export function slugify(input: string): string {
  if (typeof input !== 'string' || input.length === 0) {
    return '';
  }

  // 1. Lowercase
  let result = input.toLowerCase();

  // 2. Strip diacritics using Unicode normalization
  result = result.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  // 3. Replace separators with a single hyphen
  result = result.replace(SEPARATORS_REGEX, '-');

  // 4. Remove any char that is not [a-z0-9-]
  result = result.replace(/[^a-z0-9-]/g, '');

  // 5. Collapse multiple consecutive hyphens into one
  result = result.replace(/-+/g, '-');

  // 6. Trim leading/trailing hyphens
  result = result.replace(/^-+|-+$/g, '');

  // 7. Truncate to MAX_LENGTH without splitting a word
  if (result.length > MAX_LENGTH) {
    const truncated = result.slice(0, MAX_LENGTH);
    const lastHyphen = truncated.lastIndexOf('-');
    if (lastHyphen > 0) {
      result = truncated.slice(0, lastHyphen);
    } else {
      result = truncated;
    }
    // Re-trim in case truncation left trailing hyphens
    result = result.replace(/^-+|-+$/g, '');
  }

  return result;
}
