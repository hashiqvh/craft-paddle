const services = [
  {
    code: "01",
    title: "CRM",
    body: "Pipelines, lead capture, and customer 360 workflows shaped around how your team sells.",
    tags: ["Leads", "Pipeline", "Automation"],
    image: "/media/icon-crm.jpg",
  },
  {
    code: "02",
    title: "ERP",
    body: "Orders, inventory, and finance in one connected system — without enterprise bloat.",
    tags: ["Orders", "Inventory", "Finance"],
    image: "/media/icon-erp.jpg",
  },
  {
    code: "03",
    title: "HRMS",
    body: "Hiring, attendance, and employee self-serve that cut admin load for people teams.",
    tags: ["People", "Attendance", "Self-serve"],
    image: "/media/icon-hrms.jpg",
  },
  {
    code: "04",
    title: "Websites",
    body: "Marketing sites and portals that look sharp, convert, and stay easy to iterate.",
    tags: ["Marketing", "Portals", "CMS"],
    image: "/media/icon-web.jpg",
  },
  {
    code: "05",
    title: "Mobile apps",
    body: "iOS and Android for customers and field teams — including offline-friendly patterns.",
    tags: ["iOS", "Android", "Field ops"],
    image: "/media/icon-mobile.jpg",
  },
  {
    code: "06",
    title: "Custom solutions",
    body: "Integrations and internal tools when off-the-shelf software stops fitting the process.",
    tags: ["APIs", "Internal tools", "Workflows"],
    image: "/media/icon-custom.jpg",
  },
];

export function Services() {
  return (
    <section id="services" className="section-rule">
      <div className="mx-auto max-w-[1200px] px-5 py-16 md:px-8 md:py-20">
        <div className="mb-10 flex flex-col gap-4 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[620px]">
            <p className="eyebrow">01 · Services</p>
            <h2 className="mt-3 font-serif text-[34px] font-medium leading-[1.05] tracking-[-0.03em] md:text-[44px]">
              Six product lines.{" "}
              <span className="text-[#9a9a9a]">One studio that ships them.</span>
            </h2>
          </div>
          <p className="max-w-[300px] text-[14px] leading-relaxed text-mute md:pb-1 md:text-right">
            Start with a focused slice — or a custom build around the process
            that is actually broken.
          </p>
        </div>

        <div className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <article
              key={s.code}
              className="group flex flex-col bg-white transition-colors hover:bg-[#fbfbfd]"
            >
              <div className="flex h-[200px] items-center justify-center border-b border-line bg-[#f7f8fb] px-8">
                <img
                  src={s.image}
                  alt=""
                  className="h-[140px] w-[140px] object-contain transition duration-300 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex flex-1 flex-col p-6 md:p-7">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-serif text-[26px] font-medium tracking-[-0.02em]">
                    {s.title}
                  </h3>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-blue">
                    Layer {s.code}
                  </span>
                </div>
                <p className="mt-3 flex-1 text-[14px] leading-relaxed text-mute">
                  {s.body}
                </p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {s.tags.map((t) => (
                    <span
                      key={t}
                      className="border border-line bg-paper px-2 py-1 font-mono text-[10px] uppercase tracking-[0.06em] text-[#6b6b6b]"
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
