type IconProps = { className?: string };

const stroke = "#0f0f0f";
const blue = "#2f5bff";
const fill = "#ffffff";
const muted = "#eef1f8";

export function IconCrm({ className }: IconProps) {
  return (
    <svg viewBox="0 0 120 96" className={className} aria-hidden>
      <rect x="18" y="28" width="48" height="52" rx="4" fill={muted} stroke={stroke} strokeWidth="1.5" />
      <rect x="34" y="18" width="48" height="52" rx="4" fill={fill} stroke={stroke} strokeWidth="1.5" />
      <rect x="50" y="8" width="48" height="52" rx="4" fill={fill} stroke={stroke} strokeWidth="1.5" />
      <circle cx="74" cy="26" r="8" fill={blue} />
      <path d="M58 48c0-8.8 7.2-12 16-12s16 3.2 16 12v4H58v-4z" fill={blue} />
      <path d="M42 58h24M42 66h16" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function IconErp({ className }: IconProps) {
  return (
    <svg viewBox="0 0 120 96" className={className} aria-hidden>
      <path d="M28 62l18-10 18 10v18l-18 10-18-10V62z" fill={fill} stroke={stroke} strokeWidth="1.5" />
      <path d="M46 52l18-10 18 10v18l-18 10-18-10V52z" fill={muted} stroke={stroke} strokeWidth="1.5" />
      <path d="M64 42l18-10 18 10v18l-18 10-18-10V42z" fill={blue} stroke={stroke} strokeWidth="1.5" />
      <rect x="22" y="18" width="28" height="36" rx="2" fill={fill} stroke={stroke} strokeWidth="1.5" />
      <path d="M28 28h16M28 36h12M28 44h14" stroke={blue} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function IconHrms({ className }: IconProps) {
  return (
    <svg viewBox="0 0 120 96" className={className} aria-hidden>
      <rect x="22" y="24" width="40" height="52" rx="4" fill={fill} stroke={stroke} strokeWidth="1.5" />
      <circle cx="42" cy="42" r="8" fill={blue} />
      <path d="M28 66c2-8 8-12 14-12s12 4 14 12" fill={blue} />
      <rect x="70" y="20" width="34" height="40" rx="3" fill={fill} stroke={stroke} strokeWidth="1.5" />
      <rect x="70" y="20" width="34" height="10" fill={blue} stroke={stroke} strokeWidth="1.5" />
      <path d="M78 40h18M78 48h12" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
      <rect x="86" y="54" width="10" height="8" fill={blue} />
    </svg>
  );
}

export function IconWeb({ className }: IconProps) {
  return (
    <svg viewBox="0 0 120 96" className={className} aria-hidden>
      <rect x="16" y="18" width="88" height="60" rx="5" fill={fill} stroke={stroke} strokeWidth="1.5" />
      <rect x="16" y="18" width="88" height="14" fill={blue} stroke={stroke} strokeWidth="1.5" />
      <circle cx="28" cy="25" r="2.5" fill="#fff" />
      <circle cx="38" cy="25" r="2.5" fill="#fff" />
      <circle cx="48" cy="25" r="2.5" fill="#fff" />
      <rect x="26" y="44" width="28" height="22" rx="2" fill={muted} stroke={stroke} strokeWidth="1.2" />
      <rect x="60" y="44" width="32" height="8" rx="1.5" fill={muted} stroke={stroke} strokeWidth="1.2" />
      <rect x="60" y="58" width="24" height="8" rx="1.5" fill={blue} />
    </svg>
  );
}

export function IconMobile({ className }: IconProps) {
  return (
    <svg viewBox="0 0 120 96" className={className} aria-hidden>
      <rect x="42" y="8" width="36" height="80" rx="6" fill={fill} stroke={stroke} strokeWidth="1.5" />
      <rect x="46" y="16" width="28" height="54" rx="2" fill={muted} />
      <rect x="46" y="16" width="28" height="10" fill={blue} />
      <circle cx="60" cy="50" r="7" fill={fill} stroke={stroke} strokeWidth="1.2" />
      <rect x="52" y="78" width="16" height="4" rx="2" fill={blue} />
    </svg>
  );
}

export function IconCustom({ className }: IconProps) {
  return (
    <svg viewBox="0 0 120 96" className={className} aria-hidden>
      <path d="M36 28h20v16H48l-8 8v-8H28V28h8z" fill={muted} stroke={stroke} strokeWidth="1.5" />
      <path d="M64 28h20v16h8v20H72v-8H64V28z" fill={fill} stroke={stroke} strokeWidth="1.5" />
      <path d="M36 52h20v16h8v8H44v-8H28V52h8z" fill={fill} stroke={stroke} strokeWidth="1.5" />
      <path d="M64 52h20v8h8v20H72v-8H64V52z" fill={blue} stroke={stroke} strokeWidth="1.5" />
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
