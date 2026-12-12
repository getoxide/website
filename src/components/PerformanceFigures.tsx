import { COPY } from "@/content/copy";
import { featureSections } from "@/lib/features";
import { SNAPSHOT } from "@/lib/snapshot";
import { Reveal } from "./Reveal";
import groupStyles from "./FeatureSections.module.css";
import styles from "./PerformanceFigures.module.css";

/**
 * `/features` → Performance (Copy deck): a group after the feature groups,
 * numbered after them, with the measured figures as panels and the note
 * saying how they were measured.
 */
export function PerformanceFigures() {
  const { heading, sentence, figures, note } = COPY.performance.features;
  const index = featureSections(SNAPSHOT).length + 1;
  return (
    <section className={groupStyles.group} aria-labelledby="performance">
      <header className={groupStyles.groupHeader}>
        <span className={groupStyles.groupIndex} aria-hidden="true">
          {String(index).padStart(2, "0")}
        </span>
        <h2 id="performance" className={groupStyles.groupHeading}>
          {heading}
        </h2>
        <p className={groupStyles.groupSentence}>{sentence}</p>
      </header>
      <ul role="list" className={`${groupStyles.grid} ${styles.list}`}>
        {figures.map((figure) => (
          <li key={figure.label}>
            <Reveal className={groupStyles.feature}>
              <p className={styles.value}>{figure.value}</p>
              <p className={styles.label}>{figure.label}</p>
              <p className={groupStyles.detail}>{figure.detail}</p>
            </Reveal>
          </li>
        ))}
      </ul>
      <p className={styles.note}>{note}</p>
    </section>
  );
}
