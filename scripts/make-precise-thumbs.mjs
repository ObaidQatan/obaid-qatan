import { access, mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const WIDTH = 1600;
const HEIGHT = 900;
const PAD_X = Math.round(WIDTH * 0.08);
const PAD_Y = Math.round(HEIGHT * 0.08);
const CARD_W = WIDTH - PAD_X * 2;
const CARD_H = HEIGHT - PAD_Y * 2;
const CARD_X = PAD_X;
const CARD_Y = PAD_Y;
const RADIUS = 30;
const BACKDROP_BLUR = 100;
const SHADOW_OFFSET = 22;
const SHADOW_BLUR = 68;
const SHADOW_OPACITY = 0.14;

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function roundedCard(buffer) {
  const mask = Buffer.from(
    `<svg width="${CARD_W}" height="${CARD_H}"><rect x="0" y="0" width="${CARD_W}" height="${CARD_H}" rx="${RADIUS}" fill="black"/></svg>`
  );

  return sharp(buffer)
    .composite([{ input: mask, blend: "dest-in" }])
    .png()
    .toBuffer();
}

export async function generateThumbnail(source, output) {
  const image = sharp(source);
  const meta = await image.metadata();
  const srcW = meta.width;
  const srcH = meta.height;

  if (!srcW || !srcH) {
    throw new Error(`Could not read dimensions for ${source}`);
  }

  const blurredBackdrop = await sharp(source)
    .resize(WIDTH, HEIGHT, { fit: "cover" })
    .blur(BACKDROP_BLUR)
    .modulate({ brightness: 1.08, saturation: 0.65 })
    .png()
    .toBuffer();

  const paleWash = Buffer.from(
    `<svg width="${WIDTH}" height="${HEIGHT}"><rect x="0" y="0" width="${WIDTH}" height="${HEIGHT}" fill="white" fill-opacity="0.58"/></svg>`
  );

  const backdrop = await sharp(blurredBackdrop)
    .composite([{ input: paleWash }])
    .png()
    .toBuffer();

  const coverFill = await sharp(source)
    .resize(CARD_W, CARD_H, { fit: "cover" })
    .blur(36)
    .png()
    .toBuffer();

  const scale = Math.min(CARD_W / srcW, CARD_H / srcH);
  const containedW = Math.max(1, Math.round(srcW * scale));
  const containedH = Math.max(1, Math.round(srcH * scale));
  const containedLeft = Math.round((CARD_W - containedW) / 2);
  const containedTop = Math.round((CARD_H - containedH) / 2);

  const contained = await sharp(source)
    .resize(containedW, containedH, { fit: "fill" })
    .png()
    .toBuffer();

  const card = await roundedCard(
    await sharp({
      create: {
        width: CARD_W,
        height: CARD_H,
        channels: 4,
        background: { r: 0, g: 0, b: 0, alpha: 0 },
      },
    })
      .composite([
        { input: coverFill, left: 0, top: 0 },
        { input: contained, left: containedLeft, top: containedTop },
      ])
      .png()
      .toBuffer()
  );

  const shadowLayer = Buffer.from(
    `<svg width="${CARD_W}" height="${CARD_H}"><rect x="0" y="0" width="${CARD_W}" height="${CARD_H}" rx="${RADIUS}" fill="black" fill-opacity="${SHADOW_OPACITY}"/></svg>`
  );

  const shadow = await sharp({
    create: {
      width: CARD_W + SHADOW_BLUR * 2,
      height: CARD_H + SHADOW_BLUR * 2,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([{ input: shadowLayer, left: SHADOW_BLUR, top: SHADOW_BLUR }])
    .blur(SHADOW_BLUR)
    .png()
    .toBuffer();

  await mkdir(path.dirname(output), { recursive: true });
  await sharp(backdrop)
    .composite([
      { input: shadow, left: CARD_X - SHADOW_BLUR, top: CARD_Y - SHADOW_BLUR + SHADOW_OFFSET },
      { input: card, left: CARD_X, top: CARD_Y },
    ])
    .webp({ quality: 88 })
    .toFile(output);
}

function readFilters(argv) {
  const filters = [];

  for (let index = 0; index < argv.length; index += 1) {
    if (argv[index] === "--only" && argv[index + 1]) {
      filters.push(argv[index + 1]);
      index += 1;
    }
  }

  return filters;
}

async function main() {
  const manifestPath = path.join(__dirname, "precise-thumbnail-manifest.json");
  const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
  const filters = readFilters(process.argv.slice(2));
  const jobs = manifest.jobs.filter((job) =>
    filters.length === 0 ? true : filters.some((filter) => job.output.includes(filter))
  );

  if (jobs.length === 0) {
    throw new Error(`No manifest jobs matched: ${filters.join(", ")}`);
  }

  for (const job of jobs) {
    await access(job.source);
    await generateThumbnail(job.source, job.output);
    console.log(`written ${job.output}`);
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}
