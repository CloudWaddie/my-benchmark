# The Long Way Home

An original 6:36 short for the browser. All visuals, including the title landscape and small SVG emblem, are drawn in code. There are no raster illustrations, video files or third-party requests during playback.

## Watch

Serve `film/` with any static HTTP server that supports byte ranges for audio. For example, `npx serve film`. The exported HTML file can also be opened directly in a modern browser offline. On Android, open the site directly in Chrome over HTTPS for vibration and screen wake lock where supported. Embedded browsers, OS settings and power saving may suppress these features.

Tap Play once. Touch or move to scatter the particles and reveal controls. Space toggles playback, left/right arrows skip ten seconds, M mutes, F toggles fullscreen. The upper-left emblem opens credits. Reduced-motion mode still plays the full score and text, but holds the actors and removes the more intense transitions.

## Edit

- `film/cut.js`: time-coded direction, captions, vibration cues. Times are seconds from the first frame of the score.
- `film/night.js`, `film/drive.js`, `film/train.js`, `film/scenes/`: procedural drawing and animation. Most scenes use a 1500×1000 design space with a central portrait-safe area.
- `film/cinema.js`, `film/lens.js`, `film/dots.js`, `film/air.js`: animation clock, compositing, GPU ink treatments, particle paths and gestures.
- `score/`: original composition, instrument rendering, attribution, and synchronization notes. `foley/`: synthesis and cue sheet.

The site is ready to run without a build. To remake the audio from source, use the environment and rendering steps in `score/README.md`, then run `python ambient.py` in `foley/` and `python mix.py` at the project root with the same environment. `mix.py` also updates the animation's music dynamics. For a single-file edition and source archive, run `python pack.py` with `esbuild` on PATH.

## Credits

Adapted piano samples: [Salamander Grand Piano v3 by Alexander Holm](https://archive.org/details/SalamanderGrandPianoV3), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Strings: [VSCO 2 Community Edition](https://github.com/sgossner/VSCO-2-CE), CC0. Font licenses are in `film/fonts/`.
