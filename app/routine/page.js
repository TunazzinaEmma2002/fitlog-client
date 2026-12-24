"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

// The week starts on Saturday (Day 1) and Friday is the rest day.
const SHORT = ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];

function todayDay() {
  // getDay(): Sun=0 ... Fri=5, Sat=6  ->  Sat=1, Sun=2 ... Thu=6, Fri=7
  return ((new Date().getDay() + 1) % 7) + 1;
}

export default function RoutinePage() {
  const [days, setDays] = useState(null);
  const [guide, setGuide] = useState(null);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    setSelected(todayDay());
    api("/api/routine")
      .then((r) => {
        setDays(r.data);
        setGuide(r.guidelines);
      })
      .catch((e) => setError(e.message));
  }, []);

  if (error)
    return (
      <div className="rounded-2xl border border-line bg-card p-6">
        <p className="text-red-400">{error}</p>
        <button onClick={() => location.reload()} className="mt-4 rounded-full bg-lime px-4 py-2 text-sm font-semibold text-black">
          Try again
        </button>
      </div>
    );

  if (!days || !selected)
    return (
      <div className="space-y-3">
        <div className="h-10 w-48 animate-pulse rounded bg-card" />
        <div className="h-24 animate-pulse rounded-2xl bg-card" />
        <div className="h-24 animate-pulse rounded-2xl bg-card" />
      </div>
    );

  const day = days.find((d) => d.day === selected);
  const isToday = selected === todayDay();

  return (
    <div>
      <p className="text-sm font-medium text-lime">{isToday ? "Today's session" : `Day ${day.day}`}</p>
      <h1 className="mt-1 text-4xl font-bold leading-tight sm:text-5xl">{day.title}</h1>

      <div className="mt-6 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Week">
        {days.map((d) => (
          <button
            key={d.day}
            role="tab"
            aria-selected={d.day === selected}
            onClick={() => setSelected(d.day)}
            className={`min-w-[3.6rem] shrink-0 rounded-xl border px-3 py-2 text-center transition-colors ${
              d.day === selected ? "border-lime bg-lime text-black" : "border-line bg-card text-muted hover:text-white"
            }`}
          >
            <span className="block text-xs">{SHORT[d.day - 1]}</span>
            <span className="font-display text-lg">{d.isRest ? "Rest" : `D${d.day}`}</span>
          </button>
        ))}
      </div>

      {day.isRest ? (
        <div className="mt-6 rounded-2xl border border-line bg-card p-6">
          <h2 className="text-2xl">Rest and recover</h2>
          <p className="mt-2 text-[#d6dae1]">{day.focus}</p>
        </div>
      ) : (
        <div className="mt-6 space-y-6">
          {day.groups.map((g) => (
            <section key={g.name}>
              <h2 className="mb-3 text-lg text-lime">{g.name}</h2>
              <ul className="space-y-2">
                {g.exercises.map((e, i) => (
                  <li key={e.id}>
                    <Link
                      href={`/exercise/${e.id}`}
                      className="flex w-full items-center gap-4 rounded-xl border border-line bg-card px-4 py-3 transition-colors hover:border-lime"
                    >
                      <span className="w-6 font-display text-xl text-muted">{i + 1}</span>
                      <span className="flex-1 font-medium">{e.name}</span>
                      <span className="text-right text-sm">
                        <span className="font-display text-lg text-lime">
                          {e.sets} × {e.reps}
                        </span>
                        <span className="block text-xs text-muted">rest {e.restSec}s</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}

      {guide && (
        <section className="mt-10 rounded-2xl border border-line bg-card p-5">
          <h2 className="text-lg text-lime">Training guidelines</h2>
          <dl className="mt-3 grid gap-4 sm:grid-cols-2">
            {Object.entries(guide).map(([k, v]) => (
              <div key={k}>
                <dt className="text-xs uppercase tracking-wider text-muted">{k.replace(/([A-Z])/g, " $1")}</dt>
                <dd className="mt-1 text-sm text-[#d6dae1]">{v}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
    </div>
  );
}
