import type { CSSProperties } from "react";
import { featureSlot } from "@/content/features";
import { COPY } from "@/content/copy";
import { loadCaptureManifest } from "@/lib/capture-manifest";
import type { CaptureManifest } from "@/lib/captures";
import { featureSections, type FeatureSection } from "@/lib/features";
import { SNAPSHOT, type Snapshot } from "@/lib/snapshot";
import { AnchoredHeading } from "./AnchoredHeading";
import { Capture } from "./Capture";
import { DeckText } from "./DeckText";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import styles from "./FeatureSections.module.css";

/** A decorative Octicon per feature section, by anchor. */
const FEATURE_ICONS: Record<string, string> = {
  "open-projects": "repo",
  "many-terminals": "terminal",
  "command-blocks": "rows",
  issues: "issue-opened",
  "pull-requests": "git-pull-request",
  files: "file-directory",
};

/** The paragraphs of one section, in reading order, as Markdown sources. */
function paragraphs(feature: FeatureSection): string[] {
  const { keySentences, detail, see, guide } = feature;
  return [
    keySentences.join(" "),
    [detail, see?.sentence].filter(Boolean).join(" "),
    ...(guide ? [`${guide.lead} [${guide.label}](${guide.href}).`] : []),
  ];
}

/**
 * The groups and sections of `/features` (Copy deck, `/features`; Design
 * system, Feature section): one anchored section per README Features lead-in
 * in the Snapshot, grouped by the loop. Each has a capture slot, and an empty
 * slot renders no frame and no caption. Each group is numbered and its
 * features are panels in a two-column grid (a captured one spans both);
 * they reveal as on the home, the second column one stagger later. All the
 * text and every capture is in the HTML regardless.
 */
export function FeatureSections({
  snapshot = SNAPSHOT,
  manifest = loadCaptureManifest(),
}: {
  snapshot?: Snapshot;
  manifest?: CaptureManifest;
}) {
  const groups = featureSections(snapshot);
  const line = (source: string) => <DeckText source={source} />;

  return (
    <>
      {groups.map((group, g) => {
        const groupId = `group-${group.features[0].anchor}`;
        return (
          <section
            key={group.heading}
            className={styles.group}
            aria-labelledby={groupId}
          >
            <header className={styles.groupHeader}>
              <span className={styles.groupIndex} aria-hidden="true">
                {String(g + 1).padStart(2, "0")}
              </span>
              <h2 id={groupId} className={styles.groupHeading}>
                {group.heading}
              </h2>
              <p className={styles.groupSentence}>{line(group.sentence)}</p>
            </header>
            <div className={styles.grid}>
              {group.features.map((feature, i) => {
                const slot = featureSlot(feature.anchor);
                const [keySentences, detail, guide] = paragraphs(feature);
                const captured = Boolean(manifest[slot]);
                return (
                  <Reveal
                    key={feature.anchor}
                    className={`${styles.feature} ${
                      captured ? styles.captured : ""
                    }`}
                    style={{ "--n": i % 2 } as CSSProperties}
                  >
                    <section
                      className={styles.text}
                      aria-labelledby={feature.anchor}
                    >
                      <span className={styles.icon}>
                        <Icon
                          name={FEATURE_ICONS[feature.anchor] ?? "dot-fill"}
                        />
                      </span>
                      <AnchoredHeading
                        id={feature.anchor}
                        level={3}
                        label={COPY.anchorLabel(feature.heading)}
                      >
                        {feature.heading}
                      </AnchoredHeading>
                      <p className={styles.key}>{line(keySentences)}</p>
                      <p className={styles.detail}>{line(detail)}</p>
                      {guide ? (
                        <p className={styles.detail}>{line(guide)}</p>
                      ) : null}
                    </section>
                    {captured ? (
                      <figure className={styles.figure}>
                        <Capture slot={slot} manifest={manifest} />
                        <figcaption className={styles.caption}>
                          {feature.caption}
                        </figcaption>
                      </figure>
                    ) : null}
                  </Reveal>
                );
              })}
            </div>
          </section>
        );
      })}
    </>
  );
}
