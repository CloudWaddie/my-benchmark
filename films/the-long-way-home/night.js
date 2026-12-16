const canvas = document.getElementById('poster')
const c = canvas.getContext('2d',{alpha:false})
const {PI,sin,cos,abs,floor,pow,exp,min,max,sqrt} = Math
const tau=2*PI
let seed=23
function random() {
  seed=(Math.imul(1664525,seed)+1013904223)>>>0
  return seed/4294967296
}
const table = Float32Array.from({length:65536},random)
function noise(x,y) {
  let u=floor(x),v=floor(y),i=(u+v*137)&65535
  let a=x-u,b=y-v
  a*=a*(3-2*a)
  b*=b*(3-2*b)
  return (table[i]*(1-a)+table[i+1&65535]*a)*(1-b)+(table[i+137&65535]*(1-a)+table[i+138&65535]*a)*b
}
function fbm(x,y) {
  let sum=0,k=.51
  for(let i=0;i<6;i++) {
    sum+=k*noise(x,y)
    const u=x*1.77+y*.98
    y=y*1.77-x*.98; x=u+15
    k*=.51
  }
  return sum
}
function line(ctx,ink,weight,...points) {
  ctx.strokeStyle=ink
  ctx.lineWidth=weight
  ctx.beginPath()
  ctx.moveTo(points[0],points[1])
  for(let i=2;i<points.length;i+=2) ctx.lineTo(points[i],points[i+1])
  ctx.stroke()
}
function rect(ctx,ink,x,y,w,h) {
  ctx.fillStyle=ink
  ctx.fillRect(x,y,w,h)
}
function glow(ctx,x,y,r,color,strength=1) {
  const f=ctx.createRadialGradient(x,y,0,x,y,r)
  f.addColorStop(0,`rgba(${color},${strength})`)
  f.addColorStop(.22,`rgba(${color},${strength*.33})`)
  f.addColorStop(1,`rgba(${color},0)`)
  rect(ctx,f,x-r,y-r,r*2,r*2)
}
let W,S,mx,my,R,H,carX,carY,z,sky,land,grain,vertical
function layer() {
  const el=document.createElement('canvas')
  el.width=canvas.width;el.height=canvas.height
  const ctx=el.getContext('2d')
  ctx.scale(S,S)
  return ctx
}

function heaven(ctx) {
  const f=ctx.createLinearGradient(0,0,0,H)
  f.addColorStop(0,'#030609')
  f.addColorStop(.38,'#09121b')
  f.addColorStop(.77,'#293b49')
  f.addColorStop(1,'#9baeb5')
  rect(ctx,f,0,0,W,H)
  glow(ctx,mx,my,R*3.2,'178,215,234',.44)
  glow(ctx,mx,my,R*1.5,'215,237,240',.33)
  for(let i=0;i<W*1.9;i++) {
    const x=random()*W,y=random()*H*.94,s=random()**7
    ctx.globalAlpha=random()*.86
    rect(ctx,'#e2f2ff',x,y,s*1.9+.4,s*1.9+.4)
    if (s>.92) glow(ctx,x+1,y+1,5,'189,214,255',.46)
  }
  ctx.globalAlpha=1
  const d=Math.ceil(2*R*S)
  const moon=document.createElement('canvas')
  moon.width=moon.height=d
  const m=moon.getContext('2d')
  const img=m.createImageData(d,d)
  for(let i=0;i<d*d;i++) {
    const x=(i%d)*2/d-1,y=floor(i/d)*2/d-1,r=x*x+y*y
    if(r>1) continue
    const n=fbm(x*4+7,y*4+11)
    const k=fbm(x*13+n,y*13-n)
    const v=240 + 80*(k-.5) - 72*max(0,min(1,(n-.51)*9)) + random()*21 - r*r*11
    img.data.set([v-7,v+1,v+2,min(255,(1-r)*d*65)],i*4)
  }
  m.putImageData(img,0,0)
  ctx.drawImage(moon,mx-R,my-R,R*2,R*2)
  for (let i=0;i<23;i++) {
    const x=random()*W,y=H-(.05+random()*.6)*(H-my+R),l=random()*330+30
    for(let j=0;j<120;j++) {
      let u=random()-.5
      ctx.globalAlpha=random()*.135
      rect(ctx,i%3?'#101b28':'#c6d5df',x+u*l,y+8*noise(7*u,i)+random()*(1-abs(u*2))*12,l*random()*.36,.3+random()*1.5)
    }
  }
  ctx.globalAlpha=1
  const sea=ctx.createLinearGradient(0,H,0,H+310)
  sea.addColorStop(0,'#546977');sea.addColorStop(.5,'#172935');sea.addColorStop(1,'#040b13')
  rect(ctx,sea,0,H,W,1000-H)
  for(let i=0;i<14*W;i++) {
    let x=random()*W,y=random()**1.7*300,k=exp(-(((x-mx)/(R*.73+y*.14))**2))
    ctx.globalAlpha=random()*.73
    rect(ctx,random()<k*.95?'#e6f8ff':random()<.4?'#587281':'#020916',x,H+y,random()*(12+y*.13),.4+y*.008)
  }
  ctx.globalAlpha=1
  for(let i=0;i<9;i++) {
    const left=i%2===0
    const end=H+5+i*i*3.8
    const width=left?W*(.60-.028*i):W*(.248-.015*i)
    const color=['#465764','#354956','#263745','#1a2b37','#11202c','#0e1721','#0a1017','#070d14','#050b10'][i]
    const top=x=>end-pow(1-x/width,.82)*(vertical?93+i*8:115+i*49)*(.35+fbm(x/215,i*6)*.9)-fbm(x/22,300+i)*6
    ctx.fillStyle=color
    ctx.beginPath()
    ctx.moveTo(left?0:W,end)
    for(let x=0;x<=width;x+=1.3) {
      const px=left?x:W-x,py=top(x)
      ctx.lineTo(px,py-random()*(i+1))
    }
    ctx.lineTo(left?width:W-width,end)
    ctx.fill()
    if(i>=4) {
      for(let j=0;j<90;j++){
        let dx=random()*width, xx=left?dx:W-dx, yy=end-random()*(end-top(dx))*.57
        if(dx>width*.36 && random()<.72) {
          rect(ctx,'#b4cbdb9c',xx,yy,1+random()*1.7,1.1)
          glow(ctx,xx,yy,4,'176,210,232',.24)
        }
      }
    }
  }
}

function pole(ctx,x,y,size,last) {
  ctx.save();ctx.translate(x,y);ctx.scale(size,size)
  const ink='#03060b'
  line(ctx,ink,13,0,5,-16,-705)
  line(ctx,'#49505a',1.3,-6,0,-22,-705)
  for(const dy of [-652,-592,-494,-453]) {
    line(ctx,ink,5,-67,dy,41,dy)
    line(ctx,ink,2,-53,dy,-13,dy+37,25,dy)
    for(const dx of [-59,-32,8,32]) rect(ctx,ink,dx,dy-10,5,10)
  }
  for(let i=0;i<60;i++)rect(ctx,'#020509',-21+i*.22,-696+i*10,18,2)
  rect(ctx,ink,-52,-487,33,56)
  line(ctx,ink,2,-51,-436,-51,-532,-17,-565)
  for(let i=0;i<7;i++) {
    const a=i*2.7
    ctx.beginPath();ctx.ellipse(5+a,-390+a,17,42,.54,0,tau);ctx.stroke()
  }
  ctx.restore()
  if(last) {
    for(let j=0;j<11;j++) {
      const dx=[-59,-32,8,32][j%4],dy=[-659,-659,-659,-659,-599,-599,-501,-501,-458,-451,-445][j]
      const x1=x+dx*size,y1=y+dy*size,x2=last.x+dx*last.s,y2=last.y+dy*last.s
      ctx.beginPath();ctx.moveTo(x1,y1)
      ctx.quadraticCurveTo((x1+x2)*.5,(y1+y2)*.5+abs(x1-x2)*(.31+j*.010),x2,y2)
      ctx.strokeStyle=ink;ctx.lineWidth=.65+size*1.05;ctx.stroke()
    }
  }
  return {x,y,s:size}
}

function foreground(ctx) {
  const start=vertical?682:702
  const road = t => W*(.858+.089*sin(5.4*t)-.52*t*t-(vertical?.225*(1-exp(-t*t*49)):.027*t))
  const width = t => 9+t*(vertical?W*1.37:W*.45)
  for(let i=0;i<400;i++){
    const t = i/400, x=road(t), w=width(t), y=start+i
    rect(ctx,'#02060a',x-w-12,y,2*W,1.5)
    rect(ctx,`rgb(${34-t*27},${45-t*35},${56-t*44})`,x-w,y,2*w,1.5)
    for(let j=0;j<33;j++) {
      let u=random()*2-1
      ctx.globalAlpha=.08+random()*.19
      rect(ctx,random()<.56?'#040509':'#94a8b6',x+w*u,y,w*random()*.12,1)
    }
    ctx.globalAlpha=1
    rect(ctx,'#abb7bd90',x-w*.86,y,1+w*.024,1.2)
    if(sin(5.7/(t+.041))>.08)rect(ctx,'#c2d1d688',x+width(t)*.28,y,1+w*.026,1.5)
  }
  for(let t=.03;t<.84;t+=.012+t*.22) {
    let x=road(t)-width(t),y=start+400*t
    rect(ctx,'#06090e',x,y-10-t*88,4+16*t,18+111*t)
    rect(ctx,'#6f818a',x,y-10-t*88,1+t*2,10+88*t)
  }
  for(let i=0;i<340;i++){
    const t=i/400, u=t+.0025
    const rail = f=>[road(f)-width(f),start+f*312-10]
    line(ctx,'#0e171e',3+t*46,...rail(t),...rail(u))
    line(ctx,'#667781',1+t*4,...rail(t),...rail(u))
    let p=rail(t),q=rail(u)
    line(ctx,'#97a9b6',.8+4*t,p[0],p[1]-t*16,q[0],q[1]-t*16)
  }
  let prev=null
  for(const [x,s,y] of [[.86,.12,0],[.901,.23,8],[.934,.39,28],[.973,vertical?.62:.89,64],[1.27,1.65,245]]) prev=pole(ctx,x*W,start+y,s,prev)
  for(let i=0;i<W*1.65;i++) {
    const x=random()**1.7*W*.56,y=740+310*pow(x/(W*.56),1.4)+random()*94
    const l=random()**3*130+30
    ctx.fillStyle=i%7===0?'#121c21':'#03070b'
    ctx.beginPath();ctx.moveTo(x,y+155);ctx.quadraticCurveTo(x-11,y-39,x+32,y-l);ctx.quadraticCurveTo(x+2,y-29,x+8,y+155);ctx.fill()
    if (i%9===0) {
      line(ctx,'#45515a',.8,x,y+20,x+32,y-l)
      for(let j=0;j<24;j++) {
        const h=j*1.5
        line(ctx,random()<.8?'#52606a':'#adbac0',.7,x+31-h*.23,y-l+h,x+31+random()*16-h*.18,y-l-13+h)
      }
    }
  }
  glow(ctx,carX+z*124,carY-z*21,z*108,'214,230,231',.25)
  ctx.save()
  ctx.translate(carX,carY)
  ctx.scale(z,z)
  ctx.rotate(-.025)
  function ink(d,fill,stroke,width=1) {
    const path=new Path2D(d)
    if(fill) {ctx.fillStyle=fill;ctx.fill(path)}
    if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke(path)}
  }
  const dark='#030407',rim='#92a2ac'
  ink('M-141 4L-7 25 150 -4 109 -28 -80 -25Z','#00060bec')
  for (const [x,y] of [[-86,-12],[38,-5],[108,-17]]) {
    ctx.fillStyle=dark
    ctx.beginPath();ctx.ellipse(x,y,14,22,.09,0,tau);ctx.fill()
    if (x>0) {
      ctx.beginPath();ctx.ellipse(x+4,y,7,15,.04,0,tau);ctx.strokeStyle='#303540';ctx.lineWidth=3;ctx.stroke()
      ctx.beginPath();ctx.ellipse(x+4,y,3,8,.04,0,tau);ctx.fillStyle='#545d67';ctx.fill()
    }
  }
  ink('M-112 -24L-110 -60 -87 -112 Q-84 -119 -72 -119L29 -120 55 -115 90 -77 117 -71 126 -60 128 -26 121 -22Q108 -60 96 -20L55 -9Q40 -53 21 -7L-110 -19Z','#822026','#060609',3)
  ink('M-111 -59L-84 -112 -71 -117 32 -117 19 -113 12 -47Z','#b73939')
  ink('M-109 -62L-84 -110 13 -109 8 -51Z','#101620',dark,4)
  ink('M-105 -66L-82 -107 9 -105 -7 -94 -67 -97 -87 -64Z','#51616b')
  ink('M-84 -63 L-49 -88 0 -84 1 -54Z','#1a262e')
  ink('M-82 -61L-77 -79Q-68 -85 -56 -80L-50 -60M-16 -57L-12 -74Q-7 -81 4 -76L5 -55Z',dark)
  ink('M26 -108L52 -106 88 -76 24 -55Z','#101820',dark,4)
  ink('M48 -104L81 -77 58 -72Z M29 -104L41 -102 47 -94 28 -78Z','#576774')
  ink('M51 -71L48 -46 52 -22 M87 -76L89 -26 M-108 -46L12 -35 111 -62 M-108 -24L20 -12',null,dark,1.7)
  ink('M-115 -29L17 -16 21 -7 -112 -16Z','#0b0d12','#302a2c')
  ink('M-67 -43L-29 -40 -30 -24 -67 -29Z','#787674',dark,3)
  ink('M-91 -108L-84 -118 21 -120 55 -116 86 -81 M-99 -62L-35 -56 M31 -55L92 -74 115 -70',null,'#e99385',2)
  ink('M43 -46L36 -45M80 -55L72 -53M85 -77L98 -81 102 -74 87 -70',null,dark,4)
  for(const x of [-96,-5]){
    const y=x===-96?-42:-34
    rect(ctx,dark,x-16,y-10,32,19)
    rect(ctx,'#ef302a',x-14,y-8,28,14)
    rect(ctx,'#ffab74',x-9,y-4,15,5)
    rect(ctx,'#4e1015',x-14,y+2,28,2)
    for(let i=0;i<170;i++) {
      let u=random()
      ctx.globalAlpha=(1-u)*random()*.43
      rect(ctx,'#fa4030',x-18-u*86+(random()-.5)*u*65,13+u*161,random()*20,1)
    }
    ctx.globalAlpha=1
  }
  ctx.restore()
}

export function resizeNight() {
  seed=844
  W=innerWidth*1000/innerHeight
  S=min(2.35,innerHeight*devicePixelRatio/1000,sqrt(3050/W))
  canvas.width=W*S;canvas.height=1000*S
  vertical=W<=900
  H=vertical?568:548
  mx=W*(vertical?.63:.707)
  my=vertical?452:306
  R=min(W*.121,vertical?78:126)
  carX=W*(vertical?.642:.736)
  carY=vertical?772:863
  z=vertical?min(.91,W/839):min(1.17,W/1480)
  sky=layer();land=layer();grain=layer()
  heaven(sky)
  foreground(land)
  const g=grain.createImageData(canvas.width,canvas.height)
  const data=new Uint32Array(g.data.buffer)
  for(let i=0;i<data.length;i++) {
    const f=random()
    data[i]=((abs(f-.57)*68)<<24)|(f>.57?0xf5ecdd:0)
  }
  grain.putImageData(g,0,0)
}

export function night(time) {
  if (!sky) resizeNight()
  c.drawImage(sky.canvas,0,0)
  c.save();c.scale(S,S)
  seed=88
  for(let i=0;i<820;i++){
    const u=random(),x=mx+(random()+random()-1)*(R+u*68),y=H+u*191
    const a=sin(4*time+u*531+i)
    c.globalAlpha=.42+.4*a
    rect(c,'#e0f2ff',x+a*5,y,random()*22,.5+1.1*u)
  }
  c.globalAlpha=1
  for(let i=0;i<9;i++){
    const x=W+160-(time*(vertical?18:32)+i*36)%(W+344)
    const y=my+R*.62+sin(i*4.1)*36+sin(.86*time+i)*11
    const dy=5*sin(4*time+i*45)
    line(c,'#050b10',1.5,x-8,y+dy,x-3,y+dy*.7,x,y+2,x+4,y+dy*.65,x+9,y+dy)
  }
  c.restore()
  c.drawImage(land.canvas,0,0)
  c.save();c.scale(S,S)
  for(const [x,y] of [[-96,-40],[-5,-34]]) glow(c,carX+z*x,carY+z*y,41*z,'255,39,20',.85+.12*sin(time*2))
  c.restore()
  c.drawImage(grain.canvas,0,0)
}

export function releaseNight() {
  sky=land=grain=null
}
