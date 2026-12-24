// The app shows the same simple defaults the routine uses.
export function defaults(ex) {
  if (ex.id === "plank") return { sets: 3, reps: "20-60 s", rest: 60 };
  if (ex.type === "compound") return { sets: 4, reps: "8-12", rest: 120 };
  if (ex.type === "abs") return { sets: 3, reps: "12-20", rest: 60 };
  return { sets: 3, reps: "10-15", rest: 90 };
}

// rough time: about 45 seconds of work per set plus the rest
export function minutes(ex) {
  const d = defaults(ex);
  return Math.round(d.sets * (0.75 + d.rest / 60));
}
