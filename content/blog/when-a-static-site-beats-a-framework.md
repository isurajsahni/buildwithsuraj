---
title: When a static site beats a framework
summary: Three client sites built with plain HTML, CSS and JavaScript, and how to tell when a framework would only add weight.
category: Front-end
status: draft
---

This is an outline for an article drawing on the VCS Immigration, GS Associates and Uttam Public School sites. It is not published yet.

## The case for no build step

- Content-led sites with a handful of templates rarely need client-side rendering. Five pages can share one stylesheet and one script.

## What you give up

- Components, type checking and a dev server. Small Python generators can fill the gap for repeated pages such as projects and blog posts.

## A budget that keeps you honest

- 27 images and 13 icons in 2.2 MB on one site, and 21 pages with zero frameworks on another.

## When to reach for a framework

- Authenticated areas, live data, complex state, or a team that already works in one.
