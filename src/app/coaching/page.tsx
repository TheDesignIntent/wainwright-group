import type { Metadata } from "next";
import Link from "next/link";
import { ActionLink, EbookCover } from "@/components/brand-actions";
import { getCoaching } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Coaching for Agents",
  description:
    "Kat Wainwright helps real estate agents build profitable businesses, master their time, and design a life they love. Build Your Business. Design Your Life.",
  path: "/coaching",
});

export default async function CoachingPage() {
  const coaching = await getCoaching();

  return (
    <>
      <header className="border-b border-sage">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
          <p className="font-heading text-sm font-bold tracking-wide text-charcoal">
            {coaching.positioning}
          </p>
          <h1 className="mt-4 max-w-3xl font-heading text-4xl leading-tight font-bold text-charcoal sm:text-6xl">
            {coaching.tagline}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-charcoal">
            {coaching.intro}
          </p>
        </div>
      </header>

      <section className="bg-sage">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:grid-cols-2 sm:py-16">
          <div>
            <h2 className="font-heading text-3xl font-bold text-charcoal">
              Mission
            </h2>
            <p className="mt-4 text-base leading-8 text-charcoal">
              {coaching.mission}
            </p>
          </div>
          <div>
            <h2 className="font-heading text-3xl font-bold text-charcoal">
              Promise
            </h2>
            <p className="mt-4 text-base leading-8 text-charcoal">
              {coaching.promise}
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-6xl px-5 py-14 sm:py-16">
          <h2 className="font-heading text-3xl font-bold text-charcoal sm:text-4xl">
            What this work stands on
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {coaching.values.map((value) => (
              <li key={value.name} className="rounded-md bg-sage p-5">
                <h3 className="font-heading text-xl font-bold text-charcoal">
                  {value.name}
                </h3>
                <p className="mt-3 text-sm leading-6 text-charcoal">
                  {value.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y border-sage bg-ivory">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-14 sm:py-16 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="text-sm font-bold tracking-wide text-charcoal uppercase">
              Featured
            </p>
            <h2 className="mt-3 font-heading text-4xl font-bold text-charcoal">
              {coaching.guide.title}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-8 text-charcoal">
              {coaching.guide.text}
            </p>
            <div className="mt-6">
              <ActionLink href={coaching.guide.href}>
                {coaching.guide.label}
              </ActionLink>
            </div>
          </div>
          <EbookCover title="Time Freedom for the Modern Agent" />
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-6xl px-5 py-14 sm:py-16">
          <h2 className="font-heading text-3xl font-bold text-charcoal sm:text-4xl">
            Coaching
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-8 text-charcoal">
            Choose the conversation that fits. Booking links are added in{" "}
            <span className="font-bold">content/coaching.json</span>.
          </p>
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {coaching.sessions.map((session) => (
              <li
                key={session.title}
                className={
                  session.premium
                    ? "flex flex-col rounded-md border border-gold bg-ivory p-6"
                    : "flex flex-col rounded-md border border-sage bg-ivory p-6"
                }
              >
                <h3 className="font-heading text-2xl leading-snug font-bold text-charcoal">
                  {session.title}
                </h3>
                <p className="mt-3 flex-1 text-base leading-7 text-charcoal">
                  {session.summary}
                </p>
                <div className="mt-6">
                  <ActionLink href={session.href} premium={session.premium}>
                    Book
                  </ActionLink>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-sage">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:py-16">
          <h2 className="font-heading text-3xl font-bold text-charcoal sm:text-4xl">
            Guides and ebooks
          </h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {coaching.products.map((product) => (
              <li key={product.title} className="flex flex-col gap-4">
                <EbookCover title={product.title} />
                {product.href ? (
                  <a
                    href={product.href}
                    className="text-sm font-bold text-charcoal underline decoration-teal underline-offset-4"
                  >
                    Open this guide
                  </a>
                ) : (
                  <p className="text-sm text-charcoal">Link coming soon</p>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-6xl px-5 py-14 sm:py-16">
          <div className="rounded-md bg-charcoal px-6 py-10 text-ivory sm:px-10">
            <p className="text-sm font-bold tracking-wide text-gold uppercase">
              Community
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold sm:text-4xl">
              {coaching.community.name}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-sage">
              {coaching.community.description}
            </p>
            <div className="mt-6">
              <ActionLink href={coaching.community.href}>
                {coaching.community.label}
              </ActionLink>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-sage">
        <div className="mx-auto max-w-3xl px-5 py-14 sm:py-20">
          <p className="font-heading text-2xl font-bold text-charcoal">
            {coaching.note.lead}
          </p>
          <h2 className="mt-4 font-heading text-3xl font-bold text-charcoal sm:text-4xl">
            {coaching.note.heading}
          </h2>
          <div className="mt-6 space-y-5 text-base leading-8 text-charcoal">
            {coaching.note.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </div>
          <p className="mt-8 text-xs leading-5 text-charcoal">
            {coaching.note.footnote}
          </p>
          <p className="mt-10">
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-gold px-6 text-base font-bold text-charcoal"
            >
              Work With Kat
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
