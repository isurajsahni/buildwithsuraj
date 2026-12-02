"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Milestone } from "@/lib/site";

gsap.registerPlugin(ScrollTrigger);

/** Horizontal offsets for the zig-zag, as a share of the column width. */
const lanes = ["md:ml-[52%]", "md:ml-[22%]", "md:ml-[58%]", "md:ml-[10%]", "md:ml-[46%]", "md:ml-[18%]"];

/**
 * Milestones as frosted cards with a big yellow year, zig-zagging down the
 * page. A curved line threads through a dot beside each card and draws
 * itself as you scroll.
 */
export function Timeline({
  items,
  intro,
  id = "about",
  label = "Start small, grow fast",
  title = <>About me (&amp;) my journey</>,
}: {
  items: Milestone[];
  intro: string;
  id?: string;
  label?: string;
  title?: React.ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);
  const line = useRef<SVGPathElement>(null);
  const [d, setD] = useState("");
  const [box, setBox] = useState({ w: 0, h: 0 });

  // Build a smooth path through the dots, re-measured on resize.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const measure = () => {
      const r = el.getBoundingClientRect();
      const pts = [...el.querySelectorAll<HTMLElement>("[data-dot]")].map((dot) => {
        const b = dot.getBoundingClientRect();
        return { x: b.left + b.width / 2 - r.left, y: b.top + b.height / 2 - r.top };
      });
      if (pts.length < 2) return;
      let path = `M ${pts[0].x} ${Math.max(0, pts[0].y - 140)} C ${pts[0].x} ${pts[0].y - 60}, ${pts[0].x} ${pts[0].y - 30}, ${pts[0].x} ${pts[0].y}`;
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1];
        const b = pts[i];
        const mid = (b.y - a.y) * 0.55;
        path += ` C ${a.x} ${a.y + mid}, ${b.x} ${b.y - mid}, ${b.x} ${b.y}`;
      }
      const last = pts[pts.length - 1];
      path += ` C ${last.x} ${last.y + 60}, ${last.x - 40} ${last.y + 110}, ${last.x - 90} ${last.y + 140}`;
      setD(path);
      setBox({ w: r.width, h: r.height });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Draw the line with the scroll.
  useEffect(() => {
    const path = line.current;
    if (!path || !d) return;
    const len = path.getTotalLength();
    path.style.strokeDasharray = `${len}`;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        path,
        { strokeDashoffset: len },
        { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: root.current, start: "top 70%", end: "bottom 60%", scrub: 0.4 } },
      );
    });
    mm.add("(prefers-reduced-motion: reduce)", () => {
      path.style.strokeDashoffset = "0";
    });
    return () => mm.revert();
  }, [d]);

  return (
    <section id={id} className="pb-24 pt-6 lg:pb-40" aria-labelledby={`${id}-title`}>
      <div className="max-w-[26rem]">
        <p className="v2-label">{label}</p>
        <h2 id={`${id}-title`} className="v2-h2 mt-4">
          {title}
        </h2>
        <p className="mt-5 text-[1.0625rem] leading-[1.6]">{intro}</p>
      </div>

      <div ref={root} className="relative mt-16 md:mt-4">
        {d && (
          <svg className="pointer-events-none absolute inset-0 hidden md:block" width={box.w} height={box.h} viewBox={`0 0 ${box.w} ${box.h}`} aria-hidden>
            <path ref={line} d={d} fill="none" stroke="#0b0b0a" strokeWidth="2" strokeLinecap="round" />
          </svg>
        )}
        {/* Phones: a straight line down the left instead. */}
        <span className="absolute bottom-0 left-[7px] top-0 w-0.5 bg-black md:hidden" aria-hidden />

        <ol className="relative flex flex-col gap-8 md:gap-0">
          {items.map((m, i) => (
            <li key={`${m.year}-${m.title}`} className={`relative pl-8 md:w-[26.6rem] md:pl-0 ${lanes[i % lanes.length]} ${i ? "md:mt-8" : ""}`}>
              <span
                data-dot
                className={`absolute left-0 top-10 size-4 rounded-full border-2 border-black bg-white md:top-12 ${
                  i % 2 ? "md:left-auto md:-right-8" : "md:-left-8"
                }`}
                aria-hidden
              />
              <article className="v2-glass rounded-xl p-6 md:p-[1.875rem]">
                <p className="v2-display text-[3.5rem] font-bold leading-[0.9] tracking-[-0.03em] text-white [-webkit-text-stroke:1px_rgb(0_0_0/0.06)] md:text-[4.5rem]">
                  {m.year}
                </p>
                <h3 className="mt-4 text-[1.5rem] font-medium leading-[1.1] tracking-[-0.01em]">{m.title}</h3>
                <p className="mt-3 text-[1rem] leading-[1.6] opacity-80">{m.body}</p>
                <div className="mt-6 flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2.5">
                    <span className="relative size-9 overflow-hidden rounded-full bg-black/10">
                      <Image src="/images/portrait-color.webp" alt="" fill sizes="36px" className="object-cover object-top" />
                    </span>
                    <span className="text-[0.875rem] leading-tight opacity-70">
                      @isurajsahni
                      <br />
                      {m.year}
                    </span>
                  </span>
                  <Link href="/about" className="rounded-md bg-white/50 px-3 py-2 text-[0.875rem] font-medium hover:bg-white/80">
                    Read more
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
