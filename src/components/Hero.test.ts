import { createElement, type ReactElement } from "react";
import { renderToReadableStream } from "react-dom/server";
import { describe, expect, it } from "vitest";
import releases from "../../e2e/fixtures/releases.json";
import type { CaptureManifest } from "@/lib/captures";
import { SNAPSHOT, type Snapshot } from "@/lib/snapshot";
import { PAUSED_KEY } from "@/lib/hero-shader";
import { Hero } from "./Hero";

const manifest: CaptureManifest = {
  hero: {
    kind: "image",
    width: 2880,
    height: 1800,
    widths: [640, 960, 1280, 1920, 2560],
  },
};

async function renderHtml(element: ReactElement): Promise<string> {
  const stream = await renderToReadableStream(element);
  await stream.allReady;
  return new Response(stream).text();
}

const render = (
  key: keyof typeof releases | null = "stable",
  m: CaptureManifest = manifest,
) =>
  renderHtml(
    createElement(Hero, {
      manifest: m,
      snapshot: key
        ? {
            ...SNAPSHOT,
            release: releases[key] as Snapshot["release"],
          }
        : SNAPSHOT,
    }),
  );
const text = (html: string) =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

describe("Hero", () => {
  it("has the frozen H1 and subheadline, the H1 first", async () => {
    const html = await render();
    expect(text(html.match(/<h1[^>]*>(.*?)<\/h1>/)![1])).toBe(
      "The complete desktop app for agentic coding.",
    );
    expect(text(html)).toContain(
      "Open a folder, run as many clean shells as you like, and keep code, issues and pull requests at hand.",
    );
    expect(html.indexOf("<h1")).toBeLessThan(html.indexOf("Open a folder"));
  });

  it("shows the mark above the H1, decorative", async () => {
    const html = await render();
    const mark = html.indexOf("<svg");
    expect(mark).toBeGreaterThan(-1);
    expect(mark).toBeLessThan(html.indexOf("<h1"));
    expect(html).toContain('width="120"');
  });

  it("has the locked buttons", async () => {
    const html = await render();
    const buttons = [
      ...html.matchAll(/<a [^>]*href="([^"]+)"[^>]*>(.*?)<\/a>/g),
    ]
      .map(([, href, inner]) => ({ href, text: text(inner) }))
      .filter((l) => !l.href.startsWith("/docs/concepts"));
    expect(buttons).toEqual([
      { href: "/download", text: "Download Oxide" },
      { href: "https://github.com/getoxide/oxide", text: "View on GitHub" },
    ]);
    expect(html).not.toContain("data-goatcounter");
  });

  it("reads Get Oxide while there is no release at all", async () => {
    const html = await render("none");
    expect(text(html)).toContain("Get Oxide");
    expect(text(html)).not.toContain("Download Oxide");
  });

  it("states the platforms from the Snapshot, then Pre-release", async () => {
    expect(text(await render())).toContain(
      "macOS on Apple Silicon, Windows (x64, arm64) and Linux (x64, arm64) · Pre-release",
    );
  });

  it("rises the hero capture over the hero, not lazy", async () => {
    const html = await render();
    expect(html).toContain("<picture>");
    expect(html).not.toContain('loading="lazy"');
  });

  it("scopes the hero capture to wide screens, blank on a phone", async () => {
    const html = await render();
    const sources = [...html.matchAll(/<source [^>]*>/g)].map(([s]) => s);
    expect(
      sources
        .slice(0, 2)
        .every((s) => s.includes('media="(min-width: 861px)"')),
    ).toBe(true);
    expect(sources.at(-1)).toContain('srcSet="data:image/gif');
    expect(sources.at(-1)).not.toContain("media=");
    expect(html).toMatch(
      /<link rel="preload"[^>]*media="\(min-width: 861px\)"/,
    );
  });

  it("renders no frame when the hero slot has no source", async () => {
    const html = await render("stable", {});
    expect(html).not.toContain("<picture");
    expect(html).not.toContain("<img");
  });

  it("paints the static gradient first, with the shader canvas over it", async () => {
    const html = await render();
    expect(html.indexOf("gradient")).toBeGreaterThan(-1);
    expect(html.indexOf("<canvas")).toBeGreaterThan(html.indexOf("gradient"));
    expect(html).toMatch(/<canvas[^>]*aria-hidden="true"/);
  });

  it("applies the saved pause before first paint, from an inline script", async () => {
    const html = await render();
    const script = html.match(/<script>(.*?)<\/script>/)![1];
    expect(script).toContain("data-reveal");
    expect(script).toContain(PAUSED_KEY);
    expect(script).toContain("data-paused");
    expect(html.indexOf("<script")).toBeLessThan(html.indexOf("<svg"));
    expect(html.indexOf("<script")).toBeLessThan(html.indexOf("<canvas"));
  });

  it("splits the headline into words for the CSS reveal, text intact", async () => {
    const html = await render();
    expect(html.match(/<span class="[^"]*word[^"]*"/g)).toHaveLength(7);
    expect(html).not.toMatch(/opacity:\s*0/);
  });

  it("animates the mark's eyes on the hero only", async () => {
    expect(await render()).toContain("animated");
  });
});
