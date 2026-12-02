---
title: Building a villa in three.js, one scroll at a time
summary: Notes on a five-stage scroll-driven 3D section that draws a house from its floor plan and dissolves into the real render.
category: Experiments
status: draft
---

This is an outline for an article based on the GS Associates website. It is not published yet.

## The story in five stages

- Plan, structure, MEP, 3D model and reality: each stage is one step in how a building actually comes together.

## Matching the final camera to a real render

- The last camera angle lines up with the client's render of the finished home, so the white model can fade into the photograph.

## Keeping three.js small

- Import only the classes the scene uses and load the bundle when the section comes into view, not with the page.

## Making it usable for everyone

- Rotate with mouse, touch or arrow keys.
- When a visitor prefers reduced motion, show the stages as still images instead of animating between them.
