from pathlib import Path
import numpy as np
import scipy.signal as dsp
import soundfile as sf
import subprocess as sp
import json

r=44100
t=np.arange(7*r)/r
noise=np.random.default_rng(830)
def band(low,high):
    x=dsp.sosfilt(dsp.butter(3,[low,high],btype='bandpass',fs=r,output='sos'),noise.normal(size=t.size))
    return x/x.std()

distance=np.hypot(.86,t-3.5)
shift=(t-3.5)/distance
phase=np.cumsum((119-5*shift)*np.pi*2/r)
x=.51*band(60,170)+.24*band(370,670)+.10*band(1000,2390)
x+=.16*np.sin(phase)+.06*np.sin(4*phase)+.035*np.sin(9*phase)
for a in [2.28,3.44,4.6]:
    for d in [0,.128,.81,.934]:
        lag=t-a-d+.41
        x+= (lag>0)*np.exp(-np.maximum(0,lag)*23)*(1.3*band(110,305)+.49*band(900,1250)+np.sin(phase*1.6))
x*=np.sin(t*np.pi/7)**.85*.017/distance**.68
train=np.stack([x*np.sqrt(1-.66*shift),x*np.sqrt(1+.66*shift)],axis=1)
lane=np.zeros((23*r,2))
lane[-len(train):]=train
u=np.arange(int(.3*r))/r
for at in [1.12,1.17,1.28,3.25,3.34,3.4,8.94,9.02,9.13,9.19]:
    start=round(at*r)
    tag=np.zeros_like(u)
    for f,scale,damp in [(1571,1,24),(2310,.65,37),(3967,.55,63),(5212,.5,82)]:
        tag+=np.sin(2*np.pi*f*u*noise.uniform(.994,1.006))*scale*np.exp(-u*damp)
    tag+=noise.normal(size=u.size)*np.exp(-u*298)
    lane[start:start+len(u)]+=tag[:,None]*[.018,.012]*noise.uniform(.42,.88)
sf.write('/tmp/lane.wav',lane,r,subtype='PCM_24')
sp.run(['ffmpeg','-y','-v','error','-i','score/piano.flac','-i','score/strings.flac','-i','foley/ambient.mp3','-i','/tmp/lane.wav','-filter_complex','[3:a]adelay=85000:all=1[lane];[0:a][1:a][2:a][lane]amix=inputs=4:weights=1 1 0.85 1:normalize=0,volume=3.4dB,alimiter=limit=0.811:level=false:latency=true,atrim=duration=396','-ar','44100','-b:a','224k','-metadata','title=The Long Way Home','-metadata','comment=Original score. Adapted samples: Salamander Grand Piano v3 by Alexander Holm (CC BY 3.0 https://creativecommons.org/licenses/by/3.0/), VSCO 2 CE (CC0).','film/soundtrack.mp3'],check=True)
music,rate=sf.read('film/soundtrack.mp3',dtype='float32')
assert music.shape==(396*r,2) and rate==r
mono=music.mean(axis=1)
intensity=np.sqrt(np.mean(mono.reshape(-1,4410)**2,axis=1))
track=np.rint(np.clip(intensity**.65*340,0,100)).astype(int)
Path('film/energy.js').write_text('export const energy = '+json.dumps(track.tolist(),separators=(',',':'))+'\n')
print('Peak',abs(music).max(),'energy',track.min(),track.max(), 'seconds',music.shape[0]/r)
