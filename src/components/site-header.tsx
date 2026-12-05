"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Site } from "@/lib/types";

const links = [
  { href: "/#buy-sell", label: "Buy & Sell" },
  { href: "/about", label: "About" },
  { href: "/listings", label: "Listings" },
  { href: "/guides", label: "Areas" },
  { href: "/blog", label: "Journal" },
  { href: "/videos", label: "Videos" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader({ site }: { site: Site }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-sage bg-ivory/95 backdrop-blur">
      <Link
        href="/partners"
        className="flex min-h-11 w-full items-center justify-center bg-teal px-5 text-sm font-bold tracking-wide text-white hover:brightness-95"
      >
        Trusted Partners
      </Link>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-3">
        <Link
          href="/"
          className="font-heading text-xs font-bold tracking-wide text-charcoal uppercase sm:text-base"
        >
          {site.name}
        </Link>
        <nav className="hidden items-center gap-4 xl:flex" aria-label="Primary">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-charcoal underline-offset-4 hover:underline"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className={cn(
              buttonVariants({
                className:
                  "hidden h-10 rounded-full bg-gold px-4 text-sm font-bold text-charcoal hover:brightness-95 sm:inline-flex",
              }),
            )}
          >
            Work With Kat
          </Link>
          <button
            type="button"
            className="inline-flex h-10 items-center rounded-full border border-charcoal px-4 text-sm text-charcoal xl:hidden"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      {open ? (
        <nav
          id="site-menu"
          className="border-t border-sage px-5 py-4 xl:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col gap-1">
            <li>
              <Link
                href="/contact"
                className="block rounded-md px-2 py-3 text-lg font-bold text-charcoal"
                onClick={() => setOpen(false)}
              >
                Work With Kat
              </Link>
            </li>
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block rounded-md px-2 py-3 text-lg text-charcoal"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
