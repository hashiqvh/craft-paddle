"use client";

import { useEffect, useState } from "react";
import { Logo } from "./Logo";

const links = [
  { label: "Services", href: "#services" },
  { label: "Approach", href: "#approach" },
  { label: "Work", href: "#work" },
  { label: "Company", href: "#company" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b border-line backdrop-blur ${
        scrolled ? "bg-white/95" : "bg-white/90"
      }`}
    >
      <div className="mx-auto flex h-[64px] max-w-[1200px] items-center justify-between px-5 md:px-8">
        <Logo />
        <nav className="hidden items-center gap-7 font-mono text-[11px] uppercase tracking-[0.1em] text-ink/55 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-5 md:flex">
          <a
            href="#contact"
            className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink/55 transition hover:text-ink"
          >
            Contact
          </a>
          <a href="#contact" className="btn-primary !rounded-[4px] !px-3.5 !py-2 text-[13px]">
            Start a project <span aria-hidden>↗</span>
          </a>
        </div>
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center md:hidden"
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <span className="flex w-5 flex-col gap-1.5">
            <span className="block h-[1.5px] w-full bg-ink" />
            <span className="block h-[1.5px] w-full bg-ink" />
          </span>
        </button>
      </div>
      {open ? (
        <div className="border-t border-line bg-white px-5 py-5 md:hidden">
          <div className="flex flex-col gap-4 text-[15px]">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              className="btn-primary mt-2 w-fit text-[13px]"
              onClick={() => setOpen(false)}
            >
              Start a project ↗
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
