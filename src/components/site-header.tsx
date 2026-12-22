"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./logo";
import { Container } from "./ui";
import { nav } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu when the route changes, adjusting state during render
  // rather than in an effect so it never renders a stale open menu.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-wall">
      <Container>
        <div className="flex h-[4.5rem] items-center justify-between gap-6">
          <Link href="/" aria-label="Nikhaar Foundation home">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {nav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`text-[1.0625rem] font-medium decoration-2 underline-offset-8 ${
                    active ? "underline" : "hover:underline"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/support#donate"
              className="inline-flex items-center gap-2 rounded-md bg-ink px-5 py-2.5 text-[1.0625rem] font-semibold text-white transition-colors hover:bg-pump"
            >
              Donate
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 items-center justify-center rounded-md ring-2 ring-inset ring-ink lg:hidden"
          >
            <span className="relative block h-3.5 w-5">
              <span
                className={`absolute left-0 block h-0.5 w-5 bg-ink transition-transform duration-200 ${
                  open ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 block h-0.5 w-5 bg-ink transition-transform duration-200 ${
                  open ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </button>
        </div>
      </Container>

      {open ? (
        <div className="bg-wall lg:hidden">
          <Container className="py-6">
            <nav className="flex flex-col" aria-label="Primary mobile">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="display border-b-2 border-ink/15 py-4 text-2xl"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/support#donate"
                className="mt-6 rounded-md bg-ink px-6 py-3.5 text-center text-lg font-semibold text-white"
              >
                Donate
              </Link>
            </nav>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
