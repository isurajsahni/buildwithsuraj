export const site = {
  name: "Suraj Sahni",
  role: "Front-end engineer",
  positioning: "Front-end engineer",
  /** One-line answer to "what do you do?", used in the hero and metadata. */
  tagline: "I turn Figma designs into fast, accessible websites, online stores and web apps.",
  location: "Ludhiana, Punjab, India",
  /** Set NEXT_PUBLIC_SITE_URL to the production domain once it is live. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "isurajsahni7@gmail.com",
  description:
    "Suraj Sahni is a front-end engineer in Ludhiana, India, building fast websites, online stores and web apps with React, Next.js, WordPress and Webflow.",
  social: [
    { label: "GitHub", href: "https://github.com/isurajsahni", handle: "isurajsahni" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/suraj-sahni/", handle: "suraj-sahni" },
    { label: "Instagram", href: "https://www.instagram.com/buildwith.suraj/", handle: "buildwith.suraj" },
  ],
} as const;

/** Every page, in menu order. Used by the sidebar, the phone menu and the footer. */
export const pageLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About me" },
  { href: "/work", label: "Work" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
] as const;

export type SkillGroup = { title: string; note: string; items: string[] };

export const skills: SkillGroup[] = [
  {
    title: "Interfaces",
    note: "Pixel-accurate builds from Figma, responsive down to 350px, with motion that respects reduced-motion settings.",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Vite", "Tailwind CSS", "Framer Motion", "three.js"],
  },
  {
    title: "Back end and data",
    note: "APIs, auth and background jobs for products that need more than a brochure site.",
    items: ["Node.js", "Express", "MongoDB", "Mongoose", "Supabase", "PostgreSQL", "Redis", "BullMQ", "JWT auth", "Zod"],
  },
  {
    title: "Platforms",
    note: "Sites and stores clients can edit themselves after launch.",
    items: ["Webflow", "WordPress", "WooCommerce", "Elementor", "Shopify", "Wix Studio", "Squarespace"],
  },
  {
    title: "Search and performance",
    note: "Technical SEO, structured data and image pipelines measured before and after.",
    items: ["Technical SEO", "Schema.org", "Rank Math", "Core Web Vitals", "WebP and AVIF", "Answer engine optimisation"],
  },
  {
    title: "Tools and integrations",
    note: "What sits around the code.",
    items: ["Figma", "Git and GitHub", "Playwright", "Vercel", "Render", "Tauri", "Razorpay", "Cloudinary", "Formspree", "n8n", "Zapier", "Make"],
  },
];

export type Principle = { title: string; body: string; proof: string };

export const principles: Principle[] = [
  {
    title: "Measure before and after",
    body: "Speed and quality claims mean little without numbers. I record page weight, load timings and errors before touching a site, then again at handover.",
    proof: "JAVIQ: home page on a phone cut from 17.3 MB to 3.6 MB.",
  },
  {
    title: "Leave nothing broken",
    body: "Restructures and redesigns are where links, rankings and orders quietly break. I check every URL, page width and form against the old site before calling it done.",
    proof: "Elite Manuals: 0 of 25,203 original URLs lost.",
  },
  {
    title: "Clients should own what they pay for",
    body: "No lock-in to a hosted builder, no per-seat licence fees, and content that stays editable in tools the client already uses.",
    proof: "Canvas ERP One replaced scattered tools with a system the business owns outright.",
  },
  {
    title: "Ship only the code the page needs",
    body: "A content site rarely needs a framework, and a 3D scene only needs the parts of three.js it uses. Less code means faster pages and fewer things to maintain.",
    proof: "VCS Immigration: 27 images and 13 icons in 2.2 MB, no framework.",
  },
];

export type Milestone = { year: string; title: string; body: string };

/** Career so far, oldest first. Shown on the home and About pages. */
export const journey: Milestone[] = [
  {
    year: "2024",
    title: "Started as an intern at Dollars and You",
    body: "Joined Dollars and You as an intern: my first step into professional web development.",
  },
  {
    year: "2024",
    title: "Front-end developer at Dollars and You",
    body: "By the end of 2024 the internship became a front-end developer role. I stayed for almost two years, until December 2025.",
  },
  {
    year: "2025",
    title: "Started an MCA",
    body: "Master of Computer Applications at I.K. Gujral Punjab Technical University, alongside work.",
  },
  {
    year: "2026",
    title: "Moved to Mutant X",
    body: "After almost two years at Dollars and You, I moved to Mutant X.",
  },
];

/** Headline numbers shown across the site. */
export const highlights = { projects: "50+", experience: "3+" };

export const education = [
  { title: "Master of Computer Applications", place: "I.K. Gujral Punjab Technical University", when: "2025 to 2027, in progress" },
  { title: "Bachelor of Computer Applications", place: "G.H.G. Khalsa College, Panjab University", when: "Completed" },
];

export type Service = { title: string; body: string; tools: string[] };

/** What I offer, in plain words. Shown on the home page. */
export const services: Service[] = [
  {
    title: "Front-end development",
    body: "Pixel-accurate interfaces from your Figma file, responsive down to 350px, accessible by keyboard and quick on a phone.",
    tools: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Web applications",
    body: "Dashboards, ERPs and SaaS tools with sign-in, roles, payments and the API and database behind them.",
    tools: ["Node.js", "Express", "MongoDB", "Supabase"],
  },
  {
    title: "Online stores and CMS sites",
    body: "WooCommerce, Shopify, Webflow and WordPress sites your team can edit themselves after launch, without calling a developer.",
    tools: ["WooCommerce", "Shopify", "Webflow", "WordPress"],
  },
  {
    title: "Speed and SEO",
    body: "Lighter pages, cleaner structure and structured data, measured before and after so you can see what changed.",
    tools: ["Core Web Vitals", "Technical SEO", "Schema.org"],
  },
];

/** The scrolling strip of tools under the hero. */
export const toolbelt = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "MongoDB",
  "WordPress",
  "WooCommerce",
  "Webflow",
  "Shopify",
  "Figma",
  "three.js",
];

export type Qa = { q: string; a: string };

/** Common questions, answered from the rest of this file and the case studies. */
export const faq: Qa[] = [
  {
    q: "What can you build for me?",
    a: "Front-end builds from your Figma file, web applications with sign-in, roles and payments, online stores and CMS sites, and speed and SEO work on a site you already have.",
  },
  { q: "Can you work from my Figma design?", a: "Yes. I build it pixel-accurate, responsive down to 350px wide, usable by keyboard and quick on a phone." },
  {
    q: "Will my team be able to edit the site?",
    a: "Yes. Stores and CMS sites are set up so your team can change content in tools they already use, without calling a developer.",
  },
  {
    q: "Can you make my current site faster?",
    a: "Usually. I measure page weight and load times first, fix what matters, then measure again at handover. On JAVIQ, the home page on a phone went from 17.3 MB to 3.6 MB.",
  },
  {
    q: "Will a redesign hurt my search rankings?",
    a: "Not if it is planned. I check every URL, page width and form against the old site. On Elite Manuals, 0 of 25,203 original URLs were lost.",
  },
  { q: "Where are you based?", a: "Ludhiana, Punjab, India." },
];
