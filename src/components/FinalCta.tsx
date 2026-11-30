export function FinalCta() {
  return (
    <section id="contact" className="section-rule">
      <div className="mx-auto max-w-[1200px] px-5 py-16 md:px-8 md:py-20">
        <div className="relative overflow-hidden border border-ink bg-ink px-6 py-14 text-white md:px-14 md:py-16">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage:
                "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
              backgroundSize: "64px 64px",
            }}
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-blue/30 blur-3xl"
            aria-hidden
          />
          <div className="relative grid gap-10 md:grid-cols-[1.35fr_0.65fr] md:items-end">
            <div className="max-w-[680px]">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#9db0ff]">
                Start a project
              </p>
              <h2 className="mt-4 font-serif text-[38px] font-medium leading-[1.04] tracking-[-0.035em] md:text-[52px]">
                Tell us the problem.{" "}
                <span className="text-white/45">We&apos;ll craft the software.</span>
              </h2>
              <p className="mt-5 max-w-[500px] text-[15px] leading-relaxed text-white/60">
                CRM, ERP, HRMS, web, mobile, or a custom workflow — share what is
                broken and we will propose a clear path to ship.
              </p>
            </div>
            <div className="flex flex-col gap-3 md:items-end">
              <a
                href="mailto:hello@craftpaddle.com"
                className="inline-flex items-center justify-center gap-2 rounded-[4px] bg-blue px-5 py-3.5 text-[14px] font-medium text-white shadow-[3px_3px_0_0_#fff] transition hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0_0_#fff]"
              >
                hello@craftpaddle.com <span aria-hidden>↗</span>
              </a>
              <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-white/40">
                Usually reply within one business day
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
