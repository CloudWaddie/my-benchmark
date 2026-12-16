# The Long Way Home — original instrumental score

`score.mp3` is the 256 kb/s stereo listening copy. For the film mix, start `piano.flac` and `strings.flac` together at time zero and sum at unity, with no automatic level compensation. The 24-bit stems include the room, expressive automation and shared peak control. They contain no sound effects. Each decodes to 17,463,600 stereo frames at 44.1 kHz (396.000 seconds). The MP3's container duration includes encoder delay and padding; its gapless decode is also 396.000 seconds.

Measured on the MP3: **−20.4 LUFS integrated**, **−2.3 dBTP**, **12.6 LU loudness range**. If needed, lower the sum under dialogue rather than normalizing the stems separately.

## Sample credits for publication

Salamander Grand Piano v3 by Alexander Holm ([source](https://archive.org/details/SalamanderGrandPianoV3), [FLAC distribution](https://github.com/sfzinstruments/SalamanderGrandPiano)), licensed under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Samples were repitched, filtered, enveloped and mixed for this score.

VS Chamber Orchestra: Community Edition, recorded by Sam Gossner & Simon Dalzell, sample cutting by Elan Hickler/Soundemote ([source](https://github.com/sgossner/VSCO-2-CE), [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)).

## Music and sync

The opening question is A–C–G: two small notes, then a leap. Its answer walks back down F–D–C–A. The child plays it first. Her father gets the same notes an octave lower, in fragments, after the car stops. A separate tiny D–C–G high-register figure marks the front door in both timelines.

| Time (s) | Cue |
|---:|---|
| 1.21 / 1.88 / 2.63 | Pickup, then the leap |
| 29.86 / 45.41 | First bowed strings / turn to minor |
| 64 / 85.70 | Pizzicato ritual / violins enter |
| 110.85 / 111.14 / 111.60 | Door figure |
| 120 / 137.30 / 155.62 | Diminishing bar lengths / acceleration / isolated high D |
| 160 / 193.95 | F minor, low register / bass disappears |
| 218 / 239.60 / 255.40 | Search / broken-note runs / chromatic ascent |
| 272.39 / 275 | Octave outcry / cut to silence |
| 282.85 / 284.44 / 289.18 | Low question, with the leap delayed |
| 312 / 316.37 / 320.53 | Recognition / minor turn / high A |
| 335.25 / 346.06 / 346.80 | Exposed piano / two bass notes |
| 356 / 359.66 / 363.54 | Piano and high strings together / minor turn / last crest |
| 375.08 / 375.42 / 375.95 | Door figure returns |
| 378.68 / 384.28 / 385.81 | Low question / last chord / high G left suspended |
| 390.70–396 | Silence |

## Render

Run from this directory with Python 3.12, `curl`, FFmpeg with libmp3lame and about 1.5 GB free. Only the initial instrument fetch needs network access. Its cache defaults to `~/.cache/long-way`, configurable via `SCORE_CACHE`.

```sh
python3 -m venv .venv
. .venv/bin/activate
pip install numpy==2.5.5 scipy==1.18.1 soundfile==0.14.0
python instruments.py
python film.py
python room.py 1.6
```

`film.py` contains the notation and cue-specific tempo maps. `room.py` performs the notes, convolves each section with a room response, then writes floating-point premixes to `/tmp/home-*.wav`. Its command-line argument is the final gain in dB. The source samples used for this render came from SalamanderGrandPiano revision `3382bf9496bba2486f5ab0de55a264d1dfc38404` and VSCO-2-CE revision `440300901dfe9275fd84e0b7763af1f8443ae62e`.
