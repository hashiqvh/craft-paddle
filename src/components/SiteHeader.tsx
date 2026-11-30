"use client";

import { useState } from "react";
import { Logo } from "./Logo";

const links = [
  { label: "Services", href: "#services" },
  { label: "Approach", href: "#approach" },
  { label: "Work", href: "#work" },
  { label: "Company", href: "#company" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[64px] max-w-[1200px] items-center justify-between px-5 md:px-8">
        <Logo />
        <nav className="hidden items-center gap-7 text-[14px] md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-ink/80 hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-4 md:flex">
          <a href="#contact" className="text-[14px]">
            Contact
          </a>
          <a href="#contact" className="btn-primary !px-4 !py-2 text-[13px]">
            Start a project <span aria-hidden>↗</span>
          </a>
        </div>
        <button
          type="button"
          className="md:hidden"
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="block h-[2px] w-5 bg-ink" />
          <span className="mt-1.5 block h-[2px] w-5 bg-ink" />
        </button>
      </div>
      {open ? (
        <div className="border-t border-line bg-white px-5 py-4 md:hidden">
          <div className="flex flex-col gap-3 text-[15px]">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            ))}
            <a href="#contact" className="btn-primary mt-2 w-fit text-[13px]" onClick={() => setOpen(false)}>
              Start a project ↗
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
