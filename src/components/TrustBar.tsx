const items = [
  { label: "Discovery → delivery", value: "4–16 weeks" },
  { label: "Engagement model", value: "Fixed or squad" },
  { label: "Stack", value: "Web · Mobile · Cloud" },
  { label: "Focus", value: "Ops software" },
];

export function TrustBar() {
  return (
    <section className="bg-ink text-white">
      <div className="mx-auto max-w-[1200px] px-5 py-10 md:px-8 md:py-12">
        <p className="text-center text-[13px] text-white/45">
          Built for operators who need systems that ship
        </p>
        <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-card bg-white/10 md:grid-cols-4">
          {items.map((item) => (
            <div key={item.label} className="bg-ink px-5 py-7 md:px-7">
              <p className="text-[12px] tracking-[-0.01em] text-white/45">
                {item.label}
              </p>
              <p className="mt-2 text-[22px] font-semibold tracking-[-0.03em] text-white md:text-[24px]">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
