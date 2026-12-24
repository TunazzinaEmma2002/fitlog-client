// Original cartoon character doing dumbbell curls. Pure SVG + CSS, no images.
// Arms curl one after the other, the body bounces, eyes blink, sweat drips.
// With "reduce motion" turned on, it stands still.
const SKIN = "#f6c9a8";
const HAIR = "#231a33";

function Arm({ side }) {
  const left = side === "left";
  const sx = left ? 150 : 250; // shoulder x
  const ex = left ? 136 : 264; // elbow x
  const hx = ex; // hand x (forearm hangs straight down at rest)
  return (
    <g>
      <line x1={sx} y1="216" x2={ex} y2="272" stroke={SKIN} strokeWidth="22" strokeLinecap="round" />
      <g className={left ? "lifter-forearm lifter-left" : "lifter-forearm lifter-right"} style={{ transformOrigin: `${ex}px 272px` }}>
        <line x1={ex} y1="272" x2={hx} y2="326" stroke={SKIN} strokeWidth="20" strokeLinecap="round" />
        <rect x={hx - 30} y="326" width="60" height="8" rx="3" fill="#8b93a1" />
        <rect x={hx - 38} y="311" width="12" height="38" rx="4" fill="#dfe5ee" />
        <rect x={hx + 26} y="311" width="12" height="38" rx="4" fill="#dfe5ee" />
        <rect x={hx - 38} y="318" width="12" height="4" fill="#c6ff00" />
        <rect x={hx + 26} y="318" width="12" height="4" fill="#c6ff00" />
        <circle cx={hx} cy="330" r="13" fill={SKIN} />
      </g>
    </g>
  );
}

export default function HeroLifter({ className = "" }) {
  return (
    <svg viewBox="0 0 400 420" className={className} role="img" aria-label="Cartoon athlete doing dumbbell curls">
      <defs>
        <radialGradient id="lifterGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#c6ff00" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#c6ff00" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="200" cy="215" r="185" fill="url(#lifterGlow)" className="lifter-glow" />
      <ellipse cx="200" cy="394" rx="100" ry="12" fill="#000" opacity="0.45" />

      <g className="lifter-bounce">
        {/* legs + shoes */}
        <rect x="160" y="320" width="34" height="62" rx="14" fill={SKIN} />
        <rect x="206" y="320" width="34" height="62" rx="14" fill={SKIN} />
        <ellipse cx="177" cy="385" rx="26" ry="11" fill="#fff" />
        <ellipse cx="223" cy="385" rx="26" ry="11" fill="#fff" />
        <rect x="153" y="383" width="48" height="4" rx="2" fill="#c6ff00" />
        <rect x="199" y="383" width="48" height="4" rx="2" fill="#c6ff00" />
        {/* shorts */}
        <rect x="148" y="292" width="104" height="48" rx="16" fill="#1b2433" />
        <rect x="148" y="300" width="104" height="5" fill="#c6ff00" opacity="0.8" />

        {/* torso + tank top */}
        <rect x="185" y="172" width="30" height="30" rx="10" fill={SKIN} />
        <rect x="146" y="196" width="108" height="108" rx="34" fill="#c6ff00" />
        <text x="200" y="266" textAnchor="middle" fontSize="34" fontWeight="700" fill="#0d1015" fontFamily="Oswald, Arial Narrow, sans-serif">
          FL
        </text>

        <Arm side="left" />
        <Arm side="right" />

        {/* head */}
        <circle cx="136" cy="124" r="11" fill={SKIN} />
        <circle cx="264" cy="124" r="11" fill={SKIN} />
        <circle cx="200" cy="118" r="64" fill={SKIN} />
        <path d="M132 120C124 22 276 22 268 120C258 98 240 86 200 86C160 86 142 98 132 120Z" fill={HAIR} />
        <path d="M132 120C128 150 134 164 140 170C142 146 140 130 138 112Z M268 120C272 150 266 164 260 170C258 146 260 130 262 112Z" fill={HAIR} />
        <path d="M160 70C176 52 224 52 242 70" stroke="#4a3a66" strokeWidth="5" strokeLinecap="round" fill="none" />
        <rect x="137" y="92" width="126" height="13" rx="6.5" fill="#fff" />
        <rect x="137" y="96" width="126" height="4" fill="#c6ff00" />

        <g className="lifter-eyes" style={{ transformOrigin: "200px 126px" }}>
          <ellipse cx="174" cy="126" rx="11" ry="14" fill="#1b1530" />
          <ellipse cx="226" cy="126" rx="11" ry="14" fill="#1b1530" />
          <circle cx="170" cy="120" r="4.5" fill="#fff" />
          <circle cx="222" cy="120" r="4.5" fill="#fff" />
          <circle cx="178" cy="132" r="2" fill="#fff" />
          <circle cx="230" cy="132" r="2" fill="#fff" />
        </g>
        <path d="M158 108 188 113M242 108 212 113" stroke={HAIR} strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="156" cy="148" rx="10" ry="6" fill="#ff8fa3" opacity="0.65" />
        <ellipse cx="244" cy="148" rx="10" ry="6" fill="#ff8fa3" opacity="0.65" />
        <path d="M187 150Q200 166 213 150Z" fill="#8a2f45" />
        <path d="M193 155Q200 161 207 155" fill="#ff8fa3" />

        {/* sweat */}
        <path className="lifter-sweat" d="M268 86C262 98 260 102 268 106C276 102 274 98 268 86Z" fill="#7dd3fc" />
      </g>

      {/* +1 for every curl */}
      <text className="lifter-plus lifter-plus-l" x="92" y="190" fontSize="30" fontWeight="700" fill="#c6ff00" fontFamily="Oswald, Arial Narrow, sans-serif">
        +1
      </text>
      <text className="lifter-plus lifter-plus-r" x="276" y="190" fontSize="30" fontWeight="700" fill="#c6ff00" fontFamily="Oswald, Arial Narrow, sans-serif">
        +1
      </text>
    </svg>
  );
}
