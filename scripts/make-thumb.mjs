import sharp from "sharp";

const SRC = "public/portfolio/glarewave/en/viewer.png";
const OUT = "public/portfolio/glarewave/en/thumb-baseline.png";

const meta = await sharp(SRC).metadata();
console.log("source:", meta.width, "x", meta.height);

// Canvas: widescreen 16:9
const W = 1600;
const H = 900;

// Card: fits inside canvas with margins, keeps source aspect ratio (1800x1125)
const CARD_W = 1180;
const CARD_H = Math.round((CARD_W * meta.height) / meta.width); // 738
const CARD_X = Math.round((W - CARD_W) / 2);
const CARD_Y = Math.round((H - CARD_H) / 2) - 20; // slight lift for shadow room
const RADIUS = 28;

// 1) Ambient background: cover-crop, heavy blur, slight darkening
const bg = await sharp(SRC)
  .resize(W, H, { fit: "cover" })
  .blur(60)
  .modulate({ brightness: 0.75, saturation: 1.1 })
  .png()
  .toBuffer();

// 2) Card with rounded corners
const card = await sharp(SRC)
  .resize(CARD_W, CARD_H, { fit: "fill" })
  .composite([
    {
      input: Buffer.from(
        `<svg width="${CARD_W}" height="${CARD_H}"><rect x="0" y="0" width="${CARD_W}" height="${CARD_H}" rx="${RADIUS}" fill="black"/></svg>`
      ),
      blend: "dest-in",
    },
  ])
  .png()
  .toBuffer();

// 3) Diffused drop shadow: rounded black rect, blurred + offset
const shadowPad = 70;
const shadowLayer = await sharp(
  Buffer.from(
    `<svg width="${CARD_W}" height="${CARD_H}"><rect x="0" y="0" width="${CARD_W}" height="${CARD_H}" rx="${RADIUS}" fill="black" fill-opacity="0.55"/></svg>`
  )
)
  .png()
  .toBuffer();

const shadow = await sharp({
  create: {
    width: CARD_W + shadowPad * 2,
    height: CARD_H + shadowPad * 2,
    channels: 4,
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  },
})
  .composite([{ input: shadowLayer, left: shadowPad, top: shadowPad }])
  .blur(35)
  .png()
  .toBuffer();

// 4) Compose final canvas
await sharp(bg)
  .composite([
    { input: shadow, left: CARD_X - shadowPad, top: CARD_Y - shadowPad + 22 },
    { input: card, left: CARD_X, top: CARD_Y },
  ])
  .png({ compressionLevel: 9 })
  .toFile(OUT);

const out = await sharp(OUT).metadata();
console.log("written:", OUT, out.width, "x", out.height);
