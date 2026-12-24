"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { PLAN_CAP, dateKey, useStore } from "@/lib/store";
import { defaults, minutes } from "@/lib/defaults";
import ExerciseImage from "@/components/ExerciseImage";
import VoiceButton from "@/components/VoiceButton";
import { CheckIcon, ClockIcon, FlameIcon, LayersIcon } from "@/components/Icons";

const WEEK = ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];

function weekDays() {
  const now = new Date();
  const start = new Date(now); // week starts on Saturday
  start.setDate(now.getDate() - ((now.getDay() + 1) % 7));
  return WEEK.map((label, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    return { label, key: dateKey(d), today: dateKey(d) === dateKey(now) };
  });
}

export default function PlanPage() {
  const { byId, exercises, exError, plan, saved, history, streak, doneToday, removeFromPlan, toggleSaved, markDone, ready } =
    useStore();
  const [tab, setTab] = useState("today");
  const [sort, setSort] = useState("added");

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("tab") === "saved") setTab("saved");
  }, []);

  const ids = tab === "today" ? plan : saved;
  const items = useMemo(() => {
    let r = ids.map((id) => byId[id]).filter(Boolean);
    if (sort === "duration") r = [...r].sort((a, b) => minutes(a) - minutes(b));
    if (sort === "name") r = [...r].sort((a, b) => a.name.localeCompare(b.name));
    return r;
  }, [ids, byId, sort]);

  const planItems = plan.map((id) => byId[id]).filter(Boolean);
  const totalSets = planItems.reduce((n, e) => n + defaults(e).sets, 0);
  const totalMin = planItems.reduce((n, e) => n + minutes(e), 0);
  const week = weekDays();

  if (exError) return <p className="rounded-2xl border border-line bg-card p-6 text-red-400">{exError}</p>;

  return (
    <div>
      <h1 className="text-4xl font-bold sm:text-5xl">My Plan</h1>
      <p className="mt-2 text-muted">
        Cap of {PLAN_CAP === 5 ? "five" : PLAN_CAP} lifts for today. Finish them, then load more.
      </p>

      <section className="mt-6 grid divide-y divide-line rounded-2xl border border-line bg-card sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {[
          ["Exercises", planItems.length],
          ["Sets", totalSets],
          ["Minutes", totalMin],
        ].map(([k, v]) => (
          <div key={k} className="p-6">
            <p className="text-sm text-muted">{k}</p>
            <p className={`mt-1 font-display text-5xl font-bold ${k === "Exercises" ? "text-lime" : "text-white"}`}>{v}</p>
          </div>
        ))}
      </section>

      <section className="mt-4 rounded-2xl border border-line bg-card p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className={`flex h-11 w-11 items-center justify-center rounded-full ${streak ? "bg-lime text-black" : "bg-card2 text-muted"}`}>
              <FlameIcon width={22} height={22} />
            </span>
            <div>
              <p className="font-display text-2xl font-semibold uppercase">Iron Will · {streak} day streak</p>
              <p className="text-sm text-muted">
                {doneToday.length
                  ? `${doneToday.length} lift${doneToday.length > 1 ? "s" : ""} finished today. Streak is safe.`
                  : streak
                  ? "Finish one lift today to keep it alive."
                  : "Finish one lift today to start your streak."}
              </p>
            </div>
          </div>
          <ul className="flex gap-1.5" aria-label="This week">
            {week.map((d) => {
              const done = (history[d.key]?.length || 0) > 0;
              return (
                <li
                  key={d.key}
                  title={d.key}
                  className={`flex h-10 w-10 flex-col items-center justify-center rounded-lg border text-[10px] ${
                    done ? "border-lime bg-lime text-black" : d.today ? "border-lime/60 text-white" : "border-line text-muted"
                  }`}
                >
                  {done ? <CheckIcon strokeWidth={3} /> : <span className="h-3.5" />}
                  {d.label}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex rounded-xl border border-line bg-card p-1 text-sm" role="tablist">
          {[
            ["today", `Today's Plan (${plan.length})`],
            ["saved", `Saved (${saved.length})`],
          ].map(([v, label]) => (
            <button
              key={v}
              role="tab"
              aria-selected={tab === v}
              onClick={() => setTab(v)}
              className={`rounded-lg px-4 py-2 transition-colors ${tab === v ? "bg-card2 font-semibold text-white" : "text-muted hover:text-white"}`}
            >
              {label}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-sm text-muted">
          Sort by
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-xl border border-line bg-card px-3 py-2 text-white focus:border-lime focus:outline-none"
          >
            <option value="added">Added</option>
            <option value="duration">Duration</option>
            <option value="name">Name A–Z</option>
          </select>
        </label>
      </div>

      {(!exercises || !ready) && <div className="mt-4 h-24 animate-pulse rounded-2xl bg-card" />}

      {exercises && ready && items.length === 0 && (
        <div className="mt-4 rounded-2xl border border-dashed border-line px-6 py-16 text-center">
          <h2 className="text-2xl">Nothing here yet</h2>
          <p className="mt-2 text-sm text-muted">Browse the library and add a lift to get today moving.</p>
          <Link href="/" className="mt-6 inline-block rounded-full bg-lime px-6 py-2.5 text-sm font-bold text-black">
            Go to workouts
          </Link>
        </div>
      )}

      <ul className="mt-4 space-y-3">
        {items.map((e) => {
          const d = defaults(e);
          return (
            <li key={e.id} className="flex flex-wrap items-center gap-4 rounded-2xl border border-line bg-card p-3 sm:flex-nowrap">
              <ExerciseImage images={e.images} alt={e.name} animate={false} className="h-16 w-28 shrink-0 rounded-lg" />
              <div className="min-w-0 flex-1">
                <h3 className="truncate text-lg font-semibold">{e.name}</h3>
                <p className="text-sm text-muted">{e.bodyPart}</p>
                <p className="mt-1 flex gap-4 text-xs text-muted">
                  <span className="flex items-center gap-1.5">
                    <ClockIcon className="text-lime" /> {minutes(e)} min
                  </span>
                  <span className="flex items-center gap-1.5">
                    <LayersIcon className="text-lime" /> {d.sets} × {d.reps}
                  </span>
                </p>
              </div>
              <div className="flex items-center gap-2">
                {tab === "today" && (
                  <VoiceButton ex={e} label="Start round" intro="Round starts now. Get ready." className="!rounded-full !px-4 !py-2" />
                )}
                <Link href={`/exercise/${e.id}`} className="rounded-full border border-line px-4 py-2 text-sm hover:border-lime">
                  View Details
                </Link>
                {tab === "today" && (
                  <button
                    onClick={() => markDone(e.id)}
                    className="flex items-center gap-1.5 rounded-full bg-lime px-4 py-2 text-sm font-bold text-black hover:opacity-90"
                  >
                    <CheckIcon strokeWidth={3} /> Mark as Done
                  </button>
                )}
                <button
                  onClick={() => (tab === "today" ? removeFromPlan(e.id) : toggleSaved(e.id))}
                  aria-label={`Remove ${e.name}`}
                  className="px-2 py-2 text-muted hover:text-white"
                >
                  ✕
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
