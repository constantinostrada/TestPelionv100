/**
 * Port — ILogger
 *
 * Application-level logging abstraction.
 * Infrastructure wires in the real logger (e.g., pino, winston).
 * Domain never logs — only application and above.
 */
export interface ILogger {
  info(message: string, meta?: Record<string, unknown>): void;
  warn(message: string, meta?: Record<string, unknown>): void;
  error(message: string, meta?: Record<string, unknown>): void;
  debug(message: string, meta?: Record<string, unknown>): void;
}
