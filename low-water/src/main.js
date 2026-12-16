import {Vector3} from 'three'
import {build} from './world.js'
import {touch,controls} from './input.js'
import {soundtrack} from './audio.js'
import {arrival,route,traces,goodbye} from './story.js'
import {chart} from './map.js'
import {guide} from './path.js'

const $=id=>document.getElementById(id)
const mode=()=>document.body.dataset.mode
const state=name=>document.body.dataset.mode=name
const canvas=$('valley')
const pause=$('pause')
const text=$('words')
const hint=$('hint')
const target=$('marker')
const seen=new Set()
const view={x:0,y:1.6,z:0,pitch:0,yaw:0}
const point=new Vector3()
const input=controls(view,$,showMap,finish)
const start=$('start')
const mute=$('sound')
const steady=$('steady')
const coarse=touch||matchMedia('(max-width:740px)').matches
const haptics=/Android/i.test(navigator.userAgent)&&!!navigator.vibrate
$('buzzOption').hidden=!haptics
steady.checked=matchMedia('(prefers-reduced-motion:reduce)').matches
let world,audio,muted=false,stage=0,memory=0,clock=0,weight=0,age=0,last=0
let lines=[],subtitleAt=0,duration=0,current=null,cooldown=0,endingStart,performanceDebt=0,played=false,pending
let lingering=false,wasRemembering=false
const clamp=x=>Math.max(0,Math.min(1,x))
const ease=x=>{x=clamp(x);return x*x*(3-2*x)}
const blend=(a,b,t)=>a+(b-a)*ease(t)
const distance=p=>Math.hypot(p[1]-view.x,p[2]-view.z)
const near=p=>distance(p)<=p[3]&&(p[4]!=='kitchen'||Math.abs(view.x+12)<4.2&&view.z< -16.15)
const movement=()=>coarse&&!input.locked()?'Left thumb to walk · Drag to look':'WASD to walk · Mouse to look · Esc to pause'

function vibrate(pulse){
  if(haptics&&$('buzz').checked&&!document.hidden)navigator.vibrate(pulse)
}
function caption(words='',opacity=1){
  if(text.textContent!==words)text.textContent=words
  text.style.opacity=clamp(opacity)
}
function say(words,place=null){
  current=place
  subtitleAt=clock
  duration=0
  lines=words.map(line=>{
    const at=duration
    duration+=Math.max(3.72,1.52+line.length*.054)
    return [at,duration,line]
  })
}
function speak(){
  const elapsed=clock-subtitleAt
  const cue=lines.find(([a,b])=>a<=elapsed&&b>elapsed)
  if(cue){
    caption(cue[2],Math.min((elapsed-cue[0])/.39,(cue[1]-elapsed)/.43))
    return true
  }
  if(lines.length){
    if(current){
      seen.add(current)
      if(current===route[stage])stage++
    }
    lines=[];current=null;lingering=false;cooldown=clock+.64
    caption()
  }
  return false
}
function location(){
  const next=route[stage]
  if(near(next))return next
  const optional=traces.filter(p=>!seen.has(p)&&near(p)).sort((a,b)=>distance(a)-distance(b))
  return optional[0]||next
}
function enter(place){
  say(place[5],place)
  lingering=true
  const action=place[4]
  if(place===route[stage]){
    audio?.playground(stage)
    if(stage<3)world.chase(stage,clock)
  }
  if(action==='call'){
    audio?.whistle(true,lines[1][0]+.15)
    audio?.answer(lines[2][0]+1.15,.82)
  }else if(action==='alone')audio?.whistle(false,lines[2][0]+.14)
  else audio?.event(action==='kitchen'?'home':action)
  vibrate([10,56,12])
}
function directions(p,walking,busy,path){
  const [label,x,z,,action]=p
  const nearby=near(p)
  const goal=route[stage]
  const [u,v]=path[0]
  const bearing=Math.atan2(u-view.x,view.z-v)+view.yaw
  const end=action==='last'&&nearby&&!busy
  $('finish').hidden=!end
  if(end)$('finish').textContent=input.locked()?'Enter · Call out':'Call out'
  $('arrow').style.transform=`rotate(${bearing}rad)`
  $('toward').textContent=goal[0]+(near(goal)?'':` · ${Math.ceil(distance(goal))} m`)
  $('compass').classList.toggle('quiet',!!current)
  const icon=target.firstElementChild
  icon.hidden=nearby&&distance(p)<1.4
  const turn=!nearby&&path.length>2
  point.set(turn?u:x,turn?.68:action==='last'?.6:1.4,turn?v:z).project(world.camera)
  target.hidden=!!current||end||point.z>1||point.z< -1||Math.abs(point.x)>.84||Math.abs(point.y)>.79||icon.hidden
  target.style.left=`${50+point.x*50}%`
  target.style.top=`${50-point.y*50}%`
  target.classList.toggle('near',nearby)
  const tag=target.lastElementChild
  tag.textContent=!turn&&distance(p)<11?label:''
  if(!target.hidden&&tag.textContent){
    const side=tag.offsetWidth*.5+5
    const pos=innerWidth*(.5+point.x*.5)
    tag.style.transform=`translateX(${Math.max(side-pos,Math.min(0,innerWidth-side-pos))}px)`
  }
  let tip=''
  if(!walking.walked&&age<18)tip=movement()
  else if(!walking.turned&&age<15)tip=coarse&&!input.locked()?'Drag to look around':'Move the mouse to look around'
  if(nearby&&!current&&!end&&!pending){
    tip=coarse&&!input.locked()?'Tap Remember':'Press Space to remember'
    if(p!==goal)tip=label+' · '+tip
  }
  else if(!tip&&!busy&&!end&&age<42)tip=coarse&&!input.locked()?'Follow the footprints · Tap the map for help':'Follow the footprints · M for map'
  if(nearby&&busy&&current)tip=''
  hint.textContent=tip
}
function showMap(){
  if(mode()!=='walk')return
  input.release()
  audio?.pause()
  state('map')
  chart($('plan'),view,stage,seen)
  $('destination').textContent=route[stage][0]
  $('guide').textContent=[
    'Start by the bus stop. Tap Remember at a marked place to stay in the memory as the story unfolds. Hold it anywhere else to look back.',
    'Follow the little footprints to the school. Walk close along the railings to hear the bars sing.',
    'Cross the road to the red striped awning. We used to spend our pocket money there.',
    'Follow the main street north to the bird on the fountain.',
    'Turn west at the square. You’ll find the swings beyond the cinema.',
    'Walk through the open gate, then in the front door of the house. The kitchen is inside.',
    'Leni lived one house west. Go to her front step.',
    'The willow stands by the lake, just west of the pier.',
    'Walk out along the pier to finish, or stay as long as you like.'
  ][stage]
  pause.querySelector('.keys').textContent=movement()+(coarse&&!input.locked()?' · Hold the circle to remember.':' · Shift to run · Hold Space or toggle E to remember · V for sound.')+' Small dots mark other memories.'
  pause.showModal()
}
function resume(event){
  if(mode()!=='map')return
  pause.close()
  $('map').blur()
  state('walk')
  input.capture(event)
  audio?.resume()
  last=performance.now()
}
pause.oncancel=e=>{e.preventDefault();resume()}
$('map').onclick=showMap
$('resume').onclick=resume
$('exit').onclick=home
$('credits').onclick=()=>$('about').showModal()
$('finish').onclick=finish
mute.onclick=()=>{
  muted=!muted
  audio?.mute(muted)
  mute.setAttribute('aria-pressed',String(!muted))
  mute.blur()
}
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){
    if(mode()==='walk')showMap()
    else if(mode()==='end')audio?.pause()
  }else if(mode()==='end')audio?.resume()
})
document.addEventListener('keydown',e=>{
  if(e.code==='KeyM'&&mode()==='map'&&!e.repeat){e.preventDefault();e.stopImmediatePropagation();resume()}
  if(e.code==='Enter'&&mode()==='title'&&!document.querySelector('dialog[open]')&&e.target===document.body)start.click()
},true)
function home(){
  input.reset()
  audio?.dispose()
  audio=null
  pause.close()
  caption()
  start.firstElementChild.textContent=played?'Walk again':'Return to the valley'
  state('title')
}
start.onclick=event=>{
  if(mode()!=='title')return
  start.blur()
  input.reset();seen.clear()
  pending=null
  lingering=wasRemembering=false
  stage=memory=age=weight=cooldown=0
  hint.textContent=movement()
  $('finish').hidden=true
  target.hidden=true
  Object.assign(view,{x:0,y:1.59,z:52,pitch:.025,yaw:-.39})
  try{
    audio=soundtrack()
    audio.mute(muted)
    audio.resume()
  }catch(e){console.warn('Audio unavailable',e)}
  vibrate(13)
  say(arrival)
  state('walk')
  input.capture(event)
  last=performance.now()
}
function finish(){
  if(mode()!=='walk'||stage!==route.length-1||!near(route[stage])||lines.length)return
  state('end')
  input.release()
  played=true
  caption()
  endingStart={...view,time:clock,position:0}
  audio?.finish()
  vibrate([13,110,7])
}
function ending(){
  const elapsed=clock-endingStart.time
  const t=Math.max(endingStart.position,audio?.elapsed()||0,elapsed-(audio?1:0))
  endingStart.position=t
  const line=goodbye.find(([a,b])=>t>=a&&t<b)
  if(line)caption(line[2],Math.min((t-line[0])/.6,(line[1]-t)/.55))
  else caption()
  const yaw=Math.atan2(Math.sin(endingStart.yaw),Math.cos(endingStart.yaw))
  const v={...endingStart}
  const still=steady.checked
  if(!still){
    v.pitch=blend(v.pitch,.065,t/5)
    v.yaw=blend(yaw,.23,t/7.5)
  }
  let fade=ease((t-8.75)/3)
  let past=memory*(1-ease(t/3))
  if(t>=11.75){
    Object.assign(v,{x:0,y:still?1.5:1.23+Math.sin(t*.69)*.014,z:still?27:31-(t-12)*.82,pitch:.036,yaw:0})
    past=1
    fade=1-ease((t-11.75)/1.75)+ease((t-21.4)/1.55)
  }
  if(t>=23){
    Object.assign(v,{x:-11.9,y:still?1.59:blend(1.2,1.59,(t-29.37)/12),z:-20.4,pitch:-.18,yaw:still?1.7:1.34+.39*ease((t-23)/12)})
    fade=1-ease((t-23)/1.6)+ease((t-39)/4.58)
    past=1-ease((t-29.37)/7)
  }
  world.draw(clock,v,past,ease((t-31)/11),clamp(fade),still)
  if(t>=54.8)home()
}
function walk(dt){
  const motion=input.move(dt,steady.checked)
  const inside=Math.abs(view.x+12)<4.4&&Math.abs(view.z+21)<4.55
  age+=dt
  const p=location()
  const busy=speak()
  if(pending&&(!near(pending)||pending!==p))pending=null
  if(current&&motion.showMemory&&!wasRemembering)lingering=false
  if(!current&&near(p)&&motion.showMemory&&p[4]!=='last')pending=p
  wasRemembering=motion.showMemory
  if(pending&&!busy&&clock>cooldown){
    enter(pending)
    pending=null
  }
  const desired=motion.showMemory||lingering
  $('remember').setAttribute('aria-pressed',String(desired))
  memory=clamp(memory+(desired?1:-1)*dt*(steady.checked?5:desired?1.22:.86))
  weight=clamp((stage-4)/3)
  audio?.update(dt,motion.speed,view.x,view.z,memory,stage,+inside)
  const pose={...view,y:view.y-(steady.checked?0:.34*ease(memory))}
  const goal=route[stage]
  const path=near(goal)?[[goal[1],goal[2]]]:guide(view,goal)
  world.draw(clock,pose,ease(memory),.23*weight*(1-memory),0,steady.checked,current||near(goal)?null:path)
  directions(p,motion,busy,path)
}
function frame(now){
  const gap=now-last
  last=now
  const dt=Math.max(0,Math.min(.16,gap*.001))
  if(!document.hidden&&mode()!=='map'){
    if(gap<1200){
      performanceDebt=Math.max(0,performanceDebt+(gap>50?1:-.5))
      if(performanceDebt>=14){world.quality();performanceDebt=0}
    }
    clock+=dt
    if(mode()==='walk')walk(dt)
    else if(mode()==='end')ending()
    else{
      const t=steady.checked?0:clock
      world.draw(t,{x:.2,y:1.65,z:29+.48*Math.cos(t*.15),pitch:.082,yaw:-.135+.023*Math.sin(t*.12)},0)
    }
  }
  requestAnimationFrame(frame)
}
function init(){
  try{
    world=build(canvas)
    state('title')
    requestAnimationFrame(frame)
  }catch(error){
    console.error(error)
    $('loading').lastElementChild.textContent='The valley couldn’t load. Try a browser with WebGL 2 enabled.'
  }
}
requestAnimationFrame(init)
