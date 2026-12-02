import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypeShiki from "@shikijs/rehype";
import rehypeStringify from "rehype-stringify";
import { monoTheme } from "./mono-theme";

const DIR = path.join(process.cwd(), "content", "blog");

export type PostStatus = "draft" | "published";

export type PostMeta = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  status: PostStatus;
  /** ISO date, only for published posts. */
  date?: string;
  readingMinutes: number;
};

export type Post = PostMeta & { html: string; headings: { id: string; text: string }[] };

function readMeta(file: string): PostMeta & { body: string } {
  const raw = fs.readFileSync(path.join(DIR, file), "utf8");
  const { data, content } = matter(raw);
  const status: PostStatus = data.status === "published" ? "published" : "draft";
  return {
    slug: file.replace(/\.mdx?$/, ""),
    title: String(data.title),
    summary: String(data.summary ?? ""),
    category: String(data.category ?? "Notes"),
    status,
    date: status === "published" && data.date ? new Date(data.date).toISOString() : undefined,
    readingMinutes: Math.max(1, Math.round(readingTime(content).minutes)),
    body: content,
  };
}

export async function getAllPosts(): Promise<PostMeta[]> {
  "use cache";
  const files = fs.readdirSync(DIR).filter((f) => /\.mdx?$/.test(f));
  return files
    .map((f) => {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { body, ...meta } = readMeta(f);
      return meta;
    })
    .sort((a, b) => {
      // Published first (newest first), then drafts in file order.
      if (a.status !== b.status) return a.status === "published" ? -1 : 1;
      return (b.date ?? "").localeCompare(a.date ?? "");
    });
}

export async function getPost(slug: string): Promise<Post | undefined> {
  "use cache";
  const file = ["md", "mdx"].map((ext) => `${slug}.${ext}`).find((f) => fs.existsSync(path.join(DIR, f)));
  if (!file) return undefined;
  const { body, ...meta } = readMeta(file);

  const html = String(
    await unified()
      .use(remarkParse)
      .use(remarkGfm)
      .use(remarkRehype)
      .use(rehypeSlug)
      .use(rehypeShiki, { theme: monoTheme })
      .use(rehypeStringify)
      .process(body),
  );

  const headings = [...html.matchAll(/<h2 id="([^"]+)">(.*?)<\/h2>/g)].map((m) => ({
    id: m[1],
    text: m[2].replace(/<[^>]+>/g, ""),
  }));

  return { ...meta, html, headings };
}

export function formatDate(iso?: string) {
  if (!iso) return undefined;
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" }).format(new Date(iso));
}
