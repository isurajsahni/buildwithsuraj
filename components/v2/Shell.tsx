"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckIcon, CloseIcon, CopyIcon, GitHubIcon, GridIcon, HomeIcon, LinkedInIcon, MailIcon, MenuIcon, PenIcon, UserIcon } from "@/components/Icons";
import { highlights, pageLinks, site, toolbelt } from "@/lib/site";
import { V2Cursor } from "./Cursor";

gsap.registerPlugin(ScrollTrigger);

const icons = { "/": HomeIcon, "/about": UserIcon, "/work": GridIcon, "/blog": PenIcon, "/contact": MailIcon } as const;
const pages = pageLinks.map((p) => ({ ...p, Icon: icons[p.href] }));

const stats = [
  { value: highlights.projects, label: "Projects" },
  { value: highlights.experience, label: "Years experience" },
];
const intro = "Turning Figma designs into fast, accessible websites, online stores and web apps, from Ludhiana, India.";
const github = site.social.find((s) => s.label === "GitHub")?.href ?? "https://github.com";
const linkedin = site.social.find((s) => s.label === "LinkedIn")?.href ?? "https://linkedin.com";

/** A small black name badge, used in the sidebar and the phone bar. */
function Badge() {
  return (
    <Link href="/" aria-label={`${site.name}, home`} className="v2-display inline-flex h-9 items-center rounded-md bg-black px-2.5 text-[1.0625rem] font-bold tracking-[-0.02em] text-white">
      SURAJ
    </Link>
  );
}

/**
 * The frame every page sits in: an optional full-width hero (home only),
 * then a sticky glass sidebar on the left and the page on the right, with
 * the footer at the end. On phones the sidebar becomes a fixed top bar with
 * a menu. The page turns dark while a section marked data-dark-section is
 * in the middle of the screen.
 */
export function V2Shell({ hero, children, footer }: { hero?: React.ReactNode; children: React.ReactNode; footer?: React.ReactNode }) {
  const pathname = usePathname();
  const side = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  const [copied, setCopied] = useState(false);
  const [dark, setDark] = useState(false);
  const hasHero = Boolean(hero);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

  // Go dark a little before a dark section reaches the middle, so its white
  // heading never sits on the beige.
  useEffect(() => {
    const sections = document.querySelectorAll("[data-dark-section]");
    if (!sections.length) return;
    const on = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) on.add(e.target);
          else on.delete(e.target);
        }
        setDark(on.size > 0);
      },
      { rootMargin: "-22% 0px -22% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [pathname]);

  // With a hero, the sidebar fades in as the hero scrolls away.
  useEffect(() => {
    const el = side.current;
    const heroEl = document.getElementById("home");
    if (!el || !hasHero || !heroEl) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        el,
        { opacity: 0, x: -30 },
        { opacity: 1, x: 0, ease: "power2.out", scrollTrigger: { trigger: heroEl, start: "bottom 75%", end: "bottom 20%", scrub: 0.5 } },
      );
    });
    return () => mm.revert();
  }, [hasHero]);

  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  const navList = (
    <ul className="flex flex-col gap-1">
      {pages.map(({ href, label, Icon }) => {
        const on = isActive(href);
        return (
          <li key={href}>
            <Link
              href={href}
              onClick={() => setMenu(false)}
              aria-current={on ? "page" : undefined}
              className={`v2-display flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[0.9375rem] font-medium uppercase tracking-[0.01em] transition-colors ${
                on ? "bg-black text-white [[data-dark=true]_&]:bg-white [[data-dark=true]_&]:text-black" : "hover:bg-black/5"
              }`}
            >
              <Icon size={16} />
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className="v2 min-h-screen" data-dark={dark}>
      <V2Cursor />

      {/* Phone and tablet: a fixed bar with the badge, a call to action and the menu. */}
      <div className="fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-3 p-3 lg:hidden">
        <Badge />
        <div className="flex items-center gap-2">
          <Link href="/contact" className="v2-btn !min-h-9 !px-3.5 !text-[0.9375rem]">
            Start a project
          </Link>
          <button
            type="button"
            onClick={() => setMenu((v) => !v)}
            aria-expanded={menu}
            aria-controls="v2-menu"
            aria-label={menu ? "Close menu" : "Open menu"}
            className="grid size-9 place-items-center rounded-md bg-black text-white"
          >
            {menu ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
          </button>
        </div>
        {menu && (
          <nav id="v2-menu" aria-label="Main" className="v2-glass absolute inset-x-3 top-[3.6rem] !bg-[rgb(223_222_206/0.97)] p-2 text-black shadow-[0_20px_50px_-20px_rgb(0_0_0/0.4)]">
            {navList}
          </nav>
        )}
      </div>

      {hero}

      <div className={`relative z-10 mx-auto grid max-w-[1600px] gap-6 px-3 pb-6 md:px-5 lg:grid-cols-[16rem_minmax(0,1fr)] ${hasHero ? "" : "pt-20 lg:pt-[18px]"}`}>
        <aside className="v2-side relative z-20 hidden lg:block" aria-label="Sidebar">
          <div ref={side} className={`sticky top-[18px] flex flex-col gap-[15px] ${hasHero ? "" : "rise"}`}>
            <div className="v2-glass p-4">
              <div className="flex items-center justify-between">
                <Badge />
                <span className="flex gap-1.5">
                  <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub (opens in a new tab)" className="grid size-8 place-items-center rounded-md bg-black text-white">
                    <GitHubIcon size={15} />
                  </a>
                  <a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn (opens in a new tab)" className="grid size-8 place-items-center rounded-md bg-black text-white">
                    <LinkedInIcon size={14} />
                  </a>
                </span>
              </div>
              <p className="mt-4 text-[0.875rem] leading-[1.45] opacity-80">{intro}</p>
            </div>

            <div className="v2-glass v2-side-stats grid grid-cols-2 gap-3 p-3">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col items-center justify-center rounded-md bg-white/25 px-3 py-2.5 text-center">
                  <p className="v2-display text-[1.5rem] font-bold leading-none tracking-[-0.02em]">{s.value}</p>
                  <p className="v2-display mt-1 text-[0.75rem] font-medium leading-tight">{s.label}</p>
                </div>
              ))}
            </div>

            <nav className="v2-glass p-2" aria-label="Main">
              {navList}
            </nav>

            <div className="v2-glass flex h-12 items-center overflow-hidden" aria-label="Tools I use">
              <div className="flex animate-[marquee_22s_linear_infinite] gap-6 whitespace-nowrap pl-4 text-[0.875rem] font-semibold">
                {[...toolbelt, ...toolbelt].map((t, i) => (
                  <span key={`${t}-${i}`} aria-hidden={i >= toolbelt.length || undefined}>
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="v2-glass flex h-12 items-center justify-between gap-2 pl-3 pr-1.5">
              <a href={`mailto:${site.email}`} className="min-w-0 truncate text-[0.875rem]">
                {site.email}
              </a>
              <button type="button" onClick={copy} aria-label="Copy email address" className="grid size-9 shrink-0 place-items-center rounded-md hover:bg-black/5">
                {copied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
              </button>
            </div>
            <p className="sr-only" aria-live="polite">
              {copied ? "Email address copied" : ""}
            </p>

            <Link href="/contact" className="v2-btn w-full">
              Start a project
            </Link>
          </div>
        </aside>

        <div className="min-w-0">
          {children}
          {footer}
        </div>
      </div>
    </div>
  );
}
