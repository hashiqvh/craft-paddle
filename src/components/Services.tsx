const services = [
  {
    code: "01",
    title: "CRM",
    body: "Pipelines, lead capture, customer 360, and sales workflows tailored to how your team actually sells.",
    tags: ["Leads", "Pipeline", "Automation"],
    image: "/media/service-1.jpg",
  },
  {
    code: "02",
    title: "ERP",
    body: "Inventory, orders, finance, and operations in one connected system — without the enterprise bloat.",
    tags: ["Orders", "Inventory", "Finance"],
    image: "/media/service-2.jpg",
  },
  {
    code: "03",
    title: "HRMS",
    body: "Hiring, attendance, payroll hooks, and employee self-serve that reduce admin load for people teams.",
    tags: ["People", "Attendance", "Self-serve"],
    image: "/media/service-3.jpg",
  },
  {
    code: "04",
    title: "Websites",
    body: "Marketing sites, portals, and product pages that look sharp and convert — built to ship and iterate.",
    tags: ["Marketing", "Portals", "CMS"],
    image: "/media/service-4.jpg",
  },
  {
    code: "05",
    title: "Mobile apps",
    body: "iOS and Android apps for customers and field teams, with offline-friendly patterns when the job needs them.",
    tags: ["iOS", "Android", "Field ops"],
    image: "/media/service-5.jpg",
  },
  {
    code: "06",
    title: "Custom solutions",
    body: "When off-the-shelf stops fitting: integrations, internal tools, and problem-shaped software for your process.",
    tags: ["Integrations", "Internal tools", "APIs"],
    image: "/media/service-6.jpg",
  },
];

export function Services() {
  return (
    <section id="services" className="section-rule relative">
      <div className="mx-auto max-w-[1200px] px-5 py-16 md:px-8 md:py-24">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[640px]">
            <p className="eyebrow">⊕ Services</p>
            <h2 className="mt-3 font-serif text-[32px] font-medium leading-tight tracking-[-0.03em] md:text-[44px]">
              Six ways we solve operational problems.
            </h2>
            <p className="mt-4 max-w-[520px] text-[16px] leading-relaxed text-mute">
              Pick a product line or bring a messy process — we shape software
              around the outcome you need, then deliver it end to end.
            </p>
          </div>
          <p className="hidden font-mono text-[11px] uppercase tracking-[0.08em] text-blue md:block">
            ■ 01 Services
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <article
              key={s.code}
              className="group overflow-hidden border border-line bg-white transition hover:-translate-y-0.5 hover:border-ink hover:shadow-hard-gray"
            >
              <div className="flex h-[200px] items-center justify-center border-b border-line bg-[#f7f7f5] p-6">
                <img
                  src={s.image}
                  alt=""
                  className="h-full w-full max-w-[220px] object-contain"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-blue">
                    Layer {s.code}
                  </span>
                  <span className="h-2 w-2 bg-blue opacity-0 transition group-hover:opacity-100" />
                </div>
                <h3 className="mt-3 font-serif text-[26px] font-medium tracking-[-0.02em]">
                  {s.title}
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-mute">{s.body}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <span
                      key={t}
                      className="border border-line px-2 py-1 font-mono text-[10px] uppercase tracking-[0.06em] text-mute"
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
