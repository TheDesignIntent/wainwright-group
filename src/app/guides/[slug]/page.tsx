import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MarkdownBody } from "@/components/markdown-body";
import { getGuide, getGuides } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const guides = await getGuides();
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = await getGuide(slug);
  if (!guide) return { title: "Area guide" };
  return pageMetadata({
    title: `${guide.title} area guide`,
    description: guide.excerpt,
    path: `/guides/${guide.slug}`,
  });
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = await getGuide(slug);
  if (!guide) notFound();

  return (
    <article className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
      <p className="text-xs font-medium tracking-[0.22em] text-cedar uppercase">
        {guide.area}
      </p>
      <h1 className="mt-3 font-serif text-4xl tracking-tight text-ink sm:text-6xl">
        {guide.title}
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        {guide.excerpt}
      </p>
      <div className="mt-8">
        <MarkdownBody>{guide.body}</MarkdownBody>
      </div>
      <p className="mt-10">
        <Link
          href="/guides"
          className="text-sm text-ink underline decoration-clay underline-offset-4"
        >
          All area guides
        </Link>
      </p>
    </article>
  );
}
