import type { Metadata } from "next";
import { ProjectList } from "@/components/ProjectList";
import { CaseGrid } from "@/components/v2/CaseGrid";
import { Page, PageHead } from "@/components/v2/Page";
import { V2Cta } from "@/components/v2/Sections";
import { getAsset } from "@/lib/assets";
import { caseStudies, moreProjects } from "@/lib/projects";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Case studies and projects by Suraj Sahni: WooCommerce stores, technical SEO, Next.js and MERN applications, and websites built with three.js and plain HTML.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <Page>
      <PageHead label="Selected work" title={<>Built to load fast, made to perform</>}>
        <p>
          {caseStudies.length} case studies and {moreProjects.length} more builds: online stores, web apps and sites for schools,
          gyms and nonprofits, each measured before and after.
        </p>
      </PageHead>

      <section aria-labelledby="cases-title">
        <div className="mb-6 flex items-end justify-between gap-6">
          <h2 id="cases-title" className="v2-h2 !text-[clamp(1.75rem,3vw,2.5rem)]">
            Case studies
          </h2>
          <p className="v2-label shrink-0">{caseStudies.length} in depth</p>
        </div>
        <CaseGrid projects={caseStudies} />
      </section>

      <section className="mt-24 lg:mt-32" aria-labelledby="more-title">
        <p className="v2-label">More projects</p>
        <h2 id="more-title" className="v2-h2 mt-4">
          Everything else
        </h2>
        <p className="mt-4 max-w-[36rem] text-[1.0625rem] leading-[1.6]">
          Client sites, practice builds and experiments. Each one opens the live site or its code.
        </p>
        <div className="mt-10">
          <ProjectList items={moreProjects.map((p) => ({ p, cover: getAsset(p.cover) }))} />
        </div>
      </section>

      <div className="mt-24 lg:mt-32">
        <V2Cta email={site.email} />
      </div>
    </Page>
  );
}
