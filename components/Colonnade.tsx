/**
 * The mandir stands on sixteen pillars. Sixteen are drawn here, with a diya in
 * each of the fifteen openings, lit from the centre outwards when the page loads.
 */
const GAP = 100;
const PILLARS = Array.from({ length: 16 }, (_, i) => 50 + i * GAP);
const BAYS = Array.from({ length: 15 }, (_, i) => 100 + i * GAP);

export function Colonnade({ shikhara = true }: { shikhara?: boolean }) {
  const top = shikhara ? 0 : 236;
  return (
    <svg className="colonnade" viewBox={`0 ${top} 1600 ${560 - top}`} preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="glow" cx="50%" cy="78%" r="60%">
          <stop offset="0" stopColor="#ffb31f" stopOpacity=".75" />
          <stop offset="1" stopColor="#ffb31f" stopOpacity="0" />
        </radialGradient>
        {/* Cusped arch opening, 72 wide */}
        <path id="arch" d="M-36 520V372q0-16 12-20q-2-16 12-20q0-14 12-24q12 10 12 24q14 4 12 20q12 4 12 20V520Z" />
      </defs>
      {shikhara ? (
        <g fill="#a3161a">
          <path d="M690 262c6-92 44-150 92-196h36c48 46 86 104 92 196Z" />
          <path d="M560 262c4-52 26-86 54-112h24c28 26 50 60 54 112ZM908 262c4-52 26-86 54-112h24c28 26 50 60 54 112Z" />
          <path d="M440 262c3-34 18-56 36-74h20c18 18 33 40 36 74ZM1068 262c3-34 18-56 36-74h20c18 18 33 40 36 74Z" />
          <g fill="none" stroke="#f7a416" strokeWidth="3">
            <path d="M745 262c4-78 22-140 47-190M855 262c-4-78-22-140-47-190M800 72v190M712 200q88-22 176 0M734 148q66-18 132 0M762 102q38-10 76 0" />
            <path d="M598 262c2-46 12-82 24-108M654 262c-2-46-12-82-24-108M946 262c2-46 12-82 24-108M1002 262c-2-46-12-82-24-108M572 218q54-14 108 0M920 218q54-14 108 0" />
          </g>
          <g id="kalash">
            <path d="M778 66h44l-6-10h-32ZM786 56q-10-18 14-22q24 4 14 22ZM795 34h10l-5-14Z" />
          </g>
          <path d="M610 150h32l-5-8h-22ZM618 142q-6-12 8-15q14 3 8 15ZM958 150h32l-5-8h-22ZM966 142q-6-12 8-15q14 3 8 15Z" />
          <path d="M474 190h24l-4-7h-16ZM480 183q-5-10 6-13q11 3 6 13ZM1102 190h24l-4-7h-16ZM1108 183q-5-10 6-13q11 3 6 13Z" />
          <path d="M798 2h4v32h-4Z" />
          <path className="flag" d="M802 2q22 8 46 4q-12 8-14 16q-16 2-32-2Z" fill="#c8201f" />
        </g>
      ) : null}
      {/* Lintel */}
      <rect x="0" y="262" width="1600" height="12" fill="#7a0f14" />
      <rect x="0" y="274" width="1600" height="246" fill="#a3161a" />
      <rect x="0" y="280" width="1600" height="3" fill="#f7a416" />
      {/* Openings and diyas */}
      {BAYS.map((x, i) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <use href="#arch" fill="#3d060a" />
          <g className="lamp" style={{ animationDelay: `${0.25 + Math.abs(i - 7) * 0.16}s` }}>
            <use href="#arch" fill="url(#glow)" />
            <path d="M0 462q11 15 5 24q-5 6-10 0q-6-9 5-24Z" fill="#ffd766" />
            <path d="M0 473q5 8 2 12q-2 3-4 0q-3-4 2-12Z" fill="#fff6da" />
          </g>
          <path d="M-19 489q19 8 38 0q-3 18-12 21h-14q-9-3-12-21Z" fill="#f7a416" />
        </g>
      ))}
      {/* Pillars */}
      {PILLARS.map((x) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <path d="M-9 366h18v136H-9Z" fill="#c8201f" />
          <path d="M-14 352h28l-4 14h-20ZM-13 502h26l3 18h-32Z" fill="#f7a416" />
          <path d="M-9 400h18v4H-9ZM-9 464h18v4H-9Z" fill="#f7a416" />
        </g>
      ))}
      {/* Toran: mango leaves and marigolds */}
      {BAYS.map((x) => (
        <g key={x} transform={`translate(${x} 284)`}>
          <path d="M-50 0Q0 34 50 0" fill="none" stroke="#f7a416" strokeWidth="7" strokeLinecap="round" strokeDasharray="0.1 8" />
          {[-30, 0, 30].map((lx) => (
            <path key={lx} d={`M${lx} ${lx ? 9 : 16}q7 11 0 26q-7-15 0-26Z`} fill="#2f8a4c" />
          ))}
        </g>
      ))}
      {/* Steps */}
      <rect x="0" y="520" width="1600" height="14" fill="#f7a416" />
      <rect x="0" y="534" width="1600" height="26" fill="#7a0f14" />
    </svg>
  );
}
