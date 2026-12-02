import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/Icons";
import { Page, PageHead } from "@/components/v2/Page";
import { formatDate, getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Writing by Suraj Sahni on technical SEO, website performance, front-end and full-stack development, drawn from real client projects.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage() {
  const posts = await getAllPosts();
  const anyPublished = posts.some((p) => p.status === "published");

  return (
    <Page>
      <PageHead label="Blog" title={<>Notes from real projects</>}>
        <p>
          {anyPublished
            ? "On performance, technical SEO and building for the web, drawn from client work and side projects."
            : "Nothing is published yet. These outlines show what's being written, each based on a real project."}
        </p>
      </PageHead>

      <ul className="flex flex-col gap-3">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link
              href={`/blog/${post.slug}`}
              data-cursor="Read"
              className="v2-glass group grid gap-4 rounded-xl p-6 md:grid-cols-[13rem_1fr_auto] md:items-start md:gap-10 md:p-8"
            >
              <span className="flex flex-wrap items-center gap-2 text-[0.875rem] md:flex-col md:items-start">
                <span className="v2-label">{post.category}</span>
                <span className="opacity-70">
                  {post.status === "published" ? formatDate(post.date) : "Draft"} &middot; {post.readingMinutes} min read
                </span>
              </span>
              <span>
                <span className="v2-display block text-[clamp(1.5rem,2.6vw,2.25rem)] font-medium leading-[1.1] tracking-[-0.02em]">{post.title}</span>
                <span className="mt-3 block max-w-[44rem] leading-[1.6] opacity-80">{post.summary}</span>
              </span>
              <span className="hidden size-12 place-items-center rounded-full bg-black text-white transition-transform duration-500 group-hover:rotate-45 md:grid">
                <ArrowUpRight size={20} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Page>
  );
}
