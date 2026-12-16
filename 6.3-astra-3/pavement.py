import numpy as np
import scipy.signal as dsp
import soundfile as sf
from pathlib import Path

rate=48000
rng=np.random.default_rng(1974)
u=rng.uniform
track=np.zeros((540*rate,2),dtype=np.float32)

def time(hold):
    return np.arange(round(rate*hold))/rate

def wind(t,a,b):
    sos=dsp.butter(2,(a,b),fs=rate,btype='bandpass',output='sos')
    wave=dsp.sosfilt(sos,rng.normal(size=len(t)))
    return wave/np.std(wave)

def place(at,x,pan):
    start=round(at*rate)
    track[start:start+len(x)] += x[:,None]*np.sqrt([1-pan,1+pan])

def stroke(at,body,pan,pitch=88):
    t=time(.55)
    a=wind(t,42,204)+.38*wind(t,210,432)+.08*wind(t,3500,7000)
    click=np.exp(-t*39)*wind(t,1000,5000)+.26*np.sin(t*622)*np.exp(-t*15)
    thump=np.sin(2*np.pi*(pitch+52*np.exp(-t*65))*t)
    signal=(.39*a+thump)*np.exp(-t*18)+.16*click
    place(at,(1-np.exp(-t*900))*signal*body,pan)

def fabric(at,hold,amp,pan,plastic=False):
    t=time(hold)
    fine=wind(t,2400,10000)
    x=.27*wind(t,350,2200)+.13*fine
    x*=np.interp(t,t[::1800],rng.random(len(t[::1800])))**1.6
    for i in range(int(hold*(116 if plastic else 47))):
        loc=int(u(0,len(t)-960))
        p=t[:960]
        v=(np.sin(2*np.pi*p*u(1800,4700))*.23+fine[loc:loc+960]*.58)*np.exp(-p*u(181,590))
        x[loc:loc+960]+=v*u(.34,1.86)
    place(at,amp*x*np.sin(t*np.pi/hold)**.8,pan)

for pan in [-.79,.79]:
    for i in range(0,530,9):
        seg=time(10)
        gain=np.interp(i+seg,[0,42,56,95,107,124,130,192,210,265,270,291,420,448,471,497.8,498,507,521,535,540],[.0003,.001,.0004,.0003,.004,.004,.0008,.0009,.0004,.0006,0,.002,.0018,.0006,.0009,.0005,.0047,.004,.0025,.002,0])
        x=(wind(seg,77,350)*.9+.15*wind(seg,630,1650))*(.8+.2*np.sin(seg*1.8+i))
        place(i,x*gain*np.interp(seg,[0,.99,9,10],[0,1,1,0]),pan)
for a in [12.4,22.8,43.7,174.5,181.1,192.4,311.5,318.4,359.2,391.0,398.4,450.4,464.3,470.1,471.5,475.6,483.2,491.7,496.8]:
    fabric(a,u(.4,1.15),.022,u(-.54,.5))
for a in [115.2,155,353,387.7,403.8,417,432.6,477.4,487.9,495.2]:
    stroke(a,.019,u(-.6,.6))
for i in range(13):
    stroke(478+i*.72,.025,(-1)**i*.27,112)
fabric(497.83,1.16,.105,-.18)
stroke(498.34,.288,-.23,72)
stroke(498.419,.13,-.22,129)
for a,vol,pan in [(498.51,.11,.26),(498.84,.072,-.42),(500.3,.053,.27),(501.61,.046,-.35),(503,.04,.25),(505.2,.067,-.16),(505.44,.039,-.2)]:
    stroke(a,vol,pan,102)
    fabric(a-.11,.39,.042,pan)
fabric(506.13,1.5,.056,-.31)
for a,d,v in [(508.74,.84,.065),(510.15,.31,.063),(511.43,.48,.068),(512.46,.41,.068),(513.61,.67,.092),(514.93,.58,.060),(518.39,.95,.032),(521.1,.64,.041),(524.18,1.41,.053),(529.4,1.9,.052),(534,1.8,.023),(537.27,1.38,.018)]:
    fabric(a,d,v,.18,True)
for a in (513.86,515.08,524.79,530.08):
    stroke(a,.032,.1,165)
track[499*rate:]*=np.interp(time(41),[0,1,16,17,25,31,41],[1,.68,.68,.44,.398,.40,.44])[:,None]
sf.write(Path(__file__).with_name('street.flac'),track,rate,subtype='PCM_24')
