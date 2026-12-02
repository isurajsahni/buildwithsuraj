import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import { site } from "@/lib/site";

export const alt = `${site.name}, ${site.role} in Ludhiana, India`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The share card mirrors the home hero: the name in white across the top,
// the colour portrait in front of it, the headline in black.
const fontDir = join(process.cwd(), "node_modules/@fontsource/schibsted-grotesk/files");
const [medium, bold, heavy, portraitWebp] = await Promise.all([
  readFile(join(fontDir, "schibsted-grotesk-latin-500-normal.woff")),
  readFile(join(fontDir, "schibsted-grotesk-latin-700-normal.woff")),
  readFile(join(fontDir, "schibsted-grotesk-latin-800-normal.woff")),
  readFile(join(process.cwd(), "public/images/portrait-color.webp")),
]);
// The portrait is 1340 x 1080 with the face in the middle; shown 560px tall.
const portrait = await sharp(portraitWebp).resize({ height: 560 }).png().toBuffer();
const portraitSrc = `data:image/png;base64,${portrait.toString("base64")}`;

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#d5cfbe",
          color: "#0b0b0a",
          fontFamily: "Schibsted Grotesk",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 28,
            right: 28,
            top: -36,
            display: "flex",
            justifyContent: "space-between",
            fontSize: 300,
            fontWeight: 800,
            letterSpacing: -12,
            color: "#ffffff",
          }}
        >
          <span>S</span>
          <span>U</span>
          <span>R</span>
          <span>A</span>
          <span>J</span>
        </div>
        {/* eslint-disable-next-line jsx-a11y/alt-text */}
        <img src={portraitSrc} width={695} height={560} style={{ position: "absolute", left: 252, bottom: -10 }} />
        <div style={{ position: "absolute", left: 56, bottom: 56, display: "flex", flexDirection: "column", fontSize: 64, fontWeight: 700, lineHeight: 1, letterSpacing: -2 }}>
          <span>Websites,</span>
          <span>Built to</span>
          <span>Perform.</span>
        </div>
        <div
          style={{
            position: "absolute",
            right: 56,
            bottom: 60,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            gap: 10,
          }}
        >
          <span style={{ display: "flex", background: "#0b0b0a", color: "#ffffff", borderRadius: 10, padding: "8px 14px", fontSize: 26, fontWeight: 700 }}>
            {site.name}
          </span>
          <span style={{ fontSize: 24, fontWeight: 500 }}>Front-end engineer, Ludhiana</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Schibsted Grotesk", data: medium, style: "normal", weight: 500 },
        { name: "Schibsted Grotesk", data: bold, style: "normal", weight: 700 },
        { name: "Schibsted Grotesk", data: heavy, style: "normal", weight: 800 },
      ],
    },
  );
}
