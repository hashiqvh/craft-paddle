const cases = [
  {
    sector: "Retail ops",
    title: "Unified order + inventory ERP slice",
    result: "Cut stock mismatches and gave store managers a live view in week six.",
  },
  {
    sector: "Services",
    title: "CRM for multi-city sales teams",
    result: "One pipeline, shared notes, and automated follow-ups across regions.",
  },
  {
    sector: "People ops",
    title: "HRMS onboarding & attendance",
    result: "New-hire paperwork and attendance moved from spreadsheets to self-serve.",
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

        <div className="mt-10 divide-y divide-line border-y border-line">
          {cases.map((c) => (
            <article
              key={c.title}
              className="grid gap-3 py-7 md:grid-cols-[160px_1fr_1.1fr] md:items-center md:gap-8"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-mute">
                {c.sector}
              </p>
              <h3 className="font-serif text-[22px] font-medium tracking-[-0.02em]">
                {c.title}
              </h3>
              <p className="text-[15px] leading-relaxed text-mute">{c.result}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
