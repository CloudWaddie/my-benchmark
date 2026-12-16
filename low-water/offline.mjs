import {readFileSync,readdirSync,writeFileSync,mkdirSync} from 'node:fs'
import {basename} from 'node:path'

const read=name=>readFileSync(`dist/${name}`,'utf8')
const encode=(path,type)=>`data:${type};base64,${readFileSync(`dist/${path}`).toString('base64')}`
const audio=readdirSync('dist/audio').filter(name=>name.endsWith('.mp3')).map(name=>
  `<script type="application/octet-stream" id="audio-${basename(name,'.mp3')}">${encode('audio/'+name,'audio/mpeg')}</script>`).join('\n')
const licenses=readdirSync('dist/licenses').map(name=>read('licenses/'+name)).join('\n\n')
const page=read('index.html')
  .replace(/<script type="module" crossorigin src="([^"]+)"><\/script>/,(_,src)=>`<script type="module">${read(src).replaceAll('</script','<\\/script')}</script>`)
  .replace(/<link rel="stylesheet" crossorigin href="([^"]+)">/,(_,src)=>{
    const css=read(src).replace(/url\(\.\/([\w.-]+\.woff2)\)/g,(_,name)=>`url(${encode('assets/'+name,'font/woff2')})`)
    return `<style>${css}</style>`
  })
  .replace('</body>',()=>`${audio}<pre hidden>${licenses.replaceAll('&','&amp;').replaceAll('<','&lt;')}</pre></body>`)
if(!page.includes('data:font/woff2')||!page.includes('audio-valley')||page.includes('crossorigin src='))throw Error('Incomplete offline build')
mkdirSync('../build',{recursive:true})
writeFileSync('../build/low-water.html',page)
