import { expect, test } from "@playwright/test";
import { SNAPSHOT } from "./snapshot";
import { plainText } from "./markdown";
import { REGISTERED, urlOf } from "./pages";

// Derived docs pages (Content sourced from the Oxide repo #12; Design
// system, Prose and Code block). Expected text comes from the committed
// Snapshot, which the sync tests check against the README markers.

test.describe("/docs/quick-start", () => {
  test("shows the Requirements prose under #requirements", async ({ page }) => {
    await page.goto("/docs/quick-start#requirements");
    const heading = page.locator("h2#requirements");
    await expect(heading).toHaveText("Requirements");
    await expect(heading).toBeInViewport();
    await expect(page.locator("main")).toContainText(
      plainText(SNAPSHOT.readme.requirements),
    );
  });

  test("shows the four Quick start steps verbatim, in order", async ({
    page,
  }) => {
    await page.goto("/docs/quick-start");
    const steps = SNAPSHOT.readme.quickStart
      .split("\n")
      .filter((l) => /^\d+\. /.test(l))
      .map((l) => plainText(l.replace(/^\d+\. /, "")));
    expect(steps).toHaveLength(4);
    await expect(page.locator("main ol > li")).toHaveText(steps);
  });

  test("is self-canonical", async ({ page }) => {
    await page.goto("/docs/quick-start");
    await expect(page.locator('head link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://getoxide.dev/docs/quick-start",
    );
  });
});

for (const entry of REGISTERED) {
  test(`${entry.path}: the footer shows the canonical definition from the Snapshot`, async ({
    page,
  }) => {
    await page.goto(urlOf(entry));
    const footer = page.getByRole("contentinfo");
    await expect(footer.getByTestId("definition")).toHaveText(
      plainText(SNAPSHOT.readme.definition),
    );
  });
}

test("docs pages load no highlighting code in the browser", async ({
  page,
  request,
}) => {
  await page.goto("/docs/quick-start");
  const scripts = (
    await page
      .locator("script[src]")
      .evaluateAll((els) => els.map((s) => s.getAttribute("src")!))
  ).filter((src) => src.startsWith("/"));
  for (const src of scripts) {
    const js = await (await request.get(src)).text();
    expect(js, src).not.toMatch(/shiki|createHighlighter|tokenizeLine/i);
  }
});
