from functools import lru_cache

import numpy as np
import soundfile as sf
from scipy import fft, signal

from sources import KEYS, ROOTS, path

SR = 48000
PITCHES = "C C# D D# E F F# G G# A A# B".split()
PIANO_TUNING = dict(zip(KEYS, [6, 9, 6, 5, 3, 5, 2, 3, 0, 0, 0, 1, -1, -2, -3, -4, -5, -5]))
STRING_TUNING = {"solo-C4": -23, "solo-E4": -4, "solo-G4": 4, "solo-G5": -4,
                 "viola-D3": 5, "viola-C4": 3, "violin-A3": 3}
STAGE = {
    "solo": (-.105, .23, 132, 3700),
    "violin": (-.23, .49, 138, 3170),
    "viola": (.055, .48, 98, 3100),
    "cello": (.18, .44, 55, 3300),
    "bass": (-.03, .12, 36, 1400),
}


def midi(note):
    return 12 * (int(note[-1]) + 1) + PITCHES.index(note[0]) + note.count("#") - note.count("b")


def frames(t):
    return round(t * SR)


def rms(x):
    return np.sqrt(np.mean(x ** 2, dtype=np.float64))


def ramp(t):
    u = np.clip(t, 0, 1)
    return u * u * (3 - 2 * u)


def band(x, lo, hi):
    sos = signal.butter(2, [lo, hi], btype="bandpass", fs=SR, output="sos")
    return signal.sosfilt(sos, x, axis=0).astype("f")


def stage(x, pan, width):
    l, r = x.T
    if (l @ r) < 0:
        r = -r
    mid = (l + r) * .5
    side = (l - r) * (.5 * width)
    side -= mid * ((mid @ side) / (mid @ mid))
    return np.column_stack(((mid + side) * (1 - pan), (mid - side) * (1 + pan)))


def level_bow(x):
    n = frames(.06)
    y = x[:len(x) // n * n].reshape(-1, n * 2)
    curve = np.sqrt((y ** 2).mean(axis=1))
    target = np.percentile(curve, 65)
    adjust = np.clip((target / (curve + 1e-8)) ** .72, .55, 1.7)
    gain = np.convolve(np.pad(adjust, (4, 4), mode="edge"), np.hanning(9) / 4, "valid")
    x *= np.interp(np.arange(len(x)), np.arange(len(y)) * n + n / 2, gain)[:, None]
    return x / rms(x)


def splice(x, length):
    while len(x) < length:
        n = frames(.68)
        blend = np.linspace(0, np.pi / 2, n, dtype="f")[:, None]
        x = np.vstack([x[:-n], x[-n:] * np.cos(blend) + x[:n] * np.sin(blend), x[n:]])
    return x[:length]


@lru_cache(maxsize=48)
def sample(key):
    return sf.read(path(key), dtype="float32", always_2d=True)


def tape(key, semis, cents=0, offset=0, duration=None, slide=0):
    x, rate = sample(key)
    speed = (rate / SR) * 2 ** ((semis + cents / 100) / 12)
    n = int((len(x) - offset * rate - 2) / speed)
    if duration:
        n = min(n, frames(duration))
    t = np.arange(n)
    indices = offset * rate + t * speed
    if slide:
        indices -= speed * (2 ** (slide / 1200) - 1) * frames(.095) * np.exp(-t / frames(.095))
    p = np.arange(len(x))
    return np.column_stack([np.interp(indices, p, ch) for ch in x.T]).astype("f")


def piano_key(note):
    root = min(KEYS, key=lambda k: abs(midi(k) - note))
    return root, note - midi(root)


def room(seconds, seed, cross):
    rng = np.random.default_rng(seed)
    t = np.arange(frames(seconds * 1.4)) / SR
    early = np.zeros(len(t))
    for delta, amount in ((.012, .16), (.021, .13), (.037, .10), (.046, .09), (.071, .07)):
        early[frames(delta + rng.uniform(0, .006))] = rng.choice([-1, 1]) * amount
    result = np.zeros_like(t)
    for low, high, decay, weight in [(55, 210, .79, .72), (186, 1950, 1, 1),
                                      (1860, 5400, .61, .82), (4800, 12500, .31, .65)]:
        noise = band(rng.standard_normal(len(t)), low, high)
        result += weight * noise * np.exp(-6.91 * t / (seconds * decay))
    result *= ramp((t - .027) / .087)
    result /= np.linalg.norm(result)
    return (result * (.79 if cross else 1) + band(early, 105, 6300)).astype("f")


def hall(x, seconds, loop):
    length = len(x) if loop else fft.next_fast_len(len(x) + frames(seconds * 1.4))
    sends = [fft.rfft(ch, n=length) for ch in x.T]
    mix = np.zeros_like(x)
    for ch in range(2):
        summed = 0
        for src in range(2):
            impulse = room(seconds, 1999 + 2 * ch + src, ch != src)
            summed += sends[src] * fft.rfft(impulse, n=length)
        mix[:, ch] = fft.irfft(summed, n=length)[:len(x)]
    return mix * (rms(x) / rms(mix))


class Session:
    def __init__(self, seed, loop=True):
        self.loop = loop
        self.rng = np.random.default_rng(seed)
        self.keys, self.bows, self.air = np.zeros((3, frames(160 if loop else 55), 2), "f")

    def add(self, bus, at, sound):
        start = frames(at)
        if self.loop:
            start %= len(bus)
        else:
            assert start >= 0
        n = min(len(sound), len(bus) - start)
        bus[start:start + n] += sound[:n]
        if self.loop and len(sound) > n:
            bus[:len(sound) - n] += sound[n:]

    def mechanical(self, at, key, gain):
        x = band(sample(key)[0], 85, 3200)
        x[:240] *= np.linspace(0, 1, 240)[:, None]
        x[-240:] *= np.linspace(1, 0, 240)[:, None]
        self.add(self.keys, at, x * gain / rms(x[:frames(.24)]))

    def pedal(self, *intervals):
        for down, up in intervals:
            self.mechanical(down, f"pedalD{self.rng.integers(1, 3)}", .0015)
            self.mechanical(up, f"pedalU{self.rng.integers(1, 3)}", .0019)

    def piano(self, damp, *notes):
        for onset, key, dynamic in notes:
            note = midi(key)
            root, shift = piano_key(note)
            vel = 2 if dynamic < 42 else 4 if dynamic < 68 else 7
            cents = PIANO_TUNING[root] + self.rng.uniform(-.55, .55)
            length = damp - onset
            assert length > 0
            release = .57 if note < 58 else .84
            x = tape(f"{root}v{vel}", shift, cents, duration=length + release)
            x = band(x, min(86, 32 + (note - 32) * 1.42), 1850 + dynamic * 45)
            x = stage(x, float(np.clip((note - 59) * .008, -.19, .20)), .55)
            x *= .098 * (dynamic / 80) ** 1.21 / rms(x[:frames(.25)])
            t = np.arange(len(x)) / SR
            envelope = ramp(t / .004) * ramp((t[-1] - t) / release) ** 3
            self.add(self.keys, onset, x * envelope[:, None])
            k = int(np.clip(round((note - 36) / 3) * 3 + 16, 16, 58))
            finger = min(length, self.rng.uniform(.50, 1.33))
            self.mechanical(onset + finger, f"rel{k}", .00116 * (dynamic / 50) ** .6)

    def line(self, instrument, *notes):
        pan, width, low, high = STAGE[instrument]
        for onset, note, off, dynamic, *params in notes:
            attack, release, glide = (params + [1.05, 1.14, 0][len(params):])
            duration = off - onset
            target = midi(note) - (0 if instrument == "solo" else 12)
            root = min(ROOTS[instrument].split(), key=lambda k: abs(midi(k) - target))
            name = f"{instrument}-{root}"
            cents = STRING_TUNING.get(name, 0) + self.rng.uniform(-2.2, 2.2)
            start = self.rng.uniform(1.23, 2.04) if instrument != "bass" else self.rng.uniform(.26, .66)
            x = tape(name, target - midi(root), cents, start, duration + 1.28, glide)
            x = x[:-frames(1.25)]
            x = stage(band(x, low, high), pan + self.rng.uniform(-.03, .03), width)
            x = splice(level_bow(x), frames(duration))
            t = np.arange(len(x)) / SR
            progress = t / duration
            expression = 1 - self.rng.uniform(.22, .40) * np.cos((progress + self.rng.uniform(-.21, .08)) * 2 * np.pi)
            envelope = ramp(t / attack) * ramp((t[-1] - t) / release)
            gain = .052 * (dynamic / 80) ** 1.14
            self.add(self.bows, onset, x * (gain * envelope * expression)[:, None])

    def tide(self, at, off, *notes):
        for key, level in notes:
            root, shift = piano_key(midi(key))
            duration = off - at
            x = np.zeros((frames(duration), 2), "f")
            for t in np.arange(-1.9, duration, .67):
                grain = tape(root + "v4", shift, PIANO_TUNING[root] + self.rng.uniform(-6, 6),
                             self.rng.uniform(.25, 1.35), self.rng.uniform(1.66, 2.71))
                grain = grain[::-1] if self.rng.random() > .38 else grain
                grain = stage(grain, self.rng.uniform(-.4, .4), .46)
                grain *= (np.hanning(len(grain)) / rms(grain))[:, None]
                start = frames(t + self.rng.uniform(-.11, .11))
                size = min(len(grain), len(x) - start)
                lo = max(-start, 0)
                if size > lo:
                    x[start + lo:start + size] += grain[lo:size]
            x = band(x, 48, 890)
            t = np.linspace(0, 1, len(x))
            edge = self.rng.uniform(.28, .47)
            env = ramp(t / edge) * ramp((1 - t) / (1 - edge))
            self.add(self.air, at, x * (.00066 * level / rms(x) * env)[:, None])

    def mix(self):
        dry = np.zeros_like(self.keys)
        if np.any(self.keys):
            hp = signal.butter(1, 1990, btype="highpass", fs=SR, output="sos")
            self.keys += .63 * signal.sosfilt(hp, self.keys, axis=0)
            dry += self.keys + hall(self.keys, 5.6, self.loop) * .70
        if np.any(self.bows):
            dry += self.bows + hall(self.bows, 4.7, self.loop) * .78
        if np.any(self.air):
            dry += self.air * .40 + hall(self.air, 9.1, self.loop) * 1.16
        if not self.loop:
            fade = ramp((53 - np.arange(len(dry)) / SR) / 4.7)
            dry *= fade[:, None]
        return dry
