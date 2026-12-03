"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Asset } from "@/lib/assets";
import { ArrowUpRight } from "@/components/Icons";

gsap.registerPlugin(ScrollTrigger);

export type TrackItem = { slug: string; title: string; summary: string; tags: string[]; href: string; external: boolean; cover: Asset };

/**
 * The dark work section. It holds still while a row of tall project cards
 * slides left as you scroll down (and back as you scroll up). The row ends
 * with a card that opens the full work page.
 */
export function WorkTrack({ items, total }: { items: TrackItem[]; total: string }) {
  const root = useRef<HTMLElement>(null);
  const row = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = root.current;
    const list = row.current;
    if (!el || !list) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const distance = () => Math.max(0, list.scrollWidth - list.clientWidth + 24);
      const size = () => {
        el.style.height = `${distance() + window.innerHeight * 1.1}px`;
      };
      size();
      const tween = gsap.to(list, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true, onRefreshInit: size },
      });
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
        el.style.height = "";
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="work" ref={root} data-dark-section className="v2-dark-text relative text-white" aria-labelledby="work-title">
      <div className="sticky top-0 flex min-h-[100svh] flex-col justify-center gap-10 py-16 lg:gap-12">
        <div className="grid gap-6 lg:grid-cols-[1fr_22rem] lg:items-end">
          <div>
            <p className="v2-label">Selected work</p>
            <h2 id="work-title" className="v2-h2 mt-4 max-w-[14ch]">
              Built to load fast, made to perform
            </h2>
          </div>
          <p className="text-[1.0625rem] leading-[1.6] text-white/75">
            Online stores, web apps and sites for schools, gyms and nonprofits, each measured before and after. Here&rsquo;s
            a look at some of that work.
          </p>
        </div>

        <ul ref={row} className="flex gap-4 will-change-transform motion-reduce:overflow-x-auto motion-reduce:pb-4">
          {items.map((p, i) => (
            <li key={p.slug} className="w-[min(82vw,22rem)] shrink-0 lg:w-[23.5rem]">
              <a
                href={p.href}
                data-cursor="View"
                {...(p.external ? { target: "_blank", rel: "noreferrer" } : {})}
                className="group flex h-full flex-col overflow-hidden rounded-xl bg-[#232321] ring-1 ring-white/[0.07]"
              >
                <span className="relative block aspect-[576/456] overflow-hidden">
                  <Image
                    src={p.cover.stage ?? p.cover.src}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 376px, 82vw"
                    className="object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
                  />
                  <span className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
                    <span className="rounded-md bg-black/60 px-2 py-1 font-mono text-[0.75rem] text-white backdrop-blur">{String(i + 1).padStart(2, "0")}</span>
                    <span className="flex flex-wrap justify-end gap-1">
                      {p.tags.map((t) => (
                        <span key={t} className="rounded-md bg-black/60 px-2 py-1 text-[0.75rem] text-white backdrop-blur">
                          {t}
                        </span>
                      ))}
                    </span>
                  </span>
                </span>
                <span className="flex flex-1 flex-col p-5">
                  <span className="v2-display text-[1.5rem] font-medium leading-tight tracking-[-0.01em]">{p.title}</span>
                  <span className="mt-2 line-clamp-2 text-[0.9375rem] leading-[1.5] text-white/70">{p.summary}</span>
                  <span className="mt-5 grid size-10 place-items-center self-end rounded-full bg-white text-black transition-transform duration-500 group-hover:rotate-45">
                    <ArrowUpRight size={18} />
                  </span>
                </span>
                {p.external && <span className="sr-only"> (opens in a new tab)</span>}
              </a>
            </li>
          ))}
          <li className="w-[min(82vw,22rem)] shrink-0 lg:w-[23.5rem]">
            <Link
              href="/work"
              data-cursor="View all"
              className="group flex h-full min-h-[24rem] flex-col justify-between rounded-xl bg-white p-6 text-black lg:p-7"
            >
              <span className="w-fit rounded-md bg-black px-2 py-1 font-mono text-[0.75rem] text-white">{total}</span>
              <span>
                <span className="v2-display block text-[clamp(2.25rem,3.2vw,2.75rem)] font-bold leading-[1] tracking-[-0.03em]">
                  See all {total} projects
                </span>
                <span className="mt-4 block text-[0.9375rem] leading-[1.5] text-black/70">
                  Stores, web apps and sites, with the stack and links for each.
                </span>
              </span>
              <span className="grid size-12 place-items-center self-end rounded-full bg-black text-white transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight size={20} />
              </span>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
