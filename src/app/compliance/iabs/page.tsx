import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Information About Brokerage Services",
  description:
    "Placeholder for Bramlett Partners’ completed Texas Real Estate Commission Information About Brokerage Services form.",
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
      <div className="mt-8 rounded-md border border-clay/40 bg-sand/50 p-5 text-base leading-7 text-ink">
        <p className="font-semibold">
          TODO: Replace this page with Bramlett Partners’ completed IABS PDF.
        </p>
        <p className="mt-3">
          Texas requires a link to the broker’s own filled-out Information
          About Brokerage Services form. A blank TREC form is not a substitute.
          The footer on every page already uses the official link label and
          points here until the brokerage file is uploaded.
        </p>
        <ol className="mt-4 list-decimal space-y-2 pl-5">
          <li>
            Save the completed PDF as{" "}
            <code className="rounded bg-paper px-1.5 py-0.5 text-sm">
              public/documents/iabs.pdf
            </code>
            .
          </li>
          <li>
            In{" "}
            <code className="rounded bg-paper px-1.5 py-0.5 text-sm">
              content/site.json
            </code>
            , set{" "}
            <code className="rounded bg-paper px-1.5 py-0.5 text-sm">
              compliance.iabsHref
            </code>{" "}
            to{" "}
            <code className="rounded bg-paper px-1.5 py-0.5 text-sm">
              /documents/iabs.pdf
            </code>
            .
          </li>
        </ol>
      </div>
    </article>
  );
}
