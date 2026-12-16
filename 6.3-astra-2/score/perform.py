from collections import defaultdict
from functools import lru_cache
from pathlib import Path
import random
import numpy as np
from scipy import signal
from scipy.ndimage import maximum_filter1d, uniform_filter1d
import soundfile as sf
from library import items
from notation import SUSTAIN

SR = 48000
TMP = Path('/tmp/one-more-take')
TMP.mkdir(exist_ok=True)
BANK=defaultdict(dict)
for name,k,path,_ in items():
    BANK[name][k]=path
R=random.Random(57174)
noise=np.random.default_rng(42023)

PAN = {'p':-.078,'vi':.142,'db':.13,'c':.31,'a':.09,'v':-.27,'vt':-.35,
       'fl':-.16,'cl':.12,'hn':.15,'cp':.28,'cs':.25,'vp':-.29,'harp':-.29,
       'bell':.23,'mar':.12,'tap':-.09,'cym':.23,'shimmer':.23}
LEVEL = {'p':1,'vi':.916,'db':.78,'c':.78,'a':.74,'v':.79,'vt':.59,
         'fl':.71,'cl':.75,'hn':.69,'cp':.95,'cs':.93,'vp':1,'harp':.79,
         'bell':.46,'mar':.78,'tap':.87,'cym':.36,'shimmer':.43}


def filt(x,cut,mode='lowpass',order=2,sr=SR):
    sos=signal.butter(order,cut,btype=mode,fs=sr,output='sos').astype('f')
    return signal.sosfilt(sos,x,axis=0)


def curve(n,pts):
    return np.interp(np.arange(n)/SR,*zip(*pts)).astype('f')


@lru_cache(80)
def source(inst,base):
    x,sr=sf.read(BANK[inst][base],frames=sr_limit(inst),dtype='float32',always_2d=True)
    lo = 26 if inst in ('db','c','hn') or inst.startswith('p') else 50
    hi = {'bow':7100,'forte':8100,'short':7550,'tap':4500,'p2':4750,'p4':6400,
          'p7':8200,'p11':11000,'p15':12000,'bell':11500,'shimmer':13000}.get(inst,9360)
    x=filt(filt(x,lo,'highpass',sr=sr),hi,sr=sr)
    if x.shape[1]==1:
        x=np.repeat(x,2,axis=1)
    blend=.55 if inst in ('bow','forte','short') else .24 if inst.startswith('p') else .18
    x=x*(1-blend)+x.mean(axis=1)[:,None]*blend
    if inst in SUSTAIN or inst in ('bow','forte'):
        start={'a':.47,'v':.61,'cl':.21,'bow':.39,'forte':.053}.get(inst,.19)
        x=x[int(sr*start):]
        dur=min(int(5*sr),len(x))
        blocks=x[:len(x)//480*480].reshape(-1,960)
        env=np.sqrt(uniform_filter1d((blocks**2).mean(1),26,mode='nearest')+1e-10)
        ref=np.median(env[:dur//480])
        strength=.75 if inst in ('bow','forte') else .45
        compensation=np.clip(ref/(env+.000001),.43,2.7)**strength
        x*=np.interp(np.arange(len(x))/480,np.arange(len(env)),compensation).astype('f')[:,None]
        level=x[:min(len(x),sr*3)]
    else:
        if inst!='cym':
            smooth=np.abs(x).max(axis=1)
            trigger=.048 if inst.startswith('p') else .038
            i=int(np.argmax(smooth>trigger*smooth.max()))
            x=x[max(0,i-int(.0017*sr)):]
        win=.42 if inst.startswith('p') else .087 if inst=='tap' else .25
        level=x[:int(win*sr)] if inst!='cym' else x[int(1.05*sr):int(sr*1.46)]
    x *= .056/max(.00001,np.sqrt(np.mean(level**2)))
    return x,sr


def sr_limit(inst):
    return 480000 if inst not in ('harp','p7','p11','p15') else 350000


def speed(inst,key,base,sr,n,e):
    off=0
    if inst=='harp':
        off=11
    elif inst=='bell':
        off=-12
    elif inst in ('bow','forte','short'):
        off={60:-4,64:-1,67:9,69:-1,76:3,79:-3,81:4,84:9,91:-6}.get(base,0)
    elif inst in SUSTAIN:
        off=R.uniform(-3.2,3.2)
    if e.art=='wrong' and inst=='forte':
        off=-8
    step=sr/SR*2**((key-base+off/100)/12)
    if inst in ('bow','forte'):
        t=np.arange(n)/SR
        distance = e.lead
        edge = np.sign(distance)*min(96,abs(distance)*16) if distance else 7
        settle = min(.096,.16*e.dur)
        sweep = -edge*np.maximum(0,1-t/settle)**1.8
        if e.follow:
            last = min(.073,.16*e.dur)
            sweep+=np.clip((t-e.dur+last)/(last+.045),0,1)**2*np.sign(e.follow)*min(63,abs(e.follow)*10)
        if e.art=='wrong':
            sweep+=36*np.exp(-t/.067)-24*np.clip((t-.29)/.38,0,1)
        sweep+=R.uniform(-3.5,3.5)+R.uniform(-2.8,2.8)*np.sin(t*11.74)
        return np.cumsum(step*np.exp2(sweep/1200))
    return np.arange(n,dtype='d')*step


def stretch(x,sr,need):
    if len(x)>need+1:
        return x
    body=x[:int(len(x)*.68)]
    m=min(int(sr*.59),len(body)//4)
    u=np.linspace(0,np.pi/2,m,dtype='f')[:,None]
    loop=np.vstack((body[-m:]*np.cos(u)+body[:m]*np.sin(u),body[m:-m]))
    return np.vstack([body[:-m]]+[loop]*(1+int(need/len(loop))))


def sample_at(x,idx):
    k=idx.astype('i')
    f=(idx-k).astype('f')
    out=np.empty((len(k),2),'f')
    for ch in (0,1):
        y=x[:,ch]
        out[:,ch]=(1-f)*y[k]+f*y[k+1]
    return out


def sound(e):
    ins,key,d,v=e.inst,e.key,e.dur,e.vel
    piano=ins=='p'
    special=e.art=='wrong'
    if piano:
        inst='p15' if special else 'p2' if v<=38 else 'p4' if v<=57 else 'p7' if v<=81 else 'p11'
    elif ins=='vi':
        inst='short' if e.art=='spiccato' else 'forte' if v>=61 or special else 'bow'
    else:
        inst=ins
    offset=12 if inst=='harp' else 0
    base=min(BANK[inst],key=lambda p:abs(key+offset-p))
    x,sr=source(inst,base)
    base-=offset
    sustained=inst in SUSTAIN or inst in ('bow','forte')
    if inst in ('bow','forte'):
        skip=0 if special else R.uniform(.48,2.2) if e.lead or inst=='bow' else R.uniform(.01,.27)
        tail=.059 if e.follow else min(.22,d*.22)
    elif inst in SUSTAIN:
        skip=R.uniform(0,.4)
        tail=min(.53,.27*d)
    else:
        skip=0
        tail=.155 if e.art=='short' else .31 if piano else .48
    x=x[int(skip*sr):]
    n=int((d+tail)*SR)
    idx=speed(inst,key,base,sr,n,e)
    if sustained:
        x=stretch(x,sr,idx[-1])
    elif idx[-1]>=len(x)-1:
        n=np.searchsorted(idx,len(x)-1)
        idx=idx[:n]
    y=sample_at(x,idx)
    if inst in ('bow','forte'):
        onset=min(.037 if e.lead else .065,d*.25)
        early=.90 if e.lead else .61
        if e.art in ('accent','wrong'):
            onset=min(.021,onset)
            early=1.18
        peak=R.uniform(.34,.67) if e.art!='swell' else .79
        if e.art=='swell':
            early=.45
        env=curve(n,[(0,0),(onset,early),(d*peak,1.02),(d*.89,.93),(d,.7 if e.follow else .58),
                     (d+tail*.52,.23),(d+tail,0)])
        y*=env[:,None]
    elif inst in SUSTAIN:
        onset=min(d*.29,.16 if inst in ('fl','cl') else .46)
        hold=R.uniform(.45,.75)
        env=curve(n,[(0,0),(onset*.41,.33),(onset,.76),(hold*d,1.03),
                     (d,.66),(d+.55*tail,.19),(d+tail,0)])
        y*=env[:,None]
    else:
        ramp=min(41,n//2)
        y[:ramp]*=np.linspace(0,1,ramp,dtype='f')[:,None]
        k=min(int(tail*SR),int(.33*n) if inst in ('tap','vp','cp','cs','short') else n//2)
        y[-k:]*=np.linspace(1,0,k,dtype='f')[:,None]**2.2
    gain=(v/60)**1.48 * LEVEL[ins]
    if key>74 and ins not in ('bell','shimmer'):
        gain*=max(.62,1-.016*(key-74))
    if inst=='short':
        gain*=1.03
    if inst=='p15':
        gain*=.96
    pan=PAN[ins]
    if piano:
        pan+=np.clip((key-60)*.0045,-.135,.135)
    if not special:
        pan+=R.uniform(-.036,.036)
    y*=np.array([1-pan,1+pan],'f')*gain
    return y


def reverb(audio,rt,wet):
    mono=audio.mean(axis=1)
    s=np.arange(int(rt*SR),dtype='f')/SR
    for ch in range(2):
        ir=np.zeros_like(s)
        for space,cut,g in [(rt,3200,.93),(.52*rt,10000,.44)]:
            body=noise.standard_normal(len(s)).astype('f')
            body=filt(filt(body,cut),115,'highpass')
            body*=np.exp(-s*(6.91/space))*np.clip((s-.018)/.063,0,1)
            ir+=g*body/np.linalg.norm(body)
        for delay,weight in [(.013,.34),(.022,-.27),(.035,.19),(.049,-.17),(.078,.12)]:
            ir[int(SR*delay*R.uniform(.87,1.12))]+=weight
        ir/=np.linalg.norm(ir)
        send=.67*mono+.33*audio[:,1-ch]
        audio[:,ch]+=wet*signal.oaconvolve(send,ir)[:len(audio)]


def tape(x):
    mono=x.mean(axis=1)
    x=.31*x+.69*mono[:,None]
    t=np.arange(len(x))/SR
    wav=1.93*np.pi*t
    lag=.00032*np.sin(.65*wav)+.000116*np.sin(1.71*wav)+.000017*np.sin(7.62*wav)
    drift=signal.resample_poly(noise.normal(0,.000045,int(t[-1]*3)+2),SR//3,1)[:len(x)]
    x=sample_at(x,np.clip((t+lag+drift)*SR,0,len(x)-2))
    x=filt(filt(x,76,'highpass'),5390,order=3)
    x+=.19*filt(filt(x,1050,'highpass'),2350)
    x=np.tanh(x*2.72)/2.62
    eq=curve(len(x),[(0,1),(11,1),(11.22,.87),(11.47,1),(23.82,1),(24.17,.91),(24.25,1),
                     (53,1),(53.19,.84),(53.46,1),(78,1),(78.33,.93),(79,1),(115,1)])
    x*=eq[:,None]
    return x


def water(x):
    n=len(x)
    dark=curve(n,[(0,0),(32.65,0),(33.58,1),(45,.94),(48,1),(50,.83),(51.2,0),
                  (81.93,0),(82.84,1),(89,.92),(98,1)])
    if not dark.any():
        return
    low=filt(x,782,order=3)
    deep=filt(low,346)
    deepmix=curve(n,[(0,0),(34,.12),(39,.61),(46,.08),(82,.05),(90,.43),(97,.87)])
    low+=deepmix[:,None]*(deep-low)
    low*=1.18
    x+=dark[:,None]*(low-x)


def route(e):
    if e.art=='wrong':
        return 'wrong'
    if e.t>=384 and e.inst in ('p','tap'):
        return 'tape'
    if e.inst in ('vi','tap','p'):
        return 'close'
    return 'hall'


def perform(events):
    print('Voicing',len(events),'events',flush=True)
    master=np.zeros((528*SR,2),'f')
    for name,rt,wet in [('hall',3.41,.416),('close',1.83,.256),('tape',1.34,.206),('wrong',1.64,.19)]:
        subset=[e for e in events if route(e)==name]
        if not subset:
            continue
        t0=384 if name=='tape' else 0
        buf=np.zeros_like(master[t0*SR:])
        for e in sorted(subset,key=lambda e:(e.inst,e.key)):
            y=sound(e)
            start=round((e.t-t0)*SR)
            buf[start:start+len(y)]+=y
        reverb(buf,rt,wet)
        if name=='tape':
            buf=tape(buf)
            buf*=curve(len(buf),[(0,1.21),(45,1.19),(67,1.24),(86,1.3),(96,1.47),
                                 (117,1.63),(120.02,1.6),(121.15,1.33),(132.2,1.29),(134.5,0)])[:,None]
        if name in ('hall','close'):
            for t,pre,hold in [(104,.049,4),(144,.056,4),(190,.039,3),(326,.104,3),(504,.038,4)]:
                a=round((t-pre)*SR)
                b=(t+5)*SR
                frag=buf[a:b]
                frag*=curve(len(frag),[(0,1),(pre,0),(pre+hold,0),(pre+hold+.052,1)])[:,None]
            buf[504*SR:]=0
            water(buf[224*SR:326*SR])
        print(name,'peak',round(float(np.abs(buf).max()),3),flush=True)
        sf.write(TMP/(name+'.wav'),buf,SR,subtype='FLOAT')
        master[t0*SR:]+=buf
        del buf
    sf.write(TMP/'mix.wav',master,SR,subtype='FLOAT')
    return master
