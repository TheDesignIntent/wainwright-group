import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MarkdownBody } from "@/components/markdown-body";
import { getPost, getPosts } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Journal" };
  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
  });
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
      <p className="text-sm text-muted-foreground">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
      </p>
      <h1 className="mt-3 max-w-3xl font-serif text-4xl tracking-tight text-ink sm:text-6xl">
        {post.title}
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        {post.excerpt}
      </p>
      <div className="mt-8">
        <MarkdownBody>{post.body}</MarkdownBody>
      </div>
      <p className="mt-10">
        <Link
          href="/blog"
          className="text-sm text-ink underline decoration-clay underline-offset-4"
        >
          All notes
        </Link>
      </p>
    </article>
  );
}
