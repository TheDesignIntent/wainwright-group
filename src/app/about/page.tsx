import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getAbout, getSite } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Kathleen Wainwright",
  description:
    "Kathleen Wainwright is a Texas Real Estate Broker and CRS at Bramlett Partners, licensed since 2005, serving buyers, sellers, and investors in Austin.",
  path: "/about",
});

export default async function AboutPage() {
  const [about, site] = await Promise.all([getAbout(), getSite()]);

  return (
    <article className="mx-auto grid max-w-6xl gap-12 px-5 py-14 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
      <div>
        <Image
          src={site.portrait.src}
          alt={site.portrait.alt}
          width={site.portrait.width}
          height={site.portrait.height}
          priority
          className="aspect-[4/5] w-full rounded-md object-cover object-top"
        />
        <p className="mt-4 text-sm text-charcoal">
          {site.positioning}
          <br />
          {site.title}, {site.designations.join(", ")} · {site.brokerage.name}
        </p>
      </div>
      <div>
        <p className="font-heading text-sm font-bold tracking-wide text-charcoal">
          {site.tagline}
        </p>
        <h1 className="mt-3 font-heading text-4xl leading-tight font-bold text-charcoal sm:text-5xl">
          {about.heading}
        </h1>
        <div className="mt-8 space-y-5 text-base leading-8 text-charcoal">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
        </div>
        <p className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/#buy-sell"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-teal px-6 text-base font-bold text-white"
          >
            Buy &amp; Sell with Kat
          </Link>
          <Link
            href="/coaching"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-charcoal px-6 text-base font-bold text-charcoal"
          >
            Coaching for Agents
          </Link>
        </p>
      </div>
    </article>
  );
}
