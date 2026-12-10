import { expect, test, type Page } from "@playwright/test";
import { CONSENT_KEY } from "../src/lib/consent";
import {
  CLICK_EVENTS,
  GOATCOUNTER_ENDPOINT,
  GOATCOUNTER_ORIGINS,
  GOATCOUNTER_SCRIPT,
} from "../src/lib/measurement";
import { REGISTERED, urlOf } from "./pages";

// Opt-in analytics & Zero Third-Party Requests before consent (GDPR Art. 6(1)(a)
// & Garante Privacy Guidelines of 10 June 2021): nothing contacts any external
// origin until explicit opt-in, nothing sets a cookie, and click events stay frozen.

/**
 * A stand-in for GoatCounter's count.js, so the suite never depends on the
 * network. It follows the script's documented contract: the endpoint comes
 * from `data-goatcounter`, a page view is sent on load, and a click on an
 * element with `data-goatcounter-click` sends that name as an event.
 */
const COUNT_JS = `
  (() => {
    const script = document.currentScript;
    const endpoint = script.dataset.goatcounter;
    const send = (params) => new Image().src = endpoint + "?" + new URLSearchParams(params);
    window.goatcounter = {
      count: (opts) => send({ p: opts?.path ?? location.pathname }),
      bind_events: () => {},
    };
    send({ p: location.pathname });
    document.addEventListener("click", (e) => {
      const el = e.target.closest("[data-goatcounter-click]");
      if (el && window.goatcounter?.count) {
        window.goatcounter.count({ path: el.dataset.goatcounterClick });
        if (window.goatcounter.count.toString().includes("send")) {
          send({ p: el.dataset.goatcounterClick, e: "true" });
        }
      }
    });
  })();
`;

async function stubGoatCounter(page: Page, requests: string[]) {
  await page.route(`${new URL(GOATCOUNTER_SCRIPT).origin}/**`, (route) =>
    route.fulfill({ contentType: "text/javascript", body: COUNT_JS }),
  );
  await page.route(`${new URL(GOATCOUNTER_ENDPOINT).origin}/**`, (route) => {
    requests.push(route.request().url());
    return route.fulfill({ status: 200, contentType: "image/gif", body: "" });
  });
}

async function blockNavigationClicks(page: Page) {
  await page.addInitScript(() =>
    window.addEventListener(
      "click",
      (e) => {
        const a = (e.target as Element | null)?.closest("a");
        if (a) e.preventDefault();
      },
      true,
    ),
  );
}

async function grantConsent(page: Page) {
  await page.addInitScript((key) => {
    localStorage.setItem(key, JSON.stringify({ v: "granted", t: Date.now() }));
  }, CONSENT_KEY);
}

test.describe("zero third-party requests before consent", () => {
  for (const entry of REGISTERED) {
    test(`${entry.path}: makes zero third-party requests, sets no cookie, and shows the consent banner`, async ({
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
      expect(await page.evaluate(() => document.cookie)).toBe("");
      await expect(
        page.locator(`script[src="${GOATCOUNTER_SCRIPT}"]`),
      ).toHaveCount(0);

      const banner = page.getByRole("region", { name: "Analytics consent" });
      await expect(banner).toBeVisible();
      await expect(
        banner.getByRole("button", { name: "Reject", exact: true }),
      ).toBeVisible();
      await expect(
        banner.getByRole("button", { name: "Accept analytics" }),
      ).toBeVisible();
      await expect(
        banner.getByRole("button", { name: "Close and reject analytics" }),
      ).toBeVisible();
    });
  }
});

test.describe("consent banner choices and revocation", () => {
  test("rejecting or closing saves denied consent, hides the banner across reloads, and makes zero third-party requests", async ({
    page,
    baseURL,
  }) => {
    const origins = new Set<string>();
    page.on("request", (request) => {
      const { protocol, origin } = new URL(request.url());
      if (protocol === "http:" || protocol === "https:") origins.add(origin);
    });

    await page.goto("/privacy");
    const banner = page.getByRole("region", { name: "Analytics consent" });
    await expect(banner).toBeVisible();
    await banner.getByRole("button", { name: "Reject", exact: true }).click();
    await expect(banner).toBeHidden();

    const stored = await page.evaluate(
      (k) => localStorage.getItem(k),
      CONSENT_KEY,
    );
    expect(JSON.parse(stored!).v).toBe("denied");

    await page.reload();
    await expect(banner).toBeHidden();
    const siteOrigin = new URL(baseURL!).origin;
    expect([...origins].filter((o) => o !== siteOrigin)).toEqual([]);

    // Reopen via footer "Cookie preferences" and close with "×" (equivalent to Reject).
    await page
      .getByRole("contentinfo")
      .getByRole("link", { name: "Cookie preferences" })
      .click();
    await expect(banner).toBeVisible();
    await banner
      .getByRole("button", { name: "Close and reject analytics" })
      .click();
    await expect(banner).toBeHidden();
    expect([...origins].filter((o) => o !== siteOrigin)).toEqual([]);
  });

  test("accepting loads GoatCounter immediately, and revoking from footer preferences disables it", async ({
    page,
    context,
    baseURL,
  }) => {
    const counted: string[] = [];
    const origins = new Set<string>();
    page.on("request", (request) => {
      const { protocol, origin } = new URL(request.url());
      if (protocol === "http:" || protocol === "https:") origins.add(origin);
    });
    await stubGoatCounter(page, counted);

    await page.goto("/privacy");
    const banner = page.getByRole("region", { name: "Analytics consent" });
    await expect(banner).toBeVisible();
    expect(counted).toEqual([]);

    await banner.getByRole("button", { name: "Accept analytics" }).click();
    await expect(banner).toBeHidden();
    await expect.poll(() => counted.length).toBeGreaterThan(0);

    const allowed = new Set([new URL(baseURL!).origin, ...GOATCOUNTER_ORIGINS]);
    expect([...origins].filter((o) => !allowed.has(o))).toEqual([]);
    expect(await context.cookies()).toEqual([]);

    // Revoke via footer link
    await page
      .getByRole("contentinfo")
      .getByRole("link", { name: "Cookie preferences" })
      .click();
    await expect(banner).toBeVisible();
    await banner.getByRole("button", { name: "Reject", exact: true }).click();
    await expect(banner).toBeHidden();

    const stored = await page.evaluate(
      (k) => localStorage.getItem(k),
      CONSENT_KEY,
    );
    expect(JSON.parse(stored!).v).toBe("denied");
    await expect(
      page.locator(`script[src="${GOATCOUNTER_SCRIPT}"]`),
    ).toHaveCount(0);
  });
});

test.describe("measurement after opt-in consent", () => {
  for (const entry of REGISTERED) {
    test(`${entry.path}: counts one page view after consent, contacts only site and GoatCounter, sets no cookie`, async ({
      page,
      context,
      baseURL,
    }) => {
      const counted: string[] = [];
      const origins = new Set<string>();
      page.on("request", (request) => {
        const { protocol, origin } = new URL(request.url());
        if (protocol === "http:" || protocol === "https:") origins.add(origin);
      });
      await grantConsent(page);
      await stubGoatCounter(page, counted);

      await page.goto(urlOf(entry));
      await page.waitForLoadState("load");
      await expect.poll(() => counted.length).toBeGreaterThan(0);

      const allowed = new Set([
        new URL(baseURL!).origin,
        ...GOATCOUNTER_ORIGINS,
      ]);
      expect([...origins].filter((o) => !allowed.has(o))).toEqual([]);
      expect(await context.cookies()).toEqual([]);
      expect(
        await page.evaluate(() => document.cookie),
        "document.cookie",
      ).toBe("");
      expect(await page.evaluate(() => Object.keys(localStorage))).not.toEqual(
        expect.arrayContaining([expect.stringMatching(/goatcounter/i)]),
      );

      const script = page.locator(`script[src="${GOATCOUNTER_SCRIPT}"]`);
      await expect(script).toHaveCount(1);
      await expect(script).toHaveAttribute("async", "");
      await expect(script).toHaveAttribute(
        "data-goatcounter",
        GOATCOUNTER_ENDPOINT,
      );
    });

    test(`${entry.path}: only the agreed buttons carry a click event`, async ({
      page,
    }) => {
      await page.goto(urlOf(entry));
      const tagged = await page
        .locator("[data-goatcounter-click]")
        .evaluateAll((els) =>
          els.map((el) => ({
            tag: el.tagName,
            event: el.getAttribute("data-goatcounter-click"),
            href: el.getAttribute("href"),
          })),
        );
      for (const { tag, event, href } of tagged) {
        expect(tag).toBe("A");
        expect(CLICK_EVENTS as readonly string[]).toContain(event);
        if (event === "github-cta") {
          expect(href).toMatch(/^https:\/\/github\.com\/getoxide\/oxide/);
        } else {
          expect(href).toMatch(
            /^https:\/\/(dl\.getoxide\.dev\/releases\/|github\.com\/getoxide\/oxide\/)/,
          );
          expect(event).toMatch(/^download-/);
        }
      }
    });
  }
});

test.describe("click events after consent", () => {
  const eventsSent = (counted: string[]) =>
    counted
      .map((url) => new URL(url).searchParams)
      .filter((p) => p.get("e") === "true")
      .map((p) => p.get("p"));

  test("the GitHub link in the header sends github-cta from every page", async ({
    page,
  }) => {
    await grantConsent(page);
    await blockNavigationClicks(page);
    for (const entry of REGISTERED) {
      const counted: string[] = [];
      await stubGoatCounter(page, counted);
      await page.goto(urlOf(entry));
      await expect.poll(() => counted.length).toBeGreaterThan(0);
      await page
        .getByRole("banner")
        .locator('a[data-goatcounter-click="github-cta"]')
        .evaluate((el: HTMLElement) => el.click());
      await expect
        .poll(() => eventsSent(counted), entry.path)
        .toEqual(["github-cta"]);
      await page.unrouteAll();
    }
  });

  for (const path of ["/", "/download"]) {
    test(`${path}: every tagged button sends exactly its own event`, async ({
      page,
    }) => {
      const counted: string[] = [];
      await grantConsent(page);
      await blockNavigationClicks(page);
      await stubGoatCounter(page, counted);
      await page.goto(path);
      await expect.poll(() => counted.length).toBeGreaterThan(0);
      const events = await page
        .locator("main [data-goatcounter-click]")
        .evaluateAll((els) =>
          els.map((el) => el.getAttribute("data-goatcounter-click")),
        );
      expect(events.length).toBeGreaterThan(0);
      for (const [i, event] of events.entries()) {
        const before = eventsSent(counted).length;
        await page
          .locator("main [data-goatcounter-click]")
          .nth(i)
          .evaluate((el: HTMLElement) => el.click());
        await expect
          .poll(() => eventsSent(counted).slice(before), `${path} #${i}`)
          .toEqual([event]);
      }
    });
  }
});
