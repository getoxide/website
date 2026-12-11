import { Fragment } from "react";
import { COPY } from "@/content/copy";
import styles from "./TrustLine.module.css";

/**
 * The trust line (Copy deck, Footer), its items kept whole: a narrow line
 * breaks between "·"-separated items, never inside one. The text is the Copy
 * deck's, unchanged.
 */
export function TrustLine({ className }: { className?: string }) {
  const items = COPY.footer.trustLine.split(" · ");
  return (
    <p className={className}>
      {items.map((item, i) => (
        <Fragment key={item}>
          {i > 0 && " · "}
          <span className={styles.item}>{item}</span>
        </Fragment>
      ))}
    </p>
  );
}
