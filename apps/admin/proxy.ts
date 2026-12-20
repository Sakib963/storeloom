import { NextResponse, type NextRequest } from 'next/server';
import { contentSecurityPolicy } from '../../next.base.mjs';

export function proxy(request: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString('base64');
  const policy = contentSecurityPolicy(nonce);

  // Next.js reads the nonce from the request's CSP header and puts it on its own scripts.
  const headers = new Headers(request.headers);
  headers.set('Content-Security-Policy', policy);

  const response = NextResponse.next({ request: { headers } });
  response.headers.set('Content-Security-Policy', policy);
  return response;
}

export const config = {
  // API calls and static files are not pages, so they need no nonce.
  matcher: '/((?!api/|_next/static|_next/image|favicon.ico).*)',
};
