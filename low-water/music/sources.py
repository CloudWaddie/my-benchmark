from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from time import sleep
from urllib.parse import quote
from urllib.request import urlopen

import soundfile as sf

PIANO = "sfzinstruments/SalamanderGrandPiano/3382bf9496bba2486f5ab0de55a264d1dfc38404/Samples"
STRINGS = "sgossner/VSCO-2-CE/440300901dfe9275fd84e0b7763af1f8443ae62e/Strings"
CACHE = Path.home() / ".cache" / "low-water"
ROOTS = {
    "cello": "C1 E1 G1 B1 D2 F2 A2 C3 E3 G3 B3 D4",
    "viola": "C2 E2 G2 B2 D3 F3 A3 C4 E4 G4",
    "violin": "G2 A2 B2 D3 F#3 A3 C4 E4 G4 B4",
    "bass": "E0 F#0 G0 A#0 C1 D1 E1 F#1 A1",
    "solo": "G3 A3 C4 E4 G4 A4 C5 E5 G5 A5",
}
TEMPLATES = {
    "cello": "Cello Section/susvib/susvib_{}_v1_1.wav",
    "viola": "Viola Section/susvib/ViolaEns_susvib_{}_v1_1.wav",
    "violin": "Violin Section/susVib/VlnEns_susVib_{}_v1.wav",
    "bass": "Solo Contrabass/SusNV/BKCtbss_SusNV_{}_v1_rr1.wav",
    "solo": "Solo Violin/Arco Vib/LLVln_ArcoVib_{}_p.wav",
}
KEYS = "A1 C2 D#2 F#2 A2 C3 D#3 F#3 A3 C4 D#4 F#4 A4 C5 D#5 F#5 A5 C6".split()
FILES = {
    f"{inst}-{note}": f"{STRINGS}/{TEMPLATES[inst].format(note)}"
    for inst, keys in ROOTS.items() for note in keys.split()
}
FILES.update({f"{k}v{i}": f"{PIANO}/{k}v{i}.flac" for k in KEYS for i in [2, 4, 7]})
FILES.update({k: f"{PIANO}/{k}.flac" for k in
              ["pedalD1", "pedalD2", "pedalU1", "pedalU2"] +
              [f"rel{n}" for n in range(16, 59, 3)]})


def path(key):
    return CACHE / (key + Path(FILES[key]).suffix)


def fetch(key):
    target = path(key)
    if target.is_file():
        return
    url = "https://raw.githubusercontent.com/" + quote(FILES[key])
    tmp = target.with_suffix(".tmp")
    for attempt in range(4):
        try:
            with urlopen(url, timeout=45) as response:
                tmp.write_bytes(response.read())
            assert sf.info(tmp).frames > 1000
            tmp.replace(target)
            return
        except Exception:
            if attempt == 3:
                raise
            sleep(2 ** attempt)


if __name__ == "__main__":
    CACHE.mkdir(exist_ok=True, parents=True)
    with ThreadPoolExecutor(5) as pool:
        list(pool.map(fetch, FILES))
    print(f"{len(FILES)} files in {CACHE}")
