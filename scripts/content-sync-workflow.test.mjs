import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// The workflow opens/updates a PR against `main` (ADR-0003), so its shape is
// pinned: a text check, since the repo carries no YAML parser.
const wf = readFileSync(
  new URL("../.github/workflows/content-sync.yml", import.meta.url),
  "utf8",
);
const at = (needle) => {
  const i = wf.indexOf(needle);
  expect(i, `missing: ${needle}`).toBeGreaterThan(-1);
  return i;
};

/** The whole step that contains `cmd`, from its `- name:` line. */
const stepOf = (cmd) => wf.slice(wf.lastIndexOf("- name:", at(cmd)), at(cmd));

describe("content-sync workflow", () => {
  it("runs daily and by hand with an optional ref", () => {
    expect(wf).toMatch(/schedule:\s*\n\s*- cron: "[^"]+"/);
    expect(wf).toMatch(/workflow_dispatch:\s*\n\s*inputs:\s*\n\s*ref:/);
    expect(wf).toMatch(/required: false/);
  });

  it("has the minimum permissions: contents write and pull-requests write", () => {
    expect(wf).toMatch(
      /^permissions:\s*\n\s+contents: write\s*\n\s+pull-requests: write\s*\n/m,
    );
    expect(wf.match(/^\s+[a-z-]+: (read|write|none)$/gm)).toHaveLength(2);
  });

  it("checks out main, never overlaps itself, and never pushes directly to main", () => {
    expect(wf).toMatch(/ref: main/);
    expect(wf).toMatch(/concurrency:\s*\n\s+group: content-sync/);
    expect(wf).not.toMatch(/cancel-in-progress: true/);
    expect(wf).not.toMatch(/git push[^\n]*:main\b/);
    expect(wf).not.toContain("HEAD:main");
  });

  it("does not interpolate the dispatch input into a script", () => {
    expect(wf).not.toMatch(/run:[^\n]*\$\{\{\s*(inputs|github\.event)/);
    expect(wf).toMatch(/SYNC_REF: \$\{\{ inputs\.ref \}\}/);
  });

  it("syncs, regenerates the share card when tokens change, commits to chore/content-sync, and opens or updates a PR", () => {
    const order = [
      "pnpm sync:oxide",
      "changed=",
      "pnpm exec playwright install",
      "pnpm og:card",
      "git commit",
      "git push --force origin",
      "gh pr edit",
      "gh pr create",
    ].map(at);
    expect(order).toEqual([...order].sort((a, b) => a - b));
    expect(wf).toContain('BRANCH="chore/content-sync"');
    expect(wf.match(/git push/g)).toHaveLength(1);
  });

  it("installs the browser only when tokens changed and before regenerating the share card", () => {
    const browser = stepOf("pnpm exec playwright install");
    const og = stepOf("pnpm og:card");
    expect(browser).toContain("steps.sync.outputs.changed == 'true'");
    expect(browser).toContain("steps.sync.outputs.tokens == 'true'");
    expect(og).toContain("steps.sync.outputs.changed == 'true'");
    expect(og).toContain("steps.sync.outputs.tokens == 'true'");
    expect(at("pnpm exec playwright install")).toBeLessThan(at("pnpm og:card"));
    expect(wf).toContain("content/oxide/brand");
    expect(wf).toContain("tokens=true");
  });

  it("commits the regenerated card with the Snapshot as chore(content)", () => {
    const prStep = stepOf("gh pr create");
    expect(prStep).toContain("steps.sync.outputs.changed == 'true'");
    expect(prStep).toContain("public/og.png");
    expect(prStep).toContain("assets/og-card.json");
    expect(wf).toMatch(/chore\(content\): sync from oxide \$/);
  });

  it("labels the summary with the glossary terms that are not on the site", () => {
    expect(wf).toContain("Glossary terms not on the site");
    expect(wf).toContain("GITHUB_STEP_SUMMARY");
  });

  it("puts unresolved installer warnings in the summary too", () => {
    expect(wf).toContain('grep -q "installer asset" sync.log');
  });

  it("uses a GitHub App token for checkout and PRs and enables squash auto-merge", () => {
    expect(at("actions/create-github-app-token")).toBeLessThan(
      at("actions/checkout"),
    );
    expect(wf).toContain("secrets.WEBSITE_SYNC_APP_ID");
    expect(wf).toContain("secrets.WEBSITE_SYNC_APP_PRIVATE_KEY");
    expect(wf).toContain("token: ${{ steps.app-token.outputs.token }}");

    const prStep = stepOf("gh pr create");
    expect(prStep).toContain("GH_TOKEN: ${{ steps.app-token.outputs.token }}");
    expect(at("gh pr create")).toBeLessThan(
      at('gh pr merge --auto --squash "$pr_url"'),
    );
    expect(wf).not.toContain("closing & reopening the PR");
  });
});
