import { HeroCube } from "./HeroCube";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="grid-bg absolute inset-0 opacity-40" aria-hidden />
      <div className="relative mx-auto grid max-w-[1200px] items-center gap-8 px-5 pb-12 pt-14 md:grid-cols-[1.05fr_0.95fr] md:gap-10 md:px-8 md:pb-10 md:pt-20">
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
          <HeroCube />
        </div>
      </div>
    </section>
  );
}
