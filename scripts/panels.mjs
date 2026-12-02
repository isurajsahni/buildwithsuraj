/**
 * Recomposes a wide device mockup into other card shapes without cutting
 * anything off: it finds where the devices are, scales them to fit the new
 * shape with even breathing room, and grows the soft gradient background
 * outwards to fill the rest.
 */
import sharp from "sharp";

/** Bounding box of the detailed part of the image (the devices), in source pixels. */
export async function contentBox(file) {
  const probeW = 480;
  const { data, info } = await sharp(file, { failOn: "none" })
    .resize({ width: probeW })
    .greyscale()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const col = new Float64Array(w);
  const row = new Float64Array(h);
  for (let y = 1; y < h; y++) {
    for (let x = 1; x < w; x++) {
      const i = y * w + x;
      const g = Math.abs(data[i] - data[i - 1]) + Math.abs(data[i] - data[i - w]);
      if (g > 6) {
        col[x] += g;
        row[y] += g;
      }
    }
  }
  const edge = (arr) => {
    const peak = Math.max(...arr);
    const thr = peak * 0.04;
    let a = 0;
    let b = arr.length - 1;
    while (a < b && arr[a] < thr) a++;
    while (b > a && arr[b] < thr) b--;
    return [a, b];
  };
  const [x0, x1] = edge(col);
  const [y0, y1] = edge(row);
  const meta = await sharp(file, { failOn: "none" }).metadata();
  const k = meta.width / w;
  return { x0: x0 * k, y0: y0 * k, x1: x1 * k, y1: y1 * k, srcW: meta.width, srcH: meta.height };
}

/** Alpha mask (255 = keep) that fades out along the sides that border grown background. */
function featherMask(w, h, sides, size) {
  const buf = Buffer.alloc(w * h);
  const ramp = (d) => Math.min(1, Math.max(0, d / size));
  for (let y = 0; y < h; y++) {
    const fy = (sides.t ? ramp(y) : 1) * (sides.b ? ramp(h - 1 - y) : 1);
    for (let x = 0; x < w; x++) {
      const fx = (sides.l ? ramp(x) : 1) * (sides.r ? ramp(w - 1 - x) : 1);
      const a = fx * fy;
      // Smoothstep for a softer join.
      buf[y * w + x] = Math.round(255 * a * a * (3 - 2 * a));
    }
  }
  return buf;
}

/**
 * Build one card-shaped image.
 * @param {string} file source image
 * @param {object} box content box from contentBox()
 * @param {{w:number,h:number,fitW:number,fitH:number,anchor:"center"|"bottom",maxScale?:number}} shape
 */
export async function recompose(file, box, shape) {
  const { w: W, h: H } = shape;
  const cw = box.x1 - box.x0;
  const ch = box.y1 - box.y0;
  let s = Math.min((W * shape.fitW) / cw, (H * shape.fitH) / ch);
  // Never let the background gap at the sides look like a letterbox: the
  // original must at least span the width it would naturally fill.
  s = Math.min(s, shape.maxScale ?? Infinity);
  const SW = Math.round(box.srcW * s);
  const SH = Math.round(box.srcH * s);
  const cxMid = ((box.x0 + box.x1) / 2) * s;
  const ox = Math.round(W / 2 - cxMid);
  // Mockups often run off their bottom edge (a laptop base), so "bottom"
  // keeps the original bottom edge flush with the card's: nothing to invent below.
  const oy = shape.anchor === "bottom" ? H - SH : Math.round(H / 2 - ((box.y0 + box.y1) / 2) * s);

  // The part of the scaled image that lands on the canvas.
  const left = Math.max(0, -ox);
  const top = Math.max(0, -oy);
  const right = Math.min(SW, W - ox);
  const bottom = Math.min(SH, H - oy);
  const lw = right - left;
  const lh = bottom - top;
  const layer = await sharp(file, { failOn: "none" })
    .resize(SW, SH)
    .extract({ left, top, width: lw, height: lh })
    .toBuffer();

  const px = Math.max(0, ox);
  const py = Math.max(0, oy);
  const grow = { left: px, top: py, right: W - px - lw, bottom: H - py - lh };

  // Background: the same pixels with their edges copied outwards, blurred soft.
  const base = await sharp(layer)
    .extend({ ...grow, extendWith: "copy" })
    .blur(Math.max(8, Math.round(Math.min(W, H) / 28)))
    .toBuffer();

  // Sharp layer, feathered where it meets grown background.
  const feather = Math.max(1, Math.round(Math.min(lw, lh) * 0.12));
  const alpha = featherMask(lw, lh, { l: grow.left > 0, r: grow.right > 0, t: grow.top > 0, b: grow.bottom > 0 }, feather);
  const soft = await sharp(layer)
    .removeAlpha()
    .joinChannel(alpha, { raw: { width: lw, height: lh, channels: 1 } })
    .png()
    .toBuffer();

  const out = await sharp(base).composite([{ input: soft, left: px, top: py }]).png().toBuffer();
  return sharp(out);
}

/** Mean brightness (0..1) of a horizontal band of an image, for choosing text colour. */
export async function bandLuminance(img, from, to) {
  const { data, info } = await img.clone().resize(64, 64, { fit: "fill" }).greyscale().raw().toBuffer({ resolveWithObject: true });
  let sum = 0;
  let n = 0;
  for (let y = Math.floor(from * info.height); y < Math.ceil(to * info.height); y++) {
    for (let x = 0; x < info.width; x++) {
      sum += data[y * info.width + x];
      n++;
    }
  }
  return sum / n / 255;
}
