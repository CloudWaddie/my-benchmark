import {roll} from '../../projection/reel.js'
import * as cover from './press.js'
import {shade,transitions} from './optics.js'
import {captions,haptics,shots} from './cut.js'
import {track} from './dynamics.js'
import * as issue from './scenes/issue.js'
import * as salt from './scenes/salt.js'
import * as rooms from './scenes/rooms.js'
import * as strip from './scenes/strip.js'
import * as shop from './scenes/shop.js'
import * as wait from './scenes/wait.js'
import * as divide from './scenes/divide.js'
import * as weight from './scenes/weight.js'

const actors=shots.map(([,id])=>id<5?issue:id<10?salt:id<15?rooms:id<19?strip:id<23?shop:id<27?wait:id<32?divide:weight)
actors.unshift(null)
for(const [id,width] of [[6,.58],[27,.72],[30,.64],[32,.75]]){
  const unit=actors[id]
  actors[id]={release:unit.release,paint(c,id,t,pulse){
    const scale=Math.min(1,innerWidth/innerHeight/width)
    if(scale<1){
      c.fillStyle='#e9e3d6'
      c.fillRect(0,0,1600,1000)
      const h=1000*scale,y=.42*(1000-h)
      c.fillStyle='#191614'
      c.fillRect(0,y-4,1600,4)
      c.fillRect(0,y+h,1600,4)
      for(let x=0;x<1600;x+=29){
        c.fillRect(x,y-17,16,1.5)
        c.fillRect(x,y+h+17,16,1.5)
      }
      c.translate((1-scale)*800,y)
      c.scale(scale,scale)
      c.beginPath()
      c.rect(0,0,1600,1000)
      c.clip()
    }
    unit.paint(c,id,t,pulse)
  }}
}
const scans=[4.98,5.48,286.82,292.24,293.73,302.22,312.71,325.64,337.81,347.26,354.41,
  362.32,365.54,367.18,371.9,372.24,375.9,379.9,382.32,383.23,383.61,384,387.33,390,
  391.33,393,395.33,395.67,398,400.66,403.33,404,407.34,407.67,408,412.66,415.34,416,420,423.34,426,429.33]
const beats=[466,468.26,470.34,472.45,474.39,476.55,478.93,481.04,483.37,485.49,487.54,489.58,492,493.98,495.56,496.88]
const marks=[]
function gesture({x,y},down){
  marks.push([x,y,down,performance.now()])
}
function overlay(c,t,w,h,levels){
  if(t>537.4)return
  const now=performance.now()
  c.save()
  if(t<268||t>282&&t<430){
    const feed=t<204?12:t<268?32+(t-204)**2*.11:27
    c.fillStyle='#242117'
    c.globalAlpha=.36
    for(let y=t*feed%23;y<h;y+=23){
      for(const x of [5,w-9])c.fillRect(x,y,4,6)
    }
    c.fillStyle='#ff3d0d'
    c.globalAlpha=.85
    c.fillRect(4,h*.58,6,4+levels[1]*36)
    c.fillRect(w-10,h*.58,6,4+levels[1]*36)
  }
  for(const at of scans){
    const u=(t-at)/.38
    if(u<0||u>1)continue
    c.fillStyle='#ff3500'
    c.globalAlpha=.78*(1-u)
    c.fillRect(0,(.33+u*.26)*h,w,1.1)
    c.fillRect(w*.84,h*.074,w*.13,5)
  }
  for(const at of beats){
    const u=(t-at)/1.01
    if(u<0||u>1)continue
    c.strokeStyle='#ff4b0b'
    c.globalAlpha=.56*(1-u)**2
    c.lineWidth=1.5+3*levels[0]
    for(const k of [-1,1]){
      c.beginPath()
      c.arc(w*(.5+k*.15*(1-u)),h*.45,h*(.17+u*.52),0,2*Math.PI)
      c.stroke()
    }
  }
  while(marks.length&&marks[0][3]<now-1300)marks.shift()
  for(const [x,y,down,stamp] of marks){
    const u=(now-stamp)/1300
    c.globalAlpha=(1-u)**2
    c.fillStyle=down?'#f8edd6':'#ff4b0b'
    c.beginPath()
    c.arc(w*x,h*y+(down?-26:19)*u,(down?12:3)+u*6,0,2*Math.PI)
    c.fill()
  }
  c.restore()
}
function camera(id,u,aspect){
  const lift=id%2?1-u:u
  return [.5+.015*(u-.5),.49+.015*Math.sin(u*3.14),1.006+lift*(aspect<1?.022:.067)]
}
roll({title:'The Long Queue',duration:540,shots,actors,cover,shade,transitions,track,captions,captionFade:[.12,.1],haptics,gesture,overlay,camera})
