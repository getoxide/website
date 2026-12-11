import { token } from "@/lib/snapshot";
import { DeckText } from "./DeckText";
import { TrustLine } from "./TrustLine";
import styles from "./DefinitionLine.module.css";

/**
 * The canonical definition, centred under the hero, then the trust line
 * (Copy deck, Home; Design system, Definition line). The definition renders
 * from the Snapshot, never typed here, and is marked so `check:copy` holds it
 * to the Snapshot's text.
 */
export function DefinitionLine() {
  return (
    <section className={styles.definition} aria-label="What Oxide is">
      <p className={styles.sentence} data-testid="definition">
        <DeckText source={token("definition")!} />
      </p>
      <TrustLine className={styles.trust} />
    </section>
  );
}
