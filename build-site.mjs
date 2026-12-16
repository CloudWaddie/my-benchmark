import {execFileSync} from 'node:child_process'
import {cpSync,mkdirSync,rmSync,writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'

process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const site='build/site'
execFileSync('npm',['--prefix','low-water','run','build'],{stdio:'inherit'})
rmSync(site,{recursive:true,force:true})
mkdirSync(site,{recursive:true})
const copy=(from,to=from)=>cpSync(from,`${site}/${to}`,{recursive:true})
copy('index.html')
copy('bench')
for(const name of ['develop.js','reel.js','transport.js','transport.css'])copy(`projection/${name}`)
copy('6.3-astra-1/film','films/the-long-way-home')
copy('6.3-astra-2/film','films/one-more-take')
copy('6.3-astra-3/film','films/the-long-queue')
copy('low-water/dist','games/low-water')
writeFileSync(`${site}/.nojekyll`,'')
writeFileSync(`${site}/CNAME`,'bench.cloudwaddie.com\n')
