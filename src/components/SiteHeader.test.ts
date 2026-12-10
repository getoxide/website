import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { SiteHeader } from "./SiteHeader";

describe("SiteHeader", () => {
  const html = renderToStaticMarkup(createElement(SiteHeader, { path: "/" }));

  it("links the Oxide GitHub repository without tracking attributes", () => {
    expect(html).toContain('href="https://github.com/getoxide/oxide"');
    expect(html).not.toContain("data-goatcounter");
  });
});
