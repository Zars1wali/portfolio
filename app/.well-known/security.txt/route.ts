import type { NextRequest } from "next/server";
import { profile } from "@/lib/profile";
import { getSiteOrigin } from "@/lib/site-origin";

const SIX_MONTHS_MS = 182 * 24 * 60 * 60 * 1000;

export function GET(request: NextRequest) {
  const origin = getSiteOrigin(request);
  // RFC 9116 wants an expiry no more than a year out. A rolling six months
  // means the file can never be served stale.
  const expires = new Date(Date.now() + SIX_MONTHS_MS).toISOString();
  const body = [
    `Contact: mailto:${profile.email}`,
    "Preferred-Languages: en",
    `Canonical: ${origin}/.well-known/security.txt`,
    `Expires: ${expires}`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
