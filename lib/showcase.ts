import type { TrackItem } from "@/components/v2/WorkTrack";
import { getAsset, type Asset } from "./assets";
import { projectHref, type Project } from "./projects";

/** Short tag text for card pills: drop version numbers and long names. */
export const shortTag = (t: string) => t.replace(/ (\d+|Atlas)$/, "").replace("Tailwind CSS", "Tailwind");

/** The slim, serialisable card shape used by the work row and the work page. */
export function toTrackItem(p: Project): TrackItem {
  const href = projectHref(p) ?? "/work";
  return {
    slug: p.slug,
    title: p.title,
    summary: p.summary,
    tags: p.stack.slice(0, 2).map(shortTag),
    href,
    external: /^https?:/.test(href),
    cover: getAsset(p.cover) as Asset,
  };
}
