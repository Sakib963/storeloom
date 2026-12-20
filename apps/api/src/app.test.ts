import { Controller, Get, Module } from '@nestjs/common';
import { APP_FILTER, APP_GUARD } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { Test } from '@nestjs/testing';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from './app.js';
import { ErrorFilter } from './common/error.filter.js';
import { logLevels } from './common/log-levels.js';
import { PermissionGuard } from './common/permission.guard.js';
import { Public } from './common/public.decorator.js';
import { requestContext } from './common/request-context.js';

describe('the real app', () => {
  let app: NestExpressApplication;
  let url: string;

  beforeAll(async () => {
    app = await createApp();
    await app.listen(0);
    url = await app.getUrl();
  });
  afterAll(() => app.close());

  it('answers the health check without a token', async () => {
    const response = await fetch(`${url}/api/health`);
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ status: 'ok' });
    expect(response.headers.get('x-powered-by')).toBeNull();
    expect(response.headers.get('x-content-type-options')).toBe('nosniff');
  });

  it('ignores a request ID sent by the client', async () => {
    const response = await fetch(`${url}/api/health`, { headers: { 'X-Request-Id': 'forged' } });
    expect(response.headers.get('x-request-id')).toMatch(/^[0-9a-f-]{36}$/);
  });

  it('returns the shared error shape for an unknown route', async () => {
    const response = await fetch(`${url}/api/missing`);
    expect(response.status).toBe(404);
    expect(await response.json()).toEqual({
      code: 'NOT_FOUND',
      message: 'Cannot GET /api/missing',
      requestId: response.headers.get('x-request-id'),
    });
  });
});

describe('guard and error filter', () => {
  @Controller()
  class ProbeController {
    @Get('unmarked')
    unmarked() {
      return 'must never be reachable';
    }

    @Get('broken')
    @Public(true)
    broken() {
      throw new Error('password=hunter2');
    }
  }

  @Module({
    controllers: [ProbeController],
    providers: [
      { provide: APP_GUARD, useClass: PermissionGuard },
      { provide: APP_FILTER, useClass: ErrorFilter },
    ],
  })
  class ProbeModule {}

  let app: NestExpressApplication;
  let url: string;

  beforeAll(async () => {
    const testing = await Test.createTestingModule({ imports: [ProbeModule] }).compile();
    app = testing.createNestApplication<NestExpressApplication>({ logger: false });
    app.use(requestContext);
    await app.listen(0);
    url = await app.getUrl();
  });
  afterAll(() => app.close());

  it('refuses a route that nobody marked as public', async () => {
    const response = await fetch(`${url}/unmarked`);
    expect(response.status).toBe(401);
    expect(await response.json()).toMatchObject({ code: 'UNAUTHORIZED' });
  });

  it('hides the details of an unexpected error', async () => {
    const response = await fetch(`${url}/broken`);
    const body = await response.text();
    expect(response.status).toBe(500);
    expect(body).not.toContain('hunter2');
    expect(JSON.parse(body)).toMatchObject({ code: 'INTERNAL_SERVER_ERROR' });
  });
});

describe('logLevels', () => {
  it('defaults to info and refuses unknown names', () => {
    expect(logLevels()).toEqual(['fatal', 'error', 'warn', 'log']);
    expect(() => logLevels('loud')).toThrow('LOG_LEVEL must be one of');
  });
});
