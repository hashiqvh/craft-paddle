import Link from "next/link";

export function Logo({
  className = "",
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  const ink = light ? "#ffffff" : "#0a0a0a";
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2.5 ${className}`}
      aria-label="CraftPaddle home"
    >
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
        <rect x="1.5" y="1.5" width="19" height="19" rx="4" stroke={ink} strokeWidth="1.5" />
        <path d="M5 17L17 5" stroke="#ff8933" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M7 5h4M5 7v4" stroke={ink} strokeWidth="1.4" strokeLinecap="round" />
      </svg>
      <span className="text-[17px] font-semibold tracking-[-0.02em]">CraftPaddle</span>
    </Link>
  );
}
