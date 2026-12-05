"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Site } from "@/lib/types";

const links = [
  { href: "/#about", label: "About" },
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
    <header className="sticky top-0 z-40 border-b border-border bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <Link
          href="/"
          className="font-serif text-xl tracking-tight text-ink sm:text-2xl"
        >
          Kat Wainwright
        </Link>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-ink underline-offset-4 hover:underline"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={site.phoneHref}
            className={cn(
              buttonVariants({
                className:
                  "h-10 rounded-full bg-clay px-4 text-sm text-white hover:bg-clay/90",
              }),
            )}
          >
            Call
          </a>
          <button
            type="button"
            className="inline-flex h-10 items-center rounded-full border border-border px-4 text-sm text-ink lg:hidden"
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
          className="border-t border-border px-5 py-4 lg:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block rounded-md px-2 py-3 text-lg text-ink"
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
