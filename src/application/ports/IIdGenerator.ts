/**
 * Port — IIdGenerator
 *
 * Application-level abstraction for generating unique identifiers.
 * Infrastructure provides the concrete implementation (e.g., uuid library).
 */
export interface IIdGenerator {
  generate(): string;
}
