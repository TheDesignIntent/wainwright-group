import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const tealClass =
  "inline-flex min-h-12 items-center justify-center rounded-full bg-teal px-6 py-3 text-center text-base font-bold text-white hover:brightness-95";

const goldClass =
  "inline-flex min-h-12 items-center justify-center rounded-full bg-gold px-6 py-3 text-center text-base font-bold text-charcoal hover:brightness-95";

export function ActionLink({
  href,
  premium = false,
  children,
  className,
}: {
  href: string;
  premium?: boolean;
  children: ReactNode;
  className?: string;
}) {
  const classes = cn(premium ? goldClass : tealClass, className);
  if (!href) {
    return (
      <span className="inline-flex flex-col items-start gap-1">
        <span className={cn(classes, "cursor-default")} aria-disabled="true">
          {children}
        </span>
        <span className="text-xs text-charcoal">Link coming soon</span>
      </span>
    );
  }
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className={classes}
      {...(external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
    >
      {children}
    </a>
  );
}

export function EbookCover({ title }: { title: string }) {
  return (
    <div className="flex aspect-[3/4] flex-col justify-between rounded-md border border-gold bg-ivory p-5">
      <div className="h-2 w-14 bg-teal" aria-hidden="true" />
      <h3 className="font-heading text-2xl leading-tight font-bold text-charcoal">
        {title}
      </h3>
      <div className="h-1.5 w-12 bg-gold" aria-hidden="true" />
    </div>
  );
}
