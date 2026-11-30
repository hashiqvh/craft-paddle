"use client";

/**
 * Animated isometric modular stack — Tessel-inspired hero visual.
 */

const SIZE = 28;
const DX = SIZE;
const DY = SIZE * 0.58;
const DZ = SIZE * 0.72;

type Cell = { x: number; y: number; z: number; accent?: boolean; delay: number };

function iso(x: number, y: number, z: number) {
  return {
    sx: (x - y) * DX,
    sy: (x + y) * DY - z * DZ,
  };
}

function Cube({
  x,
  y,
  z,
  accent,
  delay,
}: {
  x: number;
  y: number;
  z: number;
  accent?: boolean;
  delay: number;
}) {
  const { sx, sy } = iso(x, y, z);
  const top = accent ? "#2f5bff" : "#f7f8fb";
  const left = accent ? "#2448d6" : "#e4e7ef";
  const right = accent ? "#4a74ff" : "#d0d5e0";
  const stroke = accent ? "#1a2f9e" : "#0f0f0f";
  const depth = DZ * 0.55;

  const topPts = [
    [sx, sy - DY],
    [sx + DX, sy],
    [sx, sy + DY],
    [sx - DX, sy],
  ]
    .map((p) => p.join(","))
    .join(" ");
  const leftPts = [
    [sx - DX, sy],
    [sx, sy + DY],
    [sx, sy + DY + depth],
    [sx - DX, sy + depth],
  ]
    .map((p) => p.join(","))
    .join(" ");
  const rightPts = [
    [sx + DX, sy],
    [sx, sy + DY],
    [sx, sy + DY + depth],
    [sx + DX, sy + depth],
  ]
    .map((p) => p.join(","))
    .join(" ");

  return (
    <g className="hero-cube-cell" style={{ animationDelay: `${delay}ms` }}>
      <polygon points={leftPts} fill={left} stroke={stroke} strokeWidth="1" strokeLinejoin="round" />
      <polygon points={rightPts} fill={right} stroke={stroke} strokeWidth="1" strokeLinejoin="round" />
      <polygon points={topPts} fill={top} stroke={stroke} strokeWidth="1.1" strokeLinejoin="round" />
    </g>
  );
}

function buildCells(): Cell[] {
  const cells: Cell[] = [];
  const n = 4;
  for (let z = 0; z < 3; z++) {
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        cells.push({
          x,
          y,
          z,
          accent: z === 1,
          delay: 90 + (x + y) * 32 + z * 110,
        });
      }
    }
  }
  cells.sort((a, b) => a.x + a.y - (b.x + b.y) || a.z - b.z);
  return cells;
}

const CELLS = buildCells();

export function HeroCube() {
  return (
    <div className="hero-cube relative mx-auto w-full max-w-[480px]" aria-hidden>
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[55%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue/15 blur-3xl" />
      <svg
        viewBox="-150 -50 380 330"
        className="relative z-10 h-auto w-full"
        role="img"
        aria-label="Modular systems stacking block by block"
      >
        <defs>
          <linearGradient id="heroFloor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2f5bff" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#2f5bff" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* isometric dotted floor */}
        <g opacity="0.5">
          {Array.from({ length: 8 }).map((_, row) =>
            Array.from({ length: 8 }).map((_, col) => {
              const { sx, sy } = iso(col - 1.5, row - 1.5, 0);
              return (
                <circle
                  key={`${row}-${col}`}
                  cx={sx}
                  cy={sy + 198}
                  r="1.5"
                  fill="#2f5bff"
                  className="hero-cube-dot"
                  style={{ animationDelay: `${(row + col) * 50}ms` }}
                />
              );
            }),
          )}
        </g>

        <ellipse cx="42" cy="210" rx="110" ry="18" fill="url(#heroFloor)" className="hero-cube-foot" />

        {CELLS.map((c) => (
          <Cube key={`${c.x}-${c.y}-${c.z}`} {...c} />
        ))}

        {/* floating brick that settles into place */}
        <g className="hero-cube-float">
          {(() => {
            const { sx, sy } = iso(4.8, 1.1, 2.6);
            const depth = DZ * 0.55;
            const top = [
              [sx, sy - DY],
              [sx + DX, sy],
              [sx, sy + DY],
              [sx - DX, sy],
            ]
              .map((p) => p.join(","))
              .join(" ");
            const left = [
              [sx - DX, sy],
              [sx, sy + DY],
              [sx, sy + DY + depth],
              [sx - DX, sy + depth],
            ]
              .map((p) => p.join(","))
              .join(" ");
            const right = [
              [sx + DX, sy],
              [sx, sy + DY],
              [sx, sy + DY + depth],
              [sx + DX, sy + depth],
            ]
              .map((p) => p.join(","))
              .join(" ");
            return (
              <>
                <polygon points={left} fill="#2448d6" stroke="#1a2f9e" strokeWidth="1" strokeLinejoin="round" />
                <polygon points={right} fill="#4a74ff" stroke="#1a2f9e" strokeWidth="1" strokeLinejoin="round" />
                <polygon points={top} fill="#2f5bff" stroke="#1a2f9e" strokeWidth="1.1" strokeLinejoin="round" />
              </>
            );
          })()}
        </g>
      </svg>
    </div>
  );
}
