import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { VideoPlayer } from "@/components/video-player";
import { getListing, getListings } from "@/lib/content";
import {
  formatAcres,
  formatCount,
  formatPrice,
  formatSqft,
  listingPlace,
} from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const listings = await getListings();
  return listings.map((listing) => ({ slug: listing.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const listing = await getListing(slug);
  if (!listing) return { title: "Listing" };
  return pageMetadata({
    title: listingPlace(listing),
    description: listing.summary,
    path: `/listings/${listing.slug}`,
  });
}

export default async function ListingPage({ params }: Props) {
  const { slug } = await params;
  const listing = await getListing(slug);
  if (!listing) notFound();

  const acres = formatAcres(listing.acres);
  const facts = [
    ["Status", listing.status],
    ["Price", formatPrice(listing.price)],
    ["Bedrooms", formatCount(listing.beds)],
    ["Bathrooms", formatCount(listing.baths)],
    ["Living area", formatSqft(listing.sqft)],
    ["Land", acres ?? "Not listed"],
  ];
  const youtubeId = listing.videoUrl
    ? new URL(listing.videoUrl).searchParams.get("v")
    : null;
  const photo = listing.photos[0];

  return (
    <article className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
      <p className="text-xs font-medium tracking-[0.22em] text-clay uppercase">
        {listing.status}
      </p>
      <h1 className="mt-3 font-serif text-4xl tracking-tight text-ink sm:text-6xl">
        {listingPlace(listing)}
      </h1>
      <p className="mt-4 text-2xl text-ink">{formatPrice(listing.price)}</p>
      <div className="mt-8 overflow-hidden rounded-md bg-sand">
        {photo ? (
          <Image
            src={photo.src}
            alt={photo.alt}
            width={1600}
            height={900}
            priority
            className="aspect-[16/9] w-full object-cover"
          />
        ) : (
          <div className="flex aspect-[16/9] items-center justify-center px-6 text-center text-ink">
            Photo placeholder. Add photos to this listing file.
          </div>
        )}
      </div>
      {listing.photos.length > 1 ? (
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {listing.photos.slice(1).map((extra) => (
            <li key={extra.src} className="overflow-hidden rounded-md">
              <Image
                src={extra.src}
                alt={extra.alt}
                width={1200}
                height={800}
                className="aspect-[3/2] w-full object-cover"
              />
            </li>
          ))}
        </ul>
      ) : null}
      <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
        {facts.map(([label, value]) => (
          <div key={label} className="border-t border-border pt-3">
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="mt-1 text-lg text-ink">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-8 max-w-2xl text-lg leading-8 text-ink">
        {listing.description}
      </p>
      {youtubeId && photo ? (
        <div className="mt-10 max-w-3xl overflow-hidden rounded-md">
          <VideoPlayer
            youtubeId={youtubeId}
            title={listingPlace(listing)}
            thumbnail={photo.src}
          />
          {listing.videoUrl ? (
            <p className="mt-3 text-sm">
              <a
                href={listing.videoUrl}
                className="text-ink underline decoration-clay underline-offset-4"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open the video on YouTube
              </a>
            </p>
          ) : null}
        </div>
      ) : null}
      <p className="mt-10">
        <Link
          href="/contact"
          className="text-ink underline decoration-clay underline-offset-4"
        >
          Ask Kat about this home
        </Link>
      </p>
    </article>
  );
}
