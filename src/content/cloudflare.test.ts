import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { PAGES, SITE_URL } from "./pages";

type WranglerConfig = {
  name?: string;
  compatibility_date?: string;
  assets?: {
    directory?: string;
    html_handling?: string;
    not_found_handling?: string;
  };
  previews?: Record<string, unknown>;
};

function parseJsonc(text: string): unknown {
  const withoutComments = text
    .replace(/^\s*\/\/.*$/gm, "")
    .replace(/\/\*[\s\S]*?\*\//g, "");
  return JSON.parse(withoutComments.replace(/,\s*([}\]])/g, "$1"));
}

const wrangler = parseJsonc(
  readFileSync(new URL("../../wrangler.jsonc", import.meta.url), "utf8"),
) as WranglerConfig;

type RedirectRule = {
  source: string;
  destination: string;
  status: number;
};

function parseRedirects(text: string): RedirectRule[] {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0 && !line.startsWith("#"))
    .map((line) => {
      const [source, destination, status = "302"] = line.split(/\s+/);
      return { source, destination, status: Number(status) };
    });
}

const redirects = parseRedirects(
  readFileSync(new URL("../../public/_redirects", import.meta.url), "utf8"),
);

const headers = readFileSync(
  new URL("../../public/_headers", import.meta.url),
  "utf8",
);

describe("Cloudflare Workers config", () => {
  it("defines strict first-party HTTP security headers in public/_headers (GDPR Art. 32)", () => {
    expect(headers).toContain("Content-Security-Policy:");
    expect(headers).toContain("default-src 'self'");
    expect(headers).toContain("connect-src 'self'");
    expect(headers).not.toMatch(/goatcounter|zgo\.at/i);
    expect(headers).toContain("base-uri 'none'");
    expect(headers).toContain(
      "Cross-Origin-Opener-Policy: same-origin-allow-popups",
    );
    expect(headers).toContain("Cross-Origin-Resource-Policy: same-origin");
    expect(headers).toContain(
      "/og.png\n  Cross-Origin-Resource-Policy: cross-origin",
    );
    expect(headers).toContain("Referrer-Policy:");
    expect(headers).toContain("Strict-Transport-Security:");
    expect(headers).toContain("X-Content-Type-Options: nosniff");
    expect(headers).toContain("X-Frame-Options: DENY");
    expect(headers).toContain("Permissions-Policy:");
  });
  it("serves the static export in out/ with clean URLs and a 404 page", () => {
    expect(wrangler.name).toBe("oxide-website");
    expect(wrangler.assets).toEqual({
      directory: "./out",
      html_handling: "drop-trailing-slash",
      not_found_handling: "404-page",
    });
  });

  it("declares an empty previews block for the per-PR wrangler preview builds", () => {
    expect(wrangler.previews).toEqual({});
  });

  it("targets getoxide.dev as the production SITE_URL", () => {
    expect(new URL(SITE_URL).host).toBe("getoxide.dev");
  });

  it("redirects /docs permanently to /docs/quick-start (ADR-0002)", () => {
    const docs = redirects.filter((r) => r.source === "/docs");
    expect(docs).toEqual([
      { source: "/docs", destination: "/docs/quick-start", status: 308 },
    ]);
  });

  it("every redirect lands on a page of the PAGES registry", () => {
    const paths = new Set<string>(Object.values(PAGES).map((p) => p.path));
    for (const r of redirects) {
      expect(paths.has(r.destination), r.destination).toBe(true);
    }
  });

  it("never shadows a published page with a redirect source", () => {
    const paths = new Set<string>(Object.values(PAGES).map((p) => p.path));
    for (const r of redirects) {
      // A redirect on a registered path would hide a page that exists.
      expect(paths.has(r.source), r.source).toBe(false);
    }
  });

  it("redirects trailing-slash variants of every redirected path so they do not 404", () => {
    const bySource = new Map(redirects.map((r) => [r.source, r]));
    for (const r of redirects) {
      if (r.source.endsWith("/")) continue;
      const slash = bySource.get(`${r.source}/`);
      expect(slash, `${r.source}/`).toEqual({
        source: `${r.source}/`,
        destination: r.destination,
        status: r.status,
      });
    }
  });
});
