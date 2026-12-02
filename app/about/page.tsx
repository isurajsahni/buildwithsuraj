import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Page } from "@/components/v2/Page";
import { V2Cta } from "@/components/v2/Sections";
import { Timeline } from "@/components/v2/Timeline";
import { caseStudies } from "@/lib/projects";
import { education, highlights, journey, principles, site, skills } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Suraj Sahni is a front-end engineer in Ludhiana, India, working across React and Next.js front ends, WooCommerce, technical SEO and full-stack MERN applications.",
  alternates: { canonical: "/about" },
};

const d = (ms: number) => ({ "--delay": `${ms}ms` }) as React.CSSProperties;

export default function AboutPage() {
  const stats = [
    { value: highlights.projects, label: "Projects shipped" },
    { value: highlights.experience, label: "Years of experience" },
    { value: String(caseStudies.length), label: "In-depth case studies" },
  ];

  return (
    <Page>
      <header className="grid gap-10 pb-16 pt-4 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-12 lg:pt-10">
        <div>
          <p className="rise v2-label block w-fit">About</p>
          <h1 className="rise mt-5 text-[clamp(3rem,7.4vw,7rem)] font-bold leading-[0.95] tracking-[-0.035em]" style={d(80)}>
            Hi, I&rsquo;m Suraj.
          </h1>
          <div className="rise mt-7 max-w-[40rem] space-y-5 text-[1.0625rem] leading-[1.65] lg:text-[1.125rem]" style={d(160)}>
            <p className="font-medium">
              I&rsquo;m a front-end engineer in Ludhiana, Punjab. My work spans hand-coded websites, WooCommerce stores,
              technical SEO and full-stack applications in React, Next.js, Node.js and MongoDB.
            </p>
            <p className="opacity-85">
              I started in 2024 as an intern at Dollars and You, became a front-end developer there by the end of that
              year and stayed almost two years. Since then I&rsquo;ve moved to Mutant X, and I&rsquo;m studying for an MCA
              alongside work.
            </p>
            <p className="opacity-85">
              I can take a project from design file to deployed store or app, and I&rsquo;m comfortable owning the
              unglamorous parts in between: redirects, image pipelines, access control and testing.
            </p>
          </div>
          <div className="rise mt-9 flex flex-wrap gap-3" style={d(220)}>
            <Link href="/contact" className="v2-btn">
              Work with me
            </Link>
            <Link href="/work" className="v2-btn v2-btn-ghost">
              See the work
            </Link>
          </div>
        </div>

        <figure className="rise mx-auto w-full max-w-[26rem]" style={d(200)}>
          <div className="v2-frost relative aspect-[1340/960] overflow-hidden rounded-xl bg-gradient-to-b from-white/30 to-transparent">
            <Image
              src="/images/portrait-color.webp"
              alt={`Portrait of ${site.name}`}
              fill
              preload
              sizes="(min-width: 1024px) 26rem, 90vw"
              className="object-cover object-bottom"
            />
          </div>
          <figcaption className="mt-3 flex items-center justify-between gap-4 px-1">
            <span>
              <span className="v2-display block font-medium">{site.name}</span>
              <span className="block text-[0.9375rem] opacity-75">{site.role}</span>
            </span>
            <span className="text-right text-[0.875rem] opacity-70">{site.location}</span>
          </figcaption>
        </figure>
      </header>

      <ul className="grid gap-3 sm:grid-cols-3">
        {stats.map((s) => (
          <li key={s.label} className="v2-glass rounded-lg p-6">
            <p className="v2-display text-[clamp(2.5rem,4vw,3.5rem)] font-bold leading-none tracking-[-0.03em]">{s.value}</p>
            <p className="v2-display mt-2 text-[1rem] font-medium">{s.label}</p>
          </li>
        ))}
      </ul>

      <div className="mt-24 lg:mt-32">
        <Timeline items={journey} id="journey" label="Path" title={<>My journey</>} intro="Where I have worked and studied, oldest first." />
      </div>

      <section aria-labelledby="skills-title">
        <p className="v2-label">Toolbox</p>
        <h2 id="skills-title" className="v2-h2 mt-4">
          Skills and tools
        </h2>
        <ul className="mt-10 grid gap-3 md:grid-cols-2">
          {skills.map((g) => (
            <li key={g.title} className="v2-glass rounded-xl p-6 md:p-7">
              <h3 className="text-[1.375rem] font-medium tracking-[-0.01em]">{g.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-[1.6] opacity-80">{g.note}</p>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {g.items.map((s) => (
                  <li key={s} className="rounded-full border border-black/20 px-3 py-1 text-[0.8125rem]">
                    {s}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-24 lg:mt-32" aria-labelledby="habits-title">
        <p className="v2-label">How I work</p>
        <h2 id="habits-title" className="v2-h2 mt-4 max-w-[16ch]">
          Four habits in every project
        </h2>
        <ol className="mt-10 grid gap-3 md:grid-cols-2">
          {principles.map((pr, i) => (
            <li key={pr.title} className="v2-glass flex flex-col rounded-xl p-6 md:p-7">
              <span className="font-mono text-[0.875rem] opacity-60">0{i + 1}</span>
              <h3 className="mt-3 text-[1.5rem] font-medium leading-tight tracking-[-0.015em]">{pr.title}</h3>
              <p className="mt-3 text-[1rem] leading-[1.6] opacity-85">{pr.body}</p>
              <p className="mt-auto border-t border-black/15 pt-4 text-[0.9375rem] font-medium">{pr.proof}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-24 lg:mt-32" aria-labelledby="edu-title">
        <p className="v2-label">Education</p>
        <h2 id="edu-title" className="v2-h2 mt-4">
          Study
        </h2>
        <ul className="mt-10 grid gap-3 md:grid-cols-2">
          {education.map((e) => (
            <li key={e.title} className="v2-glass rounded-xl p-6 md:p-7">
              <h3 className="text-[1.375rem] font-medium tracking-[-0.01em]">{e.title}</h3>
              <p className="mt-2 opacity-85">{e.place}</p>
              <p className="mt-1 text-[0.875rem] opacity-65">{e.when}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-24 lg:mt-32">
        <V2Cta email={site.email} />
      </div>
    </Page>
  );
}
