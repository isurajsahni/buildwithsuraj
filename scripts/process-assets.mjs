#!/usr/bin/env node
/**
 * Turns the raw images in .sources/ into the project images the site uses,
 * and writes content/assets.json.
 *
 *   npm run assets
 *
 * For each project key the first source file that exists wins, so a polished
 * mockup is preferred over a live-site screenshot. Every output is resized and
 * converted to full-colour WebP.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { bandLuminance, contentBox, recompose } from "./panels.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(ROOT, ".sources");
const OUT = path.join(ROOT, "public", "work");
const MANIFEST = path.join(ROOT, "content", "assets.json");

// Screenshots smaller than this are the screenshot service's "still rendering" placeholder.
const MIN_SHOT_BYTES = 25_000;

/** Project key -> candidate source files, best first. The case/ files are the
 *  device mockups published on thewebxstudio.com, plus made__ ones built by
 *  scripts/make-mockups.mjs; shots/ are live-site screenshots. */
const sources = {
  "aeo-audit": ["case/work__aeo-audit.webp", "shots/aeo.jpg"],
  javiq: ["case/work__javiq.webp", "case/hero__javiq.webp", "shots/javiq.jpg"],
  "elite-manuals": ["case/work__elite-manuals.webp", "case/hero__elite-manuals.webp", "shots/elite-manuals.jpg"],
  "gs-associates": ["case/work__gs-associates.webp", "case/hero__gs-associates.webp", "shots/gs-associates.jpg"],
  "gs-villa-render": ["case/work__gs-villa-render.webp"],
  canvas: ["case/work__thumbs__canvas.webp", "case/work__gpsfdk.avif", "shots/canvas.jpg"],
  "canvas-erp": ["case/work__erp-gpsfdk.avif", "shots/erp-mern.jpg"],
  vcs: ["case/work__vcs.webp", "shots/vcs.jpg"],
  taskflow: ["case/made__taskflow.webp", "shots/taskflow.jpg"],
  rightway: ["case/work__thumbs__rightway.webp", "case/work__rightway.avif", "shots/rightway.jpg"],
  uttam: ["case/work__thumbs__uttam-public-school.webp", "shots/uttam.jpg"],
  narseva: ["case/work__thumbs__narseva.webp", "case/hero__nar-seva.webp", "shots/narseva.jpg"],
  katyal: ["case/work__thumbs__katyal-gym.webp", "case/hero__katyal-gym.webp", "shots/katyal.jpg"],
  raman: ["case/work__thumbs__raman-metals.webp", "case/hero__raman-metals.webp", "shots/raman.jpg"],
  "fantastic-balloon": ["case/work__thumbs__fantastic-balloon.webp", "case/hero__fantastic-balloon.webp"],
  "sure-manuals": ["case/work__sure-manuals.webp", "case/hero__sure-manuals.webp", "shots/sure-manuals.jpg"],
  artnest: ["case/made__artnest.webp", "shots/artnest.jpg"],
  streamflow: ["case/made__streamflow.webp", "shots/streamflow.jpg"],
  dinemate: ["case/made__dinemate.webp", "shots/dinemate.jpg"],
  anisha: ["case/made__anisha.webp", "shots/anisha.jpg"],
  "reel-downloader": ["case/made__reel-downloader.webp", "shots/reel-downloader.jpg"],
  ramji: ["case/made__ramji.webp", "shots/ramji.jpg"],
  "gopal-bakery": ["case/made__gopal-bakery.webp", "shots/gopal-bakery.jpg"],
  "time-tracker": ["case/made__time-tracker.webp"],
  nocturne: ["case/work__thumbs__nocturne-nft.webp", "case/hero__nocturne-nft.webp", "shots/nocturne.jpg"],
  automa: ["case/work__thumbs__automa.webp", "case/hero__automa.webp", "shots/automa.jpg"],
  vibely: ["case/work__thumbs__vibely.webp", "shots/vibely.jpg"],
  kavya: ["case/work__thumbs__kavya-portfolio.webp", "shots/kavya.jpg"],
  "fitness-ui": ["case/work__thumbs__innovative-fitness.webp", "shots/fitness-ui.jpg"],
};

/**
 * Card-shaped versions made from each mockup (see scripts/panels.mjs), at 2x.
 * tall: work carousel cards. square: case-study deck panels. stage: "How I work" visuals.
 */
const shapes = {
  tall: { w: 1240, h: 1360, fitW: 0.92, fitH: 0.6, anchor: "bottom" },
  square: { w: 1200, h: 1200, fitW: 0.92, fitH: 0.72, anchor: "bottom" },
  stage: { w: 1152, h: 912, fitW: 0.84, fitH: 0.64, anchor: "bottom" },
};
/** Images that are not device mockups on a gradient, so get no card shapes. */
const noShapes = new Set(["gs-villa-render", "canvas-erp"]);

/** Keys to leave out, e.g. after reviewing an image. Add a key here to drop it. */
const skip = new Set(process.env.ASSETS_SKIP ? process.env.ASSETS_SKIP.split(",") : []);

function pick(candidates) {
  for (const rel of candidates) {
    const file = path.join(SRC, rel);
    if (!fs.existsSync(file)) continue;
    const { size } = fs.statSync(file);
    if (rel.startsWith("shots/") && size < MIN_SHOT_BYTES) continue;
    if (size === 0) continue;
    return file;
  }
  return null;
}

async function run() {
  fs.mkdirSync(OUT, { recursive: true });
  const manifest = {};
  const missing = [];

  for (const [key, candidates] of Object.entries(sources)) {
    if (skip.has(key)) continue;
    const file = pick(candidates);
    if (!file) {
      missing.push(key);
      continue;
    }

    const base = sharp(file, { failOn: "none" })
      .rotate()
      .resize({ width: 2000, withoutEnlargement: true });

    const outFile = path.join(OUT, `${key}.webp`);
    const info = await base.clone().webp({ quality: 82, effort: 5 }).toFile(outFile);
    const blur = await base.clone().resize(16).webp({ quality: 40 }).toBuffer();

    manifest[key] = {
      src: `/work/${key}.webp`,
      width: info.width,
      height: info.height,
      blur: `data:image/webp;base64,${blur.toString("base64")}`,
    };

    if (!noShapes.has(key)) {
      const box = await contentBox(file);
      for (const [name, shape] of Object.entries(shapes)) {
        const img = await recompose(file, box, shape);
        await img.clone().webp({ quality: 82, effort: 5 }).toFile(path.join(OUT, `${key}-${name}.webp`));
        manifest[key][name] = `/work/${key}-${name}.webp`;
        if (name === "tall") {
          // Text sits on the top of the tall card, so pick its colour from there.
          manifest[key].tone = (await bandLuminance(img, 0, 0.45)) < 0.6 ? "dark" : "light";
        }
      }
    }
    console.log(`  ✓ ${key.padEnd(18)} ${path.relative(SRC, file)} → ${info.width}×${info.height}, ${Math.round(info.size / 1024)} KB`);
  }

  fs.writeFileSync(MANIFEST, `${JSON.stringify(manifest, null, 2)}\n`);
  console.log(`\nWrote ${Object.keys(manifest).length} images to public/work and content/assets.json.`);
  if (missing.length) console.log(`No source yet for: ${missing.join(", ")} (these show a typographic panel).`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
