import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import releases from "../../e2e/fixtures/releases.json";
import { SNAPSHOT, type Snapshot } from "@/lib/snapshot";
import { ClosingCta } from "./ClosingCta";

const render = (key: keyof typeof releases) =>
  renderToStaticMarkup(
    createElement(ClosingCta, {
      snapshot: {
        ...SNAPSHOT,
        release: releases[key] as Snapshot["release"],
      },
    }),
  );

const textOf = (html: string) =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x27;/g, "'")
    .replace(/\s+/g, " ")
    .trim();

const allLinks = (html: string) =>
  [...html.matchAll(/<a [^>]*href="([^"]+)"[^>]*>(.*?)<\/a>/g)].map(
    ([, href, inner]) => ({ href, text: textOf(inner) }),
  );
const links = allLinks;

describe("ClosingCta", () => {
  it("states the heading and the sentence", () => {
    const html = render("stable");
    const heading = html.match(/<h2[^>]*>(.*?)<\/h2>/)![1];
    expect(textOf(heading)).toBe("Try it on the repo you're working on.");
    const sentence = html.match(/<p[^>]*>(.*?)<\/p>/)![1];
    expect(textOf(sentence)).toBe(
      "Download Oxide, open a terminal in that folder and run what you'd run anyway. It's free and open source.",
    );
  });

  it.each(["stable", "prerelease-only", "unresolved"] as const)(
    "reads Download Oxide when there is a release (%s)",
    (key) => {
      expect(links(render(key))).toEqual([
        { href: "/download", text: "Download Oxide" },
        { href: "https://github.com/getoxide/oxide", text: "View on GitHub" },
      ]);
    },
  );

  it("reads Get Oxide while there is no release at all", () => {
    expect(links(render("none"))).toEqual([
      { href: "/download", text: "Get Oxide" },
      { href: "https://github.com/getoxide/oxide", text: "View on GitHub" },
    ]);
  });

  it("carries no third-party tracking attributes", () => {
    expect(render("none")).not.toContain("data-goatcounter");
  });
});
