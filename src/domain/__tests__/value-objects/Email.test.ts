import { Email } from '../../value-objects/Email';
import { ValidationException } from '../../exceptions/ValidationException';

describe('Email (Value Object)', () => {
  describe('valid emails', () => {
    it('accepts a standard email address', () => {
      const email = new Email('user@example.com');
      expect(email.value).toBe('user@example.com');
    });

    it('normalizes to lowercase', () => {
      const email = new Email('User@EXAMPLE.COM');
      expect(email.value).toBe('user@example.com');
    });

    it('trims whitespace', () => {
      const email = new Email('  hello@world.io  ');
      expect(email.value).toBe('hello@world.io');
    });
  });

  describe('invalid emails', () => {
    it.each([
      ['', 'empty string'],
      ['   ', 'whitespace only'],
      ['notanemail', 'no @ sign'],
      ['missing@', 'no domain'],
      ['@nodomain.com', 'no local part'],
    ])('rejects "%s" (%s)', (value) => {
      expect(() => new Email(value)).toThrow(ValidationException);
    });
  });

  describe('equality', () => {
    it('two emails with the same address are equal', () => {
      const a = new Email('test@test.com');
      const b = new Email('test@test.com');
      expect(a.equals(b)).toBe(true);
    });

    it('emails with different addresses are not equal', () => {
      const a = new Email('a@test.com');
      const b = new Email('b@test.com');
      expect(a.equals(b)).toBe(false);
    });
  });
});
