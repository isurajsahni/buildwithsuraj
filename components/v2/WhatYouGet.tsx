"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BoltIcon, CodeIcon, GridIcon, SparkIcon } from "@/components/Icons";

gsap.registerPlugin(ScrollTrigger);

/** Words of the statement; an object is a small icon chip set into the line. */
const statement: (string | { Icon: typeof CodeIcon })[] = [
  "Design,", "precision", "and", "development", "combined", { Icon: GridIcon }, "turning", "your", "Figma", "file", { Icon: CodeIcon },
  "into", "a", "fast,", "finished", "website", { Icon: BoltIcon }, "that", "people", "enjoy", "using", "and", "your", "team", "can", "run.", { Icon: SparkIcon },
];

/**
 * A huge question, then a statement that darkens word by word as you
 * scroll, with icon chips set into the line.
 */
export function WhatYouGet() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const words = el.querySelectorAll("[data-w]");
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        words,
        { opacity: 0.18 },
        { opacity: 1, ease: "none", stagger: 0.08, scrollTrigger: { trigger: el, start: "top 75%", end: "bottom 45%", scrub: 0.4 } },
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="overview" className="py-24 lg:py-40" aria-labelledby="overview-title">
      <h2 id="overview-title" className="text-center text-[clamp(4rem,12vw,11rem)] font-bold leading-[0.9] tracking-[-0.04em]">
        What you
        <br />
        get?
      </h2>
      <div ref={root} className="mx-auto mt-14 max-w-[56rem] text-center">
        <p className="v2-label">Capabilities overview</p>
        <p className="v2-display mt-6 text-[clamp(1.75rem,3.6vw,3.25rem)] font-medium leading-[1.15] tracking-[-0.02em]">
          {statement.map((w, i) =>
            typeof w === "string" ? (
              <span key={i} data-w>
                {w}{" "}
              </span>
            ) : (
              <span key={i} data-w className="mx-1.5 inline-grid h-[0.92em] w-[1.7em] translate-y-[0.08em] place-items-center rounded-full bg-black align-baseline text-white" aria-hidden>
                <w.Icon size={22} />
              </span>
            ),
          )}
        </p>
      </div>
    </section>
  );
}
