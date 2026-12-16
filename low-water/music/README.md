# LOW WATER · I knew where you were

The call goes up a bare fifth. The answer starts just a semitone higher and comes down in three syllables: *I'm / still / here*. It takes until the third syllable to learn where home is. At the end, the player asks again in an empty room.

## Playback

All four masters are stereo, 48,000 Hz, signed 24-bit FLAC. The first three are **one performance**. Start all three sources together, at the same offset on the same audio clock, and only automate gains. Do not normalize individual files, stop the muted tracks, or trigger a fresh attack at each memory.

| File | Frames per channel | Part | Suggested gain |
|---|---:|---|---|
| `valley.flac` | 7,680,000 | Close grand, pedal and key action, a distant bed made out of piano tails | 1 |
| `remember.flac` | 7,680,000 | Solo violin, violin and viola sections, high piano resonances | 0 → 1 over about 0.7 s; fall back over 1.7 s |
| `return.flac` | 7,680,000 | Cello section, low viola, solo double bass, low resonances | 0 → 1 over the last part of the walk |
| `end.flac` | 2,640,000 | *I didn't look*, for all players | Play once, by itself, at 1 |

Loop the first three on **[0, 160)** seconds. The music, including the hall returns, is rendered across that boundary. Start the bus from silence with a short ramp (about 0.4 s) on the **first play only**; do not fade or crossfade the seam. Leave headroom on the game bus for weather, footsteps and effects. For mobile, a shared 48 kHz clock is ideal. At another context rate use `160 * context.sampleRate` as the intended number of decoded frames, not the original 7,680,000. Check for encoder padding before shipping.

### Optional: preserve the join through a lossy codec

The FLACs need no repair. A plain 96 kb/s Opus round-trip kept their exact durations but changed the waveform at the two codec edges. To avoid a tick, encode **half a second of the next lap** after each loop, not silence. For example:

```sh
ffmpeg -stream_loop 1 -i valley.flac -t 160.5 -c:a libopus -b:a 96k -vbr on valley.opus
```

After decoding, copy the beginning from the extra handle, easing back to the equivalent samples in the first lap. This is a blend between the **same musical positions**, not between the last and first notes. Apply once per buffer, not every time around. Do not do this to `end`.

```js
function prepareLoop(buffer) {
  const n = 160 * buffer.sampleRate;
  const h = Math.round(0.4 * buffer.sampleRate);
  if (buffer.length < n + h) throw new Error("Missing loop handle");
  for (let c = 0; c < buffer.numberOfChannels; c++) {
    const x = buffer.getChannelData(c);
    for (let i = 0; i < h; i++) {
      const w = 0.5 + 0.5 * Math.cos(Math.PI * i / (h - 1));
      x[i] += w * (x[n + i] - x[i]);
    }
  }
  return buffer;
}
```

Set `source.loop = true`, `source.loopStart = 0`, `source.loopEnd = 160` explicitly, **not** `buffer.duration`. The three 96 kb/s VBR Opus test encodes together used 6.74 MB. With this handle treatment after FFmpeg decoding, all seven joins passed the same checks as the masters, and the combined peak was −2.4 dBTP. Actual codec availability and browser decoding still need testing on target devices.

## The signal

Suggested timings for a diegetic whistle, in seconds from the first attack. The answer alone starts at 0 / 0.32 / 0.80. The scores stretch and transpose the signal, and contain **no voices or recorded whistles**.

| | Pitch | Hz | Attack | Length |
|---|---|---:|---:|---:|
| Call | A5 | 880.00 | 0.00 | 0.24 |
| | E6 | 1318.51 | 0.36 | 0.71 |
| Answer | F6 | 1396.91 | 1.78 | 0.23 |
| | E6 | 1318.51 | 2.10 | 0.33 |
| | D6 | 1174.66 | 2.58 | 0.92 |

## Cue sheet

Times are in seconds. The piano attack marks are key-down times; the recorded hammer follows by about 10–20 ms.

| Exploration | Music |
|---:|---|
| 0–10.7 | Bare D/A inherited from the previous lap. Piano A4–E5 at **1.81, 2.71**. F5–E5–D5 at **5.22, 6.14, 7.47**. The answer gets a different bass note than expected: B♭ instead of D. |
| 10.7–24.8 | Descending bass through F/A, C/G, G minor and D minor/F. The call appears a fifth lower. |
| 24.8–37.7 | E♭ against the held D. The low part drops away on a suspended A. |
| 37.7–44.1 | One high A at 40.20; long gap between the hands. |
| 44.1–65 | D–E–F–G–A in the bass; the call comes back in different registers, and the solo violin knows the answer. |
| 65–84.3 | First wide opening on B♭ with E still sounding. The harmony sinks back to A. |
| 84.3–96.6 | The piano player stops. Reversed piano grains and the thinning strings hang over E♭, then D. |
| 96.6–116.1 | A3–E4 at 96.97, 97.91; F4–E4–D4 at 101.83, 102.92, 104.43. |
| 116.1–128.2 | A4–E5 at 121.13, 122.06. At 123.58, 124.66, 126.05 the piano and strings finally give the answer together. |
| 128.2–150.5 | The cello's long descent lands a D over E♭ again. |
| 150.5–160 | Left hand only. The last notes, bows and reflections continue through zero. |

| Goodbye | Music |
|---:|---|
| 0–7.4 | Pedal down. Piano call at **0.82, 1.67**, answer at **3.91, 4.75, 6.06**. |
| 7.4–20.7 | The low strings take over as the bass walks down. |
| 20.7–28.9 | E♭ major seventh, G minor, A. A C♯ in the viola asks for home. The piano calls at 26.73 and 27.49. |
| 29–33.4 | Deceptive arrival on B♭. F5–E5–D5 at **29.03, 30.28, 31.55**. Ensemble peak at 29.369. |
| 33.4–42.9 | The players leave one at a time. The solo violin stops on E. |
| 43.21–48.09 | Pedal; A4–E5 at **43.62, 44.63**. Instead of an answer, the pedal comes up at 48.09. |
| 48.09–55 | Room tail to 53, then two seconds of digital silence. |

## Render

Tested on Python 3.12 with FFmpeg 6.1.1. From the directory containing this file:

```sh
python3 -m venv /tmp/low-water-score
source /tmp/low-water-score/bin/activate
python -m pip install -r requirements.txt
python sources.py
python render.py
python verify.py
```

`uv venv /tmp/low-water-score` and `uv pip install -r requirements.txt` also work. `sources.py` fetches the individual recordings from pinned GitHub revisions into `~/.cache/low-water` (about 200 MB). No sample packs or DAW plug-ins are needed. The renderer also keeps approximately 206 MB of unmastered takes there. `python render.py valley` rerenders one file. `python render.py --mix` repeats only the mastering pass from the cached takes.

`score.py` is the written performance, not a pattern generator. Piano groups specify the damper time followed by `(key-down, pitch, touch)` events. Bowed events are `(entrance, pitch, end, intensity[, rise, fall, starting pitch offset in cents])`. `tide` scatters overlapping, sometimes reversed, grains from after the hammer attack. `studio.py` handles tuning, bow changes, mic placement, mechanical action and stereo convolution. The performance variations and impulse responses have fixed seeds. All notes are original; no sampled musical phrases, third-party impulse responses or premade backing tracks are used.

## Master checks

`verify.py` decodes the **written files**, checks format and frame count, and sends the float sums to FFmpeg's EBU R128 meter without normalization. True peaks and integrated levels below are at unity. The seam check compares the first and second sample differences spanning the join against a 200 ms neighborhood in each channel. All seven loops passed: at most 1.89 local standard deviations in slope and 2.39 in change of slope. A loop is not supposed to end on the same sample it begins on.

| Mix | LUFS-I | LRA (LU) | dBTP | Sample peak (dBFS) |
|---|---:|---:|---:|---:|
| Valley | −21.0 | 12.2 | −4.4 | −4.38 |
| Remember | −22.3 | 9.0 | −7.7 | −7.76 |
| Return | −22.0 | 8.7 | −8.5 | −8.51 |
| Valley + Remember | −18.7 | 9.9 | −3.1 | −3.06 |
| Valley + Return | −18.6 | 9.6 | −3.6 | −3.65 |
| Remember + Return | −19.2 | 8.4 | −4.6 | −4.60 |
| All three | −17.1 | 9.3 | −2.8 | −2.82 |
| Goodbye | −18.0 | 14.4 | −2.9 | −2.87 |

## Instrument credits to carry into the game

**Piano:** [Salamander Grand Piano v3](https://archive.org/details/SalamanderGrandPianoV3) by Alexander Holm, [CC BY 3.0 Unported](https://creativecommons.org/licenses/by/3.0/). Piano, hammer-release and pedal recordings from the [FLAC edition maintained by SFZ Instruments](https://github.com/sfzinstruments/SalamanderGrandPiano/tree/3382bf9496bba2486f5ab0de55a264d1dfc38404), remapped by kinwie. Samples excerpted, repitched, filtered, granulated, reversed, reverberated and mixed into the original score. The SFZ mapping is not used.

**Strings:** [VS Chamber Orchestra 2: Community Edition](https://versilian-studios.com/vsco-community/), Versilian Studios / Sam Gossner and Ivy Audio / Simon Dalzell. Sample cutting by Elan Hickler / Soundemote. [CC0 1.0](https://github.com/sgossner/VSCO-2-CE/blob/440300901dfe9275fd84e0b7763af1f8443ae62e/LICENSE). Cello, viola and violin sections, solo violin and solo double bass; samples excerpted, retuned, shaped, processed and mixed.
