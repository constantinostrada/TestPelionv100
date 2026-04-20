import type { ILogger } from '@/application/ports/ILogger';

/**
 * Infrastructure — ConsoleLogger
 *
 * Simple console-based implementation of ILogger.
 * In production, swap this for a structured logger (e.g., pino, winston)
 * without touching any application or domain code.
 */
export class ConsoleLogger implements ILogger {
  private readonly context: string;

  constructor(context = 'App') {
    this.context = context;
  }

  info(message: string, meta?: Record<string, unknown>): void {
    this.log('INFO', message, meta);
  }

  warn(message: string, meta?: Record<string, unknown>): void {
    this.log('WARN', message, meta);
  }

  error(message: string, meta?: Record<string, unknown>): void {
    this.log('ERROR', message, meta);
  }

  debug(message: string, meta?: Record<string, unknown>): void {
    if (process.env.NODE_ENV === 'development') {
      this.log('DEBUG', message, meta);
    }
  }

  private log(level: string, message: string, meta?: Record<string, unknown>): void {
    const timestamp = new Date().toISOString();
    const base = `[${timestamp}] [${level}] [${this.context}] ${message}`;
    if (meta && Object.keys(meta).length > 0) {
      // eslint-disable-next-line no-console
      console.log(base, meta);
    } else {
      // eslint-disable-next-line no-console
      console.log(base);
    }
  }
}
