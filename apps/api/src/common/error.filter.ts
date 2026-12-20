import {
  type ArgumentsHost,
  Catch,
  type ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { HttpAdapterHost } from '@nestjs/core';
import type { ServerResponse } from 'node:http';

/** Every error leaves the API as { code, message, requestId }, never with a stack trace. */
@Catch()
export class ErrorFilter implements ExceptionFilter {
  private readonly logger = new Logger(ErrorFilter.name);

  constructor(private readonly adapterHost: HttpAdapterHost) {}

  catch(error: unknown, host: ArgumentsHost): void {
    const response = host.switchToHttp().getResponse<ServerResponse>();
    const requestId = String(response.getHeader('X-Request-Id'));
    const status: number = error instanceof HttpException ? error.getStatus() : 500;
    const isServerError = status >= 500;

    if (isServerError) {
      this.logger.error({ requestId, stack: error instanceof Error ? error.stack : undefined });
    }

    this.adapterHost.httpAdapter.reply(
      response,
      {
        code: HttpStatus[status] ?? 'ERROR',
        // The text of an unexpected error can hold internal details, so only the log gets it.
        message:
          error instanceof HttpException && !isServerError
            ? error.message
            : 'Something went wrong. Please try again.',
        requestId,
      },
      status,
    );
  }
}
