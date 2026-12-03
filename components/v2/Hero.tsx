"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BoltIcon, CheckIcon, CodeIcon, GridIcon, SparkIcon, StackIcon } from "@/components/Icons";
import { Wordmark } from "./Wordmark";

gsap.registerPlugin(ScrollTrigger);

const left = [
  { id: "about", label: "About me" },
  { id: "work", label: "Projects" },
];
const right = [
  { id: "overview", label: "What you get" },
  { id: "services", label: "Services" },
  { id: "faq", label: "FAQ" },
];
const traits = [
  { label: "Pixel-accurate", Icon: GridIcon },
  { label: "Fast", Icon: BoltIcon },
  { label: "Accessible", Icon: CheckIcon },
  { label: "SEO-ready", Icon: SparkIcon },
  { label: "Easy to edit", Icon: StackIcon },
];
const leftLines = ["The front-end engineer.", "That’s Suraj."];
const rightLines = ["Turning Figma designs into fast, accessible", "websites, online stores and web apps that your", "team can run without calling a developer."];

/** A section link that slides up out of its own mask on load. */
function NavLink({ id, label }: { id: string; label: string }) {
  return (
    <a href={`#${id}`} className="block overflow-hidden hover:underline">
      <span data-navline className="block">
        {label}
      </span>
    </a>
  );
}

/**
 * Name edge to edge, the portrait standing in front of it, and frosted cards
 * around a headline.
 *
 * On load it plays the intro in order: the name slides in from the right
 * across the middle of the screen, rises to the top, the portrait grows in,
 * then the headline, cards, buttons and side text arrive one after another.
 * The portrait is fixed to the screen and blurs as you scroll, so it stays
 * behind the rest of the page as a soft backdrop.
 */
export function V2Hero({ projects, experience }: { projects: string; experience: string }) {
  const root = useRef<HTMLElement>(null);
  const word = useRef<HTMLDivElement>(null);
  const intro = useRef<HTMLDivElement>(null);
  const portrait = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    const wm = word.current;
    const pin = intro.current;
    const pic = portrait.current;
    if (!el || !wm || !pin || !pic) return;
    const q = (s: string) => gsap.utils.toArray<HTMLElement>(el.querySelectorAll(s));
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Intro. Times follow the reference: name in at 0.3s, up at 1.2s,
      // portrait at 1.65s, headline from 1.95s, side text at 3.2s.
      const centre = () => {
        const r = wm.getBoundingClientRect();
        return window.innerHeight / 2 - (r.top - (gsap.getProperty(wm, "y") as number) + r.height / 2);
      };
      const tl = gsap.timeline({
        defaults: { overwrite: "auto" },
        onComplete: () => el.classList.remove("v2-intro"),
      });
      tl.fromTo(wm, { x: () => window.innerWidth, y: centre, opacity: 1 }, { x: 0, duration: 0.9, ease: "expo.out" }, 0.3)
        .to(wm, { y: 0, duration: 1, ease: "power3.inOut" }, 1.2)
        .fromTo(pin, { opacity: 0, scale: 0.88 }, { opacity: 1, duration: 0.3, ease: "none" }, 1.65)
        .to(pin, { scale: 1, duration: 0.95, ease: "power3.out" }, 1.65)
        .fromTo(q("[data-hline]"), { opacity: 0, scale: 0.9, filter: "blur(10px)" }, { opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.9, ease: "power2.out", stagger: 0.1 }, 1.95)
        .fromTo(q("[data-navline]"), { yPercent: 110 }, { yPercent: 0, duration: 0.4, ease: "power3.out", stagger: 0.03 }, 2.0)
        .set(q("[data-navrow]"), { opacity: 1 }, 2.0);
      q("[data-card]").forEach((card, i) => {
        tl.fromTo(card, { opacity: 0, filter: "blur(8px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.8, ease: "power2.out" }, 2.05 + i * 0.2);
      });
      q("[data-btn]").forEach((btn, i) => {
        tl.fromTo(btn, { opacity: 0, scale: 0.9, filter: "blur(10px)" }, { opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.7, ease: "power2.out" }, 2.6 + i * 0.1);
      });
      tl.fromTo(q("[data-side]"), { opacity: 0, y: 27, filter: "blur(6px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.8, ease: "power2.out", stagger: 0.12 }, 3.2);

      // Reloaded part-way down the page: skip straight to the end.
      if (window.scrollY > window.innerHeight * 0.5) tl.progress(1);

      // Scroll: the portrait blurs into a backdrop.
      gsap.to(pic, {
        filter: "blur(18px)",
        scale: 1.05,
        opacity: 0.6,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom 15%", scrub: true },
      });
    });
    mm.add("(prefers-reduced-motion: reduce)", () => {
      el.classList.remove("v2-intro");
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="home" ref={root} className="v2-intro relative mx-auto h-[100svh] min-h-[40rem] max-w-[1600px]" aria-labelledby="v2-title">
      {/* The name sits behind the portrait. */}
      <div ref={word} data-intro className="absolute inset-x-3 top-[4.25rem] z-0 md:inset-x-5 lg:top-[2.2svh]">
        <Wordmark />
      </div>

      {/* Fixed portrait (hidden while the page is dark); three layers so the intro, scroll and dark fades never fight.
          On phones it is half height, sits under the name and fades out at the bottom, so the face stays clear of the headline. */}
      <div className="pointer-events-none fixed inset-x-0 top-[11svh] z-[1] flex justify-center md:top-auto md:bottom-0 transition-opacity duration-700 [[data-dark=true]_&]:opacity-0" aria-hidden>
        <div ref={intro} data-intro className="origin-bottom">
          <div ref={portrait} className="relative aspect-[1340/1080] h-[46svh] origin-bottom [mask-image:linear-gradient(to_bottom,#000_70%,transparent)] md:h-[86svh] md:[mask-image:none] lg:h-[97svh]">
            <Image src="/images/portrait-color.webp" alt="" fill preload sizes="121svh" className="object-contain object-bottom" />
          </div>
        </div>
      </div>

      <div className="relative z-10 h-full px-3 md:px-5">
        {/* Section links under the name. */}
        <nav data-navrow data-intro aria-label="Sections" className="v2-display absolute inset-x-5 top-[47%] hidden items-center justify-between text-[1rem] font-medium uppercase tracking-[0.01em] lg:flex">
          <ul className="flex items-center gap-3">
            <li>
              <NavLink id="home" label="Home" />
            </li>
            {left.map((l) => (
              <li key={l.id} className="flex items-center gap-3">
                <span aria-hidden className="h-4 w-px bg-black/60" />
                <NavLink id={l.id} label={l.label} />
              </li>
            ))}
          </ul>
          <ul className="flex items-center gap-3">
            {right.map((l, i) => (
              <li key={l.id} className="flex items-center gap-3">
                {i > 0 && <span aria-hidden className="h-4 w-px bg-black/60" />}
                <NavLink id={l.id} label={l.label} />
              </li>
            ))}
          </ul>
        </nav>

        {/* Stat cards, left of the headline. On phones the years card sits beside the face. */}
        <div data-card data-intro className="v2-frost absolute left-[17.8%] top-[66%] hidden w-[13.4rem] items-center gap-3 p-5 lg:flex">
          <span className="grid size-12 shrink-0 place-items-center rounded-md bg-black text-white">
            <CodeIcon size={24} />
          </span>
          <span className="v2-display text-[1.0625rem] font-medium leading-tight">
            {projects}
            <br />
            Projects
          </span>
        </div>
        <div data-card data-intro className="v2-frost absolute right-3 top-[max(24svh,9.75rem)] w-[6.25rem] p-3 text-center md:right-5 md:top-[51.5%] md:w-[7.2rem] md:p-3.5 lg:left-[20.9%] lg:right-auto lg:top-[80%] lg:w-[8.8rem] lg:p-5">
          <p className="v2-display text-[2.5rem] font-bold leading-[0.9] tracking-[-0.03em] text-black md:text-[2.75rem] lg:text-[3.25rem]">{experience}</p>
          <p className="v2-display mt-1.5 text-[0.875rem] font-medium leading-tight md:text-[0.9375rem]">Years of experience</p>
        </div>

        {/* Traits, right of the headline; on phones a two-column card just above it. */}
        <ul data-card data-intro className="v2-frost absolute bottom-[calc(7svh+14.75rem)] left-3 v2-display grid grid-cols-[auto_auto] gap-x-4 gap-y-1.5 p-3 text-[0.875rem] font-medium md:bottom-auto md:left-5 md:top-[33%] md:flex md:flex-col md:gap-1.5 lg:left-[66%] lg:top-[63%] lg:gap-2 lg:p-4 lg:text-[1rem]">
          {traits.map(({ label, Icon }) => (
            <li key={label} className="flex items-center gap-2.5">
              <span className="grid size-6 place-items-center rounded bg-black text-white">
                <Icon size={14} />
              </span>
              {label}
            </li>
          ))}
        </ul>

        {/* Headline and actions. Sized by height as well as width so it stays below the face on short screens. */}
        <div className="absolute bottom-[7svh] left-3 right-3 md:left-5 lg:bottom-[5svh] lg:left-[35.8%] lg:right-auto">
          <h1 id="v2-title" className="text-[clamp(3rem,min(4.6vw,7svh),4.25rem)] font-bold leading-[1.02] tracking-[-0.025em] text-black">
            {["Websites,", "Built to", "Perform."].map((l) => (
              <span key={l} data-hline data-intro className="block origin-left">
                {l}
              </span>
            ))}
          </h1>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/contact" data-btn data-intro className="v2-btn">
              Start a project
            </Link>
            <a href="#about" data-btn data-intro className="v2-btn v2-btn-ghost">
              About me
            </a>
          </div>
        </div>

        <p className="absolute bottom-[5svh] left-5 hidden text-[0.9375rem] font-medium leading-snug lg:block">
          {leftLines.map((l) => (
            <span key={l} className="block overflow-hidden">
              <span data-side data-intro className="block">
                {l}
              </span>
            </span>
          ))}
        </p>
        <p className="absolute bottom-[5svh] right-5 hidden text-[0.9375rem] leading-snug lg:block">
          {rightLines.map((l) => (
            <span key={l} className="block overflow-hidden whitespace-nowrap">
              <span data-side data-intro className="block">
                {l}
              </span>
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
