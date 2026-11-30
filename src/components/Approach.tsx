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
        <div className="grid items-center gap-10 md:grid-cols-[1.05fr_0.95fr] md:gap-14">
          <div>
            <p className="eyebrow">⊕ Approach</p>
            <h2 className="mt-3 font-serif text-[32px] font-medium leading-tight tracking-[-0.03em] md:text-[44px]">
              Four layers. One foundation your whole company builds on.
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-mute">
              Clear stages, short feedback loops, and software you can actually
              operate — from discovery through handoff.
            </p>

            <div className="mt-10 grid gap-0 border border-line">
              {steps.map((s, i) => (
                <div
                  key={s.n}
                  className={`border-line bg-white p-5 md:p-6 ${i < steps.length - 1 ? "border-b" : ""}`}
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-blue">
                    Step {s.n}
                  </p>
                  <h3 className="mt-2 font-serif text-[20px] font-medium tracking-[-0.02em] md:text-[22px]">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-mute">{s.body}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative border border-line bg-white p-4 md:p-6">
            <img
              src="/media/stack.jpg"
              alt="Layered systems stack diagram"
              className="h-auto w-full object-contain"
            />
            <div className="mt-4 flex flex-wrap gap-2">
              {["Integrations", "Core systems", "Apps", "Surfaces"].map((t) => (
                <span
                  key={t}
                  className="border border-line px-2 py-1 font-mono text-[10px] uppercase tracking-[0.06em] text-mute"
                >
                  {t}
                </span>
              ))}
            </div>
            <p className="absolute -right-2 top-6 hidden rotate-90 font-mono text-[11px] uppercase tracking-[0.08em] text-blue md:block">
              ■ 02 Approach
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
