"use client";
import Link from "next/link";
import { useState } from "react";
import ExerciseImage from "./ExerciseImage";
import { ClockIcon, LayersIcon } from "./Icons";
import { defaults, minutes } from "@/lib/defaults";

export default function ExerciseCard({ ex }) {
  const [hot, setHot] = useState(false);
  const d = defaults(ex);
  return (
    <Link
      href={`/exercise/${ex.id}`}
      onMouseEnter={() => setHot(true)}
      onMouseLeave={() => setHot(false)}
      onFocus={() => setHot(true)}
      onBlur={() => setHot(false)}
      className="group block overflow-hidden rounded-2xl border border-line bg-card transition-colors hover:border-lime/60"
    >
      <ExerciseImage images={ex.images} alt={ex.name} animate={hot} className="aspect-[16/10] w-full" />
      <div className="p-4">
        <div className="flex flex-wrap gap-1.5">
          <span className="rounded-full bg-lime px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-black">
            {ex.bodyPart}
          </span>
          <span className="rounded-full border border-line px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wide text-muted">
            {ex.type}
          </span>
        </div>
        <h3 className="mt-3 text-lg font-semibold leading-tight">{ex.name}</h3>
        <p className="mt-0.5 text-sm text-muted">{ex.muscle}</p>
        <div className="mt-3 flex gap-4 border-t border-line pt-3 text-xs text-muted">
          <span className="flex items-center gap-1.5">
            <ClockIcon className="text-lime" /> {minutes(ex)} min
          </span>
          <span className="flex items-center gap-1.5">
            <LayersIcon className="text-lime" /> {d.sets} × {d.reps}
          </span>
        </div>
      </div>
    </Link>
  );
}
