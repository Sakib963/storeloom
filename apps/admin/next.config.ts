import type { NextConfig } from 'next';
import { apiRewrites, securityHeaders } from '../../next.base.mjs';

const config: NextConfig = {
  poweredByHeader: false,
  // `next dev` would add its own text to AGENTS.md, which we write ourselves (D-040, D-046).
  agentRules: false,
  // Upgrades go through our security gate, not through prompts to agents (D-033).
  experimental: { agentUpgrade: false },
  // The CSP is missing here on purpose: proxy.ts sets it with a new nonce per request (D-035).
  headers: () => Promise.resolve([{ source: '/:path*', headers: securityHeaders }]),
  rewrites: () => Promise.resolve(apiRewrites()),
};

export default config;
