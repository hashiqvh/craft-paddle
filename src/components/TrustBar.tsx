import { Reveal } from "./Reveal";

const items = [
  { label: "First usable release", value: "4–16 weeks" },
  { label: "Delivery style", value: "Outcome-led" },
  { label: "Where we work", value: "Remote · On-site" },
  { label: "Who we serve", value: "Ops-heavy teams" },
];

export function TrustBar() {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div className="ambient-glow left-[-8%] top-[-20%]" aria-hidden />
      <div
        className="ambient-glow right-[-10%] bottom-[-30%]"
        style={{ animationDelay: "2.5s" }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-[1200px] px-5 py-10 md:px-8 md:py-12">
        <Reveal>
          <p className="text-center text-[13px] text-white/45">
            Practical delivery for teams that cannot wait on a 12-month roadmap
          </p>
        </Reveal>
        <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-card bg-white/10 md:grid-cols-4">
          {items.map((item, i) => (
            <Reveal key={item.label} delay={80 + i * 70} className="bg-ink">
              <div className="px-5 py-7 md:px-7">
                <p className="text-[12px] tracking-[-0.01em] text-white/45">
                  {item.label}
                </p>
                <p className="mt-2 text-[22px] font-semibold tracking-[-0.03em] text-white md:text-[24px]">
                  {item.value}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
