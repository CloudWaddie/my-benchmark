# Low Water

A first-person walk through St. Ilse, a fictional village exposed by a drought. The scenery, weather and animations are procedural. There are no downloaded images, rendered videos, external runtime assets, accounts, timers or enemies.

## Play

Use a recent WebGL 2 browser with headphones. From `low-water/`, use Node 22.12+ and run:

```sh
npm ci
npm run dev
```

`npm run build` creates `dist/`, a static site with relative URLs. Serve that folder over HTTP, or deploy it to any static host. `npm run offline` additionally writes a single self-contained `../build/low-water.html` for a full browser. Some phone file viewers block scripts, so use the hosted version there.

| | Desktop | Touch |
|---|---|---|
| Walk | W A S D, Shift for faster movement | Left thumb stick; push to the edge to hurry |
| Look | Move the mouse or use the arrows | Drag the view, including while holding Remember |
| Remember | Hold Space, or toggle with E | Hold the circle, or enable tap mode on the map |
| Pause and map | M or Esc | Map icon |
| Toggle sound | V | Sound icon |

Starting or resuming with the mouse captures it for free look. Esc releases it and pauses. If capture produces almost no motion during the first few seconds of walking, the game releases the cursor without pausing. In free mode, move over the scene to look or hold the cursor near an edge to keep turning. No dragging required.

Press **L** to switch modes, or use **Capture mouse** on the map. The browser remembers an explicit choice. Add `?look=free` to the game URL to start without capture, or `?input=1` to show the local motion readout. Press Enter when prompted at the end of the walk.

Follow the little footprints and compass, or leave the path at any time. The map shows the main destination and small dots for other memories. Hold Remember anywhere to see the living town. At a lit diamond, one press carries the memory through the story; press again to return to the present. The last action is explicit; wander as long as you want before then. Leaving for the title resets the walk. Vibration is optional in supported Android browsers.

## Production notes

The 30 scenery modules under `src/town` build two eras, combined into spatial batches with baked sunlight maps. `src/lens.js` composites the two views during memory changes. `src/path.js` derives the walking directions from the same geometry constraints as player movement. The narrative lives in `src/story.js` and **contains spoilers**.

The score uses three simultaneous 160-second loops and a separately timed ending. The checked-in MP3s include a half-second extra lap on each loop to repair codec edges in Web Audio. To reproduce them, follow [music/README.md](music/README.md) to render the masters, then run `sh music/encode.sh` with FFmpeg installed. Steps, wind, whistles and water are synthesized at runtime.

Adapted recordings: Alexander Holm’s Salamander Grand Piano v3 (CC BY 3.0) and VSCO 2 Community Edition (CC0). Full sample credits and source URLs are in the music notes. Three.js and font license texts are in `public/licenses`.
