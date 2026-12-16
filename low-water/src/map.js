import {obstacles} from './valley.js'
import {route,traces} from './story.js'
import {guide} from './path.js'

export function chart(canvas,view,stage,seen){
  const c=canvas.getContext('2d')
  c.save()
  c.fillStyle='#17252b';c.fillRect(0,0,840,780)
  c.translate(420,408)
  c.scale(5,5)
  c.fillStyle='#2b4650'
  c.fillRect(-84,-82,168,18)
  c.strokeStyle='#688087';c.lineWidth=.24
  for(let y=-79;y< -65;y+=3.5){
    c.beginPath()
    for(let x=-84;x<85;x++)c.lineTo(x,y+.33*Math.sin(x*.54+y))
    c.stroke()
  }
  c.fillStyle='#354348'
  for(const x of [-34,0,34]){
    c.fillRect(x-2.87,-64,5.74,140)
    c.fillRect(-85,x-2.87,170,5.74)
  }
  c.fillRect(-9,-9,18,18)
  c.fillStyle='#8a8777'
  c.fillRect(-1.76,-77,3.52,14)
  for(const [x,r,z,b,name] of obstacles){
    c.fillStyle=name==='wild'?'#606452':'#6c7370'
    c.fillRect(x,z,r-x,b-z)
  }
  c.textBaseline='middle';c.textAlign='center'
  c.fillStyle='#cfcbbb';c.font='4px Chart'
  c.fillText('N',-74,-74)
  for(const p of [...traces,...route]){
    const [,x,z]=p
    c.fillStyle=seen.has(p)?'#aba48b66':'#e0cda3'
    c.beginPath();c.arc(x,z,1.1,0,Math.PI*2);c.fill()
  }
  const [label,x,z]=route[stage]
  c.fillStyle=c.strokeStyle='#ffad71'
  c.lineWidth=.54;c.setLineDash([1.4,1.4])
  c.beginPath();c.moveTo(view.x,view.z)
  for(const [u,v] of guide(view,route[stage]))c.lineTo(u,v)
  c.stroke()
  c.setLineDash([])
  c.beginPath();c.arc(x,z,3.6,0,Math.PI*2);c.stroke()
  const y=z< -64?z+10:z-8
  c.font='5px Chart'
  const width=c.measureText(label).width+4
  c.fillStyle='#0a1115';c.fillRect(x-width/2,y-3.9,width,7.8)
  c.fillStyle='#ffbc82';c.fillText(label,x,y)
  c.translate(view.x,view.z);c.rotate(-view.yaw)
  c.fillStyle='#fff9ed';c.strokeStyle='#0b171d'
  c.beginPath();c.moveTo(0,-4.3);c.lineTo(-2.6,2.7);c.lineTo(0,1.34);c.lineTo(2.6,2.7);c.closePath()
  c.fill();c.stroke();c.restore()
}
