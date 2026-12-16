const $=id=>document.getElementById(id)
const svg=(shape)=>`<svg aria-hidden="true" viewBox="0 0 24 24">${shape}</svg>`
const icons={
  play:svg('<path d="M6 4 Q6 2.5 7.3 3.3L20 11Q21.4 12 20 13L7.3 20.7Q6 21.5 6 20Z" fill="currentColor" stroke="none"/>'),
  pause:svg('<path stroke-width="4" d="M8 5v14M16 5v14"/>'),
  full:svg('<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>'),
  shrink:svg('<path d="M9 3v6H3m12-6v6h6M3 15h6v6m6 0v-6h6"/>'),
  buzz:svg('<rect x="8" y="4" width="8" height="16" rx="2"/><path d="M4 8v8M1 10v4M20 8v8M23 10v4"/>'),
  back:svg('<path d="M17 4l-8 8 8 8"/>')
}
const pad=s=>String(Math.floor(s)).padStart(2,'0')
const stamp=s=>`${pad(s/60)}:${pad(s%60)}`
export const still=matchMedia('(prefers-reduced-motion: reduce)').matches
export const pointer={x:.5,y:.5,down:false,moved:-10000}

export function start({duration,title,captions,haptics,poster,draw,resize,gesture,captionFade=[.51,.39]}) {
  const body=document.body, audio=$('audio'),dialog=document.querySelector('dialog')
  const nav=$('nav')
  nav.innerHTML=`<button id="back" aria-label="Back to title">${icons.back}<span>${title}</span></button>
    <div class="tools">
      <button id="vibration" aria-pressed="true" aria-label="Vibration">${icons.buzz}</button>
      <button id="sound" aria-label="Sound" aria-pressed="true"><i aria-hidden="true" class="waves">${'<b></b>'.repeat(7)}</i><span>Sound on</span></button>
      <button id="full" aria-label="Enter fullscreen">${icons.full}</button>
    </div>`
  $('playback').innerHTML=`<button id="toggle" aria-label="Pause">${icons.pause}</button><time id="time">00:00</time>
    <input type="range" id="seek" value="0" min="0" max="${duration}" step=".05" aria-label="Playback position">
    <time>${stamp(duration)}</time>`
  $('start').querySelector('.play').innerHTML=icons.play
  const seek=$('seek'),caption=$('caption'),full=$('full'),sound=$('sound'),vibration=$('vibration')
  let active=false,hold=false,scrub=false,wake,gestureAt=0,tid,previous=-1,dirty=true,last=0,ready=0
  let vibrate=!!navigator.vibrate && /Android/i.test(navigator.userAgent)
  vibration.hidden=!vibrate
  const buzz=p=>{if(vibrate&&!document.hidden)navigator.vibrate(p)}
  function show() {
    clearTimeout(tid)
    body.classList.remove('idle')
    if(!audio.paused && active && !scrub) tid=setTimeout(()=>{
      if(!audio.paused) body.classList.add('idle')
    },2250)
  }
  function state(name) {
    active=['playing','paused'].includes(name)
    body.dataset.state=name
    body.classList.toggle('active',active)
    $('toggle').innerHTML=name==='playing'?icons.pause:icons.play
    $('toggle').setAttribute('aria-label',name==='playing'?'Pause':'Resume')
    $('start').querySelector('.label').textContent=name==='ended'?'Replay film':name==='loading'?'Starting…':'Play film'
    dirty=true
  }
  async function stayAwake() {
    if(!navigator.wakeLock || wake || document.hidden || audio.paused) return
    try {
      const lock=await navigator.wakeLock.request('screen')
      if(audio.paused) return lock.release()
      wake=lock
      lock.onrelease=()=>{if(wake===lock)wake=null}
    } catch {}
  }
  async function play() {
    const token=++ready
    $('notice').textContent=''
    try {await audio.play()} catch(e) {
      if(token!==ready) return
      if(e.name==='AbortError' && active) return
      state('title')
      show()
      if(e.name!=='AbortError') {
        $('notice').textContent='The soundtrack couldn’t start. Tap play to retry.'
        audio.load()
      }
    }
  }
  function home(ended) {
    ready++
    audio.pause()
    audio.currentTime=0
    state(ended?'ended':'title')
    caption.textContent=''
    scrub=false
    show()
  }
  $('credits').onclick=()=>dialog.showModal()
  $('start').onclick=()=>{
    if(body.dataset.state==='loading')return
    $('start').blur()
    state('loading')
    buzz(10)
    play()
  }
  $('back').onclick=()=>home(false)
  $('toggle').onclick=()=>audio.paused?play():audio.pause()
  audio.onplaying=()=>{
    const opening=!active
    state('playing')
    if(opening)body.classList.add('idle')
    else show()
    stayAwake()
  }
  audio.onpause=()=>{
    wake?.release().catch(()=>{})
    wake=null
    buzz(0)
    if(active)state('paused')
    else if(body.dataset.state==='loading')state('title')
    show()
  }
  audio.onended=()=>home(true)
  audio.onwaiting=audio.onseeking=()=>buzz(0)
  sound.onclick=()=>{
    audio.muted=!audio.muted
    sound.setAttribute('aria-pressed',String(!audio.muted))
    sound.querySelector('span').textContent=audio.muted?'Sound off':'Sound on'
    show()
  }
  vibration.onclick=()=>{
    buzz(0)
    vibrate=!vibrate
    vibration.setAttribute('aria-pressed',String(vibrate))
    buzz(12)
    show()
  }
  full.hidden=!document.fullscreenEnabled
  full.onclick=async()=>{
    try {
      if(document.fullscreenElement) await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()
    } catch {full.hidden=true}
  }
  document.onfullscreenchange=()=>{
    const expanded=!!document.fullscreenElement
    full.innerHTML=expanded?icons.shrink:icons.full
    full.setAttribute('aria-label',expanded?'Exit fullscreen':'Enter fullscreen')
    show()
  }
  seek.onpointerdown=()=>{scrub=true;show()}
  seek.oninput=()=>{audio.currentTime=Number(seek.value);dirty=true;show()}
  function up(){
    pointer.down=false
    if(scrub){scrub=false;show()}
  }
  seek.onlostpointercapture=up
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){up();audio.pause()}
    else stayAwake()
  })
  window.addEventListener('pointerup',up)
  window.addEventListener('pointercancel',up)
  function move(e) {
    if(e.target.closest('input,button,dialog'))return
    pointer.x=e.clientX/innerWidth
    pointer.y=e.clientY/innerHeight
    pointer.moved=performance.now()
    pointer.down=!!e.buttons
    if (!still && (pointer.moved-gestureAt>28 || e.type==='pointerdown')) {
      gesture?.(pointer,e.type==='pointerdown')
      gestureAt=pointer.moved
    }
  }
  document.addEventListener('pointermove',e=>{move(e);if(active && e.pointerType==='mouse')show()})
  document.addEventListener('pointerdown',e=>{move(e);if(active)show()})
  document.addEventListener('keydown',e=>{
    if(e.metaKey||e.ctrlKey||e.altKey||dialog.open)return
    if(e.key==='Tab')show()
    if(e.key==='m')sound.click()
    if(e.key==='f'&&!full.hidden)full.click()
    if(e.code==='Space'&&(active||!e.target.closest('button'))){
      e.preventDefault()
      $(active?'toggle':'start').click()
    }
    if(active && ['ArrowLeft','ArrowRight'].includes(e.key)){
      e.preventDefault()
      audio.currentTime=Math.max(0,Math.min(duration,audio.currentTime+(e.key==='ArrowLeft'?-10:10)))
      show()
    }
  })
  function size(){
    resize(innerWidth,innerHeight,devicePixelRatio)
    dirty=true
  }
  size()
  window.addEventListener('resize',size)
  function frame(now){
    requestAnimationFrame(frame)
    if(!dirty && now-last<30)return
    last=now
    let t=audio.currentTime
    if(!active){
      poster(still?0:now*.001)
    }else if(t!==previous||dirty){
      draw(t)
      const [from,to,text='',kind='']=captions.find(([a,b])=>a<=t&&b>t) || []
      if(caption.textContent!==text) {
        caption.textContent=text
        caption.className=kind
      }
      if(text)caption.style.opacity=Math.min(1,(t-from)/captionFade[0],(to-t)/captionFade[1])
      if(!scrub)seek.value=t
      seek.style.setProperty('--at',`${t/duration*100}%`)
      if($('time').textContent!==stamp(t)){
        $('time').textContent=stamp(t)
        seek.setAttribute('aria-valuetext',stamp(t))
      }
      if(!scrub&&!audio.paused&&!audio.seeking&&t-previous<.38) {
        for(const [when,p] of haptics)if(previous<when&&when<=t)buzz(p)
      }
    }
    dirty=false
    previous=t
  }
  requestAnimationFrame(frame)
}
