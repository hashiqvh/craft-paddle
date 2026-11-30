export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="grid-bg absolute inset-0 opacity-60" aria-hidden />
      <div className="relative mx-auto grid max-w-[1200px] items-center gap-8 px-5 pb-10 pt-12 md:grid-cols-[0.95fr_1.05fr] md:gap-6 md:px-8 md:pb-6 md:pt-16">
        <div className="relative z-10 max-w-[540px]">
          <p className="eyebrow fade-up inline-flex items-center gap-2">
            <span className="inline-block h-2 w-2 bg-blue" aria-hidden />
            CraftPaddle · Software solutions studio
          </p>
          <h1 className="fade-up delay-1 mt-5 font-serif text-[40px] font-medium leading-[1.05] tracking-[-0.03em] text-ink md:text-[56px] md:leading-[1.02]">
            Build the systems your business runs on{" "}
            <span className="text-[#8a8a8a]">block by block.</span>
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

        <div className="relative fade-up delay-2 min-h-[300px] md:min-h-[460px]">
          <img
            src="/media/hero-cube.jpg"
            alt="Isometric blocks representing CraftPaddle software systems"
            className="pointer-events-none absolute inset-0 h-full w-full object-contain object-right-bottom drop-shadow-sm md:scale-105 md:object-center"
            style={{ maxWidth: "none" }}
          />
          {/* Floating labels like Tessel */}
          <div className="pointer-events-none absolute inset-0 hidden md:block" aria-hidden>
            <span className="absolute right-[8%] top-[14%] rounded-full border border-line bg-[#e8e8e8]/px-3 py-1.5 text-[12px] font-medium text-ink">
              Web & mobile
            </span>
            <span className="absolute left-[6%] top-[42%] rounded-full border border-line bg-[#e8e8e8]/px-3 py-1.5 text-[12px] font-medium text-ink">
              CRM
            </span>
            <span className="absolute right-[18%] top-[48%] rounded-full border border-blue/30 bg-blue px-3 py-1.5 text-[12px] font-medium text-white">
              ERP · HRMS
            </span>
            <span className="absolute bottom-[18%] left-[12%] rounded-full border border-line bg-[#e8e8e8]/px-3 py-1.5 text-[12px] font-medium text-ink">
              Integrations
            </span>
            <span className="absolute bottom-[12%] right-[10%] rounded-full border border-line bg-[#e8e8e8]/px-3 py-1.5 text-[12px] font-medium text-ink">
              Custom solutions
            </span>
          </div>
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
