import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { COPY } from "@/content/copy";
import { GOOGLE_SITE_VERIFICATION } from "@/lib/verification";
import "../../content/oxide/brand/oxide-tokens.css";
import "../styles/tokens.css";
import "./globals.css";

// Budgets, Fonts: three variable Latin-subset WOFF2 files, self-hosted, with
// next/font's metric-matched fallback. Only Space Grotesk and Inter preload.
const heading = localFont({
  src: "../fonts/space-grotesk-latin-wght-normal.woff2",
  weight: "300 700",
  display: "swap",
  variable: "--site-face-heading",
  preload: true,
});
const body = localFont({
  src: "../fonts/inter-latin-wght-normal.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--site-face-body",
  preload: true,
});
const code = localFont({
  src: "../fonts/jetbrains-mono-latin-wght-normal.woff2",
  weight: "100 800",
  display: "swap",
  variable: "--site-face-code",
  preload: false,
});

export const viewport: Viewport = { colorScheme: "dark" };

const SPECULATION_RULES = JSON.stringify({
  prefetch: [
    {
      where: {
        and: [
          { href_matches: "/*" },
          { not: { href_matches: "/licenses/*" } },
          { not: { href_matches: "/*.txt" } },
          { not: { href_matches: "/*.xml" } },
        ],
      },
      eagerness: "moderate",
    },
  ],
});

// Search Console verification (omitted when unconfigured so placeholder tokens
// are never shipped in exported HTML). Share-card meta lives in `pageMetadata`,
// because Next replaces rather than merges a page's `openGraph`/`twitter`
// object over this layout's.
export const metadata: Metadata = {
  ...(GOOGLE_SITE_VERIFICATION
    ? { verification: { google: GOOGLE_SITE_VERIFICATION } }
    : {}),
  other: { "text-scale": "scale" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${heading.variable} ${body.variable} ${code.variable}`}
    >
      <body>
        <a className="skip-link" href="#main">
          {COPY.skipLink}
        </a>
        {/* Each page wraps itself in SiteFrame: header, main, footer. */}
        {children}
        <script
          type="speculationrules"
          dangerouslySetInnerHTML={{ __html: SPECULATION_RULES }}
        />
      </body>
    </html>
  );
}
