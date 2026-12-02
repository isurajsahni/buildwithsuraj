import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "@/components/Icons";
import { Page } from "@/components/v2/Page";
import { formatDate, getAllPosts, getPost } from "@/lib/blog";
import { site } from "@/lib/site";

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

/** Every slug is prerendered, so navigation waits for the finished page instead of streaming a placeholder. */
export const instant = false;

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: `/blog/${post.slug}` },
    // Drafts are visible for review but kept out of search results.
    robots: post.status === "draft" ? { index: false, follow: true } : undefined,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.summary,
      publishedTime: post.date,
      authors: [site.name],
    },
  };
}

const d = (ms: number) => ({ "--delay": `${ms}ms` }) as React.CSSProperties;

export default async function ArticlePage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const all = await getAllPosts();
  const others = all.filter((p) => p.slug !== post.slug);
  const related = [...others.filter((p) => p.category === post.category), ...others.filter((p) => p.category !== post.category)].slice(0, 3);
  const draft = post.status === "draft";

  return (
    <Page>
      <article className="mx-auto max-w-[52rem]">
        <header className="pb-10 pt-4 lg:pt-10">
          <Link href="/blog" className="rise v2-display mb-8 inline-flex items-center gap-2 text-[0.9375rem] font-medium hover:underline">
            <span aria-hidden>&larr;</span> All writing
          </Link>
          <p className="rise flex flex-wrap items-center gap-3 text-[0.875rem]">
            <span className="v2-label">{post.category}</span>
            <span className="opacity-75">
              {draft ? "Draft outline" : <time dateTime={post.date}>{formatDate(post.date)}</time>} &middot; {post.readingMinutes} min read
            </span>
          </p>
          <h1 className="rise mt-6 text-[clamp(2.5rem,5.6vw,4.5rem)] font-bold leading-[1] tracking-[-0.03em]" style={d(80)}>
            {post.title}
          </h1>
          <p className="rise mt-6 text-[1.125rem] leading-[1.6] opacity-85 lg:text-[1.25rem]" style={d(160)}>
            {post.summary}
          </p>
          {draft && (
            <p role="note" className="v2-glass mt-8 rounded-lg px-5 py-4 text-[0.9375rem]">
              This article is a draft outline and has not been published. The finished piece will replace it here.
            </p>
          )}
        </header>

        <div className="prose border-t border-black/15 pt-10" dangerouslySetInnerHTML={{ __html: post.html }} />
      </article>

      {related.length > 0 && (
        <aside className="mt-24 lg:mt-32" aria-labelledby="related-title">
          <p className="v2-label">Keep reading</p>
          <h2 id="related-title" className="v2-h2 mt-4">
            More writing
          </h2>
          <ul className="mt-10 grid gap-3 md:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={`/blog/${r.slug}`} data-cursor="Read" className="v2-glass group flex h-full flex-col rounded-xl p-6">
                  <span className="text-[0.875rem] opacity-70">{r.category}</span>
                  <span className="v2-display mt-3 text-[1.375rem] font-medium leading-snug tracking-[-0.01em]">{r.title}</span>
                  <span className="mt-auto flex items-center justify-between pt-6 text-[0.875rem] opacity-75">
                    {r.status === "draft" ? "Draft" : `${r.readingMinutes} min read`}
                    <ArrowUpRight size={16} className="transition-transform group-hover:rotate-45" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      )}
    </Page>
  );
}
