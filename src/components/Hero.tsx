import { Fragment, type CSSProperties } from "react";
import { COPY, GITHUB_REPO_URL } from "@/content/copy";
import { PAGES } from "@/content/pages";
import type { CaptureManifest } from "@/lib/captures";
import { SNAPSHOT, tokensOf, type Snapshot } from "@/lib/snapshot";
import { Button } from "./Button";
import { Capture } from "./Capture";
import { HeroMotion } from "./HeroMotion";
import { MarkToggle } from "./MarkToggle";
import styles from "./Hero.module.css";

/** Above the 860px breakpoint: a phone's home shows no hero capture. */
export const HERO_CAPTURE_MEDIA = "(min-width: 861px)";

// Must match PAUSED_KEY in `@/lib/hero-shader` (asserted in Hero.test.ts).
const EARLY = `try{var s=document.currentScript.parentElement;s.setAttribute("data-reveal","");if(localStorage.getItem("oxide-hero-paused")==="1")s.setAttribute("data-paused","")}catch(e){}`;

/**
 * The home hero (Copy deck, Home → Hero, frozen; Design system, Animated
 * mark and Capture frame): the centred mark, the H1 and subheadline, the two
 * buttons and the platform line, over a static radial gradient in `--ox-*`
 * colours so it is complete without WebGL or JavaScript. The H1 is the LCP
 * element: text in the HTML, never waiting for the capture. The hero capture
 * rises over the bottom of the hero, on wide screens only: below 860px it is
 * neither shown nor downloaded. With no source file there is no frame.
 * While no release exists at all the primary reads "Get Oxide".
 */
export function Hero({
  snapshot = SNAPSHOT,
  manifest,
}: {
  snapshot?: Snapshot;
  manifest?: CaptureManifest;
}) {
  const copy = COPY.hero;
  const none = snapshot.release.state === "none";
  const platforms = tokensOf(snapshot)("platforms");
  return (
    <>
      <section className={styles.hero} data-hero="" suppressHydrationWarning>
        {/* Runs while the HTML is parsed, before the hero first paints: marks
            a full load (the headline reveal plays; a client navigation never
            runs this script) and applies a saved "Pause animation" so a
            paused visitor never sees a frame of motion. */}
        <script dangerouslySetInnerHTML={{ __html: EARLY }} />
        <div className={styles.gradient} aria-hidden="true" />
        <HeroMotion />
        <div className={styles.inner}>
          <MarkToggle />
          <h1 className={styles.title}>
            {PAGES.home.h1.split(" ").map((word, i, words) => (
              <Fragment key={i}>
                <span
                  className={styles.word}
                  style={{ "--i": i } as CSSProperties}
                >
                  {word}
                </span>
                {i < words.length - 1 ? " " : null}
              </Fragment>
            ))}
          </h1>
          <p className={styles.subheadline}>{copy.subheadline}</p>
          <div className={styles.buttons}>
            <Button href="/download" variant="primary" icon="download">
              {none ? copy.getOxide : copy.download}
            </Button>
            <Button href={GITHUB_REPO_URL} variant="ghost" icon="mark-github">
              {copy.github}
            </Button>
          </div>
          <p className={styles.platforms}>
            {platforms ? `${platforms} · ` : ""}
            {copy.platformSuffix}
          </p>
        </div>
      </section>
      <div className={styles.shot}>
        <Capture
          slot="hero"
          priority
          media={HERO_CAPTURE_MEDIA}
          manifest={manifest}
        />
      </div>
    </>
  );
}
