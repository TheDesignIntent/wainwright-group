export function PageIntro({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: string;
  lede: string;
}) {
  return (
    <header className="border-b border-border">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
        <p className="text-xs font-medium tracking-[0.22em] text-cedar uppercase">
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-3xl font-serif text-4xl tracking-tight text-ink sm:text-6xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          {lede}
        </p>
      </div>
    </header>
  );
}
