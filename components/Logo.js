// bare = lime dumbbell only (header/footer); default = lime rounded square (splash)
export default function Logo({ size = 32, className = "", bare = false }) {
  const bars = (
    <>
      <rect x="19" y="29" width="26" height="6" rx="2" />
      <rect x="11" y="19" width="8" height="26" rx="3" />
      <rect x="45" y="19" width="8" height="26" rx="3" />
      <rect x="5" y="26" width="6" height="12" rx="2" />
      <rect x="53" y="26" width="6" height="12" rx="2" />
    </>
  );
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
      {bare ? (
        <g fill="#c6ff00" transform="rotate(-45 32 32)">{bars}</g>
      ) : (
        <>
          <rect width="64" height="64" rx="14" fill="#c6ff00" />
          <g fill="#0d1015">{bars}</g>
        </>
      )}
    </svg>
  );
}
