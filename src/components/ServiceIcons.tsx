type IconProps = { className?: string };

const orange = "#ff8933";
const orangeDeep = "#e67620";
const orangeSoft = "#ff9d52";
const white = "#ffffff";
const soft = "#f3eee4";
const mid = "#d4cdc0";
const side = "#e5dfd3";
const ink = "#0a0a0a";

function Ground({ cx = 100, cy = 168, rx = 52, ry = 9 }: { cx?: number; cy?: number; rx?: number; ry?: number }) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#0f0f0f" opacity="0.07" />;
}

export function IconCrm({ className }: IconProps) {
  return (
    <svg viewBox="0 0 200 180" className={className} aria-hidden>
      <Ground cx={106} cy={160} rx={58} />
      {[
        { x: 86, y: 22, person: mid },
        { x: 58, y: 34, person: mid },
        { x: 30, y: 46, person: orange },
      ].map((c, i) => (
        <g key={i} transform={`translate(${c.x},${c.y})`}>
          <rect x="0" y="10" width="56" height="98" rx="8" fill={i === 2 ? white : soft} stroke={ink} strokeWidth="1.4" />
          <path d="M56 18v82c0 5-3 8-8 10l14-8V26L56 18z" fill={side} stroke={ink} strokeWidth="1.2" />
          <path d="M0 10h56l14 8H14L0 10z" fill={i === 2 ? soft : mid} stroke={ink} strokeWidth="1.2" />
          <circle cx="28" cy="44" r="12" fill={c.person} />
          <path d="M8 78c3-14 12-20 20-20s17 6 20 20v8H8v-8z" fill={c.person} />
        </g>
      ))}
    </svg>
  );
}

export function IconErp({ className }: IconProps) {
  return (
    <svg viewBox="0 0 200 180" className={className} aria-hidden>
      <Ground cx={98} cy={162} rx={68} />
      {/* stack of boxes */}
      <g transform="translate(24,78)">
        <path d="M0 28l28-16 28 16v30l-28 16L0 58V28z" fill={white} stroke={ink} strokeWidth="1.3" />
        <path d="M0 28l28 16v30L0 58V28z" fill={side} stroke={ink} strokeWidth="1.1" />
        <path d="M28 44l28-16v30l-28 16V44z" fill={soft} stroke={ink} strokeWidth="1.1" />
      </g>
      <g transform="translate(52,58)">
        <path d="M0 28l28-16 28 16v30l-28 16L0 58V28z" fill={white} stroke={ink} strokeWidth="1.3" />
        <path d="M0 28l28 16v30L0 58V28z" fill={side} stroke={ink} strokeWidth="1.1" />
        <path d="M28 44l28-16v30l-28 16V44z" fill={soft} stroke={ink} strokeWidth="1.1" />
      </g>
      <g transform="translate(38,38)">
        <path d="M0 28l28-16 28 16v30l-28 16L0 58V28z" fill={orange} stroke={ink} strokeWidth="1.3" />
        <path d="M0 28l28 16v30L0 58V28z" fill={orangeDeep} stroke={ink} strokeWidth="1.1" />
        <path d="M28 44l28-16v30l-28 16V44z" fill={orangeSoft} stroke={ink} strokeWidth="1.1" />
        <path d="M28 12v46" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.75" />
      </g>
      {/* clipboard */}
      <g transform="translate(122,34)">
        <rect x="0" y="16" width="52" height="96" rx="6" fill={white} stroke={ink} strokeWidth="1.3" />
        <path d="M52 22v84c0 4-2 7-7 9l12-7V30L52 22z" fill={side} stroke={ink} strokeWidth="1.1" />
        <rect x="14" y="6" width="24" height="18" rx="4" fill={orange} stroke={ink} strokeWidth="1.1" />
        <path d="M12 44h28M12 60h22M12 76h26" stroke={mid} strokeWidth="4" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function IconHrms({ className }: IconProps) {
  return (
    <svg viewBox="0 0 200 180" className={className} aria-hidden>
      <Ground cx={104} cy={162} rx={64} />
      {/* calendar */}
      <g transform="translate(98,30)">
        <rect x="0" y="18" width="74" height="96" rx="8" fill={white} stroke={ink} strokeWidth="1.3" />
        <path d="M74 26v80c0 4-2 7-7 9l12-7V34L74 26z" fill={side} stroke={ink} strokeWidth="1.1" />
        <path d="M0 18h74l12 8H12L0 18z" fill={soft} stroke={ink} strokeWidth="1.1" />
        {[14, 30, 46, 62].map((x) => (
          <circle key={x} cx={x} cy={14} r={3.5} fill={mid} stroke={ink} strokeWidth="0.9" />
        ))}
        {[0, 1, 2, 3].flatMap((r) =>
          [0, 1, 2, 3].map((c) => (
            <rect
              key={`${r}${c}`}
              x={12 + c * 14}
              y={36 + r * 16}
              width={11}
              height={11}
              rx={2}
              fill={r === 3 && c === 2 ? orange : soft}
              stroke={ink}
              strokeWidth="0.9"
            />
          )),
        )}
      </g>
      {/* badge */}
      <g transform="translate(26,46)">
        <rect x="18" y="0" width="20" height="12" rx="3" fill={side} stroke={ink} strokeWidth="1" />
        <rect x="0" y="10" width="56" height="92" rx="8" fill={white} stroke={ink} strokeWidth="1.3" />
        <path d="M56 18v76c0 4-2 7-7 9l12-7V26L56 18z" fill={side} stroke={ink} strokeWidth="1.1" />
        <circle cx="28" cy="44" r="16" fill={soft} />
        <circle cx="28" cy="40" r="8" fill={orange} />
        <path d="M12 64c2-10 9-14 16-14s14 4 16 14v6H12v-6z" fill={orange} />
        <rect x="14" y="78" width="28" height="7" rx="2" fill={orange} />
      </g>
    </svg>
  );
}

export function IconWeb({ className }: IconProps) {
  return (
    <svg viewBox="0 0 200 180" className={className} aria-hidden>
      <Ground cx={104} cy={156} rx={74} />
      <g transform="translate(20,36)">
        <rect x="0" y="14" width="148" height="96" rx="10" fill={white} stroke={ink} strokeWidth="1.4" />
        <path d="M148 24v76c0 6-4 10-10 12l16-10V34L148 24z" fill={side} stroke={ink} strokeWidth="1.2" />
        <path d="M0 14h148l16 10H16L0 14z" fill={orange} stroke={ink} strokeWidth="1.2" />
        <circle cx="20" cy="24" r="4.5" fill={white} />
        <circle cx="36" cy="24" r="4.5" fill={white} />
        <circle cx="52" cy="24" r="4.5" fill={white} />
        <rect x="18" y="48" width="56" height="46" rx="5" fill={soft} stroke={ink} strokeWidth="1" />
        <rect x="84" y="48" width="48" height="18" rx="4" fill={soft} stroke={ink} strokeWidth="1" />
        <rect x="84" y="76" width="36" height="18" rx="4" fill={orange} />
      </g>
    </svg>
  );
}

export function IconMobile({ className }: IconProps) {
  return (
    <svg viewBox="0 0 200 180" className={className} aria-hidden>
      <Ground cx={106} cy={164} rx={40} ry={8} />
      <g transform="translate(64,10)">
        {/* depth */}
        <path
          d="M58 20c6 3 10 8 10 16v108c0 8-4 13-10 16l-10 5V25l10-5z"
          fill={side}
          stroke={ink}
          strokeWidth="1.3"
        />
        {/* body */}
        <rect x="6" y="16" width="62" height="136" rx="14" fill={white} stroke={ink} strokeWidth="1.5" />
        {/* top face */}
        <path d="M6 30c0-8 6-14 14-14h34c8 0 14 6 14 14l-10 5H16L6 30z" fill={soft} stroke={ink} strokeWidth="1.2" />
        {/* screen */}
        <rect x="14" y="34" width="46" height="100" rx="6" fill="#f7f3ea" stroke={ink} strokeWidth="1.1" />
        <rect x="19" y="40" width="36" height="14" rx="4" fill={orange} />
        <circle cx="37" cy="74" r="10" fill={mid} />
        <path d="M23 92h28" stroke={mid} strokeWidth="4" strokeLinecap="round" />
        <path d="M26 102h22" stroke={mid} strokeWidth="4" strokeLinecap="round" />
        <rect x="19" y="114" width="36" height="12" rx="4" fill={orange} />
        <rect x="28" y="142" width="18" height="5" rx="2.5" fill={mid} />
      </g>
    </svg>
  );
}

export function IconCustom({ className }: IconProps) {
  return (
    <svg viewBox="0 0 200 180" className={className} aria-hidden>
      <Ground cx={104} cy={162} rx={58} />
      {/* four white corner pieces as simple rounded blocks with notches suggested by layout */}
      <g transform="translate(34,34)">
        <rect x="0" y="0" width="52" height="52" rx="10" fill={white} stroke={ink} strokeWidth="1.3" />
        <path d="M52 8l10 8v36l-10 8V8z" fill={side} stroke={ink} strokeWidth="1.1" />
        <circle cx="26" cy="26" r="8" fill={soft} />
      </g>
      <g transform="translate(110,34)">
        <rect x="0" y="0" width="52" height="52" rx="10" fill={white} stroke={ink} strokeWidth="1.3" />
        <path d="M52 8l10 8v36l-10 8V8z" fill={side} stroke={ink} strokeWidth="1.1" />
        <circle cx="26" cy="26" r="8" fill={soft} />
      </g>
      <g transform="translate(34,96)">
        <rect x="0" y="0" width="52" height="52" rx="10" fill={white} stroke={ink} strokeWidth="1.3" />
        <path d="M52 8l10 8v36l-10 8V8z" fill={side} stroke={ink} strokeWidth="1.1" />
        <circle cx="26" cy="26" r="8" fill={soft} />
      </g>
      <g transform="translate(110,96)">
        <rect x="0" y="0" width="52" height="52" rx="10" fill={white} stroke={ink} strokeWidth="1.3" />
        <path d="M52 8l10 8v36l-10 8V8z" fill={side} stroke={ink} strokeWidth="1.1" />
        <circle cx="26" cy="26" r="8" fill={soft} />
      </g>
      {/* center connecting piece */}
      <g transform="translate(72,72)">
        <rect x="0" y="0" width="52" height="52" rx="10" fill={orange} stroke={ink} strokeWidth="1.4" />
        <path d="M52 8l10 8v36l-10 8V8z" fill={orangeDeep} stroke={ink} strokeWidth="1.1" />
        <path d="M16 16h20v20H16z" fill="#fff" opacity="0.25" />
      </g>
    </svg>
  );
}

export const serviceIconMap = {
  crm: IconCrm,
  erp: IconErp,
  hrms: IconHrms,
  web: IconWeb,
  mobile: IconMobile,
  custom: IconCustom,
} as const;
