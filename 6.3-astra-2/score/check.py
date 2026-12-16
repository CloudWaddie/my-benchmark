import csv
from itertools import pairwise
from pathlib import Path
import re
import subprocess
import numpy as np
import soundfile as sf


def check():
    track=sf.info('score.flac')
    assert track.frames==25344000 and track.samplerate==48000
    assert track.channels==2 and track.subtype=='PCM_24'
    with open('events.csv') as f:
        rows=list(csv.DictReader(f))
    assert all(float(a['time'])<=float(b['time']) for a,b in pairwise(rows))
    assert all(float(e['duration'])>0 and 0<int(e['velocity'])<128 for e in rows)
    errors=[(float(e['time']),e['instrument'],e['pitch']) for e in rows if e['articulation']=='wrong']
    assert errors==[(104,'piano','G#1'),(144,'piano','G#1'),(190,'piano','G#1'),(504,'solo_violin','G#3')]
    for t in (78,114,388):
        taps=[float(e['time']) for e in rows if t<=float(e['time'])<t+2 and e['instrument']=='count']
        np.testing.assert_allclose(taps,[t,t+2/3,t+4/3],rtol=0,atol=.000001)
    for t in (414,504):
        assert any(float(e['time'])==t and e['source']=='tape' and e['pitch']=='D2' for e in rows)
    assert all(e['source']=='tape' for e in rows if float(e['time'])>504)
    assert all(e['instrument']!='solo_violin' for e in rows if 384<float(e['time'])<460)
    x,sr=sf.read('score.flac',dtype='float32')
    assert np.isfinite(x).all()
    assert not x[round(518.5*sr):].any()
    assert abs(x[326*sr:329*sr]).max()<.00001
    for t in (144,190):
        assert np.corrcoef(x[104*sr:105*sr].ravel(),x[t*sr:(t+1)*sr].ravel())[0,1]>.999
    for t in (104,144,190,414,504):
        assert np.max(np.abs(x[t*sr:t*sr+1200]))>.04
    f=Path('/tmp/one-more-take')
    if (f/'tape.wav').exists():
        for bus in ('hall','close'):
            with sf.SoundFile(f/(bus+'.wav')) as stream:
                stream.seek(sr*504)
                assert not stream.read().any()
        tape,_=sf.read(f/'tape.wav',dtype='float32')
        for t in (414,504):
            i=(t-384)*sr
            levels=tape[i-sr:i+sr].reshape(40,-1)
            assert np.sqrt(np.mean(levels**2,axis=1)).min()>.005
    report=subprocess.run(['ffmpeg','-nostats','-hide_banner','-i','score.flac',
                           '-af','ebur128=peak=true:framelog=verbose','-f','null','-'],
                          check=True,capture_output=True,text=True).stderr.split('Summary:')[-1]
    assert abs(float(re.search(r'I:\s+(-?[\d.]+)',report)[1])+19)<.5
    assert float(re.search(r'Peak:\s+(-?[\d.]+)',report)[1])<=-2
    print(f'{len(rows)} events, {track.frames} frames; cue, continuity and silence checks passed.',report)


if __name__=='__main__':
    check()
