const paper = '#ede9da', ink = '#101112', fire = '#ff4b16'
const {sin,cos,sqrt,abs,PI} = Math, tau = 2*PI
const mix = (a,b,f) => a + (b-a)*f
const wrap = (x,w) => x - w*Math.floor(x/w)
const rand = i => wrap(sin(i*137.931+17.13)*19761.34,1)
const ease = (a,b,x) => {
  let u = Math.max(0, Math.min(1,(x-a)/(b-a)))
  return u*u*(3-2*u)
}
let c
let dots, raster, pixels
const forms = new Map()
export function release() { forms.clear();dots=raster=pixels=null }
function path(d) {
  if (!forms.has(d)) forms.set(d,new Path2D(d))
  return forms.get(d)
}
function at(x=0,y=0,s=1,h=s,r=0) {
  c.save(); c.translate(x,y)
  if(r)c.rotate(r)
  c.scale(s,h)
}
function end(){c.restore()}
function wash(a){c.globalAlpha *= a}
function rect(x,y,w,h,color=ink){c.fillStyle=color;c.fillRect(x,y,w,h)}
function dot(x,y,r,color=ink,h=r){
  c.fillStyle=color;c.beginPath();c.ellipse(x,y,r,h,0,0,tau);c.fill()
}
function cut(d,color=ink){
  c.fillStyle=color
  c.fill(typeof d==='string'?path(d):d)
}
function stroke(d,color,w){
  c.strokeStyle=color;c.lineWidth=w
  c.stroke(typeof d==='string'?path(d):d)
}
function rule(x,y,u,v,color=ink,w=1){
  c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()
}
function poly(color,...p) {
  c.fillStyle=color;c.beginPath(); c.moveTo(p[0],p[1])
  for(let k=2;k<p.length;k+=2)c.lineTo(p[k],p[k+1])
  c.fill()
}
function sparkle(x,y,r,color,a=0){
  at(x,y,r,r,a)
  cut('M0 -1 Q.034 -.065 .72 0 Q.03 .045 0 1 Q-.034 .05 -.72 0 Q-.025 -.05 0 -1',color)
  end()
}
function hatch(x,y,l,n,dx,dy,w,color=ink,slope=.4) {
  const p=new Path2D()
  for(let i=0;i<n;i++){
    p.moveTo(x,y);p.lineTo(x+l,y+l*slope)
    x+=dx;y+=dy
  }
  stroke(p,color,w)
}
const heads=[
  'M-27 34 Q-21 23 -29 13 C-52 -33 -17 -57 15 -37 Q26 -34 26 -18 L27 -13 Q29 -11 26 -7 Q25 -4 35.9 5.3 Q37 6.6 34 7.7 L30 9 Q28.9 10.4 30.8 13 Q33 15 29 15.9 Q32 18.7 29 20 Q26 21 28.6 26 C29 34 22 33 14 32 Q6 32 5 52 L-30 51Z',
  'M-31 34 Q-23 24 -29 17 C-56 -19 -24 -55 12 -39 Q26 -36 25 -24 C25 -17 31 -14 27 -8 Q25 -4 33.6 2 Q37.5 6.7 30 8 Q28 9 31 13 Q32 14.7 29 15.4 Q32 17 29 19 Q26 20 28 24 C32 33 22 34 15 34 Q9 34 7 51 L-32 53Z'
]
const hair=[
  'M-30 31 Q-31 23 -37 20 L-34 22 Q-39 15 -37 11 L-41 14 Q-39 6 -42 -6 Q-46 -24 -30 -33 L-35 -33 Q-24 -40 -11 -43 L-19 -43 C-3 -48 4 -43 17 -44 Q26 -44 31 -51 L30 -45 L35 -48 Q36 -36 27 -32 Q34 -32 37 -39 Q34 -29 24 -29 Q17 -24 9 -26 C6 -19 13 -13 9 -9 L8 6 L3 9 Q0 -9 -9 -5 Q-15 -2 -10 9 Q-10 19 -22 21Z',
  'M-26 34 Q-32 29 -37 33 Q-34 31 -35 28 Q-43 29 -44 18 Q-40 23 -37 20 Q-49 17 -43 6 Q-50 -1 -44 -10 Q-49 -17 -41 -20 Q-43 -32 -32 -34 Q-33 -43 -18 -42 Q-20 -50 -5 -46 Q0 -53 9 -48 C16 -45 27 -53 30 -44 Q41 -42 34 -29 Q40 -30 40 -35 Q42 -26 31 -24 Q24 -19 19 -24 Q20 -29 15 -25 Q8 -18 11 -12 Q12 -6 9 -1 L7 10 L2 11 Q3 -6 -6 -5 Q-12 -4 -9 9 Q-11 18 -19 21 Q-14 25 -9 21 Q-13 30 -21 27Z'
]
function face(tom,t,turn,detail,dark=false) {
  const k=+tom
  at(0,0,1-.18*turn,1)
  cut(heads[k],dark?ink:paper)
  if(!dark){
    stroke(heads[k],ink,1.15)
    cut('M-25 20 L-9 0 Q-7 15 2 22 Q10 30 20 32 L14 32 Q6 37 5 50 L-27 45Z')
    cut('M-10 -10 L18 -32 L16 -19 L10 -7 L17 -1 Q10 1 7 11 L12 21 L-3 12Z','#b3b0a6')
    if(detail){
      at();c.clip(path(heads[k]))
      for(let i=0;i<33;i++){
        let y=i-8, x=8+sin(i*.16)*3
        rule(x-9,y+6,x+3+rand(i)*2,y,ink,.18)
      }
      for(let i=0;i<14;i++){
        rule(10+i*.94,31-i*.36,12+i*.9,29-i*.54,ink,.25)
      }
      hatch(-17,18,25,18,0,1,.23,paper,.47)
      at(3.4,2.8,1.22,1.22,-.29)
      cut(patina(),ink)
      end()
      at(10.3,-21,.97,.8,.7)
      cut(patina(),ink)
      end()
      end()
    }
    at(3*turn,0)
    cut(tom?'M10 -9 Q13 -17 25 -11 L24 -9 Q18 -12 10 -9':'M11 -10 Q15 -15 25 -11 L24 -9 Q18 -11 11 -10')
    let blink=1-.93*Math.pow(Math.max(0,cos(t*1.43+k*1.7)),150)
    at(20,-5.9,1,blink)
    cut('M-6 1 Q-1 -3.8 4 -1.1 L5 -.2 Q1 -1 -6 1')
    const glance=turn*(1.05+sin(t*1.2))+.24*cos(t*3)
    dot(2-glance,-.1,1.24,ink,1.56)
    if(detail)dot(2.45-glance,-.52,.34,paper)
    stroke('M-3 1.9 Q0 2.3 3 1 M-5 -1 Q-1 -4 2 -3',ink,.39)
    end()
    end()
    cut('M24 6 Q26 4 30 7 L27 6.4 Q24 8 24 6')
    stroke('M23 4 Q21 6 24 8 M26 10 L27 12',ink,.35)
    at(0,-.5*sin(t*1.4))
    cut(tom?'M20 13.8 Q23 15 27 14 L30 15.4 Q24 16.6 20 13.8':'M20 15 Q24 15 27 14.3 L30 15.7 L24 16Z')
    stroke('M25 19.6 L28 19 M20 14 L19 15',ink,.48)
    end()
  }
  cut(hair[k])
  if(!dark || detail) {
    stroke('M-9 6 C-13 -6 -3 -10 0 1 M-8 0 Q-5 -5 -3 0 Q-7 0 -5 5 Q-1 8 0 5',dark?paper:ink,.65)
    if(detail){
      for(let j=0;j<10;j++){
        at(j*.87,j*.8,1-j*.024,.98)
        stroke(tom?'M-38 -23 Q-33 -35 -25 -32 Q-17 -29 -13 -38 M-4 -37 Q-2 -45 10 -40 Q18 -35 23 -40 M-36 9 Q-38 22 -26 16':'M-38 -12 Q-33 -28 -18 -32 M-20 -33 Q-11 -40 2 -37 Q16 -34 22 -39 M-32 1 Q-31 15 -27 18',paper,.11+rand(j)*.19)
        end()
      }
    }
  }
  end()
}
function patina(){
  if(!forms.has('patina')){
    const p=new Path2D()
    for(let i=0;i<420;i++){
      let x=rand(i)*18,y=rand(i+93)*18
      const k=(18-x)*(18-y)*.00083
      p.rect(x,y,k*1.5,k)
    }
    forms.set('patina',p)
  }
  return forms.get('patina')
}
function jacket(tom,t,dark=false){
  let col=tom&&!dark?paper:ink, reverse=col===paper?ink:paper
  at(0,0,tom?1.14:1,1)
  let d=tom?'M-36 34 Q-57 47 -61 62 L-53 124 Q-53 158 -58 176 L-51 179 L-56 186 Q-43 198 36 193 L45 189 L43 180 L47 176 Q40 160 45 128 Q54 88 29 56 L6 48Z':'M-31 34 L-55 51 Q-62 59 -59 82 L-44 130 L-48 167 L-59 225 L-9 231 L-2 208 L3 231 L42 225 L35 160 L39 130 Q47 89 29 57 L6 48Z'
  cut(d,col);stroke(d,ink,2)
  cut('M-21 41 L22 109 L17 59 L8 47Z',reverse)
  cut('M-29 23 L9 42 L15 65 L-35 39Z',paper)
  stroke('M-29 23 L9 42 L15 65 L-35 39Z',ink,1.1)
  stroke('M-34 39 L-26 58 L-20 56 L-25 66 L17 110 M-17 117 L-24 148 L-18 182 M-13 161 L9 158',reverse,.95)
  if(tom){
    stroke('M40 178 L-39 184 M32 102 L30 172 M31 69 L37 94',reverse,1.35)
    at(3,45,1,1,.06*sin(t*3))
    cut('M-9 -6 L10 -2 Q19 6 13 10 L24 32 L19 50 L8 33 L5 13 L-2 9Z',fire)
    stroke('M7 11 L13 8 M12 16 L18 39',ink,.7)
    end()
  }
  end()
}
function leg(x,y,step,back,light) {
  const foot=step*44, knee=step*19+12*back
  const d=new Path2D()
  d.moveTo(x-20,y);d.lineTo(x+17,y)
  d.lineTo(x+knee+13,y+115);d.lineTo(x+foot+13,y+213)
  d.lineTo(x+foot+9,y+218);d.quadraticCurveTo(x+foot+19,y+228,x+foot+34,y+228)
  d.lineTo(x+foot+34,y+234);d.lineTo(x+foot-13,y+234);d.lineTo(x+foot-12,y+221)
  d.lineTo(x+foot-17,y+219);d.lineTo(x+knee-14,y+112);d.closePath()
  cut(d)
  if(light){
    rule(x+18,y+13,x+knee+14,y+115,paper,1.1)
    rule(x+knee+14,y+115,x+foot+13,y+213,paper,1.1)
  }
}
function man(tom,t,phase,dance=false,dark=false) {
  const step=sin(phase)*(dance?.56:.89), lift=cos(phase)
  const bob=abs(lift)*5
  leg(6,-234-Math.max(lift,0)*13,step,Math.max(0,lift),false)
  leg(-10,-234-Math.max(-lift,0)*13,-step,Math.max(0,-lift),true)
  at(0,-430+bob,1,1,.024*sin(phase))
  at(0,0,1,1,-.04+.06*cos(t*1.2))
  face(tom,t,.1,false,dark)
  end()
  jacket(tom,t,dark)
  at(-39,62,1,1,dance?-.13*sin(t*2):-.36*step)
  const arm=dance?'M-18 2 Q-6 -25 14 -2 L24 55 L77 43 L83 66 Q56 77 2 85 Q-12 84 -14 63Z':'M-19 4 Q-6 -24 11 -3 L16 64 L18 130 L-5 134 Q-13 96 -15 74 L-19 70Z'
  const col=tom&&!dark?paper:ink
  cut(arm,col);stroke(arm,col===ink?paper:ink,1.23)
  if(!dance)cut('M-3 133 L14 130 L20 148 L16 154 L12 144 L12 160 Q-4 160 -3 145Z')
  end()
  end()
}
function woman(t,bob,color=ink,negative=paper){
  at(0,bob,1,1,.058*sin(t*1.9))
  cut('M-31 -388 Q-42 -403 -29 -421 C-15 -444 20 -440 27 -417 L31 -399 L37 -389 L31 -387 Q31 -370 20 -371 L17 -350 L40 -335 Q58 -309 39 -284 Q22 -255 41 -232 L60 -190 Q72 -159 112 -98 Q37 -65 -109 -80 Q-90 -115 -72 -181 Q-64 -209 -40 -237 Q-28 -256 -42 -282 L-49 -322 Q-48 -342 -20 -353 L-17 -369Z',color)
  cut('M22 -416 Q6 -405 4 -389 Q12 -360 -2 -341 Q-29 -332 -64 -343 C-37 -363 -55 -391 -44 -415 Q-33 -447 -9 -439 Q12 -444 26 -427Z',color)
  stroke('M15 -421 Q-2 -413 0 -389 Q4 -357 -13 -350 M24 -312 Q10 -273 26 -244 M-15 -240 Q-76 -95 -69 -91 M25 -235 L63 -96',negative,1)
  cut('M-39 -332 Q-29 -357 -11 -328 L-5 -292 L80 -330 L88 -317 L3 -263 Q-21 -250 -23 -271Z',color)
  stroke('M-39 -332 L-23 -271 Q-21 -250 3 -263 L88 -317',negative,1.2)
  end()
  cut('M-37 -114 L-4 -115 L-26 -17 L-23 -10 L-5 -4 L-5 0 L-28 0 L-34 -9 L-36 0 L-39 0 L-40 -13Z M9 -104 L33 -105 L42 -17 L59 -4 L60 0 L40 0 L31 -9 L33 0 L29 0 L25 -17Z',color)
}
function pair(t,phase){
  const s=cos(phase)
  at(-43*s,0,s<0?-1:1,1)
  man(false,t,phase*2,true,true)
  end()
  at(47*s,0,s<0?1:-1,.97)
  woman(t,6*sin(phase*2))
  end()
}
function mirrorBall(t,x,y,r){
  rule(x,-400,x,y,ink,3)
  dot(x,y,r+1)
  const mirrors=new Path2D()
  for(let i=-8;i<8;i++){
    let lat=i*PI/16, lat2=lat+.17
    for(let j=0;j<30;j++){
      let lon=j*tau/30+t*.63
      if(cos(lon)<.09 || cos(i*.47+lon*4)+rand(j+i*23)*2<.74)continue
      mirrors.moveTo(x+r*sin(lon)*cos(lat),y+r*sin(lat))
      mirrors.lineTo(x+r*sin(lon+.18)*cos(lat),y+r*sin(lat))
      mirrors.lineTo(x+r*sin(lon+.18)*cos(lat2),y+r*sin(lat2))
      mirrors.lineTo(x+r*sin(lon)*cos(lat2),y+r*sin(lat2))
      mirrors.closePath()
    }
  }
  cut(mirrors,paper)
  sparkle(x+r*.5,y-r*.46,r*(1+.5*sin(t*4)),paper,.31)
  sparkle(x-r*.62,y+r*.52,r*(.6+.4*cos(t*7)),paper,-.18)
}
function room(t,pulse,close=false) {
  rect(-400,-250,2400,1250,paper)
  for(let i=-5;i<=5;i++){
    let x=800+i*225
    rect(x-109,174,218,371)
    rect(x-102,190,204,340,paper)
    for(let j=-2;j<=2;j++)rect(x+j*34-1,190,3,340)
    rect(x-100,270,200,6)
    rect(x-100,368,200,3)
    hatch(x-100,364,200,55,0,3,1.5,ink,0)
    poly(ink,x-16,177,x+16,177,800+i*400+31,-80,800+i*400-31,-80)
    for(let side of [-1,1]){
      at(x+108*side,186,side,1)
      cut('M0 0 L-92 0 Q-64 132 -27 190 L-62 360 L10 360Z')
      stroke('M-50 5 Q-42 120 -13 190 L-29 333 M-6 191 L-30 189',paper,1.6)
      end()
    }
  }
  rect(-400,150,2400,24)
  rect(-400,140,2400,4)
  rect(-400,512,2400,800)
  for(let side of [-1,1]){
    at(800,60,side,1)
    stroke('M0 -20 Q450 224 1130 -55 M0 -20 Q246 135 460 6 Q705 167 975 -21',ink,2)
    for(let i=0;i<38;i++){
      let u=i/38
      let x=900*u+230*u*u,y=488*u-523*u*u-20
      dot(x,y+6,5)
      if((i+Math.floor(t*1.5))%5===0)sparkle(x,y+6,21,ink)
    }
    end()
  }
  for(let i=0;i<6;i++){
    let x=800+sin(i*3.1+t*.47+i*i)*1020
    at();wash(.55)
    poly(paper,800,86,x-184,564,x+128,564)
    end()
  }
  mirrorBall(t,800,113,84)
  for(let i=0;i<(close?70:155);i++){
    let x=wrap(rand(i)*2130+t*(40+rand(i+2)*110),2130)-260,y=178+rand(300+i)*335
    let w=2+10*rand(600+i)
    rect(x,y,w,w*.71,paper)
    if(i%23===0)sparkle(x,y,w*3,paper,t*.2)
  }
  if(close) return
  for(let i=1;i<17;i+=2){
    let x=i*125-270+sin(i*2+t*1.6)*38, y=546+rand(i)*54, s=.24+rand(i+17)*.29
    if(abs(x-800)<198)continue
    at(x,y,s,s)
    pair(t+i,i+t*.71)
    end()
  }
  for(let i=-10;i<11;i++){
    rule(800+i*70,512,800+i*310,1120,'#83827c',1.2)
  }
  for(let j=0;j<11;j++){
    let y=518+j*j*5.25
    rule(-400,y,1900,y,paper,1)
  }
  for(let i=0;i<290;i++){
    let v=rand(i+21), x=wrap(rand(i)*2260+t*(78+v*78),2260)-332
    let y=522+v*v*596, w=7+(12+v*104)*rand(i+22)
    let h=(3+v*24)*(.7+.3*cos(i*3+t*3))
    let dx=(x-800)*h/(y-380)
    poly(i%37?paper:fire,x,y,x+w,y,x+w+dx,y+h,x+dx,y+h)
    if(i%48===0)sparkle(x,y,(12+56*pulse)*(.8+.2*sin(t*7+i)),paper,.23)
  }
}
function hall(t,pulse){
  const zoom=.88+.23*ease(1,15,t)
  at(800,482,zoom,zoom)
  c.translate(-800,-453)
  room(t,pulse)
  for(let side of [-1,1]){
    let tom=side===1
    let travel=ease(tom?1:0,tom?11:9,t)
    let x=800+side*(103+133*(1-travel))+10*sin(t*1.8+side)
    let y=726+12*side+25*travel
    let s=(tom?.91:1)*(.86+.14*travel)
    let a=t*(tom?3.98:4.4)+side
    let f=mix(a,Math.round((tom?11*3.98+1:9*4.4-1)/PI)*PI+.4,ease(.79,1,travel))
    at(x,y,-side*s,-s*.72)
    man(tom,t,f,false,true)
    end()
    at()
    c.beginPath();c.moveTo(x-38,516);c.lineTo(x+31,516)
    c.lineTo(x+83,y+8);c.lineTo(x-71,y+8);c.closePath();c.clip()
    for(let j=0;j<58;j++)rect(x-90,516+j*4.4,180,3.3+sin(j*.32+t),paper)
    end()
    at(x,y,-side*s,s,.013*sin(a))
    man(tom,t,f)
    end()
    for(let i=0;i<22;i++){
      let u=wrap(i*1.72+t*.87,22)
      rect(x-65+rand(i)*81,y+u*11,rand(i+63)*74,rand(i+99)*4,paper)
    }
    let p=t*1.05+side
    at(800+side*(537+57*sin(p)),851,side*1.23,1.23)
    pair(t+side,p)
    end()
  }
  end()
}
function partner(t,side) {
  const s=sin(t*1.26+side)
  at(0,0,1,1,.09*s)
  cut('M-32 65 C-35 20 -37 -8 -8 -18 Q15 -31 29 0 Q42 20 29 49 L21 65 L50 77 Q78 83 73 143 L73 203 Q100 302 141 570 L-118 570 Q-117 365 -83 332 Q-84 227 -58 190 Q-88 130 -70 96 Q-61 79 -31 75Z')
  if(side>0){
    cut('M-43 96 C-48 69 -52 38 -43 11 Q-41 -19 -10 -24 C19 -33 38 -11 39 18 C41 50 50 75 55 99 Q41 108 25 95 L28 101 Q-26 110 -43 96')
  }else {
    cut('M-34 52 C-44 37 -48 14 -41 5 C-43 -8 -37 -21 -26 -20 Q-16 -36 2 -29 Q17 -36 27 -18 C44 -13 47 9 38 30 Q49 61 24 75 Q8 63 -18 73Z')
  }
  for(let i=0;i<10;i++){
    at(i*1.9,1.8*sin(i))
    stroke(side>0?'M-22 -15 Q-41 7 -33 40 Q-24 68 -27 92':'M-6 -19 Q-27 -18 -29 -9 Q-35 -2 -29 6 M-29 24 Q-30 39 -23 42 Q-16 49 -21 55',paper,.17+.17*rand(i))
    end()
  }
  stroke('M-58 103 Q-50 88 -32 88 M-33 104 Q-11 129 34 108 M36 85 Q54 81 66 96',paper,.65)
  at(0,0,1,1)
  cut('M59 107 Q91 107 94 133 L84 182 Q80 205 55 201 L9 143 L11 124Z',side>0?paper:ink)
  stroke('M62 110 Q96 115 86 146 L78 171 Q73 187 58 180 L7 138',side>0?ink:paper,.94)
  cut('M16 116 L14 136 L-4 138 L-27 143 Q-33 144 -31 140 L-16 134 L-36 138 Q-44 138 -40 134 L-18 126 L-42 131 Q-49 131 -45 126 L-21 119 L-42 121 Q-49 119 -43 116 L-17 111 L-31 106 Q-35 102 -30 102 L-12 105 Q-1 111 16 116Z',paper)
  stroke('M13 115 L7 137 M-35 127 L-27 125 M-33 118 L-24 116 M-30 133 L-23 131',ink,.53)
  end()
  end()
}
function dance(t,pulse){
  let focus=ease(3,9,t), close=ease(7,14,t)
  const z=1.49+2.3*focus+1.2*close
  rect(0,0,1600,1000,ink)
  at(800,487,1.68,1.68)
  c.translate(-800+121*sin(t*.43),-295+22*sin(t))
  room(t+17,pulse,true)
  end()
  at(800,461,1,1,.05*sin(t*.8))
  wash(.62+focus*.38)
  poly(paper,-307,-630,258,-630,463,697,-397,699)
  end()
  for(let side of [-1,1]){
    let tom=side>0, beat=t*1.73+side*.7
    let turn=1-ease(tom?5.7:4,tom?8.3:6.7,t)
    let sx=sin(beat)
    let distance=mix(98+sx*17,47+3*sin(t*.91),focus)
    let x=800+side*z*distance
    let y=321+58*focus+side*(29+13*focus)+z*(5*cos(beat))
    at(x,y,-side*z,z,-side*(.022*sin(beat)+.04*turn))
    if(z<3.75){leg(6,182,0,0,false);leg(-10,181,-.2,0,true);rect(-28,390,55,156)}
    at(0,0,1,1,.22*turn+.07*cos(beat*.68)+side*.085*focus)
    face(tom,t+2,turn,true)
    end()
    jacket(tom,t)
    let swing=cos(beat*.69+side*.4)
    at(mix(43*swing,-65+8*swing,focus),mix(29,62,focus)+5*sx,1.04,1.04)
    partner(t,side)
    end()
    end()
  }
  const pass=t*324-530
  if(pass<2080&&pass>-385){
    at(pass,245+48*cos(t*3),4.27,4.27,.09)
    partner(t,-1)
    end()
  }
}
function bus(t,pulse){
  rect(0,0,1600,1000,ink)
  const bounce=3*cos(4.7*t)+1.4*sin(12*t)+sin(32*t)
  at(799,485+bounce,1,1,.006*sin(t*2.2)-.025)
  rect(-910,-392,1820,625,paper)
  rect(-910,-354,1820,5)
  rect(-910,-345,1820,2)
  for(let j=-2;j<=2;j++){
    let x=wrap(j*530-t*71+1450,2650)-1390
    rect(x,-199,382,440,'#b3b2aa')
    hatch(x,-199,382,117,0,3,.84,ink,0)
    for(let i=0;i<6;i++)for(let f=0;f<4;f++){
      let k=i*7+f+j*91
      rect(x+21+i*59,-169+f*103,27+rand(k)*9,53,rand(k)>.34?ink:paper)
    }
  }
  for(let i=0;i<34;i++){
    let x=wrap(rand(i)*2200-t*299,2200)-1090
    let y=rand(i+6)*426-235
    rect(x,y,42+rand(i+7)*175,2+rand(i)*12,i%9?paper:fire)
  }
  for(let j=0;j<5;j++){
    let x=wrap(j*419-451*t,2095)-1100
    poly(ink,x,-306,x+8,-306,x+30,238,x+12,238)
    rect(x-59,-307,94,11,fire)
    sparkle(x-40,-302,18+13*sin(t*4+j),fire)
  }
  at();wash(.57)
  rect(-900,-317,1800,552,paper)
  end()
  for(let side of [-1,1]){
    let tom=side===1
    let sees=ease(tom?5.3:2,tom?8:5.8,t)
    let a=side*151+sin(t+side)*4
    at(a,-99+side*24+sin(t*3)*3,-side*2.72,2.72,side*.04)
    at(0,0,1,1,.31-.39*sees+.028*sin(t*1.21))
    face(tom,t,.72-.72*sees,true,true)
    end()
    jacket(tom,t,true)
    if(tom){
      stroke('M-27 25 Q-57 41 -65 72 L-57 110 M-57 58 L-49 102',paper,1.25)
    }
    end()
    at(side*535,10,side,1)
    cut('M-77 260 L-82 -14 Q-91 -86 -25 -96 L208 -108 Q250 -106 254 -41 L271 260Z')
    stroke('M-60 256 L-69 -23 Q-66 -77 -28 -77 L209 -91 Q234 -91 237 -41',paper,4)
    end()
  }
  rect(-900,220,1800,445)
  for(let i=0;i<95;i++) {
    let y=rand(i+6)*490-305,x=rand(i+2)*1700-850
    at();wash(.12+rand(i)*.31)
    rule(x,y,x+rand(i+11)*157,y-rand(i+7)*1.8,i%3===0?ink:paper,.4+rand(i))
    end()
  }
  for(let j=0;j<2;j++){
    let x=wrap(j*1260-t*811+900,2520)-1230
    at();wash(.18)
    poly(fire,x-42,-318,x+14,-318,x+260,216,x+51,216)
    end()
    for(let i=0;i<17;i++){
      let y=rand(i)*408-235
      rect(x+rand(i+2)*87,y,rand(i+13)*358,1+rand(i+10)*6,i%5?fire:paper)
    }
    rect(x+16,-324,8,543,fire)
    sparkle(x+20,30,74+pulse*40,fire,.2)
  }
  for(let i=-1;i<=1;i++){
    let x=523*i
    for(let y of [-317,220]){
      at(x,y,1,y<0?1:-1)
      cut('M-68 -12 L67 -12 L67 0 Q16 0 16 46 L-16 46 Q-16 0 -68 0Z')
      end()
    }
    rect(x-17,-390,34,610)
    rect(x-10,-392,3,611,paper)
    rect(x+11,-392,1,611,paper)
  }
  rect(-910,-335,1820,19)
  rect(-910,218,1820,33)
  for(let i=0;i<4;i++)rect(-900,235+i*11,1800,i===1?6:1,paper)
  rect(-900,389,1800,15,paper)
  rect(-900,416,1800,3,paper)
  for(let j=-1;j<=1;j+=2){
    at(j*393,0)
    stroke('M0 550 L0 177 Q0 127 52 127 L122 127',ink,32)
    stroke('M-7 555 L-7 177 Q-7 121 52 121 L122 121',paper,6)
    end()
  }
  end()
}
function circle(x,y,r,w,col=ink){
  c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.arc(x,y,r,0,tau);c.stroke()
}
function wheel(t,r,x,y){
  at(x,y,r/180)
  for(let side of [-1,1]){
    at(0,0,side,1)
    cut('M-5 0 L5 -4 L77 216 H48Z')
    cut('M8 28 L65 209 H53Z',paper)
    hatch(14,69,7,11,4.2,13,1.8,ink,.83)
    end()
  }
  circle(0,0,180,3)
  circle(0,0,171,1.7)
  circle(0,0,143,1.5)
  circle(0,0,68,2.3)
  const n=28, phase=t*.24+t*t*.019
  if(!forms.has('lattice')){
    const lattice=new Path2D()
    for(let i=0;i<n;i++){
      lattice.addPath(path('M0 3 V-181 M0 -68 L40 -175 M0 -68 L-40 -175 M0 -145 L40 -175 M0 -145 L-40 -175 M0 -24 L-15 -66'),new DOMMatrix().rotate(i*360/n))
    }
    forms.set('lattice',lattice)
  }
  at(0,0,1,1,phase)
  stroke(forms.get('lattice'),ink,1.11)
  end()
  for(let i=0;i<n;i++){
    let a=phase+tau*i/n
    at(180*sin(a),-180*cos(a),1,1,.084*cos(3*t+i))
    dot(0,0,4)
    cut('M-2 -1 H2 V6 L12 10 H-12 L-2 6Z M-10 11 H-8 V19 H8 V11 H10 V23 L6 26 H-6 L-10 23Z')
    dot(-2,16,2.7)
    end()
  }
  dot(0,0,18)
  circle(0,0,11,2,paper)
  dot(0,0,4,fire)
  end()
}
function pier(t){
  rect(-280,494,2190,17)
  for(let i=-1;i<=23;i++){
    let x=i*82
    rect(x,509,6,98)
    rect(x-8,516,22,5)
    rule(x,510,x+82,602,ink,4)
    rule(x,598,x+82,510,ink,2)
    for(let j=0;j<8;j++)rect(x+j*10.25,475,1.6,19)
    if(i%2===0){
      rect(x,400,3,97)
      dot(x+1.5,396,6)
      dot(x+1.5,396,4,paper)
      strokeAt(x,404,'M0 0 Q84 94 164 0',ink,1.2)
      for(let j=1;j<15;j++)dot(x+j*164/15,406+188*(j/15)*(1-j/15),1.95)
    }
  }
  rect(-300,474,2230,3)
  for(let k=0;k<4;k++){
    let s=[.93,1.31,.75,1.07][k]
    at([115,383,1213,1466][k],494,s)
    cut('M-117 0 L-117 -86 L-126 -87 L-126 -96 L-69 -122 L-44 -122 L-44 -135 Q-72 -172 -19 -191 Q-3 -199 0 -219 Q3 -199 19 -191 Q72 -172 44 -135 L44 -122 L69 -122 L126 -96 L126 -87 L117 -86 L117 0Z')
    rule(0,-210,0,-274,ink,2)
    poly(ink,1,-273,34,-273+5*sin(t*3+k),58,-265+7*sin(t*4),1,-255)
    for(let i=-4;i<=4;i++){
      at(i*24,0)
      cut('M-8 0 L-8 -55 Q-8 -65 0 -76 Q8 -65 8 -55 L8 0',paper)
      end()
    }
    rect(-120,-91,240,2,paper)
    hatch(-42,-133,83,4,0,3,1,paper,0)
    stroke('M-28 -140 Q-40 -175 -13 -190 M-36 -140 Q-50 -168 -26 -184 M4 -140 L2 -188',paper,1)
    end()
  }
}
function strokeAt(x,y,d,col,w){at(x,y);stroke(d,col,w);end()}
const shards=[
 'M-4 -6 H3 V-4 H-1 V0 H2 V1 H-1 V6 H-4Z',
 'M-6 -6 H2 Q7 -6 7 0 Q7 5 0 6 Q4 4 3 0 Q4 -5 -6 -5Z',
 'M-3 -6 H3 V-5 H1 V6 H-2 V-5 H-3Z',
 'M-5 -4 V3 L0 7 L-2 2 V-4 Z M4 -6 V2 H5 V-6Z',
 'M-6 -3 H2 V-2 H-6 Z M-3 1 H6 V4 H-3Z',
 'M-2 -6 H3 L5 0 H2 V5 L-2 2Z',
 'M-3 -6 H-1 V6 H-3 Z M0 -6 H1 V6 H0 Z M2 -6 H5 V6 H2 Z'
]
function spray(x,y,k,s,r,color) {
  if(k%13===0){sparkle(x,y,s*27,color,r*.17);return}
  at(x,y,s,s,r)
  cut(shards[k%7],color)
  end()
}
function surge(t,side,pulse) {
  const rise=ease(4,11,t), fall=ease(11.3,15,t)
  at(800+side*(942-452*rise-240*fall),618,-side*(.64+.47*rise+.5*fall),.17+.83*rise-.36*fall,.08*side*sin(t))
  cut('M-1200 -560 Q-610 -130 -275 -431 C-52 -633 154 -490 169 -346 C111 -413 14 -362 28 -244 Q60 -41 309 2 L327 85 L-1000 85Z')
  for(let i=0;i<16;i++){
    let u=i/21
    at(-11*i,-3*i,1.04+.1*u,.97-.43*u,.013*i)
    stroke('M-563 -314 C-271 -313 -74 -683 119 -406 C-75 -504 -116 -60 306 29',paper,.8+(1+sin(t*3-i))*.87)
    end()
  }
  for(let i=0;i<139;i++){
    const u=wrap(rand(i)+t*.145,1), f=rand(i+73)
    let x=-392+752*u+94*f*sin(u*4+i)
    let y=-173-266*sin(PI*u)-132*f+62*u*u+f*75*cos(i*8+t*2)
    let s=.4+rand(i+24)*1.7
    spray(x,y,i,s,t*(f-.5)*4+i,y<-437||x>125?ink:paper)
    if(i%5===0)sparkle(x+35,y-143,s*(11+10*pulse),i%65?ink:fire,i+t*.46)
  }
  end()
}
function promenade(t,pulse){
  const apex=ease(5.3,11,t), after=ease(11.4,15,t)
  const spin=t*.38+apex*1.2
  at(800,500,1,1,.018*sin(t*.53)+apex*.036*sin(t*1.1))
  c.translate(-800,-500)
  rect(-250,540,2100,450)
  for(let j=0;j<92;j++){
    const x=wrap(rand(j)*2050-35*t,2050)-210
    rect(x,547+rand(j+21)*100,32+rand(j+77)*148,1.9,paper)
  }
  at(-18*t,0)
  wheel(t,214+67*apex,873,262-56*apex)
  pier(t)
  end()
  for(let i=0;i<36;i++){
    let x=wrap(rand(i+62)*1810-11*t,1810)-135, y=rand(i+19)*368
    let r=(1+sin(i+spin*4))*(3+rand(i)*12)
    sparkle(x,y,r,ink,t*.34+i)
  }
  for(let side of [-1,1])surge(t,side,pulse)
  cut('M-230 584 Q97 571 584 611 Q907 631 1350 584 L1850 537 V1250 H-230Z',paper)
  for(let j=0;j<19;j++){
    let y=602+j*j*1.48
    let xoff=wrap(t*(55+j*8),111)
    for(let i=0;i<17;i++){
      let x=111*i-xoff-96
      let y1=y-abs(x-800)*.047+rand(i*52+j)*11
      let w=rand(i+29*j)*88
      rect(x,y1,w,1+rand(j)*2.2, j<4?paper:ink)
    }
  }
  const shingle=new Path2D()
  for(let j=0;j<450;j++){
    let f=rand(j+39)
    let x=wrap(rand(j+81)*2020-t*(39+188*f),2020)-210
    let y=658+f*f*449-abs(x-800)*.069
    let w=1+rand(j)*f*24
    shingle.moveTo(x-w,y);shingle.lineTo(x-w*.2,y-w*.24);shingle.lineTo(x+w*.9,y-w*.14)
    shingle.lineTo(x+w,y+w*.12);shingle.lineTo(x+w*.15,y+w*.28)
  }
  cut(shingle)
  const scale=.65+.24*apex+.04*after
  for(let side of [-1,1]){
    const tom=side>0
    let x=753+6*t+side*(61+14*sin(t*.36))+4*sin(t*3)
    let y=746+side*16+11*sin(t*.42)+42*apex
    let s=scale*(tom?.93:1)
    let phase=t*4.57+(tom?.72:0)
    poly(ink,x-35,y,x+37,y-4,x+32,y+2,x-167,y+24)
    dot(x,y-403*s,46*s,paper,59*s)
    at(x,y,s,s,.046+.011*cos(phase))
    man(tom,t,phase)
    end()
  }
  for(let i=0;i<90;i++){
    let u=wrap(rand(i)+.18*t,1)
    let a=i+u*4
    let x=800+(255+rand(i)*739)*cos(a)
    let y=461+(325+rand(i+25)*390)*sin(a)
    if(x>654&&x<964&&y>272&&y<794)continue
    spray(x,y,i,.15+apex*(1.8+rand(i+4)*2.4),a*2+t,i%41?ink:fire)
  }
  end()
}
function saltDot(x,y,r) {
  const cy=Math.round(y),cx=Math.round(x)
  const range=Math.min(13,Math.floor(r))
  for(let j=Math.max(-cy,-range);j<=range && cy+j<1000;j++){
    const row=(cy+j)*1600
    const w=Math.round(sqrt(r*r-j*j))
    const end=Math.min(1600,cx+w+1)
    for(let i=Math.max(0,cx-w);i<end;i++)pixels[row+i]=0xff121110
  }
}
function swell(t,pulse){
  const open=ease(0,3,t), settle=ease(4,9.93,t)
  const rolls=t*1.65
  if(!dots){
    dots=typeof OffscreenCanvas==='function'?new OffscreenCanvas(1600,1000):document.createElement('canvas')
    dots.width=1600;dots.height=1000
    raster=dots.getContext('2d').createImageData(1600,1000)
    pixels=new Uint32Array(raster.data.buffer)
  }
  pixels.fill(0xffdae9ed)
  for(let j=0;j<38;j++){
    const v=j/37
    const y0=334+676*v+23*sin(rolls+5*v)
    const a=1.3+v*7+rolls
    for(let i=0;i<=98;i++){
      let x=i*19-130
      let s=x*.0064
      let phase=s+a
      let y=y0+cos(phase)*109+44*cos(s*2+a*1.38)
      x+=80*sin(phase)
      let r=(1.4+v*7.9)*(1.45+.75*sin(phase)+.35*cos(a+s*2))
      let thin=ease(.43+rand(i+j*127)*.42,.99,settle)
      y=mix(y,499+4*j,settle)
      r*=1-thin
      if(r<.35||x<-10||x>1610||y>1010)continue
      saltDot(x,y,r)
    }
  }
  const x0=662+151*sin(.76*t),y0=507+cos(t*.9)*72
  for(let j=0;j<28;j++){
    const h=j/27,theta=2.7+4.5*h+t*1.25
    for(let i=0;i<73;i++){
      const u=(i+.6*sin(theta))/73
      let angle=3.05+u*4.23+open*.55
      let r=238+444*(1-u)*(1-u)*h-88*u+18*sin(theta+4*u)
      let x=x0+r*cos(angle)+u*201
      let y=y0+r*sin(angle)+h*141-115
      let size=(3.2+sin(theta+u*6)*2.5+2.5*h)*(.55+sqrt(1-u))
      x=mix(x,450+u*700,settle)
      y=mix(y,490-j*5,settle)
      size*=1-ease(.06+.65*rand(i*37+j),1,settle)
      if(size<.25||x<-10||y<-10)continue
      saltDot(x,y,size)
    }
  }
  dots.getContext('2d').putImageData(raster,0,0)
  c.drawImage(dots,0,0)
  for(let j=0;j<300;j++){
    let u=wrap(rand(j)+t*.17,1),f=rand(777+j)
    const a=3.62+u*4.1+open*.45
    let r=381+137*sin(3*PI*u+rolls)+74*cos(rolls*.6+f*4)+f*168
    let x=x0+r*cos(a)+u*287,y=y0+r*.63*sin(a)+99*f*sin(8*u+f*2)
    let z=rand(345+j)*2.93+.26
    z*=1-ease(.35+rand(j+304)*.46,1,settle)
    if(z<.05)continue
    spray(mix(x,88+f*1420,settle),mix(y,494-36*rand(j),settle),j,z,(a+t*2*f)*(1-settle),j%89?ink:fire)
  }
  const turn=1-settle
  for(let i=0;i<3;i++){
    const d=new Path2D()
    for(let j=0;j<=120;j++){
      let x=-175+j*16
      let y=498+375*turn+turn*(121*sin(x*.005+t*1.74+i*.12)+79*sin(x*.008+rolls*.69))+(i-1)*9
      if(!j)d.moveTo(x,y);else d.lineTo(x,y)
    }
    if(t<10)stroke(d,i===0?fire:ink,(i===1?11:2)*(1-ease(8,10,t)))
  }
}
export function paint(ctx,id,t,pulse=0){
  c=ctx
  c.save()
  rect(0,0,1600,1000,paper)
  c.lineJoin='round'
  c.lineCap='butt'
  switch(id){
    case 5:hall(t,pulse);break
    case 6:dance(t,pulse);break
    case 7:bus(t,pulse);break
    case 8:promenade(t,pulse);break
    case 9:swell(t,pulse);break
  }
  c.restore()
  c=null
}
