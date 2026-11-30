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
    <section id="company" className="border-t border-line bg-paper">
      <div className="mx-auto max-w-[1200px] px-5 py-16 md:px-8 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <div>
            <p className="eyebrow">Company</p>
            <h2 className="mt-4 text-[36px] font-semibold leading-[1.1] tracking-[-0.035em] md:text-[48px]">
              A studio for teams that need software to work.
            </h2>
            <p className="mt-5 max-w-[440px] text-[16px] leading-relaxed text-mute">
              CraftPaddle partners with founders and operations leaders to
              design, build, and launch the systems behind sales, people, and
              delivery — plus the customer-facing sites and apps on top.
            </p>
            <div className="mt-8 flex flex-wrap gap-8 border-t border-line pt-6">
              <div>
                <p className="text-[20px] font-semibold tracking-[-0.02em]">
                  CRM · ERP · HRMS
                </p>
                <p className="mt-1 text-[12px] text-mute">Core product lines</p>
              </div>
              <div>
                <p className="text-[20px] font-semibold tracking-[-0.02em]">
                  4–16 weeks
                </p>
                <p className="mt-1 text-[12px] text-mute">Typical first release</p>
              </div>
              <div>
                <p className="text-[20px] font-semibold tracking-[-0.02em]">
                  Web + mobile
                </p>
                <p className="mt-1 text-[12px] text-mute">Surfaces we ship</p>
              </div>
            </div>
            <a href="#contact" className="btn-primary mt-8 inline-flex">
              Talk to us <span aria-hidden>→</span>
            </a>
          </div>
          <div className="grid gap-3">
            {values.map((v) => (
              <div
                key={v.title}
                className="flex gap-5 rounded-card border border-line bg-white p-6 md:p-7"
              >
                <span className="text-[13px] font-medium text-orange">{v.n}</span>
                <div>
                  <h3 className="text-[20px] font-semibold tracking-[-0.02em]">
                    {v.title}
                  </h3>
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
