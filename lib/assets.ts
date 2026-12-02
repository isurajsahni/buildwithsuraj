import manifest from "@/content/assets.json";

export type Asset = {
  src: string;
  width: number;
  height: number;
  /** Tiny blurred placeholder as a data URL. */
  blur?: string;
  /** The same mockup recomposed for a card shape, nothing cropped (scripts/panels.mjs). */
  tall?: string;
  square?: string;
  stage?: string;
  /** Whether the top of the tall version is light or dark, for the text on it. */
  tone?: "light" | "dark";
};

const assets = manifest as Record<string, Asset>;

/**
 * Project images live in public/work/ and are listed in content/assets.json,
 * which `npm run assets` generates from the source files in .sources/.
 * Missing keys return undefined so components can fall back to type.
 */
export function getAsset(key?: string): Asset | undefined {
  if (!key) return undefined;
  return assets[key];
}
