const values = [
  {
    title: "Problem first",
    body: "We start from the operational pain — missed follow-ups, broken inventory, paper HR — not a tool checklist.",
  },
  {
    title: "Build for operators",
    body: "Interfaces stay clear for people who live in the product all day. Fewer clicks, fewer surprises.",
  },
  {
    title: "Own the stack",
    body: "Web, mobile, and back-office systems designed to talk to each other — and to what you already run.",
  },
];

export function Company() {
  return (
    <section id="company" className="section-rule bg-paper">
      <div className="mx-auto max-w-[1200px] px-5 py-16 md:px-8 md:py-24">
        <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
          <div>
            <p className="eyebrow">⊕ Company</p>
            <h2 className="mt-3 font-serif text-[32px] font-medium leading-tight tracking-[-0.03em] md:text-[42px]">
              A software solutions company for teams that need things to work.
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-mute">
              CraftPaddle partners with founders and operations leaders to design,
              build, and launch the systems behind sales, people, and delivery —
              plus the customer-facing websites and apps that sit on top.
            </p>
          </div>
          <div className="grid gap-4">
            {values.map((v) => (
              <div key={v.title} className="border border-line bg-white p-5">
                <h3 className="font-serif text-[20px] font-medium">{v.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-mute">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
