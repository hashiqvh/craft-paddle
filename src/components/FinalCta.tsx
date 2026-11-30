import { Reveal } from "./Reveal";

export function FinalCta() {
  return (
    <section id="contact" className="relative overflow-hidden bg-ink">
      <div className="ambient-glow left-[20%] top-[-30%]" aria-hidden />
      <div
        className="ambient-glow bottom-[-20%] right-[5%]"
        style={{ animationDelay: "1.8s" }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-[1200px] px-5 py-16 md:px-8 md:py-24">
        <div className="grid gap-4 md:grid-cols-[1.35fr_0.9fr]">
          <Reveal>
            <div
              className="rounded-[28px] px-7 py-10 md:px-12 md:py-14"
              style={{ backgroundColor: "#f7f3ea", color: "#0a0a0a" }}
            >
              <p className="text-[14px] italic" style={{ color: "#5c564c" }}>
                <span
                  className="mr-2 inline-block h-2 w-2 align-middle"
                  style={{ backgroundColor: "#ff8933" }}
                />
                Start a project
              </p>
              <h2 className="mt-4 text-[34px] font-semibold leading-[1.08] tracking-[-0.035em] md:text-[48px]">
                Tell us the problem. We&apos;ll craft the software.
              </h2>
              <p
                className="mt-5 max-w-[480px] text-[16px] leading-relaxed"
                style={{ color: "#5c564c" }}
              >
                Share the workflow that is costing you time or money. We will
                come back with a scoped first slice, timeline, and next step.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div
              className="flex h-full flex-col justify-between rounded-[28px] px-7 py-10 text-white md:px-10 md:py-14"
              style={{ backgroundColor: "#ff8933" }}
            >
              <div>
                <p className="text-[14px] italic text-white/85">Email us</p>
                <p className="mt-4 text-[22px] font-semibold leading-snug tracking-[-0.02em]">
                  One message is enough to start the conversation.
                </p>
              </div>
              <div className="mt-10">
                <a
                  href="mailto:hello@craftpaddle.com"
                  className="cta-pulse inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-[15px] font-medium text-white transition hover:opacity-90"
                  style={{ backgroundColor: "#0a0a0a" }}
                >
                  hello@craftpaddle.com <span aria-hidden>→</span>
                </a>
                <p className="mt-3 text-[12px] text-white/80">
                  Replies within one business day
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
