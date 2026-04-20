import { UniqueId } from '../../value-objects/UniqueId';
import { ValidationException } from '../../exceptions/ValidationException';

describe('UniqueId (Value Object)', () => {
  const VALID_UUID = 'f47ac10b-58cc-4372-a567-0e02b2c3d479';

  it('accepts a valid UUID v4', () => {
    const id = new UniqueId(VALID_UUID);
    expect(id.value).toBe(VALID_UUID);
  });

  it('rejects an empty string', () => {
    expect(() => new UniqueId('')).toThrow(ValidationException);
  });

  it('rejects a non-UUID string', () => {
    expect(() => new UniqueId('not-a-uuid')).toThrow(ValidationException);
  });

  it('toString returns the raw value', () => {
    const id = new UniqueId(VALID_UUID);
    expect(id.toString()).toBe(VALID_UUID);
  });

  it('equals returns true for the same UUID', () => {
    const a = new UniqueId(VALID_UUID);
    const b = new UniqueId(VALID_UUID);
    expect(a.equals(b)).toBe(true);
  });

  it('equals returns false for different UUIDs', () => {
    const a = new UniqueId(VALID_UUID);
    const b = new UniqueId('a1b2c3d4-e5f6-4789-abcd-ef0123456789');
    expect(a.equals(b)).toBe(false);
  });
});
