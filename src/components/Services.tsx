import {
  IconCrm,
  IconErp,
  IconHrms,
  IconWeb,
  IconMobile,
  IconCustom,
} from "./ServiceIcons";
import { Reveal } from "./Reveal";

const services = [
  {
    code: "01",
    title: "CRM",
    body: "Lead intake, pipeline stages, and customer history in one place your sales team actually opens every day.",
    tags: ["Leads", "Pipeline", "Automation"],
    Icon: IconCrm,
  },
  {
    code: "02",
    title: "ERP",
    body: "Orders, stock, and finance connected so store and warehouse numbers stop disagreeing by Friday.",
    tags: ["Orders", "Inventory", "Finance"],
    Icon: IconErp,
  },
  {
    code: "03",
    title: "HRMS",
    body: "Onboarding, attendance, and self-serve people workflows that cut spreadsheet admin for HR.",
    tags: ["People", "Attendance", "Self-serve"],
    Icon: IconHrms,
  },
  {
    code: "04",
    title: "Websites",
    body: "Marketing sites and client portals that load fast, convert cleanly, and stay easy to update.",
    tags: ["Marketing", "Portals", "CMS"],
    Icon: IconWeb,
  },
  {
    code: "05",
    title: "Mobile apps",
    body: "iOS and Android for customers and field staff, including offline-friendly patterns where coverage fails.",
    tags: ["iOS", "Android", "Field ops"],
    Icon: IconMobile,
  },
  {
    code: "06",
    title: "Custom solutions",
    body: "APIs and internal tools when packaged software cannot match the process you already run.",
    tags: ["APIs", "Internal tools", "Workflows"],
    Icon: IconCustom,
  },
];

export function Services() {
  return (
    <section id="services" className="bg-paper">
      <div className="mx-auto max-w-[1200px] px-5 py-16 md:px-8 md:py-24">
        <Reveal className="mb-10 max-w-[640px] md:mb-14">
          <p className="eyebrow">What we ship</p>
          <h2 className="mt-4 text-[36px] font-semibold leading-[1.1] tracking-[-0.035em] md:text-[48px]">
            Six capabilities. Scoped to the problem in front of you.
          </h2>
          <p className="mt-4 max-w-[480px] text-[16px] leading-relaxed text-mute">
            Pick one line to start — or combine them when sales, people, and
            delivery need to share the same source of truth.
          </p>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.code} delay={i * 70} as="article">
              <div className="service-card group flex h-full flex-col overflow-hidden rounded-card border border-line bg-white hover:border-ink/15 hover:shadow-[0_12px_40px_rgba(10,10,10,0.06)]">
                <div className="flex aspect-[5/4] items-center justify-center bg-cream p-6">
                  <s.Icon className="service-icon h-[85%] w-[85%] max-h-[200px]" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-[22px] font-semibold tracking-[-0.02em]">
                      {s.title}
                    </h3>
                    <span className="text-[12px] text-mute">{s.code}</span>
                  </div>
                  <p className="mt-3 flex-1 text-[14px] leading-relaxed text-mute">
                    {s.body}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {s.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-sand px-2.5 py-1 text-[11px] text-ink/70"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
