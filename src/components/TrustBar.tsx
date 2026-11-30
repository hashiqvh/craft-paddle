const items = [
  { label: "Discovery → delivery", value: "4–16 weeks" },
  { label: "Engagement model", value: "Fixed or squad" },
  { label: "Stack", value: "Web · Mobile · Cloud" },
  { label: "Focus", value: "Ops software" },
];

export function TrustBar() {
  return (
    <section className="border-y border-line bg-cream">
      <div className="mx-auto grid max-w-[1200px] grid-cols-2 md:grid-cols-4">
        {items.map((item, i) => (
          <div
            key={item.label}
            className={[
              "px-5 py-8 md:px-8",
              i % 2 === 0 ? "border-r border-line" : "",
              i < 2 ? "border-b border-line md:border-b-0" : "",
              i < 3 ? "md:border-r md:border-line" : "",
            ].join(" ")}
          >
            <p className="text-[12px] tracking-[-0.01em] text-mute">{item.label}</p>
            <p className="mt-2 text-[22px] font-semibold tracking-[-0.03em] text-ink md:text-[24px]">
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
