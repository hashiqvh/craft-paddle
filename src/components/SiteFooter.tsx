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
      { label: "About", href: "#company" },
      { label: "Contact", href: "#contact" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-ink text-white">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-12 md:grid-cols-[1.2fr_1fr_1fr] md:px-8">
        <div>
          <Logo light />
          <p className="mt-4 max-w-[320px] text-[14px] leading-relaxed text-white/50">
            CraftPaddle designs and ships operational software with a clear
            first slice and a clean handoff.
          </p>
        </div>
        {cols.map((col) => (
          <div key={col.title}>
            <p className="text-[13px] font-medium text-white/40">{col.title}</p>
            <ul className="mt-4 space-y-2 text-[14px] text-white/70">
              {col.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="hover:text-orange">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-2 px-5 py-4 text-[12px] text-white/35 md:flex-row md:items-center md:justify-between md:px-8">
          <span>© {new Date().getFullYear()} CraftPaddle</span>
          <span>hello@craftpaddle.com</span>
        </div>
      </div>
    </footer>
  );
}
