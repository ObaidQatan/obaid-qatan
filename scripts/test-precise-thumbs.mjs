import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { generateThumbnail } from "./make-precise-thumbs.mjs";

const output = path.join(
  process.cwd(),
  ".superpowers/sdd/2026-12-15-portfolio-thumbnail-refresh/test-cover.webp"
);

await mkdir(path.dirname(output), { recursive: true });
await generateThumbnail("public/portfolio/meja-os/en/tables.png", output);
const meta = await sharp(output).metadata();
assert.equal(meta.width, 1600);
assert.equal(meta.height, 900);
assert.equal(meta.format, "webp");

const darkOutput = path.join(
  process.cwd(),
  ".superpowers/sdd/2026-12-15-portfolio-thumbnail-refresh/test-liquid-glass-cover.webp"
);
await generateThumbnail("public/portfolio/liquid-glass-library/cover.png", darkOutput);
const { data, info } = await sharp(darkOutput)
  .raw()
  .toBuffer({ resolveWithObject: true });
const backdropPoints = [
  [30, 30],
  [1570, 30],
  [30, 870],
  [1570, 870],
  [800, 25],
  [800, 875],
];
const backdropLuminance = backdropPoints.reduce((sum, [x, y]) => {
  const index = (y * info.width + x) * info.channels;
  return sum + 0.2126 * data[index] + 0.7152 * data[index + 1] + 0.0722 * data[index + 2];
}, 0) / backdropPoints.length;
assert.ok(backdropLuminance > 140, `expected pale backdrop, got ${backdropLuminance}`);
console.log("precise thumbnail generator test passed");
