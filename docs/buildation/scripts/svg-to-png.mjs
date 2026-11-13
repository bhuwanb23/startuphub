#!/usr/bin/env node
/**
 * Render the StartupHub buildation SVGs to PNG.
 *
 *   node docs/buildation/scripts/svg-to-png.mjs
 *
 * Source SVGs are never modified. Transparent variants are produced from an
 * in-memory copy with the background <rect> removed.
 */

import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import path from "node:path";
import fs from "node:fs/promises";

const require = createRequire(import.meta.url);

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..", "..", "..");
const SVG_DIR = path.join(ROOT, "docs", "buildation", "svg");
const PNG_DIR = path.join(ROOT, "docs", "buildation", "png");
const PNG_TRANSPARENT_DIR = path.join(PNG_DIR, "transparent");

/** sharp is not a dependency of this folder; borrow it from the app workspace. */
function loadSharp() {
  const candidates = [
    "sharp",
    path.join(ROOT, "node_modules", "sharp"),
    path.join(ROOT, "startuphub-visual-design-direction", "node_modules", "sharp"),
  ];
  for (const id of candidates) {
    try {
      return require(id);
    } catch {
      /* try next */
    }
  }
  throw new Error(
    "sharp not found. Install it with: npm i -D sharp  (or run from the app workspace)",
  );
}

const SCALE = 2; // 1200x600 -> 2400x1200
const DENSITY = 72 * SCALE;

const FILES = ["novelty", "value-proposition"];

/** Remove the opaque background rect so the PNG keeps alpha transparency. */
function stripBackground(svg) {
  const stripped = svg.replace(
    /<rect\s+width="1200"\s+height="600"\s+rx="28"\s+fill="#F7FAFF"\s*\/>/,
    "",
  );
  if (stripped === svg) {
    throw new Error("background rect not found - the SVG may have changed");
  }
  return stripped;
}

async function render(svgText, outPath) {
  const sharp = loadSharp();
  const buffer = await sharp(Buffer.from(svgText), { density: DENSITY })
    .png({ compressionLevel: 9 })
    .toBuffer();
  await fs.writeFile(outPath, buffer);
  const { width, height } = await sharp(buffer).metadata();
  console.log(`  ${path.relative(ROOT, outPath)}  ${width}x${height}`);
}

async function main() {
  await fs.mkdir(PNG_DIR, { recursive: true });
  await fs.mkdir(PNG_TRANSPARENT_DIR, { recursive: true });

  for (const name of FILES) {
    const svgPath = path.join(SVG_DIR, `${name}.svg`);
    const svgText = await fs.readFile(svgPath, "utf8");

    console.log(name);
    await render(svgText, path.join(PNG_DIR, `${name}.png`));
    await render(stripBackground(svgText), path.join(PNG_TRANSPARENT_DIR, `${name}.png`));
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
