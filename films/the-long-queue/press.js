import {pointer} from '../../projection/transport.js'

const panel=document.querySelector('#cover'),c=panel.getContext('2d',{alpha:false})
const {sin,cos,PI}=Math
const black='#191612',red='#fc4319'
let paper,tiles=[],w,h,mobile,dx=0,dy=0
function surface(w,h){
  const s=document.createElement('canvas')
  s.width=w;s.height=h
  return s.getContext('2d')
}
function slip(num){
  const a=surface(720,660)
  const stock=a.createLinearGradient(0,0,710,170)
  stock.addColorStop(0,'#e6ddc8');stock.addColorStop(.4,'#fff9e9');stock.addColorStop(1,'#f4ecd8')
  a.fillStyle=stock
  a.fillRect(0,0,720,660)
  a.fillStyle=black
  a.textAlign='center'
  a.font='400 29px Plex,monospace'
  a.fillText('P L E A S E   W A I T',360,91)
  a.fillRect(86,124,548,4)
  a.fillRect(86,426,548,4)
  a.font='700 281px Grotesk,sans-serif'
  a.fillText(String(num),353,374,556)
  a.fillStyle=red
  if(num===812){
    a.beginPath()
    a.arc(622,67,21,0,PI*2)
    a.fill()
  }
  a.fillStyle=black
  for(let x=87;x<631;){
    let width=3+Math.floor(4*(.5+.5*sin(x*29)))*2
    a.fillRect(x,461,width,65)
    x+=width+(x%4===0?5:3)
  }
  a.font='400 24px Plex,monospace'
  a.fillText('Nº 0'+num+'     07    18:05    FRI',360,573)
  for(let x=24;x<700;x+=23)a.fillRect(x,658,13,2)
  a.globalCompositeOperation='destination-out'
  for(let x of [0,720])for(let y of [0,660]){
    a.beginPath();a.arc(x,y,41,0,PI*2);a.fill()
  }
  return a.canvas
}
export function resize(){
  w=innerWidth;h=innerHeight;mobile=w/h<.9
  const dpr=Math.min(2,devicePixelRatio,Math.sqrt(2380000/(w*h)))
  panel.width=w*dpr;panel.height=h*dpr
  c.setTransform(dpr,0,0,dpr,0,0)
}
export function release(){
  if(!paper)return
  tiles=[];paper=null;panel.width=panel.height=1
}
document.fonts.ready.then(()=>tiles=[])
function grain(){
  const a=surface(277,277),p=a.getImageData(0,0,277,277)
  for(let i=0;i<p.data.length;i+=4){
    const k=Math.random()
    p.data[i]=p.data[i+1]=p.data[i+2]=k<.52?0:255
    p.data[i+3]=Math.abs(k-.5)*39
  }
  a.putImageData(p,0,0)
  return c.createPattern(a.canvas,'repeat')
}
function roll(t,index,x,y,rot,size,curl,facing,shadow){
  c.save()
  c.translate(x,y)
  c.rotate(rot)
  c.scale(size/720,size/720)
  const n=165
  for(let i=0;i<n;i++){
    const u=i/n,v=2*u-1
    const ax=sin(u*PI),sx=1+.06*cos(PI*u)*curl
    const line=(u-.5)*660*facing+curl*46*sin(2*PI*u)
    const slope=(.15*v+.021*sin(t))*curl
    const rise=4*facing+curl*1.75*cos(2*PI*u)
    const x0=-360*sx+curl*(83*ax-48)
    const y0=line-slope*360
    const light=Math.max(0,Math.min(.85,shadow+curl*(.22*v-.11*ax)+.15*curl*curl*(1-ax)))
    c.save()
    c.transform(sx,slope,0,1,x0,y0)
    c.drawImage(tiles[index],0,i*4,720,4,0,0,720,rise+2.7)
    c.fillStyle=`rgba(44,18,4,${light})`
    const cut=Math.max(0,41-4*Math.min(i,n-i-1))
    c.fillRect(cut,0,720-cut*2,rise+.45)
    c.restore()
  }
  c.restore()
}
export function draw(t){
  if(!paper){resize();paper=grain()}
  if(!tiles.length)tiles=Array.from({length:7},(_,i)=>slip(809+i))
  c.fillStyle='#ff5122';c.fillRect(0,0,w,h)
  dx+=(pointer.x-.5-dx)*.06;dy+=(pointer.y-.5-dy)*.06
  const s=mobile?Math.min(w*.54,h*.28):Math.min(w*.31,h*.52)
  c.save()
  c.translate(mobile?w*.57:w*.774,mobile?h*.245:h*.51)
  c.scale(s,s)
  c.rotate((mobile?1.05:.41)+.043*sin(t*.55)+dx*.15)
  c.translate(.039*sin(t*.74)+dx*.097,.033*sin(t*.59)+dy*.085)
  const a=.042*cos(.94*t)
  roll(t,6,.57,-1.99,.21,1.03,.5,1,.15)
  roll(t,5,.32,-1.27+a,-.08,.95,-.5,.88,.35)
  roll(t,4,.102,-.702,.12,1,.66,.71,.23)
  roll(t,0,-.67,2.14,-.36,1.15,-.5,1,.2)
  roll(t,1,-.332,1.32-a,.56,.93,-.51,1,.32)
  roll(t,2,-.105,.675,.26,1.05,-.51,.68,.14)
  roll(t,3,0,0,-.065+a,1.08,.73+.13*sin(.64*t),1.02,.036)
  c.restore()
  c.fillStyle=paper;c.fillRect(0,0,w,h)
}
