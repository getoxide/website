// `pnpm build:captures`: the capture pipeline (docs/spec/budgets.md, Product
// captures). Reads the source PNGs of `assets/captures/`, writes AVIF and WebP
// at 640, 960, 1280, 1920 and 2560 px (never above the source) and a manifest
// with the dimensions into `public/captures/`. The output is not committed.
// A video slot also copies its MP4s (`<slot>.av1.mp4` first, then
// `<slot>.mp4`), the PNG being its poster. A slot with no source file is left
// out of the manifest, so it renders nothing, and is listed here.
import { createHash } from "node:crypto";
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import {
  CAPTURE_FORMATS,
  CAPTURE_WIDTHS,
  CAPTURES_URL,
  widthsFor,
} from "../src/lib/captures.ts";

const kb = (bytes) => `${(bytes / 1000).toFixed(1)} kB`;

function fileDigest(path) {
  if (!existsSync(path)) return "missing";
  return createHash("sha256").update(readFileSync(path)).digest("hex");
}

function computeFingerprint(sourceDir, slots) {
  const hash = createHash("sha256");
  hash.update(
    JSON.stringify({
      v: "v1",
      widths: CAPTURE_WIDTHS,
      formats: CAPTURE_FORMATS,
    }),
  );
  const sorted = Object.entries(slots).sort(([a], [b]) => a.localeCompare(b));
  for (const [slot, config] of sorted) {
    hash.update(
      JSON.stringify({
        slot,
        kind: config.kind,
        quality: config.quality ?? 60,
        png: fileDigest(join(sourceDir, `${slot}.png`)),
        av1: fileDigest(join(sourceDir, `${slot}.av1.mp4`)),
        mp4: fileDigest(join(sourceDir, `${slot}.mp4`)),
      }),
    );
  }
  return hash.digest("hex");
}

function checkCeilings(outDir, slots) {
  const violations = [];
  for (const [slot, config] of Object.entries(slots)) {
    const { ceiling } = config;
    if (!ceiling) continue;
    for (const format of CAPTURE_FORMATS) {
      const name = `${slot}-${ceiling.width}.${format}`;
      const file = join(outDir, name);
      if (!existsSync(file)) continue;
      const bytes = statSync(file).size;
      if (bytes > ceiling.bytes) {
        violations.push(
          `${name} ${kb(bytes)} > ${kb(ceiling.bytes)} (the variant served at 2×)`,
        );
      }
    }
  }
  return violations;
}

function cacheValid(outDir, manifest) {
  for (const [slot, entry] of Object.entries(manifest)) {
    if (!entry || !Array.isArray(entry.widths)) return false;
    for (const w of entry.widths) {
      for (const format of CAPTURE_FORMATS) {
        if (!existsSync(join(outDir, `${slot}-${w}.${format}`))) return false;
      }
    }
    if (entry.sources) {
      for (const s of entry.sources) {
        if (!existsSync(join(outDir, basename(s.src)))) return false;
      }
    }
  }
  return true;
}

/**
 * @param {{
 *   sourceDir: string,
 *   outDir: string,
 *   slots: Record<string, { kind: "image" | "video", quality?: number, ceiling?: { width: number, bytes: number } }>,
 *   cacheFile?: string,
 * }} options
 * @returns {Promise<{ manifest: object, empty: string[], violations: string[], cached: boolean }>}
 */
export async function buildCaptures({ sourceDir, outDir, slots, cacheFile }) {
  const hash = computeFingerprint(sourceDir, slots);
  const manifestPath = join(outDir, "manifest.json");
  if (
    cacheFile &&
    existsSync(cacheFile) &&
    readFileSync(cacheFile, "utf8").trim() === hash &&
    existsSync(manifestPath)
  ) {
    try {
      const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
      if (cacheValid(outDir, manifest)) {
        const empty = Object.keys(slots).filter((slot) => !(slot in manifest));
        const violations = checkCeilings(outDir, slots);
        return { manifest, empty, violations, cached: true };
      }
    } catch {
      // Fall through to full rebuild when cached manifest is unreadable.
    }
  }

  rmSync(outDir, { recursive: true, force: true });
  mkdirSync(outDir, { recursive: true });
  const manifest = {};
  const empty = [];

  for (const [slot, config] of Object.entries(slots)) {
    const png = join(sourceDir, `${slot}.png`);
    const videos = [
      ["av1.mp4", 'video/mp4; codecs="av01.0.08M.08"'],
      ["mp4", "video/mp4"],
    ]
      .map(([ext, type]) => ({
        ext,
        type,
        file: join(sourceDir, `${slot}.${ext}`),
      }))
      .filter((v) => existsSync(v.file));
    if (!existsSync(png) || (config.kind === "video" && videos.length === 0)) {
      empty.push(slot);
      continue;
    }

    const { width, height } = await sharp(png).metadata();
    const widths = widthsFor(width);
    await Promise.all(
      widths.flatMap((w) => [
        sharp(png)
          .resize({ width: w })
          .avif({ quality: config.quality ?? 60, effort: 6 })
          .toFile(join(outDir, `${slot}-${w}.avif`)),
        sharp(png)
          .resize({ width: w })
          .webp({ quality: 78 })
          .toFile(join(outDir, `${slot}-${w}.webp`)),
      ]),
    );
    const entry = { kind: config.kind, width, height, widths };
    if (config.kind === "video") {
      entry.sources = videos.map((v) => {
        const name = `${slot}.${v.ext}`;
        copyFileSync(v.file, join(outDir, name));
        return { src: `${CAPTURES_URL}/${name}`, type: v.type };
      });
    }
    manifest[slot] = entry;
  }

  writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
  if (cacheFile) {
    mkdirSync(dirname(cacheFile), { recursive: true });
    writeFileSync(cacheFile, hash);
  }
  const violations = checkCeilings(outDir, slots);
  return { manifest, empty, violations, cached: false };
}

async function main() {
  const { CAPTURE_SLOTS } = await import("../src/content/captures.ts");
  const root = new URL("..", import.meta.url);
  const { manifest, empty, violations, cached } = await buildCaptures({
    sourceDir: fileURLToPath(new URL("assets/captures", root)),
    outDir: fileURLToPath(new URL("public/captures", root)),
    slots: CAPTURE_SLOTS,
    cacheFile: fileURLToPath(new URL(".next/cache/captures.hash", root)),
  });
  console.log(
    cached
      ? `Captures: ${Object.keys(manifest).length} slot(s) up to date (cached).`
      : `Captures: ${Object.keys(manifest).length} slot(s) built (${Object.keys(manifest).join(", ") || "none"}).`,
  );
  if (empty.length > 0) {
    console.log(
      `Empty slots, rendered as nothing: ${empty.join(", ")}. Drop the source into assets/captures/ (getoxide/website#15).`,
    );
  }
  if (violations.length > 0) {
    console.error("Capture budgets failed (docs/spec/budgets.md):");
    for (const v of violations) console.error(`  - ${v}`);
    process.exit(1);
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
