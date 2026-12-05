import type { Metadata } from "next";
import { ListingCard } from "@/components/listing-card";
import { PageIntro } from "@/components/page-intro";
import { getListings } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Listings",
  description:
    "Homes Kat Wainwright has on the market in Austin and the Texas Hill Country, including acreage on the Blanco River.",
  path: "/listings",
});

export default async function ListingsPage() {
  const listings = await getListings();

  return (
    <>
      <PageIntro
        eyebrow="Listings"
        title="Houses with a story and a street."
        lede="Each home is a file in content/listings. This page lists whatever is there, starting with the Blanco River acreage."
      />
      <div className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
        {listings.length === 0 ? (
          <p className="text-muted-foreground">
            No listings yet. Add a JSON file under content/listings.
          </p>
        ) : (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {listings.map((listing) => (
              <li key={listing.slug}>
                <ListingCard listing={listing} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
