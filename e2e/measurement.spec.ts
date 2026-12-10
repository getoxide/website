import { expect, test } from "@playwright/test";
import { REGISTERED, urlOf } from "./pages";

// Zero third-party requests, zero cookies, zero analytics trackers on every page.
test.describe("zero third-party requests and zero cookies on every page", () => {
  for (const entry of REGISTERED) {
    test(`${entry.path}: contacts only the site origin, sets no cookie, and ships no third-party scripts`, async ({
      page,
      context,
      baseURL,
    }) => {
      const origins = new Set<string>();
      page.on("request", (request) => {
        const { protocol, origin } = new URL(request.url());
        if (protocol === "http:" || protocol === "https:") origins.add(origin);
      });

      await page.goto(urlOf(entry));
      await page.waitForLoadState("load");

      const siteOrigin = new URL(baseURL!).origin;
      expect([...origins].filter((o) => o !== siteOrigin)).toEqual([]);
      expect(await context.cookies()).toEqual([]);
      expect(
        await page.evaluate(() => document.cookie),
        "document.cookie",
      ).toBe("");
      expect(await page.evaluate(() => Object.keys(localStorage))).toEqual([]);
      await expect(page.locator('script[src^="http"]')).toHaveCount(0);
      await expect(page.locator("[data-goatcounter-click]")).toHaveCount(0);
    });
  }
});
