import { COPY } from "@/content/copy";
import styles from "./Performance.module.css";

/**
 * Home → Performance (Copy deck): the statement beside two measured figures,
 * numbers only.
 */
export function Performance() {
  const { heading, sentence, figures } = COPY.performance.home;
  return (
    <section className={styles.performance} aria-labelledby="performance">
      <div>
        <h2 id="performance" className={styles.heading}>
          {heading}
        </h2>
        <p className={styles.sentence}>{sentence}</p>
      </div>
      <dl className={styles.figures}>
        {figures.map((figure) => (
          <div key={figure.label} className={styles.figure}>
            <dt className={styles.label}>{figure.label}</dt>
            <dd className={styles.value}>{figure.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
