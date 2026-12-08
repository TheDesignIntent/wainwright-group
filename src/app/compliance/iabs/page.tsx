import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Information About Brokerage Services",
  description:
    "Information About Brokerage Services from Bramlett Partners and Kat Wainwright.",
  path: "/compliance/iabs",
});

export default function IabsPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-14 sm:py-20">
      <p className="text-xs font-medium tracking-[0.22em] text-cedar uppercase">
        Texas compliance
      </p>
      <h1 className="mt-3 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
        Texas Real Estate Commission Information About Brokerage Services
      </h1>
      <p className="mt-8 text-base leading-8 text-ink">
        Texas asks brokerages to share their Information About Brokerage
        Services form with consumers. Kat can send you Bramlett Partners’
        completed form. Call 512-484-1324 or email kat@bramlettpartners.com and
        she will get it to you.
      </p>
    </article>
  );
}
