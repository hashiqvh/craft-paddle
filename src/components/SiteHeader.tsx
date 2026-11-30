"use client";

import { useEffect, useState } from "react";
import { Logo } from "./Logo";

const links = [
  { label: "Services", href: "#services" },
  { label: "Approach", href: "#approach" },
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
      className={`sticky top-0 z-40 border-b border-line/80 backdrop-blur transition-[background-color,box-shadow] duration-300 ${
        scrolled
          ? "bg-paper/95 shadow-[0_8px_30px_rgba(10,10,10,0.04)]"
          : "bg-paper/80 shadow-none"
      }`}
    >
      <div className="mx-auto flex h-[64px] max-w-[1200px] items-center justify-between px-5 md:px-8">
        <Logo />
        <nav className="hidden items-center gap-7 text-[14px] text-ink/70 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <a href="#contact" className="btn-secondary !px-4 !py-2 text-[13px]">
            Start a project <span aria-hidden>→</span>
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
        <div className="menu-panel border-t border-line bg-paper px-5 py-5 md:hidden">
          <div className="flex flex-col gap-4 text-[15px]">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="transition hover:text-orange"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              className="btn-primary mt-2 w-fit text-[13px]"
              onClick={() => setOpen(false)}
            >
              Start a project →
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
