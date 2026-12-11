import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { COPY } from "./copy";

const DECK = readFileSync(
  new URL("../../docs/spec/copy.md", import.meta.url),
  "utf8",
);

const section = (heading: string) =>
  DECK.split(`\n## ${heading}`)[1].split("\n## ")[0];

describe("Copy deck parity", () => {
  it("the closing CTA block is verbatim", () => {
    const deck = section("Closing CTA block");
    const { heading, sentence, download, getOxide, github } = COPY.closingCta;
    expect(deck).toContain(`**Heading**: ${heading}`);
    expect(deck).toContain(`**Sentence**: ${sentence}`);
    expect(deck).toContain(`**Primary button**: ${download} →`);
    expect(deck).toContain(`**${getOxide}** →`);
    expect(deck).toContain(`**Secondary button**: ${github} →`);
  });

  it("the hero is verbatim", () => {
    const deck = section("Home").split("### Proof points")[0];
    const { subheadline, download, getOxide, github, platformSuffix } =
      COPY.hero;
    expect(deck).toContain(`**Subheadline**: ${subheadline}`);
    expect(deck).toContain(`**Primary button** *(locked)*: ${download} → `);
    expect(deck).toContain(`**Secondary button** *(locked)*: ${github} → `);
    expect(deck).toContain(`\`⟨platforms⟩\` · ${platformSuffix}`);
    expect(getOxide).toBe(COPY.closingCta.getOxide);
  });

  it("the proof path is verbatim", () => {
    const deck = section("Home").split("### Proof points")[1];
    expect(deck).toContain(`Section heading: **${COPY.proofPath.heading}**`);
    expect(COPY.proofPath.steps).toHaveLength(4);
    COPY.proofPath.steps.forEach(({ heading, sentence, href }, i) => {
      expect(deck).toContain(
        `| ${i + 1} | ${heading} | ${sentence} | \`${href}\` |`,
      );
    });
    expect(deck).toContain(`**${COPY.proofPath.learnMore}**`);
  });

  it("the performance statement and figures are verbatim", () => {
    const { home, features } = COPY.performance;
    const onHome = section("Home").split("### Performance")[1];
    expect(onHome).toContain(`Section heading: **${home.heading}**`);
    expect(onHome).toContain(`Sentence: ${home.sentence}`);
    expect(onHome).toContain(
      `Link: **${home.link.label}** → \`${home.link.href}\``,
    );
    for (const { value, label } of home.figures) {
      expect(onHome).toContain(`| ${value} | ${label} |`);
      expect(features.figures.map((f) => f.value)).toContain(value);
    }
    const onFeatures = section("`/features`").split("### Performance")[1];
    expect(onFeatures).toContain(`Heading: **${features.heading}**`);
    expect(onFeatures).toContain(`Sentence: ${features.sentence}`);
    for (const { value, label, detail } of features.figures) {
      expect(onFeatures).toContain(`| ${value} | ${label} | ${detail} |`);
    }
    expect(onFeatures).toContain(`Measurement note: ${features.note}`);
  });

  it("the /download reassurance lines are verbatim", () => {
    const deck = section("`/download`");
    const { requirements, buttons, lines, signing, unsupported } =
      COPY.download;
    expect(deck).toContain(`**Heading**: ${requirements.heading}`);
    expect(deck).toContain(`**Sentence**: ${requirements.sentence}`);
    for (const label of [
      buttons.macos,
      buttons.windows,
      buttons.linux,
      buttons.followGithub,
      buttons.buildFromSource,
    ]) {
      expect(deck).toContain(label);
    }
    expect(deck).toContain(
      `macOS "${buttons.sublabel.macos} · \`⟨asset-size:macos⟩\`"`,
    );
    expect(deck).toContain(
      `Windows "${buttons.sublabel.windows} · \`⟨asset-size:windows⟩\`"`,
    );
    expect(deck).toContain(
      `Linux "${buttons.sublabel.linux} · \`⟨asset-size:linux⟩\`"`,
    );
    expect(deck).toContain(lines.stable("`⟨version⟩`", "`⟨release-date⟩`"));
    expect(deck).toContain(`| ${lines.prerelease("`⟨version⟩`")} |`);
    expect(deck).toContain(`| ${lines.none} |`);
    expect(deck).toContain(`**macOS**: ${signing.macos}\n`);
    expect(deck).toContain(`**Windows**: ${signing.windows}\n`);
    expect(deck).toContain(`**Linux**: ${signing.linux}\n`);
    expect(deck).toContain(`**Verify link**: ${signing.verify}\n`);
    expect(deck).toContain(`- ${unsupported}\n`);
  });

  it("the /download page FAQ is verbatim, four questions with their anchors", () => {
    const deck = section("`/download`").split("### Page FAQ")[1];
    expect(COPY.download.faq).toHaveLength(4);
    for (const { question, id, answer } of COPY.download.faq) {
      expect(deck).toContain(`**${question}** \`#${id}\`\n${answer}\n`);
    }
  });
});
