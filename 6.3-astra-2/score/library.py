import json
import os
import re
import subprocess
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
from urllib.parse import quote

CACHE = Path(os.environ.get('SCORE_CACHE',Path.home()/'.cache'/'long-way'))
CACHE.mkdir(parents=True,exist_ok=True)
REPOS = {
    'sfzinstruments/SalamanderGrandPiano':'3382bf9496bba2486f5ab0de55a264d1dfc38404',
    'sgossner/VSCO-2-CE':'440300901dfe9275fd84e0b7763af1f8443ae62e'
}


def pitch(note):
    if isinstance(note,str):
        return 12*(int(note[-1])+1)+'C D EF G A B'.index(note[0])+note.count('#')-note.count('b')
    return int(note)


def fetch(url,path):
    if not path.is_file():
        tmp = path.with_suffix('.part')
        subprocess.run(['curl','--retry','3','--max-time','60','-fsSL',url,'-o',tmp],check=True)
        tmp.rename(path)


def select(s):
    special = {
        'Percussion/susCymb1-cresc-Short_v1.wav':('cym',60),
        'Percussion/susCymb1-hit_mp_rr1.wav':('shimmer',60),
        'VSCO 1 Percussion/varWood/wood_click_pp_1.wav':('tap',60),
        'VSCO 1 Percussion/varWood/wood_click_pp_2.wav':('tap',61),
        'VSCO 1 Percussion/varWood/wood_click_pp_3.wav':('tap',62)
    }
    if s in special:
        return special[s]
    if s.startswith('Samples/'):
        m = re.fullmatch(r'Samples/([A-G]#?[0-7])v(2|4|7|11|15).flac',s)
        if m and 27<=pitch(m[1])<=93 and (m[2]!='15' or pitch(m[1])==33):
            return 'p'+m[2],pitch(m[1])
        return
    if not s.endswith('.wav') or s.lower().endswith(('rr2.wav','_2.wav')):
        return
    folder,name = s.rsplit('/',1)
    m = re.search(r'_([A-G]#?\d)[_.]',name)
    if not m:
        return
    n = pitch(m[1])
    if folder=='Strings/Solo Violin/Arco Vib':
        return ('bow' if '_p.' in name else 'forte'),n
    if folder=='Strings/Harp':
        return 'harp',n+12
    if folder=='Percussion/Glock':
        return 'bell',n+12
    if folder=='Percussion/Marimba':
        return 'mar',n+12
    for path,inst,v in [
        ('Strings/Cello Section/susvib','c',1),
        ('Strings/Cello Section/pizzT','cp',1),
        ('Strings/Cello Section/spic','cs',2),
        ('Strings/Viola Section/susvib','a',1),
        ('Strings/Violin Section/susVib','v',1),
        ('Strings/Violin Section/Pizz','vp',1),
        ('Strings/Violin Section/Trem','vt',2),
        ('Strings/Solo Violin/spic','short',1),
        ('Strings/Solo Contrabass/SusNV','db',1),
        ('Woodwinds/Flute/susvib','fl',1),
        ('Woodwinds/Clarinet/susLong','cl',1),
        ('Brass/F Horn/sus','hn',1)
    ]:
        if folder==path and re.search(fr'_v{v}[\._]',name):
            return inst,n+12


def items():
    for repo,rev in REPOS.items():
        tree=CACHE/(repo.split('/')[1]+'.json')
        fetch(f'https://api.github.com/repos/{repo}/git/trees/{rev}?recursive=1',tree)
        meta = json.loads(tree.read_text())
        assert meta['sha']==rev
        for entry in meta['tree']:
            name = entry['path']
            instrument = select(name)
            if instrument:
                inst,n=instrument
                yield inst,n,CACHE/f'{inst}-{n}{Path(name).suffix}',f'https://raw.githubusercontent.com/{repo}/{rev}/'+quote(name)


if __name__=='__main__':
    entries=list(items())
    with ThreadPoolExecutor(8) as pool:
        jobs=[pool.submit(fetch,url,path) for _,_,path,url in entries]
        for (_,_,path,url),job in zip(entries,jobs):
            if job.exception():
                print(path,job.exception())
    print(sum(path.exists() for _,_,path,_ in entries),'of',len(entries),'samples ready')
