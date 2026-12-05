import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-24">
      <p className="text-xs font-medium tracking-[0.22em] text-cedar uppercase">
        404
      </p>
      <h1 className="mt-3 font-serif text-5xl tracking-tight text-ink">
        That page is not on the map.
      </h1>
      <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
        The link may be out of date. Head home, or call Kat if you were looking
        for a house.
      </p>
      <Link
        href="/"
        className="mt-8 inline-block text-ink underline decoration-clay underline-offset-4"
      >
        Back to the homepage
      </Link>
    </div>
  );
}
