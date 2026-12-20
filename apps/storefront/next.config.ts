import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';
import { apiRewrites, contentSecurityPolicy, securityHeaders } from '../../next.base.mjs';

const config: NextConfig = {
  poweredByHeader: false,
  // `next dev` would add its own text to AGENTS.md, which we write ourselves (D-040, D-046).
  agentRules: false,
  // Upgrades go through our security gate, not through prompts to agents (D-033).
  experimental: { agentUpgrade: false },
  // Catalog pages are pre-built and cached, so their CSP is fixed instead of per request (D-035).
  headers: () =>
    Promise.resolve([
      {
        source: '/:path*',
        headers: [
          ...securityHeaders,
          { key: 'Content-Security-Policy', value: contentSecurityPolicy() },
        ],
      },
    ]),
  rewrites: () => Promise.resolve(apiRewrites()),
};

// Points next-intl at ./i18n/request.ts, where the locale and messages are chosen.
export default createNextIntlPlugin()(config);
