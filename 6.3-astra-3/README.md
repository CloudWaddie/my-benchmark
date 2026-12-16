# The Long Queue

A nine-minute film on receipt paper. Serve the repository root over HTTP and open `/6.3-astra-3/film/`. No external images, video or audio are fetched by the film.

`film/cut.js` is the edit and the haptic track; the eight animation units in `film/scenes/` paint into two alternating canvases. `film/optics.js` develops the halftones, misregistration, thermal streaks, paper folds and ink wipes. `film/main.js` ties the picture to the score’s checkout scans and waltz. Tap the ticket icon for credits.

## Audio and export

The delivered stereo mix combines *One Handle Each* with synthesized sound design. It adds cue-level gain rides and EQ to the music-only master. The final MP3 measures −17.4 LUFS integrated, −1.9 dBTP and 17.4 LU of dynamic range. The separate score notes and cue sheet contain spoilers. To reproduce, render the music according to `score/README.md`, then run from the root with that Python environment, FFmpeg and esbuild on PATH:

```sh
python 6.3-astra-3/pavement.py
python 6.3-astra-3/mix.py
python projection/master.py 6.3-astra-3 6.3-astra-3/score/film-mix.flac \
  --seconds 540 --title 'The Long Queue' \
  --credit 'Original score One Handle Each, sampled instruments from VSCO 2 CE (CC0).' \
  --ambience 6.3-astra-3/street.flac --fx 1
python projection/pack.py 6.3-astra-3 the-long-queue
```

The lossless intermediates and instrument cache are not needed to play the film.
