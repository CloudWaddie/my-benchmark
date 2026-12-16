# One More Take

An 8:48 animated short for two instruments. No video or pre-rendered images. Serve the parent repository over HTTP and navigate to `/6.3-astra-2/film/`. The site uses the shared `projection` utilities one level above this directory.

`film/cut.js` contains the edit and vibration cues. `film/scenes/` contains the procedural animation; `film/optics.js` handles the print and lens treatments. The scene clock follows the stereo soundtrack. `film/dynamics.js` is an envelope extracted from that master in three bands.

## Audio

The finished MP3 includes a dedicated mix pass in addition to the original score. The figures in `score/README.md` refer to the **music-only master**. After level automation and mixing the separate sound design stem, the film master measures −17.1 LUFS integrated, −1.8 dBTP and 14.5 LU of dynamic range (EBU R128). See `score/README.md` for detailed credits and a cue map with spoilers.

To reproduce, first follow the instructions there to render the music. With the same Python environment, run the following from the repository root. Intermediate lossless stems are not required for playback and are not checked in.

```sh
(cd 6.3-astra-2/foley && python ambient.py)
python 6.3-astra-2/mix.py
python projection/master.py 6.3-astra-2 6.3-astra-2/score/film-mix.flac \
  --seconds 528 --title 'One More Take' \
  --credit 'Adapted samples: Salamander Grand Piano v3 by Alexander Holm (CC BY 3.0 https://creativecommons.org/licenses/by/3.0/); VSCO 2 CE (CC0).' \
  --ambience 6.3-astra-2/foley/ambient.flac --fx 1 \
  --eq "equalizer=f=3100:width_type=q:w=1.4:g=-1.2:enable='between(t,460,503.95)',highshelf=f=3900:g=-3.7:enable='between(t,518.5,526.27)'"
python projection/pack.py 6.3-astra-2 one-more-take
```
