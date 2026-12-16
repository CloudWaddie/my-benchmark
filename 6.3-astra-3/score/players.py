import concurrent.futures as cf
import json, re, time, urllib.request, urllib.parse, hashlib
from pathlib import Path
import soundfile as sf
import numpy as np
from scipy.signal import find_peaks

sha = '440300901dfe9275fd84e0b7763af1f8443ae62e'
url = f'https://raw.githubusercontent.com/sgossner/VSCO-2-CE/{sha}/'
groups = {
    'reed': ('Woodwinds/Clarinet/susLong', 'v[12]_'),
    'mute': ('Brass/Trumpet/harmonM-sus','v1_'),
    'horn': ('Brass/F Horn/sus',r'v[13]_'),
    'flute': ('Woodwinds/Flute/susvib','_1.wav'),
    'bassoon': ('Woodwinds/Bassoon/sus', 'v1_'),
    'sop': ('Strings/Violin Section/susVib','v[12]'),
    'alto': ('Strings/Viola Section/susvib','v[12]'),
    'tenor': ('Strings/Cello Section/susvib','_1.wav'),
    'solo': ('Strings/Solo Violin/Arco Vib','_p.wav'),
    'pluck': ('Strings/Solo Contrabass/Pizz',r'v1_rr[12]'),
    'harp': ('Strings/Harp','.'),
    'pin': ('Strings/Violin Section/Pizz','v1_rr[12]'),
    'bell': ('Percussion/Glock','.'),
    'wood': ('Percussion/Marimba','.'),
    'metal': ('VSCO 1 Percussion/varMetal/Cymbals/susp','softmall_mp|softmall_roll2_cresc|scrape_1')
}

def read(u):
    for i in range(5):
        try:
            return urllib.request.urlopen(u,timeout=35).read()
        except Exception:
            if i==4: raise
            time.sleep(i+1)

def get(item):
    key, path, git = item
    name = key + '_' + Path(path).stem + '.flac'
    dst = Path('players', name)
    if not dst.is_file():
        import io
        raw = read(url+urllib.parse.quote(path))
        assert hashlib.sha1(f'blob {len(raw)}\x00'.encode()+raw).hexdigest()==git
        x, sr=sf.read(io.BytesIO(raw), dtype='float32',always_2d=True)
        x=x.mean(1)
        sf.write(dst,x,sr,subtype='PCM_24')
    x, sr=sf.read(dst, dtype='float32')
    if key=='metal':
        return [key,name,0,0,0,len(x)/sr,1,path]
    match=re.search(r'_([A-G])(#?)([0-7])[._]',path)
    p='C D EF G A B'.index(match[1])+int(match[2]=='#')+(int(match[3])+2)*12
    if key in ('solo','harp'): p-=12
    if 'DCClar_susLong_F#5' in name: p-=1
    layer=2 if re.search('v[23]|rr2|RR2',path) else 1
    transient = key in ('pin','pluck','bell','wood','harp')
    w=int(sr*.01)
    energy=np.sqrt((x[:len(x)//w*w].reshape(-1,w)**2).mean(1))
    start=max(0,int(np.argmax(energy>energy.max()*(.035 if transient else .12)))-1)*.01
    y=x[int((start+(.01 if transient else .2))*sr):int((start+(.85 if transient else 2.9))*sr)].astype('float64')
    n=262144
    f=np.abs(np.fft.rfft(y*(np.exp(-np.arange(len(y))/sr*3) if transient else np.hanning(len(y))),n))
    hits=find_peaks(f,height=f.max()*.08,distance=int(n*10/sr))[0]
    peaks=hits[np.argsort(-f[hits])][:7]*sr/n
    best=peaks[0]
    def estimate(q):
        hz=440*2**((q-69)/12)
        inds=np.arange(1,8)
        tray=hz*2**(np.arange(-95,96)/1200)
        score=(f[np.round(tray[:,None]*inds*n/sr).astype(int).clip(0,len(f)-1)]/inds**.6).sum(1)
        q0=q+(np.argmax(score)-95)/100
        return q0,score.max()/f.max()
    q,sc=estimate(p)
    if sc<.21 or abs(q-p)>.65:
        print(key,name,p,round(q,2),round(sc,2),np.round(69+12*np.log2(peaks/440),2),flush=True)
    return [key,name,p,q,start,round(len(x)/sr,3),layer,path]

if __name__ == '__main__':
    Path('players').mkdir(exist_ok=True)
    tree=json.loads(read('https://api.github.com/repos/sgossner/VSCO-2-CE/git/trees/'+sha+'?recursive=1'))['tree']
    Path('CC0.txt').write_bytes(read(url+'LICENSE'))
    todo=[(k,x['path'],x['sha']) for k,(folder,pattern) in groups.items() for x in tree if x['path'].endswith('.wav') and x['path'].rsplit('/',1)[0]==folder and re.search(pattern,x['path'].rsplit('/',1)[1])]
    with cf.ThreadPoolExecutor(max_workers=7) as pool:
        rows=list(pool.map(get,todo))
    Path('players.json').write_text(json.dumps(rows,indent=1))
