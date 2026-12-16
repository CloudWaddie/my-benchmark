from dataclasses import dataclass
from itertools import pairwise
import csv
import random
import re
import numpy as np
from library import pitch

NAMES = {
    'p':'piano','vi':'solo_violin','tap':'count','harp':'harp','mar':'marimba',
    'bell':'glockenspiel','db':'contrabass','c':'cello_section','a':'viola_section',
    'v':'violin_section','vt':'violin_tremolo','cp':'cello_pizzicato',
    'vp':'violin_pizzicato','cs':'cello_spiccato','fl':'flute','cl':'clarinet',
    'hn':'horn','cym':'suspended_cymbal_roll','shimmer':'suspended_cymbal'
}
SUSTAIN = ('db','c','a','v','vt','hn','cl','fl')
R = random.Random(51492)
events = []
cue = ''


@dataclass
class Event:
    t: float
    inst: str
    key: int
    dur: float
    vel: int
    art: str
    cue: str
    lead: int = 0
    follow: int = 0


def scene(name):
    global cue
    cue = name


def put(t,inst,n,d,v,art='',lock=False):
    if n=='-':
        return
    k=pitch(n)
    if not lock:
        sigma = .009 if inst=='p' else .016 if inst=='vi' else .026 if inst in SUSTAIN else .012
        t+=R.gauss(0,min(d*.052,sigma))
        v*=R.uniform(.961,1.035)
    e=Event(round(float(t),6),inst,k,round(float(d),6),int(np.clip(round(v),1,127)),art,cue)
    assert 0<=e.t and 0<e.key<120 and e.dur>0,e
    events.append(e)
    return e


def grid(a,b,weights):
    marks = np.r_[0,np.cumsum(weights)]
    return a+(b-a)*marks/marks[-1]


def phrase(t,d,line,v,inst='vi',shift=0):
    expr = r'([\d.]+)(-|(?:[A-G][#b]?\d)(?:\+[A-G][#b]?\d)*)([.!~^]?)(?::([\d.]+))?'
    data = [re.fullmatch(expr,x).groups() for x in line.split()]
    for j,((at,notes,art,power),(end,*_)) in enumerate(pairwise(data+[('6',)])):
        if notes=='-':
            continue
        u=float(at)/6
        length = d*(float(end)-float(at))/6
        gain=float(power) if power else (1 if j==0 else .92 if j%2 else .88)
        if art=='.':
            length*=.62
        elif inst in ('p','harp','mar'):
            length = min(d*(1-u)+.05,length*1.05+.18)
        elif inst=='vi' and art!='~':
            length = max(length-.015,length*.96)
        start=t+d*u
        if inst=='vi':
            start+= .021 if u==0 and art!='!' else -.009 if u>.67 else 0
        for m,n in enumerate(notes.split('+')):
            put(start+.017*m,inst,pitch(n)+shift,length,gain*v,
                {'.':'spiccato' if inst=='vi' else 'short','!':'accent','~':'slur','^':'swell'}.get(art,''))


chords = {
    'D':'D2 A2 F#3 A3 D4 E4 F#4 A4',
    'Dh':'D3 A3 D4 E4 F#4 A4 B4 E5',
    'D9':'D2 A2 E3 F#3 A3 C#4 E4 F#4',
    'D6':'D2 A2 F#3 B3 D4 F#4 A4 B4',
    'DC':'C#2 A2 E3 F#3 A3 D4 F#4 A4',
    'DF':'F#2 A2 D3 A3 D4 E4 F#4 A4',
    'DA':'A2 D3 F#3 A3 D4 E4 F#4 A4',
    'D7':'D2 A2 F#3 C4 E4 F#4 A4 C5',
    'D7F':'F#2 A2 D3 C4 E4 F#4 A4 C5',
    'D7C':'C2 A2 F#3 A3 D4 F#4 A4 D5',
    'Dm':'D2 A2 F3 A3 C4 E4 F4 A4',
    'F':'F2 C3 F3 A3 C4 E4 F4 A4',
    'C':'C2 G2 E3 G3 C4 D4 E4 G4',
    'CE':'E2 G2 C3 G3 C4 D4 E4 G4',
    'G':'G2 D3 G3 B3 D4 F#4 A4 B4',
    'Gl':'G1 D2 B2 D3 G3 B3 D4 A4',
    'GD':'D2 G2 D3 B3 D4 G4 A4 B4',
    'GB':'B2 D3 G3 A3 D4 F#4 G4 B4',
    'Gm':'G2 D3 G3 Bb3 D4 G4 A4 Bb4',
    'Gm6':'G2 D3 E3 Bb3 D4 E4 G4 A4',
    'A':'A2 E3 A3 C#4 E4 F#4 A4 B4',
    'Al':'A1 E2 C#3 A3 B3 E4 A4 C#5',
    'AC':'C#2 A2 E3 A3 C#4 E4 A4 B4',
    'A7':'A2 E3 G3 C#4 E4 G4 A4 B4',
    'AG':'G2 E3 A3 C#4 E4 G4 A4 B4',
    'As':'A1 E2 A2 G3 D4 E4 A4 B4',
    'AB':'A2 E3 A3 B3 D4 F#4 A4 B4',
    'Am':'A2 E3 G3 C4 E4 G4 A4 C5',
    'B':'B1 F#2 D#3 A3 B3 D#4 F#4 A4',
    'BD':'D#2 B2 F#3 A3 B3 D#4 F#4 B4',
    'Bm':'B1 F#2 D3 A3 B3 D4 F#4 A4',
    'Bmh':'B2 F#3 A3 D4 E4 F#4 A4 C#5',
    'BmA':'A2 D3 F#3 B3 D4 F#4 A4 B4',
    'Bb':'Bb1 F2 D3 A3 C4 D4 F4 A4',
    'F#m':'F#2 C#3 F#3 A3 C#4 E4 F#4 A4',
    'F#':'F#2 C#3 E3 A#3 C#4 E4 F#4 A#4',
    'Em':'E2 B2 G3 B3 D4 F#4 G4 B4',
    'EmG':'G2 B2 E3 B3 D4 G4 B4 E5',
    'EmD':'D2 B2 E3 G3 B3 D4 F#4 G4',
    'E':'E2 B2 G#3 B3 D4 E4 G#4 B4',
    'EG':'G#2 B2 E3 B3 D4 E4 G#4 B4',
    'Cm':'C2 G2 Eb3 Bb3 D4 Eb4 G4 Bb4',
    'Eb':'Eb2 Bb2 G3 Bb3 D4 F4 G4 Bb4',
    'Ab':'Ab1 Eb2 C3 G3 Bb3 C4 Eb4 G4'
}
voicings = {symbol:[pitch(n) for n in notes.split()] for symbol,notes in chords.items()}


def keys(t,d,ch,v,pat,inst='p',locked=False):
    z=voicings[ch]
    for slot in pat.split():
        u,ns,*extra=slot.split(':')
        offset=float(u)*d/6
        for j,n in enumerate(ns):
            k=int(n)
            power=float(extra[0]) if extra else (1,.74,.80,.77,.81,.81,.83,.92)[k]
            length=d-offset+.037 if len(extra)<2 else float(extra[1])*d/6
            put(t+offset+j*.015,inst,z[k],length,v*power,lock=locked and offset==0 and j==0)


def lines(times,parts):
    for inst,line in parts:
        notes=line.split()
        assert len(times)==len(notes)+1,(inst,len(times),len(notes),line)
        for i,token in enumerate(notes):
            if token in ('~','-'):
                continue
            end=i+1
            while end<len(notes) and notes[end]=='~':
                end+=1
            n,vel=token.split(':')
            put(times[i],inst,n,times[end]-times[i],float(vel))


def finalize():
    events.sort(key=lambda x:x.t)
    last = {}
    drop = []
    for e in events:
        if e.inst=='p':
            p=last.get(e.key)
            if p and e.t-p.t<.075:
                p.vel=max(p.vel,e.vel)
                p.dur=max(p.dur,e.dur)
                drop.append(e)
                continue
            if p:
                p.dur=min(p.dur,max(.05,e.t-p.t-.029))
            last[e.key]=e
        if e.art!='wrong' and e.inst!='p':
            for cut in (104,144,190,326,504):
                if e.t<cut<e.t+e.dur:
                    e.dur=cut-e.t
        if e.inst=='p' and e.art!='wrong':
            for cut in (104,144,190,326,518.5):
                if e.t<cut<e.t+e.dur:
                    e.dur=cut-e.t
    for e in drop:
        events.remove(e)
    for a,b in pairwise(x for x in events if x.inst=='vi'):
        if a.art!='spiccato' and b.art not in ('spiccato','wrong') and b.t-a.t-a.dur<.114 and b.key!=a.key:
            a.follow=b.key-a.key
            b.lead=a.follow
            a.dur=b.t-a.t
    with open('events.csv','w',newline='') as f:
        out=csv.writer(f)
        out.writerow(['time','pitch','midi','velocity','instrument','duration','articulation','cue','source'])
        for e in events:
            name='C C# D Eb E F F# G G# A Bb B'.split()[e.key%12]+str(e.key//12-1)
            source='tape' if e.t>=384 and e.inst in ('p','tap') else 'live'
            out.writerow([f'{e.t:.6f}',name,e.key,e.vel,NAMES[e.inst],f'{e.dur:.6f}',e.art,e.cue,source])
    return events
