import { V2Hero } from "@/components/v2/Hero";
import { Page } from "@/components/v2/Page";
import { V2Cta, V2Faq, V2Results, V2Services, type Proof } from "@/components/v2/Sections";
import { Timeline } from "@/components/v2/Timeline";
import { WhatYouGet } from "@/components/v2/WhatYouGet";
import { WorkTrack } from "@/components/v2/WorkTrack";
import { getAsset } from "@/lib/assets";
import { getProject, type Project } from "@/lib/projects";
import { toTrackItem } from "@/lib/showcase";
import { faq, highlights, journey, principles, services, site } from "@/lib/site";

const trackSlugs = [
  "aeo-audit",
  "javiq",
  "elite-manuals",
  "gs-associates",
  "canvas",
  "vcs-immigration",
  "taskflow",
  "rightway",
  "nar-seva-foundation",
  "katyal-fitness",
  "dinemate",
  "nocturne-nft",
];

const trackItems = trackSlugs
  .map((s) => getProject(s))
  .filter((p): p is Project => Boolean(p && getAsset(p.cover)))
  .map(toTrackItem);

/** What each service includes, in the site's own words. */
const includes = [
  ["Pixel-accurate build from your Figma file", "Responsive down to 350px wide", "Usable by keyboard, quick on a phone", "React, Next.js, TypeScript, Tailwind CSS"],
  ["Sign-in, roles and payments", "The API and database behind it", "Dashboards, ERPs and SaaS tools", "Node.js, Express, MongoDB, Supabase"],
  ["Content your team edits without a developer", "No lock-in to a hosted builder", "You own everything you pay for", "WooCommerce, Shopify, Webflow, WordPress"],
  ["Page weight and timings measured before and after", "Lighter pages and images", "Structured data and clean URLs", "Every URL kept through a redesign"],
];

const proofFrom = [
  { project: "JAVIQ Natural Beauty", slug: "javiq", cover: "javiq" },
  { project: "Elite Manuals", slug: "elite-manuals", cover: "elite-manuals" },
  { project: "Canvas", slug: "canvas", cover: "canvas" },
  { project: "VCS Immigration", slug: "vcs-immigration", cover: "vcs" },
];

const proofs: Proof[] = principles.map((pr, i) => {
  const raw = pr.proof.includes(":") ? pr.proof.split(":").slice(1).join(":").trim() : pr.proof;
  return {
    title: pr.title,
    result: raw.charAt(0).toUpperCase() + raw.slice(1),
    body: pr.body,
    project: proofFrom[i].project,
    href: `/work/${proofFrom[i].slug}`,
    cover: getAsset(proofFrom[i].cover),
  };
});

export default function HomePage() {
  return (
    <Page hero={<V2Hero projects={highlights.projects} experience={highlights.experience} />}>
      <Timeline
        items={journey}
        intro="From an internship in 2024 to front-end developer the same year, and now at Mutant X, with an MCA alongside. Here is how it went."
      />
      <WorkTrack items={trackItems} />
      <WhatYouGet />
      <V2Services services={services.map((s, i) => ({ ...s, includes: includes[i] ?? s.tools }))} />
      <V2Cta email={site.email} />
      <V2Results items={proofs} />
      <V2Faq faq={faq} />
    </Page>
  );
}
