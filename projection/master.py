import argparse
import json
import subprocess as sp
from pathlib import Path
import numpy as np
import scipy.signal as signal
import soundfile as sf

def mix(args):
    output=args.folder/'film'/'soundtrack.mp3'
    cmd=['ffmpeg','-y','-loglevel','error','-i',str(args.score)]
    chain=''
    if args.ambience:
        cmd+=['-i',str(args.ambience)]
        chain=f'amix=inputs=2:weights=1 {args.fx}:normalize=0,'
    if args.eq:
        chain+=args.eq+','
    chain+=f'volume={args.gain}dB,alimiter=limit=0.811:level=false:latency=true,atrim=duration={args.seconds}'
    sp.run([*cmd,'-filter_complex',chain,'-ar','44100','-ac','2','-b:a','224k','-metadata','title='+args.title,'-metadata','comment='+args.credit,str(output)],check=True)
    music,rate=sf.read(output,dtype='float32')
    assert len(music)==rate*args.seconds
    mono=music.mean(axis=1)
    def band(freq=None):
        if freq:
            filt=signal.butter(2,freq,fs=rate,btype='bandpass',output='sos')
            data=signal.sosfilt(filt,mono)
        else:
            data=mono
        rms=np.sqrt(np.mean(data.reshape(-1,rate//20)**2,axis=1))
        norm=rms/max(np.quantile(rms,.999),.00001)
        level=signal.lfilter([.4],[1,-.6],norm**.68)
        return np.clip(np.round(level*100),0,100).astype(int)
    rows=np.stack((band(),band([46,190]),band([2400,8600])),axis=1)
    output.with_name('dynamics.js').write_text('export const track='+json.dumps(rows.flatten().tolist(),separators=(',',':'))+'\n')
    print(f'{args.seconds} seconds, sample peak {20*np.log10(abs(music).max()):.2f} dB, stereo correlation {np.corrcoef(music.T)[0,1]:.3f}')

if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('folder',type=Path)
    p.add_argument('score',type=Path)
    p.add_argument('--seconds',type=int,required=True)
    p.add_argument('--title',required=True)
    p.add_argument('--credit',required=True)
    p.add_argument('--ambience',type=Path)
    p.add_argument('--gain',type=float,default=2)
    p.add_argument('--eq')
    p.add_argument('--fx',type=float,default=.88)
    mix(p.parse_args())
