import { ContactForm } from "@/components/contact-form";
import type { Site } from "@/lib/types";

export function ContactSection({ site }: { site: Site }) {
  const { brokerage } = site;
  return (
    <section id="contact" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <p className="text-xs font-medium tracking-[0.22em] text-cedar uppercase">
            Contact
          </p>
          <h2 className="mt-3 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
            Tell Kat what you are hoping to do.
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">
            Buying, selling, investing, or just an honest read on Austin.
            Call, email, or send a note.
          </p>
          <dl className="mt-8 space-y-4 text-base">
            <div>
              <dt className="text-sm text-muted-foreground">Call</dt>
              <dd>
                <a
                  href={site.phoneHref}
                  className="text-lg text-ink underline decoration-clay underline-offset-4"
                >
                  {site.phoneDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Email</dt>
              <dd>
                <a
                  href={`mailto:${site.email}`}
                  className="text-lg text-ink underline decoration-clay underline-offset-4"
                >
                  {site.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Office</dt>
              <dd className="text-ink">
                {brokerage.name}
                <br />
                {brokerage.street}
                <br />
                {brokerage.city}, {brokerage.state} {brokerage.zip}
              </dd>
            </div>
          </dl>
        </div>
        <div className="rounded-md border border-border bg-paper p-5 sm:p-8">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
