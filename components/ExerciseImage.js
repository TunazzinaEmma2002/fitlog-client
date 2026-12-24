"use client";
import { useEffect, useState } from "react";

// Start frame and end frame shown one after the other, like a tiny animation.
// With "reduce motion" turned on in the system, it stays on the first frame.
export default function ExerciseImage({ images, alt, className = "", animate = true }) {
  const [frame, setFrame] = useState(0);
  const [failed, setFailed] = useState(false);
  const list = animate ? images || [] : (images || []).slice(0, 1);

  useEffect(() => {
    setFrame(0);
    if (!animate || list.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setFrame((f) => (f + 1) % list.length), 900);
    return () => clearInterval(t);
  }, [animate, list.length]);

  if (!list.length || failed) {
    return (
      <div className={`flex items-center justify-center bg-card2 text-sm text-muted ${className}`}>No image</div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-card2 ${className}`}>
      {list.map((src, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={src}
          src={src}
          alt={i === 0 ? alt : ""}
          aria-hidden={i === 0 ? undefined : true}
          loading="lazy"
          onError={() => setFailed(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-200 ${
            i === frame ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
}
