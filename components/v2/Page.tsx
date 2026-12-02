import { getImageProps } from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "@/components/Icons";
import { getAsset } from "@/lib/assets";
import { projects } from "@/lib/projects";
import { pageLinks, site } from "@/lib/site";
import { V2Shell } from "./Shell";
import { TrailWordmark } from "./TrailWordmark";

async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

// Pictures for the footer name's hover trail: the tall mockups of the first
// projects, as small optimised copies.
const trail = projects
  .map((p) => getAsset(p.cover)?.tall)
  .filter((src): src is string => Boolean(src))
  .slice(0, 14)
  .map((src) => getImageProps({ src, width: 320, height: 351, quality: 70, alt: "" }).props.src);

/** The end of every page: the name edge to edge, then links and the small print. */
async function SiteFooter() {
  const year = await currentYear();
  return (
    <footer className="mt-24 pb-4 lg:mt-32">
      <TrailWordmark images={trail} />
      <div className="mt-10 grid gap-8 border-t border-black/15 pt-8 text-[0.9375rem] md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <p className="v2-display max-w-[16ch] text-[clamp(1.5rem,2.4vw,2rem)] font-medium leading-[1.1] tracking-[-0.015em]">
            Have a project in mind? Let&rsquo;s build it.
          </p>
          <a href={`mailto:${site.email}`} className="mt-3 inline-block font-semibold underline-offset-4 hover:underline">
            {site.email}
          </a>
        </div>
        <nav aria-label="Footer">
          <p className="v2-label">Pages</p>
          <ul className="mt-4 space-y-2">
            {pageLinks.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className="hover:underline">
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="v2-label">Follow</p>
          <ul className="mt-4 space-y-2">
            {site.social.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline">
                  {s.label} <ArrowUpRight size={14} />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-10 flex items-center justify-between gap-6 border-t border-black/15 pt-5 text-[0.875rem] opacity-75">
        <p>
          &copy; {year} {site.name}
        </p>
        <a href="#top" className="flex items-center gap-2 hover:underline">
          Back to top <ArrowUp size={15} />
        </a>
      </div>
    </footer>
  );
}

/** Every page: the V2 frame (sidebar, phone bar, pointer) with the footer at the end. */
export function Page({ hero, children }: { hero?: React.ReactNode; children: React.ReactNode }) {
  return (
    <V2Shell hero={hero} footer={<SiteFooter />}>
      {children}
    </V2Shell>
  );
}

/** The opening of an inner page: a label, a very large title and an intro. */
export function PageHead({ label, title, children, back }: { label: string; title: React.ReactNode; children?: React.ReactNode; back?: { href: string; label: string } }) {
  return (
    <header className="pb-12 pt-4 lg:pb-16 lg:pt-10">
      {back && (
        <Link href={back.href} className="rise v2-display mb-8 inline-flex items-center gap-2 text-[0.9375rem] font-medium hover:underline">
          <span aria-hidden>&larr;</span> {back.label}
        </Link>
      )}
      <p className="rise v2-label block w-fit">{label}</p>
      <h1 className="rise mt-5 max-w-[14ch] text-[clamp(3rem,7.4vw,7rem)] font-bold leading-[0.95] tracking-[-0.035em]" style={{ "--delay": "80ms" } as React.CSSProperties}>
        {title}
      </h1>
      {children && (
        <div className="rise mt-6 max-w-[40rem] text-[1.0625rem] leading-[1.6] lg:text-[1.125rem]" style={{ "--delay": "160ms" } as React.CSSProperties}>
          {children}
        </div>
      )}
    </header>
  );
}
