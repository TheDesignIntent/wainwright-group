import Image from "next/image";
import Link from "next/link";
import { ContactSection } from "@/components/contact-section";
import { ActionLink } from "@/components/brand-actions";
import { buttonVariants } from "@/components/ui/button";
import {
  formatAcres,
  formatCount,
  formatPrice,
  formatSqft,
  listingPlace,
} from "@/lib/format";
import { cn } from "@/lib/utils";
import type {
  Cause,
  Coaching,
  Listing,
  Service,
  Site,
  Testimonial,
  Video,
} from "@/lib/types";

export function Landing({
  site,
  services,
  testimonials,
  causes,
  listings,
  videos,
  coaching,
}: {
  site: Site;
  services: Service[];
  testimonials: Testimonial[];
  causes: Cause[];
  listings: Listing[];
  videos: Video[];
  coaching: Coaching;
}) {
  const featured = listings.find((listing) => listing.status === "For Sale") ?? listings[0];
  const [leadVideo, ...moreVideos] = videos;
  const credential = `${site.title}, ${site.designations.join(", ")}`;

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-20">
          <div>
            <p className="font-heading text-sm font-bold tracking-wide text-charcoal">
              {site.positioning}
            </p>
            <h1 className="mt-4 font-heading text-4xl leading-tight font-bold tracking-wide text-charcoal uppercase sm:text-6xl">
              {site.name}
            </h1>
            <p className="mt-4 font-heading text-xl font-bold text-charcoal sm:text-2xl">
              {site.tagline}
            </p>
            <p className="mt-3 text-lg text-charcoal">
              {credential} · {site.brokerage.name}
            </p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-charcoal">
              Buy and sell in Austin with a broker who has been licensed since
              2005. If you are an agent, come build a business that leaves room
              for your life.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/#buy-sell"
                className={cn(
                  buttonVariants({
                    className:
                      "h-auto min-h-12 whitespace-normal rounded-full bg-teal px-6 py-3 text-center text-base font-bold text-white hover:brightness-95",
                  }),
                )}
              >
                Buy &amp; Sell with Kat
              </Link>
              <Link
                href="/coaching"
                className={cn(
                  buttonVariants({
                    variant: "outline",
                    className:
                      "h-auto min-h-12 whitespace-normal rounded-full border-charcoal bg-ivory px-6 py-3 text-center text-base font-bold text-charcoal",
                  }),
                )}
              >
                Coaching for Agents
              </Link>
            </div>
            <p className="mt-4 text-sm text-charcoal">
              <a className="underline underline-offset-4" href={site.phoneHref}>
                Call {site.phoneDisplay}
              </a>
              {" · "}
              <a
                className="underline underline-offset-4"
                href={`mailto:${site.email}`}
              >
                {site.email}
              </a>
            </p>
          </div>
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div
              className="absolute top-4 left-4 hidden h-full w-full rounded-md bg-sage sm:block"
              aria-hidden="true"
            />
            <Image
              src={site.portrait.src}
              alt={site.portrait.alt}
              width={site.portrait.width}
              height={site.portrait.height}
              priority
              className="relative aspect-[4/5] w-full rounded-md object-cover object-top sm:aspect-[5/6]"
            />
          </div>
        </div>
      </section>

      <section aria-label="Experience" className="border-y border-sage bg-sage text-charcoal">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 lg:grid-cols-4">
          {site.stats.map((stat) => (
            <div
              key={stat.label}
              className="border-charcoal/15 px-5 py-8 sm:py-10 lg:border-l lg:first:border-l-0"
            >
              <dt className="font-serif text-4xl tracking-tight sm:text-5xl">
                {stat.value}
              </dt>
              <dd className="mt-2 text-sm tracking-wide text-charcoal">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="px-5 py-16 sm:py-24" aria-label="In her words">
        <blockquote className="mx-auto max-w-4xl text-center">
          <p className="font-heading text-3xl leading-snug font-bold tracking-tight text-charcoal sm:text-5xl sm:leading-tight">
            “{site.quote}”
          </p>
          <footer className="mt-6 text-sm tracking-[0.18em] text-cedar uppercase">
            {site.name}
          </footer>
        </blockquote>
      </section>

      <section id="about" className="scroll-mt-20 border-t border-sage bg-ivory">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 sm:py-24 lg:grid-cols-2">
          <Image
            src={site.seated.src}
            alt={site.seated.alt}
            width={site.seated.width}
            height={site.seated.height}
            className="aspect-[4/5] w-full rounded-md object-cover"
          />
          <div>
            <p className="text-sm font-bold tracking-wide text-charcoal uppercase">
              About
            </p>
            <h2 className="mt-3 font-heading text-4xl leading-tight font-bold text-charcoal sm:text-5xl">
              Kathleen Wainwright, Broker, CRS
            </h2>
            <div className="mt-6 space-y-4 text-base leading-8 text-charcoal">
              {site.bio.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
            <Link
              href="/about"
              className="mt-6 inline-block text-base font-bold text-charcoal underline decoration-teal underline-offset-4"
            >
              Read the full story
            </Link>
          </div>
        </div>
      </section>

      <section id="buy-sell" className="scroll-mt-20">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
          <p className="text-sm font-bold tracking-wide text-charcoal uppercase">
            Buy &amp; Sell with Kat
          </p>
          <h2 className="mt-3 max-w-xl font-heading text-4xl font-bold tracking-tight text-charcoal sm:text-5xl">
            Buyers, sellers, investors, relocation, and veterans.
          </h2>
          <ol className="mt-10 grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
            {services.map((service, index) => (
              <li key={service.title} className="bg-background p-5">
                <p className="font-serif text-sm text-clay">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-serif text-2xl text-ink">{service.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {service.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {featured ? (
        <section className="border-t border-border bg-paper">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-medium tracking-[0.22em] text-cedar uppercase">
                  On the market
                </p>
                <h2 className="mt-3 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
                  A Hill Country place on the Blanco.
                </h2>
              </div>
              <Link
                href="/listings"
                className="text-sm text-ink underline decoration-clay underline-offset-4"
              >
                All listings
              </Link>
            </div>
            <FeaturedListing listing={featured} />
          </div>
        </section>
      ) : null}

      <section aria-labelledby="stories-heading">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
          <p className="text-xs font-medium tracking-[0.22em] text-cedar uppercase">
            Clients
          </p>
          <h2
            id="stories-heading"
            className="mt-3 font-serif text-4xl tracking-tight text-ink sm:text-5xl"
          >
            In their words.
          </h2>
          <ul className="mt-10 grid gap-6 lg:grid-cols-2">
            {testimonials.map((item) => (
              <li
                key={item.name}
                className="flex flex-col rounded-md border border-border bg-paper p-6"
              >
                <blockquote className="text-base leading-7 text-ink">
                  <p>“{item.quote}”</p>
                </blockquote>
                <footer className="mt-5 text-sm font-medium tracking-wide text-cedar">
                  {item.name}
                </footer>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-border bg-sand/60">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
          <p className="text-xs font-medium tracking-[0.22em] text-cedar uppercase">
            Local causes
          </p>
          <h2 className="mt-3 max-w-2xl font-serif text-4xl tracking-tight text-ink sm:text-5xl">
            Veterans, and the dogs who come home with them.
          </h2>
          <ul className="mt-10 grid gap-6 lg:grid-cols-2">
            {causes.map((cause) => (
              <li key={cause.title} className="rounded-md bg-paper p-6 sm:p-8">
                <h3 className="font-serif text-3xl text-ink">{cause.title}</h3>
                <p className="mt-4 text-base leading-7 text-ink">{cause.text}</p>
                <a
                  href={cause.href}
                  className="mt-6 inline-block text-sm text-ink underline decoration-clay underline-offset-4"
                  {...(cause.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {cause.linkLabel}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.22em] text-cedar uppercase">
                YouTube
              </p>
              <h2 className="mt-3 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
                {site.youtube.handle}
              </h2>
            </div>
            <a
              href={site.youtube.url}
              className="text-sm text-ink underline decoration-clay underline-offset-4"
              target="_blank"
              rel="noopener noreferrer"
            >
              Watch the channel
            </a>
          </div>
          {leadVideo ? (
            <div className="mt-10 grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
              <VideoTeaser video={leadVideo} featured />
              <ul className="grid gap-6">
                {moreVideos.map((video) => (
                  <li key={video.slug}>
                    <VideoTeaser video={video} />
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="mt-8 text-muted-foreground">
              New videos will show up here when a file is added under content/videos.
            </p>
          )}
        </div>
      </section>

      <section className="border-t border-sage bg-sage text-charcoal">
        <div className="mx-auto max-w-3xl px-5 py-16 sm:py-24">
          <p className="text-sm font-bold tracking-wide uppercase">
            A favorite local spot
          </p>
          <h2 className="mt-3 font-heading text-4xl font-bold tracking-tight sm:text-6xl">
            {site.favoriteSpot.name}
          </h2>
          <p className="mt-6 text-lg leading-8">{site.favoriteSpot.text}</p>
        </div>
      </section>

      <section id="coaching" className="scroll-mt-20 border-t border-sage">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
          <p className="text-sm font-bold tracking-wide text-charcoal uppercase">
            Coaching for Agents
          </p>
          <h2 className="mt-3 font-heading text-4xl font-bold text-charcoal sm:text-5xl">
            {coaching.heading}
          </h2>
          <p className="mt-4 max-w-2xl font-heading text-xl font-bold text-charcoal">
            {coaching.tagline}
          </p>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-charcoal">
            {coaching.intro}
          </p>
          <ul className="mt-10 grid gap-5 md:grid-cols-2">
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
          <Link
            href="/coaching"
            className="mt-8 inline-block font-bold text-charcoal underline decoration-teal underline-offset-4"
          >
            Mission, guides, and community
          </Link>
        </div>
      </section>

      <ContactSection site={site} />
    </>
  );
}

function FeaturedListing({ listing }: { listing: Listing }) {
  const photo = listing.photos[0];
  const acres = formatAcres(listing.acres);
  const specs = [
    `${formatCount(listing.beds)} bed`,
    `${formatCount(listing.baths)} bath`,
    formatSqft(listing.sqft),
    acres,
  ].filter(Boolean);

  return (
    <article className="mt-10 grid items-center gap-8 lg:grid-cols-2">
      <Link
        href={`/listings/${listing.slug}`}
        className="relative block aspect-[16/10] overflow-hidden rounded-md bg-sand"
      >
        {photo ? (
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 1024px) 560px, 100vw"
            className="object-cover"
          />
        ) : (
          <span className="flex h-full items-center justify-center px-6 text-center text-sm text-ink">
            Photo placeholder. Add images in this listing’s photos array.
          </span>
        )}
      </Link>
      <div>
        <p className="text-xs font-medium tracking-[0.18em] text-clay uppercase">
          {listing.status}
        </p>
        <h3 className="mt-3 font-serif text-4xl tracking-tight text-ink">
          <Link href={`/listings/${listing.slug}`} className="hover:underline">
            {listingPlace(listing)}
          </Link>
        </h3>
        <p className="mt-3 text-2xl text-ink">{formatPrice(listing.price)}</p>
        <p className="mt-3 text-base text-muted-foreground">{specs.join(" · ")}</p>
        <p className="mt-4 max-w-md text-base leading-7 text-ink">{listing.summary}</p>
        <Link
          href={`/listings/${listing.slug}`}
          className="mt-6 inline-block text-sm text-ink underline decoration-clay underline-offset-4"
        >
          View the property
        </Link>
      </div>
    </article>
  );
}

function VideoTeaser({
  video,
  featured = false,
}: {
  video: Video;
  featured?: boolean;
}) {
  return (
    <Link href={`/videos/${video.slug}`} className="group block">
      <div
        className={
          featured
            ? "relative aspect-video overflow-hidden rounded-md bg-sand"
            : "relative aspect-video overflow-hidden rounded-md bg-sand"
        }
      >
        <Image
          src={video.thumbnail}
          alt=""
          fill
          sizes={featured ? "(min-width: 1024px) 640px, 100vw" : "(min-width: 1024px) 320px, 100vw"}
          className="object-cover transition duration-300 group-hover:scale-[1.02]"
        />
      </div>
      <p className="mt-3 font-serif text-xl leading-snug text-ink group-hover:underline">
        {video.title}
      </p>
      <p className="mt-1 text-sm text-muted-foreground">{video.duration}</p>
    </Link>
  );
}
