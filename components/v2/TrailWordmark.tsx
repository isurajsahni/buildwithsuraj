"use client";

import { useEffect, useId, useRef } from "react";
import { WORDMARK_VIEWBOX, WordmarkText } from "./Wordmark";

// Sizes are in the wordmark's own units (it is 1000 wide). The pictures keep
// the shape of the tall project mockups (1240 x 1360), so nothing is cropped.
const PIC_W = 172;
const PIC_H = 189;
const SPACING = 26; // how far the pointer moves before the next picture
const MAX = 20; // pictures on screen at once
const FADE = 300; // ms
const IDLE = 130; // ms after the pointer stops before the trail clears
const CLEAR_STEP = 50; // ms between pictures as it clears
const TILT = 8; // degrees, either way

const SVG_NS = "http://www.w3.org/2000/svg";

/**
 * The footer name with an image trail: moving the pointer across it drops
 * project pictures along the path, tilted a little at random, seen only
 * through the letters. They fade in, and fade away oldest first once the
 * pointer stops or leaves. Only on devices with a mouse, and not when
 * reduced motion is asked for.
 */
export function TrailWordmark({ images }: { images: string[] }) {
  const svg = useRef<SVGSVGElement>(null);
  const group = useRef<SVGGElement>(null);
  const clipId = `wm-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;

  useEffect(() => {
    const el = svg.current;
    const layer = group.current;
    if (!el || !layer || images.length === 0) return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!mq.matches) return;

    // Fetch the pictures as the footer comes near, so the first ones don't pop in.
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        for (const src of images) {
          const img = document.createElement("img");
          img.decoding = "async";
          img.src = src;
        }
        io.disconnect();
      },
      { rootMargin: "800px 0px" },
    );
    io.observe(el);

    const order = [...images].sort(() => Math.random() - 0.5);
    let next = 0;
    let last: { x: number; y: number } | null = null;
    const live: SVGImageElement[] = [];
    let idleTimer = 0;
    let clearTimer = 0;

    const retire = (pic: SVGImageElement) => {
      pic.style.opacity = "0";
      window.setTimeout(() => pic.remove(), FADE);
    };

    const spawn = (x: number, y: number) => {
      const pic = document.createElementNS(SVG_NS, "image");
      const tilt = (Math.random() * 2 - 1) * TILT;
      pic.setAttribute("href", order[next % order.length]);
      next++;
      pic.setAttribute("x", String(x - PIC_W / 2));
      pic.setAttribute("y", String(y - PIC_H / 2));
      pic.setAttribute("width", String(PIC_W));
      pic.setAttribute("height", String(PIC_H));
      pic.setAttribute("preserveAspectRatio", "xMidYMid slice");
      pic.setAttribute("transform", `rotate(${tilt.toFixed(2)} ${x.toFixed(1)} ${y.toFixed(1)})`);
      pic.style.opacity = "0";
      pic.style.transition = `opacity ${FADE}ms ease-out`;
      layer.appendChild(pic);
      pic.getBoundingClientRect(); // commit opacity 0 so the fade-in runs
      pic.style.opacity = "1";
      live.push(pic);
      if (live.length > MAX) retire(live.shift()!);
    };

    const clearSoon = () => {
      window.clearTimeout(idleTimer);
      window.clearInterval(clearTimer);
      idleTimer = window.setTimeout(() => {
        clearTimer = window.setInterval(() => {
          const pic = live.shift();
          if (pic) retire(pic);
          else window.clearInterval(clearTimer);
        }, CLEAR_STEP);
      }, IDLE);
    };

    const onMove = (e: PointerEvent) => {
      const box = el.getBoundingClientRect();
      const scale = WORDMARK_VIEWBOX.width / box.width;
      const x = (e.clientX - box.left) * scale;
      const y = (e.clientY - box.top) * scale;
      if (!last || Math.hypot(x - last.x, y - last.y) >= SPACING) {
        spawn(x, y);
        last = { x, y };
      }
      clearSoon();
    };
    const onLeave = () => {
      last = null;
      clearSoon();
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      io.disconnect();
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      window.clearTimeout(idleTimer);
      window.clearInterval(clearTimer);
      layer.replaceChildren();
    };
  }, [images]);

  const { width, height } = WORDMARK_VIEWBOX;
  return (
    <svg ref={svg} viewBox={`0 0 ${width} ${height}`} className="block w-full" aria-hidden>
      <defs>
        <clipPath id={clipId}>
          <WordmarkText />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <rect width={width} height={height} fill="var(--v2-accent)" />
        <g ref={group} />
      </g>
    </svg>
  );
}
