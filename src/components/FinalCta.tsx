export function FinalCta() {
  return (
    <section id="contact" className="bg-paper">
      <div className="mx-auto max-w-[1200px] px-5 py-16 md:px-8 md:py-20">
        <div className="relative overflow-hidden rounded-card bg-ink px-6 py-14 text-white md:px-14 md:py-16">
          <div className="relative grid gap-10 md:grid-cols-[1.35fr_0.65fr] md:items-end">
            <div className="max-w-[680px]">
              <p className="text-[14px] italic text-white/55">Start a project</p>
              <h2 className="mt-4 text-[36px] font-semibold leading-[1.08] tracking-[-0.035em] md:text-[48px]">
                Tell us the problem. We&apos;ll craft the software.
              </h2>
              <p className="mt-5 max-w-[500px] text-[15px] leading-relaxed text-white/55">
                CRM, ERP, HRMS, web, mobile, or a custom workflow — share what is
                broken and we will propose a clear path to ship.
              </p>
            </div>
            <div className="flex flex-col gap-3 md:items-end">
              <a
                href="mailto:hello@craftpaddle.com"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-orange px-5 py-3.5 text-[15px] font-medium text-white transition hover:bg-[#ff7a1a]"
              >
                hello@craftpaddle.com <span aria-hidden>→</span>
              </a>
              <p className="text-[12px] text-white/40">
                Usually reply within one business day
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
