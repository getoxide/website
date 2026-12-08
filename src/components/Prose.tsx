import type { ReactNode } from "react";
import styles from "./Prose.module.css";

/**
 * Reading styles for derived Markdown and MDX (Design system, Prose): docs,
 * guides, changelog and FAQ, at the prose width.
 */
export function Prose({
  children,
  id,
  derived,
}: {
  children: ReactNode;
  id?: string;
  derived?: boolean;
}) {
  return (
    <div
      id={id}
      className={styles.prose}
      data-derived={derived ? "" : undefined}
    >
      {children}
    </div>
  );
}
