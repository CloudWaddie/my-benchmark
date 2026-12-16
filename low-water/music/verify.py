from itertools import combinations
from pathlib import Path
import re
import subprocess

import numpy as np
import soundfile as sf

SR = 48000
ROOT = Path(__file__).resolve().parent


def read(name, duration):
    path = ROOT / (name + ".flac")
    info = sf.info(path)
    assert (info.frames, info.samplerate, info.channels) == (duration * SR, SR, 2)
    assert info.subtype == "PCM_24" and info.format == "FLAC"
    return sf.read(path, dtype="float32")[0]


def meter(x):
    command = ["ffmpeg", "-hide_banner", "-nostats", "-f", "f32le", "-ar", str(SR), "-ac", "2",
               "-i", "pipe:0", "-af", "ebur128=peak=true:framelog=verbose", "-f", "null", "-"]
    result = subprocess.run(command, input=x.astype("<f4", copy=False).tobytes(),
                            stderr=subprocess.PIPE, check=True).stderr.decode()
    fields = re.findall(r"(?:I|LRA|Peak):\s*(-?\d+\.\d+)", result.rsplit("Summary:", 1)[1])
    lufs, spread, peak = map(float, fields)
    assert peak < 0
    return lufs, spread, peak


def check(name, x):
    lufs, spread, peak = meter(x)
    idx = np.argmax(abs(x))
    sample_peak = 20 * np.log10(abs(x).max())
    time = (idx // 2) / SR
    print(f"{name:<23} {lufs:6.1f} {spread:5.1f} {peak:6.1f} {sample_peak:7.2f} {time:8.3f}", end="")
    if name == "end":
        assert 29 <= time < 30 and not np.any(x[53 * SR:])
        print("   silent [53,55)")
        return
    span = SR // 10
    boundary = np.concatenate((x[-span:], x[:span]))
    slope = np.diff(boundary, axis=0)
    change = np.diff(slope, axis=0)
    first = (abs(slope[span - 1]) / slope.std(axis=0)).max()
    second = (abs(change[span - 2:span]) / change.std(axis=0)).max()
    assert max(first, second) < 4
    print(f" {first:7.2f} {second:7.2f}")


if __name__ == "__main__":
    stems = {name: read(name, 160) for name in ["valley", "remember", "return"]}
    print("Mix                       LUFS   LRA   dBTP    dBFS  peak(s) seam D1 seam D2")
    for n in [1, 2, 3]:
        for combo in combinations(stems, n):
            check("+".join(combo), sum(stems[name] for name in combo))
    check("end", read("end", 55))
