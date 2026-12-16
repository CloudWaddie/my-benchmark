# Browser films and a game

**[Low Water](low-water/)** is a separate first-person 3D game for mobile and desktop. Enter the valley, walk wherever you like and hold Remember to see what stood there. Requires WebGL 2. From `low-water/`, run `npm ci` and `npm run dev`. See the [game notes](low-water/README.md) for production and offline builds.

## Films

Each film is drawn in real time in a browser, with a composed soundtrack and optional haptics. There are no external runtime assets. Serve the repository root over HTTP with byte ranges enabled, e.g. `npx serve .`, and open a film:

| Film | Duration | Entry point |
| --- | ---: | --- |
| The Long Way Home | 6:36 | [6.3-astra-1/film/](6.3-astra-1/film/) |
| One More Take | 8:48 | [6.3-astra-2/film/](6.3-astra-2/film/) |
| The Long Queue | 9:00 | [6.3-astra-3/film/](6.3-astra-3/film/) |

In a supported Android browser, use a direct HTTPS tab for vibration. System settings and embedded browsers may suppress it. All films play hands-free after a single tap. Tap the scene to reveal controls or scatter light. Space pauses/resumes, arrows seek, M mutes and F toggles fullscreen where supported. Tap the title-page emblem for music credits.

Film 1 has its own player. The `projection` directory contains the newer player, compositing library and export tools. Source sites work without a build. To make a portable HTML edition, deployable folder and source archive, install `esbuild` on PATH, then run `python3 projection/pack.py 6.3-astra-2 one-more-take` at the repository root. Outputs go in `build/`.
