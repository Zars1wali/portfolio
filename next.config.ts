import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

/**
 * The self-hosted analytics script is the one third-party origin the page may
 * load from. It is added to the policy only when it is configured, so the
 * policy never allows an origin the site does not use.
 */
function analyticsOrigin(): string | null {
  const url = process.env.NEXT_PUBLIC_UMAMI_URL;
  if (!url) return null;
  try {
    return new URL(url).origin;
  } catch {
    return null;
  }
}

const umami = analyticsOrigin();
const scriptExtra = ["https://va.vercel-scripts.com", umami].filter(Boolean).join(" ");

const nextConfig: NextConfig = {
  // Standalone output for Docker self-hosting (per AGENTS.md).
  // Disabled on Vercel, whose build handles its own packaging.
  output: process.env.VERCEL ? undefined : "standalone",
  // Do not disclose the framework in response headers.
  poweredByHeader: false,
  // Keep browser source maps out of production static assets.
  productionBrowserSourceMaps: false,

  images: {
    formats: ["image/avif", "image/webp"],
  },

  // The Rabta AI page used to live at a misspelled address. Old links keep working.
  async redirects() {
    return [
      { source: "/projects/rabita-ai", destination: "/projects/rabta-ai", permanent: true },
    ];
  },

  // Security headers: non-negotiable for this site (AGENTS.md, Security).
  async headers() {
    const headers = [
      {
        key: "Content-Security-Policy",
        value: [
          "default-src 'self'",
          // next/font serves the font files from this origin.
          "font-src 'self' data:",
          // Next.js needs inline styles in both development and production.
          "style-src 'self' 'unsafe-inline'",
          // React's development mode needs eval for call stacks. Production does not get it.
          isDev
            ? "script-src 'self' 'unsafe-inline' 'unsafe-eval'"
            : `script-src 'self' 'unsafe-inline' ${scriptExtra}`,
          "img-src 'self' data: blob:",
          "media-src 'self'",
          `connect-src 'self' ${scriptExtra}`,
          "frame-src 'self'",
          "object-src 'none'",
          "frame-ancestors 'self'",
          "base-uri 'self'",
          "form-action 'self'",
          "upgrade-insecure-requests",
        ].join("; "),
      },
      { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains; preload" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      {
        key: "Permissions-Policy",
        value: "camera=(), microphone=(), geolocation=()",
      },
    ];

    return [
      {
        // Every page and API route. The PDF gets its own headers below.
        source: "/((?!resume\\.pdf).*)",
        headers,
      },
      {
        source: "/resume.pdf",
        headers: [
          { key: "Content-Type", value: "application/pdf" },
          { key: "Content-Disposition", value: 'inline; filename="Umer_Wali_CV.pdf"' },
          { key: "X-Content-Type-Options", value: "nosniff" },
        ],
      },
    ];
  },
};

export default nextConfig;
