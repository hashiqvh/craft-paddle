import { Logo } from "./Logo";

const cols = [
  {
    title: "Services",
    links: [
      { label: "CRM", href: "#services" },
      { label: "ERP", href: "#services" },
      { label: "HRMS", href: "#services" },
      { label: "Websites", href: "#services" },
      { label: "Mobile apps", href: "#services" },
      { label: "Custom solutions", href: "#services" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Approach", href: "#approach" },
      { label: "Work", href: "#work" },
      { label: "About", href: "#company" },
      { label: "Contact", href: "#contact" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-12 md:grid-cols-[1.2fr_1fr_1fr] md:px-8">
        <div>
          <Logo />
          <p className="mt-4 max-w-[320px] text-[14px] leading-relaxed text-mute">
            Software solutions for operations — CRM, ERP, HRMS, web, and mobile —
            crafted to solve the problem in front of you.
          </p>
        </div>
        {cols.map((col) => (
          <div key={col.title}>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-mute">
              {col.title}
            </p>
            <ul className="mt-4 space-y-2 text-[14px]">
              {col.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="hover:text-blue">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-2 px-5 py-4 font-mono text-[11px] uppercase tracking-[0.06em] text-mute md:flex-row md:items-center md:justify-between md:px-8">
          <span>© {new Date().getFullYear()} CraftPaddle</span>
          <span>Built for operators · Shipped by builders</span>
        </div>
      </div>
    </footer>
  );
}
