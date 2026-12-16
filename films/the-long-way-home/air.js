import {night,resizeNight} from './night.js'

const canvas = document.querySelector('#atmosphere')
const ctx = canvas.getContext('2d')
const points = Array.from({length: 145}, () => Array.from({length:5}, Math.random))
const sparks = []
let pulse, previous
export const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
export const cursor = {x:0, y:0, dx:0, dy:0}

export function drift(event, press) {
  const {clientX:x, clientY:y} = event
  cursor.dx = x / innerWidth - .5
  cursor.dy = y / innerHeight - .5
  if (reduced) return
  const now = performance.now()
  if (press) pulse = {x,y,now}
  if (!press && now - previous < 30) return
  previous = now
  for (let i = 0; i < (press ? 32 : 2); i++) {
    const angle = Math.random()*6.283
    const speed = Math.random()*(press ? 92 : 24)
    sparks.push({x, y, now, vx:Math.cos(angle)*speed, vy:Math.sin(angle)*speed, r:Math.random()*1.7+.5})
  }
}

export function resizeAir() {
  const d = Math.min(devicePixelRatio, 1.5, Math.sqrt(2200000/(innerWidth*innerHeight)))
  canvas.width = innerWidth*d
  canvas.height = innerHeight*d
  ctx.scale(d,d)
  if (!document.body.classList.contains('watch')) resizeNight()
}

function spot(x, y, r, rgb, strength) {
  const light = ctx.createRadialGradient(x,y,0,x,y,r)
  light.addColorStop(0,`rgba(${rgb},${strength})`)
  light.addColorStop(.24,`rgba(${rgb},${strength*.42})`)
  light.addColorStop(1,`rgba(${rgb},0)`)
  ctx.fillStyle = light
  ctx.fillRect(x-r,y-r,r*2,r*2)
}

export function air(t, title) {
  const w = innerWidth, h = innerHeight
  const now = performance.now()
  cursor.x += (cursor.dx-cursor.x)*.08
  cursor.y += (cursor.dy-cursor.y)*.08
  ctx.clearRect(0,0,w,h)
  if (title) night(reduced?0:t)
  if (reduced) return
  const storm = !title && t>=244 && t<275
  const rain = !title && ((t>185 && t<244) || (t>279 && t<362))
  const quiet = !title && ((t>68 && t<74) || (t>157 && t<162) || (t>=275 && t<280) || t>390)
  const wind = storm ? 3+(t-244)*.55 : 1
  if (!quiet) {
    ctx.fillStyle = storm ? '#d83736' : rain ? '#c1ddff' : '#e1efff'
    for (const [x,y,s,f,g] of points) {
      const px = ((x + t*(.003+f*.011)*wind)%1)*w + 9*Math.sin(g*8+t)
      const py = ((y + (rain? t*(.33+s*.36) : -t*(.007+f*.02)*wind)%1 + 1)%1)*h
      const intensity = (.5+.5*Math.sin(t*(.6+f)+g*230))**2
      ctx.globalAlpha = intensity*(rain?.21:storm?.84:.60)
      if (rain) ctx.fillRect(px,py,.85,10+s*25)
      else {
        ctx.beginPath()
        ctx.ellipse(px,py,(.4+s*1.35)*wind,.45+s*1.05,g*3,0,Math.PI*2)
        ctx.fill()
        if (s>.88 && !storm && intensity>.3) spot(px,py,9,'195,216,244',.42)
      }
    }
  }
  if (pulse) {
    const age = (now-pulse.now)/1400
    if (age<1) {
      ctx.globalAlpha = .35*(1-age)**2
      ctx.strokeStyle = '#ffe5b6'
      ctx.beginPath()
      ctx.arc(pulse.x,pulse.y,180*Math.sqrt(age),0,Math.PI*2)
      ctx.stroke()
      spot(pulse.x,pulse.y,170,'156,210,245',.6)
    }
  }
  ctx.fillStyle = '#fff3cc'
  while(sparks.length && now-sparks[0].now>1800) sparks.shift()
  for(const {x,y,now:born,vx,vy,r} of sparks) {
    const a = (now-born)/1800
    ctx.globalAlpha = (1-a)**2
    ctx.beginPath()
    ctx.arc(x+vx*a,y+vy*a-a*a*55,r,0,Math.PI*2)
    ctx.fill()
  }
  ctx.globalAlpha = 1
}
