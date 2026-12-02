#!/usr/bin/env node
/**
 * Builds laptop-and-phone mockups (2000 x 1080, the same format as the
 * studio images) for projects that have no image of their own.
 *
 *   node scripts/make-mockups.mjs && npm run assets
 *
 * Live sites use real screenshots from .sources/screens/<key>-desk.png
 * (1440 x 900 at 2x) and <key>-mob.png (390 x 844 at 3x). Projects without a
 * working site get a cover screen with their name, type and stack: a title
 * card, never an invented interface. Output goes to .sources/case/made__<key>.webp.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SCREENS = path.join(ROOT, ".sources", "screens");
const OUT = path.join(ROOT, ".sources", "case");

/** key -> background gradient, and cover text for projects without screenshots. */
const projects = {
  anisha: { from: "#ffe7d1", to: "#ff9b54" },
  dinemate: { from: "#f6ebff", to: "#c48bff" },
  "gopal-bakery": { from: "#fff3cf", to: "#f5b433" },
  taskflow: { from: "#dde9ff", to: "#78a2ff", title: "TaskFlow", type: "Web application", stack: ["Next.js", "Node.js", "MongoDB", "Web Push"] },
  artnest: { from: "#ffe3ee", to: "#ff8db0", title: "ArtNest", type: "E-commerce application", stack: ["Next.js", "Redux", "Razorpay", "Cloudinary"] },
  streamflow: { from: "#dcfbec", to: "#46cf9c", title: "StreamFlow", type: "HLS video player", stack: ["React", "Vite", "hls.js", "Express"] },
  "reel-downloader": { from: "#ffe6e1", to: "#ff7867", title: "Reel Downloader", type: "Progressive web app", stack: ["React", "PWA", "Express", "FFmpeg"] },
  ramji: { from: "#fdf3d6", to: "#e8a13a", title: "Ram Ji Tent House and Catering", type: "Website", stack: ["HTML", "CSS", "JavaScript"] },
  "time-tracker": { from: "#eae8ff", to: "#8a7cf6", title: "Time Tracker", type: "Web and desktop app", stack: ["Next.js", "Supabase", "Tauri", "Zustand"] },
};

// Geometry, in canvas pixels.
const W = 2000;
const H = 1080;
const LAP = { x: 200, y: 196, w: 1320, h: 836, bezel: 20, r: 30 };
const SCREEN = { x: LAP.x + LAP.bezel, y: LAP.y + LAP.bezel, w: LAP.w - LAP.bezel * 2, h: LAP.h - LAP.bezel * 2 };
const BASE = { x: 130, y: LAP.y + LAP.h, w: 1460, h: 34 };
const PHONE = { x: 1436, y: 352, w: 330, h: 690, bezel: 12, r: 54 };
const PSCREEN = { x: PHONE.x + PHONE.bezel, y: PHONE.y + PHONE.bezel, w: PHONE.w - PHONE.bezel * 2, h: PHONE.h - PHONE.bezel * 2, r: 43 };

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

function wrap(text, max) {
  const lines = [];
  let line = "";
  for (const word of text.split(" ")) {
    if ((line + " " + word).trim().length > max && line) {
      lines.push(line);
      line = word;
    } else line = (line + " " + word).trim();
  }
  if (line) lines.push(line);
  return lines;
}

/** Everything behind the screens: gradient, shadows, device bodies. */
function backdrop({ from, to }) {
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient>
    <linearGradient id="base" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e4e6ea"/><stop offset="0.55" stop-color="#b9bcc3"/><stop offset="1" stop-color="#8d9099"/></linearGradient>
    <linearGradient id="rim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a3b40"/><stop offset="1" stop-color="#121316"/></linearGradient>
    <filter id="soft" x="-20%" y="-20%" width="140%" height="160%"><feGaussianBlur stdDeviation="34"/></filter>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect x="${LAP.x + 40}" y="${LAP.y + 80}" width="${LAP.w - 80}" height="${LAP.h}" rx="40" fill="#000" opacity="0.28" filter="url(#soft)"/>
  <rect x="${PHONE.x + 30}" y="${PHONE.y + 60}" width="${PHONE.w - 40}" height="${PHONE.h - 30}" rx="60" fill="#000" opacity="0.32" filter="url(#soft)"/>
  <rect x="${LAP.x}" y="${LAP.y}" width="${LAP.w}" height="${LAP.h + 10}" rx="${LAP.r}" fill="url(#rim)"/>
  <rect x="${BASE.x}" y="${BASE.y}" width="${BASE.w}" height="${BASE.h}" rx="14" fill="url(#base)"/>
  <rect x="${W / 2 - 40 - 0}" y="${BASE.y}" width="200" height="12" rx="6" fill="#8d9099" opacity="0.55" transform="translate(-60 0)"/>
</svg>`);
}

/** Device details drawn over the screens. */
function foreground() {
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs><linearGradient id="prim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#55575e"/><stop offset="0.5" stop-color="#1b1c20"/><stop offset="1" stop-color="#3d3f45"/></linearGradient></defs>
  <rect x="${SCREEN.x + SCREEN.w / 2 - 70}" y="${SCREEN.y - 2}" width="140" height="22" rx="10" fill="#0b0c0e"/>
  <path fill-rule="evenodd" fill="url(#prim)" d="M${PHONE.x + PHONE.r},${PHONE.y} h${PHONE.w - PHONE.r * 2} a${PHONE.r},${PHONE.r} 0 0 1 ${PHONE.r},${PHONE.r} v${PHONE.h - PHONE.r * 2} a${PHONE.r},${PHONE.r} 0 0 1 -${PHONE.r},${PHONE.r} h-${PHONE.w - PHONE.r * 2} a${PHONE.r},${PHONE.r} 0 0 1 -${PHONE.r},-${PHONE.r} v-${PHONE.h - PHONE.r * 2} a${PHONE.r},${PHONE.r} 0 0 1 ${PHONE.r},-${PHONE.r} z
    M${PSCREEN.x + PSCREEN.r},${PSCREEN.y} h${PSCREEN.w - PSCREEN.r * 2} a${PSCREEN.r},${PSCREEN.r} 0 0 1 ${PSCREEN.r},${PSCREEN.r} v${PSCREEN.h - PSCREEN.r * 2} a${PSCREEN.r},${PSCREEN.r} 0 0 1 -${PSCREEN.r},${PSCREEN.r} h-${PSCREEN.w - PSCREEN.r * 2} a${PSCREEN.r},${PSCREEN.r} 0 0 1 -${PSCREEN.r},-${PSCREEN.r} v-${PSCREEN.h - PSCREEN.r * 2} a${PSCREEN.r},${PSCREEN.r} 0 0 1 ${PSCREEN.r},-${PSCREEN.r} z"/>
  <rect x="${PSCREEN.x + PSCREEN.w / 2 - 52}" y="${PSCREEN.y + 14}" width="104" height="30" rx="15" fill="#050506"/>
</svg>`);
}

/** A title card for projects without a working site. */
function coverScreen(p, w, h, phone) {
  const titleSize = phone ? 40 : 84;
  const lines = wrap(p.title, phone ? 12 : 20);
  const top = phone ? 150 : h / 2 - (lines.length * titleSize * 1.08) / 2 - 10;
  const left = phone ? 26 : 96;
  let chipX = left;
  let chipY = top + lines.length * titleSize * 1.08 + (phone ? 34 : 60);
  const chipSize = phone ? 17 : 26;
  const chips = p.stack
    .map((s) => {
      const cw = s.length * chipSize * 0.58 + chipSize * 1.6;
      if (chipX + cw > w - left) {
        chipX = left;
        chipY += chipSize * 2.3;
      }
      const out = `<rect x="${chipX}" y="${chipY}" width="${cw}" height="${chipSize * 1.9}" rx="${chipSize * 0.95}" fill="#ffffff" fill-opacity="0.09" stroke="#ffffff" stroke-opacity="0.16"/>
        <text x="${chipX + cw / 2}" y="${chipY + chipSize * 1.28}" font-size="${chipSize}" fill="#f2f2f4" text-anchor="middle">${esc(s)}</text>`;
      chipX += cw + chipSize * 0.6;
      return out;
    })
    .join("");
  const dot = phone ? 9 : 13;
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" font-family="Helvetica Neue, Helvetica, Arial, sans-serif">
  <defs>
    <radialGradient id="glow" cx="0.85" cy="0.1" r="0.9"><stop offset="0" stop-color="${p.to}" stop-opacity="0.55"/><stop offset="1" stop-color="${p.to}" stop-opacity="0"/></radialGradient>
    <pattern id="grid" width="${phone ? 26 : 48}" height="${phone ? 26 : 48}" patternUnits="userSpaceOnUse"><path d="M ${phone ? 26 : 48} 0 L 0 0 0 ${phone ? 26 : 48}" fill="none" stroke="#ffffff" stroke-opacity="0.05"/></pattern>
  </defs>
  <rect width="${w}" height="${h}" fill="#101115"/>
  <rect width="${w}" height="${h}" fill="url(#grid)"/>
  <rect width="${w}" height="${h}" fill="url(#glow)"/>
  <circle cx="${left + dot}" cy="${top - (phone ? 46 : 70)}" r="${dot}" fill="${p.to}"/>
  <text x="${left + dot * 2 + 12}" y="${top - (phone ? 46 : 70) + dot * 0.55}" font-size="${phone ? 17 : 26}" fill="#c9cbd2">${esc(p.type)}</text>
  ${lines.map((l, i) => `<text x="${left}" y="${top + titleSize * (i + 0.85) * 1.08}" font-size="${titleSize}" font-weight="600" letter-spacing="${-titleSize * 0.025}" fill="#ffffff">${esc(l)}</text>`).join("")}
  ${chips}
</svg>`);
}

async function roundedScreen(input, w, h, r, topOnly) {
  const mask = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${
      topOnly ? `<path d="M0,${r} a${r},${r} 0 0 1 ${r},-${r} h${w - 2 * r} a${r},${r} 0 0 1 ${r},${r} v${h - r} h-${w} z" fill="#fff"/>` : `<rect width="${w}" height="${h}" rx="${r}" fill="#fff"/>`
    }</svg>`,
  );
  const img = await sharp(input).resize(w, h, { fit: "cover", position: "top" }).png().toBuffer();
  return sharp(img).composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
}

async function build(key, p) {
  const desk = path.join(SCREENS, `${key}-desk.png`);
  const mob = path.join(SCREENS, `${key}-mob.png`);
  const live = fs.existsSync(desk) && fs.existsSync(mob);
  if (!live && !p.title) {
    console.log(`  - ${key}: no screenshots and no cover text, skipped`);
    return;
  }
  const deskSrc = live ? desk : await sharp(coverScreen(p, SCREEN.w, SCREEN.h, false)).png().toBuffer();
  const mobSrc = live ? mob : await sharp(coverScreen(p, PSCREEN.w, PSCREEN.h, true)).png().toBuffer();
  const out = path.join(OUT, `made__${key}.webp`);
  await sharp(backdrop(p))
    .composite([
      { input: await roundedScreen(deskSrc, SCREEN.w, SCREEN.h, 12, true), left: SCREEN.x, top: SCREEN.y },
      { input: await roundedScreen(mobSrc, PSCREEN.w, PSCREEN.h, PSCREEN.r, false), left: PSCREEN.x, top: PSCREEN.y },
      { input: foreground(), left: 0, top: 0 },
    ])
    .webp({ quality: 90 })
    .toFile(out);
  console.log(`  ✓ ${key.padEnd(16)} ${live ? "screenshots" : "cover"} → ${path.relative(ROOT, out)}`);
}

fs.mkdirSync(OUT, { recursive: true });
for (const [key, p] of Object.entries(projects)) await build(key, p);
