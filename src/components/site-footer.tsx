import type { Site } from "@/lib/types";

function EqualHousingMark() {
  return (
    <svg
      viewBox="0 0 64 64"
      className="size-10 shrink-0"
      aria-hidden="true"
    >
      <path
        d="M32 6 58 28h-8v26H14V28H6Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M22 38h20M22 46h20"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SiteFooter({ site }: { site: Site }) {
  const { brokerage, compliance } = site;
  return (
    <footer className="bg-cedar-deep text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:py-16 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="font-heading text-sm font-bold tracking-wide text-gold">
            {site.tagline}
          </p>
          <p className="mt-2 text-sm text-sage">{site.positioning}</p>
          <p className="mt-6 font-heading text-3xl font-bold tracking-tight text-ivory sm:text-4xl">
            {brokerage.name}
          </p>
          <address className="mt-4 text-base leading-relaxed text-sand not-italic">
            {brokerage.street}
            <br />
            {brokerage.city}, {brokerage.state} {brokerage.zip}
            <br />
            <a
              href={brokerage.phoneHref}
              className="mt-2 inline-block text-paper underline decoration-sand/70 underline-offset-4"
            >
              {brokerage.phoneDisplay}
            </a>
          </address>
          <p className="mt-6 text-sm leading-relaxed text-sand">
            {site.name}, {site.title}, {site.designations.join(", ")}
            <br />
            TREC License #{site.license}
            <br />
            <a
              href={site.phoneHref}
              className="text-paper underline decoration-sand/70 underline-offset-4"
            >
              {site.phoneDisplay}
            </a>
            {" · "}
            <a
              href={`mailto:${site.email}`}
              className="text-paper underline decoration-sand/70 underline-offset-4"
            >
              {site.email}
            </a>
          </p>
        </div>
        <div className="flex flex-col gap-4 text-sm leading-relaxed">
          <a
            href={compliance.iabsHref}
            className="text-paper underline decoration-sand underline-offset-4"
          >
            {compliance.iabsLabel}
          </a>
          <a
            href={compliance.consumerHref}
            className="text-paper underline decoration-sand underline-offset-4"
            target="_blank"
            rel="noopener noreferrer"
          >
            {compliance.consumerLabel}
          </a>
          <p className="flex items-start gap-3 pt-2 text-sand">
            <EqualHousingMark />
            <span>
              Equal Housing Opportunity. {site.name} and {brokerage.name}{" "}
              do business in accordance with the Fair Housing Act.
            </span>
          </p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-6 text-sm text-sand sm:flex-row sm:items-center sm:justify-between">
          <ul className="flex flex-wrap gap-x-4 gap-y-2">
            {site.socials.map((social) => (
              <li key={social.href}>
                <a
                  href={social.href}
                  className="underline decoration-sand/60 underline-offset-4"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
          <p>© 2026 {site.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
