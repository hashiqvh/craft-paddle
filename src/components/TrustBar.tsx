const items = [
  { label: "Discovery → delivery", value: "4–16 weeks" },
  { label: "Engagement model", value: "Fixed or squad" },
  { label: "Stack", value: "Web · Mobile · Cloud" },
  { label: "Focus", value: "Ops software" },
];

export function TrustBar() {
  return (
    <section className="border-b border-line bg-paper">
      <div className="mx-auto grid max-w-[1200px] grid-cols-2 md:grid-cols-4">
        {items.map((item, i) => (
          <div
            key={item.label}
            className={[
              "px-5 py-7 md:px-8",
              i % 2 === 0 ? "border-r border-line" : "",
              i < 2 ? "border-b border-line md:border-b-0" : "",
              i < 3 ? "md:border-r md:border-line" : "",
            ].join(" ")}
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-mute">
              {item.label}
            </p>
            <p className="mt-2.5 font-serif text-[24px] font-medium tracking-[-0.025em] text-ink md:text-[26px]">
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
