import {start,still,pointer} from './transport.js'
import {projector} from './develop.js'

const clamp=v=>Math.min(1,Math.max(0,v))
const black=document.createElement('canvas')
black.width=black.height=1
black.serial=1
black.getContext('2d').fillRect(0,0,1,1)
const empty={image:black,crop:[.5,.5,1,1],shot:[0,0,0]}
const surface=()=>document.createElement('canvas')
const buffers=[surface(),surface()]

export function roll({title,duration,shots,actors,captions,haptics,track,cover,shade,transitions,camera,overlay,gesture,timeOf,captionFade}) {
  const film=projector(shade)
  const dust=document.getElementById('dust')
  const ctx=dust.getContext('2d')
  let w,h,f,scale,prev,prevTime,pressure=0
  let quality=1,budget=0
  const target={x:.5,y:.5}
  function resize(x,y,dpr) {
    w=x;h=y
    scale=Math.min(2,dpr,Math.sqrt(1320000/(w*h)))*quality
    film.size(Math.round(w*scale),Math.round(h*scale))
    dust.width=w*scale;dust.height=h*scale
    ctx.scale(scale,scale)
    f=Math.round(Math.min(1000,Math.max(570,h*scale)))
    if(!document.body.classList.contains('active'))cover.resize()
  }
  function levels(t) {
    let i=t*20,k=Math.floor(i)*3,u=i%1
    return [0,1,2].map(j=>((track[k+j]||0)*(1-u)+(track[k+j+3]||0)*u)/100)
  }
  function sample(n,t) {
    if(n<0)return empty
    const [at,id]=shots[n]
    if(!id)return empty
    const seconds=t-at
    const length=(shots[n+1]?.[0]??duration)-at
    const tick=still?Math.floor(Math.min(3,length*.48)*24):Math.floor(seconds*24)
    const image=buffers[n%2]
    if(image.height!==f){
      image.height=f;image.width=Math.round(1.6*f)
      image.serial=null
    }
    const serial=n*10000+tick
    if(serial!==image.serial) {
      const actor=actors[id]
      if(actor!==prev){
        prev?.release?.()
        prev=actor
      }
      const c=image.getContext('2d',{alpha:false})
      c.save()
      c.scale(image.width/1600,image.height/1000)
      const local=timeOf?timeOf(id,tick/24):tick/24
      actor.paint(c,id,local,levels(at+tick/24)[0])
      c.restore()
      image.serial=serial
    }
    const u=still?.5:clamp(seconds/length)
    const [x,y,z]=camera(id,u,w/h)
    const sw=Math.min(1,w/h/1.6)/z,sh=Math.min(1,1.6*h/w)/z
    const cx=Math.max(sw*.5,Math.min(1-sw*.5,x+(target.x-.5)*.022))
    const cy=Math.max(sh*.5,Math.min(1-sh*.5,y+(target.y-.5)*.015))
    return {image,crop:[cx,cy,sw,sh],shot:[id,at,length]}
  }
  function draw(t){
    const now=performance.now()
    if(quality===1&&prevTime&&now-prevTime<200){
      budget=Math.max(0,budget+(now-prevTime>59?1:-.59))
      if(budget>21){quality=.72;resize(w,h,devicePixelRatio)}
    }
    prevTime=now
    if(t>1)cover.release()
    let n=shots.length-1
    while(n>0&&shots[n][0]>t)n--
    const [at,,type,len]=shots[n]
    const amount=len?clamp((t-at)/len):1
    const transition=transitions.indexOf(type)
    const sound=levels(t)
    const moving=!still && now-pointer.moved<1800
    pressure+=((moving?(pointer.down?1:.53):0)-pressure)*.15
    target.x+=((moving?pointer.x:.5)-target.x)*.12
    target.y+=((moving?pointer.y:.5)-target.y)*.12
    const previous=amount<1?sample(n-1,at):null
    const next=sample(n,t)
    film.expose(previous||next,next,{amount,time:t,motion:+!still,transition,sound,hand:[target.x,target.y],press:pressure})
    ctx.clearRect(0,0,w,h)
    if(!still)overlay(ctx,t,w,h,sound)
  }
  start({title,duration,draw,resize,poster:cover.draw,captions,haptics,gesture,captionFade})
}
