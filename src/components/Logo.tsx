export function Logo({ className = "" }: { className?: string }) {
  return (
    <a href="/" className={`inline-flex items-center gap-2 ${className}`} aria-label="CraftPaddle home">
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
        <rect x="1" y="8" width="8" height="8" stroke="#0f0f0f" strokeWidth="1.4" transform="skewY(-12)" />
        <rect x="7" y="4" width="8" height="8" fill="#2f5bff" stroke="#0f0f0f" strokeWidth="1.4" transform="skewY(-12)" />
        <rect x="13" y="1" width="8" height="8" stroke="#0f0f0f" strokeWidth="1.4" transform="skewY(-12)" />
      </svg>
      <span className="text-[17px] font-medium tracking-tight">craftpaddle</span>
    </a>
  );
}
