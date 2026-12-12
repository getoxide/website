"use client";

import { useEffect, useRef, useState } from "react";
import { heroPaused, mountShader, type ShaderHandle } from "@/lib/hero-shader";
import { HERO_PAUSE_EVENT } from "./MarkToggle";
import styles from "./HeroMotion.module.css";

/**
 * The home hero's motion (ADR-0001 tier 2; Design system, Hero shader;
 * Budgets, Shader and Accessibility). The canvas sits over the static
 * gradient and fades in once the first frame is drawn; it mounts after first
 * paint (on idle, or after `load`) and never blocks it. Without WebGL it is
 * never shown and the gradient stays. The mark is the "Pause animation"
 * control (`MarkToggle`, WCAG 2.2.2): it announces a change with
 * `HERO_PAUSE_EVENT` on the section, and the shader freezes or resumes. A
 * saved pause is read here at mount, and the inline script in `Hero` applies
 * it to the section before first paint. Under reduced motion the shader
 * shows one still frame.
 */
export function HeroMotion() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = canvas.current;
    const section = el?.closest("[data-hero]");
    if (!el || !section) return;
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    const still = reducedMotion.matches;

    let cancelled = false;
    let handle: ShaderHandle | null = null;
    const start = () => {
      if (cancelled) return;
      handle = mountShader(el, section, {
        still,
        // Read now, not at mount: the visitor may have paused meanwhile.
        paused: heroPaused(),
        onReady: () => setReady(true),
      });
    };
    const onPause = (event: Event) =>
      handle?.setPaused(
        (event as CustomEvent<{ paused: boolean }>).detail.paused,
      );
    const onReducedMotionChange = (event: MediaQueryListEvent) =>
      handle?.setPaused(event.matches || heroPaused());
    section.addEventListener(HERO_PAUSE_EVENT, onPause);
    reducedMotion.addEventListener("change", onReducedMotionChange);
    // After first paint: on idle, else after `load`.
    let idle = 0;
    let timer = 0;
    const onLoad = () => {
      if (typeof requestIdleCallback === "function") {
        idle = requestIdleCallback(start, { timeout: 2000 });
      } else timer = setTimeout(start, 200) as unknown as number;
    };
    if (document.readyState === "complete") onLoad();
    else addEventListener("load", onLoad, { once: true });

    return () => {
      cancelled = true;
      removeEventListener("load", onLoad);
      if (idle) cancelIdleCallback(idle);
      clearTimeout(timer);
      section.removeEventListener(HERO_PAUSE_EVENT, onPause);
      reducedMotion.removeEventListener("change", onReducedMotionChange);
      handle?.destroy();
    };
  }, []);

  return (
    <canvas
      ref={canvas}
      className={`${styles.canvas} ${ready ? styles.ready : ""}`}
      aria-hidden="true"
    />
  );
}
