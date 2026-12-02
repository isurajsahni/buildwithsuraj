"use client";

import Image from "next/image";
import { useState } from "react";
import type { Asset } from "@/lib/assets";
import { categories, projectHref, type Category, type Project } from "@/lib/projects";
import { ArrowUpRight } from "./Icons";

export type ListItem = { p: Project; cover?: Asset };

/** Every smaller project as a filterable grid of frosted cards. */
export function ProjectList({ items }: { items: ListItem[] }) {
  const [filter, setFilter] = useState<Category | "All">("All");
  const shown = filter === "All" ? items : items.filter(({ p }) => p.category === filter);
  const counts = Object.fromEntries(categories.map((c) => [c, items.filter(({ p }) => p.category === c).length]));

  return (
    <div>
      <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
        {(["All", ...categories] as const).map((c) => {
          const n = c === "All" ? items.length : counts[c];
          if (!n) return null;
          const active = filter === c;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(c)}
              className={`v2-display rounded-full px-4 py-2 text-[0.9375rem] font-medium transition-colors ${
                active ? "bg-black text-white" : "border border-black/20 hover:border-black"
              }`}
            >
              {c} <span className="opacity-60">{n}</span>
            </button>
          );
        })}
      </div>

      <ul className="mt-8 grid gap-4 md:grid-cols-2 2xl:grid-cols-3" aria-live="polite">
        {shown.map(({ p, cover }) => {
          const href = projectHref(p);
          const content = (
            <>
              <span className="relative block aspect-[1928/1040] overflow-hidden rounded-lg bg-black/5">
                {cover ? (
                  <Image
                    src={cover.src}
                    alt=""
                    fill
                    sizes="(min-width: 1536px) 28rem, (min-width: 768px) 40vw, 100vw"
                    placeholder={cover.blur ? "blur" : "empty"}
                    blurDataURL={cover.blur}
                    className="object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
                  />
                ) : (
                  <span className="v2-display absolute inset-0 grid place-items-center p-6 text-center text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-none tracking-[-0.03em]">
                    {p.title}
                  </span>
                )}
              </span>
              <span className="flex items-start justify-between gap-4 px-2 pb-2 pt-4">
                <span className="min-w-0">
                  <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    <span className="v2-display text-[1.375rem] font-medium leading-tight tracking-[-0.01em]">{p.title}</span>
                    {p.label && <span className="v2-label !text-[0.6875rem]">{p.label}</span>}
                  </span>
                  <span className="mt-1.5 block text-[0.9375rem] leading-[1.5] opacity-80">{p.summary}</span>
                </span>
                {href && (
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-black text-white transition-transform duration-500 group-hover:rotate-45">
                    <ArrowUpRight size={17} />
                  </span>
                )}
              </span>
              <span className="flex items-center gap-2 px-2 pb-1 text-[0.8125rem] opacity-70">
                {p.type}
                {p.year && <span aria-hidden>&middot;</span>}
                {p.year}
              </span>
            </>
          );
          return (
            <li key={p.slug}>
              {href ? (
                <a href={href} target="_blank" rel="noreferrer" data-cursor="Visit" className="v2-glass group flex h-full flex-col rounded-xl p-2.5">
                  {content}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : (
                <div className="v2-glass flex h-full flex-col rounded-xl p-2.5">{content}</div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
