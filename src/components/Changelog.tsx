import { Fragment } from "react";
import { COPY } from "@/content/copy";
import { seenBefore } from "@/lib/concept-links";
import { formatDate, type Snapshot } from "@/lib/snapshot";
import { AnchoredHeading } from "./AnchoredHeading";
import { Icon } from "./Icon";
import { Markdown } from "./Markdown";
import { Prose } from "./Prose";
import styles from "./Changelog.module.css";

const GROUPS = ["breaking", "features", "fixes"] as const;

/** A stable version (Content #12: stable only, no `-rc`, like the updater). */
const STABLE = /^\d+\.\d+\.\d+$/;

/** Newest first, by version number. */
const byVersionDesc = (a: string, b: string) => {
  const [x, y] = [a, b].map((v) => v.split(".").map(Number));
  return y[0] - x[0] || y[1] - x[1] || y[2] - x[2];
};

/**
 * Releases the page shows, newest first (Budgets, HTML: past the ceiling the
 * page keeps the latest N releases; the ceiling does not move). Lower it if
 * `/changelog` ever exceeds its HTML ceiling.
 */
const LATEST = 30;

/** Anchor of a version's heading: `0.4.0` → `v0-4-0`. */
const anchorOf = (version: string) => `v${version.replace(/\./g, "-")}`;

/**
 * The releases on `/changelog` (Content #12, Changelog; Design system,
 * Changelog entry), derived from a Snapshot.
 */
export function Changelog({ snapshot }: { snapshot: Snapshot }) {
  const copy = COPY.changelog;
  const stable = snapshot.changelog
    .filter((entry) => STABLE.test(entry.version))
    .sort((a, b) => byVersionDesc(a.version, b.version));
  const entries = stable.slice(0, LATEST);
  // Release notes in reading order, for the first-mention Concept links.
  const sections = entries.flatMap((entry) =>
    GROUPS.flatMap((group) =>
      entry[group]
        ? [{ key: `${entry.version}/${group}`, notes: entry[group] }]
        : [],
    ),
  );
  const seen = new Map(
    seenBefore(sections.map((s) => s.notes)).map((before, i) => [
      sections[i].key,
      before,
    ]),
  );
  if (!entries.length) {
    return (
      <div className={styles.empty}>
        <span className={styles.emptyIcon}>
          <Icon name="tag" />
        </span>
        <Prose>
          <p>
            {copy.empty.before}{" "}
            <a href={snapshot.release.releasesUrl}>{copy.empty.link}</a>
            {copy.empty.after}
          </p>
        </Prose>
      </div>
    );
  }
  return (
    <div className={styles.timeline}>
      {entries.map((entry) => {
        const id = anchorOf(entry.version);
        return (
          <section key={id} className={styles.entry} aria-labelledby={id}>
            <div className={styles.when}>
              <AnchoredHeading id={id} label={copy.anchorLabel(entry.version)}>
                <span className={styles.version}>{entry.version}</span>
                <span className={styles.sep}> · </span>
                <time dateTime={entry.date}>{formatDate(entry.date)}</time>
              </AnchoredHeading>
            </div>
            <Prose>
              {GROUPS.every((group) => !entry[group]) ? (
                <p>{copy.maintenance}</p>
              ) : null}
              {GROUPS.map((group) => {
                const notes = entry[group];
                return notes ? (
                  <Fragment key={group}>
                    <h3 className={`${styles.group} ${styles[group]}`}>
                      {copy.groups[group]}
                    </h3>
                    <div data-derived="">
                      <Markdown
                        source={notes}
                        conceptLinks={seen.get(`${entry.version}/${group}`)}
                      />
                    </div>
                  </Fragment>
                ) : null;
              })}
              <p>
                <a href={entry.url} aria-describedby={id}>
                  {copy.fullNotes}
                </a>
              </p>
            </Prose>
          </section>
        );
      })}
      {stable.length > entries.length ? (
        <div className={styles.older}>
          <Prose>
            <p>
              {copy.older.before}{" "}
              <a href={snapshot.release.releasesUrl}>{copy.older.link}</a>
              {copy.older.after}
            </p>
          </Prose>
        </div>
      ) : null}
    </div>
  );
}
