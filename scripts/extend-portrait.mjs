#!/usr/bin/env node
/**
 * The source photo cuts the left shoulder off at the frame edge. This widens
 * the canvas and completes the shoulder: the outline carries on along the
 * shoulder's own slope and rounds down into the upper arm. Next to the old
 * edge the real knit is mirrored in, fading into a fill made from the edge
 * colours smoothed down the column, so the sweater and its stripe carry on
 * without a seam or streaks. The fill shades a little towards the outer edge
 * so the arm reads as rounded. Equal padding goes on both sides so the face
 * stays centred.
 *
 *   node scripts/extend-portrait.mjs <in.png> <out-dir>
 *
 * Writes <out-dir>/portrait-color-full.png and public/images/portrait-color.webp.
 */
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const [input, outDir] = process.argv.slice(2);
if (!input || !outDir) {
  console.error("Usage: node scripts/extend-portrait.mjs <in.png> <out-dir>");
  process.exit(1);
}

const PAD = 130; // extra width on each side, in source pixels

const { data: src, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const W = info.width;
const H = info.height;
const NW = W + PAD * 2;
const out = Buffer.alloc(NW * H * 4);

// Copy the photo into the middle of the wider canvas.
for (let y = 0; y < H; y++) {
  src.copy(out, (y * NW + PAD) * 4, y * W * 4, (y + 1) * W * 4);
}

// First row where the body runs into the left edge.
let y0 = -1;
for (let y = 0; y < H && y0 < 0; y++) if (src[(y * W) * 4 + 3] > 128) y0 = y;
if (y0 < 0) throw new Error("The cut-out does not touch the left edge; nothing to extend.");

/** How far past the old edge the outline reaches on row y: the shoulder slope, easing into the arm. */
const reach = (y) => {
  const t = y - y0;
  if (t < 0) return 0;
  const fMax = 108;
  return fMax * (1 - Math.exp(-t / 32)) + t * 0.04;
};

const SAMPLE = 4; // columns averaged at the old edge
const SMOOTH = 9; // rows averaged either side, so the fill has no streaks
const BLEND = 24; // px over which the real knit fades into the smooth fill

// Edge colour per row, then smoothed down the column.
const edge = new Float32Array(H * 3);
for (let y = 0; y < H; y++) {
  for (let x = 0; x < SAMPLE; x++) {
    const i = (y * W + x) * 4;
    edge[y * 3] += src[i] / SAMPLE;
    edge[y * 3 + 1] += src[i + 1] / SAMPLE;
    edge[y * 3 + 2] += src[i + 2] / SAMPLE;
  }
}
const smooth = new Float32Array(H * 3);
for (let y = 0; y < H; y++) {
  let n = 0;
  for (let d = -SMOOTH; d <= SMOOTH; d++) {
    const yy = y + d;
    if (yy < y0 || yy >= H) continue;
    smooth[y * 3] += edge[yy * 3];
    smooth[y * 3 + 1] += edge[yy * 3 + 1];
    smooth[y * 3 + 2] += edge[yy * 3 + 2];
    n++;
  }
  if (n) for (let c = 0; c < 3; c++) smooth[y * 3 + c] /= n;
}

for (let y = y0; y < H; y++) {
  const edgeAlpha = src[(y * W) * 4 + 3];
  if (edgeAlpha < 8) continue;
  const f = reach(y);
  for (let k = 0; k < PAD; k++) {
    // k = distance left of the old edge (0 is the column just outside it).
    const coverage = Math.max(0, Math.min(1, f - k + 0.5)); // soft one-pixel edge
    if (coverage <= 0) break;
    const mi = (y * W + Math.min(W - 1, k)) * 4; // the knit, mirrored across the old edge
    const w = Math.min(1, k / BLEND);
    const shade = 1 - 0.14 * Math.pow(Math.min(1, k / Math.max(1, f)), 1.6); // rounder towards the outside
    const di = (y * NW + (PAD - 1 - k)) * 4;
    for (let c = 0; c < 3; c++) {
      out[di + c] = Math.round((src[mi + c] * (1 - w) + smooth[y * 3 + c] * w) * shade);
    }
    out[di + 3] = Math.round(edgeAlpha * coverage);
  }
}

const img = sharp(out, { raw: { width: NW, height: H, channels: 4 } });
const fullPng = path.join(outDir, "portrait-color-full.png");
await img.clone().png().toFile(fullPng);

// Web copy at 900px tall, same as the old square file's size.
const webH = 900;
const webW = Math.round((NW / H) * webH);
const web = await img.clone().resize(webW, webH).webp({ quality: 88, alphaQuality: 100 }).toFile(path.join(ROOT, "public/images/portrait-color.webp"));
console.log(`extended ${W}x${H} -> ${NW}x${H} (left edge from row ${y0}); web ${web.width}x${web.height}, ${Math.round(web.size / 1024)} KB`);
