const industries = [
  { name: "Retail", hint: "Inventory + POS" },
  { name: "Logistics", hint: "Fleet + routing" },
  { name: "Services", hint: "Sales pipelines" },
  { name: "Manufacturing", hint: "Orders + BOM" },
  { name: "Healthcare ops", hint: "Scheduling" },
  { name: "Field teams", hint: "Mobile + offline" },
];

export function LogoCloud() {
  return (
    <section className="border-b border-line bg-white">
      <div className="mx-auto max-w-[1200px] px-5 py-10 md:px-8 md:py-12">
        <p className="text-center font-mono text-[11px] uppercase tracking-[0.12em] text-mute">
          Built for operators across industries
        </p>
        <div className="mt-7 grid grid-cols-2 gap-px overflow-hidden border border-line bg-line sm:grid-cols-3 md:grid-cols-6">
          {industries.map((item) => (
            <div
              key={item.name}
              className="flex min-h-[72px] flex-col items-center justify-center bg-white px-3 py-4 text-center"
            >
              <p className="font-serif text-[16px] font-medium tracking-[-0.02em] text-ink">
                {item.name}
              </p>
              <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.08em] text-mute">
                {item.hint}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
