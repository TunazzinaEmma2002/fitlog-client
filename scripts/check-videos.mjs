// Run:  node scripts/check-videos.mjs
// Shows which exercises already have a video in public/videos and warns about mistakes.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const IDS = ["push-up", "incline-dumbbell-press", "flat-dumbbell-press", "decline-dumbbell-press", "barbell-bench-press", "pec-deck-fly", "upper-cable-fly", "lower-cable-fly", "preacher-curl", "concentration-curl", "barbell-curl", "hammer-curl", "pull-up", "conventional-deadlift", "lat-pulldown", "seated-cable-row", "bent-over-barbell-row", "t-bar-row", "back-extension", "shrug", "triceps-pushdown", "overhead-triceps-extension", "skull-crusher", "close-grip-bench-press", "rope-triceps-extension", "seated-dumbbell-shoulder-press", "cable-front-raise", "dumbbell-front-raise", "cable-lateral-raise", "dumbbell-lateral-raise", "reverse-pec-deck-fly", "bent-over-reverse-fly", "cable-crunch", "hanging-leg-raise", "plank", "reverse-crunch", "russian-twist", "bodyweight-squat", "barbell-back-squat", "leg-extension", "bulgarian-split-squat", "romanian-deadlift", "lying-leg-curl", "seated-leg-curl", "barbell-hip-thrust", "walking-lunge", "standing-calf-raise", "seated-calf-raise"];

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public", "videos");
const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => !f.startsWith(".")) : [];
const MAX_MB = 1.5;

let ok = 0;
const problems = [];
for (const f of files) {
  const m = f.match(/^(.+)\.mp4$/);
  if (!m) { problems.push(`${f}: must be an .mp4 file`); continue; }
  if (!IDS.includes(m[1])) { problems.push(`${f}: no exercise with this name (check spelling, lowercase, dashes)`); continue; }
  const mb = fs.statSync(path.join(dir, f)).size / 1024 / 1024;
  if (mb > MAX_MB) problems.push(`${f}: ${mb.toFixed(1)} MB is too big, compress it (see VIDEOS.md)`);
  ok++;
}
const have = new Set(files.map((f) => f.replace(/\.mp4$/, "")));
const missing = IDS.filter((id) => !have.has(id));

console.log(`\nVideos ready: ${ok} of ${IDS.length}`);
if (problems.length) { console.log("\nFix these:"); problems.forEach((p) => console.log("  - " + p)); }
if (missing.length) { console.log(`\nStill missing (${missing.length}):`); missing.forEach((id) => console.log("  " + id + ".mp4")); }
console.log("");
