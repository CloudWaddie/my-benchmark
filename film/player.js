import {render,resizeFilm} from './cinema.js'
import {air,drift,resizeAir} from './air.js'
import {pulses} from './cut.js'

const el = id => document.getElementById(id)
const body = document.body
const audio = document.querySelector('audio')
el('mark').onclick=()=>document.querySelector('dialog').showModal()
const seek = el('seek')
const haptic = el('haptic')
let vibrate = !!navigator.vibrate && /Android/i.test(navigator.userAgent)
haptic.hidden = !vibrate
let last = 0, lastTime = -1, dirty = true
let idle, lock, scrubbing = false, attempt = 0
const watching = () => body.classList.contains('watch')
const pad = x => String(Math.floor(x)).padStart(2,'0')
const buzz = pattern => {
  if (vibrate && !document.hidden) navigator.vibrate(pattern)
}

async function awake() {
  if (!navigator.wakeLock || lock || audio.paused || document.hidden) return
  try {
    const ticket = await navigator.wakeLock.request('screen')
    if (audio.paused) return ticket.release()
    lock = ticket
    ticket.onrelease = () => { if (ticket===lock) lock = null }
  } catch {}
}

function controls() {
  body.classList.remove('quiet')
  clearTimeout(idle)
  if (!audio.paused && watching() && !scrubbing) idle = setTimeout(()=>{
    if (!audio.paused) body.classList.add('quiet')
  },2400)
}

function state(name) {
  body.dataset.state = name
  const playing = name==='playing'
  el('toggle').setAttribute('aria-label',playing?'Pause':'Resume')
  el('toggle').querySelector('use').setAttribute('href',playing?'#bars':'#triangle')
  el('playLabel').textContent = name==='ended'?'Replay film':name==='loading'?'Starting…':'Play film'
  body.classList.toggle('watch',playing || name==='paused')
  dirty = true
}

function home(end=false) {
  attempt++
  audio.pause()
  state(end?'ended':'title')
  controls()
  audio.currentTime=0
  el('notice').textContent=''
}

async function play() {
  const token = ++attempt
  el('notice').textContent=''
  try {
    await audio.play()
  } catch (e) {
    if (token!==attempt) return
    state('title')
    if (e.name==='AbortError') return
    el('notice').textContent='Couldn’t start the soundtrack. Tap play to retry.'
    audio.load()
  }
}
const toggle = () => audio.paused?play():audio.pause()
el('start').onclick = () => {
  if (body.dataset.state==='loading') return
  el('start').blur()
  state('loading')
  buzz(9)
  play()
}
el('toggle').onclick=toggle
el('back').onclick=()=>home()
audio.onplaying=()=>{
  state('playing')
  awake()
  if (audio.currentTime<.5) body.classList.add('quiet')
  else controls()
}
audio.onpause=()=>{
  buzz(0)
  lock?.release().catch(()=>{})
  lock=null
  if (body.dataset.state==='loading') state('title')
  if (watching()) state('paused')
  controls()
}
audio.onended=()=>home(true)
audio.onseeking=audio.onwaiting=()=>buzz(0)
document.addEventListener('visibilitychange',()=>{
  if (document.hidden) stopScrubbing()
  if (document.hidden && !audio.paused) audio.pause()
  else if (!document.hidden) awake()
})
seek.onpointerdown=()=>{scrubbing=true; controls()}
function stopScrubbing() {
  if (scrubbing) {scrubbing=false; controls()}
}
window.addEventListener('pointerup',stopScrubbing)
window.addEventListener('pointercancel',stopScrubbing)
seek.onlostpointercapture=stopScrubbing
seek.oninput=()=>{
  audio.currentTime=Number(seek.value)
  controls()
  dirty=true
}
el('sound').onclick=()=>{
  audio.muted=!audio.muted
  el('soundLabel').textContent=audio.muted?'Sound off':'Sound on'
  el('sound').setAttribute('aria-pressed',String(!audio.muted))
  controls()
}
haptic.onclick=()=>{
  buzz(0)
  vibrate=!vibrate
  haptic.setAttribute('aria-pressed',String(vibrate))
  buzz(12)
  controls()
}
const full=el('full')
full.hidden=!document.fullscreenEnabled
full.onclick=async()=>{
  try {
    if (document.fullscreenElement) await document.exitFullscreen()
    else await document.documentElement.requestFullscreen()
  } catch {
    full.hidden=true
  }
}
document.onfullscreenchange=()=>{
  const inFull=!!document.fullscreenElement
  full.querySelector('use').setAttribute('href',inFull?'#shrink':'#expand')
  full.setAttribute('aria-label',inFull?'Exit fullscreen':'Enter fullscreen')
  controls()
}
document.addEventListener('pointermove',e=>{
  if (!e.target.closest('button,input')) drift(e,false)
  if (watching() && e.pointerType==='mouse') controls()
})
document.addEventListener('pointerdown',e=>{
  if (e.target.closest('button,input')) return
  drift(e,true)
  if (watching()) controls()
})
document.addEventListener('keydown',e=>{
  if (e.altKey || e.metaKey || e.ctrlKey || document.querySelector('dialog').open) return
  if (e.key==='Tab') controls()
  if (e.key==='f' && !full.hidden) full.click()
  if (e.key==='m') el('sound').click()
  if (e.code==='Space' && (watching() || !e.target.closest('button'))) {
    e.preventDefault()
    if (watching()) toggle()
    else el('start').click()
  }
  if (!watching()) return
  if (e.key==='ArrowRight' || e.key==='ArrowLeft') {
    e.preventDefault()
    audio.currentTime=Math.max(0,Math.min(396,audio.currentTime+(e.key==='ArrowRight'?10:-10)))
    controls()
  }
})
function resize() {
  resizeAir()
  resizeFilm()
  dirty=true
}
window.addEventListener('resize',resize)
resize()

function tick(now) {
  requestAnimationFrame(tick)
  const watch = watching()
  if (!dirty && now-last<(watch?30:40)) return
  last=now
  const t = audio.currentTime
  if (watch && (dirty || t!==lastTime)) {
    render(t)
    if (!scrubbing) seek.value=t
    seek.style.setProperty('--at',`${100*t/396}%`)
    const stamp = `${pad(t/60)}:${pad(t%60)}`
    if (el('elapsed').textContent!==stamp) {
      el('elapsed').textContent=stamp
      seek.setAttribute('aria-valuetext',stamp)
    }
    if (!audio.paused && !scrubbing && t-lastTime<.32 && !audio.seeking) {
      for (const [at,pattern] of pulses) if (lastTime<at && t>=at) buzz(pattern)
    }
  }
  air(watch?t:now/1000,!watch)
  lastTime=t
  dirty=false
}
requestAnimationFrame(tick)
