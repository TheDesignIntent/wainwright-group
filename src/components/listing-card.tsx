import Image from "next/image";
import Link from "next/link";
import {
  formatAcres,
  formatCount,
  formatPrice,
  formatSqft,
  listingPlace,
} from "@/lib/format";
import type { Listing } from "@/lib/types";

export function ListingCard({ listing }: { listing: Listing }) {
  const photo = listing.photos[0];
  const acres = formatAcres(listing.acres);
  const specs = [
    `${formatCount(listing.beds)} bed`,
    `${formatCount(listing.baths)} bath`,
    formatSqft(listing.sqft),
    acres,
  ].filter(Boolean);

  return (
    <article className="overflow-hidden rounded-md border border-border bg-paper">
      <Link href={`/listings/${listing.slug}`} className="block">
        <div className="relative aspect-[16/10] bg-sand">
          {photo ? (
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(min-width: 1024px) 360px, 100vw"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center px-6 text-center text-sm text-ink">
              Photo placeholder. Add images in this listing’s photos array.
            </div>
          )}
        </div>
        <div className="p-5">
          <p className="text-xs font-medium tracking-[0.18em] text-clay uppercase">
            {listing.status}
          </p>
          <h2 className="mt-2 font-serif text-2xl tracking-tight text-ink">
            {listingPlace(listing)}
          </h2>
          <p className="mt-2 text-lg text-ink">{formatPrice(listing.price)}</p>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            {specs.join(" · ")}
          </p>
        </div>
      </Link>
    </article>
  );
}
