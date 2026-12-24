"use client";
import { useEffect, useState } from "react";
import ExerciseImage from "./ExerciseImage";

// If a video named after the exercise id exists in /public/videos (e.g. push-up.mp4),
// it plays here. If not, we fall back to the two-frame picture animation.
export default function ExerciseMedia({ ex, className = "" }) {
  const [failed, setFailed] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    setFailed(false);
    setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, [ex.id]);

  if (failed) return <ExerciseImage images={ex.images} alt={ex.name} className={className} />;

  return (
    <div className={`relative overflow-hidden bg-card2 ${className}`}>
      <video
        key={ex.id}
        src={`/videos/${ex.id}.mp4`}
        poster={ex.images?.[0]}
        autoPlay={!still}
        loop
        muted
        playsInline
        preload="metadata"
        controls={still}
        aria-label={`${ex.name} demonstration`}
        onError={() => setFailed(true)}
        className="absolute inset-0 h-full w-full object-cover"
      />
    </div>
  );
}
