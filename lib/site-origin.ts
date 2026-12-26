import type { NextRequest } from "next/server";

/**
 * The canonical origin known at build time: used for metadata, the sitemap,
 * robots.txt and structured data. Set NEXT_PUBLIC_SITE_URL on the VPS; Vercel
 * falls back to its own deployment URL.
 */
export function siteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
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
