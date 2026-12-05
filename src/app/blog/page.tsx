import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { getPosts } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Journal",
  description:
    "Market notes and letters from Kat Wainwright on buying, selling, and investing in Austin.",
  path: "/blog",
});

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <>
      <PageIntro
        eyebrow="Journal"
        title="Notes on the market, without the noise."
        lede="Market updates live here as markdown. The first one is about how Kat reads Austin before she talks numbers."
      />
      <div className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
        {posts.length === 0 ? (
          <p className="text-muted-foreground">
            No posts yet. Add a markdown file under content/posts.
          </p>
        ) : (
          <ul className="max-w-2xl divide-y divide-border">
            {posts.map((post) => (
              <li key={post.slug} className="py-8">
                <p className="text-sm text-muted-foreground">
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                </p>
                <h2 className="mt-2 font-serif text-3xl text-ink">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="underline-offset-4 hover:underline"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-3 text-base leading-7 text-muted-foreground">
                  {post.excerpt}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
