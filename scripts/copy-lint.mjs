// `pnpm check:copy`: copy-lint over the visible text of every exported page
// (Copy #18, Checks; Copy deck, Rules every string here follows, 1-3).
import { fileURLToPath } from "node:url";
import { markdownText } from "../src/lib/markdown-text.ts";
import {
  OUT_DIR,
  exportedPages,
  registry,
  snapshot,
} from "./exported-pages.mjs";
import {
  attrOf,
  blocksOf,
  elements,
  normalize,
  parse,
  textOf,
} from "./html-text.mjs";

/**
 * Banned phrases (Copy #18 rule 2; Copy deck rules 2 and 6), matched
 * case-insensitively on whole words within one block of visible text.
 */
export const BANNED = [
  ["10x", /\b10\s?[x×](?!\w)/i],
  ["magic", /\bmagic(?:al|ally)?\b/i],
  ["army of agents", /\barmy of agents\b/i],
  ["the only", /\bthe only\b/i],
  ["agentic engineering", /\bagentic engineering\b/i],
  ["senior", /\bseniors?\b/i],
  ["write code with Oxide", /\bwrit(?:e|es|ing)\s+code\s+with\s+Oxide\b/i],
  [
    "code with Oxide",
    /(?<!\bwrit(?:e|es|ing)\s+)\bcod(?:e|es|ing)\s+with\s+Oxide\b/i,
  ],
  [
    "Oxide writes code",
    /\bOxide\s+(?:writes|will\s+write|generates)\s+(?:the\s+|your\s+)?code\b/i,
  ],
  ["the most complete", /\bthe most complete\b/i],
  ["the best", /\bthe best\b/i],
  // Not bare "the main", which would match "the main branch".
  ["the main app", /\bthe main app\b/i],
];

/** No page allows "GUI" (Copy deck rule 3). */
const GUI = /\bGUIs?\b/i;

/** The visible text of a line of Markdown: marks and link targets dropped. */
export { markdownText };

/**
 * Derived Snapshot prose (`data-derived`) is authored in `getoxide/oxide`, not
 * in this repo's copy deck, so Rules 2 and 3 only check site-owned copy.
 */
const isDerived = (node) => attrOf(node, "data-derived") !== null;

/**
 * @param {{ path: string, html: string, definition: string }} page
 *   `definition` is the Snapshot's canonical definition, Markdown.
 * @returns {string[]} one line per broken rule, empty when the copy is clean
 */
export function lintCopy({ path, html, definition }) {
  const violations = [];
  const document = parse(html);
  const text = normalize(textOf(document));
  const canonical = markdownText(definition);

  // Rule 1: every page carries the definition, and wherever it appears
  // (every element marked as the definition) it is the Snapshot's text.
  if (!text.includes(canonical)) {
    violations.push(
      `${path}: the canonical definition from the Snapshot is missing`,
    );
  }
  for (const el of elements(document)) {
    if (attrOf(el, "data-testid") !== "definition") continue;
    const shown = normalize(textOf(el));
    if (shown !== canonical) {
      violations.push(
        `${path}: a definition differs from the Snapshot's: "${shown}"`,
      );
    }
  }

  const ownedBlocks = blocksOf(document, isDerived);

  // Rule 2: no banned phrase.
  for (const block of ownedBlocks) {
    for (const [phrase, pattern] of BANNED) {
      if (pattern.test(block)) {
        violations.push(`${path}: banned phrase "${phrase}" in "${block}"`);
      }
    }
  }

  // Rule 3: "GUI" never appears on any page.
  for (const block of ownedBlocks) {
    if (GUI.test(block)) {
      violations.push(`${path}: "GUI" is not allowed in "${block}"`);
    }
  }
  return violations;
}

async function main() {
  const { definition } = (await snapshot()).readme;
  const pages = exportedPages(OUT_DIR, await registry());
  const violations = pages.flatMap(({ path, html }) =>
    lintCopy({ path, html, definition }),
  );
  if (violations.length > 0) {
    console.error(
      "copy-lint failed (Copy deck, Rules every string here follows):",
    );
    for (const v of violations) console.error(`  - ${v}`);
    process.exit(1);
  }
  console.log(`copy-lint passed: ${pages.length} pages.`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
