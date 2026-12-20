import { NextRequest } from 'next/server';
import { describe, expect, it } from 'vitest';
import { proxy } from './proxy';

const policyFor = (request: NextRequest) =>
  proxy(request).headers.get('Content-Security-Policy') ?? '';

describe('admin CSP', () => {
  it('uses a new nonce for every request', () => {
    const first = policyFor(new NextRequest('http://localhost:3001/'));
    const second = policyFor(new NextRequest('http://localhost:3001/'));

    expect(first).toMatch(/script-src 'self' 'nonce-[^']+' 'strict-dynamic'/);
    expect(first).not.toBe(second);
  });

  it('never allows inline or eval scripts', () => {
    const scripts = policyFor(new NextRequest('http://localhost:3001/'))
      .split('; ')
      .find((rule) => rule.startsWith('script-src'));

    expect(scripts).not.toContain('unsafe');
  });

  it('replaces a CSP sent by the client', () => {
    const request = new NextRequest('http://localhost:3001/', {
      headers: { 'Content-Security-Policy': "script-src 'nonce-attacker'" },
    });
    expect(
      proxy(request).headers.get('x-middleware-request-content-security-policy'),
    ).not.toContain('attacker');
  });
});
