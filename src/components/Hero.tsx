export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="grid-bg absolute inset-0 opacity-40" aria-hidden />
      <div className="relative mx-auto grid max-w-[1200px] items-center gap-8 px-5 pb-10 pt-14 md:grid-cols-[1.05fr_0.95fr] md:gap-12 md:px-8 md:pb-6 md:pt-20">
        <div className="relative z-10 max-w-[560px]">
          <p className="eyebrow fade-up inline-flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 bg-blue" aria-hidden />
            CraftPaddle · Software solutions studio
          </p>
          <h1 className="fade-up delay-1 mt-5 font-serif text-[44px] font-medium leading-[1.02] tracking-[-0.04em] text-ink md:text-[58px]">
            Build the systems your business runs on{" "}
            <span className="text-[#9a9a9a]">block by block.</span>
          </h1>
          <p className="fade-up delay-2 mt-5 max-w-[460px] text-[16px] leading-[1.6] text-mute md:text-[17px]">
            We design and ship CRM, ERP, HRMS, websites, and mobile apps —
            practical software that fixes real operational problems.
          </p>
          <div className="fade-up delay-3 mt-9 flex flex-wrap gap-3">
            <a href="#contact" className="btn-primary">
              Start a project <span aria-hidden>↗</span>
            </a>
            <a href="#services" className="btn-secondary">
              View services
            </a>
          </div>
        </div>

        <div className="fade-up delay-2 relative mx-auto w-full max-w-[520px]">
          <div className="relative">
            <div
              className="absolute -inset-6 -z-10 opacity-60"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 1px 1px, rgba(47,91,255,0.18) 1px, transparent 0)",
                backgroundSize: "18px 18px",
              }}
              aria-hidden
            />
            <img
              src="/media/hero-cube-v3.jpg"
              alt="Modular systems illustrated as stacked blocks"
              className="mx-auto h-auto w-full max-w-[420px] object-contain"
            />
          </div>
          <div className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-6">
            {["CRM", "ERP", "HRMS", "Web", "Mobile", "Custom"].map((t) => (
              <span
                key={t}
                className="border border-line bg-white px-2 py-1.5 text-center font-mono text-[10px] uppercase tracking-[0.08em] text-mute"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="relative border-t border-line bg-white">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-3 px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.08em] text-mute md:flex-row md:items-center md:justify-between md:px-8">
          <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
            <span className="inline-flex items-center gap-2 text-ink">
              <span className="inline-block h-1.5 w-1.5 bg-blue" />
              End-to-end delivery
            </span>
            <span>Product</span>
            <span>Design</span>
            <span>Engineering</span>
          </div>
          <a href="#approach" className="text-ink/70 transition hover:text-ink">
            See how we ship ↗
          </a>
        </div>
      </div>
    </section>
  );
}
