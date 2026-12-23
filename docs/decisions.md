# Product notes · v0.2

The MVP is a personal Android workout journal. A repeated set should take a single confirmation when the previous numbers still apply. The quick path is Routines → Start → Done → Finish. The only other top-level destination is Profile.

## Selected layout

Logbook is the chosen design. Routines shows weekly numbers followed by start buttons. Workouts show every movement on one scrollable screen to make switching exercises easy. The timer and volume stay visible as the workout scrolls. Profile puts recent workouts before the calendar.

The [interactive demo](../design.html) resets sample data when you choose a screen. Upgrades ignore the former layout preference. The journal and any active session carry over.

The interface is monochrome. The 3D-style reference images use red for working muscles. Tap an exercise name during training for a larger illustration and a movement description.

## Current rules to try

| Area | Pilot behavior |
| --- | --- |
| Planning | Five starter routines are editable. Each movement appears at most once per routine. Tap its name to change planned sets. Drag a handle to reorder in the builder, during training or in the compact Exercise order list. Keyboard users can focus a handle and press Up or Down. |
| Logging | Previous results are prefilled but start unchecked. A check confirms a set. Tap its number to remove a row. Leave the final row unchecked to skip a movement. |
| Load | Enter total external kg across both hands. For unilateral sets, count the reps performed at that entered load. A bodyweight movement can have added kg. Body mass is excluded. |
| Volume | Sum external kg × reps on checked sets. Each exercise contributes to one primary group so the breakdown adds up to the total. Time and distance stay separate. |
| Prior performance | Most recent earlier completed session containing that exercise, across all routines. Reordering preserves the exercise association. |
| New records | Compare the best single set with all earlier attempts. Track highest weight for lifts, reps and added kg for bodyweight, longest hold, greatest recorded distance, or longest timed effort. A first observation establishes a baseline. |
| Notable changes | Show changes of at least 10% in total volume, set count or duration relative to the prior session with the same routine ID. Skip zero baselines. This includes changes caused by editing a template. |
| History | A workout belongs to its local start day. Profile shows all-time totals, a Monday-first calendar and history. Tap a history row to reopen its recap or the pencil to correct date, duration, set values or order. |
| Measurements | Optional gender is a profile field only and has no effect on calculations or artwork. Also supports current age, weight in kg and height in cm. BMI is derived from kg divided by height in metres squared. [CDC formula and limitations](https://www.cdc.gov/bmi/about/index.html) |
| Recovery | One active workout at a time. Elapsed time includes breaks and time in the background. The active workout can be resumed after a restart. Unsaved routine and profile forms are temporary. |

## Next product decisions

1. Confirm total dumbbell load versus per-hand load before expanding reports. A change would require a data migration.
2. Decide whether best load, reps at a given weight, or estimated maximum is the most useful record. The current build does not estimate a one-rep maximum.
3. Consider a local backup and restore feature before relying on the app as the only copy of a long training history.

Online sharing, video lookup and cloud storage are future work. There are no accounts, sync services, online queries or embedded tracking tools in this build.
