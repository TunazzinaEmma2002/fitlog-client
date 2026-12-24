# How to add exercise videos (FitLog)

The app already plays a video for an exercise if a file with the **exact exercise name** exists.
No code changes needed. If a video is missing, the app shows the normal picture animation.

## 3 steps
1. **Shoot** the exercise on your phone: one rep or a short loop, 2-4 seconds, steady camera, square framing.
2. **Compress and rename** it (see below). The file name must be the id from the table, for example `push-up.mp4`.
3. **Put the file in** `public/videos/` and push to GitHub:
   ```
   git add .
   git commit -m "Add videos for Day 1"
   git push
   ```
   Vercel updates the site by itself in about a minute.

Check your work any time:
```
node scripts/check-videos.mjs
```
It lists what is done, what is missing, and warns about wrong names or very big files.

## Video settings
- Format: **.mp4** (H.264), no sound, 480x480 (square), 2-4 seconds, under **1 MB** each.
- Compress with ffmpeg (install from ffmpeg.org). Change `input.mp4` and the output name:
  ```
  ffmpeg -i input.mp4 -t 4 -vf "scale=480:480:force_original_aspect_ratio=increase,crop=480:480" -an -c:v libx264 -crf 28 -preset veryfast -movflags +faststart push-up.mp4
  ```
  If you want it to loop smoothly, trim the clip so the last frame looks like the first.

## Day by day
Shoot one day at a time. Names for all 48 exercises:

| Exercise | Body part | File name |
|---|---|---|
| Push-Ups | Chest | `push-up.mp4` |
| Incline Dumbbell Press | Chest | `incline-dumbbell-press.mp4` |
| Flat Dumbbell Press | Chest | `flat-dumbbell-press.mp4` |
| Decline Dumbbell Press | Chest | `decline-dumbbell-press.mp4` |
| Barbell Bench Press | Chest | `barbell-bench-press.mp4` |
| Pec Deck Fly | Chest | `pec-deck-fly.mp4` |
| Upper Cable Fly (Low-to-High) | Chest | `upper-cable-fly.mp4` |
| Lower Cable Fly (High-to-Low) | Chest | `lower-cable-fly.mp4` |
| Preacher Curl | Biceps | `preacher-curl.mp4` |
| Concentration Curl | Biceps | `concentration-curl.mp4` |
| Barbell Curl | Biceps | `barbell-curl.mp4` |
| Hammer Curl | Biceps | `hammer-curl.mp4` |
| Pull-Ups | Back | `pull-up.mp4` |
| Conventional Deadlift | Back | `conventional-deadlift.mp4` |
| Lat Pulldown | Back | `lat-pulldown.mp4` |
| Seated Cable Row | Back | `seated-cable-row.mp4` |
| Bent-Over Barbell Row | Back | `bent-over-barbell-row.mp4` |
| T-Bar Row | Back | `t-bar-row.mp4` |
| Back Extensions | Back | `back-extension.mp4` |
| Dumbbell / Barbell Shrugs | Back | `shrug.mp4` |
| Cable Triceps Pushdown | Triceps | `triceps-pushdown.mp4` |
| Overhead Cable Triceps Extension | Triceps | `overhead-triceps-extension.mp4` |
| Skull Crushers | Triceps | `skull-crusher.mp4` |
| Close-Grip Bench Press | Triceps | `close-grip-bench-press.mp4` |
| Rope Triceps Extension | Triceps | `rope-triceps-extension.mp4` |
| Seated Dumbbell Shoulder Press | Shoulders | `seated-dumbbell-shoulder-press.mp4` |
| Cable Front Raise | Shoulders | `cable-front-raise.mp4` |
| Dumbbell Front Raise | Shoulders | `dumbbell-front-raise.mp4` |
| Cable Lateral Raise | Shoulders | `cable-lateral-raise.mp4` |
| Dumbbell Lateral Raise | Shoulders | `dumbbell-lateral-raise.mp4` |
| Reverse Pec Deck Fly | Shoulders | `reverse-pec-deck-fly.mp4` |
| Bent-Over Dumbbell Reverse Fly | Shoulders | `bent-over-reverse-fly.mp4` |
| Cable Crunch | Abs | `cable-crunch.mp4` |
| Hanging Leg Raises | Abs | `hanging-leg-raise.mp4` |
| Plank | Abs | `plank.mp4` |
| Reverse Crunch | Abs | `reverse-crunch.mp4` |
| Russian Twists | Abs | `russian-twist.mp4` |
| Bodyweight Squats | Legs | `bodyweight-squat.mp4` |
| Barbell Back Squats | Legs | `barbell-back-squat.mp4` |
| Leg Extensions | Legs | `leg-extension.mp4` |
| Bulgarian Split Squats | Legs | `bulgarian-split-squat.mp4` |
| Romanian Deadlifts | Legs | `romanian-deadlift.mp4` |
| Lying Leg Curls | Legs | `lying-leg-curl.mp4` |
| Seated Leg Curls | Legs | `seated-leg-curl.mp4` |
| Barbell Hip Thrusts | Legs | `barbell-hip-thrust.mp4` |
| Walking Lunges | Legs | `walking-lunge.mp4` |
| Standing Calf Raises | Legs | `standing-calf-raise.mp4` |
| Seated Calf Raises | Legs | `seated-calf-raise.mp4` |

## Rules
- Only upload videos you filmed yourself, or that you have permission to use.
- Do not upload faces or places you do not want public, the site is public.
