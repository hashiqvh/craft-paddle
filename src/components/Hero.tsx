export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="grid-bg absolute inset-0 opacity-70" aria-hidden />
      <div className="relative mx-auto grid max-w-[1200px] gap-10 px-5 pb-16 pt-14 md:grid-cols-[1.05fr_0.95fr] md:gap-8 md:px-8 md:pb-20 md:pt-20">
        <div className="max-w-[560px]">
          <p className="eyebrow fade-up inline-flex items-center gap-2">
            <span className="inline-block h-2 w-2 bg-blue" aria-hidden />
            CraftPaddle · Software solutions studio
          </p>
          <h1 className="fade-up delay-1 mt-5 font-serif text-[40px] font-medium leading-[1.05] tracking-[-0.03em] text-ink md:text-[56px] md:leading-[1.02]">
            Build the systems your business runs on{" "}
            <span className="text-[#8a8a8a]">— block by block.</span>
          </h1>
          <p className="fade-up delay-2 mt-5 max-w-[460px] text-[16px] leading-relaxed text-mute md:text-[17px]">
            We design and ship CRM, ERP, HRMS, websites, and mobile apps —
            practical software that solves real operational problems for growing
            teams.
          </p>
          <div className="fade-up delay-3 mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="btn-primary">
              Start a project <span aria-hidden>↗</span>
            </a>
            <a href="#services" className="btn-secondary">
              Explore services
            </a>
          </div>
        </div>

        <div className="relative flex min-h-[280px] items-end justify-center md:min-h-[420px] md:justify-end">
          <IsometricStack />
        </div>
      </div>

      <div className="relative border-t border-line bg-white">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-3 px-5 py-4 font-mono text-[11px] uppercase tracking-[0.06em] text-mute md:flex-row md:items-center md:justify-between md:px-8">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="inline-flex items-center gap-2 text-ink">
              <span className="inline-block h-2 w-2 bg-blue" />
              End-to-end delivery
            </span>
            <span>Product · Design · Engineering</span>
            <span>Web · Mobile · Back office</span>
          </div>
          <a href="#approach" className="hover:text-ink">
            See how we ship ↗
          </a>
        </div>
      </div>
    </section>
  );
}

function IsometricStack() {
  const layers = [
    {
      label: "04 · Surfaces",
      blocks: ["#fff", "#fff", "#f3f3f3"],
      accent: false,
    },
    {
      label: "03 · Mobile & Web",
      blocks: ["#fff", "#eef1ff", "#fff"],
      accent: false,
    },
    {
      label: "02 · CRM · ERP · HRMS",
      blocks: ["#2f5bff", "#2f5bff", "#1f46d8"],
      accent: true,
    },
    {
      label: "01 · Integrations",
      blocks: ["#fff", "#f3f3f3", "#fff"],
      accent: false,
    },
  ];

  return (
    <div className="relative w-full max-w-[480px] select-none" aria-hidden>
      <div className="absolute inset-x-6 bottom-4 top-8 border border-dashed border-black/10" />
      <div className="relative space-y-4 py-8 pl-2">
        {layers.map((layer, i) => (
          <div
            key={layer.label}
            className="fade-up flex items-center gap-3"
            style={{
              animationDelay: `${120 + i * 90}ms`,
              marginLeft: `${(3 - i) * 14}px`,
            }}
          >
            <span className="w-[7.5rem] shrink-0 font-mono text-[10px] uppercase tracking-[0.06em] text-mute">
              {layer.label}
            </span>
            <div
              className="flex h-[52px] flex-1 items-end gap-1.5 border border-ink bg-[#fbfbfb] px-2 pb-2 pt-1.5"
              style={{
                boxShadow: layer.accent ? "5px 5px 0 0 #0f0f0f" : "4px 4px 0 0 #e8e8e8",
                transform: "skewX(-8deg)",
              }}
            >
              {layer.blocks.map((c, bi) => (
                <div
                  key={bi}
                  className="h-full flex-1 border border-ink"
                  style={{
                    background: c,
                    transform: "skewX(8deg)",
                  }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-1 flex justify-end gap-2 pr-2">
        {["CRM", "ERP", "HRMS", "Web", "Mobile"].map((t) => (
          <span
            key={t}
            className="border border-line bg-white px-2 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-mute"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
