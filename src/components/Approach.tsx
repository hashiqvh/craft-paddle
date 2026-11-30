"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Reveal } from "./Reveal";

const steps = [
  {
    n: "01",
    title: "Discover",
    body: "Map the process, systems, and people. Name the constraint worth solving first — before anyone opens a ticket for a feature list.",
    meta: ["Workshops", "Audit", "Scope"],
    detail:
      "We sit with operators, trace the broken handoffs, and leave with a ranked problem list and a clear first slice.",
    visual: "discover",
  },
  {
    n: "02",
    title: "Design",
    body: "Data model and UX that match how operators work — not a slide-deck fantasy.",
    meta: ["Flows", "Schema", "Prototype"],
    detail:
      "Clickable flows, schema sketches, and role maps reviewed with the people who will live in the product daily.",
    visual: "design",
  },
  {
    n: "03",
    title: "Build",
    body: "Ship vertical slices every sprint: a CRM stage, an ERP flow, a mobile screen.",
    meta: ["Sprints", "Reviews", "QA"],
    detail:
      "Working software every one to two weeks. Stakeholders click real screens — not progress theater.",
    visual: "build",
  },
  {
    n: "04",
    title: "Hand over",
    body: "Integrate, harden roles, document ownership, and leave your team able to run it.",
    meta: ["Launch", "Docs", "Support"],
    detail:
      "Access, runbooks, and ownership land with your team. We stay for the first weeks of live ops when needed.",
    visual: "handover",
  },
];

function StepVisual({ kind }: { kind: string }) {
  if (kind === "discover") {
    return (
      <svg viewBox="0 0 420 280" className="h-full w-full" aria-hidden>
        <rect width="420" height="280" fill="#111" rx="16" />
        <g stroke="#fff" strokeOpacity="0.15" fill="none">
          <rect x="36" y="40" width="160" height="200" rx="12" />
          <rect x="220" y="40" width="160" height="90" rx="12" />
          <rect x="220" y="150" width="160" height="90" rx="12" />
        </g>
        <circle cx="80" cy="90" r="14" fill="#ff8933">
          <animate attributeName="r" values="12;15;12" dur="2.4s" repeatCount="indefinite" />
        </circle>
        <circle cx="118" cy="90" r="14" fill="#ffc48a" />
        <circle cx="156" cy="90" r="14" fill="#fff" fillOpacity="0.35" />
        <rect x="56" y="130" width="120" height="8" rx="4" fill="#fff" fillOpacity="0.2" className="draw-bar" />
        <rect x="56" y="150" width="90" height="8" rx="4" fill="#fff" fillOpacity="0.12" />
        <rect x="56" y="170" width="105" height="8" rx="4" fill="#fff" fillOpacity="0.12" />
        <rect x="244" y="70" width="110" height="10" rx="5" fill="#ff8933">
          <animate attributeName="width" values="70;110;70" dur="3.2s" repeatCount="indefinite" />
        </rect>
        <rect x="244" y="100" width="80" height="8" rx="4" fill="#fff" fillOpacity="0.2" />
        <rect x="244" y="180" width="100" height="10" rx="5" fill="#e08a4a" />
        <rect x="244" y="210" width="70" height="8" rx="4" fill="#fff" fillOpacity="0.2" />
      </svg>
    );
  }
  if (kind === "design") {
    return (
      <svg viewBox="0 0 420 280" className="h-full w-full" aria-hidden>
        <rect width="420" height="280" fill="#111" rx="16" />
        <rect x="40" y="48" width="200" height="184" rx="14" fill="none" stroke="#fff" strokeOpacity="0.18" />
        <rect x="58" y="68" width="164" height="28" rx="8" fill="#ff8933">
          <animate attributeName="opacity" values="0.7;1;0.7" dur="2s" repeatCount="indefinite" />
        </rect>
        <rect x="58" y="112" width="100" height="70" rx="10" fill="#fff" fillOpacity="0.08" stroke="#fff" strokeOpacity="0.15" />
        <rect x="168" y="112" width="54" height="70" rx="10" fill="#ff8933" fillOpacity="0.55" />
        <rect x="58" y="196" width="164" height="16" rx="8" fill="#fff" fillOpacity="0.12" />
        <g transform="translate(270,70)">
          {[0, 1, 2, 3].map((i) => (
            <rect
              key={i}
              x={0}
              y={i * 36}
              width="100"
              height="28"
              rx="8"
              fill={i === 1 ? "#ff8933" : "#fff"}
              fillOpacity={i === 1 ? 1 : 0.08}
              stroke="#fff"
              strokeOpacity="0.15"
            >
              {i === 1 ? (
                <animate attributeName="x" values="0;4;0" dur="2.6s" repeatCount="indefinite" />
              ) : null}
            </rect>
          ))}
        </g>
      </svg>
    );
  }
  if (kind === "build") {
    return (
      <svg viewBox="0 0 420 280" className="h-full w-full" aria-hidden>
        <rect width="420" height="280" fill="#111" rx="16" />
        {[0, 1, 2].map((col) => (
          <g key={col} transform={`translate(${48 + col * 118}, 50)`}>
            <rect width="100" height="180" rx="12" fill="#fff" fillOpacity="0.04" stroke="#fff" strokeOpacity="0.15" />
            <rect
              x="14"
              y="18"
              width="72"
              height="10"
              rx="5"
              fill={col === 1 ? "#ff8933" : "#fff"}
              fillOpacity={col === 1 ? 1 : 0.25}
            >
              {col === 1 ? (
                <animate attributeName="width" values="40;72;40" dur="2.8s" repeatCount="indefinite" />
              ) : null}
            </rect>
            {[0, 1, 2, 3].map((r) => (
              <rect
                key={r}
                x="14"
                y={48 + r * 28}
                width={60 - r * 6}
                height="12"
                rx="6"
                fill="#fff"
                fillOpacity="0.12"
              >
                <animate
                  attributeName="opacity"
                  values="0.08;0.28;0.08"
                  dur={`${2.2 + r * 0.25}s`}
                  begin={`${col * 0.2 + r * 0.12}s`}
                  repeatCount="indefinite"
                />
              </rect>
            ))}
          </g>
        ))}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 420 280" className="h-full w-full" aria-hidden>
      <rect width="420" height="280" fill="#111" rx="16" />
      <rect x="70" y="60" width="280" height="160" rx="16" fill="#fff" fillOpacity="0.04" stroke="#fff" strokeOpacity="0.15" />
      <circle cx="150" cy="130" r="28" fill="#ff8933">
        <animate attributeName="r" values="26;30;26" dur="2.2s" repeatCount="indefinite" />
      </circle>
      <path d="M138 130l8 8 16-18" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
      <rect x="200" y="108" width="120" height="12" rx="6" fill="#fff" fillOpacity="0.3" />
      <rect x="200" y="132" width="90" height="10" rx="5" fill="#fff" fillOpacity="0.15" />
      <rect x="200" y="156" width="110" height="10" rx="5" fill="#ff8933" fillOpacity="0.85">
        <animate attributeName="width" values="60;110;60" dur="3s" repeatCount="indefinite" />
      </rect>
    </svg>
  );
}

export function Approach() {
  const [active, setActive] = useState(0);
  const step = steps[active];

  // Gentle auto-advance when the section is idle (paused on interaction)
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const id = window.setInterval(() => {
      setActive((v) => (v + 1) % steps.length);
    }, 5200);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <section id="approach" className="relative overflow-hidden bg-ink text-white">
      <div className="ambient-glow left-[10%] top-[-10%]" aria-hidden />
      <div
        className="ambient-glow right-[-5%] bottom-[10%]"
        style={{ animationDelay: "3s" }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-[1200px] px-5 py-16 md:px-8 md:py-24">
        <div className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
          <Reveal className="max-w-[640px]">
            <p className="text-[14px] italic text-white/55">
              <span className="mr-2 inline-block h-2 w-2 bg-orange align-middle" />
              How we work
            </p>
            <h2 className="mt-4 text-[36px] font-semibold leading-[1.1] tracking-[-0.035em] md:text-[48px]">
              Four steps. One path from problem to production.
            </h2>
          </Reveal>
          <Reveal delay={120} className="max-w-[320px]">
            <p className="text-[15px] leading-relaxed text-white/50 md:text-right">
              Short feedback loops and software your team can operate after we
              leave.
            </p>
          </Reveal>
        </div>

        <Reveal delay={80}>
          <div
            className="overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.03]"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
          >
            {/* Progress track */}
            <div className="flex h-1 w-full bg-white/5">
              {steps.map((s, i) => (
                <div
                  key={s.n}
                  className="relative h-full flex-1 overflow-hidden"
                >
                  <div
                    className={`absolute inset-y-0 left-0 bg-orange transition-all duration-500 ${
                      i < active ? "w-full" : i === active ? "w-full" : "w-0"
                    }`}
                    style={
                      i === active
                        ? {
                            animation: paused
                              ? "none"
                              : "draw-bar 5.2s linear both",
                          }
                        : undefined
                    }
                  />
                </div>
              ))}
            </div>

            <div className="grid lg:grid-cols-[0.95fr_1.15fr]">
              <div className="border-b border-white/10 lg:border-b-0 lg:border-r">
                {steps.map((s, i) => {
                  const on = i === active;
                  return (
                    <button
                      key={s.n}
                      type="button"
                      onClick={() => {
                        setActive(i);
                        setPaused(true);
                      }}
                      className={`group flex w-full items-start gap-4 border-b border-white/10 px-5 py-5 text-left transition last:border-b-0 md:px-7 md:py-6 ${
                        on ? "bg-white/[0.06]" : "hover:bg-white/[0.03]"
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[12px] font-medium transition ${
                          on
                            ? "step-dot-active bg-orange text-white"
                            : "bg-white/10 text-white/60"
                        }`}
                      >
                        {s.n}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[18px] font-semibold tracking-[-0.02em]">
                          {s.title}
                        </span>
                        <span
                          className={`mt-1 block text-[13px] leading-relaxed transition ${
                            on ? "text-white/65" : "text-white/40"
                          }`}
                        >
                          {s.body}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col">
                <div className="relative min-h-[260px] flex-1 border-b border-white/10 bg-[#0d0d0d] p-5 md:min-h-[320px] md:p-8">
                  <div className="absolute inset-5 overflow-hidden rounded-2xl border border-white/10 md:inset-8">
                    <Image
                      src="/media/approach-scene.jpg"
                      alt=""
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className={`object-cover transition duration-700 ${
                        active === 0 ? "opacity-100 scale-100" : "opacity-25 scale-105"
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute inset-0 flex items-center justify-center p-6">
                      <div
                        key={step.visual}
                        className="panel-in h-full w-full max-w-[420px]"
                      >
                        <StepVisual kind={step.visual} />
                      </div>
                    </div>
                  </div>
                </div>
                <div key={step.n} className="panel-in p-6 md:p-8">
                  <p className="text-[12px] uppercase tracking-[0.12em] text-orange">
                    Step {step.n}
                  </p>
                  <h3 className="mt-2 text-[28px] font-semibold tracking-[-0.03em]">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-[480px] text-[15px] leading-relaxed text-white/60">
                    {step.detail}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {step.meta.map((m) => (
                      <span
                        key={m}
                        className="rounded-full border border-white/15 px-3 py-1 text-[12px] text-white/70"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-4 grid overflow-hidden rounded-[24px] border border-white/10 md:grid-cols-2">
          <Reveal className="border-b border-white/10 p-7 md:border-b-0 md:border-r md:p-9">
            <p className="text-[14px] italic text-white/50">Fixed scope</p>
            <p className="mt-3 text-[16px] leading-relaxed text-white/75">
              A written outcome, timeline, and price for a single slice — useful
              when the problem is already well defined.
            </p>
          </Reveal>
          <Reveal delay={100} className="p-7 md:p-9">
            <p className="text-[14px] italic text-white/50">Embedded squad</p>
            <p className="mt-3 text-[16px] leading-relaxed text-white/75">
              A product and engineering pod inside your roadmap when priorities
              shift weekly and you need continuous shipping.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
