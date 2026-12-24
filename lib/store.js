"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { api } from "./api";

export const PLAN_CAP = 5;
const KEY = "fitlog:v1";
const Ctx = createContext(null);

export function dateKey(d = new Date()) {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

// Iron Will streak: days in a row with at least one finished lift.
// If today is still empty, yesterday keeps the streak alive.
function calcStreak(history) {
  const has = (k) => (history[k]?.length ?? 0) > 0;
  const d = new Date();
  if (!has(dateKey(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (has(dateKey(d))) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

export function StoreProvider({ children }) {
  const [exercises, setExercises] = useState(null);
  const [exError, setExError] = useState("");
  const [plan, setPlan] = useState([]);
  const [saved, setSaved] = useState([]);
  const [history, setHistory] = useState({});
  const [ready, setReady] = useState(false);
  const [toast, setToast] = useState("");
  const timer = useRef(null);

  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || "{}");
      if (Array.isArray(s.plan)) setPlan(s.plan);
      if (Array.isArray(s.saved)) setSaved(s.saved);
      if (s.history && typeof s.history === "object") setHistory(s.history);
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify({ plan, saved, history }));
    } catch {}
  }, [plan, saved, history, ready]);

  const load = useCallback(() => {
    setExError("");
    api("/api/exercises")
      .then((r) => setExercises(r.data))
      .catch((e) => setExError(e.message));
  }, []);
  useEffect(() => {
    load();
  }, [load]);

  const say = useCallback((m) => {
    setToast(m);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(""), 2600);
  }, []);

  const addToPlan = useCallback(
    (id) => {
      if (plan.includes(id)) return say("Already in today's plan.");
      if (plan.length >= PLAN_CAP) return say(`Plan is full (${PLAN_CAP} lifts). Finish one first.`);
      setPlan([...plan, id]);
      say("Added to today's plan.");
    },
    [plan, say]
  );
  const removeFromPlan = useCallback((id) => setPlan((p) => p.filter((x) => x !== id)), []);
  const toggleSaved = useCallback(
    (id) => {
      const has = saved.includes(id);
      setSaved(has ? saved.filter((x) => x !== id) : [...saved, id]);
      say(has ? "Removed from saved." : "Saved for later.");
    },
    [saved, say]
  );
  const markDone = useCallback(
    (id) => {
      setPlan((p) => p.filter((x) => x !== id));
      setHistory((h) => {
        const k = dateKey();
        const list = h[k] || [];
        return list.includes(id) ? h : { ...h, [k]: [...list, id] };
      });
      say("Nice work. Marked as done.");
    },
    [say]
  );

  const byId = useMemo(() => Object.fromEntries((exercises || []).map((e) => [e.id, e])), [exercises]);
  const streak = useMemo(() => calcStreak(history), [history]);
  const doneToday = history[dateKey()] || [];

  const value = {
    exercises, exError, reload: load, byId, ready,
    plan, saved, history, streak, doneToday,
    addToPlan, removeFromPlan, toggleSaved, markDone, toast,
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  return useContext(Ctx);
}
