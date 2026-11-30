const cases = [
  {
    sector: "Retail ops",
    title: "Order + inventory ERP slice",
    result: "Live stock for store managers; fewer mismatches by week six.",
    image: "/media/work-1.jpg",
    tags: ["ERP", "Inventory"],
  },
  {
    sector: "Services",
    title: "Multi-city sales CRM",
    result: "One pipeline, shared notes, automated follow-ups across regions.",
    image: "/media/work-2.jpg",
    tags: ["CRM", "Automation"],
  },
  {
    sector: "People ops",
    title: "HRMS onboarding & attendance",
    result: "Paperwork and attendance moved from spreadsheets to self-serve.",
    image: "/media/work-3.jpg",
    tags: ["HRMS", "Mobile"],
  },
];

export function Work() {
  return (
    <section id="work" className="section-rule">
      <div className="mx-auto max-w-[1200px] px-5 py-16 md:px-8 md:py-20">
        <div className="mb-10 flex flex-col gap-3 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[560px]">
            <p className="eyebrow">03 · Work</p>
            <h2 className="mt-3 font-serif text-[34px] font-medium leading-[1.05] tracking-[-0.03em] md:text-[44px]">
              Outcomes over{" "}
              <span className="text-[#9a9a9a]">feature lists.</span>
            </h2>
          </div>
          <p className="max-w-[280px] text-[14px] leading-relaxed text-mute md:text-right">
            Representative engagements across CRM, ERP, and people systems.
          </p>
        </div>

        <div className="grid gap-px overflow-hidden border border-line bg-line md:grid-cols-3">
          {cases.map((c) => (
            <article
              key={c.title}
              className="group flex flex-col bg-white transition-colors hover:bg-[#fbfbfd]"
            >
              <div className="aspect-[4/3] overflow-hidden border-b border-line bg-paper">
                <img
                  src={c.image}
                  alt=""
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-blue">
                  {c.sector}
                </p>
                <h3 className="mt-2 font-serif text-[22px] font-medium tracking-[-0.02em]">
                  {c.title}
                </h3>
                <p className="mt-2 flex-1 text-[14px] leading-relaxed text-mute">
                  {c.result}
                </p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {c.tags.map((t) => (
                    <span
                      key={t}
                      className="border border-line px-2 py-1 font-mono text-[10px] uppercase tracking-[0.06em] text-[#6b6b6b]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
