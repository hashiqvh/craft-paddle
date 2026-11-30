export function BlueprintFrame() {
  return (
    <div className="pointer-events-none fixed inset-0 z-50 hidden md:block" aria-hidden>
      <div className="absolute bottom-0 left-6 top-0 w-px bg-line/80" />
      <div className="absolute bottom-0 right-6 top-0 w-px bg-line/80" />
      {[12, 24, 36, 48, 60, 72, 84].map((top) => (
        <span
          key={`l-${top}`}
          className="absolute left-[18px] h-px w-1.5 bg-[#cfcfcf]"
          style={{ top: `${top}%` }}
        />
      ))}
      {[12, 24, 36, 48, 60, 72, 84].map((top) => (
        <span
          key={`r-${top}`}
          className="absolute right-[18px] h-px w-1.5 bg-[#cfcfcf]"
          style={{ top: `${top}%` }}
        />
      ))}
      <span className="absolute left-[14px] top-1/2 h-1.5 w-1.5 -translate-y-1/2 rotate-45 border border-[#c8c8c8] bg-white" />
      <span className="absolute right-[14px] top-1/2 h-1.5 w-1.5 -translate-y-1/2 rotate-45 border border-[#c8c8c8] bg-white" />
    </div>
  );
}
