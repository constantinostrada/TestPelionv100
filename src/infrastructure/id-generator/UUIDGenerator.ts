import { randomUUID } from 'crypto';
import type { IIdGenerator } from '@/application/ports/IIdGenerator';

/**
 * Infrastructure — UUIDGenerator
 *
 * Generates UUID v4 strings using Node's built-in crypto module.
 * Satisfies the IIdGenerator port defined in the application layer.
 */
export class UUIDGenerator implements IIdGenerator {
  generate(): string {
    return randomUUID();
  }
}
