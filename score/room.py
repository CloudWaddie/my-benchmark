from functools import lru_cache
from collections import defaultdict
import random
import subprocess
import sys

import numpy as np
import scipy.signal as sig
from scipy.ndimage import maximum_filter1d, uniform_filter1d
import soundfile as sf
from instruments import manifest, note

SR = 44100
rand = random.Random(1957)
noise = np.random.default_rng(1957)
samples = defaultdict(dict)
for url, path in manifest():
    instrument, key = path.stem.split('-')
    if path.exists():
        samples[instrument][int(key)] = path

events = []
bowed = ('c', 'a', 'v', 'ct', 'vt')


def play(t, pitch, dur, v, family='p'):
    if pitch == '-':
        return
    key = note(pitch) if isinstance(pitch, str) else pitch
    delay = {'c':.034, 'a':.042, 'v':.058}.get(family,.012)
    t += rand.gauss(0,delay) - (.066 if family in bowed else .012)
    v *= rand.uniform(.954,1.04)
    if family == 'p':
        h = v+rand.uniform(-3,3)
        family = 'p2' if h<39 else 'p4' if h<60 else 'p7' if h<83 else 'p11'
    events.append([t, family, key, dur, v])


def filter_audio(x, cutoff, mode='lowpass', order=2, rate=SR):
    sos = sig.butter(order,cutoff,btype=mode,fs=rate,output='sos').astype('f')
    return sig.sosfilt(sos, x, axis=0)


@lru_cache(64)
def sample(family, root):
    x, sr = sf.read(samples[family][root], dtype='float32', frames=480000, always_2d=True)
    piano = family.startswith('p')
    x = filter_audio(x, 31 if piano else 53, 'highpass', rate=sr)
    x = filter_audio(x, {'p2':4200,'p4':5950,'p7':8400,'p11':11200}.get(family,7300), rate=sr)
    if family in bowed:
        x = x[int(sr*(.46 if family in 'av' else .19)):]
        ref = x[:sr*3]
    elif piano:
        ref = x[:int(sr*.42)]
    else:
        ref = x[:int(sr*.16)]
    rms = np.sqrt((ref**2).mean())
    x *= .051/rms
    return x, sr


def voice(family, key, dur, v):
    piano = family.startswith('p')
    bow = family in bowed
    root = min(samples[family],key=lambda k: abs(k-key))
    x, sr = sample(family,root)
    cents = rand.uniform(-1,1) if piano else rand.uniform(-3.9,3.9)
    step = sr/SR * 2**((key-root+cents*.01)/12)
    tail = min(.63, dur*.26) if bow else (.35 if key<65 else .49)
    if bow:
        t0 = int(rand.uniform(0, .38)*sr)
        x = x[t0:]
        if len(x) < (dur + tail + 1)*SR*step:
            body = x[:int(len(x)*.72)]
            m = min(len(body)//4, int(.7*sr))
            u = np.linspace(0,np.pi/2,m,dtype='f')[:,None]
            loop = np.vstack((body[-m:]*np.cos(u)+body[:m]*np.sin(u),body[m:-m]))
            x = np.vstack([body[:-m]] + [loop]*int(2+(dur+tail)*SR*step/len(loop)))
    n = min(int((len(x)-2)/step), int((dur+tail)*SR))
    q = np.arange(n,dtype='d')*step
    i = q.astype('i')
    f = (q-i).astype('f')
    out = np.empty((n,2),'f')
    for ch in (0,1):
        z = x[:,ch]
        out[:,ch] = z[i]*(1-f)+z[i+1]*f
    if bow:
        a = np.clip(.235*dur,.1,.65)
        env = np.interp(np.arange(n)/SR, [0,a*.32,a,dur*rand.uniform(.43,.69),dur-.05,dur+.52*tail,dur+tail],
                        [0,.19,.70,1,.66,.23,0]).astype('f')
        out *= env[:,None]
    else:
        ramp = min(95,n)
        out[:ramp] *= np.linspace(0,1,ramp,dtype='f')[:,None]
        nrel = min(int(tail*SR), n//2)
        out[-nrel:] *= np.linspace(1,0,nrel,dtype='f')[:,None]**2.6
    pan = (np.clip((key-60)/130,-.23,.23) if piano else {'c':.21,'a':.057,'v':-.217}[family[0]]) + rand.uniform(-.049,.049)
    gain = (v/60)**1.56 * (1 if piano else .78 if bow else .69)
    if key>75:
        gain *= max(.57,1-(key-75)*.022)
    out *= np.array([1-pan,1+pan],'f')*gain
    return out


def room(audio):
    mix = audio.mean(axis=1)
    seconds = np.arange(SR*4,dtype='f')/SR
    for ch in (0,1):
        ir = np.zeros_like(seconds)
        for rt,fc,g in [(3.55,3200,.97),(2.1,10000,.35)]:
            d = noise.standard_normal(len(seconds)).astype('f')
            d = filter_audio(d,fc)
            d = filter_audio(d,128,'highpass')
            d *= np.exp(-seconds*(6.91/rt))*np.clip((seconds-.031)/.05,0,1)
            ir += g*d/np.linalg.norm(d)
        for delay,weight in [(.016,.29),(.026,-.26),(.038,.2),(.054,-.16),(.08,.12)]:
            ir[int(SR*delay*rand.uniform(.88,1.14))] += weight
        ir /= np.linalg.norm(ir)
        send = .7*mix+.3*audio[:,1-ch]
        audio[:,ch] += .337*sig.oaconvolve(send,ir)[:len(mix)]


def render():
    keyboard = np.zeros((SR*396,2),'f')
    strings = np.zeros_like(keyboard)
    last = {}
    for e in sorted(events,reverse=True):
        t, family, key, dur, v = e
        if family.startswith('p'):
            if key in last:
                e[3] = min(dur, max(.04,last[key]-t-.048))
            last[key] = t
    print('Performing', len(events),'notes', flush=True)
    for t, family, key, dur, v in sorted(events,key=lambda e:(e[1],e[2])):
        x = voice(family,key,dur,v)
        k = int(t*SR)
        buf = keyboard if family.startswith('p') else strings
        buf[k:k+len(x)] += x
    print('Room', flush=True)
    scale = np.interp(np.arange(len(buf))/SR,*zip(*automation)).astype('f')
    for buf,name in [(keyboard,'piano'),(strings,'strings')]:
        room(buf)
        buf *= scale[:,None]
        sf.write(f'/tmp/home-{name}.wav',buf,SR,subtype='FLOAT')
    buf = keyboard+strings
    sf.write('/tmp/home-mix.wav',buf,SR,subtype='FLOAT')
    print('Raw 5 second RMS',flush=True)
    print(np.round(20*np.log10(1e-7+np.sqrt(np.mean(buf[:395*SR].reshape(79,-1)**2,1))),1))


automation = [
    (0,1.075),(61,1.075),(64,1.04),(110,1.04),(120,1),(136,1),(152,.88),
    (155.6,.92),(160,1.21),(204,1.21),(218,1.075),(226,1),(236,.91),
    (241,.80),(249,.78),(257,.69),(267,.63),(272,.56),(274.89,.53),
    (275,0),(282,0),(282.5,1.53),(304,1.45),(312,1.11),(324,1.05),
    (333,1.05),(335.3,1.21),(344,1.21),(349,1),(367,1),(374,1.28),
    (385,1.32),(387,1.23),(390.7,0),(396,0)]


def master(gain):
    buf, _ = sf.read('/tmp/home-mix.wav',dtype='float32')
    buf *= 10**(gain/20)
    peak = np.max(np.abs(buf),axis=1)
    hull = maximum_filter1d(peak,15201)
    reduce = np.maximum(1,hull/.769)
    env = uniform_filter1d(uniform_filter1d(reduce,7001),7501)
    buf /= env[:,None]
    print('Peak (dB)',20*np.log10(np.max(abs(buf))),'limited (%)',np.mean(env>1.001)*100)
    sf.write('/tmp/home-master.wav',buf,SR,subtype='PCM_24')
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i','/tmp/home-master.wav','-codec:a','libmp3lame','-b:a','256k',
                    '-metadata','title=The Long Way Home — Original Score','score.mp3'],check=True)
    for name in ('piano','strings'):
        stem, _ = sf.read(f'/tmp/home-{name}.wav',dtype='float32')
        stem *= 10**(gain/20)
        stem /= env[:,None]
        print(name, 'peak', np.max(abs(stem)))
        sf.write(name+'.flac',stem,SR,subtype='PCM_24')


if __name__=='__main__':
    master(float(sys.argv[1]))
