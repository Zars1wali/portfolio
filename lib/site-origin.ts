import type { NextRequest } from "next/server";

/**
 * The canonical origin known at build time: used for metadata, the sitemap,
 * robots.txt and structured data. Set NEXT_PUBLIC_SITE_URL on the VPS. On Vercel
 * this falls back to the project's public production domain. VERCEL_URL comes
 * last: it is the per-deployment address, which sits behind a Vercel login, so a
 * share image or canonical link built from it cannot be opened by anyone else.
 */
export function siteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const production = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (production) return `https://${production}`;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
}

/**
 * The externally visible origin of a request: correct both when Next.js is
 * reached directly in development and behind the Nginx reverse proxy.
 */
export function getSiteOrigin(request: NextRequest): string {
  const host =
    request.headers.get("x-forwarded-host") ??
    request.headers.get("host") ??
    request.nextUrl.host;
  const protocol =
    request.headers.get("x-forwarded-proto") ??
    request.nextUrl.protocol.replace(/:$/, "");

  return `${protocol}://${host}`;
}
