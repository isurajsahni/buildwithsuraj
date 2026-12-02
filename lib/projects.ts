export type Category = "Applications" | "Commerce" | "Websites" | "Webflow";

export type Link = { label: string; href: string };

export type Result = { measure: string; before?: string; after: string };

export type CaseStudy = {
  /** Opening paragraph, set large. */
  intro: string;
  timeline?: string;
  status?: string;
  challenge: string[];
  approach: string[];
  built: string[];
  /** Problems worth calling out on their own. */
  problems?: { title: string; body: string }[];
  results?: Result[];
  /** Plain-language caveat about what the results do not cover yet. */
  resultsNote?: string;
  next?: string[];
  /** Asset keys (see lib/assets.ts) shown in the gallery, after the cover. */
  gallery?: string[];
};

export type Project = {
  slug: string;
  title: string;
  client?: string;
  sector: string;
  summary: string;
  year?: string;
  category: Category;
  type: string;
  role: string[];
  stack: string[];
  links: Link[];
  repos: Link[];
  /** Shown on the home page. */
  featured?: boolean;
  /** Asset key for the cover image (see lib/assets.ts). */
  cover?: string;
  /** Extra label for practice builds and prototypes. */
  label?: string;
  caseStudy?: CaseStudy;
};

const gh = (repo: string, label = "GitHub"): Link => ({ label, href: `https://github.com/isurajsahni/${repo}` });

export const projects: Project[] = [
  {
    slug: "aeo-audit",
    title: "AEO Audit",
    sector: "Software for agencies",
    summary:
      "A platform that scores how well a website can be found, understood and cited by AI assistants, then ranks the fixes.",
    year: "2026",
    category: "Applications",
    type: "Web application",
    role: ["Product design", "Full-stack development"],
    stack: ["React 19", "Vite", "Tailwind CSS 4", "Node.js", "Express 5", "MongoDB", "Redis", "BullMQ", "Playwright", "Server-Sent Events", "OpenAI, Anthropic and Gemini APIs"],
    links: [{ label: "Live app", href: "https://aeo-cyan.vercel.app" }],
    repos: [gh("aeo")],
    featured: true,
    cover: "aeo-audit",
    caseStudy: {
      intro:
        "Answer engine optimisation asks a new question about a website: when someone asks ChatGPT, Claude, Perplexity or Gemini for help, can the assistant find the site, understand it and cite it? AEO Audit turns that question into a score out of 100, a letter grade and an ordered list of fixes, built for agencies auditing client sites.",
      status: "In development, phase 4 of 5",
      challenge: [
        "The signals that matter to AI assistants are spread across crawler access, structured data, content, trust and technical basics, so they are slow to assess by hand.",
        "AI answers change from one ask to the next, so a single query proves very little about visibility.",
        "Findings only help a client when they become an order of work, not a long list of warnings.",
      ],
      approach: [
        "A three-stage pipeline: gather does the network work, check runs pure functions over what was gathered, and score produces weighted category scores, a grade and the fix list. Keeping checks pure makes them fast to test.",
        "Audits run as jobs on a Redis and BullMQ queue, with live progress streamed to the browser over Server-Sent Events and polling as a fallback.",
        "AI visibility is measured statistically: each target prompt is asked several times (three by default) with web search on, and answers are analysed for brand mentions, citations, competitors and sentiment, reported as rates rather than a single yes or no.",
        "Every fix is placed on an impact-versus-effort grid, so the report opens with quick wins and major projects rather than an unsorted list.",
      ],
      built: [
        "Accounts with one project per client website",
        "Single-page audits and full-site crawls with live progress",
        "Audit history, score trends and side-by-side comparison",
        "Per-page results for crawls, worst pages first",
        "PDF and Word report downloads",
        "Protection against server-side request forgery, including on redirects and DNS rebinding, and owner-scoped database queries",
        "Responsible crawling: a clear user agent, robots.txt and crawl-delay respected, request and size limits",
      ],
      results: [
        { measure: "Scored checks", after: "36" },
        { measure: "Scoring categories", after: "6" },
        { measure: "AI assistants tested", after: "4" },
        { measure: "Automated server tests", after: "208 in 17 suites" },
      ],
      resultsNote: "These are build figures. Client outcomes will follow once agencies use it on live projects.",
      next: ["Competitor comparison", "White-label PDF reports", "Scheduled re-audits"],
    },
  },
  {
    slug: "javiq",
    title: "JAVIQ Natural Beauty",
    client: "JAVIQ Natural Beauty",
    sector: "Ayurvedic personal care",
    summary:
      "An Ayurvedic personal-care brand moved off a hosted storefront to a custom WooCommerce store it owns, with the home page cut from 17.3 MB to 3.6 MB.",
    year: "2026",
    category: "Commerce",
    type: "WooCommerce store",
    role: ["Design implementation", "Store build", "Payments", "SEO", "QA and launch"],
    stack: ["WordPress", "WooCommerce", "Elementor", "Custom child theme", "Razorpay"],
    links: [{ label: "javiq.in", href: "https://javiq.in" }],
    repos: [],
    featured: true,
    cover: "javiq",
    caseStudy: {
      intro:
        "JAVIQ makes handcrafted soaps, face washes, hair oil and handwash in Punjab. The brand had outgrown its hosted storefront and wanted its own Figma design, real product stories, online payments with cash on delivery, and full control over products and offers, using free plugins only.",
      timeline: "September to October 2026",
      challenge: [
        "The hosted storefront offered a basic catalogue with limited design and customer features.",
        "The brief ruled out a paid Elementor Pro licence, yet asked for features that normally need it: a mega menu, popups and a custom cart and checkout.",
        "Product photography was heavy enough to make the home page slow on phones.",
      ],
      approach: [
        "Rebuilt the store as a custom WooCommerce site the brand fully owns.",
        "Built the pro-only features into a custom child theme, so the client still edits content in Elementor and WooCommerce rather than in code.",
        "Shipped every change to the live site through numbered scripts that back up the affected files first.",
      ],
      built: [
        "Home page from the client's Figma file, with separate desktop and phone hero banners",
        "Shop page with a toolbar and shop-by-range filters",
        "Product pages with photo stories, ingredients and how-to-use steps",
        "Custom desktop mega menu and phone header with search",
        "Typo-tolerant search that understands joined words such as “hairoil”",
        "Redesigned cart and checkout on WooCommerce's block checkout, with size pills for variations",
        "Razorpay (UPI, cards, net banking) and cash on delivery, with free delivery on online payments and a flat ₹68 COD charge that updates live",
        "Custom My Account dashboard, wishlist, order tracking and a floating WhatsApp button",
        "Welcome and exit popups, a five-product gift box page, product rich results and an XML sitemap",
      ],
      problems: [
        { title: "Payment retries failed", body: "Old Razorpay errors stayed in the session, so customers who cancelled could not pay again. Stale errors are now cleared before the cart check, while current errors still show." },
        { title: "Slow COD charge", body: "WooCommerce waited about 1.5 seconds before recalculating totals. Totals are now requested the moment the payment method changes." },
        { title: "Sections missing from the home page", body: "Elementor's cache skipped the render hooks. New sections are inserted into the finished page HTML through a late the_content filter." },
        { title: "Heavy images", body: "Full-size banners were replaced with optimised WebP copies, and new uploads are saved as WebP automatically." },
      ],
      results: [
        { measure: "Home page weight on a phone", before: "17.3 MB", after: "3.6 MB" },
        { measure: "COD charge appearing at checkout", before: "1.9 s", after: "0.7 s" },
        { measure: "Broken links across 52 crawled pages", after: "0" },
        { measure: "Responsive checks (26 pages, 6 widths)", after: "156" },
      ],
      resultsNote: "Sales, conversion and traffic figures need post-launch data and are not included yet.",
    },
  },
  {
    slug: "elite-manuals",
    title: "Elite Manuals",
    client: "Elite Manuals",
    sector: "Heavy equipment manuals",
    summary:
      "A 25,185-product WooCommerce catalogue restructured from 3 categories to 152 so search engines and shoppers can reach it, without losing a single URL.",
    year: "2026",
    category: "Commerce",
    type: "Technical SEO and redesign",
    role: ["Technical SEO", "Information architecture", "Redesign"],
    stack: ["WordPress", "WooCommerce", "Elementor Pro", "Rank Math", "WP Rocket", "Schema.org"],
    links: [{ label: "elitemanuals.com", href: "https://elitemanuals.com" }],
    repos: [],
    featured: true,
    cover: "elite-manuals",
    caseStudy: {
      intro:
        "Elite Manuals sells service, parts and operator manuals for heavy equipment. The store had 25,185 products, but its structure hid most of them from search engines and shoppers. The job was to reorganise, describe and open up the catalogue with one hard constraint: no existing URL could break.",
      challenge: [
        "About 1,260 product pages were hard for Google to reach. Pagination used ?product-page=N links, and every page declared page 1 as its canonical.",
        "All 25,185 products sat in three categories, with no pages for searches such as “excavator service manual”.",
        "Thousands of products shared a few description templates and a second H1.",
        "Product schema was templated, ordinary pages were marked up as articles, and cover images reached 2.5 MB.",
        "The contact form could not send messages, and custom code lived in the parent theme, where an update could erase it.",
      ],
      approach: [
        "Moved pagination to crawlable /page/N/ URLs with 301 redirects to the same products in the same order. Out-of-range pages now return a real 404, and noindex pages left the sitemap.",
        "Wrote a title parser that extracts brand, model, machine type, manual type and serial edition from each product, producing 149 new categories on three patterns. Products were added to categories, never moved, so no product needed a redirect.",
        "Generated descriptions from each product's data, with links to other manuals for the same model and guidance on matching serial numbers. Originals are stored and can be restored.",
        "Cleaned the product schema, removed incorrect Article and Person markup, and added FAQ schema and a support contact point.",
        "Kept copy brand-safe: brand names only identify compatible equipment, with no “genuine”, “official” or “OEM” claims and a non-affiliation notice on key pages.",
        "Wrote database changes as scripts, because importing a local copy would have wiped live orders and customers.",
      ],
      built: [
        "152 product categories, up from 3",
        "Crawlable pagination with redirects",
        "A must-use plugin holding all custom code",
        "Rewritten product and category descriptions, with originals kept",
        "Redesigned Home, About, Contact and shop templates with a sticky category filter and a discount badge showing the real saving",
        "Pages rebuilt with standard Elementor widgets so the client can edit them",
        "Automatic WebP copies for every image upload",
        "A working contact form",
      ],
      results: [
        { measure: "Product categories", before: "3", after: "152" },
        { measure: "Cover image set", before: "47.7 MB", after: "4.6 MB" },
        { measure: "Largest product cover", before: "2,542 KB", after: "140 KB" },
        { measure: "Original URLs lost", after: "0 of 25,203" },
        { measure: "Pages checked over HTTP", after: "1,815, 0 errors" },
        { measure: "Links and assets checked", after: "1,861, 0 broken" },
      ],
      resultsNote: "Ranking, traffic and revenue figures were not available at the time of writing.",
    },
  },
  {
    slug: "gs-associates",
    title: "GS Associates",
    client: "GS Associates",
    sector: "Architecture, construction and interiors",
    summary:
      "A photo-led site for a Ludhiana building firm, anchored by a 3D villa that draws itself from floor plan to finished home as you scroll.",
    year: "2026",
    category: "Websites",
    type: "Website with interactive 3D",
    role: ["Design", "Front-end development", "Content structure", "On-page SEO"],
    stack: ["HTML", "CSS", "JavaScript", "three.js", "Python page generators"],
    links: [{ label: "Live site", href: "https://gsa-seven.vercel.app" }],
    repos: [],
    featured: true,
    cover: "gs-associates",
    caseStudy: {
      intro:
        "GS Associates covers the whole building journey, from the first drawing to the finished interior. The website had to say that quickly and let the work sell the firm, in large, bold type readable by visitors aged 10 to 80, on mostly white pages with the project photography in front.",
      timeline: "October to November 2026",
      challenge: [
        "Explain a three-part service, architecture, construction and interiors, without a wall of text.",
        "Add interactive moments that engage without getting in the way.",
        "Keep the whole site minimal, premium and fast, with no framework to maintain.",
      ],
      approach: [
        "The home page opens on “Designing. Building. Transforming.” over a building that rises through sky and clouds as you scroll.",
        "The centrepiece walks visitors through five stages: plan, structure, MEP, 3D model and reality. A villa draws itself from a floor plan, rises floor by floor, shows its electrical, plumbing and air-conditioning runs, becomes a white architectural model, then dissolves into the client's render from a matching camera angle.",
        "Visitors can rotate the model with a mouse, touch or arrow keys. The three.js bundle is trimmed to what the section uses and only loads when needed.",
        "Feedback rounds favoured real project photos over abstract graphics, so the closing call to action became a full-width image of a home.",
        "A short project brief form writes a ready-to-send WhatsApp or email message, so there is no back end to maintain.",
      ],
      built: [
        "21 pages on one design system: core pages, three service pages, residential and commercial listings, six project pages and a blog",
        "Python generators that build project and blog pages from data files",
        "Full-screen menu with Projects and Services dropdowns",
        "Project galleries with a lightbox and next-project links",
        "Blog articles with a reading-progress timeline and topic filters",
        "Reduced-motion support, Open Graph tags, canonical links and a generated sitemap",
      ],
      results: [
        { measure: "Pages on one design system", after: "21" },
        { measure: "Stages in the 3D section", after: "5" },
        { measure: "Frameworks or build steps", after: "0" },
        { measure: "Layout checked at widths", after: "350 to 1,800 px" },
      ],
      resultsNote: "Lighthouse scores, enquiries and search visibility need post-launch data.",
      gallery: ["gs-villa-render"],
    },
  },
  {
    slug: "canvas",
    title: "Canvas",
    client: "GPSFDK",
    sector: "Luxury wall canvas and nameplates",
    summary:
      "A storefront and a custom ERP for a luxury canvas and nameplate brand: one for customers, one for the team that runs the business.",
    year: "2026",
    category: "Commerce",
    type: "Storefront and ERP",
    role: ["Web design", "Full-stack development", "SEO", "ERP development"],
    stack: ["React", "Vite", "Tailwind CSS", "Redux Toolkit", "Node.js", "Express", "MongoDB", "JWT auth", "Razorpay", "Cloudinary", "Recharts"],
    links: [
      { label: "gpsfdk.com", href: "https://www.gpsfdk.com" },
      { label: "ERP One", href: "https://erp.gpsfdk.com" },
    ],
    repos: [gh("ecommerce", "Storefront code"), gh("gpserprefresh", "ERP code")],
    cover: "canvas",
    caseStudy: {
      intro:
        "Canvas sells wall canvas and house nameplates under the line “Right to Luxury”. The product was strong, but the website did not feel as premium as the thing it sold, and the operation behind it ran on spreadsheets, inboxes and apps that did not talk to each other.",
      challenge: [
        "Make the screen feel as premium as the product.",
        "Replace scattered spreadsheets and disconnected tools with one system.",
        "Avoid off-the-shelf ERPs that force teams to change how they work and charge per seat forever.",
      ],
      approach: [
        "A storefront with generous spacing, large art-directed imagery and a checkout that stays out of the way.",
        "AVIF images, lazy-loaded and correctly sized, with semantic markup, structured data and a logical information architecture from the start.",
        "A custom ERP, ERP One, that brings HR, projects, finance and tenders into one role-aware dashboard the business owns outright.",
        "Access rules enforced twice: in API middleware and database query scoping on the server, and in route guards and conditional UI in the browser.",
      ],
      built: [
        "Storefront with Razorpay payments, Cloudinary media and JWT accounts",
        "Five roles with a module access matrix: super admin, web developer, designer, marketing and operations",
        "Modules for employees, attendance, leaves, tenders, projects, tasks, payroll, finance and expenses, campaigns, leads, assets, a design library and reports",
        "Shift-aware attendance that marks late check-ins against each person's own shift",
        "Admin-created accounts with generated employee IDs sent to each new user by email",
        "Employee of the month and year leaderboards, a notice board and holiday calendar",
      ],
      resultsNote: "No performance or sales figures have been published for this project yet.",
      gallery: ["canvas-erp"],
    },
  },
  {
    slug: "vcs-immigration",
    title: "VCS Immigration",
    client: "VCS Immigration Consultants",
    sector: "Visa consultancy and open schooling",
    summary:
      "A five-page site that gives a visa consultancy and its schooling brand a clear path each, with all 27 images and 13 icons totalling 2.2 MB.",
    year: "2026",
    category: "Websites",
    type: "Website",
    role: ["Front-end development", "Responsive design", "Interaction design"],
    stack: ["HTML", "CSS", "JavaScript", "Schema.org"],
    links: [],
    repos: [],
    cover: "vcs",
    caseStudy: {
      intro:
        "VCS Immigration Consultants in Mullanpur Dakha runs two very different offers under one name: visa and travel consulting, and open schooling through Dakha Academy. Visitors arrive for one or the other, and both are high-trust decisions involving money, documents and life plans.",
      challenge: [
        "Give each offer its own clear path without splitting the brand.",
        "Earn trust before a visitor gets in touch.",
        "Make calling and WhatsApp effortless on a phone, where most of the audience is.",
      ],
      approach: [
        "Built from Figma with no framework, build step or dependencies, because a content-led site does not need them.",
        "Five pages share one stylesheet and one script: Home, About, Services, Dakha Academy and Contact.",
        "Every interaction has a touch and keyboard equivalent, and motion stops when visitors ask for reduced motion.",
      ],
      built: [
        "Full-screen mobile menu with call, WhatsApp and email on every page",
        "An endless destinations slider that loops in both directions",
        "Click-to-play video that only downloads when pressed",
        "Service cards with hover descriptions and touch fallbacks",
        "A draggable gallery on desktop and a swipeable row on phones",
        "Keyboard-accessible testimonials and Schema.org business details on every page",
      ],
      results: [
        { measure: "Pages", after: "5" },
        { measure: "All images and icons", after: "2.2 MB" },
        { measure: "Frameworks, build steps or dependencies", after: "0" },
        { measure: "Responsive breakpoints", after: "5" },
      ],
      resultsNote: "Business outcomes such as enquiries are not reported here.",
    },
  },
  {
    slug: "taskflow",
    title: "TaskFlow",
    sector: "Productivity",
    summary:
      "A task manager with a drag-and-drop Kanban board, reminders, a calendar view and work schedules, styled after Slack and Notion.",
    year: "2026",
    category: "Applications",
    type: "Web application",
    role: ["Design", "Full-stack development"],
    stack: ["Next.js", "React", "Tailwind CSS", "Radix UI", "dnd-kit", "React Hook Form", "Node.js", "Express", "MongoDB Atlas", "JWT auth", "Web Push", "node-cron"],
    // Deployment offline (was https://todoe-two.vercel.app); links go to the repo until it is redeployed.
    links: [],
    repos: [gh("todoe")],
    cover: "taskflow",
    caseStudy: {
      intro:
        "TaskFlow is a personal project: a full-stack task manager with the calm interface of Notion and the speed of Slack. It covers the loop from capturing a task to being reminded about it, with dark mode throughout.",
      challenge: [
        "Make drag-and-drop feel instant while keeping the server as the source of truth.",
        "Send reminders that reach people when the app is closed.",
        "Deploy a split front end and API without cross-origin headaches.",
      ],
      approach: [
        "A Next.js App Router front end on Vercel talking to an Express API on Render, backed by MongoDB Atlas.",
        "Kanban columns built with dnd-kit, with accessible primitives from Radix UI and forms validated through React Hook Form.",
        "Scheduled reminders with node-cron, delivered by web push and email.",
        "CORS locked to the deployed client URL and preview origins, plus a health-check endpoint for uptime monitoring.",
      ],
      built: [
        "Drag-and-drop Kanban board",
        "Reminders by push notification and email",
        "Calendar view and work schedules",
        "JWT authentication",
        "Dark mode",
      ],
    },
  },
  {
    slug: "rightway",
    title: "Rightway Water Purifier",
    client: "Rightway Water Purifier",
    sector: "Water purification",
    summary:
      "A commercial website for a water-purifier brand competing with bigger names, where every page leads to one thing: an enquiry.",
    year: "2025",
    category: "Websites",
    type: "Brand website",
    role: ["Web design", "Development", "SEO"],
    stack: ["Responsive build", "Local SEO", "Core Web Vitals"],
    links: [{ label: "rightwaypurifier.in", href: "https://rightwaypurifier.in" }],
    repos: [],
    cover: "rightway",
    caseStudy: {
      intro:
        "Rightway competes with larger, better-known purifier brands. A dated or slow website would make buyers doubt the product itself, so the site had to look credible at a glance, answer common questions and make the next step obvious.",
      timeline: "2025",
      challenge: [
        "Look as trustworthy as the national brands buyers compare it with.",
        "Turn interest into enquiries rather than page views.",
        "Work well on phones, where most local buyers browse.",
      ],
      approach: [
        "A clean, clinical-but-warm look meant to read as trustworthy in seconds.",
        "One goal per page, an enquiry, with clear product information, prominent contact paths and little friction.",
        "Optimised images, lean code and semantic markup for fast loading and local search.",
        "Mobile-first layouts with generous tap targets and readable type.",
      ],
      built: ["Mobile-first responsive website", "Product and enquiry pages with a single call to action each", "On-page and local SEO groundwork"],
      resultsNote: "No measured results have been published for this project.",
    },
  },

  /* More projects: shown in the index on /work. */
  {
    slug: "uttam-public-school",
    title: "Uttam Public School",
    sector: "Education",
    summary: "The official twelve-page website for a school in Ludhiana, with admissions, academics and student life.",
    year: "2026",
    category: "Websites",
    type: "School website",
    role: ["Design", "Development"],
    stack: ["HTML", "CSS", "JavaScript", "Formspree", "Google Analytics 4", "Vercel"],
    links: [{ label: "uttamschool.in", href: "https://uttamschool.in" }],
    repos: [gh("uttampublichighschool")],
    cover: "uttam",
  },
  {
    slug: "nar-seva-foundation",
    title: "Nar Seva Foundation",
    sector: "Nonprofit",
    summary: "A site for a Ludhiana nonprofit that runs a free dialysis centre, showing its work on the ground with an easy-to-find donate button.",
    year: "2026",
    category: "Websites",
    type: "Nonprofit website",
    role: ["Design", "Development"],
    stack: ["HTML", "CSS", "JavaScript"],
    links: [{ label: "narsevafoundation.com", href: "https://www.narsevafoundation.com" }],
    repos: [gh("narsevafoundation")],
    cover: "narseva",
  },
  {
    slug: "katyal-fitness",
    title: "Katyal Fitness Gym",
    sector: "Fitness",
    summary: "A landing page for a two-branch gym, built from Figma with a looping video hero and membership tiers laid out for comparison.",
    year: "2026",
    category: "Websites",
    type: "Landing page",
    role: ["Front-end development"],
    stack: ["HTML", "CSS", "JavaScript"],
    links: [{ label: "Live site", href: "https://katyalgym.vercel.app" }],
    repos: [gh("katyalgym")],
    cover: "katyal",
  },
  {
    slug: "raman-metal",
    title: "Raman Metal Industries",
    sector: "Manufacturing",
    summary: "A manufacturer's site with product ranges browsable by category and a quote request on every page.",
    year: "2026",
    category: "Websites",
    type: "Landing page",
    role: ["Front-end development"],
    stack: ["HTML", "CSS", "JavaScript"],
    links: [{ label: "Live site", href: "https://raman-metal-industries.vercel.app" }],
    repos: [gh("Raman-Metal-Industries")],
    cover: "raman",
  },
  {
    slug: "fantastic-balloon",
    title: "Fantastic Balloon Artistry",
    sector: "Event design",
    summary: "An editorial, gallery-led site for a custom balloon studio, with every page ending in a consultation booking prompt.",
    category: "Websites",
    type: "Website",
    role: ["Design", "Development"],
    stack: ["Responsive build"],
    links: [],
    repos: [],
    cover: "fantastic-balloon",
  },
  {
    slug: "sure-manuals",
    title: "Sure Manuals",
    sector: "Equipment manuals",
    summary: "Web design for a live manuals store, the sister site to Elite Manuals.",
    year: "2026",
    category: "Commerce",
    type: "Online store",
    role: ["Web design"],
    stack: ["WordPress", "WooCommerce"],
    links: [{ label: "suremanuals.com", href: "https://suremanuals.com" }],
    repos: [],
    cover: "sure-manuals",
  },
  {
    slug: "artnest",
    title: "ArtNest",
    sector: "Home decor",
    summary: "A full-stack store for wall canvas and house nameplates, with variations, Razorpay checkout and an admin panel for products, orders and users.",
    year: "2026",
    category: "Commerce",
    type: "E-commerce application",
    role: ["Full-stack development"],
    stack: ["Next.js 14", "Redux Toolkit", "Tailwind CSS", "Express", "MongoDB", "Razorpay", "Cloudinary"],
    // Deployment offline (was https://artnest-ten.vercel.app); links go to the repo until it is redeployed.
    links: [],
    repos: [gh("artnest")],
    cover: "artnest",
  },
  {
    slug: "time-tracker",
    title: "Time Tracker",
    sector: "Workforce tools",
    summary: "An employee time tracker for web and desktop with offline tracking, timesheets, CSV export and a live admin view of who is working.",
    year: "2025",
    category: "Applications",
    type: "Web and desktop app",
    role: ["Full-stack development"],
    stack: ["Next.js 14", "TypeScript", "Supabase", "PostgreSQL row-level security", "Tauri", "Zustand"],
    links: [],
    repos: [gh("timetracking")],
    cover: "time-tracker",
  },
  {
    slug: "streamflow",
    title: "StreamFlow",
    sector: "Video",
    summary: "A streaming experiment that keeps only 60 seconds either side of the playhead and garbage-collects everything else.",
    year: "2026",
    category: "Applications",
    type: "Experiment",
    label: "Experiment",
    role: ["Full-stack development"],
    stack: ["React", "Vite", "hls.js", "Node.js", "Express"],
    // Deployment offline (was https://videoplayer-cyan.vercel.app); links go to the repo until it is redeployed.
    links: [],
    repos: [gh("videoplayer")],
    cover: "streamflow",
  },
  {
    slug: "dinemate",
    title: "DineMate.ai",
    sector: "Hospitality software",
    summary: "A multi-page marketing site for AI hospitality assistants, with solution, industry, blog, case study, FAQ and careers pages.",
    year: "2025",
    category: "Websites",
    type: "Marketing website",
    role: ["Front-end development"],
    stack: ["Next.js 15", "TypeScript", "Tailwind CSS"],
    links: [{ label: "Live site", href: "https://dinematev1.vercel.app" }],
    repos: [gh("dinematev1")],
    cover: "dinemate",
  },
  {
    slug: "anisha-portfolio",
    title: "Anisha Kumari portfolio",
    sector: "Personal brand",
    summary: "A dark, responsive portfolio for an SEO and digital marketing specialist.",
    year: "2026",
    category: "Websites",
    type: "Portfolio",
    role: ["Design", "Development"],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion"],
    links: [{ label: "Live site", href: "https://anisha-kappa.vercel.app" }],
    repos: [gh("anisha")],
    cover: "anisha",
  },
  {
    slug: "reel-downloader",
    title: "Reel Downloader",
    sector: "Utilities",
    summary: "An installable web app that saves public Instagram Reels and Snapchat Spotlights as MP4 video or MP3 audio.",
    year: "2026",
    category: "Applications",
    type: "Experiment",
    label: "Experiment",
    role: ["Full-stack development"],
    stack: ["React", "Vite", "PWA", "Express", "FFmpeg"],
    // Deployment offline (was https://reel-video-downloader.vercel.app); links go to the repo until it is redeployed.
    links: [],
    repos: [gh("reelVideoDownloader")],
    cover: "reel-downloader",
  },
  {
    slug: "ram-ji-tent-house",
    title: "Ram Ji Tent House and Catering",
    sector: "Events and catering",
    summary: "A responsive site for tent, catering and decoration services across Punjab.",
    year: "2025",
    category: "Websites",
    type: "Website",
    role: ["Design", "Development"],
    stack: ["HTML", "CSS", "JavaScript"],
    // Deployment offline (was https://ramjitenthouseandcatering.vercel.app); links go to the repo until it is redeployed.
    links: [],
    repos: [gh("ramjitenthouseandcatering")],
    cover: "ramji",
  },
  {
    slug: "gopal-bakery",
    title: "Gopal Bakery",
    sector: "Food",
    summary: "A website for a local bakery.",
    year: "2026",
    category: "Websites",
    type: "Website",
    role: ["Development"],
    stack: ["HTML", "CSS"],
    links: [{ label: "Live site", href: "https://gopalbakery.vercel.app" }],
    repos: [gh("gopalbakery")],
    cover: "gopal-bakery",
  },
  {
    slug: "nocturne-nft",
    title: "Nocturne NFT",
    sector: "Web3",
    summary: "A dark landing page for a digital collectibles drop, with scroll effects and hover animations, built in Webflow as a practice clone.",
    category: "Webflow",
    type: "Landing page",
    label: "Practice build",
    role: ["Webflow development"],
    stack: ["Webflow", "Interactions"],
    links: [{ label: "Live site", href: "https://nocturnenftdevsuraj.webflow.io" }],
    repos: [],
    cover: "nocturne",
  },
  {
    slug: "automa",
    title: "Automa",
    sector: "Marketing",
    summary: "A responsive Webflow clone of the Automa agency homepage, with the offer and proof first and a single closing call to action.",
    category: "Webflow",
    type: "Landing page",
    label: "Practice build",
    role: ["Webflow development"],
    stack: ["Webflow"],
    links: [{ label: "Live site", href: "https://automabydevsuraj.webflow.io" }],
    repos: [],
    cover: "automa",
  },
  {
    slug: "vibely",
    title: "Vibely",
    sector: "SaaS",
    summary: "A responsive Webflow clone of the Vibely SaaS homepage.",
    category: "Webflow",
    type: "Landing page",
    label: "Practice build",
    role: ["Webflow development"],
    stack: ["Webflow"],
    links: [{ label: "Live site", href: "https://vibelybydevsuraj.webflow.io" }],
    repos: [],
    cover: "vibely",
  },
  {
    slug: "kavya-portfolio",
    title: "Kavya portfolio",
    sector: "Personal brand",
    summary: "A custom, template-free Webflow portfolio for a web designer.",
    category: "Webflow",
    type: "Portfolio",
    role: ["Webflow development"],
    stack: ["Webflow"],
    links: [{ label: "Live site", href: "https://kavya-protfolio.webflow.io" }],
    repos: [],
    cover: "kavya",
  },
  {
    slug: "fitness-tracker-ui",
    title: "Innovative Fitness Tracker",
    sector: "Health and fitness",
    summary: "A UI design for a fitness tracking app, presented as a Webflow site.",
    category: "Webflow",
    type: "UI design",
    role: ["UI design", "Webflow development"],
    stack: ["Figma", "Webflow"],
    links: [{ label: "Live site", href: "https://innovative-fitness-tracker-e00dd7.webflow.io" }],
    repos: [],
    cover: "fitness-ui",
  },
];

export const caseStudies = projects.filter((p) => p.caseStudy);
export const featured = projects.filter((p) => p.featured);
export const moreProjects = projects.filter((p) => !p.caseStudy);
export const categories: Category[] = ["Applications", "Commerce", "Websites", "Webflow"];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

/** Next case study in order, wrapping around. */
export function getNextCaseStudy(slug: string) {
  const i = caseStudies.findIndex((p) => p.slug === slug);
  return caseStudies[(i + 1) % caseStudies.length];
}

export function getRelated(project: Project, count = 2) {
  return caseStudies
    .filter((p) => p.slug !== project.slug)
    .sort((a, b) => Number(b.category === project.category) - Number(a.category === project.category))
    .slice(0, count);
}

/** The one number worth showing next to a project, if it has one. */
export function headline(p: Project): Result | undefined {
  const results = p.caseStudy?.results;
  if (!results?.length) return undefined;
  return results.find((r) => r.before) ?? results[0];
}

/** Where a project row should link: its case study, else its live site. */
export function projectHref(p: Project): string | undefined {
  if (p.caseStudy) return `/work/${p.slug}`;
  return p.links[0]?.href ?? p.repos[0]?.href;
}
