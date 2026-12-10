import { COPY } from "@/content/copy";
import { CONSENT_SCRIPT } from "@/lib/consent";
import {
  GOATCOUNTER_ENDPOINT,
  GOATCOUNTER_IS_PLACEHOLDER,
  GOATCOUNTER_SCRIPT,
} from "@/lib/measurement";
import { Icon } from "./Icon";
import styles from "./ConsentBanner.module.css";

/**
 * GDPR / Garante-compliant opt-in consent banner for GoatCounter analytics.
 *
 * Server Component + tiny inline script (no `"use client"`), so reading pages
 * keep zero React hydration overhead. Hidden by default so no-JS visitors and
 * returning visitors never see a dead or flashing banner; zero third-party
 * requests occur until explicit acceptance.
 */
export function ConsentBanner() {
  const copy = COPY.consent;
  return (
    <>
      <aside
        id="consent-banner"
        className={styles.banner}
        role="region"
        aria-label={copy.regionLabel}
        tabIndex={-1}
        data-consent-banner=""
        data-gc-script={GOATCOUNTER_SCRIPT}
        data-gc-endpoint={GOATCOUNTER_ENDPOINT}
        data-gc-placeholder={GOATCOUNTER_IS_PLACEHOLDER ? "true" : "false"}
        hidden
      >
        <div className={styles.header}>
          <p className={styles.title}>{copy.title}</p>
          <button
            type="button"
            className={styles.close}
            aria-label={copy.closeLabel}
            data-consent-close=""
          >
            <Icon name="x" />
          </button>
        </div>
        <p className={styles.body}>
          {copy.body} <a href="/privacy#cookies">{copy.policyLink}</a>.
        </p>
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.action}
            data-consent-reject=""
          >
            {copy.reject}
          </button>
          <button
            type="button"
            className={styles.action}
            data-consent-accept=""
          >
            {copy.accept}
          </button>
        </div>
      </aside>
      <script dangerouslySetInnerHTML={{ __html: CONSENT_SCRIPT }} />
    </>
  );
}
