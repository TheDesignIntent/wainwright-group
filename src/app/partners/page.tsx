import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { getPartners } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Trusted Partners",
  description:
    "Lenders, inspectors, and other professionals Kat Wainwright trusts for Austin real estate.",
  path: "/partners",
});

export default async function PartnersPage() {
  const partners = await getPartners();

  return (
    <>
      <PageIntro
        eyebrow="Trusted partners"
        title="People Kat sends her clients to."
        lede="Lenders, inspectors, and the other professionals who help a move go smoothly. Names are added in content/partners.json."
      />
      <div className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
        {partners.length === 0 ? (
          <p className="max-w-xl text-base leading-8 text-charcoal">
            The list is empty for now. When you are ready, add each partner’s
            name, role, website, and a short note.
          </p>
        ) : (
          <ul className="grid gap-6 sm:grid-cols-2">
            {partners.map((partner) => (
              <li
                key={partner.name}
                className="rounded-md border border-sage bg-ivory p-6"
              >
                <p className="text-sm font-bold tracking-wide text-charcoal uppercase">
                  {partner.role}
                </p>
                <h2 className="mt-2 font-heading text-3xl font-bold text-charcoal">
                  {partner.url ? (
                    <a
                      href={partner.url}
                      className="underline decoration-teal underline-offset-4"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {partner.name}
                    </a>
                  ) : (
                    partner.name
                  )}
                </h2>
                {partner.note ? (
                  <p className="mt-3 text-base leading-7 text-charcoal">
                    {partner.note}
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
