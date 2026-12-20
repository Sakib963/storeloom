import type { LogLevel } from '@nestjs/common';

const names: Record<string, LogLevel[]> = {
  error: ['fatal', 'error'],
  warn: ['fatal', 'error', 'warn'],
  info: ['fatal', 'error', 'warn', 'log'],
  debug: ['fatal', 'error', 'warn', 'log', 'debug'],
};

/** Turns LOG_LEVEL into NestJS levels. A typo stops the start instead of hiding logs. */
export function logLevels(level = 'info'): LogLevel[] {
  const levels = names[level];
  if (!levels) throw new Error(`LOG_LEVEL must be one of: ${Object.keys(names).join(', ')}`);
  return levels;
}
