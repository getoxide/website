"use client";

import { useEffect, useState } from "react";
import { heroPaused, setHeroPaused } from "@/lib/hero-shader";
import { OxideMark } from "./OxideMark";
import styles from "./MarkToggle.module.css";

/** Dispatched on the hero section when the visitor pauses or plays it. */
export const HERO_PAUSE_EVENT = "oxide:hero-pause";

/**
 * The home hero's animated mark, which is also its "Pause animation" control
 * (Budgets, Accessibility, WCAG 2.2.2). Pressing the mark closes its eyes and
 * freezes the hero: the eyes, the headline reveal (`data-paused` on the hero
 * section) and the shader (`HeroMotion` listens for `HERO_PAUSE_EVENT`). The
 * choice persists in `localStorage`; the inline script in `Hero` applies it
 * before first paint. A caption under the mark names the action on hover and
 * focus, and stays while paused.
 *
 * Without JavaScript, and under reduced motion (nothing moves, so nothing to
 * pause), the mark is plain decoration: no control that would do nothing.
 */
export function MarkToggle() {
  const [paused, setPaused] = useState<boolean | null>(null);

  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      // Reads the saved choice after hydration: the server cannot know it.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPaused(query.matches ? null : heroPaused());
    };
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  if (paused === null) return <OxideMark animated />;

  function toggle(event: React.MouseEvent<HTMLButtonElement>) {
    const next = !paused;
    setPaused(next);
    setHeroPaused(next);
    const section = event.currentTarget.closest("[data-hero]");
    if (next) section?.setAttribute("data-paused", "");
    else section?.removeAttribute("data-paused");
    section?.dispatchEvent(
      new CustomEvent(HERO_PAUSE_EVENT, { detail: { paused: next } }),
    );
  }

  const label = paused ? "Play animation" : "Pause animation";
  return (
    <button
      type="button"
      className={styles.toggle}
      data-paused={paused ? "" : undefined}
      aria-label={label}
      onClick={toggle}
    >
      <OxideMark animated />
      <span className={styles.caption} aria-hidden="true">
        {label}
      </span>
    </button>
  );
}
