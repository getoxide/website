import { expect, test } from "@playwright/test";
import { REGISTERED, urlOf } from "./pages";
import { oxideFileUrl } from "./snapshot";

// Page inventory (#9), Footer; Design system, Footer.
const COLUMNS: [string, [string, string][]][] = [
  [
    "Product",
    [
      ["Features", "/features"],
      ["Download", "/download"],
      ["Changelog", "/changelog"],
      ["FAQ", "/faq"],
    ],
  ],
  [
    "Docs & Guides",
    [
      ["Quick start", "/docs/quick-start"],
      ["Concepts", "/docs/concepts"],
      ["Guides", "/guides"],
    ],
  ],
  [
    "Resources",
    [
      ["GitHub", "https://github.com/getoxide/oxide"],
      ["Releases", "https://github.com/getoxide/oxide/releases"],
      ["llms.txt", "/llms.txt"],
    ],
  ],
];

const LINES = [
  "Free and open source (MIT) · Local · No account · No telemetry",
  "Not affiliated with Oxide Computer Company",
];

for (const entry of REGISTERED) {
  test(`${entry.path}: footer columns, trust line and disclaimers`, async ({
    page,
  }) => {
    await page.goto(urlOf(entry));
    const footer = page.getByRole("contentinfo");

    for (const [heading, links] of COLUMNS) {
      await expect(
        footer.getByRole("heading", { name: heading, exact: true }),
      ).toBeVisible();
      const list = footer.getByRole("list", { name: heading, exact: true });
      await expect(list.getByRole("link")).toHaveCount(links.length);
      for (const [i, [name, href]] of links.entries()) {
        const link = list.getByRole("link").nth(i);
        await expect(link).toHaveText(name);
        await expect(link).toHaveAttribute("href", href);
      }
    }

    for (const line of LINES) {
      await expect(footer.getByText(line, { exact: true })).toBeVisible();
    }
    await expect(footer).not.toContainText("Anthropic");
    await expect(
      footer.getByText("getoxide/oxide", { exact: true }),
    ).toBeVisible();

    const links: [string, string][] = [
      ["Lorenzo Cavallini", "https://cavallinilorenzo.com"],
      ["Matteo Benassi", "https://benassimatteo.dev"],
      ["Privacy", "/privacy"],
      ["Cookies", "/privacy#cookies"],
      ["Legal", "/legal"],
      ["Licence", oxideFileUrl("LICENSE")],
      ["Cookie preferences", "/privacy#cookies"],
    ];
    for (const [name, href] of links) {
      await expect(
        footer.getByRole("link", { name, exact: true }),
      ).toHaveAttribute("href", href);
    }
  });
}

test("the footer marks the link to the page being viewed", async ({ page }) => {
  await page.goto("/privacy");
  const privacy = page
    .getByRole("contentinfo")
    .getByRole("link", { name: "Privacy", exact: true });
  await expect(privacy).toHaveAttribute("aria-current", "page");

  await page.goto("/");
  await expect(
    page.getByRole("contentinfo").locator('[aria-current="page"]'),
  ).toHaveCount(0);
});
