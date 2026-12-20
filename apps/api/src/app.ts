import 'reflect-metadata';
import { ConsoleLogger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './app.module.js';
import { logLevels } from './common/log-levels.js';
import { requestContext } from './common/request-context.js';

/** Builds the app without listening, so tests run the same setup as production. */
export async function createApp(): Promise<NestExpressApplication> {
  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    logger: new ConsoleLogger({ json: true, logLevels: logLevels(process.env.LOG_LEVEL) }),
  });
  app.disable('x-powered-by');
  app.use(requestContext);
  // Same path as in the Next.js rewrites, so the refresh cookie's path matches on both sides.
  app.setGlobalPrefix('api');
  app.enableShutdownHooks();
  return app;
}
