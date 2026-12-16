import os
import sys
from pathlib import Path

os.environ["OPENBLAS_NUM_THREADS"] = "1"

import numpy as np
import pyloudnorm as pyln
import soundfile as sf

import score
from sources import CACHE
from studio import SR, Session, frames, rms

OUT = Path(__file__).resolve().parent
LEVELS = {"valley": -21, "remember": -22.3, "return": -22.0, "end": -18}
METER = pyln.Meter(SR)


def db(a):
    return 20 * np.log10(np.maximum(1e-12, a))


def master(x, level):
    x *= 10 ** ((level - METER.integrated_loudness(x)) / 20)
    return x


def render(name):
    take = CACHE / (name + ".npy")
    if "--mix" not in sys.argv:
        print("Tracking", name, flush=True)
        session = Session(2700 + list(LEVELS).index(name), loop=name != "end")
        getattr(score, "leaving" if name == "return" else name)(session)
        print("Dry RMS:", *(round(db(rms(x)), 2) for x in (session.keys, session.bows, session.air)), flush=True)
        x = session.mix()
        np.save(take, x)
    else:
        x = np.load(take)
    x = master(x, LEVELS[name])
    print(f"{name}: {db(abs(x).max()):.2f} dBFS @ {np.argmax(abs(x))/SR/2:.2f}s", flush=True)
    assert np.max(abs(x)) < 1
    sf.write(OUT / (name + ".flac"), x, SR, subtype="PCM_24")


if __name__ == "__main__":
    for stem in [arg for arg in sys.argv[1:] if arg != "--mix"] or LEVELS:
        render(stem)
