import { expect, test } from "@playwright/test";
import { PAGES } from "../src/content/pages";
import { REGISTERED, UNKNOWN_PATH, urlOf } from "./pages";
import { oxideFileUrl } from "./snapshot";

const PROD = "https://getoxide.dev";

test.describe("every registered page", () => {
  for (const page of REGISTERED) {
    test(`${page.path}: H1, title, description and social tags`, async ({
      page: tab,
    }) => {
      const res = await tab.goto(urlOf(page));
      expect(res?.status()).toBe(page.path === "/404" ? 404 : 200);

      await expect(tab).toHaveTitle(page.title);
      await expect(tab.locator("h1")).toHaveCount(1);
      await expect(tab.locator("h1")).toHaveText(page.h1);
      await expect(tab.locator("html")).toHaveAttribute("lang", "en");

      const meta = (sel: string) => tab.locator(`head ${sel}`);
      if (page.indexable) {
        const url = page.path === "/" ? PROD : `${PROD}${page.path}`;
        await expect(meta('meta[name="description"]')).toHaveAttribute(
          "content",
          page.description!,
        );
        await expect(meta('link[rel="canonical"]')).toHaveAttribute(
          "href",
          url,
        );
        await expect(meta('meta[property="og:url"]')).toHaveAttribute(
          "content",
          url,
        );
        await expect(meta('meta[property="og:title"]')).toHaveAttribute(
          "content",
          page.title.replace(/ · Oxide$/, ""),
        );
        await expect(meta('meta[property="og:description"]')).toHaveAttribute(
          "content",
          page.description!,
        );
        await expect(meta('meta[property="og:site_name"]')).toHaveAttribute(
          "content",
          "Oxide",
        );
        await expect(meta('meta[property="og:type"]')).toHaveAttribute(
          "content",
          page.path.startsWith("/guides/") ? "article" : "website",
        );
        await expect(meta('meta[name="twitter:card"]')).toHaveAttribute(
          "content",
          "summary_large_image",
        );
        for (const [selector, value] of [
          ['meta[property="og:image"]', `${PROD}/og.png`],
          ['meta[property="og:image:width"]', "1200"],
          ['meta[property="og:image:height"]', "630"],
          [
            'meta[property="og:image:alt"]',
            "Oxide: The complete desktop app for agentic coding.",
          ],
          ['meta[name="twitter:image"]', `${PROD}/og.png`],
          [
            'meta[name="twitter:image:alt"]',
            "Oxide: The complete desktop app for agentic coding.",
          ],
        ] as const) {
          await expect(meta(selector), selector).toHaveAttribute(
            "content",
            value,
          );
        }
        await expect(meta('meta[name="robots"]')).toHaveCount(0);
      } else {
        await expect(meta('meta[name="description"]')).toHaveCount(0);
        await expect(meta('link[rel="canonical"]')).toHaveCount(0);
        await expect(meta('meta[name="robots"]')).toHaveAttribute(
          "content",
          /noindex/,
        );
        await expect(meta('meta[property="og:image"]')).toHaveAttribute(
          "content",
          `${PROD}/og.png`,
        );
        await expect(meta('meta[name="twitter:image"]')).toHaveAttribute(
          "content",
          `${PROD}/og.png`,
        );
      }
    });

    test(`${page.path}: skip link, landmarks and dark scheme`, async ({
      page: tab,
    }) => {
      await tab.goto(urlOf(page));
      for (const role of ["banner", "main", "contentinfo"] as const) {
        await expect(tab.getByRole(role)).toHaveCount(1);
      }
      // The site nav once; docs pages add their named sub-nav.
      await expect(
        tab.getByRole("navigation", { name: "Main", exact: true }),
      ).toHaveCount(1);
      await expect(tab.getByRole("navigation")).toHaveCount(
        page.path.startsWith("/docs/") ? 2 : 1,
      );
      await expect(tab.locator("html")).toHaveCSS("color-scheme", "dark");

      await tab.keyboard.press("Tab");
      const skip = tab.getByRole("link", { name: "Skip to content" });
      await expect(skip).toBeFocused();
      await expect(skip).toBeInViewport();
      await expect(skip).toHaveCSS("outline-style", "solid");
      await expect(skip).toHaveCSS("outline-width", "2px");
      await expect(skip).toHaveCSS("outline-offset", "2px");
      await expect(skip).toHaveAttribute("href", "#main");
      await expect(tab.locator("main#main")).toHaveCount(1);
    });
  }
});

test.describe("home", () => {
  test("shows the frozen hero H1 and its subheadline, then the closing CTA", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.locator("h1")).toHaveText(
      "The complete desktop app for agentic coding.",
    );
    const sections = page.locator("main > section");
    // Hero, definition line, proof path, closing CTA.
    await expect(sections).toHaveCount(4);
    await expect(sections.first()).toContainText(
      "The complete desktop app for agentic coding.",
    );
    await expect(sections.first()).toContainText(
      "Open a folder, run as many clean shells as you like, and keep code, issues and pull requests at hand.",
    );
    await expect(sections.last()).toHaveAttribute(
      "aria-labelledby",
      "closing-cta",
    );
  });

  test("stays dark when the visitor prefers a light scheme", async ({
    browser,
  }) => {
    const context = await browser.newContext({ colorScheme: "light" });
    const light = await context.newPage();
    await light.goto("/");
    const dark = await browser.newPage();
    await dark.goto("/");
    const bg = (p: typeof light) =>
      p.evaluate(() => getComputedStyle(document.documentElement).background);
    expect(await bg(light)).toBe(await bg(dark));
    await context.close();
  });
});

test.describe("404", () => {
  test("shows the locked copy and its three links", async ({ page }) => {
    const res = await page.goto(UNKNOWN_PATH);
    expect(res?.status()).toBe(404);
    await expect(page.locator("main")).toContainText(
      "This page doesn't exist. Oxide's published URLs never move without a redirect, so if a link brought you here, it's a bug worth reporting.",
    );
    const main = page.locator("main");
    await expect(main.getByRole("link", { name: "Home" })).toHaveAttribute(
      "href",
      "/",
    );
    await expect(main.getByRole("link", { name: "Docs" })).toHaveAttribute(
      "href",
      "/docs/quick-start",
    );
    await expect(
      main.getByRole("link", { name: "Report a broken link" }),
    ).toHaveAttribute("href", "https://github.com/getoxide/oxide/issues/new");
  });
});

test.describe("privacy and legal", () => {
  test("says the app has no telemetry and links the README answer", async ({
    page,
  }) => {
    await page.goto(PAGES.privacy.path);
    const main = page.locator("main");
    await expect(main).toContainText("The Oxide app has no telemetry.");
    await expect(
      main.locator(`a[href="${oxideFileUrl("README.md#faq")}"]`),
    ).toHaveCount(1);
  });

  test("covers GDPR Art. 13, Italian Garante, Cloudflare hosting, opt-in GoatCounter and local storage", async ({
    page,
  }) => {
    await page.goto(PAGES.privacy.path);
    const text = await page.locator("main").innerText();
    expect(text).toContain("GoatCounter");
    expect(text).toContain("Cloudflare");
    expect(text).toContain("Lorenzo Cavallini");
    expect(text).toContain("Matteo Benassi");
    expect(text).toContain("Garante per la protezione dei dati personali");
    expect(text).toMatch(/page views/);
    expect(text).toMatch(/without cookies/);
    expect(text).toMatch(/aggregate/);
    expect(text).toContain("oxide-analytics-consent");
    expect(text).toContain("oxide-hero-paused");
    expect(text).not.toMatch(/collects? nothing|nothing is collected/i);
  });

  test("/legal lists maintainers, MIT AS IS disclaimer, trademark notice and OFL font licences", async ({
    page,
    request,
  }) => {
    await page.goto(PAGES.legal.path);
    const main = page.locator("main");
    await expect(main).toContainText("Lorenzo Cavallini");
    await expect(main).toContainText("Matteo Benassi");
    await expect(main).toContainText("AS IS");
    await expect(main).toContainText(
      "Not affiliated with Oxide Computer Company".replace("Not", "not"),
    );
    for (const file of [
      "/licenses/OFL-space-grotesk.txt",
      "/licenses/OFL-inter.txt",
      "/licenses/OFL-jetbrains-mono.txt",
    ]) {
      await expect(main.locator(`a[href="${file}"]`)).toHaveCount(1);
      const res = await request.get(file);
      expect(res.status(), file).toBe(200);
    }
  });
});

test.describe("brand icons", () => {
  test("the SVG icon, the .ico and the Apple touch icon are served", async ({
    page,
    request,
  }) => {
    await page.goto("/");
    const expectations: [string, string][] = [
      ['link[rel="icon"][type="image/svg+xml"]', "image/svg+xml"],
      ['link[rel="icon"][href*="favicon.ico"]', "image/x-icon"],
      ['link[rel="apple-touch-icon"]', "image/png"],
    ];
    for (const [selector, type] of expectations) {
      const href = await page.locator(selector).first().getAttribute("href");
      expect(href, selector).toBeTruthy();
      const res = await request.get(href!);
      expect(res.status()).toBe(200);
      expect(res.headers()["content-type"]).toContain(type);
    }
  });
});

test.describe("fonts", () => {
  test("only Space Grotesk and Inter are preloaded", async ({
    page,
    request,
  }) => {
    await page.goto("/");
    const hrefs = await page
      .locator('link[rel="preload"][as="font"]')
      .evaluateAll((links) => links.map((l) => l.getAttribute("href")!));
    // Sizes of the committed WOFF2 files: Space Grotesk 22,288 B, Inter
    // 48,256 B (JetBrains Mono, 40,404 B, must not be preloaded).
    const sizes = await Promise.all(
      hrefs.map(async (h) => (await (await request.get(h)).body()).length),
    );
    expect(sizes.sort((a, b) => a - b)).toEqual([22288, 48256]);
  });
});
