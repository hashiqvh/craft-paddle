const values = [
  {
    n: "01",
    title: "Problem first",
    body: "Start from the operational pain — missed follow-ups, broken inventory, paper HR — not a tool checklist.",
  },
  {
    n: "02",
    title: "Built for operators",
    body: "Interfaces stay clear for people who live in the product all day. Fewer clicks, fewer surprises.",
  },
  {
    n: "03",
    title: "One connected stack",
    body: "Web, mobile, and back-office systems designed to talk to each other — and to what you already run.",
  },
];

export function Company() {
  return (
    <section id="company" className="section-rule bg-paper">
      <div className="mx-auto max-w-[1200px] px-5 py-16 md:px-8 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <div>
            <p className="eyebrow">04 · Company</p>
            <h2 className="mt-3 font-serif text-[34px] font-medium leading-[1.05] tracking-[-0.03em] md:text-[44px]">
              A studio for teams that need{" "}
              <span className="text-[#9a9a9a]">software to work.</span>
            </h2>
            <p className="mt-5 max-w-[440px] text-[15px] leading-relaxed text-mute">
              CraftPaddle partners with founders and operations leaders to
              design, build, and launch the systems behind sales, people, and
              delivery — plus the customer-facing sites and apps on top.
            </p>
            <div className="mt-8 flex flex-wrap gap-8 border-t border-line pt-6">
              <div>
                <p className="font-serif text-[22px] font-medium tracking-[-0.02em]">
                  CRM · ERP · HRMS
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.08em] text-mute">
                  Core product lines
                </p>
              </div>
              <div>
                <p className="font-serif text-[22px] font-medium tracking-[-0.02em]">
                  4–16 weeks
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.08em] text-mute">
                  Typical first release
                </p>
              </div>
              <div>
                <p className="font-serif text-[22px] font-medium tracking-[-0.02em]">
                  Web + mobile
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.08em] text-mute">
                  Surfaces we ship
                </p>
              </div>
            </div>
            <a href="#contact" className="btn-primary mt-8 inline-flex">
              Talk to us <span aria-hidden>↗</span>
            </a>
          </div>
          <div className="grid gap-px overflow-hidden border border-line bg-line">
            {values.map((v) => (
              <div key={v.title} className="flex gap-5 bg-white p-6 md:p-7">
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-blue">
                  {v.n}
                </span>
                <div>
                  <h3 className="font-serif text-[22px] font-medium">{v.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-mute">
                    {v.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
