"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useStore } from "@/lib/store";
import { defaults, minutes } from "@/lib/defaults";
import ExerciseImage from "@/components/ExerciseImage";
import VoiceButton from "@/components/VoiceButton";
import { BookmarkIcon, CheckIcon } from "@/components/Icons";

export default function ExercisePage() {
  const { id } = useParams();
  const { exercises, exError, reload, byId, plan, saved, addToPlan, removeFromPlan, toggleSaved } = useStore();

  if (exError)
    return (
      <div className="rounded-2xl border border-line bg-card p-6">
        <p className="text-red-400">{exError}</p>
        <button onClick={reload} className="mt-4 rounded-full bg-lime px-4 py-2 text-sm font-semibold text-black">
          Try again
        </button>
      </div>
    );

  if (!exercises)
    return (
      <div className="grid gap-8 md:grid-cols-2">
        <div className="aspect-[4/5] animate-pulse rounded-2xl bg-card" />
        <div className="space-y-4">
          <div className="h-12 w-3/4 animate-pulse rounded bg-card" />
          <div className="h-48 animate-pulse rounded-2xl bg-card" />
        </div>
      </div>
    );

  const ex = byId[id];
  if (!ex)
    return (
      <div className="py-20 text-center">
        <h1 className="text-3xl">Workout not found</h1>
        <Link href="/" className="mt-6 inline-block rounded-full bg-lime px-5 py-2 text-sm font-bold text-black">
          Back to workouts
        </Link>
      </div>
    );

  const d = defaults(ex);
  const inPlan = plan.includes(ex.id);
  const isSaved = saved.includes(ex.id);
  const steps = ex.howTo.split(/(?<=\.)\s+/).filter(Boolean);
  const rows = [
    ["Body part", ex.bodyPart],
    ["Type", ex.type[0].toUpperCase() + ex.type.slice(1)],
    ["Sets", d.sets],
    ["Reps", d.reps],
    ["Rest", `${d.rest} s`],
    ["Duration", `${minutes(ex)} min`],
  ];

  return (
    <div>
      <Link href="/" className="text-sm text-muted hover:text-lime">
        ← All workouts
      </Link>

      <div className="mt-5 grid gap-8 md:grid-cols-2">
        <ExerciseImage images={ex.images} alt={ex.name} className="aspect-[4/5] w-full rounded-2xl border border-line" />

        <div>
          <h1 className="text-4xl font-bold sm:text-5xl">{ex.name}</h1>
          <p className="mt-2 text-muted">
            A {ex.type} lift that works your {ex.muscle.toLowerCase()}.
          </p>
          <div className="mt-4 flex gap-2">
            <span className="rounded-full bg-lime px-3 py-1 text-xs font-bold uppercase text-black">{ex.bodyPart}</span>
            <span className="rounded-full border border-line px-3 py-1 text-xs font-medium uppercase text-muted">
              {ex.type}
            </span>
          </div>

          <dl className="mt-6 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-card">
            {rows.map(([k, v]) => (
              <div key={k} className="flex justify-between px-5 py-3 text-sm">
                <dt className="font-medium uppercase tracking-wide text-muted">{k}</dt>
                <dd className="text-white">{v}</dd>
              </div>
            ))}
          </dl>

          <h2 className="mt-8 text-lg">Instructions</h2>
          <ol className="mt-3 space-y-2 text-[15px] text-[#d6dae1]">
            {steps.map((s, i) => (
              <li key={i} className="flex gap-3">
                <span className="text-muted">{i + 1}.</span>
                <span>{s}</span>
              </li>
            ))}
          </ol>

          <div className="mt-5 rounded-xl border border-lime/30 bg-lime/10 p-4 text-sm text-[#e9f7b8]">
            <span className="font-semibold text-lime">Pro tip: </span>
            {ex.tip}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={() => (inPlan ? removeFromPlan(ex.id) : addToPlan(ex.id))}
              className={`flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-opacity hover:opacity-90 ${
                inPlan ? "border border-lime text-lime" : "bg-lime text-black"
              }`}
            >
              {inPlan ? <CheckIcon /> : null}
              {inPlan ? "In today's plan (remove)" : "Add to today's plan"}
            </button>
            <button
              onClick={() => toggleSaved(ex.id)}
              aria-pressed={isSaved}
              className={`flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-medium transition-colors ${
                isSaved ? "border-lime text-lime" : "border-line text-white hover:border-lime"
              }`}
            >
              <BookmarkIcon /> {isSaved ? "Saved" : "Save for later"}
            </button>
            <VoiceButton ex={ex} />
          </div>
        </div>
      </div>
    </div>
  );
}
