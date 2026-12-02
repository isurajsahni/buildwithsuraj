# Suraj Sahni — portfolio

A multi-page personal portfolio built with Next.js 16 (App Router), TypeScript and Tailwind CSS 4. Warm beige pages, a sticky frosted-glass sidebar, black and white accents, a giant name in white, and a colour cut-out portrait. Headlines and UI are set in Schibsted Grotesk, body text in Inter Tight (both free, OFL). Motion uses GSAP (ScrollTrigger) with Lenis smooth scrolling, plus a custom mouse pointer on desktop.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

Node 20.9 or newer.

## Pages

| Route | What it is |
| --- | --- |
| `/` | Intro animation and hero, my journey timeline, dark sliding work row, what you get, services, call to action, results, FAQ |
| `/about` | Story and portrait, stats, journey timeline, skills, how I work, education |
| `/work` | Case studies as large cards, plus a filterable grid of every other project |
| `/work/[slug]` | Case study pages, generated from `lib/projects.ts` |
| `/blog` | Article list, published first, then drafts |
| `/blog/[slug]` | Articles, generated from `content/blog/*.md` |
| `/contact` | Contact details, the enquiry form and the FAQ |

`/v2`, where this design was first previewed, redirects to `/`.

Every page is wrapped in `Page` from `components/v2/Page.tsx`: the sidebar (desktop) or top bar with menu (phones), the pointer, and the footer. Page building blocks live in `components/v2/`; colours and the frame's styles are the `.v2` rules in `app/globals.css`.

## Editing content

- **Profile, headline numbers (50+ projects, 3+ years), menu, services, tools, skills, principles, career timeline, education, FAQ:** `lib/site.ts`
- **Projects and case studies:** `lib/projects.ts`. A project with a `caseStudy` gets its own page and a large card on `/work`. The home page's work row is the list at the top of `app/page.tsx`.
- **Blog:** add a Markdown file to `content/blog/`. Front matter:

  ```yaml
  ---
  title: Your title
  summary: One or two sentences for the list and search results.
  category: Performance
  status: published   # or draft
  date: 2027-01-15    # published posts only
  ---
  ```

  Drafts are listed with a "Draft" label, show a banner on their page, are marked `noindex` and stay out of the sitemap. Change `status` to `published` and add a `date` to publish.

## Project images

Images live in `public/work/` and are listed in `content/assets.json`. Every image is resized and converted to full-colour WebP.

1. Put source images in `.sources/` (git-ignored). The device mockups in `.sources/case/` come from thewebxstudio.com; live-site screenshots go in `.sources/shots/`.
2. Run `npm run assets`. It picks the best source for each project (see the map at the top of `scripts/process-assets.mjs`), converts it and writes the manifest.
3. Projects with no studio image get a laptop-and-phone mockup from `node scripts/make-mockups.mjs`: real screenshots from `.sources/screens/` for live sites, or a title card (name, type, stack) when the site is offline. Run it before `npm run assets`.
4. The same run makes three card-shaped versions of each mockup (`-tall`, `-square`, `-stage`) with `scripts/panels.mjs`: it finds the devices, fits them into the new shape and grows the gradient background to fill it, so cards never crop a laptop or phone. It also records whether the top of the tall version is light or dark, which sets the text colour on the work carousel.

A case study without an image shows its headline result on a typographic panel instead, so nothing breaks while images are missing.

## Contact form

The form validates in the browser and then either:

- **sends through Formspree** when `NEXT_PUBLIC_FORMSPREE_ID` is set (create a free form at formspree.io and copy the ID after `/f/`), or
- **opens the visitor's email app** with the message filled in, when the variable is empty.

It never pretends to send. Copy `.env.example` to `.env.local` and fill it in.

## Before going live

- Set `NEXT_PUBLIC_SITE_URL` to the real domain (used for canonical URLs, the sitemap and social cards).
- Set `NEXT_PUBLIC_FORMSPREE_ID` if you want the form to send directly.
- Deploy to Vercel: import the repository and add the two environment variables.

## Accessibility and motion

- Keyboard navigable, with visible focus and a skip link. The phone menu closes on Escape.
- Home page (`components/v2/`): an intro on load (`Hero.tsx`: the name slides in and rises, the portrait grows in, then headline, cards and side text), a journey timeline whose line draws on scroll (`Timeline.tsx`), a dark work row that slides sideways (`WorkTrack.tsx`), and a statement that darkens word by word (`WhatYouGet.tsx`).
- The custom pointer (`Cursor.tsx`) only runs with a mouse; touch screens keep the normal cursor. Add `data-cursor="Label"` to any element to show a label badge over it.
- All motion runs through `gsap.matchMedia("(prefers-reduced-motion: no-preference)")` or CSS equivalents. With reduced motion, Lenis, the intro and the pointer are off and everything shows straight away.
- The social share image is generated from `app/opengraph-image.tsx`, in the same style as the hero.
