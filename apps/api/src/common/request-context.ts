import { randomUUID } from 'node:crypto';
import type { IncomingMessage, ServerResponse } from 'node:http';

/** Gives every response a request ID for support and logs, plus headers for a JSON-only API. */
export function requestContext(_: IncomingMessage, response: ServerResponse, next: () => void) {
  // Always our own ID: one sent by the client could forge log lines.
  response.setHeader('X-Request-Id', randomUUID());
  response.setHeader('X-Content-Type-Options', 'nosniff');
  response.setHeader('Content-Security-Policy', "default-src 'none'; frame-ancestors 'none'");
  response.setHeader('Cache-Control', 'no-store');
  next();
}
