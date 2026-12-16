from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import quote
import json
import re
import subprocess
import os

root = Path(os.getenv('SCORE_CACHE', Path.home() / '.cache' / 'long-way'))
root.mkdir(parents=True, exist_ok=True)
piano = 'sfzinstruments/SalamanderGrandPiano'
orchestra = 'sgossner/VSCO-2-CE'


def download(url, path):
    if not path.is_file():
        tmp = path.with_suffix('.part')
        subprocess.run(['curl', '-fSsL', '--retry', '3', '--max-time', '45', url, '-o', tmp], check=True)
        tmp.rename(path)


def note(s):
    return (int(s[-1])+1)*12 + 'C D EF G A B'.index(s[0]) + s.count('#') - s.count('b')


def manifest():
    for repo in [piano, orchestra]:
        path = root / (repo.split('/')[1] + '.json')
        download(f'https://api.github.com/repos/{repo}/git/trees/master?recursive=1', path)
        for x in json.loads(path.read_text())['tree']:
            name = x['path']
            if repo == piano:
                m = re.fullmatch('Samples/([A-G]#?[0-7])v(2|4|7|11).flac', name)
                if not m or not 27 <= note(m[1]) <= 93:
                    continue
                instrument, pitch = 'p'+m[2], note(m[1])
            else:
                m = re.search(r'_([A-G]#?[0-6])_v([1-3])', name)
                if not name.startswith('Strings/') or not m or not name.endswith('.wav') or name.lower().endswith(('rr2.wav', '_2.wav')):
                    continue
                folder, mode = name.lower().split('/')[-3:-1]
                if folder not in ('cello section','viola section','violin section'):
                    continue
                inst = {'cello section':'c', 'viola section':'a', 'violin section':'v'}[folder]
                pitch = note(m[1])+12
                if mode=='susvib' and m[2]=='1':
                    instrument = inst
                elif mode=='trem' and m[2]=='2' and inst in 'cv':
                    instrument = inst+'t'
                elif mode=='spic' and m[2]=='2' and inst=='c':
                    instrument = inst+'s'
                elif mode.startswith('pizz') and m[2]=='1' and inst in 'cv':
                    instrument = inst+'p'
                else:
                    continue
            dest = root / f'{instrument}-{pitch}{Path(name).suffix}'
            yield 'https://raw.githubusercontent.com/'+repo+'/master/'+quote(name), dest


if __name__ == '__main__':
    items = list(manifest())
    with ThreadPoolExecutor(8) as pool:
        jobs = [pool.submit(download, url, dest) for url,dest in items]
        for (url,dest), job in zip(items,jobs):
            if job.exception():
                print(url, job.exception(), flush=True)
    print('Downloaded', sum(p.is_file() for u,p in items), 'of', len(items))
