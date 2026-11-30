import { Reveal } from "./Reveal";

const values = [
  {
    n: "01",
    title: "Start from the constraint",
    body: "We begin with the bottleneck — missed follow-ups, stock mismatches, paper onboarding — then design only what removes it.",
  },
  {
    n: "02",
    title: "Interfaces operators finish",
    body: "Screens stay sparse and predictable for people who live in the product eight hours a day. Clarity beats novelty.",
  },
  {
    n: "03",
    title: "Systems that stay connected",
    body: "Back-office, web, and mobile share data models and auth so your stack does not become another island.",
  },
];

export function Company() {
  return (
    <section id="company" className="border-t border-line bg-paper">
      <div className="mx-auto max-w-[1200px] px-5 py-16 md:px-8 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <Reveal>
            <p className="eyebrow">Company</p>
            <h2 className="mt-4 text-[36px] font-semibold leading-[1.1] tracking-[-0.035em] md:text-[48px]">
              A studio for teams that need software to work.
            </h2>
            <p className="mt-5 max-w-[440px] text-[16px] leading-relaxed text-mute">
              We partner with founders and operations leaders who have outgrown
              spreadsheets and duct-taped tools. Engagements stay small enough
              to stay honest — and ambitious enough to change how the team
              works.
            </p>
            <div className="mt-8 flex flex-wrap gap-8 border-t border-line pt-6">
              <div>
                <p className="text-[20px] font-semibold tracking-[-0.02em]">
                  Operator-led
                </p>
                <p className="mt-1 text-[12px] text-mute">
                  Scoping with the people who use it
                </p>
              </div>
              <div>
                <p className="text-[20px] font-semibold tracking-[-0.02em]">
                  Vertical slices
                </p>
                <p className="mt-1 text-[12px] text-mute">
                  Working software every sprint
                </p>
              </div>
              <div>
                <p className="text-[20px] font-semibold tracking-[-0.02em]">
                  Clean handoff
                </p>
                <p className="mt-1 text-[12px] text-mute">
                  Docs, roles, and ownership included
                </p>
              </div>
            </div>
            <a href="#contact" className="btn-primary mt-8 inline-flex">
              Talk to us <span aria-hidden>→</span>
            </a>
          </Reveal>
          <div className="grid gap-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={100 + i * 90}>
                <div className="flex gap-5 rounded-card border border-line bg-cream p-6 transition duration-300 hover:-translate-y-0.5 hover:border-ink/15 md:p-7">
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
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
