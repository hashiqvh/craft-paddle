const steps = [
  {
    n: "01",
    title: "Discover",
    body: "Map the process, systems, and people. Name the constraint worth solving first.",
    meta: "Workshops · Audit · Scope",
  },
  {
    n: "02",
    title: "Design",
    body: "Data model and UX that match how operators work — not a slide-deck fantasy.",
    meta: "Flows · Schema · Prototype",
  },
  {
    n: "03",
    title: "Build",
    body: "Ship vertical slices every sprint: a CRM stage, an ERP flow, a mobile screen.",
    meta: "Sprints · Reviews · QA",
  },
  {
    n: "04",
    title: "Hand over",
    body: "Integrate, harden roles, document ownership, and leave your team able to run it.",
    meta: "Launch · Docs · Support",
  },
];

export function Approach() {
  return (
    <section id="approach" className="section-rule bg-paper">
      <div className="mx-auto max-w-[1200px] px-5 py-16 md:px-8 md:py-20">
        <div className="mb-10 flex flex-col gap-3 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[640px]">
            <p className="eyebrow">02 · Approach</p>
            <h2 className="mt-3 font-serif text-[34px] font-medium leading-[1.05] tracking-[-0.03em] md:text-[44px]">
              Four steps.{" "}
              <span className="text-[#9a9a9a]">
                One path from problem to production.
              </span>
            </h2>
          </div>
          <p className="max-w-[280px] text-[14px] leading-relaxed text-mute md:text-right">
            Short feedback loops and software your team can operate after we
            leave.
          </p>
        </div>

        <div className="grid gap-px overflow-hidden border border-line bg-line lg:grid-cols-4">
          {steps.map((s) => (
            <article
              key={s.n}
              className="group relative flex min-h-[280px] flex-col bg-white p-6 transition-colors hover:bg-[#fbfbfd] md:p-7"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="flex h-9 w-9 items-center justify-center border border-ink bg-ink font-mono text-[12px] text-white">
                  {s.n}
                </span>
                <span className="h-px flex-1 mx-4 bg-line" />
                <span className="h-2 w-2 rotate-45 bg-blue" />
              </div>
              <h3 className="font-serif text-[26px] font-medium tracking-[-0.02em]">
                {s.title}
              </h3>
              <p className="mt-3 flex-1 text-[14px] leading-relaxed text-mute">
                {s.body}
              </p>
              <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.08em] text-[#8a8a8a]">
                {s.meta}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-8 grid gap-px overflow-hidden border border-line bg-line md:grid-cols-[1.1fr_0.9fr]">
          <div className="bg-white p-6 md:p-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-blue">
              Engagement models
            </p>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <h3 className="font-serif text-[22px] font-medium">
                  Fixed scope
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-mute">
                  Clear outcome, timeline, and price for a defined CRM, ERP, or
                  product slice.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-[22px] font-medium">
                  Embedded squad
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-mute">
                  A product + engineering pod that ships continuously inside
                  your roadmap.
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-center bg-[#f4f6fb] p-6 md:p-8">
            <img
              src="/media/approach-stack.jpg"
              alt="Discover, design, build, ship delivery stack"
              className="w-full max-w-[320px] object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
