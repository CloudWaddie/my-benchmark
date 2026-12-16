# One More Take — original score

`score.flac` is the complete stereo score. Put its first frame at picture zero. It is 528.000 seconds, 48 kHz, 24-bit, with no codec padding. The delivered master measures −19.0 LUFS integrated, −2.7 dBTP and 13.3 LU loudness range. There are three-count wood taps and musical tape coloration, but **no** door clicks, pool ambience, cassette transport, hiss or voices.

`events.csv` is the performed score exported directly from the render. The 3,804 rows are in chronological order. `time` is the attack in seconds; `duration` is key or bow time in seconds before release and room tails. Timing uses the actual rubato and humanization, not a quantized grid. `midi` uses 60 = C4. `velocity` is 1–127. Pitches on count taps and cymbals select a sample, not a played key. The tape's very small playback-speed fluctuations are applied to the combined sound after recording.

For animation, filter `instrument` to `piano`, `solo_violin` or `count`. The violin section is **not** the daughter. `source=tape` means the mother has already recorded the part. The four deliberate errors are marked `articulation=wrong`. The first three use the same very hard G♯1 piano sample; the fourth uses the violin's G string, two octaves above. Both times the tape reaches this bar the piano plays D2 and carries on.

## Picture cues

| Seconds | Action in the music |
|---:|---|
| 1.35–10.92 | Glockenspiel, harp and high piano send the first five notes across the stereo field. |
| 10.92 / 22.85 / 36 | Clarinet; the ripples accelerate; pizzicato and marimba take over. |
| 55.52 / 68.81 / 75.05 | Wistful clarinet; first solo violin, open A; the room falls quiet. |
| 78 / 78.666667 / 79.333333 | Count I. |
| 80 / 80.012840 | Piano starts; daughter's F♯5–E5–A4, then C♯5–D5. |
| 100.04 / 101.82 / **104** | Last two bars, then G♯1. No musical laughter. |
| 114 / 114.666667 / 115.333333 | Count II. |
| 116 / 120 / 139.84 / 141.63 / **144** | Added flourish; waltz returns with ornaments; same approach and wrong note. |
| 150 / 150.48 / 150.96 / 151.44 | Quicker count; next restart. |
| 158.61 / 165.48 | Two further counts overlap the unfinished music, 0.253 s apart within each group. |
| 175.07 / 185.53 / 188.86 / **190** | Compressed orchestral reprise; final rush; dominant; G♯1 cuts everyone off. |
| 193.37 / 198.48 / 215.88 | Clipped, angry version on the violin; lower strings; piano trails off before the door at 222. |
| 224 / 230.57 / 242.23 / **248** | Harp and clarinet in daylight; strings take flight; rise; first jump. |
| 257–275 | Loss of high frequencies, other side of the tune in minor, lift back through the surface. |
| 275 / 285.08 / 289.69 / 298 / 299.87 | Violin section and flute in counterpoint; shift to F; ascent; last two bars. |
| 301.68 / **302** / 306 / **326** | Intake of breath; full D-major orchestral arrival; muffled fall; hard cut. |
| 329.52 / 342.28 / 354.5 | Piano in D minor; the tune begins to lose notes; only an A remains. |
| 360.72 / 377.78 | A few notes of harp and high bowed strings. The rewind and 384 door are left to foley. |
| 388 / 388.666667 / 389.333333 | Count III on the cassette. |
| 390 / 409.95 / 411.82 / **414** | Piano part alone; familiar run-up; correct D2. |
| 430.0035 / 430.3411 / 430.6513 | Mother adds her daughter's F♯5–E5–A4 on the piano. |
| 437.96 / 446.03 | Cello underneath, then higher strings. |
| 460.019205 / 468.57 / 478.69 | Adult solo violin, first F♯4, then a rising answer and one breath. |
| 480.0113 / 488.21 / 492.18 / 496.32 | Full duet returns; lift to the high register; minor turn; final ascent. |
| 500.02 / 501.82 / 502.5422 / 503.6486 | Familiar two bars; highest live G6; last high C♯6. |
| **504.000000** | Live violin G♯3. Full orchestra disappears. Tape D2 at 504.000, D5 at 504.0134, A2 at 504.3393. |
| 516.2771–516.4796 / **518.5** | Final broken D-major chord; decay ends. Digital silence for the final 9.5 seconds. |

## Sample credits

Salamander Grand Piano v3 by Alexander Holm, [source](https://archive.org/details/SalamanderGrandPianoV3), [FLAC distribution](https://github.com/sfzinstruments/SalamanderGrandPiano). Licensed under [Creative Commons Attribution 3.0](https://creativecommons.org/licenses/by/3.0/). Samples were repitched, filtered, enveloped and mixed, including a simulated cassette recording. Include this credit when distributing the film or the music.

VS Chamber Orchestra: Community Edition, recorded by Sam Gossner and Simon Dalzell, sample cutting by Elan Hickler/Soundemote. [Sample library](https://github.com/sgossner/VSCO-2-CE) · [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Includes the wood taps.

## Recreate the files

Use Python 3.12, curl, FFmpeg, and roughly 2 GB of free disk. Run in this directory:

```sh
python3 -m venv .venv
. .venv/bin/activate
pip install numpy==2.5.5 scipy==1.18.1 soundfile==0.14.0
python library.py
python render.py
python check.py
```

Only `library.py` needs network access for initial setup. It fetches the 312 selected recordings from two pinned Git revisions, not entire libraries. `SCORE_CACHE` overrides the default sample directory `~/.cache/long-way`. The renderer uses fixed seeds. `python render.py --events-only` writes only the event table; `--mix-only` reuses the last raw render under `/tmp/one-more-take/`.

`duet.py` contains the twelve-bar waltz, its variations and the cassette. `air.py` is the opening, the argument and autumn. `orchestra.py` contains the montage and swimming music. `last.py` holds the adult answer and the final orchestration. `notation.py` schedules the players and exports CSV. `perform.py` plays the samples, including connected violin transitions, room responses, tape drift and underwater filtering. `render.py` assembles and masters the score; `check.py` verifies cue timing, continuity, silence, length and loudness.
