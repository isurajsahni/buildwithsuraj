import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "@/components/Icons";
import { Page, PageHead } from "@/components/v2/Page";
import { V2Cta } from "@/components/v2/Sections";
import { getAsset } from "@/lib/assets";
import { caseStudies, getNextCaseStudy, getProject } from "@/lib/projects";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return caseStudies.map((p) => ({ slug: p.slug }));
}

/** Every slug is prerendered, so navigation waits for the finished page instead of streaming a placeholder. */
export const instant = false;

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const cover = getAsset(p.cover);
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: {
      title: `${p.title}, a case study by ${site.name}`,
      description: p.summary,
      images: cover ? [{ url: cover.src, width: cover.width, height: cover.height }] : undefined,
    },
  };
}

/** One part of the story: a heading on the left, the content on the right. */
function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-5 border-t border-black/15 py-10 md:grid-cols-[15rem_1fr] md:gap-12 md:py-14">
      <h2 className="text-[1.5rem] font-medium leading-tight tracking-[-0.015em]">{title}</h2>
      <div>{children}</div>
    </section>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3.5 text-[1.0625rem] leading-[1.6]">
          <span className="mt-[0.6em] size-2 shrink-0 rounded-[2px] bg-black" aria-hidden />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** A frosted frame around an image, at the image's own shape so nothing is cropped. */
function Shot({ k, preload = false }: { k: string; preload?: boolean }) {
  const a = getAsset(k);
  if (!a) return null;
  return (
    <div className="v2-glass rounded-xl p-2.5">
      <div className="relative overflow-hidden rounded-lg" style={{ aspectRatio: `${a.width} / ${a.height}` }}>
        <Image
          src={a.src}
          alt=""
          fill
          preload={preload}
          sizes="(min-width: 1600px) 1300px, (min-width: 1024px) 80vw, 100vw"
          placeholder={a.blur ? "blur" : "empty"}
          blurDataURL={a.blur}
          className="object-cover"
        />
      </div>
    </div>
  );
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p?.caseStudy) notFound();
  const cs = p.caseStudy;
  const next = getNextCaseStudy(p.slug);
  const links = [...p.links, ...p.repos];

  const facts = [
    p.client && { label: "Client", value: p.client },
    { label: "Sector", value: p.sector },
    { label: "When", value: cs.timeline ?? p.year ?? "Undated" },
    { label: "My role", value: p.role.join(", ") },
    cs.status && { label: "Status", value: cs.status },
  ].filter(Boolean) as { label: string; value: string }[];

  return (
    <Page>
      <article>
        <PageHead back={{ href: "/work", label: "All work" }} label={[p.type, p.year].filter(Boolean).join(" · ")} title={p.title}>
          <p>{p.summary}</p>
        </PageHead>

        {links.length > 0 && (
          <div className="rise -mt-4 mb-12 flex flex-wrap gap-3" style={{ "--delay": "220ms" } as React.CSSProperties}>
            {links.map((l, i) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className={`v2-btn ${i ? "v2-btn-ghost" : ""}`}>
                {l.label} <ArrowUpRight size={16} />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
          </div>
        )}

        <dl className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {facts.slice(0, 4).map((f) => (
            <div key={f.label} className="v2-glass rounded-lg p-5">
              <dt className="v2-label !border-black/20 !text-[0.6875rem]">{f.label}</dt>
              <dd className="mt-3 text-[1rem] leading-snug">{f.value}</dd>
            </div>
          ))}
        </dl>

        {p.cover && (
          <div className="mt-6">
            <Shot k={p.cover} preload />
          </div>
        )}

        {cs.results && cs.results.length > 0 && (
          <section className="mt-6" aria-labelledby="results-title">
            <h2 id="results-title" className="sr-only">
              Results
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {cs.results.map((r) => (
                <div key={r.measure} className="v2-glass rounded-lg p-6">
                  <p className="v2-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-none tracking-[-0.02em]">
                    {r.before && (
                      <>
                        <span className="opacity-45">{r.before}</span> <span aria-hidden>&rarr;</span>{" "}
                      </>
                    )}
                    {r.after}
                  </p>
                  <p className="mt-3 text-[0.9375rem] opacity-80">{r.measure}</p>
                </div>
              ))}
            </div>
            {cs.resultsNote && <p className="mt-4 text-[0.875rem] opacity-70">{cs.resultsNote}</p>}
          </section>
        )}

        <div className="mt-16">
          <Block title="The brief">
            <p className="text-[clamp(1.25rem,2vw,1.5rem)] leading-[1.5] tracking-[-0.01em]">{cs.intro}</p>
          </Block>
          <Block title="The challenge">
            <List items={cs.challenge} />
          </Block>
          <Block title="How I approached it">
            <List items={cs.approach} />
          </Block>
          <Block title="What I built">
            <List items={cs.built} />
          </Block>
          {cs.problems && cs.problems.length > 0 && (
            <Block title="Problems solved">
              <div className="grid gap-3 sm:grid-cols-2">
                {cs.problems.map((pr) => (
                  <div key={pr.title} className="v2-glass rounded-lg p-5">
                    <h3 className="text-[1.125rem] font-medium tracking-[-0.01em]">{pr.title}</h3>
                    <p className="mt-2 text-[0.9375rem] leading-[1.6] opacity-85">{pr.body}</p>
                  </div>
                ))}
              </div>
            </Block>
          )}
          {cs.gallery && cs.gallery.length > 0 && (
            <Block title="More from the build">
              <div className="grid gap-3">
                {cs.gallery.map((g) => (
                  <Shot key={g} k={g} />
                ))}
              </div>
            </Block>
          )}
          {cs.next && cs.next.length > 0 && (
            <Block title="What&rsquo;s next">
              <List items={cs.next} />
            </Block>
          )}
          <Block title="Stack">
            <ul className="flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <li key={s} className="rounded-full border border-black/20 px-3.5 py-1.5 text-[0.875rem]">
                  {s}
                </li>
              ))}
            </ul>
          </Block>
        </div>

        {next && next.slug !== p.slug && (
          <Link href={`/work/${next.slug}`} data-cursor="Next" className="v2-glass group mt-10 flex flex-col gap-6 rounded-xl p-7 md:flex-row md:items-center md:justify-between md:p-10">
            <span>
              <span className="v2-label">Next case study</span>
              <span className="v2-display mt-4 block text-[clamp(2rem,4vw,3.25rem)] font-bold leading-none tracking-[-0.03em]">{next.title}</span>
              <span className="mt-3 block max-w-[44rem] opacity-80">{next.summary}</span>
            </span>
            <span className="grid size-16 shrink-0 place-items-center rounded-full bg-black text-white transition-transform duration-500 group-hover:rotate-45">
              <ArrowUpRight size={26} />
            </span>
          </Link>
        )}
      </article>

      <div className="mt-24 lg:mt-32">
        <V2Cta email={site.email} />
      </div>
    </Page>
  );
}
