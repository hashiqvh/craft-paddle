export function FinalCta() {
  return (
    <section id="contact" className="bg-ink">
      <div className="mx-auto max-w-[1200px] px-5 py-16 md:px-8 md:py-24">
        <div className="grid gap-4 overflow-hidden rounded-[28px] md:grid-cols-[1.4fr_0.9fr]">
          {/* Cream contrast panel — stands off the black band */}
          <div className="rounded-[28px] bg-cream px-7 py-10 text-ink md:rounded-none md:rounded-l-[28px] md:px-12 md:py-14">
            <p className="text-[14px] italic text-mute">
              <span className="mr-2 inline-block h-2 w-2 bg-orange align-middle" />
              Start a project
            </p>
            <h2 className="mt-4 text-[34px] font-semibold leading-[1.08] tracking-[-0.035em] md:text-[48px]">
              Tell us the problem. We&apos;ll craft the software.
            </h2>
            <p className="mt-5 max-w-[480px] text-[16px] leading-relaxed text-mute">
              CRM, ERP, HRMS, web, mobile, or a custom workflow — share what is
              broken and we will propose a clear path to ship.
            </p>
          </div>

          {/* Orange action panel */}
          <div className="flex flex-col justify-between rounded-[28px] bg-orange px-7 py-10 text-white md:rounded-none md:rounded-r-[28px] md:px-10 md:py-14">
            <div>
              <p className="text-[14px] italic text-white/80">Ready when you are</p>
              <p className="mt-4 text-[22px] font-semibold leading-snug tracking-[-0.02em]">
                Drop a note — we&apos;ll reply with a clear path to ship.
              </p>
            </div>
            <div className="mt-10">
              <a
                href="mailto:hello@craftpaddle.com"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3.5 text-[15px] font-medium text-white transition hover:bg-black"
              >
                hello@craftpaddle.com <span aria-hidden>→</span>
              </a>
              <p className="mt-3 text-[12px] text-white/75">
                Usually reply within one business day
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
