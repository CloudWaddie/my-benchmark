import {pointer,still} from '../../projection/transport.js'

const canvas=document.getElementById('cover')
const ctx=canvas.getContext('2d',{alpha:false})
const {sin,cos,PI,sqrt,min,max}=Math
const tau=2*PI
let w,h,d,x,y,s,tall,seed=64,light,tape,grit
let px=.5,py=.5
const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const specks=Array.from({length:640},()=>[rand(),rand(),rand(),rand(),rand()])
function fill(c,color,x,y,w,h){
  c.fillStyle=color;c.fillRect(x,y,w,h)
}
function circle(c,color,x,y,r){
  c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=color;c.fill()
}
function gradient(c,x,y,x2,y2,...colors) {
  const g=c.createLinearGradient(x,y,x2,y2)
  colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
  return g
}
function haze(c,x,y,r,color,amount){
  const g=c.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,`rgba(${color},${amount})`)
  g.addColorStop(.2,`rgba(${color},${amount*.6})`)
  g.addColorStop(1,`rgba(${color},0)`)
  fill(c,g,x-r,y-r,2*r,2*r)
}
function rect(c,color,x,y,w,h,r=0){
  if(!c.roundRect||!r)return fill(c,color,x,y,w,h)
  c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=color;c.fill()
}
function stroke(c,color,b,d){
  c.lineWidth=b;c.strokeStyle=color;c.stroke(new Path2D(d))
}
function shape(c,color,d){
  c.fillStyle=color;c.fill(new Path2D(d))
}
function layer(w,h){
  const a=document.createElement('canvas')
  a.width=w;a.height=h
  return a
}
function texture(c,w,h,strong){
  const p=c.createImageData(w,h)
  const buf=new Uint32Array(p.data.buffer)
  for(let i=0;i<buf.length;i++){
    const v=rand()-.51
    buf[i]=(Math.abs(v)*strong<<24)|(v>0?0xfffaff:0)
  }
  c.putImageData(p,0,0)
}
function cassette(){
  const a=layer(1350,918)
  const c=a.getContext('2d')
  c.scale(1.5,1.5)
  c.translate(450,294)
  const edge=gradient(c,-420,-250,427,220,'#2a4d56','#03060c','#071a22','#01060a','#182e33','#020709')
  for(let i=32;i>=0;i-=2)rect(c,i%6?edge:'#173238',-404-i*.44,-255+i,808,510,22)
  rect(c,gradient(c,0,-255,0,240,'#96d5cf','#47686b','#17242c','#020710'),-404,-256,808,509,21)
  rect(c,gradient(c,-350,-220,332,286,'#1c3940','#051118','#1d3639','#04080a'),-402,-251,804,500,20)
  for(let i=-394;i<394;i+=3) {
    fill(c,'#000710',i,-228,1.45,457)
    fill(c,'#45606755',i+1.7,-228,.8,457)
  }
  for(let k=0;k<2;k++) {
    rect(c,k?'#071414':'#41605e',-376,-224+k*2,752,365,19)
    rect(c,k?'#02080a':'#53706a',-368,-217+k*2,736,352,15)
  }
  const stock=gradient(c,-300,-238,300,135,'#fbefd0','#c8d4bb','#e4d8ab','#aab8a5')
  rect(c,stock,-360,-209,720,331,12)
  for(const [dy,height,color] of [[-94,120,'#193338'],[26,10,'#ce3d24'],[36,12,'#ec6840'],[48,11,'#efa342'],[59,6,'#ebe1b8'],[65,18,'#14363c']])fill(c,color,-360,dy,720,height)
  const black='#071a1c'
  rect(c,black,-341,-193,70,77,4)
  c.textAlign='center'
  c.fillStyle='#ecdfba'
  c.font='bold 58px Arial'
  c.fillText('A',-306,-134)
  for(const yy of [-152,-117])fill(c,'#253b3d66',-252,yy,491,1.5)
  c.fillStyle='#1c2c30'
  c.font='bold 51px Arial'
  c.fillText('60',298,-143)
  c.font='bold 13px Arial'
  c.fillText('NORMAL BIAS',298,-122)
  c.font='14px Mono, monospace'
  c.fillText('•   S T E R E O    /    1 2 0  µ s',-195,108)
  c.fillText('I   E   C     I',248,108)
  c.save()
  c.translate(-102,-134);c.rotate(-.045)
  c.font='60px Pen,cursive'
  c.fillStyle='#132233'
  c.fillText('For Nell',0,0)
  stroke(c,'#1a3149',2.5,'M-72 8 Q5 5 148 8')
  c.restore()
  rect(c,'#75938a',-247,-81,494,151,71)
  rect(c,'#010509',-246,-83,492,151,70)
  rect(c,'#1c3338',-235,-74,470,130,61)
  rect(c,'#04070a',-228,-68,456,117,54)
  rect(c,gradient(c,0,-44,0,44,'#426864','#183032','#82958c'),-101,-57,202,92,9)
  c.save()
  c.beginPath();c.rect(-100,-57,200,92);c.clip()
  for(let i=132;i>55;i-=1)circle(c,i%9?'#160f0c':'#3a2821',-170,-9,i)
  for(let i=89;i>50;i-=2)circle(c,i%7?'#18110e':'#433226',168,-9,i)
  for(let i=-8;i<=8;i++)fill(c,'#d4daba9e',i*11,12,1,i%4?6:14)
  shape(c,'#def5d428','M-91 44L-15-62H78L-10 44Z')
  c.restore()
  for(const x of [-168,168]){
    circle(c,'#020407',x,-9,58)
    circle(c,'#a0aa92',x,-9,50)
    circle(c,'#1c3432',x,-9,48)
    circle(c,'#e9deba',x,-9,44)
    circle(c,'#040c0f',x,-9,37)
  }
  shape(c,'#020407','M-283 247L-249 149Q-245 143-233 143H232Q246 143 249 151L282 249Z')
  shape(c,edge,'M-277 249L-246 152H244L276 249Z')
  stroke(c,'#608183',2.2,'M-277 247L-245 151H243')
  for(let i=0;i<27;i++)fill(c,i%3?'#020704':'#86999455',-236-i*1.21,158+i*3.4,473+i*2.42,1.2)
  for(const [sx,sy] of [[-376,224],[-376,-227],[375,-227],[375,224],[0,176]]){
    circle(c,'#010307',sx,sy,18)
    circle(c,gradient(c,sx-10,sy-10,sx+10,sy+10,'#f6eecb','#40514d','#192d33','#95b2ae'),sx,sy,12)
    c.save();c.translate(sx,sy);c.rotate(rand()*2)
    fill(c,'#020508',-7,-1.8,14,3.6);fill(c,'#020508',-1.8,-7,3.6,14);c.restore()
  }
  for(const xx of [-177,-94,94,177]){
    circle(c,'#344144',xx,211,22)
    circle(c,'#020405',xx,209,19)
    circle(c,'#122326',xx,205,12)
  }
  for(let i=0;i<550;i++){
    const x=rand()*780-390,y=rand()*480-240
    fill(c,rand()<.5?'#ede2bc33':'#0506083b',x,y,rand()**6*28+1,rand()*1.4)
  }
  const shine=gradient(c,-167,-248,81,209,'#acf2f529','#ffd7b208','#11141000','#01040844')
  rect(c,shine,-400,-249,800,498,18)
  return a
}

function water(){
  const c=light.getContext('2d')
  c.scale(d,d)
  const sx=tall?.68*w:.76*w
  fill(c,gradient(c,0,0,0,h,'#103639','#04222b','#02161e','#000407'),0,0,w,h)
  haze(c,sx,0,h*.98,'38,179,178',.65)
  haze(c,sx,-h*.1,h*.52,'222,249,214',.67)
  for(let i=0;i<200;i++){
    const start=sx+(rand()-.5)*w*.94,len=h*(.25+rand()*.81)
    const ray=gradient(c,0,0,0,len,'#bdffff','#7bc7c800')
    c.globalAlpha=.012+rand()*.034
    c.fillStyle=ray
    c.beginPath();c.moveTo(start,0);c.lineTo(start+w*.012*rand(),0)
    c.lineTo(start+len*((start-sx)/w-.18),len);c.lineTo(start+len*((start-sx)/w-.21-rand()*.08),len);c.fill()
  }
  c.globalAlpha=1
  for(let i=0;i<3800;i++){
    const a=rand()*w,b=Math.pow(rand(),2)*h*.135
    c.globalAlpha=rand()*.24*(1-b/(h*.135))
    fill(c,rand()<.55?'#c4f4de':'#00171c',a,b+3*sin(a*.024+b*.4),rand()**2*57,.6+rand()*2)
  }
  c.globalAlpha=1
  if(!tall)fill(c,gradient(c,0,0,w,0,'#000509eb','#000a12b0','#01142324','#00000000'),0,0,w,h)
  else fill(c,gradient(c,0,0,0,h,'#000b11b8','#00070e70','#00171a00','#030a0f88'),0,0,w,h)
}

export function resizeSea(){
  w=innerWidth;h=innerHeight
  d=min(devicePixelRatio,2,sqrt(2300000/(w*h)))
  canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)
  tall=w/h<=.9
  x=w*(tall?.5:.733)
  y=h*(tall?.586:.5)
  s=tall?min(w*.00081,h*.00051):min(w*.00046,h*.00078)
  seed=901
  light=layer(canvas.width,canvas.height);water()
  grit=layer(canvas.width,canvas.height)
  texture(grit.getContext('2d'),canvas.width,canvas.height,43)
  tape=cassette()
}
document.fonts.load('60px Pen').then(()=>{tape=cassette()})
function ribbon(t,back){
  const points=back?
    [[212,254],[405,398],[693,198],[585,-217],[307,-532],[-110,-475],[-317,-324],[-238,-162],[67,-198],[212,-465],[470,-688],[1060,-1250]]:
    [[-186,246],[-378,386],[-511,314],[-458,116],[-559,-7],[-646,174],[-602,480],[-393,535],[-106,413],[71,469],[-45,647],[-331,708],[-421,1050]]
  let previous
  for(let i=0;i<points.length-1;i++){
    for(let j=0;j<39;j++){
      const u=j/39,f=i+u
      const coord=k=>{
        const a=points[max(0,i-1)][k],b=points[i][k],m=points[i+1][k],n=points[min(points.length-1,i+2)][k]
        return b+.5*u*(m-a+u*(2*a-5*b+4*m-n+u*(3*b-3*m+n-a)))
      }
      const cx=coord(0)+min(1,f)*48*sin(t*.65+f*1.13)
      const cy=coord(1)+min(1,f)*44*sin(t*.42+f*1.37)
      const angle=f*1.38+.28*sin(.75*t+f)
      const dx=17*sin(angle),dy=15*cos(angle*.62)
      const p=[cx-dx,cy-dy,cx+dx,cy+dy]
      if(previous){
        const v=(.5+.5*sin(f*2.57+t*.35))**7
        ctx.beginPath();ctx.moveTo(previous[0],previous[1]);ctx.lineTo(previous[2],previous[3]);ctx.lineTo(p[2],p[3]);ctx.lineTo(p[0],p[1]);ctx.closePath()
        ctx.fillStyle=`rgb(${16+87*v},${10+64*v},${8+42*v})`
        ctx.fill();ctx.strokeStyle=ctx.fillStyle;ctx.lineWidth=2;ctx.stroke()
        ctx.beginPath();ctx.moveTo(previous[0],previous[1]);ctx.lineTo(p[0],p[1])
        ctx.lineWidth=1.65
        ctx.strokeStyle=`rgba(226,194,153,${.2+v*.68})`;ctx.stroke()
      }
      previous=p
    }
  }
}
export function sea(t){
  if(!light)resizeSea()
  if(!still){px+=(pointer.x-px)*.048;py+=(pointer.y-py)*.048}
  ctx.drawImage(light,0,0)
  ctx.save();ctx.scale(d,d)
  for(let i=0;i<26;i++){
    const z=sin(i*17+t*.68)*.5+.5
    haze(ctx,x+w*.23*sin(41*i+.1*t),z*h*.91,h*.09,'120,225,216',.024)
  }
  ctx.save()
  ctx.translate(x+(px-.5)*26+s*14*cos(t*.45),y+(py-.5)*18+s*21*sin(t*.74))
  ctx.scale(s,s);ctx.rotate(-.285+.034*sin(t*.46)+(px-.5)*.084)
  ribbon(t,true)
  ctx.transform(1,.043,.09,.944,0,0)
  ctx.shadowBlur=50*s*d;ctx.shadowOffsetY=40*s*d;ctx.shadowColor='#00080dc7'
  ctx.drawImage(tape,-450,-294,900,612)
  ctx.shadowColor='transparent'
  for(const sx of [-168,168]){
    ctx.save()
    ctx.translate(sx,-9)
    ctx.rotate(.37*t)
    for(let j=0;j<6;j++){
      ctx.rotate(PI/3)
      fill(ctx,'#dedab7',-5,26,10,13)
    }
    ctx.restore()
  }
  ribbon(t,false)
  ctx.restore()
  for(const [u,v,k,f,a] of specks){
    let cx=u*w+sin(1.5+t*.51+f*119)*16,cy=((v-t*(.006+.018*k))%1+1)%1*h
    const r=.43+a**14*min(w,h)*.008
    const dc=Math.hypot(cx-px*w,cy-py*h)
    if(!still&&dc<80){cx+=(cx-px*w)*(1-dc/80);cy+=(cy-py*h)*(1-dc/80)}
    ctx.globalAlpha=(.12+.56*k)*(.67+.32*sin(f*17+t*.86))
    if(a>.93){
      ctx.beginPath();ctx.arc(cx,cy,r,0,tau)
      ctx.strokeStyle='#bdedef8a';ctx.lineWidth=.72;ctx.stroke()
      circle(ctx,'#d8fffc',cx-.25*r,cy-.65*r,r*.23)
    }else circle(ctx,'#bbf4f6',cx,cy,r)
  }
  ctx.restore()
  ctx.drawImage(grit,0,0)
}
export function freeSea(){light=tape=grit=null}
