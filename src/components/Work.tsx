const cases = [
  {
    sector: "Retail ops",
    title: "Unified order + inventory ERP slice",
    result: "Cut stock mismatches and gave store managers a live view in week six.",
    image: "/media/work-1.jpg",
  },
  {
    sector: "Services",
    title: "CRM for multi-city sales teams",
    result: "One pipeline, shared notes, and automated follow-ups across regions.",
    image: "/media/work-2.jpg",
  },
  {
    sector: "People ops",
    title: "HRMS onboarding & attendance",
    result: "New-hire paperwork and attendance moved from spreadsheets to self-serve.",
    image: "/media/work-3.jpg",
  },
];

export function Work() {
  return (
    <section id="work" className="section-rule">
      <div className="mx-auto max-w-[1200px] px-5 py-16 md:px-8 md:py-24">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[560px]">
            <p className="eyebrow">⊕ Selected work</p>
            <h2 className="mt-3 font-serif text-[32px] font-medium leading-tight tracking-[-0.03em] md:text-[44px]">
              Outcomes over feature lists.
            </h2>
          </div>
          <p className="hidden font-mono text-[11px] uppercase tracking-[0.08em] text-blue md:block">
            ■ 03 Work
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {cases.map((c) => (
            <article
              key={c.title}
              className="group overflow-hidden border border-line bg-white transition hover:-translate-y-0.5 hover:shadow-hard-gray"
            >
              <div className="aspect-[4/3] overflow-hidden border-b border-line bg-paper">
                <img
                  src={c.image}
                  alt=""
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-blue">
                  {c.sector}
                </p>
                <h3 className="mt-2 font-serif text-[22px] font-medium tracking-[-0.02em]">
                  {c.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-mute">{c.result}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
