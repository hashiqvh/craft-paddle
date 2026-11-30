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
    <section id="approach" className="border-t border-line bg-cream">
      <div className="mx-auto max-w-[1200px] px-5 py-16 md:px-8 md:py-24">
        <div className="mb-10 max-w-[640px] md:mb-14">
          <p className="eyebrow">How we work</p>
          <h2 className="mt-4 text-[36px] font-semibold leading-[1.1] tracking-[-0.035em] md:text-[48px]">
            Four steps. One path from problem to production.
          </h2>
          <p className="mt-4 max-w-[440px] text-[16px] leading-relaxed text-mute">
            Short feedback loops and software your team can operate after we
            leave.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <article
              key={s.n}
              className="flex min-h-[260px] flex-col rounded-card border border-line bg-white p-6"
            >
              <div className="mb-6 flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-[12px] font-medium text-white">
                  {s.n}
                </span>
                <span className="h-px flex-1 bg-line" />
                <span className="h-2 w-2 rounded-sm bg-orange" />
              </div>
              <h3 className="text-[22px] font-semibold tracking-[-0.02em]">
                {s.title}
              </h3>
              <p className="mt-3 flex-1 text-[14px] leading-relaxed text-mute">
                {s.body}
              </p>
              <p className="mt-6 text-[12px] text-mute">{s.meta}</p>
            </article>
          ))}
        </div>

        <div className="mt-4 grid gap-4 overflow-hidden rounded-card border border-line bg-white md:grid-cols-[1.15fr_0.85fr]">
          <div className="p-7 md:p-9">
            <p className="eyebrow">Engagement models</p>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <h3 className="text-[20px] font-semibold tracking-[-0.02em]">
                  Fixed scope
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-mute">
                  Clear outcome, timeline, and price for a defined CRM, ERP, or
                  product slice.
                </p>
              </div>
              <div>
                <h3 className="text-[20px] font-semibold tracking-[-0.02em]">
                  Embedded squad
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-mute">
                  A product + engineering pod that ships continuously inside
                  your roadmap.
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-center bg-sand/60 p-6 md:p-8">
            <img
              src="/media/approach-stack.jpg"
              alt="Discover, design, build, ship delivery stack"
              className="w-full max-w-[300px] object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
