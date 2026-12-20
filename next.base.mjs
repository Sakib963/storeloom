// Settings both Next.js apps share. Security headers are on from day 0 (D-035).

const isDev = process.env.NODE_ENV === 'development';

/** Headers that are the same on every page. The CSP is separate, because it differs per app. */
export const securityHeaders = [
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), geolocation=(), microphone=()' },
];

/**
 * Builds a Content-Security-Policy.
 * With a nonce, only scripts carrying it run. Without one the page can be pre-built and cached,
 * but Next.js's own inline scripts then need 'unsafe-inline'.
 * @param {string} [nonce]
 */
export function contentSecurityPolicy(nonce) {
  const scripts = nonce ? `'nonce-${nonce}' 'strict-dynamic'` : "'unsafe-inline'";
  // In development React needs eval for error stacks, and styles are injected without a nonce.
  const styles = nonce && !isDev ? `'nonce-${nonce}'` : "'unsafe-inline'";
  return [
    "default-src 'self'",
    `script-src 'self' ${scripts}${isDev ? " 'unsafe-eval'" : ''}`,
    `style-src 'self' ${styles}`,
    // Style attributes cannot carry a nonce, and they cannot run code.
    "style-src-attr 'unsafe-inline'",
    "img-src 'self' blob: data:",
    "font-src 'self'",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join('; ');
}

/** Sends /api through the app's own domain, so the refresh cookie stays first-party (D-021). */
export function apiRewrites() {
  const origin = process.env.API_ORIGIN;
  if (!origin && process.env.VERCEL) {
    throw new Error('API_ORIGIN is missing. Set it in the Vercel project settings.');
  }
  return [
    { source: '/api/:path*', destination: `${origin || 'http://localhost:4000'}/api/:path*` },
  ];
}
