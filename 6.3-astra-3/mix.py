import subprocess
from pathlib import Path
import numpy as np
import soundfile as sf

folder=Path(__file__).resolve().parent/'score'
music,rate=sf.read(folder/'the-long-queue.flac',dtype='float32')
shape=np.array([(0,0),(268,0),(274,3.5),(284,3.25),(289,0),(430,0),(431.2,3.4),(459,3.4),(465.85,0),
                (498,0),(515,0),(516,2.75),(529,3.55),(531,3.8),(540,0)])
music*=10**(np.interp(np.arange(len(music))/rate,*shape.T)[:,None]/20)
filters="highshelf=f=4950:g=2.55,equalizer=f=71:width_type=q:w=1.24:g=-1.65:enable='between(t,296,344)+between(t,384,430)+between(t,466,498)',equalizer=f=315:width_type=q:w=1.55:g=-1.25:enable='between(t,253,268)+between(t,492,498)'"
subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ac','2','-ar',str(rate),'-i','-','-af',filters,'-sample_fmt','s32',str(folder/'film-mix.flac')],input=music.tobytes(),check=True)
