import {canStand} from './valley.js'

export const touch=matchMedia('(any-pointer:coarse)').matches||navigator.maxTouchPoints>0
export function controls(view,ui,pause,finish){
  const down=new Set()
  const active=()=>document.body.dataset.mode==='walk'
  const stick=ui('stick'),thumb=stick.firstElementChild,remember=ui('remember')
  const canvas=ui('valley')
  const locked=()=>document.pointerLockElement===canvas
  const notice=ui('capture'),retry=ui('lock'),message=ui('lockStatus')
  let captured=false,mouseLook=!touch||matchMedia('(any-pointer:fine)').matches
  const lockOption=ui('mouseLock'),report=ui('motionReport')
  const query=new URLSearchParams(location.search)
  report.hidden=!query.has('input')
  const preference='low-water.mouse'
  let mode=query.get('look')
  try{mode??=localStorage.getItem(preference)}catch{}
  lockOption.checked=mode!=='free'
  let testLock=!mode,walkTime=0,lockTravel=0
  function chooseLock(enabled){
    lockOption.checked=enabled
    testLock=false
    try{localStorage.setItem(preference,enabled?'locked':'free')}catch{}
  }
  lockOption.onchange=()=>chooseLock(lockOption.checked)
  ui('mouseOption').hidden=!canvas.requestPointerLock||!mouseLook
  const delta=()=>({x:0,y:0,events:0,travel:0})
  const streams={mousemove:delta(),pointermove:delta(),pointerrawupdate:delta()}
  let mouseX,mouseY,frames=0,travel=0,method='waiting'
  function clearMouse(){
    mouseX=mouseY=undefined
    for(const stream of Object.values(streams))stream.x=stream.y=0
  }
  let timer
  function blocked(){
    clearTimeout(timer)
    if(!mouseLook||!active()||locked()||!lockOption.checked)return
    ui('mouseOption').hidden=!canvas.requestPointerLock
    notice.hidden=false
    retry.hidden=!canvas.requestPointerLock
    message.textContent=!canvas.requestPointerLock?'Mouse capture unavailable. Use a desktop browser or the arrow keys.':
      window.top!==window?'Open the game in a new tab to capture the mouse.':
      'Allow mouse capture in site settings, then retry. Arrow keys also work.'
  }
  function capture(event){
    if(event?.pointerType)mouseLook=event.pointerType==='mouse'
    if(event?.type==='keydown')mouseLook=true
    if(!mouseLook||!active()||locked()||!lockOption.checked)return
    if(!canvas.requestPointerLock)return blocked()
    clearTimeout(timer)
    timer=setTimeout(blocked,1800)
    try{
      canvas.requestPointerLock()?.catch(blocked)
    }catch{blocked()}
  }
  document.addEventListener('pointerlockerror',blocked)
  document.addEventListener('pointerlockchange',()=>{
    clearTimeout(timer)
    const wasCaptured=captured
    captured=locked()
    walkTime=lockTravel=0
    clearMouse()
    notice.hidden=true
    document.body.classList.toggle('captured',captured)
    if(captured&&!active())document.exitPointerLock()
    if(wasCaptured&&!captured&&active()&&lockOption.checked)pause()
  })
  retry.onclick=event=>{chooseLock(true);capture(event);retry.blur()}
  canvas.addEventListener('click',capture)
  if(touch)stick.style.display='flex'
  let jx=0,jy=0,stickId=null,lookId=null,holdId=null,lastX,lastY,held=false,latch=false
  let vx=0,vz=0,stride=0,turned=false,walked=false,pressed=false
  function hold(){
    pressed=true
    if(ui('toggle').checked)latch=!latch
    else held=true
  }
  function release(){
    clearTimeout(timer)
    clearMouse()
    notice.hidden=true
    if(locked())document.exitPointerLock()
    jx=jy=vx=vz=0
    lookId=stickId=holdId=null
    thumb.style.transform=''
    pressed=held=latch=false
    down.clear()
    remember.setAttribute('aria-pressed','false')
  }
  function reset(){
    release()
    stride=0;turned=walked=false
  }
  function joystick(e){
    const area=stick.getBoundingClientRect()
    const x=e.clientX-area.x-area.width/2,y=e.clientY-area.y-area.height/2
    const r=area.width*.36,k=Math.max(r,Math.hypot(x,y))
    jx=x/k;jy=y/k
    thumb.style.transform=`translate(${jx*r}px,${jy*r}px)`
  }
  document.addEventListener('pointerdown',e=>{
    if(!active()||e.button!==0||locked())return
    if(e.pointerType==='mouse')mouseLook=true
    if(stick.contains(e.target)){
      if(stickId!==null)return
      stickId=e.pointerId
      joystick(e)
    }else{
      if(remember.contains(e.target)){
        holdId=e.pointerId;hold()
      }else if(e.target.closest('button,dialog'))return
      if(lookId===null){
        lookId=e.pointerId;lastX=e.clientX;lastY=e.clientY
      }
    }
    e.target.setPointerCapture(e.pointerId)
  })
  function turn(dx,dy){
    view.yaw-=dx
    view.pitch=Math.max(-1.38,Math.min(1.36,view.pitch-dy))
    if(Math.abs(dx)+Math.abs(dy)>.001)turned=true
  }
  function mouse(e){
    if(!active()||e.pointerType&&e.pointerType!=='mouse')return
    const stream=streams[e.type]
    stream.events++
    if(locked()){
      const x=e.movementX||0,y=e.movementY||0
      stream.x+=x;stream.y+=y
      stream.travel+=Math.abs(x)+Math.abs(y)
      return
    }
    if(e.type==='pointerrawupdate'||e.sourceCapabilities?.firesTouchEvents)return
    if(e.pointerType==='mouse')mouseLook=true
    if(!mouseLook)return
    if(!e.buttons){
      const dx=mouseX===undefined?0:e.clientX-mouseX
      const dy=mouseY===undefined?0:e.clientY-mouseY
      if(dx||dy)method='free look'
      travel+=Math.abs(dx)+Math.abs(dy)
      turn(dx*.0042,dy*.0042)
    }
    mouseX=e.clientX;mouseY=e.clientY
  }
  for(const type of Object.keys(streams))addEventListener(type,mouse,true)
  document.addEventListener('mouseleave',clearMouse)
  function mouseFrame(dt){
    if(locked()){
      for(const [name,stream] of Object.entries(streams)){
        if(!stream.x&&!stream.y)continue
        method=name
        travel+=Math.abs(stream.x)+Math.abs(stream.y)
        lockTravel+=Math.abs(stream.x)+Math.abs(stream.y)
        turn(stream.x*.0026,stream.y*.0026)
        break
      }
      clearMouse()
      if(testLock&&lockTravel<8){
        if(['KeyW','KeyA','KeyS','KeyD'].some(code=>down.has(code)))walkTime+=dt
        if(walkTime>=2.5){
          lockOption.checked=false
          document.exitPointerLock()
        }
      }
    }else if(mouseLook&&mouseX!==undefined&&!lockOption.checked&&!lookId){
      const edge=x=>Math.sign(x)*Math.max(0,Math.abs(x)-.84)/.16
      turn(edge(2*mouseX/innerWidth-1)*dt*2.2,edge(2*mouseY/innerHeight-1)*dt*1.25)
    }
    if(!report.hidden){
      const data=Object.entries(streams).map(([k,s])=>`${k}: ${s.events} / ${Math.round(s.travel)}px`)
      report.textContent=[`Frame ${++frames} · ${locked()?'locked':'free'}`,...data,`${method} · ${Math.round(travel)}px`,`Yaw ${view.yaw.toFixed(2)} · pitch ${view.pitch.toFixed(2)}`].join('\n')
    }
  }
  document.addEventListener('pointermove',e=>{
    if(!active()||locked())return
    if(e.pointerId===stickId)return joystick(e)
    if(e.pointerId!==lookId)return
    const speed=e.pointerType==='mouse'?.0042:Math.min(.008,3.7/innerWidth)
    turn((e.clientX-lastX)*speed,(e.clientY-lastY)*speed)
    lastX=e.clientX;lastY=e.clientY
  })
  function up(e){
    if(e.pointerId===lookId)lookId=null
    if(e.pointerId===stickId){jx=jy=0;stickId=null;thumb.style.transform=''}
    if(e.pointerId===holdId){held=false;holdId=null}
  }
  for(const type of ['pointerup','pointercancel','lostpointercapture'])document.addEventListener(type,up)
  function toggle(){
    pressed=true
    latch=!latch
  }
  remember.addEventListener('click',e=>{if(e.detail===0)toggle()})
  addEventListener('blur',()=>{
    if(locked())pause()
    else {down.clear();held=false;vx=vz=jx=jy=0}
  })
  addEventListener('keydown',e=>{
    if(!active()||e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey)return
    if(['Space','Enter'].includes(e.code)&&e.target.closest('button,input'))return
    if(['KeyM','Escape','KeyP'].includes(e.code)){e.preventDefault();if(!e.repeat)pause();return}
    if(e.code==='KeyL'&&!e.repeat){
      chooseLock(!locked())
      if(locked())document.exitPointerLock()
      else capture(e)
    }
    if(e.code==='KeyV'&&!e.repeat)ui('sound').click()
    if(e.code==='Enter'&&!ui('finish').hidden){e.preventDefault();if(!e.repeat)finish();return}
    if(e.code==='Space'){
      e.preventDefault()
      if(!e.repeat)hold()
    }
    if(e.code==='KeyE'&&!e.repeat)toggle()
    if(e.code.startsWith('Arrow'))e.preventDefault()
    down.add(e.code)
  })
  addEventListener('keyup',e=>{down.delete(e.code);if(e.code==='Space')held=false})
  function move(dt,reduced){
    mouseFrame(dt)
    const key=k=>+down.has(k)
    turn((key('ArrowRight')-key('ArrowLeft'))*dt*1.92,(key('ArrowDown')-key('ArrowUp'))*dt*1.18)
    const x=jx+key('KeyD')-key('KeyA'),f=-jy+key('KeyW')-key('KeyS')
    const mag=Math.hypot(x,f)
    const run=key('ShiftLeft')||key('ShiftRight')||Math.hypot(jx,jy)>.92
    const pace=mag<.09?0:(run?4.6:2.95)/Math.max(1,mag)
    const c=Math.cos(view.yaw),s=Math.sin(view.yaw)
    const accel=1-Math.exp(-dt*15)
    vx+=((c*x-s*f)*pace-vx)*accel
    vz+=((-s*x-c*f)*pace-vz)*accel
    const startX=view.x,startZ=view.z
    const steps=Math.max(1,Math.ceil(dt*Math.hypot(vx,vz)/.09))
    for(let i=0;i<steps;i++){
      const a=view.x+vx*dt/steps,b=view.z+vz*dt/steps
      if(canStand(a,view.z))view.x=a
      if(canStand(view.x,b))view.z=b
    }
    const distance=Math.hypot(startX-view.x,startZ-view.z)
    const speed=distance/Math.max(dt,.0001)
    stride+=distance
    if(stride>2)walked=true
    const showMemory=held||latch||pressed
    pressed=false
    view.y=1.59+Math.min(1,Math.max(0,-view.z-63))*.1
    if(!reduced)view.y+=.024*Math.min(speed/3,1)*Math.sin(stride*4.8)
    return {walked,turned,speed,showMemory}
  }
  return {move,release,reset,capture,locked}
}
