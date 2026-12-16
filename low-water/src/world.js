import * as T from 'three'
import {sky} from './sky.js'
import {ground} from './ground.js'
import {town} from './valley.js'
import {daylight} from './light.js'
import {lens} from './lens.js'
import {children} from './children.js'
import {lake} from './lake.js'
import {flock} from './flock.js'
import {trail} from './trail.js'

export function build(canvas){
  const renderer=new T.WebGLRenderer({canvas,alpha:false,antialias:false,powerPreference:'high-performance'})
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(67,1,.066,450)
  camera.rotation.order='YXZ'
  scene.fog=new T.FogExp2(0x9ca8aa,.017)
  const terrain=ground(),atmosphere=sky()
  const landscape=[terrain,atmosphere,lake(),flock()]
  const runners=children()
  const prints=trail()
  scene.add(prints.mesh)
  scene.add(runners.group)
  let raceAt=-10,race
  function chase(stage,time){
    raceAt=time
    race=[[3.48,46.2,.49],[-13.6,32,-Math.PI/2],[3.8,25.5,.22]][stage]
  }
  for(const thing of landscape)scene.add(thing.group||thing.mesh)
  const light=daylight(renderer,terrain,scene)
  const post=lens(renderer)
  const eras=[]
  for(const era of [0,1]){
    const houses=town(light.material,era)
    light.bake(houses,era)
    eras.push(houses)
  }
  const touch=matchMedia('(pointer: coarse)').matches
  let scale=1
  function resize(){
    const aspect=innerWidth/innerHeight
    const factor=Math.min(devicePixelRatio,Math.sqrt((touch?870000:1650000)/(innerWidth*innerHeight)))*scale
    post.resize(Math.round(innerWidth*factor),Math.round(innerHeight*factor))
    camera.aspect=aspect
    camera.fov=aspect<.87?79:67
    camera.updateProjectionMatrix()
  }
  resize()
  addEventListener('resize',resize)
  function quality(){
    if(scale>.6){scale*=.8;resize()}
  }
  function draw(time,view,memory,ending=0,fade=0,reduced=false,path=null){
    camera.position.set(view.x,view.y,view.z)
    camera.rotation.set(view.pitch,view.yaw,view.roll||0,'YXZ')
    const elapsed=time-raceAt
    const racing=elapsed<7
    const [x,z,yaw]=racing?race:[-1,27,0]
    runners.group.position.set(x,0,z)
    runners.group.rotation.y=yaw
    runners.update(time,memory,ending,racing?elapsed:null)
    prints.update(view,path,time,1-.64*memory,reduced)
    const running=runners.group.visible
    post.draw(scene,camera,i=>{
      runners.group.visible=running&&!!i
      eras[0].visible=!i;eras[1].visible=!!i
      light.set(i,ending)
      for(const obj of landscape)obj.update(time,i,ending,camera)
    },time,memory,ending,fade,reduced)
  }
  return {draw,camera,quality,chase}
}
