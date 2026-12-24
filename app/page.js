"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useStore } from "@/lib/store";
import { minutes } from "@/lib/defaults";
import ExerciseCard from "@/components/ExerciseCard";
import ExerciseImage from "@/components/ExerciseImage";

const BODY_PARTS = ["Chest", "Biceps", "Back", "Triceps", "Shoulders", "Abs", "Legs"];
const SORTS = [
  { value: "featured", label: "Featured" },
  { value: "name", label: "Name A–Z" },
  { value: "duration", label: "Duration" },
];

export default function WorkoutsPage() {
  const { exercises, exError, reload, byId } = useStore();
  const [q, setQ] = useState("");
  const [part, setPart] = useState("");
  const [sort, setSort] = useState("featured");

  const list = useMemo(() => {
    if (!exercises) return [];
    const t = q.trim().toLowerCase();
    let r = exercises.filter(
      (e) => (!part || e.bodyPart === part) && (!t || `${e.name} ${e.muscle} ${e.bodyPart}`.toLowerCase().includes(t))
    );
    if (sort === "name") r = [...r].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "duration") r = [...r].sort((a, b) => minutes(a) - minutes(b));
    return r;
  }, [exercises, q, part, sort]);

  const hero = byId["barbell-bench-press"];

  return (
    <div>
      <section className="grid items-center gap-6 rounded-3xl border border-line bg-card p-6 sm:p-10 md:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lime">Workout library</p>
          <h1 className="mt-4 text-4xl font-bold leading-[1.05] sm:text-6xl">
            Train with intent.
            <br />
            Log every set.
          </h1>
          <p className="mt-4 max-w-md text-muted">
            FitLog is a dark, no-nonsense gym companion: pick a lift, lock it into today&apos;s plan, and watch the
            week&apos;s work add up.
          </p>
          <a
            href="#library"
            className="mt-6 inline-block rounded-md bg-lime px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-black transition-opacity hover:opacity-90"
          >
            Browse workouts
          </a>
        </div>
        <div className="mx-auto w-full max-w-sm">
          {hero ? (
            <ExerciseImage images={hero.images} alt={hero.name} className="aspect-square w-full rounded-2xl" />
          ) : (
            <div className="aspect-square w-full animate-pulse rounded-2xl bg-card2" />
          )}
        </div>
      </section>

      <section id="library" className="scroll-mt-24 pt-12">
        <h2 className="text-3xl font-bold">The Library</h2>
        <p className="mt-1 text-sm text-muted">
          {exercises ? `${exercises.length} lifts` : "Lifts"} covering every major muscle group.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <label className="flex-1">
            <span className="sr-only">Search workouts</span>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search e.g. press, curl, squat"
              className="w-full rounded-xl border border-line bg-card px-4 py-2.5 text-white placeholder:text-muted focus:border-lime focus:outline-none"
            />
          </label>
          <label className="flex items-center gap-2 text-sm text-muted">
            Sort by
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-xl border border-line bg-card px-3 py-2.5 text-white focus:border-lime focus:outline-none"
            >
              {SORTS.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {["", ...BODY_PARTS].map((p) => (
            <button
              key={p || "all"}
              onClick={() => setPart(p)}
              aria-pressed={part === p}
              className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                part === p ? "border-lime bg-lime font-semibold text-black" : "border-line bg-card text-muted hover:text-white"
              }`}
            >
              {p || "All"}
            </button>
          ))}
        </div>

        {exError && (
          <div className="mt-8 rounded-2xl border border-line bg-card p-6">
            <p className="text-red-400">{exError}</p>
            <button onClick={reload} className="mt-4 rounded-full bg-lime px-4 py-2 text-sm font-semibold text-black">
              Try again
            </button>
          </div>
        )}

        {!exError && !exercises && (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-72 animate-pulse rounded-2xl bg-card" />
            ))}
            <p className="sr-only">Loading workouts…</p>
          </div>
        )}

        {exercises && list.length === 0 && (
          <p className="mt-12 text-center text-muted">No workout found. Try another word.</p>
        )}

        {list.length > 0 && (
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((e) => (
              <li key={e.id}>
                <ExerciseCard ex={e} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
