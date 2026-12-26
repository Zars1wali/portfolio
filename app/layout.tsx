import type { Metadata, Viewport } from "next";
import { Geist_Mono, Mona_Sans } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import Header, { type NavProject } from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import { getAllProjects } from "@/lib/content";
import { profile } from "@/lib/profile";
import { siteUrl } from "@/lib/site-origin";

/* ─── Fonts: self-hosted by next/font, no request to Google from the browser ── */
const mona = Mona_Sans({
  variable: "--font-mona",
  subsets: ["latin"],
  display: "swap",
  axes: ["wdth"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

/* ─── Metadata ───────────────────────────────────────────────────────────── */
const title = `${profile.name}, ${profile.title}`;

export const metadata: Metadata = {
  title: {
    default: title,
    template: `%s | ${profile.name}`,
  },
  description: profile.summary,
  metadataBase: new URL(siteUrl()),
  alternates: { canonical: "/" },
  authors: [{ name: profile.name, url: profile.links.github }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: profile.name,
    title,
    description: profile.summary,
  },
  twitter: { card: "summary_large_image", title, description: profile.summary },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a0b0d",
  colorScheme: "dark",
};

/* ─── Structured data: tells search engines who this page is about ───────── */
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  worksFor: { "@type": "Organization", name: profile.employer },
  address: { "@type": "PostalAddress", addressLocality: "Abbottabad", addressCountry: "PK" },
  email: `mailto:${profile.email}`,
  url: siteUrl(),
  sameAs: [profile.links.github, profile.links.linkedin],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const navProjects: NavProject[] = getAllProjects().map((p) => ({
    slug: p.slug,
    title: p.title,
    tagline: p.tagline,
    tone: p.tone,
  }));

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${mona.variable} ${geistMono.variable}`}
    >
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header projects={navProjects} email={profile.email} />
        <main id="main">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          // Escaping "<" keeps a stray "</script>" in the data from closing the tag.
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {process.env.NODE_ENV === "production" &&
        process.env.NEXT_PUBLIC_UMAMI_URL &&
        process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID ? (
          <Script
            defer
            src={`${process.env.NEXT_PUBLIC_UMAMI_URL.replace(/\/$/, "")}/script.js`}
            data-website-id={process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID}
            strategy="afterInteractive"
          />
        ) : null}
        {/* Vercel serves its analytics script only on Vercel. Anywhere else it is a 404. */}
        {process.env.VERCEL ? <Analytics mode="production" /> : null}
      </body>
    </html>
  );
}
