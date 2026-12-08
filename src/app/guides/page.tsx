import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { getGuides } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Area guides",
  description:
    "Neighborhood notes from Kat Wainwright for Bee Cave, and the Austin and Hill Country places she works.",
  path: "/guides",
});

export default async function GuidesPage() {
  const guides = await getGuides();

  return (
    <>
      <PageIntro
        eyebrow="Areas"
        title="Places worth knowing before you tour."
        lede="A little local knowledge goes a long way before you tour. These are the Central Texas neighborhoods Kat knows well."
      />
      <div className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
        {guides.length === 0 ? (
          <p className="text-muted-foreground">
            Neighborhood notes are on the way. Ask Kat if you want a head start on a specific area.
          </p>
        ) : (
          <ul className="grid gap-6 sm:grid-cols-2">
            {guides.map((guide) => (
              <li key={guide.slug}>
                <Link
                  href={`/guides/${guide.slug}`}
                  className="block h-full rounded-md border border-border bg-paper p-6 hover:border-cedar"
                >
                  <p className="text-xs font-medium tracking-[0.18em] text-clay uppercase">
                    {guide.area}
                  </p>
                  <h2 className="mt-3 font-serif text-3xl text-ink">
                    {guide.title}
                  </h2>
                  <p className="mt-3 text-base leading-7 text-muted-foreground">
                    {guide.excerpt}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
