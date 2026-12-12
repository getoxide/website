import { preload } from "react-dom";
import { CAPTURE_SLOTS } from "@/content/captures";
import { loadCaptureManifest } from "@/lib/capture-manifest";
import {
  captureFile,
  frameSizes,
  srcSetOf,
  type CaptureEntry,
  type CaptureManifest,
} from "@/lib/captures";
import { CaptureVideo } from "./CaptureVideo";
import styles from "./Capture.module.css";

/** A 1×1 transparent GIF: what a media-scoped still loads elsewhere. */
export const BLANK =
  "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

const ALTS: Record<string, string> = Object.fromEntries(
  Object.entries(CAPTURE_SLOTS).map(([slot, { alt }]) => [slot, alt]),
);

/** The variant a still falls back to, and a video's poster: about 1280px. */
function middle(entry: CaptureEntry): number {
  return (
    entry.widths.find((w) => w >= 1280) ?? entry.widths[entry.widths.length - 1]
  );
}

/**
 * A real product capture in its frame (Design system, Capture frame; Budgets,
 * Product captures). A slot with no source file is not in the manifest and
 * renders nothing: never a placeholder or a mock-up. A still is a `<picture>`
 * with AVIF then WebP, an accurate `sizes` and the source's dimensions
 * reserved. A video is a muted loop with a poster that a client island plays
 * and pauses.
 * @param slot a key of `CAPTURE_SLOTS`
 * @param priority above the fold: not lazy-loaded
 * @param media a media query: the still is fetched and shown only where it
 *   matches; elsewhere a blank source keeps the browser from downloading it
 *   (hide the frame there with CSS)
 */
export function Capture({
  slot,
  priority = false,
  sizes = frameSizes,
  manifest = loadCaptureManifest(),
  media,
  alts = ALTS,
}: {
  slot: string;
  priority?: boolean;
  sizes?: string;
  manifest?: CaptureManifest;
  media?: string;
  alts?: Record<string, string>;
}) {
  const entry = manifest[slot];
  if (!entry) return null;
  const alt = alts[slot] ?? "";
  const fallback = captureFile(slot, middle(entry), "webp");

  if (entry.kind === "video") {
    return (
      <div className={styles.frame}>
        <CaptureVideo
          sources={entry.sources ?? []}
          poster={captureFile(slot, middle(entry), "avif")}
          width={entry.width}
          height={entry.height}
          label={alt}
          priority={priority}
        />
      </div>
    );
  }
  const preloadProps = {
    as: "image",
    type: "image/avif",
    imageSrcSet: srcSetOf(slot, entry, "avif"),
    imageSizes: sizes,
    fetchPriority: "high",
  } as const;
  // A media-scoped preload: `preload()` takes no media, so the link is
  // rendered (React hoists it into the head).
  const scopedPreload =
    priority && media ? (
      <link
        rel="preload"
        href={captureFile(slot, middle(entry), "avif")}
        media={media}
        {...preloadProps}
      />
    ) : null;
  if (priority && !media) {
    // Above the fold: found while the HTML is parsed, not after the CSS.
    preload(captureFile(slot, middle(entry), "avif"), preloadProps);
  }
  return (
    <div className={styles.frame}>
      {scopedPreload}
      <picture>
        <source
          type="image/avif"
          media={media}
          srcSet={srcSetOf(slot, entry, "avif")}
          sizes={sizes}
        />
        <source
          type="image/webp"
          media={media}
          srcSet={srcSetOf(slot, entry, "webp")}
          sizes={sizes}
        />
        {media ? <source srcSet={BLANK} /> : null}
        <img
          className={styles.media}
          src={fallback}
          width={entry.width}
          height={entry.height}
          alt={alt}
          loading={priority ? undefined : "lazy"}
          fetchPriority={priority ? "high" : undefined}
        />
      </picture>
    </div>
  );
}
