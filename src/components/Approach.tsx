const steps = [
  {
    n: "01",
    title: "Discover the real constraint",
    body: "We map the process, systems, and people involved — then name the problem worth solving first.",
  },
  {
    n: "02",
    title: "Design the operating system",
    body: "Wireframes, data model, and UX that match how your team works on a busy Tuesday — not a slide deck.",
  },
  {
    n: "03",
    title: "Build in vertical slices",
    body: "Ship usable increments: CRM stage, ERP flow, mobile screen — reviewable every sprint.",
  },
  {
    n: "04",
    title: "Integrate & hand over",
    body: "Connect existing tools, harden auth and roles, document ownership, and leave you able to run it.",
  },
];

export function Approach() {
  return (
    <section id="approach" className="section-rule bg-paper">
      <div className="mx-auto max-w-[1200px] px-5 py-16 md:px-8 md:py-24">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[620px]">
            <p className="eyebrow">⊕ Approach</p>
            <h2 className="mt-3 font-serif text-[32px] font-medium leading-tight tracking-[-0.03em] md:text-[44px]">
              Four layers. One foundation your whole company builds on.
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-mute">
              Borrowed from how great product teams ship: clear stages, short
              feedback loops, and software you can actually operate.
            </p>
          </div>
          <p className="hidden font-mono text-[11px] uppercase tracking-[0.08em] text-blue md:block">
            ■ 02 Approach
          </p>
        </div>

        <div className="mt-12 grid gap-0 border border-line md:grid-cols-2">
          {steps.map((s, i) => (
            <div
              key={s.n}
              className={`border-line bg-white p-7 md:p-8 ${
                i % 2 === 0 ? "md:border-r" : ""
              } ${i < 2 ? "border-b" : ""} ${i === 2 ? "border-b md:border-b-0" : ""}`}
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-blue">
                Step {s.n}
              </p>
              <h3 className="mt-3 font-serif text-[22px] font-medium tracking-[-0.02em] md:text-[24px]">
                {s.title}
              </h3>
              <p className="mt-3 text-[14px] leading-relaxed text-mute">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
