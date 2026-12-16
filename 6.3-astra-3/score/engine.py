from pathlib import Path
import json, math, functools, os, random, time
import numpy as np
from scipy import signal
from numba import njit
import soundfile as sf

R = 48000
TAU = 2*math.pi
rg = np.random.default_rng(718)
catalog = json.loads(Path('players.json').read_text())
bank = {k:[r for r in catalog if r[0]==k] for k in set(r[0] for r in catalog)}
strings = ('sop','alto','tenor','solo')
plucks = ('pluck','bell','pin','harp','wood')
stereo = dict(sop=-.46,alto=.24,tenor=.39,solo=-.21,reed=-.09,mute=.11,
              pin=-.34,harp=.33,pluck=-.14,horn=-.31,flute=.26,bassoon=.2,bell=-.2)
trim = dict(sop=.86,alto=.91,tenor=1.05,solo=.74,reed=.91,mute=.51,
            horn=1.,flute=.84,bassoon=1.,pin=1.8,pluck=2.24,harp=1.58,bell=.79,
            metal=.8,wood=1.55,scan=.48,ticket=.72,gate=1.18,spool=.68,key=.8,
            pressure=1.54,pulse=2.42,arc=.7,foil=.82,clock=.88,voice=.8,
            dust=.82,groove=1,stall=1,light=1,glass=.79,wind=.86,printchoir=.79,skip=.87)

def filt(x,cut,kind='lowpass',order=2):
    return signal.sosfilt(signal.butter(order,cut,kind,fs=R,output='sos'),x,axis=0).astype('f')

def rms(x):
    return np.sqrt(np.mean(x*x)+1e-19)

def unit(x):
    return x/rms(x)

def peak_frame(x,step=.05):
    w=min(int(step*R),len(x))
    return np.sqrt((x[:len(x)//w*w].reshape(-1,w)**2).mean(1).max()+1e-18)

def freq(m):
    return 440*2**((m-69)/12)

@njit(cache=True)
def play(src, start, ratio, length, flat=False):
    y=np.zeros(length,np.float32)
    for i in range(length):
        q=i//192
        v=ratio[q]+(ratio[q+1]-ratio[q])*(i%192/192.)
        n=int(start)
        if n+2>=len(src):break
        d=start-n
        a,b,c,e=src[n-1],src[n],src[n+1],src[n+2]
        y[i]=b+.5*d*(c-a+d*(2*a-5*b+4*c-e+d*(3*(b-c)+e-a)))
        start+=v
    return y

@njit(cache=True)
def contour(y, envelope):
    for i in range(len(y)):
        j=i//192
        y[i]*=envelope[j]+(envelope[j+1]-envelope[j])*(i%192/192.)

@functools.lru_cache(maxsize=180)
def source(name,st):
    x,s=sf.read('players/'+name,dtype='float32')
    x=x[int(st*s):]
    x=signal.sosfilt(signal.butter(2,28,'highpass',fs=s,output='sos'),x).astype('f')
    return x,s

def player(r,k,m,d,v,N,g,opts):
    layer=2 if (v>67 and r.random()<.77 or k in plucks and r.random()<.5) else 1
    def cost(row):
        _,name,p,q,st,l,vel,_=row
        return abs(p-m)+.95*(vel!=layer)+r.uniform(0,.63)+1.8*max(0,d-(l-st-.4)*2**((q-m)/12))
    _,name,p,q,st,l,vel,_=min(bank[k],key=cost)
    x,s=source(name,st)
    pick=k in plucks
    bow=k in strings
    connected='slide' in opts
    off=0.
    if bow:
        off=r.uniform(.40,2.8) if connected or d<1 or opts.get('fast') else r.uniform(.06,.54)
    elif not pick and (connected or d<.55):
        off=r.uniform(.18,.97)
    off=max(0,min(off,len(x)/s-(d+.6)*2**((m-q)/12)))
    cents=r.normal(0,2.4 if not pick else 1.9)
    cents+=r.uniform(1.5,4)*np.sin(TAU*(r.uniform(.27,.64)*g+r.uniform()))
    if not pick:
        depth=r.uniform(1,4) if bow else r.uniform(3,9)
        cents+=depth*np.minimum(g*2,1)*np.sin(TAU*(r.uniform(4.4,5.7)*g+.062*np.sin(7*g)+r.uniform()))
        cents+=opts.get('slide',r.uniform(-14,4))*np.maximum(0,1-g/min(d*.51,opts.get('glide',.145)))**2
        cents+=opts.get('sink',0)*np.maximum(0,g/d-.38)**2*2.60
    ratio=(s/R)*2**((m-q+cents*.01)/12)
    y=play(x,max(1.,off*s),ratio,N)
    if pick:
        norm=peak_frame(y,.04)
    else:
        norm=max(peak_frame(y)*.59,rms(y[:int(d*R)]))
    if k=='mute': y=filt(y,2500+v*11)
    if k=='solo': y=filt(y,4200+v*13)
    if k=='horn' and v<64: y=filt(y,2600)
    if k=='bell': y=filt(y,5300)
    if opts.get('dark'):y=filt(y,opts['dark'])
    return y/max(norm,1e-6)

def metal(r,N,opts):
    row=next(x for x in bank['metal'] if opts.get('type','softmall_mp') in x[1])
    x,s=source(row[1],0)
    if opts.get('back'): x=x[::-1].copy()
    y=play(x,1.,np.full(N//192+2,s/R*opts.get('speed',.65)),N)
    return filt(y,7500)/max(peak_frame(y),1e-4)

@functools.lru_cache()
def receipt():
    r=np.random.default_rng(47)
    return wave(r,'ticket',0,3.,3*R,None,{'speed':173.5})

def laminator(r,m,N,d):
    pitch=freq(m)
    frame=receipt()
    period=int(R*.12)
    offset=r.integers(0,len(frame)-period)
    scraps=frame[offset:offset+period]
    src=np.tile(np.r_[scraps,scraps[::-1]],N//(2*period)+1)[:N]
    y=np.zeros(N,'f')
    for h in [1,2,3,4,5,7,9]:
        f=pitch*h*2**(r.normal(0,3.1)/1200)
        if f>7200:break
        b,a=signal.iirpeak(f,87+8*h,fs=R)
        res=signal.lfilter(b,a,src).astype('f')
        y+=unit(res)*(.19+.7*np.exp(-((f-1140)/1560)**2))*(.73 if h%2==0 else 1)/h**.73
    return unit(y+.053*src)

def wave(r,k,m,d,N,g,o):
    f=freq(m)
    t=np.arange(N,dtype='f')/R
    u=np.minimum(1,t/d)
    z=lambda:r.standard_normal(N,dtype='f')
    sin=np.sin
    if k=='printchoir':
        return laminator(r,m,N,d)
    if k=='skip':
        ratio=o.get('rate',1.)*2**(o.get('sink',0)*.01*(g/d)**2/12)
        fragment=play(memory,float(o['seek']*R),ratio,N)
        return unit(filt(fragment,[220,4750],'bandpass',3))
    if k in ('voice','arc','glass','pressure','foil','key'):
        w=r.uniform(0,TAU)
        drift=r.normal(0,.012)+.021*sin(TAU*.54*g+w)+.008*sin(30.*g+1.1*w)
        drift+=o.get('slide',0)*.01*np.maximum(0,1-g/.22)**2
        drift+=o.get('sink',0)*.01*(g/d).clip(0,1)**2
        ph=np.interp(t,g,np.r_[0,np.cumsum(f*TAU/250*2**(drift[:-1]/12))])
        if k=='pressure':
            y=sin(ph+.16*sin(2*ph))+.27*sin(2*ph+w)+.14*sin(3*ph+.33*sin(3*t))+.078*sin(5*ph+1.4*w)
        elif k=='key':
            y=sin(ph+(.13+.61*np.exp(-t*26))*sin(2.001*ph))+.15*sin(ph*2.001+.2*sin(21*t))
            y*=.24+.76*np.exp(-t*7)
        elif k=='glass':
            y=sin(ph+.055*sin(ph*2.99))+.44*sin(ph*1.0023+w)+.23*sin(ph*2.002+1.1*sin(t*2.4+w))
            y+=.048*sin(ph*4.09-3*t+w)+.086*sin(ph*3.003+sin(t*8.4))
        elif k=='foil':
            y=sin(ph+.68*np.exp(-t*7.1)*sin(ph*3.991+w))+.37*sin(ph*2.002+.52*sin(t*4+w))
            y+=.185*sin(ph*3.008+w)+.08*sin(ph*4.97)*np.exp(-t*5)
            y*=np.exp(-t*(2.1+.002*f))
        elif k=='arc':
            y=0.
            for h in range(1,min(17,int(10800/f))):
                y+=sin(h*ph+sin(3.42*t+r.uniform(0,TAU))*.065*h+r.uniform(0,TAU))/h**.93
            y+=.44*sin(ph*.9974+w)+.36*sin(ph*1.0028-w)+.23*sin(ph*1.997-w)
        else:
            y=0.
            for h in range(1,min(14,int(5700/f))):
                a=.20*(h==1)+.11/h+.6*np.exp(-((h*f-405)/196)**2)
                b=.36*np.exp(-((h*f-796)/153)**2)+.13*np.exp(-((h*f-1661)/320)**2)
                y+=sin(h*ph+.093*h*sin(5*t+r.uniform(0,TAU))+r.uniform(0,TAU))*(a+b*(.85+.15*sin(w+t*2)))
            y+=.129*sin(ph*1.0039+w)
        return unit(y).astype('f') if k!='foil' else y.astype('f')*1.85
    if k=='scan':
        ph=TAU*f*(t-.000097*np.exp(-t*450)+.0000019*sin(137*t))
        y=sin(ph+.082*sin(2*ph))+.165*sin(2.01*ph)+.098*sin(2.995*ph)+.039*sin(5*ph)
        y*=.81+.19*np.exp(-t*100)+.02*sin(t*TAU*95)
        y+=.225*filt(z(),[1300,8000],'bandpass')*np.exp(-t*80)
        return y*1.54
    if k=='light':
        a=TAU*t
        y=.52*sin(a*50.023)+sin(a*100.04+.25*sin(t*3.1))+.121*sin(a*201.17)+.075*sin(a*301.05)
        y+=.031*sin(a*701.48)+.035*sin(a*1052.7+.21*sin(2.78*t))+.014*sin(a*2091.5)
        y+=.085*unit(filt(z(),[350,3400],'bandpass'))*(1+.4*sin(a*100.54))
        return y
    if k in ('wind','dust','groove','stall'):
        y=unit(filt(z(),o.get('band',[95,4600]),'bandpass',3))
        if k=='groove':
            a=np.zeros(N,'f')
            ix=r.integers(N,size=int(N*38/R))
            a[ix]=(r.uniform(.04,1,len(ix))**4*r.choice([-1,1],len(ix))*140)
            y+=filt(a,[940,7500],'bandpass',1)
            y*=1+.22*sin(t*TAU*.55)+.15*sin(t*TAU*1.28)
        elif k=='stall':
            y*=.15+.74*np.maximum(0,sin(t*TAU*5.1+4*sin(t*3.5)))**4
        elif k=='wind':
            y*=.75+.13*sin(t*6.2)+.12*sin(t*3.18)
        return y
    if k=='pulse':
        return sin(TAU*(f*t-.71*np.exp(-t*33)))*np.exp(-t*9)+.21*sin(TAU*f*2*t)*np.exp(-t*16)
    if k in ('clock','gate'):
        y=np.zeros(N,'f')
        for i,start in enumerate((0.,.013,.054,.082) if k=='gate' else (0.,.0074)):
            ix=int(R*start*r.uniform(.86,1.12))
            s=t[:N-ix]
            if len(s)==0 or ix>=N:continue
            base=(f if k=='clock' else 212.)*r.uniform(.9,1.12)
            a=TAU*base*s
            h=sin(a)*np.exp(-s*51)+.63*sin(2.26*a)*np.exp(-s*101)
            h+=.75*sin(a*5.31)*np.exp(-s*183)+1.7*z()[:N-ix]*np.exp(-s*211)
            y[ix:]+=h*[1.,.43,.79,.28][i]
        return filt(y,[120,6500],'bandpass')
    if k in ('ticket','spool'):
        speed=o.get('speed',r.uniform(142,183))
        v=speed*(1-.73*np.exp(-t*81)-.59*np.exp((u-1)*24)+.027*sin(96*t)+.009*sin(t*392))
        ph=TAU/R*np.cumsum(v,dtype='float64')
        teeth=(.5+.5*sin(ph))**16
        grain=.66+.23*sin(ph*.078)+.085*sin(ph*.29)+.17*sin(t*TAU*22.)
        motor=.34*sin(ph)+.32*sin(ph*2.01)+.51*sin(ph*3+.11*sin(ph*1.5))
        gears=sin(ph*6.99)+.72*sin(ph*9.07)+.7*sin(ph*14.02)
        y=grain*(motor+gears*(.26+teeth*.93)+unit(filt(z(),[620,6800],'bandpass'))*(.36+teeth*1.22))
        y+=filt(z(),[130,700],'bandpass')*3.1
        if k=='spool': y=filt(y,o.get('dark',3600))
        return unit(y).astype('f')
    raise ValueError(k)

def note(event):
    t,m,v,k,d,o,seed=event
    r=np.random.default_rng(seed)
    long=k in strings or k in ('voice','arc','pressure','glass')
    attack=.003
    release=.048
    if k in bank:
        if k not in plucks:
            attack=min(d*.25,.135 if long else .037)*r.uniform(.61,1.22)
            release=min(.29 if long else .135,d*.57)
        else:
            attack=.00033
            release=min(d*.46,.24)
    elif long:
        attack=min(.49,d*.42)
        release=min(.58,d*.39)
    elif k in ('scan','ticket','spool','clock','gate'):
        attack=.00051 if k in ('clock','gate') else .0019
        release=.007
    a=o.get('a',attack)
    b=o.get('b',release)
    N=int((d+b)*R)
    g=np.arange(N//192+2,dtype='float64')/250
    if k=='metal': y=metal(r,N,o)
    elif k in bank:y=player(r,k,m,d,v,N,g,o)
    else:y=wave(r,k,m,d,N,g,o)
    env=np.sin(np.minimum(1,g/max(.001,a))*np.pi/2)*(.5+.5*np.cos(np.pi*np.clip((g-d)/max(.002,b),0,1)))
    if (k in bank and k not in plucks and k!='metal') or long:
        u=g/d
        env*=.91+.09*np.sin(5.1*u+r.uniform(-2,.2))+.026*np.sin(g*19+r.uniform(0,TAU))
    if 'shape' in o:
        curve=o['shape']
        env*=np.interp(g/d,np.linspace(0,1,len(curve)),curve)
    gain=(v/100)**1.27*trim[k]*.053
    contour(y,env*gain)
    return y,r.uniform(-.067,.067)+stereo.get(k,0.)

@functools.lru_cache()
def ir(size,ch):
    rng=np.random.default_rng(412+ch+size*73)
    rt=(1.68,5.2)[size]
    n=int(rt*R*.91)
    t=np.arange(n)/R
    x=rng.standard_normal(n,dtype='f')
    tail=np.exp(-6.9*t/rt)*np.minimum(1,t/.045)
    impulse=filt(x,3450 if size==1 else 6400)*tail
    impulse+=.66*filt(x,1400)*tail**.66
    impulse=filt(impulse,135 if size==1 else 108,'highpass')
    impulse/=np.sqrt(np.sum(impulse**2))*1.93
    for when,level in zip([.001,.007,.016,.027,.049,.064],[.31,-.26,.2,.16,-.15,.11]):
        impulse[int((when+rng.uniform(.0005,.005))*R)]+=level*rng.choice([-1,1])
    return np.pad(impulse,(int(R*(.038 if size else .009)),0))

def wet(send,size,ch):
    return signal.oaconvolve(send,ir(size,ch))[:len(send)]

def vinyl(x,base):
    g=base+np.arange(len(x)//192+2)/250.
    cents=(4.1*np.sin(g*3.46)+2.45*np.sin(g*8.19+.1*np.sin(g*4))+1.2*np.sin(g*39)+.72*np.sin(g*71.14))
    for where,depth,length in [(85.84,-17,.08),(126.46,-112,.7),(202.7,-147,.38),(266.8,-480,.83),(529.1,-92,.58)]:
        cents+=depth*np.exp(-((g-where)/length)**2)
    y=play(x,1.,2**(cents/1200),len(x))
    y=filt(filt(y,154,'highpass'),5560,order=3)
    return .129*np.tanh(y/.125)

def segment(events,base,end,idx,out):
    global memory
    if idx in (1,4,5):
        memory=sf.read(out/'0.wav',dtype='float32')[0].mean(1)
    n=round((end-base)*R)
    dry=np.zeros((n,2),'f')
    sends=np.zeros((3,n),'f')
    start=time.time()
    for event in events:
        t,m,v,k,d,o,seed=event
        if not base<=t<end:continue
        a=round((t-base)*R)
        y,p=note(event)
        b=min(a+len(y),n)
        y=y[:b-a]
        pan=o.get('pan',p)
        disc=o.get('disc',0)
        sends[2,a:b]+=y*disc
        left=math.sqrt((1-pan)*.5)
        right=math.sqrt((1+pan)*.5)
        dry[a:b,0]+=left*(1-disc)*y
        dry[a:b,1]+=right*(1-disc)*y
        room=o.get('room',.22 if k in bank else .115)
        hall=o.get('hall',.24 if k in strings else .14 if k in bank else .062)
        sends[0,a:b]+=(1-disc)*room*y
        sends[1,a:b]+=(1-disc)*hall*y
    print(f'{idx}: players {time.time()-start:.1f}s',flush=True)
    if sends[2].any():
        x=vinyl(sends[2],base)
        dry[:,0]+=.765*x
        dry[:,1]+=.64*x
        sends[0]+=.32*x
        sends[1]+=.13*x
    for ch in [0,1]:
        dry[:,ch]+=.56*wet(sends[0],0,ch)+.57*wet(sends[1],1,ch)
    dry=filt(dry,26,'highpass')
    dry[:240]*=np.linspace(0,1,240)[:,None]
    taper={128:.029,268:.008,430:.093,466:.26,498:.005,540:6.8}.get(end,.035)
    count=round(taper*R)
    dry[-count:]*=np.linspace(1,0,count)[:,None]
    sf.write(out/f'{idx}.wav',dry,R,subtype='FLOAT')
    print(f'{idx}: full {time.time()-start:.1f}s rms={rms(dry):.4f} peak={np.max(np.abs(dry)):.3f}',flush=True)
