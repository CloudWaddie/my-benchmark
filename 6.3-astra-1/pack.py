import base64
import html
import mimetypes
import re
import subprocess as sp
import zipfile
from pathlib import Path

root = Path('film')

def embed(name):
    data=base64.b64encode((root/name).read_bytes()).decode('ascii')
    return 'data:'+mimetypes.guess_type(name)[0]+';base64,'+data

out = (root/'index.html').read_text()
css = re.sub(r'url\((fonts/[^)]+)\)', lambda m:'url('+embed(m[1])+')', (root/'film.css').read_text())
out = out.replace('<link rel="stylesheet" href="film.css">','<style>'+css+'</style>')
out = out.replace('"mark.svg"','"'+embed('mark.svg')+'"').replace('"soundtrack.mp3"','"'+embed('soundtrack.mp3')+'"')
bundle = sp.check_output(['esbuild','film/player.js','--bundle','--target=es2020','--minify','--format=iife'],text=True)
out = out.replace('<script type="module" src="player.js"></script>','<script>'+bundle+'</script>')
licenses = '\n\n'.join(html.escape(p.read_text()) for p in sorted((root/'fonts').glob('*.txt')))
out = out.replace('</body>',f'<pre hidden>{licenses}</pre></body>')
Path('the-long-way-home.html').write_text(out)
with zipfile.ZipFile('the-long-way-home-source.zip','w',compression=zipfile.ZIP_DEFLATED) as archive:
    for path in [*root.rglob('*'),*Path('score').glob('*.py'),Path('score/README.md'),Path('foley/ambient.py'),Path('foley/cues.csv'),Path('mix.py'),Path('pack.py'),Path('README.md')]:
        if path.is_file():
            archive.write(path)
