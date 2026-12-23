# Exercise library and visual assets

The offline library contains 75 curated entries. Tags overlap. There are 55 strength entries, 4 powerlifting entries, 16 calisthenics entries, 12 cardio entries and 8 yoga poses. The list covers popular movements rather than claiming a universal popularity ranking.

## Selection and attribution

- Cross-checked the movement selection against [StrengthLog’s 2025 analysis](https://www.strengthlog.com/most-popular-exercises/). Its ranking measures the share of logged sets in that platform’s workouts. It informed the strength selection, including both rope and bar pushdowns, and seated and lying leg curls. The other categories are editorial selections.
- Used the public-domain JSON in [Free Exercise DB](https://github.com/yuhonas/free-exercise-db) to identify movements, equipment and primary muscles. Adapted 67 entries with normalized names, one primary volume group and original short cues. The repository distinguishes the JSON license from unresolved rights in upstream photos. No upstream images are included.
- The [JSON snapshot](https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/dist/exercises.json) used during development had 897 entries. SHA-256 `92bc8e1dc8f083023efdf3e10eae7e829e9f64d3d3631d7d268b438b38dc248`. The source field is a zero-based index for this snapshot only. The main branch may change. The stable app ID is independent of that index. The original download is in the ignored local .tools directory.
- The powerlifting tag includes the squat, bench press and conventional and sumo deadlift. See the [International Powerlifting Federation disciplines](https://www.powerlifting.sport/about-ipf/disciplines).
- Yoga entries have no upstream JSON index. The names and brief descriptions were curated separately. References include [Yoga Journal’s pose directory](https://www.yogajournal.com/poses/yoga-by-benefit/) and [sequence examples](https://www.yogajournal.com/practice/yoga-sequences/warm-focus-ashtanga-sun-salutation?scope=anon). Muscle tags for yoga and cardio aid discovery. They have no effect on weight totals.
- The [ACE exercise library](https://www.acefitness.org/resources/everyone/exercise-library/) is a reference for exercise naming and filtering. Cues and drawings are simplified reminders. They have not been independently reviewed by a trainer.

## Bundled artwork

[Exercise illustrations](../web/media/exercises) are original AI-generated 3D-style images with red muscle highlights. The overhead press, back squat and lateral raise show start and finish positions. The remaining 72 entries show one representative pose each. They are illustrative and can contain anatomical or equipment inaccuracies. Text tags determine volume allocation. [Generation prompts](art-prompts.md) document how the artwork was made. Fonts are local Latin subsets of Inter and Barlow Condensed from Fontsource. The [Inter license](../web/media/Inter-LICENSE.txt) and [Barlow license](../web/media/Barlow-LICENSE.txt) ship with the APK.

The original prototype’s [barbell cover](../web/media/plates.jpg) was generated with the built-in image generation tool and packaged as a 1000 × 563 JPEG. The final prompt follows.

> Wide 16:9 black-and-white sports editorial photograph for a workout journal cover. An extreme close-up of a heavy loaded Olympic barbell resting on a gym rack in a near-black gym, photographed from a dynamic three-quarter angle. The focal point is the gleaming machined chrome sleeve pointing diagonally down towards the right edge, surrounded by the deep charcoal circular face of a thick cast iron weight plate and two more thick plates stacked tightly behind it. The large sculptural disks fill the RIGHT half of the image, cropped at top and bottom, with the chrome hub near x=77%, y=45%. On the left the shaft recedes into black shadow. The left 42 percent of the photograph is almost completely black empty negative space for future copy. Tight hard rim light from upper right catches the worn metal ridges and subtle chalk texture. Dramatic monochrome studio advertising photography, realistic tactile metal, crisp highlights and rich black shadows. No people, absolutely no text, no writing or numbers, no logos, no graphics, no border.

## Adding a movement

Add a permanent exercise ID in [catalog.js](../web/catalog.js), choose the matching logging mode, and provide searchable aliases, primary muscle, equipment, types, a short cue and a JPEG in web/media/exercises named for its stable ID. Review both the small and large illustration. Extend tests and counts. Keep IDs and logging units stable for existing workout history.
