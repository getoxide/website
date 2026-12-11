import { COPY } from "@/content/copy";
import styles from "./Performance.module.css";

/**
 * Home → Performance (Copy deck): the statement beside two measured figures,
 * numbers only, linking to how they were measured on `/features`.
 */
export function Performance() {
  const { heading, sentence, figures, link } = COPY.performance.home;
  return (
    <section className={styles.performance} aria-labelledby="performance">
      <div>
        <h2 id="performance" className={styles.heading}>
          {heading}
        </h2>
        <p className={styles.sentence}>{sentence}</p>
        <a className={styles.link} href={link.href}>
          {link.label}
        </a>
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
