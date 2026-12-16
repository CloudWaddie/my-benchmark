import csv
import random
import math
import numpy as np
from hits import SCANS, PRINTS, GATES

r = random.Random(4917)
events = []
u = r.uniform
def n(t,m,v,k,d,**o):
    if d<.018 or v<1:return
    events.append((round(t,5),m,min(127,int(round(v))),k,round(d,5),o,r.getrandbits(32)))

def curve(x,*pts):
    return float(np.interp(x,pts[::2],pts[1::2]))

def air(t,d,v,**kw):
    n(t,0,v,'wind',d,pan=-.7,**kw)
    n(t+.017,0,v*.94,'wind',d,pan=.77,**kw)

def strike(t,m,v,pan=.0):
    n(t,m,v,'pulse',.55,pan=pan)
    n(t+.011,m+29,v*.56,'clock',.12,pan=-pan)

def line(k,t,seq,v,tempo=1,**kw):
    prev=None
    for evt in seq:
        pitch,length,*args=evt
        vol=args[0] if args else 1
        h=(args[1] if len(args)>1 else .92)*tempo*length
        if pitch:
            opts=kw.copy()
            if prev:
                opts.setdefault('slide',max(-43,min(34,(prev-pitch)*7.5))*u(.57,1.19))
            n(t,pitch,v*vol,k,h,**opts)
        prev=pitch
        t+=length*tempo

def cloud(t,d,pitches,v,k='glass',a=.41,**opts):
    for i,m in enumerate(pitches):
        dt=u(0,min(d*.13,.23))
        pan=u(.28,.86)*(1 if i%2 else -1)
        n(t+dt,m,v*u(.81,1.1),k,d-dt,a=d*a,pan=pan,hall=.46,**opts)

def rise(end,d,v,m=48,shimmer=True):
    n(end-d,m,v,'arc',d,a=d*.9,b=.43,shape=(.06,.33,.83,1),pan=-.2,hall=.47)
    n(end-d*.7,m+12,v*.74,'voice',d*.7,a=d*.5,b=.78,shape=(.1,.25,.72,1),pan=.49,hall=.5)
    air(end-d*.55,d*.55,v*.45,a=d*.52,b=.52,band=[235,5300],shape=(.03,.19,.56,1))
    if shimmer:
        n(end-d*.63,0,v*.61,'metal',d*.63,a=d*.5,b=.55,back=True,speed=.72,pan=-.49,hall=.52,shape=(0,.25,1))

def fold(t,v,d=.17,pan=-.19,**opts):
    n(t,0,v,'spool',d,pan=pan,**opts)
    n(t+d+.008,57,v*.93,'clock',.115,pan=pan+.11)

def machine():
    for i,(t,d) in enumerate(PRINTS):
        v=curve(t,0,59,54,42,127,44,204,36,274,31,458,20)
        n(t,0,v,'ticket',d,pan=u(-.21,.21),speed=u(151,194))
        n(t-.035,50,v*.94,'clock',.119,pan=.17)
        n(t+d-.07,0,v*.61,'wind',.16,a=.08,b=.15,band=[2300,7100],pan=u(-.6,.6))
    for i,t in enumerate(GATES):
        v=curve(t,0,89,54,77,128,76,204,79,268,63,275,45,359,53,430,49,466,64)
        n(t,0,v,'gate',.201,pan=-.09)
        if t<204 or t==466:
            n(t+.003,36 if t<43 else 41,v*.56,'pulse',.32,pan=.075)
    for i,t in enumerate(SCANS):
        v=curve(t,286,39,302,33,350,34,362,53,378,48,407,43,420,42,429.33,34)
        n(t,96,v*u(.9,1.1),'scan',u(.072,.114),pan=curve(t,286,-.43,347,.31,362,.22,420,.07),room=.22,hall=.061)
        if t<380: continue
        f=curve(t,380,9,387,21,403,29,422,33,429,16)
        n(t+.037,84,f,'glass',u(.49,1.16),a=.1,b=.45,pan=-.4,hall=.44,shape=(1,.8,.13))
        n(t+.023,72,f*1.46,'key',u(.25,.47),pan=.36,hall=.27)
        if 389<t<429:n(t+.322,72,f*.56,'foil',.38,pan=-.53,hall=.33)

def rules():
    n(.22,0,13,'wind',12.32,a=2.11,b=2.9,band=[270,670])
    n(2.11,48,19,'arc',5.67,a=.23,b=3.1,shape=(1,.67,.3,.03),pan=.09,hall=.79)
    n(4.98,96,35,'scan',.104,pan=.17,hall=.32)
    n(5.48,96,39,'scan',.082,pan=.21,hall=.44)
    n(5.545,72,31,'glass',2.28,a=.16,b=.67,shape=(1,.82,.11),pan=-.45,hall=.68)
    n(7.9,36,32,'pressure',7.51,a=2.18,b=1.19,shape=(.41,.9,.54,.88,1))
    n(9.8,60,38,'foil',1.8,pan=-.47,hall=.7)
    cloud(10.84,4.52,[67,72,79],18,'voice',.71,b=.9)
    for i,(t,m,d) in enumerate([(11.07,67,.68),(12.04,65,.42),(12.89,57,.75),(16.6,48,2.71),(17.58,60,1.78),(20.04,62,.36),(22.52,64,2.04)]):
        n(t,m,32 if i<3 else 38,'key' if i%2==0 else 'foil',d,pan=(-1)**i*.47,hall=.68,room=.3)
    n(15.79,38,45,'tenor',4.67,a=2.84,b=1.31,hall=.53,shape=(.44,.94,.87,.2))
    n(21.7,50,39,'wood',1.81,pan=-.12,hall=.36)
    cloud(22.92,6.45,[53,60,64,69],25,'voice',.52,b=1.2)
    for j,t in enumerate([23.1,23.97,24.57,25.18,25.47,26.8,27.19,28.05,29.52]):
        n(t,53+j%4*7,47-j*1.6,'clock',.13,pan=.57*math.cos(j*1.6))
    n(29.57,34,51,'pluck',2.74,pan=-.36,hall=.49)
    n(29.63,34,35,'pressure',6.68,a=.44,b=.94,shape=(1,.86,.39,.06))
    line('reed',30.03,[(60,.46),(60,.91,.93),(67,1.94,.93),(65,.64,.8),(57,1.94,.55)],36,disc=.63,hall=.5,dark=1750)
    n(29.87,0,6,'groove',5.87,a=.5,b=.36,disc=1)
    n(32.58,50,26,'glass',5.66,b=1.03,hall=.76,pan=.34)
    cloud(36.75,5.31,[37,53,58],30,'arc',.53,b=.81)
    n(37.32,0,16,'metal',4.74,a=.91,b=.89,type='scrape_1',speed=.54,hall=.71)
    line('harp',38.58,[(67,.92,1,1.9),(65,.78,.76,2.4),(61,1.62,.82)],42,pan=-.36,hall=.58)
    for i,t in enumerate([37.71,38.52,39.29,39.98,40.77,41.4,42.02,42.72,43.32,43.91,44.43,44.99,45.53,46.12,46.7,47.29,47.89,48.46,49.06,49.67,50.28,50.86,51.46,52.07,52.71,53.31,53.94]):
        n(t,49 if i%3==0 else 67,52 if i%3==0 else 33,'clock',.11,pan=(-1)**i*.28)
        if i>8 and i%3==0: strike(t,36,37)
        if i>10 and i%3: n(t+.015,60 if i%3==1 else 64,28,'pin',.31,disc=.7)
    cloud(43.62,10.5,[48,55,58,62],31,'voice',.58,b=1.2,shape=(.29,.73,1,.85,.24))
    n(44.11,0,9,'groove',12.08,disc=.9,a=6.74,b=.11)
    n(46.65,40,38,'bassoon',3.86,disc=.6,hall=.33)
    n(49.96,36,57,'pluck',1.81,disc=.38,hall=.34)
    n(50.07,55,36,'horn',3.5,a=2.51,b=.31,disc=.39)
    rise(54.04,3.29,39,48)
    n(54.18,0,12,'groove',2.19,disc=1)

chords = {
    'F':[41,48,57,60,67], 'FM':[41,48,57,64,67], 'F6':[41,48,57,62,67],
    'Fa':[33,48,53,60,67], 'Fc':[36,45,53,57,65], 'F7':[36,48,53,57,63],
    'F9':[41,48,57,63,67], 'D':[38,45,53,60,64], 'Dc':[36,45,53,57,62],
    'Db':[35,50,53,57,62], 'Bb':[34,41,50,57,60], 'Bf':[41,46,50,57,62],
    'B6':[34,41,50,55,60], 'Bm':[37,46,53,58,67], 'Bmf':[41,49,55,58,65],
    'C':[36,43,52,58,62], 'Ct':[36,43,52,58,61], 'Cs':[36,43,53,58,62],
    'Ce':[40,48,55,58,64], 'Cm':[36,43,51,58,62], 'Cb':[34,48,52,55,62],
    'G':[43,50,58,62,69], 'G2':[31,43,53,58,62], 'G7':[43,50,53,59,64],
    'Ac':[37,45,52,58,64], 'A':[33,45,55,61,64], 'At':[33,45,55,58,64],
    'Am':[33,45,52,60,64], 'D7':[42,45,54,60,69], 'Da':[33,45,50,57,65],
    'Eb':[39,46,55,62,65], 'Ab':[32,44,51,60,63], 'Ebm':[39,46,54,58,65],
    'DbM':[37,44,53,60,65], 'Gb':[30,42,53,58,61], 'Af':[32,44,53,60,65],
    'Gb9':[42,49,53,58,63], 'B9':[35,47,51,57,61], 'Em':[40,47,55,62,66],
    'Eo':[40,46,55,61,64], 'C9':[36,46,52,57,62], 'As':[33,45,52,55,62],
}

head = 'F6 Ce D F7 Bb Bm Fc C Bb Ac D D7 G C FM Bmf'.split()
song = [
    [(79,1.54),(77,.46,.93),(69,1,.82)],
    [(70,1.61,.92),(72,.39,.84),(74,.53,.9),(76,.47,.96)],
    [(81,1.55,1.03),(79,.48,.86),(77,.97,.89)],
    [(75,1.68,.89),(74,.72,.74),(72,.6,.78)],
    [(77,1.42),(74,.58,.87),(69,1,.8)],
    [(67,.55,.9),(65,.45,.76),(73,1.51,1.04),(72,.49,.91)],
    [(72,1.94,.94),(65,.58,.68),(69,.48,.81)],
    [(67,1.41,.92),(64,.59,.75),(72,.46,.76,.7),(72,.54,.9,.85)],
    [(79,1.53),(77,.47,.91),(69,1,.83)],
    [(70,1.21,.92),(69,.77,.78),(73,.49,.84),(76,.53,.97)],
    [(74,.92,.95),(77,.97),(81,1.11,1.03)],
    [(84,1.72,1.04),(82,.68,.86),(81,.6,.94)],
    [(86,1.93,1.1),(84,.53,.9),(82,.54,.88)],
    [(84,1.49,1.04),(79,.48,.94),(76,1.03,.9)],
    [(77,2.19,1,.98),(72,.81,.76)],
    [(79,1.61,.93),(77,1.39,.81,1.14)],
]

def tune(bars,idx,k,v,shift=0,stretch=1.,delay=0,**kw):
    last=None
    for j,i in enumerate(idx):
        t=bars[j]
        seconds=bars[j+1]-t
        a=t
        vel=v[j] if isinstance(v,list) else v
        for q,(m,b,*extra) in enumerate(song[i]):
            phrase=extra[0] if extra else 1
            dur=extra[1] if len(extra)>1 else (.99 if q<len(song[i])-1 else .94)
            note=m+shift
            if vel:
                jit=u(-.014,.014) if q else u(.001,.022)
                glide=0 if not last else max(-64,min(43,(last-note)*8))*u(.58,1.14)
                opts=kw.copy()
                if last: opts['slide']=glide
                if b>1.31:
                    opts.setdefault('shape',(.95,1.07,1.,.84))
                n(a+jit+delay,note,vel*phrase*u(.965,1.035),k,b*seconds/3*dur*stretch,**opts)
            last=note if vel else None
            a+=b*seconds/3

def measures(t,end,widths):
    return np.interp(np.cumsum([0]+widths),[0,sum(widths)],[t,end]).tolist()

def turn(t,d,c,v,disc=0,flourish=False):
    root,low,x,y,z=chords[c]
    n(t+u(.004,.021),root,v,'pluck',d*u(.55,.82),disc=disc*.39)
    n(t+.012,low,v*.48,'bassoon',d*u(.28,.47),disc=disc)
    for j,beat in enumerate([.303,.656]):
        tick=t+d*(beat+u(-.009,.007))
        for i,m in enumerate([x,y,z]):
            level=v*[.61,.53,.47][i]*(1 if j==0 else .84)
            n(tick+u(-.019,.019),m,level,'pin',d*(.199 if j==0 else .152),disc=disc)
        if flourish:
            n(tick,low+12,v*.45,'mute',d*.15,disc=disc)
        n(tick,65 if j==0 else 72,v*.64,'clock',.13,pan=.44)
    if flourish:
        n(t+.83*d,low,v*.56,'harp',d*.62,pan=-.31)

def choir(t,d,c,v,scale=1,high=True):
    root,low,x,y,z=chords[c]
    opts=[(root,'tenor',1,.18),(low,'horn',.92,-.34),(x,'alto',.78,.37),
          (y,'sop',.77,-.51),(z,'voice',.67,.63)]
    if high:opts+=[(y+12,'sop',.55,.24),(z+12,'glass',.44,-.74)]
    for j,(m,k,g,p) in enumerate(opts):
        lag=0 if j==0 else u(.01,.089)
        n(t+lag,m,v*g*u(.93,1.05),k,d*scale-lag,a=min(d*u(.13,.37),.57),b=min(.49,d*.29),
          pan=p,hall=.38,room=.24,shape=(.81,.92,1.,.91))

def run(t,d,c,v,style=0,kit='harp',rev=False,pan=.44):
    root,low,x,y,z=chords[c]
    arps=[[root+12,low+12,x+12,y+12,z+12,x+24],
          [low,x,y,z,y+12,z,x+12,y+12,z+12],
          [low,x,y,z,x+12,y+12,z+12,x+24,y+24,z+24],
          [x,y,z,x+12,z,y+12,z+12,x+24,y+12,z+12,x+12,z]]
    ls=arps[style]
    if rev:ls=ls[::-1]
    for i,m in enumerate(ls):
        n(t+d*i/len(ls)+u(0,.011),m,v*(1-i/len(ls)*.24)*u(.82,1.12),kit,min(1.1,d*.74),hall=.29,pan=pan)

def youth():
    bars=measures(56,85.72,[1.93,1.79,1.81,1.69,1.88,2.,1.89,1.77,1.85,1.7,1.77,1.91,1.98,1.83,1.77,2.31])
    line('reed',55.27,[(72,.348,.9,.72),(72,.392,1,.88)],72,disc=.94)
    n(55.05,0,8,'groove',32.,disc=1,a=.18,b=1.11)
    n(55.38,0,6,'groove',35.,pan=-.63,a=.5,b=1.41)
    tune(bars,range(16),'reed',[82,78,82,78,79,82,74,67,76,77,81,79,84,79,75,64],disc=.88)
    tune(bars[4:],range(4,8),'mute',[45,64,55,44],-12,delay=.037,disc=.74,hall=.48)
    tune(bars[8:],range(8,16),'solo',[37,41,51,57,64,56,46,38],delay=.016,disc=.45,hall=.37)
    tune(bars[10:],range(10,16),'tenor',[41,45,58,52,44,37],-24,delay=.021,hall=.38)
    for i,c in enumerate(head):
        t=bars[i];d=bars[i+1]-t
        k=curve(i,0,.99,6,.76,12,.38,15,.27)
        turn(t,d,c,curve(i,0,62,6,58,12,69,15,52),k,i in [2,4,6,8,9,10,12,13])
        root,l,x,y,z=chords[c]
        n(t+.03,x,31+i*.62,'horn',d*.91,disc=k)
        if i>=4:n(t+.095,l,27+i*.89,'alto',d*.87,disc=k*.71,hall=.33)
        if i>=8:choir(t,d,c,curve(i,8,31,12,49,15,29),high=False)
        if i in (1,3,7,10,13):run(t+.53*d,.47*d,c,39,0,rev=i in (1,13))
        if i in (0,4,8,12):n(t+.06,y+24,23,'bell',1.35,hall=.46,pan=.61)
    line('bassoon',bars[2]+.56,[(53,.77),(57,.41,.79),(63,.59,.87),(60,.51,.73),(57,.46,.64),(53,.35,.6)],44,disc=.75)
    rise(bars[12],3.62,36,50)
    air(72.86,12.7,9,a=7.,b=2.,band=[620,3400])
    middle=measures(85.72,104,[1.82,1.53,1.47,1.62,1.39,1.45,1.39,1.52,1.47,1.39,1.45,1.78])
    colors='D Dc Db Bb Bm Fc G C Am D G Cs'.split()
    flight=[[69,72,77,76],[74,72,69,65],[71,74,77,79],[81,77,74,72],
            [73,70,67,65],[69,72,77,81],[82,81,79,77],[76,72,67,64],
            [64,69,72,76],[77,76,74,72],[70,74,79,81],[82,79,77,76]]
    for j,c in enumerate(colors):
        t=middle[j];d=middle[j+1]-t
        turn(t,d,c,58+.85*j,.26,j%3==0)
        choir(t,d,c,39+j*1.25,high=j>6)
        lang=flight[j]
        phrase=[(lang[0],.94),(lang[1],.57,.8),(lang[2],1.01,.92),(lang[3],.48,.78)]
        line('mute' if j<6 else 'reed',t+.043,phrase,66 if j<6 else 59,d/3,hall=.36,disc=.53 if j<6 else .18)
        if j%2==0:line('flute',t+.058,[(m+12 if m<75 else m,p,a[0] if a else 1) for m,p,*a in phrase],39,d/3,hall=.38)
        if j>2:
            run(t,d,c,42,j%2,kit='harp' if j%2 else 'foil',rev=j%3==2,pan=.64 if j%2 else -.67)
        n(t+.32*d,0,22,'spool',.066,pan=.59)
    rise(104,3.4,49,48)
    bars=measures(104,114,[1.62,1.48,1.6,1.72,1.69,1.89])[:-1]+measures(114,128,[1.99,1.84,1.93,1.93,1.71,2.04,2.56])
    ids=[0,1,2,3,4,5,8,9,10,11,12,13,14]
    tune(bars,ids,'solo',[69,64,68,65,65,70,83,78,81,86,87,78,75],hall=.37)
    tune(bars,ids,'reed',[65,61,64,63,63,67,69,65,64,66,73,72,62],disc=.19,delay=.031)
    tune(bars[6:],ids[6:],'sop',[69,66,76,81,87,71,62],delay=.012,hall=.44)
    tune(bars,ids,'tenor',[49,47,52,48,48,49,59,54,59,63,67,61,46],shift=-24,delay=.009)
    for i,idx in enumerate(ids):
        c=head[idx];t=bars[i];d=bars[i+1]-t
        turn(t,d,c,64 if i<6 else 76,.07,True)
        choir(t,d,c,curve(i,0,51,5,47,6,68,10,78,12,51))
        run(t+.017,d,c,43 if i<6 else 58,1 if i%2 else 3,pan=.61*(-1)**i)
        if i>=6:
            root=chords[c][0]
            n(t,root,57,'pressure',d*.94,a=.18,shape=(1,.9,.69),b=.24)
            strike(t,root,56)
            n(t+.042,chords[c][3]+12,48,'voice',d,hall=.54,pan=.53)
            n(t+.04,chords[c][3]+24,27,'bell',d*.95,pan=-.7,hall=.66)
    rise(114,3.74,65,41)
    n(114.,0,50,'metal',4.21,pan=.35,hall=.71,speed=.75)
    rise(bars[10],3.82,54,50)
    n(124.65,0,13,'groove',3.35,a=2.33,b=.1,disc=1.)
    n(125.56,72,45,'mute',2.32,disc=1,shape=(.51,.94,.27),sink=-28)

def past():
    n(128.03,41,28,'pressure',11.42,a=.24,b=2.,shape=(1,.76,.43,.21,.14))
    n(128.04,0,10,'groove',10.18,disc=.93,a=.08,b=1.91,shape=(1,.46,.85,.26,.52,.13))
    n(129.86,41,33,'tenor',5.77,a=1.89,b=1.44,hall=.71,shape=(.2,.86,1,.79,.31))
    line('mute',130.21,[(67,.51,.74),(65,.89,.85),(57,2.83,.94),(0,.72),(58,1.43,.79),(57,.69,.63),(53,1.69,.56)],53,pan=.29,disc=.73,hall=.54)
    line('reed',135.34,[(48,.73,.77),(53,1.62),(57,.77,.9),(60,2.7,.93),(58,.86,.87),(55,1.67,.75)],42,pan=-.35,hall=.47)
    n(137.56,37,37,'pluck',2.,pan=.19)
    cloud(138.47,5.16,[49,53,58,67],23,'voice',.36,b=1.31)
    n(141.71,65,32,'solo',2.33,pan=-.66,a=1.17,b=.41,hall=.71,sink=-31)
    for j in range(63):
        t=133.41+j*1.096+u(-.015,.014)
        v=curve(t,133,39,148,44,161,36,168,28,179,32,189,41,201,53)
        n(t,45 if j%2==0 else 56,v,'clock',.129,pan=-.53)
        if 141<t<168 or 181<t:
            k=t+curve(t,141,.57,165,.025,181,.07,202,.54)
            n(k,69,v*.89,'clock',.137,pan=.49)
        if j%2 and t>150:
            n(t+.021,0,14,'spool',.053,pan=-.53,dark=1900,speed=118)
    notes='D Ac Dc Db Bb Am Af G2'.split()
    starts=[144.93,147.55,150.34,152.98,155.62,158.37,161.03,163.76,166.52]
    for i,c in enumerate(notes):
        t=starts[i];d=starts[i+1]-t
        root,low,x,y,z=chords[c]
        n(t,root,45-i*.65,'wood',d*.89,pan=.05,hall=.35)
        n(t+.038,root,45+i*.84,'tenor',d*.92,a=.48,pan=-.19,hall=.4)
        n(t+.18,x,27+i*1.45,'alto',d*.94,a=.56,pan=.44,hall=.35)
        n(t+d*.47,y,26+i*.92,'harp',d*.8,pan=-.53,hall=.47)
        if i%2==0:
            n(t+.06,z,23+i*1.01,'glass',d*1.43,a=.56,b=.95,hall=.62,pan=.73)
        n(t+.09,low,22+i*1.18,'voice',d,a=.76,b=.61,hall=.48,pan=-.63)
    line('bassoon',145.46,[(57,1.35),(60,.73,.84),(61,1.59,.95),(57,.84,.79),(53,2.15,.77),(50,.62,.65),(0,.54),
                         (53,.63,.79),(57,.69,.9),(62,1.58),(60,.52,.8),(57,.74,.84),(52,2.65,.8)],51,pan=-.31,hall=.32)
    line('mute',151.12,[(69,.69,.82),(69,.83),(71,1.29),(69,.63,.8),(65,.71,.87),(62,1.81,.87),
                      (0,1.),(64,1.08,.7),(60,1.64,.86),(65,2.37,.96),(63,.53,.73),(62,1.71,.8)],54,pan=.48,disc=.42,hall=.47)
    line('solo',159.18,[(64,1.63,.72),(65,2.19,.81),(67,.64,.77),(70,1.34),(69,.87,.81),(65,.67,.71)],42,hall=.65)
    air(162.72,5.51,11,a=3.56,b=1.76,band=[180,3700])
    n(166.57,36,41,'pluck',2.8,hall=.43)
    n(166.72,48,25,'voice',5.11,a=.18,b=1.2,shape=(1,.84,.33,.17),pan=.21,hall=.62)
    n(167.05,60,26,'foil',.98,pan=-.51)
    n(167.76,60,27,'foil',1.12,pan=.52)
    n(168.43,72,24,'glass',4.3,a=1.91,b=.91,pan=.04,hall=.71)
    starts=[169.81,173.77,177.05,180.61,183.7,186.82]
    colors=['Bb','Bmf','Fa','G2','Cs']
    for j,c in enumerate(colors):
        t=starts[j];d=starts[j+1]-t
        choir(t,d,c,[34,42,49,45,35][j],.93,high=j<3)
        n(t+.075,chords[c][0],43,'harp',2.84,hall=.4)
        n(t+.91,chords[c][3],32,'key',.68,pan=-.49,hall=.59)
        n(t+1.62,chords[c][2]+12,30,'harp',1.26,pan=.39,hall=.48)
        if j<4:cloud(t+.27,d,[chords[c][1],chords[c][3]],25+j*2,'arc',.44,b=.61)
    line('reed',169.27,[(60,.48,.8),(67,2.16,1),(65,.71,.88),(57,1.08,.84),(58,1.31,.91),(61,1.72,.96),
                         (60,2.71),(57,.72,.87),(55,1.83,.92),(53,.71,.73),(50,.68,.71),(52,2.21,.62)],57,hall=.44,pan=-.32)
    line('solo',171.47,[(69,1.57,.81),(67,.71,.91),(65,2.29,.98),(67,1.03,.9),(69,1.42),(72,.85),(77,1.71,1.08),
                         (74,2.12,.93),(70,.57,.88),(67,1.26,.73),(65,1.32,.66)],56,hall=.5,pan=.31)
    n(183.09,0,10,'groove',19.82,disc=.94,a=4.1,b=.57)
    n(186.94,36,38,'pressure',8.13,a=.33,b=2.34,shape=(1,.67,.44,.29,.11))
    for i,(t,m,d) in enumerate([(187.61,72,.43),(188.36,72,.41),(188.98,79,.76),(190.73,77,.31),(191.1,69,.73),
                                (193.23,70,.84),(194.08,69,.49),(194.82,65,.36),(195.66,60,1.74),(198.36,60,.22),
                                (198.71,60,.23),(199.13,67,.44),(199.78,65,.59),(200.86,57,.23),(201.14,57,.37)]):
        n(t,m,44-i*.4,'reed' if i<8 else 'mute',d,disc=.91,hall=.56,b=.078,slide=-19,sink=-48 if i in [2,5,8,14] else -5)
        n(t+.046,m-12,26,'foil',d+.17,pan=(-1)**i*.53,hall=.65)
    cloud(189.82,6.1,[40,52,58,64],21,'voice',.52,b=1.12)
    n(191.78,43,43,'bassoon',4.1,a=.63,b=.53,shape=(.4,1,.97,.18),pan=.54,hall=.37)
    n(196.62,33,46,'pluck',2.1,hall=.37)
    n(196.68,45,44,'tenor',5.86,a=2.4,b=.88,hall=.51)
    cloud(197.3,6.52,[52,55,61],33,'arc',.74,b=.33)
    rise(204,4.6,42,45,False)

def spending():
    bars=[]
    for a,b in zip([204,223,240,253,263],[223,240,253,263,268]):
        count=8 if a<263 else 5
        bars+=measures(a,b,list(np.linspace(1.115,.885,count)))[:-1]
    bars.append(268)
    route=('D Dc Bb G2 Eb Bm As At '
           'D F7 Bb Bm Fc Em As A '
           'D F7 Bb Ab DbM Gb Bm Cs '
           'F Ce D Dc Bb Bm Fc Ct '
           'D Bb G2 As At').split()
    cells=[[74,69,65,64],[72,69,65,62],[70,65,62,60],[67,62,58,53],
           [70,67,65,62],[73,70,67,65],[76,74,69,67],[76,73,70,69]]
    for j,c in enumerate(route):
        t=bars[j];d=bars[j+1]-t
        root,low,x,y,z=chords[c]
        v=curve(j,0,42,7,53,8,56,15,65,16,69,20,72,23,65,24,76,29,82,32,84,35,91,36,95)
        strike(t,root,v*.96)
        n(t+.017,root,v*1.1,'pluck',min(1.29,d*.71),pan=.12)
        n(t+.012,root,v*.92,'pressure',d*.94,a=.12,b=.14,shape=(.94,.83,.77,.92))
        n(t+.005,0,v,'gate',.139,pan=u(-.51,.51))
        if j<16:
            seq=[0,3,5,8,9,11] if j%2 else [0,2,3,6,8,9,10]
        else:
            seq=[0,1,2,3,4,5,6,7]
        for ii,k in enumerate(seq):
            div=12 if j<16 else 8
            tp=t+d*k/div+u(0,.009)
            note=[low,x,y,z,x+12,y+12,z+12,x+12][ii%8]
            if j%3==2:
                note=[z+12,y+12,x+12,z,y,x,low,root+12][ii%8]
            kit=['wood','foil','pin','harp','foil','key','harp','pin'][(ii+j)%8]
            n(tp,note,v*(.94 if k%3==0 else .71)*u(.83,1.1),kit,min(d*.34,.43),pan=.48*math.sin(j+ii*.94),hall=.17)
            if k%2==1 or j>=14:
                n(tp,67-(ii%3)*5,v*.78,'clock',.08,pan=(-1)**ii*.52)
        if j in [1,3,4,6,7,9,10,11,13,14,15] or j>=16:
            fold(t+d*.33,v*.56,d*.098,pan=u(-.61,.53),speed=u(164,219))
        if j%2==0 or j>=19:
            fold(t+d*.795,v*.55,d*.165,pan=u(-.59,.61),speed=u(132,203))
        if j in [2,7,10,11,14,15] or j>=16:
            n(t+d*.53,root+12,v*.68,'pulse',.34,pan=-.32)
        if j<8:
            phrase=[(p,b,h) for p,b,h in zip(cells[j],[1.27,.51,.73,.49],[1,.76,.83,.75])]
            line('reed',t+.04,phrase,52+j*1.55,d/3,pan=-.19,hall=.28,disc=.55)
            line('tenor',t+.02,[(m-12,b,v) for m,b,v in phrase[:2]],42+j,d/3,pan=.39,hall=.46)
            if j>2:n(t+.18,x,v*.78,'alto',d*.89,hall=.39,pan=.32)
            n(t+.06,low,v*.68,'voice',d*.89,hall=.51,pan=-.5)
        else:
            choir(t,d,c,v*.9 if j<16 else v*.94,.945,high=j>=15)
            if j>10:
                n(t+.068,y,v*.65,'arc',d*.96,a=d*.35,b=.3,hall=.37,pan=.46)
                n(t+.024,x,v*.58,'voice',d*.98,hall=.49,pan=-.59)
            if j>=16:
                run(t,d,c,v*.68,3,rev=j%2==1,pan=(-1)**j*.63)
                n(t+.036,low,v*.85,'horn',d*.85,hall=.31,pan=-.15,fast=True)
                n(t+.036,z+12,v*.57,'solo',d*.82,pan=-.44,hall=.49,fast=True)
        if j>12:
            k=chords[c][3]
            n(t+.006,k+24,v*.44,'bell',.85,pan=-.51,hall=.54)
            if j>=19:n(t+.038,k+12,v*.57,'key',.29,pan=.64,hall=.41)
    for j,m in enumerate([69,75,77,73,72,71,74,73]):
        t=bars[8+j];d=bars[9+j]-t
        n(t+.013,m,59+j*2,'mute',d*.77,disc=.22,hall=.39,pan=.09,slide=-29)
        n(t+.044,m-12,52+j*2,'alto',d*.9,hall=.33,pan=.31,slide=-22)
        if j%2==1:n(t+d*.59,m+12,39+j*2,'flute',d*.35,pan=.46,hall=.37)
    for j,m in enumerate([81,79,77,75,77,78,79,82]):
        t=bars[16+j];d=bars[17+j]-t
        n(t,m,70+j*2,'sop',d*.96,hall=.38,pan=-.3,slide=-33)
        n(t+.031,m-12,69+j*2,'tenor',d*.91,hall=.32,pan=.19,slide=-26)
        n(t+.07,m,46+j*2,'reed',d*.92,hall=.36,pan=-.17,slide=-12)
        if j>3:
            n(t+d*.4,m-12,56+j*2,'mute',d*.51,hall=.36,pan=.32)
    tune(bars[24:],range(8),'sop',[85,84,88,83,87,91,94,92],delay=.023,hall=.4)
    tune(bars[24:],range(8),'reed',[73,70,78,71,74,80,82,84],delay=.011,hall=.26)
    tune(bars[24:],range(8),'tenor',[77,75,79,71,77,79,84,87],-24,hall=.42)
    for j,m in enumerate([81,82,86,88,85]):
        t=bars[32+j];d=bars[33+j]-t
        for k,off,v in [('sop',0,93),('tenor',-24,89),('reed',-12,80),('arc',-12,61),('solo',0,75),('flute',0,66)]:
            n(t+u(0,.05),m+off,v,k,d*.99,slide=-43,fast=True,pan=u(-.44,.44),hall=.35,sink=-43 if j==4 else 0)
    for t,d,v,m in [(223,3.61,41,45),(240,6.44,55,45),(247.0,2.83,43,44),(253,4.23,66,48),(263,3.86,79,48),(266.52,3.12,73,45)]:
        rise(t,d,v,m)
        n(t,0,v*.79,'metal',2.74,pan=.54,hall=.59,speed=.89)
    n(253.35,0,31,'metal',12.8,a=8.1,b=1.11,type='softmall_roll2_cresc',pan=-.37,speed=.54,hall=.48)
    air(248.81,19.19,23,a=15.4,b=.21,band=[620,8400],shape=(.08,.23,.69,1))
    for j in range(31):
        t=263.92+4.04*(1-(1-j/31)**1.51)
        d=curve(t,263.92,.092,267.96,.031)
        n(t,0,33+j*.71,'spool',d,speed=163+j*5,pan=.72*math.sin(j*2.1))
        n(t+.008,[69,72,77,82,81,76,73][j%7],39+j*.62,'key',d,pan=-.79*math.sin(j*2.1))
    n(266.91,0,53,'stall',1.09,a=.74,b=.03,band=[260,7600])
    n(267.61,0,44,'ticket',.39,speed=324,pan=.17)

def lamps():
    n(275.22,60,22,'foil',.68,pan=.22,room=.1,hall=.48)
    n(278.38,0,11,'light',.12,a=.018,b=.02,pan=-.13)
    n(278.86,0,10,'light',.17,a=.012,b=.02,pan=.15)
    n(279.33,0,21,'light',18.47,a=.95,b=1.43,pan=.16,shape=(.7,.95,.87,1,.99,.74,.26))
    n(279.37,0,12,'dust',18.26,a=1.25,b=2.24,band=[180,650],pan=-.71)
    n(279.51,0,9,'dust',17.73,a=1.64,b=2.65,band=[1300,3100],pan=.61)
    n(281.31,55,17,'voice',10.11,a=4.61,b=3.51,pan=-.21,hall=.44)
    n(284.82,67,17,'glass',7.62,a=3.84,b=1.69,hall=.81,pan=.46)
    n(286.91,84,15,'glass',2.94,a=.61,b=1.12,hall=.81,pan=-.51)
    n(289.61,48,24,'horn',6.1,a=3.5,b=1.1,hall=.61,pan=-.26)
    n(292.28,72,23,'key',.51,pan=-.27,hall=.46)
    n(293.77,72,25,'key',.61,pan=-.32,hall=.54)
    n(294.46,60,34,'wood',.39,pan=-.23,hall=.42)
    n(294.84,60,41,'wood',.48,pan=.25,hall=.46)
    n(295.23,67,34,'pin',.36,pan=-.33)
    n(295.61,65,37,'pin',.39,pan=.37)

def shop():
    bars=measures(296,312,[1.98,2.05,1.97,1.94,1.99,1.96,1.98,2.13])[:-1]
    bars+=measures(312,328,[1.95,1.87,2.18,1.98,1.99,1.98,1.87,2.18])[:-1]
    bars+=measures(328,344,[1.68,1.59,1.52,1.62,1.68,1.57,1.48,1.5,1.51,1.85])[:-1]
    bars+=measures(344,360,[1.89,1.91,1.82,1.85,1.94,2.,2.15,2.44])
    route=('F Fa G2 C D G7 G2 C '
           'Bb Bm Fa D G2 C F F9 '
           'Bb Bm Am D G2 C D G7 G2 C '
           'F6 Ce D F7 Bb Bmf Fc Cs').split()
    talk=[
        [(57,.67),(60,.33,.84),(65,.43,.95),(67,.57),(69,.52,.88),(0,.48)],
        [(65,.52,.7),(60,1.21,1),(0,.39),(57,.88,.89)],
        [(58,.81,.93),(62,.33,.77),(65,.47,.9),(69,.58,.99),(67,.81,.81)],
        [(64,1.32,1),(0,.76),(60,.42,.78),(58,.5,.8)],
        [(57,.49),(60,.51,.88),(65,.69,.99),(64,.32,.8),(62,.99,.89)],
        [(59,.74,1),(62,.32,.81),(67,.92,.92),(65,.59,.76),(0,.43)],
        [(62,.84),(65,.33,.8),(69,.71,1),(67,.37,.9),(62,.75,.71)],
        [(64,.72,.91),(60,.39,.84),(55,1.07,.87),(60,.36,.79),(60,.46,.78)],
    ]
    for j,c in enumerate(route):
        t=bars[j];d=bars[j+1]-t
        root,low,x,y,z=chords[c]
        v=curve(j,0,54,8,61,13,58,16,63,24,68,26,64,29,61,33,38)
        n(t+.008,root,v*1.14,'pluck',d*.54,pan=-.06,hall=.21)
        n(t+.061,low,v*.67,'wood',d*.48,pan=.26)
        if (j<26 or j%2==1) and j!=33:
            n(t+d*.497,low,v*.81,'pluck' if j%3 else 'wood',d*.38,pan=.16)
        for k in range(6):
            tp=t+d*k/6+u(-.011,.011)
            if k%2==1 or j%2:
                n(tp,48 if k==3 else 65,v*(.74 if k%3==0 else .47),'clock',.089,pan=.32*(-1)**k)
            if k in ([1,3,4] if j%2 else [2,3,5]) and j<32:
                n(tp+.015,[x,y,z,x+12,y,z][k],v*u(.56,.88),'pin',d*.14,pan=-.38 if k%2 else .49)
            if k==4 and j%3!=0 and j<30:
                n(tp,0,v*.41,'spool',.074,pan=.51,speed=110+4*j,dark=4150)
        if j<8:
            line('bassoon',t+.024,talk[j],v*.98,d/3,pan=-.18)
            if j%2:
                line('reed',t+d*.42,[(y+12,.61,.97),(z+12,.38,.81),(y+12,.64,.84)],v*.78,d/3,pan=.27,hall=.28)
            if j in (1,3,6):
                n(t+d*.31,x+12,v*.57,'foil',.37,pan=-.61)
                n(t+d*.65,y+12,v*.68,'foil',.47,pan=.64)
            n(t+.05,x,v*.52,'voice',d*.85,a=.29,b=.28,hall=.41,pan=.41)
        elif j<16:
            n(t+.04,x,v*.73,'alto',d*.88,a=.22,pan=.42)
            n(t+d*.42,y,v*.68,'mute',d*.39,hall=.29,pan=.31)
            if j in (10,11,12,13):run(t,d,c,36,0,rev=j%2==1)
            if j==15:run(t+d*.34,d*.66,'F9',39,1)
        elif j<26:
            n(t+.064,x,v*.62,'horn',d*.73,pan=.06)
            n(t+.13,y,v*.58,'voice',d*.73,pan=-.39)
            h=[74,73,72,69,70,72,74,71,70,67][j-16]
            phrase=[(h,.48,.83),(h,.55,.94),(z+12,.87,.97),(y+12,.56,.78),(x+12,.54,.71)]
            if j%2==0:
                line('mute',t+.011,phrase,73,d/3,disc=.39,pan=.26)
                line('bassoon',t+.03,[(x,1.71),(y,.66,.81),(z,.63,.74)],v*.78,d/3,pan=-.24)
            else:
                line('reed',t+.01,[(x+12,.89),(y+12,.55,.93),(z+12,.43,.82),(h,1.13,.93)],v,d/3,pan=-.19,disc=.25)
                line('flute',t+.06,phrase[2:],v*.69,d/3,pan=.31)
            n(t+.01,x+24,22,'bell',d*.62,hall=.42,pan=.61)
            run(t+.026,d,c,v*.58,0,kit='harp' if j%2==0 else 'foil',rev=j%2==0,pan=.57*(-1)**j)
        else:
            n(t+.03,low,v*.78,'tenor',d*.88,pan=.28,hall=.35)
            n(t+.08,y,v*.63,'alto',d*.87,pan=-.47,hall=.38)
            n(t+.09,z,v*.47,'voice',d*.93,pan=.61,hall=.46)
            if j in (26,27,28):
                run(t+d*.43,d*.55,c,v*.65,0,rev=True,pan=-.56)
            if j in (30,31,32,33):
                n(t+.04,root,v*.62,'pressure',d*.91,a=.37,b=.54)
    line('reed',bars[8]+.013,[(77,1.16),(74,.42,.88),(69,.47,.86),(70,.63,.84),(73,.67),(72,.61,.9)],62,pan=.09,hall=.32)
    line('mute',bars[10]+.01,[(72,.77),(69,.67,.88),(65,.58,.92),(64,.36,.79),(62,.74,.87),(69,.87,.75)],71,pan=.21,disc=.34)
    line('reed',bars[12]+.02,[(67,.56),(70,.37,.9),(74,.87,.98),(77,.23,.72),(76,.81),(72,.43,.9),
                             (67,.74,.78),(65,1.36,.81),(63,1.47,.89)],65,pan=-.12,hall=.39)
    n(327.07,0,31,'metal',1.2,a=.89,back=True,pan=.48,hall=.48)
    n(329.13,0,7,'groove',14.72,disc=.89,a=2.37,b=.91)
    line('bassoon',343.42,[(60,.27,.84),(60,.31,.92)],59,pan=-.21)
    tune(bars[26:],range(8),'bassoon',[63,59,62,58,56,52,48,36],shift=-12,hall=.31,pan=-.24)
    tune(bars[26:],range(8),'flute',[44,38,44,37,41,39,32,0],delay=.052,hall=.38,pan=.31)
    n(353.61,0,17,'light',6.39,a=4.4,b=1.27,pan=.21)
    n(357.66,72,19,'glass',2.64,a=1.56,b=1.62,hall=.62,pan=-.45)

def queue():
    n(360.02,0,18,'light',25.07,a=.36,b=3.31,pan=.11,shape=(1,.81,.95,.73,.62,.91,.58))
    n(360.15,0,8,'dust',26.11,a=.76,b=2.12,pan=-.59,band=[210,540])
    n(361.42,0,8,'dust',24.79,a=1.41,b=2.01,pan=.59,band=[710,1670])
    for i,t in enumerate([363.01,364.47,366.23,369.01,370.93,373.08,375.13,376.67,378.32,379.34,380.68,381.35,382.01,382.66,383.34,384.01]):
        n(t,49 if i%2==0 else 60,24+i*.91,'clock',.094,pan=(-1)**i*.24)
    for i,t in enumerate([365.61,367.23,371.98,372.3,375.97,379.95,382.36]):
        n(t,84-i//3*12,10+i*2.33,'glass',.84+i*.14,a=.12+i*.03,b=.73,pan=(-1)**i*.6,hall=.66,shape=(1,.76,.13))
    n(369.92,48,21,'voice',7.72,a=3.61,b=2.63,hall=.41,pan=-.22)
    n(372.61,55,17,'horn',4.96,a=2.72,b=2.19,hall=.47,pan=.18)
    n(376.04,36,36,'wood',2.2,pan=-.22,hall=.5)
    n(378.59,48,32,'harp',1.7,pan=.31,hall=.46)
    n(380.01,55,34,'pin',.53,pan=.17)
    n(381.31,60,32,'pin',.41,pan=-.24)
    n(382.02,36,38,'pluck',.96)
    n(383.33,60,31,'wood',.42,pan=.28)
    n(383.66,60,34,'wood',.49,pan=.28)
    route='F6 Ce D F7 Bb Bm Fc C Am D G2 Cs Bb Bm Fc C F6 Ce D F7 Bb Bm Cs'.split()
    bars=[384+i*2 for i in range(24)]
    for i,c in enumerate(route):
        root,low,x,y,z=chords[c]
        t=bars[i]
        v=curve(i,0,35,3,42,7,47,11,49,12,54,15,61,19,68,20,67,22,48)
        n(t+.008,root,v*1.19,'pluck' if i%3 or i>6 else 'wood',1.31,pan=-.14,hall=.29)
        if i>1:n(t+.018,low,v*.74,'wood',.84,pan=.32,hall=.23)
        for j in [1,2]:
            tp=t+(.63 if j==1 else 1.322)+u(-.015,.012)
            n(tp,x if j==1 else y,v*.79,'key',.18,pan=(-1)**j*.42,hall=.28)
            n(tp,65 if j==1 else 72,v*.83,'clock',.093,pan=(-1)**j*.63)
            if i>=3:
                n(tp+.017,z,v*.81,'pin',.32,pan=.22)
                n(tp+.037,x,v*.82,'harp',.61,pan=-.28)
            if i>6:
                n(tp-.018,0,v*.41,'spool',.079,pan=.53*(-1)**j,speed=154+9*j)
                n(tp-.322,low+12,v*.43,'foil',.33,pan=.62*(-1)**j)
        if i>2:
            n(t+.084,z,v*.72,'voice',1.92,a=.76,b=.43,hall=.54,pan=.56)
            n(t+.039,x,v*.75,'alto',1.79,a=.39,b=.32,hall=.34,pan=.35)
        if i>6:
            n(t+.03,root,v*.71,'pressure',1.88,a=.23,b=.32)
            n(t+.063,low,v*.75,'horn',1.8,hall=.31,pan=-.41)
            n(t+.09,y,v*.66,'glass',1.81,hall=.48,pan=-.68)
        if i>10:
            strike(t,root,v*.74)
            n(t+.074,y+12,v*.61,'arc',1.69,a=.74,b=.31,hall=.45,pan=.38)
            n(t+.082,x,v*.62,'sop',1.88,pan=-.41,hall=.43)
        if i>=15:
            n(t+.037,low,v*.78,'tenor',1.87,pan=.26,hall=.42)
            run(t+.03,1.97,c,v*.63,0,rev=i%2==0,kit='harp',pan=(-1)**i*.47)
    tune(bars,range(8),'foil',[34,34,40,36,39,38,41,37],-12,hall=.51,pan=-.51)
    tune(bars[4:],range(4,8),'reed',[43,44,46,45],shift=-12,hall=.36,pan=-.13)
    line('bassoon',400.04,[(57,1.01),(60,.51,.9),(64,.47,.96),(65,1.29),(64,.38,.88),(62,.35,.83),
                         (58,.98,.86),(57,.34,.78),(55,.68,.89),(53,.69,.81),(52,1.23,.73)],57,pan=-.16,hall=.37)
    line('mute',401.96,[(69,.56,.79),(69,.39,.98),(74,1.27),(77,.79,.96),(74,.61,.84),(70,.33,.79),
                      (67,.63,.8),(65,1.53,.74)],60,pan=.38,hall=.47,disc=.22)
    tune(bars[12:],range(4,8),'tenor',[62,64,63,66],-12,pan=.25,hall=.48)
    tune(bars[12:],range(4,8),'flute',[36,38,42,41],delay=.039,pan=-.28,hall=.45)
    tune(bars[16:],range(7),'reed',[64,65,67,66,69,69,53],pan=-.05,hall=.35)
    tune(bars[16:],range(7),'tenor',[56,57,58,57,63,64,53],-12,pan=.19,hall=.41)
    tune(bars[18:],range(2,7),'solo',[44,49,52,55,46],delay=.036,pan=-.28,hall=.51)
    rise(416,3.37,32,48,False)
    n(425.32,0,15,'groove',4.68,a=3.97,b=.04,disc=.86,shape=(.07,.36,.78,1))
    n(428.84,72,32,'glass',1.16,a=.49,b=.2,pan=.39,hall=.61)

def question():
    n(430.01,72,21,'glass',4.74,a=.13,b=1.76,pan=.27,shape=(1,.76,.51,.16,.1),hall=.66)
    n(431.22,0,12,'light',21.94,a=4.61,b=2.86,shape=(.73,1,.91,.66,.34,.18))
    n(433.01,48,24,'harp',3.78,pan=.09,hall=.28,room=.16)
    n(434.16,53,28,'reed',3.23,pan=-.31,a=.84,b=.66,hall=.26,room=.15)
    n(435.31,60,29,'mute',2.23,pan=.34,a=.61,b=.52,hall=.31,room=.14)
    n(437.89,53,25,'clock',.082,pan=-.45)
    n(438.66,57,26,'clock',.091,pan=.42)
    n(439.37,45,31,'wood',2.46,pan=.04,hall=.38)
    line('reed',439.59,[(53,1.33,.78),(57,.71,.87),(60,2.14),(58,1.21,.84),(57,1.13,.77),(53,2.23,.73)],39,pan=-.21,hall=.41)
    line('mute',442.41,[(65,1.09,.74),(64,.92,.84),(62,2.17,.94),(60,1.37,.84),(57,2.51,.68)],43,pan=.24,hall=.39)
    n(443.64,34,31,'tenor',3.83,a=1.44,b=1.28,pan=.14,hall=.52)
    n(446.21,60,17,'glass',5.73,a=2.91,b=1.61,pan=.46,hall=.59)
    n(447.4,37,26,'harp',3.86,pan=-.32,hall=.52)
    n(448.84,55,27,'alto',4.12,a=1.71,b=1.41,pan=-.22,hall=.53,shape=(.67,1,.61,.18))
    n(449.04,53,23,'voice',4.88,a=2.19,b=1.86,pan=.28,hall=.68,shape=(1,.93,.67,.37,.11))
    n(453.47,60,24,'clock',.078,pan=-.16)
    n(454.14,60,22,'clock',.095,pan=.16)
    n(455.11,36,19,'pressure',5.6,a=.68,b=1.64,shape=(.82,.89,.59,.25,.14))
    n(458.93,72,13,'foil',.41,pan=.24,hall=.53)
    n(461.06,0,6,'groove',4.94,a=3.29,b=.2,disc=.84)
    n(461.48,48,22,'horn',4.4,a=3.92,b=.21,hall=.41,pan=-.19)
    n(462.51,58,19,'voice',3.4,a=2.31,b=.31,hall=.63,pan=.49)
    n(463.57,64,21,'glass',2.39,a=1.82,b=.45,hall=.47,pan=-.31)
    n(464.36,60,25,'reed',.53,pan=-.29,hall=.31,room=.18)
    n(465.14,60,32,'mute',.59,pan=.29,hall=.31,room=.19)
    n(464.37,72,15,'key',.33,pan=.28,hall=.43)
    n(465.14,72,17,'key',.46,pan=-.28,hall=.43)

def together():
    bars=[466,468.26,470.34,472.45,474.39,476.55,478.93,481.04,483.37,485.49,487.54,489.58,492,493.98,495.56,496.88,498]
    tune(bars,range(16),'reed',[68,70,73,68,72,76,73,63,79,80,82,82,89,85,79,75],delay=.017,pan=-.16,hall=.35,disc=.13)
    tune(bars,range(16),'tenor',[56,53,64,61,67,69,63,58,76,77,79,81,94,84,83,81],shift=-12,delay=.042,pan=.27,hall=.43)
    tune(bars[2:],range(2,16),'solo',[51,47,58,62,57,51,74,74,77,78,96,83,81,77],pan=-.36,hall=.48)
    tune(bars[4:],range(4,16),'mute',[55,64,56,48,61,64,71,69,81,74,70,66],shift=-12,delay=.071,pan=.16,hall=.35,disc=.15)
    tune(bars[6:],range(6,16),'sop',[46,43,73,74,81,84,104,89,83,80],pan=-.24,hall=.43)
    tune(bars[8:],range(8,16),'horn',[61,62,72,68,94,81,76,72],shift=-24,delay=.04,pan=-.38,hall=.36)
    tune(bars[10:],range(10,16),'flute',[51,52,75,62,56,51],delay=.046,pan=.37,hall=.48)
    tune(bars[12:],range(12,16),'voice',[61,58,58,51],shift=-12,delay=.04,pan=.58,hall=.58,a=.114)
    for i,c in enumerate(head):
        t=bars[i];d=bars[i+1]-t
        root,low,x,y,z=chords[c]
        v=[49,51,57,55,61,68,61,54,71,74,79,82,99,91,87,81][i]
        n(t+.009,root,v*1.04,'pluck',d*.68,hall=.32,pan=.08)
        n(t+.017,root,v*.94,'pressure',d*.97,a=.36 if i<8 else .13,b=.23,shape=(.91,.96,.82,.91))
        n(t+.021,low,v*.98,'harp',min(2.17,d*1.2),hall=.43,pan=-.24)
        if i<4:
            n(t+.062,low,v*.88,'horn',d*.98,a=.32,hall=.27,pan=-.39)
            n(t+.062,x,v*.76,'alto',d*.97,a=.41,hall=.34,pan=.42)
            n(t+.036,y,v*.58,'voice',d*.95,a=.47,hall=.53,pan=.61)
            n(t+.13,z,v*.45,'glass',d*.96,a=.57,hall=.53,pan=-.64)
        else:
            choir(t,d,c,v*.98,1.,high=i>=6)
        if i<12:
            for j,bb in enumerate([.31,.66]):
                tp=t+d*(bb+u(-.007,.007))
                n(tp+.01,x,v*.73,'pin',d*.25,pan=-.56,hall=.29)
                n(tp+.021,y,v*.68,'harp',d*.43,pan=.36,hall=.31)
                n(tp+.018,z,v*.54,'key',d*.21,pan=.42*(-1)**j,hall=.39)
                if i in (0,1,2,3,4,5,8,9):
                    n(tp,60 if j==0 else 67,v*.63,'clock',.091,pan=(-1)**j*.19)
                if 4<=i<10:
                    n(tp-.017,0,v*.36,'spool',.077,pan=-.68 if j else .71,speed=156)
        if i in (1,3,5,7):
            run(t+d*.51,d*.48,c,v*.71,0,rev=i in (3,7),pan=.58)
        if i in (0,4,8,12):
            n(t+.043,y+24,v*.39,'bell',1.6,pan=-.61,hall=.62)
            n(t+.061,z+12,v*.56,'glass',d*.88,a=.16,b=.69,hall=.58,pan=.69)
        if i>=8:
            strike(t,root,v*.91)
            run(t+.02,d*.98,c,v*.73,1 if i%2 else 3,rev=i in (9,13),pan=(-1)**i*.62)
            n(t+.06,low,v*.63,'arc',d*.93,a=d*.41,b=.34,pan=-.56,hall=.41)
            n(t+.019,x,v*.6,'voice',d,a=d*.37,b=.36,pan=.61,hall=.53)
            n(t+.052,y+12,v*.5,'voice',d*.91,a=d*.38,b=.42,pan=-.73,hall=.51)
        if i>=12:
            n(t+.03,low+12,v*.93,'horn',d*.9,pan=.19,hall=.42,fast=True)
            n(t+.01,x+12,v*.69,'alto',d*.95,pan=-.49,hall=.43,fast=True)
            n(t+.055,z,v*.78,'arc',d*.97,a=.19,hall=.43,pan=.58)
            n(t+.061,y+24,v*.45,'glass',d*.97,a=.19,hall=.53,pan=-.57)
            run(t+.04,d*.96,c,v*.53,2,rev=i in (12,14),pan=-.67)
    line('bassoon',466.07,[(48,.8),(53,.72,.88),(57,.74,.92),(55,1.39,.96),(52,.64,.87),(53,1.04,.94),
                          (57,.94,.9),(60,.7,.83),(57,.67,.74),(53,.53,.69)],52,pan=-.27,hall=.34)
    line('horn',474.47,[(50,1.29),(53,.82,.93),(55,1.15),(53,.74,.88),(49,.43,.88),(48,1.23,.84),(45,.83,.81),(43,1.36,.76),(40,.83,.74)],57,pan=-.42,hall=.4)
    n(466.01,0,7,'groove',16.86,a=.31,b=2.01,disc=.91)
    n(475.13,0,16,'metal',3.86,a=1.97,b=.6,type='scrape_1',speed=.37,pan=.51,hall=.62)
    rise(483.37,3.24,45,48)
    rise(487.54,2.74,49,45,False)
    n(485.43,0,33,'metal',6.62,a=6.3,b=.78,type='softmall_roll2_cresc',speed=.49,hall=.57,pan=-.61,shape=(.22,.37,.61,1))
    rise(492,4.62,76,50)
    cloud(489.61,2.39,[42,54,60,69],43,'voice',.85,b=.27)
    for j,m in enumerate([45,50,54,60,62,66,69,72,74,78,81,84]):
        n(491.16+.827*(j/12)**.82,m,49+j*1.17,'harp',.68,hall=.47,pan=-.68+j*.11)
    n(492.,0,74,'metal',4.91,pan=.41,hall=.58,speed=.84)
    n(492.,43,93,'pulse',.87,pan=-.08)
    n(492.01,74,69,'bell',1.98,pan=.46,hall=.62)
    n(492.016,86,49,'key',.83,hall=.61,pan=-.37)
    n(492.06,31,68,'pressure',1.89,a=.13,b=.49)
    air(491.18,2.14,29,a=.84,b=1.21,band=[810,9400],shape=(.12,1,.91,.45,.21))
    n(495.59,29,51,'pressure',2.41,a=.38,b=.03)
    n(495.66,77,55,'solo',2.34,a=.46,b=.03,hall=.58,pan=.48)
    n(496.88,41,78,'tenor',1.12,a=.17,b=.03,pan=-.09,hall=.32)
    n(497.44,65,41,'key',.75,hall=.51,pan=.17)

def one():
    n(515.48,0,6,'groove',14.21,disc=.98,a=3.18,b=2.01,shape=(.5,1,.88,.38,.69,.93,.34))
    n(516.63,60,27,'reed',.57,pan=-.24,disc=.65,hall=.35,room=.17,dark=1430)
    n(517.66,60,12,'key',.21,pan=.32,hall=.66)
    n(518.79,67,34,'reed',2.39,pan=-.24,disc=.69,hall=.45,a=.21,b=.37,dark=1730,slide=-19,shape=(.74,1,.94,.69))
    n(518.96,41,24,'harp',3.61,pan=-.1,hall=.49,dark=1100)
    n(519.13,60,15,'glass',4.64,pan=.38,a=1.9,b=.89,hall=.72)
    n(521.31,65,27,'reed',.88,pan=-.24,disc=.68,hall=.43,slide=11,dark=1360)
    n(522.58,57,32,'reed',2.15,pan=-.24,disc=.74,hall=.47,slide=25,sink=-31,dark=1280,shape=(.93,1,.73,.37))
    n(525.21,58,23,'mute',1.38,pan=.29,disc=.69,hall=.61,slide=-13,dark=1450,shape=(.81,.87,.29))
    n(527.29,53,21,'wood',2.06,pan=-.09,hall=.63,dark=1200)
    n(527.38,60,20,'reed',2.57,a=.18,b=.86,pan=-.31,disc=.85,hall=.67,sink=-39,dark=940,shape=(1,.89,.72,.23))
    n(529.57,60,15,'foil',.73,pan=-.21,hall=.6)

def carbon():
    for t,m,d,v in [(1.89,48,2.6,13),(4.85,60,1.6,14),(8.93,48,1.8,16),(14.5,62,2.02,17),
                    (21.46,53,2.56,19),(27.77,57,2.09,21),(36.46,49,2.4,23),(43.41,55,3.11,24),
                    (52.49,52,1.68,28),(144.72,57,3.07,17),(165.89,48,2.11,15),(186.8,48,2.46,16),
                    (201.55,57,2.46,24),(274.92,60,.97,11),(292.27,60,2.06,17),(293.8,72,2.1,14)]:
        n(t,m,v,'printchoir',d,a=.18,b=.76,hall=.67,pan=u(-.65,.65),shape=(1,.9,.73,.21,.09))
    for t,m,d,v in [(371.95,60,2.6,12),(375.97,55,3.02,16),(379.95,60,3.52,19),
                    (382.37,64,1.67,21),(384,65,1.96,24),(386,64,2.,25),(388,62,2.,24),(390,63,2.,26),
                    (392,62,2.,27),(394,61,2.,28),(396,60,2.,29),(398,58,2.,29),
                    (408,62,2.,31),(410,61,2.,34),(412,60,2.,34),(414,58,2.,31),
                    (416,57,2.,32),(418,58,2.,34),(420,60,2.,35),(422,63,2.,35),
                    (424,62,2.,36),(426,61,2.,38),(428,60,2.,31),
                    (465.14,60,.84,17),(466,65,2.25,28),(468.26,64,2.07,30),
                    (470.34,62,2.1,29),(472.45,63,1.94,31),(474.39,62,2.16,33),(476.55,61,2.39,36),
                    (478.93,60,2.1,33),(481.04,58,2.33,32),(487.54,57,2.03,36),(489.58,60,2.42,43),
                    (492,74,1.98,55),(493.98,72,1.58,49),(495.56,69,1.32,46),(496.88,67,1.12,44)]:
        n(t,m,v,'printchoir',d,a=d*.36,b=.37,pan=u(-.58,.58),hall=.43,shape=(.6,.95,1,.8))
    for t,seek,d,v,p in [(129.02,55.25,.29,26,-.44),(129.79,55.61,.26,22,.31),
                           (130.19,56,.53,19,-.34),(138.59,65.12,.61,21,.55),
                           (144.29,59.68,.27,24,-.47),(186.37,55.64,.29,25,.38),
                           (187.58,55.28,.28,24,.49),(188.35,55.61,.25,21,-.29),
                           (188.97,56.04,.59,23,.39),(190.78,57.02,.27,21,-.61),
                           (191.15,57.39,.46,21,.53),(194.17,64.36,.19,20,-.39),
                           (194.38,64.36,.13,19,.32),(194.52,64.36,.09,16,-.38),
                           (204.08,59.74,.41,31,.32),(223.04,59.71,.46,33,-.4),
                           (240.04,59.72,.27,35,.4),(253.04,56.03,.31,41,-.38),
                           (466.08,56.03,.71,21,-.37),(476.64,65.12,.57,19,.48),
                           (492,77.88,1.36,49,-.47),(516.6,55.26,.25,15,.31),
                           (518.78,56.01,.83,14,.43),(521.34,57.03,.27,12,-.31)]:
        n(t,0,v,'skip',d,seek=seek,pan=p,a=.012,b=.031,disc=.5,hall=.48,sink=-19 if t<204 else -5)
    for i in range(39):
        t=263.2+4.77*(1-(1-i/39)**1.42)
        d=.127*(1-i/43)
        n(t,0,37+i*.51,'skip',d,seek=[59.72,63.2,77.88,56.04,55.63,121.14][i%6],
          rate=1 if i<15 else .5 if i%2 else 1.5,pan=(-1)**i*u(.39,.82),a=.006,b=.018,hall=.23,sink=-i*3.1)

def compose():
    events.clear()
    r.seed(4917)
    for part in [machine,rules,youth,past,spending,lamps,shop,queue,question,together,one,carbon]:
        part()
    return sorted(events,key=lambda e:e[0])

def save(data):
    names='C Db D Eb E F Gb G Ab A Bb B'.split()
    labels={'sop':'violins','alto':'violas','tenor':'cellos','solo':'solo_violin','reed':'clarinet','mute':'harmon_mute_trumpet',
            'pluck':'contrabass_pizz','pin':'violins_pizz','wood':'marimba','bell':'glockenspiel','metal':'suspended_cymbal',
            'pressure':'sub_bellows','foil':'foil_pluck','glass':'bowed_scanner','voice':'vowel_organ','key':'scanner_key',
            'scan':'scanner','spool':'paper_percussion','ticket':'thermal_printer','light':'fluorescent','arc':'arc_organ',
            'groove':'shellac','clock':'tick','gate':'gate','wind':'air','stall':'shredding','dust':'floor',
            'printchoir':'resonant_printer','skip':'waltz_fragment'}
    with open('notes.csv','w',newline='') as f, open('gestures.csv','w',newline='') as g, open('events.csv','w',newline='') as h:
        writer=csv.writer(f); cues=csv.writer(g); all_events=csv.writer(h)
        headers=['time','pitch','midi','velocity','instrument','duration']
        writer.writerow(headers)
        all_events.writerow(headers)
        cues.writerow(['time','gesture','duration','velocity'])
        for t,m,v,k,d,o,seed in data:
            label=labels.get(k,k)
            pitch=names[m%12]+str(m//12-1) if m else ''
            end=next(x for x in [128,268,430,466,498,540] if t<x)
            duration=min(d,end-t)
            row=[f'{t:.5f}',pitch,m or '',v,label,f'{duration:.5f}']
            all_events.writerow(row)
            if m:writer.writerow(row)
            if k in ('scan','gate','ticket','spool','clock','pulse'):
                cues.writerow([f'{t:.5f}',label,f'{duration:.5f}',v])
