# One Handle Each

An original score for *The Long Queue*. 9:00.000, no speech.

Two identical C’s, and then the effort of reaching up a fifth. That is the till,
the opening of the dance, and the two men taking hold of something together. In
the last room only one player makes the pickup. A machine quietly supplies the
missing note.

## For the edit

Lay **the-long-queue.flac** at 00:00:00.000 at unity gain. This is a stereo
48 kHz / 24-bit master, 25,920,000 frames. FFmpeg EBU R128: **−19.0 LUFS
integrated, −2.4 dBTP, LRA 17.4 LU**. The loudest 400 ms begins at 492.4 s.
Leave headroom for the other sound layers. There is no dialogue, foley of the
bag, walking, doors or general supermarket walla on this track. The print heads,
gate catches, intermittent electric hum and till tones are part of the music.

- **cues.csv** — 45 contiguous picture cues, in seconds. Start inclusive, end exclusive.
- **notes.csv** — 5,693 pitched note onsets, time in seconds, scientific pitch
  (C4 = MIDI 60), MIDI number, velocity (1–127), instrument and gate duration
  in seconds. Includes pitched mechanical sounds. These are performance
  instructions, not a transcription of the mixed audio. A sample attack can
  take a few milliseconds and release and room sound extend past the gate.
- **events.csv** — all 6,128 onsets, also including the sounds without a single
  pitch, such as a strip of paper. Pitch and MIDI are blank for those.
- **gestures.csv** — 1,253 mechanical and tactile events. Filter `gesture`
  for `scanner`, `thermal_printer`, `gate`, `tick`, `paper_percussion`, `pulse`.
  `thermal_printer` is a full paper feed; `paper_percussion` a small burst in
  the dance. The first 37 spending gates run from 204.005 to 267.120; use
  these for accelerating picture cuts. The last catch is at 267.960.

### Till flashes (seconds)

Two advance echoes at **4.98, 5.48**. The actual 40 supermarket scans:

```
286.82  292.24  293.73  302.22  312.71  325.64  337.81  347.26  354.41
362.32  365.54  367.18  371.90  372.24  375.90  379.90  382.32  383.23  383.61
384.00  387.33  390.00  391.33  393.00  395.33  395.67  398.00  400.66  403.33
404.00  407.34  407.67  408.00  412.66  415.34  416.00  420.00  423.34  426.00  429.33
```

At 384 the queue finds a three-beat bar every two seconds. It breaks off at
430. The question at 456 sits over an almost inaudible low C. A last tiny feed
at 458.85; two breaths, 464.36 and 465.14. The answer is on **466.00**.
The exact last sixteen waltz downbeats are:

```
466.00 468.26 470.34 472.45   474.39 476.55 478.93 481.04
483.37 485.49 487.54 489.58   492.00 493.98 495.56 496.88
```

At **492** the two versions of the dance literally play together. At **498**
every tail is cut off. **498–515.46 is digital zero** for the weight of the
bag, steps, and spare bag. A trace of surface noise; first clear note at
516.63. Last pluck 529.57; digital silence 535.00–540.00.

## Reproduction

Prepare the 252 samples once from the pinned source archive. From this directory,
using Python 3.12 on Linux:

```sh
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python players.py
.venv/bin/python render.py
```

The render writes the three performance tables and FLAC into this directory.
`render.py --staging /tmp/press` keeps six intermediate stereo float reels.
With those available, `--staging /tmp/press --mix-only` remasters without
resynthesizing. Reels 1, 4 and 5 quote reel 0 and require that reel first.
`meter.py the-long-queue.flac 2` reports two-second level and spectrum windows.

`score.py` holds the notation, voicings, independent performance timings and
orchestration. `hits.py` anchors the main sync marks. `engine.py` resamples
the pitched voices, synthesizes the electromechanical sounds, excites tuned
resonators with the printer, and cuts fragments out of the first waltz.
It also prints the narrow dance record with moving speed, surface noise and
soft saturation, and constructs the two stereo acoustic spaces. `master.py`
performs the EQ, cue rides, loudness measurement, peak control and dither.
`players.py` is only needed for the initial preparation. It recreates the sample
cache over the network from the pinned archive listed in CREDITS.md.

Checks: `ffprobe -show_streams the-long-queue.flac` and
`ffmpeg -nostats -i the-long-queue.flac -af ebur128=peak=true:framelog=verbose -f null -`.
