// Animated gym background for the hero: heartbeat line, floating dumbbells and plates, rising sparks.
// Pure CSS/SVG (no images, no JS), and it stops moving if the visitor prefers reduced motion.
const items = [
  { type: "db", left: 6, size: 34, dur: 19, delay: 0 },
  { type: "plate", left: 16, size: 30, dur: 23, delay: 6 },
  { type: "db", left: 30, size: 26, dur: 17, delay: 3 },
  { type: "plate", left: 44, size: 36, dur: 26, delay: 10 },
  { type: "db", left: 58, size: 30, dur: 21, delay: 1 },
  { type: "plate", left: 70, size: 24, dur: 18, delay: 8 },
  { type: "db", left: 82, size: 36, dur: 24, delay: 4 },
  { type: "plate", left: 92, size: 28, dur: 20, delay: 12 },
];
const sparks = Array.from({ length: 16 }, (_, i) => ({
  left: (i * 37) % 100,
  dur: 6 + ((i * 5) % 7),
  delay: (i * 1.3) % 9,
  size: 2 + (i % 3),
}));

function Dumbbell({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="currentColor" aria-hidden="true">
      <rect x="19" y="29" width="26" height="6" rx="2" />
      <rect x="11" y="19" width="8" height="26" rx="3" />
      <rect x="45" y="19" width="8" height="26" rx="3" />
      <rect x="5" y="26" width="6" height="12" rx="2" />
      <rect x="53" y="26" width="6" height="12" rx="2" />
    </svg>
  );
}
function Plate({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="4" aria-hidden="true">
      <circle cx="32" cy="32" r="28" />
      <circle cx="32" cy="32" r="18" strokeWidth="2.5" />
      <circle cx="32" cy="32" r="5" fill="currentColor" />
    </svg>
  );
}

export default function HeroFx() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* big slow-turning weight plate behind the photo */}
      <svg className="hero-plate absolute -right-24 -top-24 h-[28rem] w-[28rem] text-lime" viewBox="0 0 200 200" fill="none" stroke="currentColor">
        <circle cx="100" cy="100" r="96" strokeWidth="3" />
        <circle cx="100" cy="100" r="66" strokeWidth="1.5" strokeDasharray="4 6" />
        <circle cx="100" cy="100" r="14" strokeWidth="3" />
        {Array.from({ length: 8 }, (_, i) => (
          <line key={i} x1="100" y1="114" x2="100" y2="166" strokeWidth="2" transform={`rotate(${i * 45} 100 100)`} />
        ))}
      </svg>

      {/* floating dumbbells and plates */}
      {items.map((it, i) => (
        <span
          key={i}
          className="hero-float absolute bottom-0 text-lime"
          style={{ left: `${it.left}%`, animationDuration: `${it.dur}s`, animationDelay: `-${it.delay}s` }}
        >
          {it.type === "db" ? <Dumbbell size={it.size} /> : <Plate size={it.size} />}
        </span>
      ))}

      {/* rising sparks */}
      {sparks.map((s, i) => (
        <span
          key={i}
          className="hero-spark absolute bottom-0 rounded-full bg-lime"
          style={{ left: `${s.left}%`, width: s.size, height: s.size, animationDuration: `${s.dur}s`, animationDelay: `-${s.delay}s` }}
        />
      ))}

      {/* heartbeat line */}
      <svg className="absolute inset-x-0 bottom-3 h-20 w-full" viewBox="0 0 1200 120" preserveAspectRatio="none" fill="none">
        <path
          className="hero-ecg-base"
          d="M0 60H300L330 60 350 22 375 98 395 40 410 60H700L730 60 750 12 780 104 800 46 815 60H1200"
          stroke="#c6ff00"
          strokeOpacity="0.12"
          strokeWidth="2"
        />
        <path
          className="hero-ecg"
          pathLength="1000"
          d="M0 60H300L330 60 350 22 375 98 395 40 410 60H700L730 60 750 12 780 104 800 46 815 60H1200"
          stroke="#c6ff00"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
