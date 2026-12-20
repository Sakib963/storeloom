import { afterEach, describe, expect, it, vi } from 'vitest';
import config from './next.config';

afterEach(() => vi.unstubAllEnvs());

describe('storefront config', () => {
  it('sends a fixed CSP and the shared security headers on every page', async () => {
    const [rule] = (await config.headers?.()) ?? [];
    const headers = new Map(rule?.headers.map(({ key, value }) => [key, value]));

    expect(rule?.source).toBe('/:path*');
    expect(headers.get('X-Frame-Options')).toBe('DENY');
    expect(headers.get('Content-Security-Policy')).toContain("frame-ancestors 'none'");
    expect(headers.get('Content-Security-Policy')).not.toContain('nonce-');
    expect(headers.get('Content-Security-Policy')).not.toContain('unsafe-eval');
  });

  it('forwards /api to the API', async () => {
    vi.stubEnv('API_ORIGIN', 'https://api.example.com');
    expect(await config.rewrites?.()).toEqual([
      { source: '/api/:path*', destination: 'https://api.example.com/api/:path*' },
    ]);
  });

  it('refuses to build on Vercel without an API address', () => {
    vi.stubEnv('API_ORIGIN', '');
    vi.stubEnv('VERCEL', '1');
    expect(() => config.rewrites?.()).toThrow('API_ORIGIN is missing');
  });
});
