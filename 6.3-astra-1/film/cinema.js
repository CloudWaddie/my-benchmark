import {shots,script} from './cut.js'
import {cursor, reduced} from './air.js'
import {lens} from './lens.js'
import {drive,releaseDrive} from './drive.js'
import {train,releaseTrain} from './train.js'
import {dots,releaseDots} from './dots.js'
import {energy} from './energy.js'
import {releaseNight} from './night.js'
import {paint as farewell} from './scenes/farewell.js'
import {paint as sleep} from './scenes/sleep.js'
import {paint as lift} from './scenes/lift.js'
import {paint as door} from './scenes/door.js'
import {paint as years} from './scenes/years.js'
import {paint as age} from './scenes/age.js'
import {paint as absence} from './scenes/absence.js'
import {paint as fracture} from './scenes/fracture.js'
import {paint as still} from './scenes/still.js'
import {paint as found} from './scenes/found.js'
import {paint as walk} from './scenes/walk.js'

const screen = document.querySelector('#screen')
const flat = screen.getContext('2d', {alpha:false})
const gpu = document.createElement('canvas')
gpu.hidden = true
screen.before(gpu)
const line = document.querySelector('#line')
const black = document.createElement('canvas')
black.width = black.height = 2
black.getContext('2d').fillRect(0,0,2,2)
const actors = [null, farewell, farewell, farewell, sleep, sleep, sleep, lift, lift, lift, door, null, door,
  years, years, years, years, age, age, age, age, absence, absence, absence, absence, fracture, fracture,
  fracture, fracture, still, still, still, still, found, found, found, walk, walk, walk, door, door]
const buffers = [document.createElement('canvas'),document.createElement('canvas')]
const clamp = v => Math.max(0,Math.min(1,v))
const focus = {
  4:[.54,.47], 7:[.47,.47], 8:[.53,.49], 10:[.55,.49], 14:[.55,.47],
  17:[.566,.51], 18:[.56,.5], 19:[.618,.46], 20:[.54,.45], 22:[.57,.5],
  23:[.565,.43], 25:[.55,.54], 30:[.476,.5], 32:[.52,.48], 33:[.493,.5],
  34:[.476,.45], 38:[.537,.48], 39:[.55,.49]
}
let project, lastShot = -1, previousPaint, quality = 1, lastDraw, slow = 0
function setup() {
  try { project = lens(gpu) }
  catch (e) { console.warn('Using 2D projection',e) }
}
gpu.addEventListener('webglcontextlost', e => {e.preventDefault(); project = null})
gpu.addEventListener('webglcontextrestored',setup)
setup()

export function resizeFilm() {
  const scale = Math.min(devicePixelRatio, 2, Math.sqrt(1520000/(innerWidth*innerHeight)))*quality
  for (const c of [screen,gpu]) {
    c.width = Math.round(innerWidth*scale)
    c.height = Math.round(innerHeight*scale)
  }
}

function animate(index,id,local) {
  const layer = buffers[index%2]
  const direct = typeof id==='string'
  const h = direct?screen.height:Math.max(600,Math.min(1000,screen.height))
  const w = direct?screen.width:Math.round(1.5*h)
  if (layer.width!==w || layer.height!==h) {
    layer.width=w
    layer.height=h
    layer.frame=null
  }
  const tick = reduced ? 70 : Math.floor(local*24)
  const serial = index*10000+tick
  if (serial===layer.frame) return layer
  if(previousPaint!==actors[id]) {
    previousPaint?.release?.()
    previousPaint=actors[id]
  }
  const ctx=layer.getContext('2d',{alpha:false})
  ctx.save()
  if (direct) {
    if (id==='drive') {
      const horizon=Math.round(h*.835)
      ctx.fillStyle='#03060c'
      ctx.fillRect(0,0,w,h)
      drive(ctx,w,horizon,Math.min(9,tick/24))
      const shadow=ctx.createLinearGradient(0,horizon*.85,0,horizon)
      shadow.addColorStop(0,'#03060c00')
      shadow.addColorStop(1,'#03060c')
      ctx.fillStyle=shadow
      ctx.fillRect(0,horizon*.85,w,h-horizon*.85)
    } else train(ctx,w,h,Math.min(7,tick/24))
  } else {
    ctx.scale(w/1500,h/1000)
    actors[id](ctx,id,tick/24,shots[index][0])
  }
  ctx.restore()
  layer.frame=serial
  return layer
}

function frameAt(index,t) {
  if (index<0) return {image:black,frame:[.5,.5,1,1],shot:0,start:0}
  const [start,id,duration,kind] = shots[index]
  if (!id) return frameAt(-1,t)
  const image = animate(index,id,t-start)
  if (typeof id==='string') return {image,frame:[.5,.5,1,1],shot:0,start}
  const portrait = screen.width<screen.height
  const ratio = screen.width / screen.height / 1.5
  const moveStart = start + (kind==='dots'?duration:0)
  const next = shots[index+1]
  const progress = clamp((t-moveStart)/((next?.[0]??396)-moveStart))
  const towardsDots = next?.[3]==='dots'
  const backward = towardsDots || [1,3,9,14,17,22,24,28,29,32,36,37,40].includes(id)
  const travel = reduced ? 0 : backward ? 1-progress : progress
  const range = portrait ? .05 : id>=25 && id<=28 ? .28 : .10
  const returnStep = id===37 ? clamp((t-357)/7) : 0
  const creep = reduced ? 0 : (id===37 ? .38*returnStep*returnStep : id===39 ? .24*progress : 0)
  const zoom = 1 + travel*range + creep + (reduced || towardsDots || kind==='dots' ? 0 : .025)
  const w = Math.min(ratio,1)/zoom, h = Math.min(1/ratio,1)/zoom
  const [fx,fy] = focus[id] || [.5,.52]
  const bob = (id===9 || id===37) ? .008*Math.sin((t-start)*6) : .003*Math.sin(t*1.3)
  const anchored = towardsDots ? 1-progress : kind==='dots' ? progress : 1
  const offset = reduced ? 0 : anchored
  const cx = .5+(fx-.5)*anchored*(portrait?1:.3)+offset*(cursor.x*.018+.01*Math.sin(t*.54))
  const cy = .5+(fy-.5)*anchored+offset*(cursor.y*.018+bob)
  return {image,frame:[Math.max(w/2,Math.min(1-w/2,cx)),Math.max(h/2,Math.min(1-h/2,cy)),w,h],shot:id,start}
}

function flatFrame({image,frame:[x,y,w,h]}) {
  flat.drawImage(image,(x-w/2)*image.width,(y-h/2)*image.height,w*image.width,h*image.height,0,0,screen.width,screen.height)
}

function words(t) {
  const cue = script.find(([from,to])=>t>=from && t<to)
  if (!cue) {
    if (line.textContent) line.textContent = ''
    return
  }
  const [from,to,text,center] = cue
  if (line.textContent!==text) {
    line.textContent=text
    line.classList.toggle('spoken',text.startsWith('“'))
    line.classList.toggle('center',Boolean(center))
  }
  line.style.opacity = clamp(Math.min((t-from)/.62,(to-t)/.48))
}

export function render(t) {
  const now=performance.now()
  if (quality===1 && lastDraw && now-lastDraw<200) {
    slow=Math.max(0,slow+(now-lastDraw>54?1:-.65))
    if(slow>17) {
      quality=.76
      resizeFilm()
    }
  }
  lastDraw=now
  let index = shots.length-1
  while(index>0 && shots[index][0]>t) index--
  if (index!==lastShot) {
    if (t<29.7 || t>39.2) releaseDrive()
    if (t<101 || t>108.4) releaseTrain()
    releaseDots()
    lastShot = index
  }
  if(t>3) releaseNight()
  const [start,id,duration,kind] = shots[index]
  const local = t-start
  const amount = duration ? clamp(local/duration) : 1
  const outgoing = amount<1 && frameAt(index-1,start)
  const b = frameAt(index,t)
  const a = outgoing || b
  const morph = kind==='dots' && amount<1 && a.image!==black && b.image!==black && !reduced
  gpu.hidden = !project
  screen.hidden = !gpu.hidden
  words(t)
  const w=screen.width,h=screen.height
  if (morph) {
    dots(flat,w,h,amount,a,b,id)
    screen.frame=(screen.frame||0)+1
    a.image=b.image=screen
    a.frame=b.frame=[.5,.5,1,1]
  }
  if (!gpu.hidden) {
    const style = {ink:1,sweep:2,burn:3,doors:4,pull:5,shutter:6}[kind]??0
    const i=Math.floor(t*10)
    const level=((energy[i]||0)*(1-(t*10-i))+(energy[i+1]||0)*(t*10-i))*.01
    project(a,b,{time:t,amount,style,level,ratio:gpu.width/gpu.height,motion:+!reduced},[cursor.x+.5,cursor.y+.5])
  } else if (!morph) {
    flat.save()
    if (amount<1) flatFrame(a)
    if (amount<1 && !reduced) {
      flat.beginPath()
      flat.arc(w/2,h/2,amount*Math.hypot(w,h)*.55,0,Math.PI*2)
      flat.clip()
    } else flat.globalAlpha=amount
    flatFrame(b)
    flat.restore()
  }
}
