import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';
import type { NextRequest } from 'next/server';

const handleRequest = createMiddleware(routing);

export function proxy(request: NextRequest) {
  return handleRequest(request);
}

export const config = {
  // Match all pathnames except for:
  // - api (API routes)
  // - _next (static files and image optimization files)
  // - any path with a file extension, i.e. files served as-is from public/
  //   (favicon.ico, icon.png, sitemap.xml, robots.txt, llms.txt, llms-full.txt, images/*, ...)
  matcher: ['/((?!api|_next|images|.*\\..*).*)']
};

