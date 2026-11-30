import Image from "next/image";

const labels = [
  { text: "Sales CRM", top: "56%", left: "6%" },
  { text: "Ops ERP", top: "40%", left: "26%" },
  { text: "People HRMS", top: "66%", left: "34%" },
  { text: "Internal tools", top: "32%", left: "60%" },
  { text: "Customer sites", top: "50%", left: "70%" },
  { text: "Field apps", top: "70%", left: "78%" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream">
      <div className="relative min-h-[680px] md:min-h-[800px] lg:min-h-[860px]">
        <div className="relative z-20 mx-auto max-w-[1200px] px-5 pt-12 md:px-8 md:pt-16">
          <div className="max-w-[560px]">
            <p className="eyebrow fade-up">Software solutions studio</p>
            <h1 className="fade-up delay-1 mt-5 text-[42px] font-semibold leading-[1.08] tracking-[-0.035em] text-ink md:text-[56px]">
              Build the systems your business runs on block by block.
            </h1>
            <p className="fade-up delay-2 mt-5 max-w-[460px] text-[17px] leading-[1.55] text-mute">
              CraftPaddle turns messy operational work into reliable software —
              from the first workflow map to a system your team can run without
              us.
            </p>
            <div className="fade-up delay-3 mt-8 flex flex-wrap gap-3">
              <a href="#contact" className="btn-primary cta-pulse">
                Start a project <span aria-hidden>→</span>
              </a>
              <a href="#services" className="btn-ghost !border-ink/20">
                View services
              </a>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 top-[160px] select-none md:top-[100px]">
          <Image
            src="/media/hero-scene.svg"
            alt="Modular operations systems illustrated as an isometric campus"
            width={1600}
            height={900}
            priority
            unoptimized
            className="hero-scene absolute bottom-[-4%] left-1/2 h-[72%] w-auto max-w-none object-contain object-bottom sm:h-[78%] md:bottom-[-6%] md:h-[90%] lg:h-[96%]"
          />

          <div className="absolute inset-0 mx-auto hidden max-w-[1400px] md:block">
            {labels.map((l, i) => (
              <span
                key={l.text}
                className="hero-label absolute rounded-full border border-black/[0.06] bg-sand/90 px-3 py-1.5 text-[12px] tracking-[-0.01em] text-ink/80 shadow-sm backdrop-blur-sm"
                style={{
                  top: l.top,
                  left: l.left,
                  animationDelay: `${420 + i * 100}ms, ${900 + i * 180}ms`,
                }}
              >
                {l.text}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
