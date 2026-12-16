import {roll} from '../../projection/reel.js'
import {sea,resizeSea,freeSea} from './sea.js'
import {shade,transitions} from './optics.js'
import {captions,haptics,shots} from './cut.js'
import {track} from './dynamics.js'
import * as record from './scenes/record.js'
import * as heat from './scenes/heat.js'
import * as duet from './scenes/duet.js'
import * as misplay from './scenes/misplay.js'
import * as fugue from './scenes/fugue.js'
import * as fight from './scenes/fight.js'
import * as lido from './scenes/lido.js'
import * as deep from './scenes/deep.js'
import * as flight from './scenes/flight.js'
import * as autumn from './scenes/autumn.js'
import * as archive from './scenes/archive.js'
import * as perfect from './scenes/perfect.js'
import * as double from './scenes/double.js'
import * as concert from './scenes/concert.js'
import * as alone from './scenes/alone.js'

const actors=[null,record,record,record,heat,heat,heat,heat,duet,duet,duet,duet,
  misplay,misplay,misplay,misplay,fugue,fugue,fugue,fugue,fight,fight,fight,fight,
  lido,lido,lido,lido,deep,deep,deep,flight,flight,flight,autumn,autumn,autumn,autumn,
  archive,archive,archive,archive,perfect,perfect,perfect,double,double,double,concert,
  concert,concert,alone,alone,record]
const particles=Array.from({length:136},()=>[Math.random(),Math.random(),Math.random(),Math.random()])
const wakes=[]
function gesture({x,y},strong){
  wakes.push([x,y,performance.now(),strong])
}
function overlay(c,t,w,h,sound){
  if(t>526.2)return
  const wet=t>=224&&t<316
  const fire=(t>149&&t<190)||(t>460&&t<504)
  c.save()
  c.globalCompositeOperation='lighter'
  c.fillStyle=fire?'#ff984a':wet?'#a5f1ff':'#ffe8bf'
  const now=performance.now()
  for(const [u,v,k,z] of particles){
    const x=w*((u+.016*t*k)%1)+sin(1.2*t+z*34)*18
    const y=h*(1-(v+t*(wet?.055:.012)*(1+k))%1)
    c.globalAlpha=(.07+.27*k)*(.55+.45*sin(t*2+z*90))
    if(fire) {
      c.fillRect(x,y,2,2+k*sound[0]*12)
    }else{
      c.beginPath()
      c.arc(x,y,.5+z**4*(wet?4:1.35),0,2*Math.PI)
      c.fill()
    }
  }
  while(wakes.length&&now-wakes[0][2]>1520)wakes.shift()
  for(const [u,v,born,strong] of wakes){
    const q=(now-born)/1520
    c.globalAlpha=(1-q)**2*(strong?.65:.29)
    c.lineWidth=1+2*(1-q)
    c.strokeStyle=wet?'#d3ffff':'#ffe1ac'
    c.beginPath()
    c.ellipse(u*w,v*h,4+q*169,3+q*96,-.24,0,2*Math.PI)
    c.stroke()
  }
  c.restore()
}
const {sin}=Math
function camera(id,u,aspect){
  const zoom=[1,8,10,19,25,28,32,33,36,41,46,49,50,52].includes(id)?1-u:u
  const drift=(id%2?1:-1)*(u-.5)
  return [.5+.015*drift,.50+.014*sin(u*Math.PI*2),1.018+zoom*(aspect<1?.04:.093)]
}
roll({title:'One More Take',duration:528,shots,actors,captions,haptics,track,shade,transitions,
  camera,gesture,overlay,cover:{draw:sea,resize:resizeSea,release:freeSea},
  timeOf:(id,t)=>id===7?t*4.55/8.82:t})
