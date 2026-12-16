import argparse
import base64
import html
import mimetypes
import re
import shutil
import subprocess as sp
from pathlib import Path
import zipfile

def export(folder,name):
    source=folder/'film'
    site=Path('build')/name
    site.mkdir(exist_ok=True,parents=True)
    page=(source/'index.html').read_text()
    css=Path('projection/transport.css').read_text()+(source/'style.css').read_text()
    js=sp.check_output(['esbuild',str(source/'main.js'),'--bundle','--target=es2020','--format=iife','--minify'],text=True)
    def embed(n):
        data=base64.b64encode((source/n).read_bytes()).decode('ascii')
        return f'data:{mimetypes.guess_type(n)[0]};base64,{data}'
    page=page.replace('<link rel="stylesheet" href="../../projection/transport.css">','').replace('<link rel="stylesheet" href="style.css">','<style>'+css+'</style>')
    page=page.replace('<script type="module" src="main.js"></script>','<script>'+js+'</script>')
    for path in ['fonts','soundtrack.mp3']:
        if (source/path).is_file():
            shutil.copy2(source/path,site/path)
        elif (source/path).is_dir():
            shutil.copytree(source/path,site/path,dirs_exist_ok=True)
    (site/'index.html').write_text(page)
    page=re.sub(r'url\((fonts/[^)]+)\)',lambda match:'url('+embed(match[1])+')',page)
    if (source/'soundtrack.mp3').is_file():
        page=page.replace('"soundtrack.mp3"','"'+embed('soundtrack.mp3')+'"')
    licenses='\n\n'.join(html.escape(p.read_text()) for p in sorted((source/'fonts').glob('*.txt')))
    page=page.replace('</body>',f'<pre hidden>{licenses}</pre></body>')
    site.with_suffix('.html').write_text(page)
    with zipfile.ZipFile(site.with_name(name+'-source.zip'),'w',compression=zipfile.ZIP_DEFLATED) as archive:
        for root in (folder,Path('projection')):
            for f in sorted(root.rglob('*')):
                if f.is_file() and f.suffix not in {'.pyc','.flac','.wav'}:
                    archive.write(f)
if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('folder',type=Path)
    parser.add_argument('name')
    args=parser.parse_args()
    export(args.folder,args.name)
