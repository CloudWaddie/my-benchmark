from pathlib import Path
import numpy as np
from scipy import signal, ndimage
import soundfile as sf
import soxr
from meter import db, kweight

R=48000
gain=[
    (0,7.1),(4,7.2),(10,6.6),(16,6.1),(28,6.2),(31,8.2),(36,7.7),(43,6.9),(46,7.8),(54,6.9),
    (56,8.5),(65,8.3),(72,7.6),(78,6.1),(85,7.1),(93,6.6),(101,5.7),(105,5.2),(113,5.),
    (114,4.6),(122,3.7),(127.98,3.9),(128,8.),(137,7.5),(144,6.9),(156,6.4),(165,6.9),
    (168,7.7),(173,6.3),(178,5.9),(187,7.8),(196,7.3),(203,6.9),(212,7.7),(223,6.8),
    (235,6.4),(241,5.1),(248.5,4.7),(252,4.2),(258,4.2),(263,3.4),(266.52,3.0),(268,2.3),
    (274,6.7),(282,8.8),(292,8.7),(296,8.2),(307,8.3),(314,7.9),(323,7.6),(332,7.1),(347,6.9),
    (357,7.1),(360,10.7),(370,10.2),(379,9.7),(387,9.6),(394,8.5),(406,7.6),(412,6.7),
    (420,6.5),(426,6.3),(429.99,5.8),(430,9.7),(438,10.2),(443,8.8),(450,8.),(456,7.6),
    (463,9.2),(465.9,8.1),(466,7.2),(472,6.5),(476,6.3),(482,6.4),(483.6,5.2),
    (488,5.1),(490.7,4.2),(491.65,3.9),(492.02,5.35),(492.36,4.8),(493.08,3.8),
    (494,4.15),(496,4.1),(498,4.4),(515,10.7),(520,9.8),(524,9.3),(531,10.4),(540,9.)
]

def shape(f,q,g,shelf=False):
    a=10**(g/40)
    w=2*np.pi*f/R
    c=np.cos(w)
    al=np.sin(w)/(2*q)
    if shelf:
        b=[a*(a+1+(a-1)*c+2*np.sqrt(a)*al),-2*a*(a-1+(a+1)*c),a*(a+1+(a-1)*c-2*np.sqrt(a)*al)]
        den=[a+1-(a-1)*c+2*np.sqrt(a)*al,2*(a-1-(a+1)*c),a+1-(a-1)*c-2*np.sqrt(a)*al]
    else:
        b=[1+al*a,-2*c,1-al*a]
        den=[1+al/a,-2*c,1-al/a]
    return np.array(b+den)/den[0]

def mix(out):
    x=np.empty((540*R,2),'f')
    head=0
    eq=np.array([shape(291,.77,-1.35),shape(625,1.18,-.62),shape(4130,.72,2.18,True),shape(97,.71,.51)])
    for i in range(6):
        part,s=sf.read(out/f'{i}.wav',dtype='float32')
        assert s==R
        part=signal.sosfilt(eq,part,axis=0).astype('f')
        g=np.interp((np.arange(len(part))+head)/R,*zip(*gain))
        part*=np.exp(g*.115129255).astype('f')[:,None]
        x[head:head+len(part)]=part
        head+=len(part)
    assert head==len(x)
    for a,b in [(0,.2),(268,274.67),(498,515.46),(535,540)]:
        x[int(a*R):int(b*R)]=0
    x[533*R:535*R]*=np.linspace(1,0,2*R)[:,None]
    return x

def energies(x):
    blocks=[]
    for i in range(0,len(x),R*30):
        h=min(i,R)
        y=kweight(x[i-h:i+R*30],R)[h:]
        blocks.extend(np.mean(np.sum(y*y,axis=1).reshape(-1,R//10),axis=1))
    return np.array(blocks)

def measure(blocks):
    p=np.convolve(blocks,np.ones(4)/4,'valid')
    l=db(np.sqrt(p))-.691
    cut=db(np.sqrt(p[l>-70].mean()))-.691-10
    return db(np.sqrt(p[l>max(cut,-70)].mean()))-.691

def limit(x):
    ceiling=10**(-2.51/20)
    pk=np.max(np.abs(x.reshape(-1,96)),axis=1)
    p=ndimage.maximum_filter1d(pk,size=17,mode='nearest')
    req=np.minimum(1,ceiling/(p+1e-9))
    req=ndimage.minimum_filter1d(req,size=38,origin=15,mode='nearest')
    req=ndimage.gaussian_filter1d(req,3.1,mode='nearest')
    print('attenuated ms',np.count_nonzero(req<.999),'worst',db(req.min()),flush=True)
    for i in range(0,len(x),R*30):
        s=i//48
        t=(np.arange(30*R)+.5)/48-.5+s
        a=np.interp(t,np.arange(len(req)),req).astype('f')
        x[i:i+30*R]*=a[:,None]
    return req

def master(out):
    x=mix(out)
    target=-19.
    power=energies(x)
    lu=measure(power)
    f=10**((target-lu)/20)
    print('gain-adjusted LUFS',lu,'trim',db(f),'before ceiling',db(np.max(np.abs(x))*f),flush=True)
    x*=f
    req=limit(x)
    lu=measure(power*f*f*(req**2).reshape(-1,100).mean(1))
    x*=10**((target-lu)/20)
    pk=max(np.max(np.abs(soxr.resample(x[i:i+10*R],R,R*4,quality='HQ'))) for i in range(0,len(x),10*R))
    print('4x peak',db(pk),flush=True)
    if db(pk)>-2.24:
        x*=10**((-2.24-db(pk))/20)
    rng=np.random.default_rng(139)
    with sf.SoundFile('the-long-queue.flac',mode='w',samplerate=R,channels=2,subtype='PCM_24') as file:
        for i in range(0,len(x),10*R):
            y=x[i:i+10*R]
            d=(rng.random(y.shape,dtype='f')-rng.random(y.shape,dtype='f'))*2**-23
            file.write(y+d*(y!=0))
