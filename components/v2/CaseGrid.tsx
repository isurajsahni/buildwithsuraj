import Image from "next/image";
import Link from "next/link";
import { getAsset } from "@/lib/assets";
import { headline, type Project } from "@/lib/projects";
import { shortTag } from "@/lib/showcase";
import { ArrowUpRight } from "@/components/Icons";

/** Case studies as large frosted cards: the full mockup, then the story in one line and its key result. */
export function CaseGrid({ projects }: { projects: Project[] }) {
  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {projects.map((p, i) => {
        const cover = getAsset(p.cover);
        const m = headline(p);
        return (
          <li key={p.slug}>
            <Link href={`/work/${p.slug}`} data-cursor="View" className="v2-glass group flex h-full flex-col rounded-xl p-2.5">
              <span className="relative block aspect-[576/456] overflow-hidden rounded-lg bg-black/5">
                {cover ? (
                  <Image
                    src={cover.stage ?? cover.src}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    placeholder={cover.blur ? "blur" : "empty"}
                    blurDataURL={cover.blur}
                    className="object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
                  />
                ) : (
                  <span className="v2-display absolute inset-0 grid place-items-center p-8 text-center text-[clamp(2rem,4vw,3.25rem)] font-bold leading-none tracking-[-0.03em]">
                    {p.title}
                  </span>
                )}
                <span className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
                  <span className="rounded-md bg-black/65 px-2 py-1 font-mono text-[0.75rem] text-white backdrop-blur">{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex flex-wrap justify-end gap-1">
                    {p.stack.slice(0, 3).map((t) => (
                      <span key={t} className="rounded-md bg-black/65 px-2 py-1 text-[0.75rem] text-white backdrop-blur">
                        {shortTag(t)}
                      </span>
                    ))}
                  </span>
                </span>
              </span>
              <span className="flex flex-1 flex-col px-3 pb-3 pt-5">
                <span className="text-[0.875rem] opacity-70">
                  {p.sector}
                  {p.year && <> &middot; {p.year}</>}
                </span>
                <span className="v2-display mt-1.5 text-[clamp(1.5rem,2.2vw,2rem)] font-medium leading-[1.1] tracking-[-0.015em]">{p.title}</span>
                <span className="mt-3 line-clamp-2 text-[1rem] leading-[1.55] opacity-85">{p.summary}</span>
                <span className="mt-auto flex items-end justify-between gap-4 pt-6">
                  {m ? (
                    <span>
                      <span className="v2-display block text-[1.75rem] font-bold leading-none tracking-[-0.02em]">{m.after}</span>
                      <span className="mt-1.5 block text-[0.8125rem] opacity-75">
                        {m.measure}
                        {m.before && <>, from {m.before}</>}
                      </span>
                    </span>
                  ) : (
                    <span className="v2-display text-[0.9375rem] font-medium">Read the case study</span>
                  )}
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-black text-white transition-transform duration-500 group-hover:rotate-45">
                    <ArrowUpRight size={18} />
                  </span>
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
