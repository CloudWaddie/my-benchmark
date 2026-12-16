from pathlib import Path
import numpy as np
import soundfile as sf

here=Path(__file__).resolve().parent
score,rate=sf.read(here/'score/score.flac',dtype='float32')
rides=np.array([
    (0,0),(235,0),(248,-.65),(280,0),(291,-.2),(301.65,-1.6),(302,-1.75),(305,-1.8),(316,0),
    (390,0),(401,-.85),(411.9,-2.8),(413.85,-3.4),(414.08,1.65),(419.8,1.2),
    (423,0),(428,-5.5),(429.45,-9),(429.61,-14),(429.93,-14),(430,1.25),
    (433,1),(437.89,.1),(441,1.6),(446,2.1),(451.5,3.1),(455,1.25),(460,.3),
    (473,0),(488,.4),(498,.7),(503.89,.8),(504,0),(528,0)
])
level=np.interp(np.arange(len(score))/rate,rides[:,0],rides[:,1])
score*=np.power(10,level[:,None]/20)
assert np.abs(score).max()<1
sf.write(here/'score/film-mix.flac',score,rate,subtype='PCM_24')
