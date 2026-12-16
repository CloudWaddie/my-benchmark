const {sin,cos,PI,abs,pow,min,max,floor,atan2,hypot}=Math, tau=PI*2
const rand=n=>{const a=sin(n*128.33+74.63)*17894.263;return a-floor(a)}
const mix=(a,b,f)=>a+(b-a)*f
const mod=(v,m)=>v-m*floor(v/m)
const sat=v=>max(0,min(1,v))
const smooth=(a,b,v)=>{let u=sat((v-a)/(b-a));return u*u*(3-2*u)}
let g,plate,scene,T
export function release(){plate=null}
function grad(q,stops){
  stops.forEach((s,i)=>Array.isArray(s)?q.addColorStop(...s):q.addColorStop(i/(stops.length-1),s))
  return q
}
const lin=(x,y,u,v,...z)=>grad(g.createLinearGradient(x,y,u,v),z)
const rad=(x,y,r,...z)=>grad(g.createRadialGradient(x,y,0,x,y,r),z)
function rect(x,y,w,h,f){g.fillStyle=f;g.fillRect(x,y,w,h)}
function path(d,f,s,w=1){
  const p=new Path2D(d)
  if(f){g.fillStyle=f;g.fill(p)}
  if(s){g.strokeStyle=s;g.lineWidth=w;g.stroke(p)}
}
function dot(x,y,r,f,h=r,a=0){
  g.beginPath();g.ellipse(x,y,r,h,a,0,tau);g.fillStyle=f;g.fill()
}
function line(x,y,u,v,c,w=1){
  g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.lineWidth=w;g.strokeStyle=c;g.stroke()
}
function at(x,y,a=0,s=1,w=s){
  g.save();g.translate(x,y);if(a)g.rotate(a);g.scale(s,w)
}
const end=()=>g.restore()
function poly(p,f,s,w=1){
  g.beginPath();g.moveTo(p[0],p[1])
  for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1])
  if(f){g.closePath();g.fillStyle=f;g.fill()}
  if(s){g.lineWidth=w;g.strokeStyle=s;g.stroke()}
}
const ivory='#fff6d4',ink='#040c17',gold='#ffd990',ice='#abf4e0'

function build(c,id){
  const w=1800,h=1160
  const below=id===28,well=id===29,x=below?767:well?785:1110,y=below?347:well?-95:-8
  if(well){
    g.save()
    g.translate(3+43*sin(.31*T),1+32*(1+cos(.43*T)))
  }else{
    if(typeof OffscreenCanvas!=='undefined')plate=new OffscreenCanvas(w,h)
    else{plate=document.createElement('canvas');plate.width=w;plate.height=h}
    g=plate.getContext('2d')
    g.translate(100,80)
    scene=id
  }
  rect(-100,-80,w,h,lin(0,0,0,1070,'#062644','#021633','#010716'))
  at(x,y,0,1,below?.69:well?1.75:1.05)
  rect(-1300,-850,2300,1800,rad(0,0,well?675:1120,...(well?
    ['#d7efc7','#3b9997','#0e5260','#03213c','#010714']:
    ['#fff5c4','#65cdbf','#16879a','#064071','#022443','#010f23'])))
  end()
  g.globalCompositeOperation='lighter'
  for(let i=0;i<(well?54:245);i++){
    const a=(rand(9*i)-.5)*(below?6.28:well?.83:1.94)+(well?.03:.26),
      b=(rand(i+37)*2-1)*(well?100:230),w=rand(7*i)**4*(below?140:68)+3
    at(x+b,y,-a)
    const f=rand(i*19+1)*680+405
    g.globalAlpha=(.01+.09*rand(i+47)**3)*(well?3.12+.74*sin(T*2+i):1)
    poly([-w*.15,0,w*.15,0,w,f,-w,f],lin(0,0,0,f,rand(i+43)<.3?'#fcdb8b':'#69efdf','#00aacf00'))
    end()
  }
  g.globalCompositeOperation='source-over'
  if(!well){
    at(x,y,-.105,1,below?.57:.33)
    for(let j=0;j<6550;j++){
      const a=rand(j+555)*tau,l=rand(j)**.58*1740
      let u=l*cos(a),v=l*sin(a)
      if(v< -820||u< -1250||u>1000)continue
      const glow=sat(1-l/1510),size=rand(j+40)**2*193+10
      g.globalAlpha=(.09+.83*rand(j+34))*max(.06,glow)
      if(!below)g.globalAlpha*=smooth(850,60,abs(v))
      const k=rand(j+20)
      g.fillStyle=k<.47?'#002049':k<.82?'#86efe2':k<.94?'#ffecac':ivory
      g.beginPath()
      const f=(b)=>v+17*sin(u*.012+v*.018+b)+9*cos(v*.045+b*1.52)+5*sin(v*.071+b*3.17)
      g.moveTo(u,f(0))
      for(let k=1;k<13;k++)g.lineTo(u+k*size/12,f(k*size/440)+rand(k+j)*4)
      const z=2+36*rand(j+3)**3
      for(let k=11;k>0;k--)g.lineTo(u+k*size/12,f(k*size/440)+(rand(j-k)*.85+.3)*z*sin(k*PI/12))
      g.fill()
      if(j%6===0){
        g.strokeStyle=k<.4?'#001531':'#ffeeae'
        g.lineWidth=j%4===0?1:2
        g.stroke()
      }
    }
    end()
  }
  for(let i=1;i<(well?600:6700);i++){
    g.globalAlpha=rand(i+15)**3*.34
    const u=rand(i)*w-100,v=rand(i+11)*h-80,d=rand(i+22)**4*2+.5
    rect(u,v,d,d*.7,i%3?ice:ink)
  }
  g.globalAlpha=1
  rect(-100,-80,w,h,rad(800,340,990,'#00101e00','#00091c00','#000613b8'))
  if(well)end()
  g=c
}

function glint(x,y,d,a=0){
  at(x,y,a,d)
  poly([-1.4,0,-.075,-.05,0,-.62,.05,-.045,1.36,0,.06,.065,0,.82,-.06,.07],ivory)
  end()
}
function water(id,t,p){
  const bore=id===29,fast=id===30,v=fast?smooth(1,10,t):0
  if(bore||!plate||scene!==id)build(g,id)
  if(!bore)g.drawImage(plate,-97+43*sin(.31*t),-79+32*(1+cos(.43*t))+64*v)
  const x=fast?1100:bore?799:741,y=fast?50+80*v:bore?-90:334
  g.save()
  g.globalCompositeOperation='lighter'
  for(let j=0;j<25;j++){
    const a=(rand(j)-.5)*(bore?.69:fast?1.9:6.28)+sin(.67*t+j)*.08+(fast?.37:0)
    const u=x+240*(rand(j-31)-.5)
    at(u,y,-a)
    g.globalAlpha=(.026+.014*p+.03*v)*(.32+.68*sin(j+t)**2)
    const w=4+rand(j+8)**3*121
    poly([-4,0,9,0,w,1000,-w,1000],lin(0,0,0,980,j%3?'#b4ffed':'#ffbc55','#30867a00'))
    end()
  }
  if(!bore){
    at(x,y,-.105,1,fast?.36:.57)
    for(let i=0;i<365;i++){
      const a=rand(i)*tau,b=rand(i+82)**.84*1020
      const u=b*cos(a)+19*sin(1.7*t+i),v=b*sin(a)+15*cos(t+i**2)
      const f=sin(t*(2+rand(i+1)*4)+i+u*.014)
      if(f<.05)continue
      g.globalAlpha=f*f*(1-b/1120)*(.52+.32*p)
      let r=3+126*rand(i+77)**3
      g.beginPath();g.moveTo(u-r,v)
      g.quadraticCurveTo(u+.25*r,v+24*f,u+r,v-14)
      g.quadraticCurveTo(u,v+18*f-16,u-r,v)
      g.fillStyle=i%4?'#fcda92':'#c2fff6';g.fill()
      if(i%13===0)glint(u,v,25*f,.04)
    }
    end()
    let h=(fast?335:260)+sin(t)*33
    g.globalAlpha=.51+.25*v+.15*p
    dot(x,y,h,rad(x,y,h,'#fff1af','#ffaa4930','#64ecb500'))
  }
  g.restore()
}
function flotsam(t,id,front){
  const speed=id===30?t*93+7.8*t*t:0
  g.save()
  for(let i=front?380:0;i<(front?440:380);i++){
    const z=rand(i+10)**3+(front?1.45:.07)
    const x=mod(rand(i)*1780-speed*z+32*sin(.82*t+i),1780)-90
    const y=mod(rand(i+16)*1140+(speed*.52-37*t)*z+13*sin(t+i*17),1140)-70
    let d=.45+z*1.4
    g.globalAlpha=(.06+.55*pow(.5+.5*sin(t*2.8+i),4))*(front?.6:1)
    if(front&&i%3===0)dot(x,y,d*5,rad(x,y,d*5,ice,'#60eeff00'))
    else dot(x,y,d,i%4?ice:gold,d*(id===30?.33:.77),-.6)
    if(i%31===0)glint(x,y,d*6,-.65)
  }
  g.restore()
}
function bubble(x,y,r,i){
  if(r<3.5){dot(x,y,r,'#bff8e1a3',r*.71);return}
  at(x,y,sin(i+T*3)*.61,r,r*(.79+.16*cos(i+T*5)))
  dot(0,0,1,rad(-.07,-.04,1.13,[0,'#66e1eb0c'],[.56,'#00244339'],[.77,'#000d28ae'],[.89,'#6bdddeaa'],[1,'#ffffff20']))
  path('M-.89 -.26 Q-.54 -1.2 .46 -.78 Q-.54 -.92 -.89 -.26 M-.71 .58 Q.14 1.04 .86 .3 Q.18 1.45 -.71 .58',ice)
  dot(-.43,-.57,.26,ivory,.096,-.44)
  dot(-.67,-.33,.066,ivory)
  dot(.46,.55,.12,gold,.059,-.71)
  if(i%9===0)glint(-.52,-.56,.83,-.3)
  end()
}
function bubbles(t,front){
  g.save()
  for(let i=0;i<193;i++){
    const side=i%2?1:-1,a=mod(rand(i)+(t*(.14+.09*rand(i+29))),1),k=t*1.32+a*9+side
    const radius=75+425*(1-a),z=sin(k)
    if((z>0)!==front)continue
    const x=797+cos(k)*radius+side*(rand(i+41)-.5)*(160+radius*.52)
    const y=1110-1060*a+23*cos(4*t+i)
    const f=(.74+rand(i+21)**4*8+23*rand(i+71)**13)*(1.5+z)*(1.42-a)
    g.globalAlpha=.94*smooth(.99,.72,a)*smooth(0,.18,a)
    bubble(x,y,f,i)
    if(i%2)bubble(x+f*1.34,y+f*.93,f*.27,i*3)
  }
  g.restore()
}

const skin=['#fce199','#df9673','#984156','#582b42','#2c2340']
const shade=['#71ccd1','#295965','#102c41','#061225','#020c18']
const depth=['#e6d999','#398690','#0e3449','#091a2d','#031323']
const shadow=['#ffd498','#8d7063','#533046','#2d1b39','#091325']
function flesh(r,p){return lin(-r,0,r,0,...p)}
function limbPart(r,s,l,p,calf){
  const f=flesh(r,p)
  g.beginPath()
  g.moveTo(-r,0)
  g.bezierCurveTo(-r,-1.39*r,r,-1.36*r,r,0)
  g.bezierCurveTo(r*(calf?1.33:1.12),.37*l,s*.91,.72*l,s,l)
  g.bezierCurveTo(s,1.01*l+1.26*s,-s,l+1.29*s,-s,l)
  g.bezierCurveTo(-s*.82,l*.68,-r*(calf?1.33:1.08),l*.53,-r,0)
  g.fillStyle=f;g.fill()
  g.beginPath();g.moveTo(-r,0)
  g.bezierCurveTo(-r*(calf?1.33:1.08),l*.53,-s*.82,l*.68,-s,l)
  g.strokeStyle=p[0];g.lineWidth=1.26;g.stroke()
  for(let i=0;i<6;i++){
    const y=mod(T*.65+sin(l*2)+rand(i+7),1),x=-(1-.04*i)*(r*(1-y)+s*y)
    const u=3*cos(T*3+i)+3
    path(`M${x} ${y*l} q${r*.24} ${-u} ${-x*1.48} ${u+2} q${x} ${-u-4} ${x} 2`,i%2?'#cfffe13d':'#bfffe545')
  }
}
function hand(p,spread){
  const f=flesh(10,p)
  path('M-7 -2 C-6 7 -11 9 -10 21 Q-10 25 -6 26 L8 24 Q12 17 9 8 L7 -3 Z',f)
  path('M-7 5 Q-11 11 -17 15 Q-22 22 -18 21 L-11 18 L-6 16',p[1],p[0],.7)
  for(let j=0;j<4;j++){
    const x=-7+j*4.7,k=[18,21,19,14][j]
    at(x,21,(1.8-j)*spread)
    path(`M-2.8 -1 Q-2.5 ${k} -1 ${k} Q1 ${k+1} 1.4 ${k-2} L2.7 0`,p[j===0?1:j===3?3:2],p[j===0?0:2],.6)
    end()
  }
}
function foot(p){
  path('M-10 -3 Q-9 4 -14 12 L-20 29 Q-25 40 -21 47 Q-15 51 -9 50 Q1 46 4 29 Q6 20 11 14 Q14 10 9 -2',flesh(17,p))
  path('M-9 -2 Q-9 4 -14 12 L-20 29 Q-25 40 -21 47',null,p[0],1.1)
  for(let i=0;i<4;i++)dot(-20+i*3.8,47-i*.7,2.6,p[i?2:1],4)
}
function limb(x,y,a,b,d,leg,p,s=1,spread=.081,len=1){
  at(x,y,a,s,s)
  let l=(leg?122:80)*len,h=(leg?110:73)*len
  limbPart(leg?25:16,leg?14:10,l,p,false)
  g.translate(0,l);g.rotate(b-a)
  limbPart(leg?14:10,leg?10:6.8,h,p,true)
  g.translate(0,h);g.rotate(d-b)
  if(leg)foot(p);else hand(p,spread)
  end()
}
function braid(x,y,a,time,len,drift){
  at(x,y,a)
  const n=24
  const shape=i=>[i*len/n,drift*(sin(time*2.93-i*.28)-sin(time*2.93))*i/n+sin(i*.29-time*2)*11*i/n]
  for(let j=0;j<9;j++){
    g.beginPath();g.moveTo(0,0)
    for(let i=0;i<=n;i++){
      const [u,v]=shape(i)
      g.lineTo(u,v+(10+j*2.1)*sin(i*.18+j*.68-time*2)*(1-i*.029))
    }
    g.strokeStyle=j===0?'#ffecb492':'#091220b2';g.lineWidth=j===1?2:.84;g.stroke()
  }
  for(let i=n;i>=0;i--){
    const [u,v]=shape(i),r=13-i*.29,k=i%2?1:-1
    at(u,v+k*r*.13,.62*k+atan2(shape(i+1)[1]-v,len/n),r)
    dot(0,0,1.32,lin(0,-1,0,1,'#42707a','#152232','#050d19',ink),.79)
    path('M-.83 -.5 Q0 -1 1.13 -.32 Q.21 -.87 -.83 -.5',i%3?'#76b9ba':'#ffd594')
    end()
  }
  const [u,v]=shape(n)
  at(u,v,atan2(v-shape(n-1)[1],len/n))
  path('M0 -6 Q23 -13 41 6 Q28 2 19 5 L26 8 Q8 10 0 5',ink)
  for(let i of [-1,1]){
    at(0,0,i*(.87+.53*sin(time*5+i)),1,i)
    path('M0 0 Q14 -12 29 0 Q28 5 24 10 Q18 7 0 0 C12 11 25 7 47 18 L39 23 L39 28 C25 15 12 17 0 4','#ef482f','#ffb063',.9)
    path('M3 1 Q19 -5 23 5 Q21 11 3 1','#922331')
    end()
  }
  dot(0,0,6,'#ef482f',8)
  end();end()
}
function curve(t,pts){
  for(let i=1;i<pts.length;i++)if(t<=pts[i][0]){
    const [a,b]=pts[i-1],[c,d]=pts[i]
    return mix(b,d,smooth(a,c,t))
  }
  return pts[pts.length-1][1]
}
function lookingUp(t){
  const cycle=t*.365+.068*sin(t*2.2),phase=mod(cycle,1),s=tau*cycle
  const lift=smooth(0,9,t),scale=.72+.49*sin(.28*t)+lift*.16
  at(727+116*lift+26*sin(s+.7),586-245*lift+22*cos(s),.65+.37*sin(t*.7)+.105*sin(s),scale)
  braid(11,-128,2.03+.24*sin(t*.96),t,257,24)
  for(const j of [-1,1]){
    const p=mod(phase+j*.014,1)
    at(0,0,0,j,1)
    const a=curve(p,[[0,-.08],[.31,-.065],[.61,-1.04],[.76,-.74],[.98,-.08]])
    const b=curve(p,[[0,-.011],[.34,-.052],[.58,.59],[.7,.49],[.84,-.84],[1,-.011]])
    limb(22,83,a,b,b-.49*sin(s+.65),true,depth,1,.1,.83+.17*cos(s))
    end()
  }
  path('M-56 -42 Q-71 -85 -25 -85 Q-14 -90 -16 -122 L17 -120 Q13 -85 28 -85 Q70 -80 56 -39 L38 21 L-38 21Z',lin(-52,-80,49,-22,'#46a6a8','#071728','#030f21','#328293'))
  path('M-55 -78 L-42 -82 Q-32 -40 0 -38 Q37 -42 42 -83 L52 -79 Q44 -51 52 -23 C35 37 58 42 49 94 Q20 93 10 116 L-10 116 Q-19 96 -49 94 C-61 57 -38 19 -50 -20 Q-43 -61 -55 -78',lin(-52,19,51,26,'#fa7e45','#da3126','#9a142b','#68162a','#42182d','#ed4129'))
  path('M-50 -73 Q-46 -57 -49 -23 C-35 26 -56 45 -46 88 M49 -66 Q43 -46 49 -26 M-41 -80 Q-29 -37 -1 -38 Q38 -44 42 -81',null,'#ff965d',1.7)
  for(let j=0;j<16;j++){
    const y=-16+rand(j)*98,x=sin(j*2+T*3)*9
    path(`M-43 ${y} q${22+x} -7 43 -2 Q-29 ${y-4} -43 ${y+1}`,'#ff996d39')
  }
  for(const j of [-1,1]){
    const p=mod(phase+.019*j,1)
    const a=curve(p,[[0,-3.04],[.15,-2.89],[.34,-1.65],[.59,-.36],[.7,-.25],[.92,-3.01],[1,-3.04]])
    const b=curve(p,[[0,-3.27],[.17,-2.89],[.37,-2.22],[.57,-1.77],[.71,-3.98],[.82,-3.97],[.98,-3.27],[1,-3.27]])
    at(0,0,0,j,1)
    limb(52,-62,a,b,b+.24*sin(s+.14),false,j>0?shade:depth,1,.08-.045*cos(s),.95)
    end()
  }
  at(8*sin(t*2),-137+4*cos(s),-.21*sin(t*1.7),.93)
  dot(0,-6,53,rad(-14,-38,86,'#173249','#050d1c','#070e1c'),56)
  for(let i=0;i<14;i++){
    const x=(rand(i)-.5)*90
    path(`M${x} -34 q${-49+8*cos(i+T)} ${-34-16*sin(T+i)} ${-66+21*cos(i+T*3)} ${-6+18*cos(i)}`,null,i%2?'#0a2333':'#11202f',1.24)
  }
  dot(-45,5,7,'#367279',12);dot(45,5,7,'#163d54',12)
  path('M-43 -16 Q-49 17 -32 34 Q-12 56 2 55 Q19 56 37 30 Q47 10 42 -16 Q3 -39 -43 -16',rad(-17,24,64,'#286272','#133c52','#061729','#030e1e'))
  path('M-47 12 Q-42 -1 -37 -19 L-30 -12 L-17 -14 L-9 -26 L-11 -13 L9 -14 L15 -22 L14 -14 L30 -11 Q31 -18 30 -24 L40 -6 L43 6 Q59 -49 -1 -51 Q-56 -52 -47 12',ink)
  for(let j of [-1,1]){
    at(0,0,0,j,1)
    path('M10 -2 Q21 -10 34 -4 Q19 -7 10 -2 M9 5 Q20 8 32 3 L34 3 Q22 13 9 5',ink)
    path('M13 10 Q21 12 27 9 Q21 13 13 10','#639495')
    end()
  }
  path('M-3 10 Q-3 17 -8 19 Q-3 23 4 20 Q-2 19 -3 10 M-16 30 Q-3 35 15 29 Q2 46 -16 30',ink)
  path('M-14 31 Q-4 34 13 30 Q-1 37 -14 31','#619095')
  path('M-44 4 Q-40 32 -10 52 M-6 20 l5 2',null,ice,1)
  end()
  for(let i=0;i<37;i++){
    const h=mod(t*.65+rand(i),1)
    bubble(-6-(h*146+rand(i+3)*41)*sin(h*3)+12*sin(i+27*h),-103-327*h,rand(i+55)**3*6+.64,i)
  }
  end()
}

function profile(t,smile,turn){
  at(190,-40,-.11+turn)
  path('M-43 -27 C-20 -63 28 -58 40 -23 Q44 -13 42 -7 Q41 -3 51 7 Q54 12 43 13 L44 20 L41 24 Q41 28 39 29 Q40 46 24 44 Q10 44 -7 36 L-34 34 L-44 14Z',
    rad(42,-14,83,'#fff0ba','#e9a272','#bd6761','#793551','#182138'),'#f9cf95',1.2)
  path('M14 -9 Q24 -19 37 -11 Q28 -15 14 -9 M19 -2 Q26 2 39 -4 Q32 4 19 -2 M34 0 L40 -2 L36 -2','#461931')
  const eye=1-smooth(.1,.6,smile)
  if(eye>.01){
    at(29,-1,-.13,1,eye)
    path('M-8 0 Q-1 -6 7 0 Q6 7 -8 0','#f7e3c4','#432339')
    dot(3,0,3.3,ink,3.9);dot(4,-1,1,ivory)
    end()
  }
  path('M40 -5 Q38 1 49 7 Q49 10 44 10 Q43 8 40 -5','#fff1b2')
  path('M35 12 q5 -5 8 1 q-3 -2 -8 -1','#a04a43')
  at(42,20,-.09,1,.6+.7*smile)
  path('M2 -1 Q-8 1 -21 -5 Q-11 10 0 6 L2 4 Q-2 2 2 -1','#5c2134','#b8413d')
  path('M0 0 Q-7 2 -18 -3 Q-10 3 -1 2Z','#ffead1')
  path('M-10 6 Q-3 8 0 4 L-3 8','#f4835b')
  end()
  path('M37 30 l-5 1 M23 9 l-8 2',null,'#ffdf9c',1)
  for(let i=0;i<18;i++)dot(5+rand(i)*21,5+rand(i+32)*10,.73,'#bf574599')
  path('M-9 3 C-2 -9 8 -11 6 -31 C17 -17 30 -15 49 -19 L42 -26 Q49 -20 66 -25 Q51 -23 39 -44 C19 -71 -27 -63 -48 -42 Q-75 -23 -57 15 Q-51 31 -36 34 L-40 27 L-25 30 L-29 23 L-18 24 L-22 16Z',
    lin(-15,-57,-21,22,'#5caab0','#1b3546','#080f1e','#130f20'))
  for(let i=0;i<31;i++){
    const x=51-rand(i)*43,y=-18-rand(i+23)*25
    path(`M${x} ${y} Q${x-15} ${y-27} ${-19} ${-54+rand(i+12)*8} Q-44 -51 ${-58-rand(i+117)*19} ${-2-rand(i+19)*23+11*sin(4*t+i)}`,null,i%4?'#0b192897':'#b8caa378',i%6?.8:1.75)
  }
  for(let i=0;i<12;i++){
    const v=sin(3*t+i)
    path(`M26 -40 Q42 ${-14+7*v} ${56+rand(i)*14} ${-21+14*v} M-16 -12 Q-46 ${47+25*v} ${-58+24*v} ${34+10*cos(5*t+i)}`,null,'#120f20',i%4?1.2:2)
  }
  path('M-3 12 C-8 -6 -24 1 -17 12 Q-6 29 -4 17',lin(-16,3,-4,19,'#f8bc86','#a34e59'))
  path('M-13 9 Q-8 5 -8 14 L-11 12',null,'#7f3244',2)
  end()
}
function flying(t){
  const time=t*.45+t*t*.005+.036*sin(1.3*t),s=time*tau,up=smooth(1,10,t)
  const angle=-.19-.57*up+.09*cos(s*.5),z=1.05+.24*sin(.45*t)-.13*up
  at(681+46*up+35*sin(.81*t),540-128*up+24*cos(s),angle,z)
  const k=10*t+.2*t*t
  function kick(j){
    const p=k+PI*j
    const a=1.56+.31*sin(p)+.12*sin(s)
    const b=a+.34*(1+sin(p-1.43))
    limb(5,j?-7:8,a,b,b-.22+.17*sin(p-1.5),true,j?shadow:skin,1,.08,1.04)
  }
  function arm(j){
    const h=mod(time+j*.5,1)
    const a=curve(h,[[0,-1.57],[.21,-1.43],[.53,.94],[.64,1.39],[.82,.45],[.98,-1.57],[1,-1.57]])
    const b=curve(h,[[0,-1.82],[.16,-1.49],[.31,-.49],[.48,.12],[.63,1.16],[.71,.09],[.85,-1.57],[.99,-1.82],[1,-1.82]])
    const c=b+.23*cos(h*tau*2)
    limb(126,j?-22:2,a,b,c,false,j?shadow:skin,1,.086+.046*sin(s),1+.09*cos(h*tau))
  }
  kick(1)
  arm(1)
  braid(146,-60,3.24+.1*sin(t*2),t,241,13)
  path('M183 -40 Q144 -34 123 -38 L96 -9 L128 31 Q151 22 195 -2',lin(166,-30,178,15,...skin))
  kick(0)
  const suit='M-17 -24 Q-11 -51 24 -44 C63 -37 95 -42 131 -45 Q140 -39 146 -31 Q115 -26 120 2 Q121 24 146 18 Q144 31 134 32 C93 49 72 30 28 41 Q8 48 -11 37 Q32 -18 -17 -24'
  path(suit,lin(77,-46,81,48,'#ffd286','#ff5032','#e01d21','#ce1020','#721233','#310f27'),'#ff9157',1)
  g.save();g.clip(new Path2D(suit))
  for(let i=0;i<20;i++){
    const x=rand(i)*152-7,y=mod(41*t+rand(i+46)*95,94)-47
    path(`M${x} ${y} q14 -12 45 -1 q-14 -7 -46 3`,i%3?'#ff875027':'#3904234d')
  }
  path('M-18 -27 Q35 -24 -7 41 M-16 -25 Q39 -24 -4 41 M-6 -43 Q14 -39 40 -40 M64 -22 Q60 -10 62 2',null,'#ffb576',1.28)
  end()
  profile(t,.54-.53*cos(s*.44),-.12*sin(s+.71)-.13*up)
  arm(0)
  for(let i=0;i<30;i++){
    const age=mod(t*(.65+rand(i+56)*.34)+rand(i),1)
    if(age>.76||age<.09)continue
    bubble(228-503*age,3-291*age-85*age*rand(i+19)+7*sin(20*age+i),rand(i+35)**4*6+1,i)
  }
  end()
}
function shoalFish(x,y,a,size,n,turn=1,birth=1){
  if(size<.4)return
  const k=T*(6+rand(n)*6)+n*23.2,q=sin(k)*.52+.48,fl=sin(k*.43+n)*.5+.5
  at(x,y,a,size/110,size/110*turn*(.53+.47*fl))
  if(birth<.999){
    g.globalAlpha*=1-birth
    rect(-33,-6,67,12,lin(0,-6,0,6,'#68b9be',ivory,'#b6c6b7'))
    g.globalAlpha/=1-birth
    g.globalAlpha*=birth
  }
  if(size<25){
    path('M44 0 Q25 -24 -32 -3 L-53 -15 L-48 0 L-55 17 L-32 3 Q10 24 44 0',q>.59?ivory:'#91cece')
    end();return
  }
  const m=11*sin(k),h=11+8*q
  path(`M-26 -4 Q-49 ${-10+m} ${-61+q*12} ${m-h} L-49 ${m} L${-63+q*13} ${m+h} Q-45 ${9+m} -24 5`,lin(-56,m-h,-54,m+h,ivory,'#478396','#fff4b9'),'#ccf7ed',.85)
  path('M-27 -8 Q-10 -14 -4 -25 Q-1 -24 6 -12 M-9 11 L-26 20 L-20 10','#95c7b9','#b2f7ec',1)
  path(`M46 -1 Q25 -21 -2 -15 Q-34 -3 -43 ${m*.53} Q-36 ${5+m*.53} -30 5 C-6 9 18 29 46 2 L41 1Z`,
    lin(5,-15,7,17,'#feffdb','#155262','#64bcc3',`hsl(49 83% ${69+fl*26}%)`,`hsl(44 82% ${54+q*39}%)`,'#437088'),'#bfffe4',.82)
  path(`M-37 ${m*.41} Q-3 -4 31 -4 Q-11 -2 -37 ${m*.41}`,ivory)
  path('M22 -11 Q13 -1 22 12 M16 3 Q5 3 -2 9 Q12 8 16 3',null,'#12445b',1.17)
  dot(31,-4,3.8,ivory);dot(31,-4,2.65,ink);dot(32,-5,1,ivory)
  if(size>73){
    for(let j=0;j<23;j++)dot(8-j*1.65,2*cos(j*4)-1+4*sin(j),rand(j)*1+.52,'#ffffd999')
  }
  if(fl>.87)glint(-8,-6,(fl-.87)*244,.1)
  end()
}
function pianoCase(){
  const d='#071321',e='#245160',h='#102938'
  path('M-247 -187 L-298 -234 L194 -234 L246 -187Z',lin(-10,-234,0,-186,'#78bbac','#0a2c44','#112332'),ice,1.65)
  for(let i=0;i<64;i++){
    const x=-245+rand(i)*412,y=-232+rand(i+7)*42
    const a=6*sin(T*3+i)
    path(`M${x} ${y} q19 ${a-3} 28 -2 t47 -1 q-32 3 -53 2 q-12 -1 -22 2`,i%4?'#42b9b64a':'#fff6d57d')
  }
  glint(-9+190*sin(T*1.7),-231,12+10*sin(T*3))
  path('M-247 -187 L-298 -234 L-298 135 L-246 180Z',lin(-304,-114,-245,-107,'#326078','#102332','#010913'),e,2)
  rect(-246,-187,492,370,lin(-246,-184,201,94,e,d,ink,'#030b14'))
  for(let y of [-188,-177,-169,-63,-51,22,32,157,174]){
    rect(-247,y,494,8,lin(0,y,0,y+8,y<0?'#4f8087':e,d,'#010815'))
    rect(-250,y,500,1,y<-158?ice:e)
  }
  for(let x=-230;x<184;x+=153){
    rect(x,-157,145,88,lin(x,-158,x,-70,ink,'#183441','#0b1d2a'))
    rect(x+3,-152,139,79,lin(x,-153,x+51,-82,h,d,'#081829'))
    line(x+1,-70,x+143,-70,'#728477',.86)
  }
  for(let j=0;j<29;j++){
    const v=-253+rand(j)*434,y=rand(j+17)*89-177+8*sin(T*1.7+j)
    path(`M${v} ${y} q23 -20 42 -7 q10 5 23 -2 q-7 11 -26 3 q-16 -11 -39 6`,'#64d8c429')
  }
  for(let x of [-235,229]){
    rect(x,-171,10,327,lin(x,-165,x+10,-165,e,ink,'#174353'))
  }
  rect(-228,56,451,93,lin(0,56,0,149,'#020914','#0e202e'))
  rect(-221,62,438,82,ink)
  for(let x of [-62,-29,6]){
    path(`M${x} 162 l8 -4 35 31 q9 15 -10 14 l-10 -7Z`,lin(x+5,188,x+26,175,'#3e4650',gold,'#4e513d'))
  }
  path('M-250 -37 L-193 18 L301 18 L246 -37Z',ink,e)
  for(let x of [-245,223]){
    at(x,0)
    path('M0 172 L48 200 L48 40 L13 -3 L0 39Z',lin(0,40,53,40,h,d,'#020812'))
    path('M41 26 L74 37 L70 57 Q54 62 63 95 L65 162 L69 186 L68 209 L46 209 L46 185 L50 159 L51 97 Q50 63 41 60Z',lin(43,0,69,0,h,'#010714','#111f2c','#020811'))
    rect(43,185,27,2,e)
    dot(57,213,6,'#5f5c48')
    path('M-5 -61 L14 -61 L76 -4 L76 30 L46 30 L-6 -20Z',lin(13,-60,3,23,e,d,ink),'#295563')
    line(0,-59,58,-5,'#528080')
    end()
  }
  rect(-199,14,500,31,lin(0,14,0,46,e,'#010913',h,ink))
  rect(-199,15,500,1,'#baab73')
  line(-196,40,294,40,e)
}
function abyss(t){
  const sink=smooth(-.5,13,t),sz=1.05-.36*sink
  at(807-38*sin(t*.61),342+413*sink+.91*t*t,-.126+.147*sin(t*.45),sz)
  g.transform(1,-.075+.1*sin(.34*t),.003,1,0,0)
  pianoCase()
  const keys=[]
  for(let j=0;j<52;j++){
    const a=t-1.52-abs(j-30)*.096-rand(j+4)*2.2
    const x=-229+j*8.82
    if(a<=0){
      poly([x,-34,x+8.41,-34,x+57,12,x+48.6,12],lin(0,-34,3,11,'#609195','#dcdfbf','#fff4cd'),ink,.47)
      rect(x+48.6,11,8.3,5,'#9eaf9f')
    }else keys.push([a,j,x])
  }
  for(let j=0;j<51;j++){
    if(j%7===1||j%7===4)continue
    const x=-222+j*8.82
    if(t>3.7+abs(j-30)*.101+2*rand(j+1))continue
    poly([x,-40,x+5,-40,x+33,-13,x+33,-6,x+28,-6,x,-33],ink,'#408187',.65)
  }
  rect(-228,-51,458,12,lin(0,-51,0,-37,'#335863','#030b12'))
  line(-229,-39,228,-39,'#c29e69',1.52)
  for(let i=0;i<58;i++){
    const k=mod(rand(i)+.43*t,1),x=-207+475*rand(i+112)+10*sin(21*k+i)
    bubble(x,-31-421*k,rand(i+74)**4*9+1,i)
  }
  keys.sort((a,b)=>a[0]-b[0])
  for(let [a,j,x] of keys){
    const u=rand(j+16),v=rand(j+42),side=j<25?-1:1
    const loc=b=>{
      const h=max(0,b-.65),r=sin(h*1.44+v*.92)-sin(v*.92)
      return [x+28+32*smooth(0,.5,b)+side*(r*(94+u*96)+h*37)-h*h*3,
        -11-b*(91+v*69)+33*sin(h*2+u)*smooth(0,1,h)+7*sin(j+4*b)*smooth(0,1,b)]
    }
    const [cx,cy]=loc(a),[fx,fy]=loc(a+.06)
    const head=atan2(fy-cy,fx-cx)
    const ang=mix(-2.36,head>0?head-tau:head,smooth(.02,1.09,a))
    const m=smooth(.36,1.36,a)
    shoalFish(cx,cy,ang,mix(99,(32+u*40)*(1+.23*a),m),j,1,m)
  }
  end()
}
function school(t,front){
  const phase=t*.72+.025*t*t
  for(let j=front?94:0;j<(front?119:94);j++){
    const u=rand(j+460),v=rand(j+24),z=rand(j+91)
    const x=mod(u*2310+(phase*184+78*sin(phase+j))*(.24+z*1.24),2310)-375
    const y=mod(1350*v+200*sin(phase*.59+v*4)+1130-.47*(x-800)-phase*z*107,1350)-160
    if(x<-160||x>1770||y<-100||y>1100)continue
    const size=front?85+z**4*186:17+z**2*79
    g.save()
    g.globalAlpha=front?.96:.22+.7*z
    if(front)g.globalAlpha*=.14+.86*smooth(45,205,hypot(x-895,y-342))
    shoalFish(x,y,-.47-.23*sin(phase*.84+u)-.14*sin(x*.005+phase*2+v*6),size,j)
    g.restore()
  }
  if(!front){
    for(let i=0;i<43;i++){
      const k=rand(i+122),u=rand(i+109)
      const x=mod(1720*k+(180+67*u)*phase,1870)-144
      const y=361+167*sin(phase*.78+.0034*x+u*.68)-.41*(x-803)+174*rand(i+324)-40*phase*.5
      g.save()
      g.globalAlpha=.34+u*.53
      shoalFish(x,y,-.46+.23*cos(phase*.78+.0034*x+u*.68),31+60*rand(i+617)**2,241+i)
      g.restore()
    }
  }
}
function surge(t,p){
  g.save()
  const rise=smooth(.8,9.6,t)
  g.globalCompositeOperation='lighter'
  const x=1070-167*rise,y=80+71*rise
  const r=320+220*rise
  g.globalAlpha=.31*rise+.15*p
  dot(x,y,r,rad(x,y,r,'#ffc362','#ffab4f42','#028fbe00'))
  for(let i=0;i<61;i++){
    const u=mod(1452*rand(i)+t*218+t*t*43,1700)
    const v=mod(1300*rand(i+49)+u*.7+422,1300)-140
    const size=1+rand(i+11)**3*14
    g.globalAlpha=.18+.55*(.5+.5*sin(t*5+i))**3
    line(1600-u,v,1600-u+size,v-size*.76,i%2?gold:ice,1.52)
  }
  g.restore()
  for(let i=0;i<32;i++){
    const q=mod(rand(i)+.12*t+.006*t*t,1)
    const x=1860-2190*q,y=rand(i+27)*1170-200+215*q+46*sin(q*8+i)
    bubble(x,y,1+rand(i+5)**6*21,i)
  }
}

export function paint(c,id,t,pulse=0){
  g=c;T=t
  g.save()
  g.lineCap=g.lineJoin='round'
  water(id,t,pulse)
  flotsam(t,id,false)
  if(id===28){
    bubbles(t,false)
    lookingUp(t)
    bubbles(t,true)
  }else if(id===29)abyss(t)
  else{
    school(t,false)
    flying(t)
    school(t,true)
    surge(t,pulse)
  }
  flotsam(t,id,true)
  g.restore()
}
