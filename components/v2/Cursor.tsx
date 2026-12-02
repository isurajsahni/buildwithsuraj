"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ArrowUpRight } from "@/components/Icons";

/** Elements the pointer reacts to. Add data-cursor="Label" to show a label instead of the plain hover. */
const INTERACTIVE = "a, button, summary, [role='button'], [data-cursor]";

type Mode = "idle" | "hover" | "label";

/**
 * A custom pointer for /v2: an exact dot plus a ring that trails it. Over
 * links and buttons the ring swells into a filled circle; over project cards
 * it turns into a "View" badge. Buttons lean towards the pointer. Both shapes
 * invert what is under them, so they read on beige, photos and the dark
 * section alike.
 *
 * Only for a real mouse (fine pointer that can hover) and when the visitor
 * has not asked for reduced motion; everyone else keeps the normal cursor.
 */
export function V2Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<Mode>("idle");
  const [label, setLabel] = useState("");

  useEffect(() => {
    const ok = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!ok.matches) return;
    const r = ring.current;
    const d = dot.current;
    if (!r || !d) return;

    setEnabled(true);
    const html = document.documentElement;
    html.classList.add("v2-cursor-on");

    gsap.set([r, d], { xPercent: -50, yPercent: -50, opacity: 0 });
    const ringX = gsap.quickTo(r, "x", { duration: 0.45, ease: "power3" });
    const ringY = gsap.quickTo(r, "y", { duration: 0.45, ease: "power3" });
    let visible = false;
    let magnet: HTMLElement | null = null;

    const release = (el: HTMLElement) => gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.45)" });

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      gsap.set(d, { x: e.clientX, y: e.clientY });
      if (!visible) {
        visible = true;
        gsap.set(r, { x: e.clientX, y: e.clientY });
        gsap.to([r, d], { opacity: 1, duration: 0.25 });
      }
      ringX(e.clientX);
      ringY(e.clientY);

      // Buttons lean a little towards the pointer.
      const btn = (e.target as Element | null)?.closest?.<HTMLElement>(".v2-btn") ?? null;
      if (btn !== magnet) {
        if (magnet) release(magnet);
        magnet = btn;
      }
      if (btn) {
        const b = btn.getBoundingClientRect();
        gsap.to(btn, {
          x: (e.clientX - (b.left + b.width / 2)) * 0.3,
          y: (e.clientY - (b.top + b.height / 2)) * 0.35,
          duration: 0.4,
          ease: "power3.out",
        });
      }
    };

    const over = (e: PointerEvent) => {
      const t = (e.target as Element | null)?.closest?.<HTMLElement>(INTERACTIVE) ?? null;
      if (!t) {
        setMode("idle");
        return;
      }
      if (t.dataset.cursor) {
        setLabel(t.dataset.cursor);
        setMode("label");
      } else setMode("hover");
    };

    const leave = (e: MouseEvent) => {
      if (e.relatedTarget) return;
      visible = false;
      gsap.to([r, d], { opacity: 0, duration: 0.2 });
      if (magnet) release(magnet);
      magnet = null;
    };
    const down = () => gsap.to(r, { scale: 0.82, duration: 0.15, ease: "power2.out" });
    const up = () => gsap.to(r, { scale: 1, duration: 0.45, ease: "back.out(3)" });

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over);
    document.addEventListener("mouseout", leave);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.removeEventListener("mouseout", leave);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      html.classList.remove("v2-cursor-on");
      if (magnet) gsap.set(magnet, { x: 0, y: 0 });
    };
  }, []);

  return (
    <div aria-hidden className={enabled ? "" : "hidden"}>
      <div ref={ring} data-mode={mode} className="v2-ring">
        <span className="v2-ring-label">
          {label}
          <ArrowUpRight size={14} />
        </span>
      </div>
      <div ref={dot} data-mode={mode} className="v2-dot" />
    </div>
  );
}
