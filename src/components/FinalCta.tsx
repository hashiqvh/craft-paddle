export function FinalCta() {
  return (
    <section id="contact" className="section-rule">
      <div className="mx-auto max-w-[1200px] px-5 py-16 md:px-8 md:py-24">
        <div className="relative overflow-hidden border border-ink bg-ink px-6 py-12 text-white md:px-12 md:py-16">
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)",
              backgroundSize: "64px 64px",
            }}
            aria-hidden
          />
          <div className="relative max-w-[640px]">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#9db0ff]">
              Ready to automate more?
            </p>
            <h2 className="mt-3 font-serif text-[34px] font-medium leading-tight tracking-[-0.03em] md:text-[46px]">
              Tell us the problem. We&apos;ll craft the software.
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-white/70">
              CRM, ERP, HRMS, web, mobile, or a custom workflow — share what&apos;s
              broken and we&apos;ll propose a clear path to ship.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="mailto:hello@craftpaddle.com"
                className="inline-flex items-center gap-2 rounded-[6px] bg-blue px-5 py-3 text-[15px] font-medium text-white shadow-[4px_4px_0_0_#fff]"
              >
                hello@craftpaddle.com <span aria-hidden>↗</span>
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-[6px] border border-white/40 px-5 py-3 text-[15px] text-white"
              >
                Browse services
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
