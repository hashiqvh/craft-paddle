import {
  IconCrm,
  IconErp,
  IconHrms,
  IconWeb,
  IconMobile,
  IconCustom,
} from "./ServiceIcons";

const services = [
  {
    code: "01",
    title: "CRM",
    body: "Pipelines, lead capture, and customer 360 workflows shaped around how your team sells.",
    tags: ["Leads", "Pipeline", "Automation"],
    Icon: IconCrm,
  },
  {
    code: "02",
    title: "ERP",
    body: "Orders, inventory, and finance in one connected system — without enterprise bloat.",
    tags: ["Orders", "Inventory", "Finance"],
    Icon: IconErp,
  },
  {
    code: "03",
    title: "HRMS",
    body: "Hiring, attendance, and employee self-serve that cut admin load for people teams.",
    tags: ["People", "Attendance", "Self-serve"],
    Icon: IconHrms,
  },
  {
    code: "04",
    title: "Websites",
    body: "Marketing sites and portals that look sharp, convert, and stay easy to iterate.",
    tags: ["Marketing", "Portals", "CMS"],
    Icon: IconWeb,
  },
  {
    code: "05",
    title: "Mobile apps",
    body: "iOS and Android for customers and field teams — including offline-friendly patterns.",
    tags: ["iOS", "Android", "Field ops"],
    Icon: IconMobile,
  },
  {
    code: "06",
    title: "Custom solutions",
    body: "Integrations and internal tools when off-the-shelf software stops fitting the process.",
    tags: ["APIs", "Internal tools", "Workflows"],
    Icon: IconCustom,
  },
];

export function Services() {
  return (
    <section id="services" className="bg-paper">
      <div className="mx-auto max-w-[1200px] px-5 py-16 md:px-8 md:py-24">
        <div className="mb-10 max-w-[640px] md:mb-14">
          <p className="eyebrow">What we ship</p>
          <h2 className="mt-4 text-[36px] font-semibold leading-[1.1] tracking-[-0.035em] md:text-[48px]">
            Six product lines. One studio that ships them.
          </h2>
          <p className="mt-4 max-w-[480px] text-[16px] leading-relaxed text-mute">
            Start with a focused slice — or a custom build around the process
            that is actually broken.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <article
              key={s.code}
              className="group flex flex-col overflow-hidden rounded-card border border-line bg-white transition hover:border-ink/15 hover:shadow-[0_12px_40px_rgba(10,10,10,0.06)]"
            >
              <div className="flex aspect-[5/4] items-center justify-center bg-cream p-6">
                <s.Icon className="h-[85%] w-[85%] max-h-[200px] transition duration-300 group-hover:scale-[1.03]" />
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
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
