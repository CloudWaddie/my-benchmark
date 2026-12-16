const {sin:S,cos:K,PI,abs,sqrt,exp}=Math, TAU=PI*2,D=PI/180
let g,plate,last,seed
const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const mix=(a,b,t)=>a+(b-a)*t
const sat=t=>Math.min(1,Math.max(0,t))
function ramp(a,b,x){let t=sat((x-a)/(b-a));return t*t*(3-2*t)}
function push(x=0,y=0,r=0,w=1,h=w){g.save();g.translate(x,y);if(r)g.rotate(r);if(w!==1||h!==1)g.scale(w,h)}
function pop(){g.restore()}
function rect(x,y,w,h,f){g.fillStyle=f;g.fillRect(x,y,w,h)}
function dot(x,y,r,f,h=r){g.fillStyle=f;g.beginPath();g.ellipse(x,y,r,h,0,0,TAU);g.fill()}
function path(s,f,l,w=1){let p=typeof s==='string'?new Path2D(s):s;if(f){g.fillStyle=f;g.fill(p)}if(l){g.strokeStyle=l;g.lineWidth=w;g.stroke(p)}}
function line(x,y,a,b,f,w=1){g.strokeStyle=f;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.stroke()}
function stops(p,a){a.forEach((v,i)=>p.addColorStop(i/(a.length-1),v));return p}
function lin(x,y,u,v,...a){return stops(g.createLinearGradient(x,y,u,v),a)}
function glow(x,y,r,...a){return stops(g.createRadialGradient(x,y,0,x,y,r),a)}
function halo(x,y,r,...a){rect(x-r,y-r,2*r,2*r,glow(x,y,r,...a))}
function speckle(n,inks,h=1){
 for(let i=0;i<n;i++){
  let x=rand()*1920-160,y=rand()*1280-140,r=.35+rand()**4*2.2
  rect(x,y,r,r*h,inks[i%inks.length])
 }
}
function sky(sun){
 let x=800,y=sun?409:236
 rect(-160,-140,1920,1280,lin(0,-140,0,1140,'#02121e','#085267','#64c3bc','#f9d386','#375665'))
 halo(x,y,970,'#fffeda','#fff1ae','#efd285b0','#49958c35','#03283800')
 seed=245
 for(let i=0;i<3300;i++){
  let a=rand()*TAU,r=180+rand()*780
  push(x,y,a)
  rect(r,-.4,rand()*360,rand()**5*4+.4,i%3?'#fffbbb11':'#16120909')
  pop()
 }
 for(let i=0;i<54;i++){
  let x=rand()*2100-300,y=-80+rand()*960,w=48+rand()**2*510
  push(x,y,-.15+.23*rand(),w/250,.05+rand()**3*.8)
  for(let j=0;j<64;j++){
   let u=rand()*240,v=rand()*21*S(u*.013)+S(u*.05)*5
   dot(u,v,rand()*85, j%5?'#ffffdb10':'#3d536509',rand()*2.2+.2)
  }
  pop()
 }
 if(sun){
  halo(x,y,580,'#fffde7','#fffff4','#fffddd','#ffdf99b0','#ffeab100')
  dot(x,y,317,lin(0,90,0,726,'#fffde3','#ffffef','#fffddd','#ffedb0'))
  for(let i=0;i<38000;i++){
   let a=rand()*TAU,r=317+(rand()-.18)*rand()**2*130
   dot(x+K(a)*r,y+S(a)*r,rand()**4*2.1+.15,i%4?'#ffffe670':'#ffab4b2a')
  }
  for(let i=0;i<36;i++){
   let r=318+i*i*.16
   g.beginPath();g.arc(x,y,r,i*2,i*2+rand()*3);g.strokeStyle='#fff9cc60';g.lineWidth=rand()*.9;g.stroke()
  }
 }
 speckle(115000,['#fffbc91a','#142a4010','#fff6d922'],.66)
}
function getPlate(c,id){
 if(last!==id){
  release()
  plate=typeof OffscreenCanvas!=='undefined'?new OffscreenCanvas(1920,1280):document.createElement('canvas')
  plate.width=1920;plate.height=1280
  g=plate.getContext('2d');g.translate(160,140)
  if(id===33)galaxy();else sky(id===32)
  last=id
 }
 g=c
}
export function release(){plate=null;last=null}

const navy='#05141f',scarlet='#ef482f'
function drop(x,y,r){
 dot(x,y,r,'#05273670',r*1.36)
 dot(x+.15*r,y+.36*r,.72*r,'#ffd58488',r*.76)
 dot(x-r*.28,y-.64*r,r*.36,'#fffedc',r*.28)
}
function hand(x,y,z,side,reach,grip,t){
 push(x,y,-side*reach*.18,z*side,z)
 let arm='M-40 53 Q-23 92 -25 134 C-46 248 -48 281 -33 387 L-26 1270 L191 1270 C129 533 83 320 69 214 Q50 124 43 79 L42 39Z'
 path(arm,lin(-42,30,88,14,'#ffc568','#bc5932','#833022','#421e20','#19202b','#021520'))
 push()
 g.clip(new Path2D(arm))
 rect(-66,63,136,115,lin(0,83,0,178,'#140f1d','#351722ec','#561e1f00'))
 seed=1413
 for(let j=0;j<685;j++){
  let x=rand()*123-41,y=rand()*440+78
  rect(x,y,.52+rand()*.86,.57+rand()*1.49,j%4?'#20051535':'#fdd29652')
 }
 pop()
 path('M-22 115 C-13 150 -30 191 -24 258 Q-23 169 -9 138 L-2 105 M16 95 Q53 214 55 332 Q52 170 16 95','#ed8f4938')
 path('M-26 117 Q-53 227 -34 336 Q-42 204 -17 119','#ffdd8e')
 path('M-21 125 Q-10 137 23 119 M-23 127 Q-12 139 7 127 M21 125 L46 116',null,'#18132279',1.5)
 let skin=lin(-65,-25,43,55,'#ffdc7a','#f18c44','#9e432c','#552124','#101c29')
 path('M-25 116 C-28 82 -51 71 -54 45 L-56 8 Q-55 -9 -39 -11 L9 -15 Q36 -17 44 8 C54 38 39 63 47 103 Q15 105 -25 116Z',skin)
 push(-46,60,-.76*(1-grip))
 path('M17 -33 Q-10 -27 -18 -53 C-32 -74 -42 -50 -32 -28 Q-29 -9 -6 5 Q20 26 28 37Z',lin(-29,0,11,5,'#ffc967','#bc5131','#8e382e'))
 path('M-29 -51 Q-22 -56 -18 -45 L-15 -33 Q-25 -29 -29 -38Z','#ffc87999')
 pop()
 for(let j=3;j>=0;j--){
  let xx=-40+23*j,yy=[-9,-16,-12,2][j],len=[59,65,59,47][j]
  let a=1-sat(grip*1.22-j*.065)
  push(xx,yy,(j-1.5)*(.032+.17*a),j===3?.81:1,1)
  let dy=-len*a-10
  g.beginPath();g.moveTo(-12,24)
  g.bezierCurveTo(-14,8,-12,dy*.52,-9,dy+6)
  g.quadraticCurveTo(-7,dy-8,2,dy-4)
  g.quadraticCurveTo(11,dy-3,10,dy+7)
  g.quadraticCurveTo(12,6,12,21);g.lineTo(6,38);g.lineTo(-9,34)
  g.fillStyle=lin(-11,-12,14,-8,'#ffd26d','#ba5333','#862e23','#3b1b1e');g.fill()
  path('M-10 8 Q-6 -10 3 -5 M-8 4 Q-1 -2 4 0',null,'#ffb34c9e',1.4)
  if(a>.3){
   push(0,dy+4)
   path('M-6 12 L-7 2 Q-1 -6 6 1 L6 12 Q0 16 -6 12','#f6b07b')
   path('M-6 3 Q-3 -2 4 1 M-9 20 Q-5 17 1 18 M-10 22 L-5 21',null,'#ffde9c',.8)
   path('M-8 36 Q0 31 10 36 M-7 32 L1 31 M2 39 L7 38',null,'#681e1e9e',1.12)
   pop()
  }
  pop()
 }
 path('M-38 13 Q-32 64 -13 91 L-28 28 M-12 6 L-1 88 L-6 36 M13 16 L12 85 L20 26','#ffbb7240')
 path('M-52 12 Q-47 2 -40 5 M-25 -8 Q-22 -16 -15 -13 M-2 -7 L6 -12 M21 1 L28 1',null,'#ffe79a',2)
 seed=side===1?1002:942
 for(let i=0;i<56;i++){
  let v=rand()*318-9,u=rand()*(v<89?66:58)-20
  if(v>140)u+=rand()*(v-125)*.14
  drop(u,v+S(i+t*2)*1.4,.77+rand()**4*4)
 }
 g.clip(new Path2D(arm))
 let cast=54*S(t*4.35+side)
 g.translate(0,cast)
 path('M-57 270 L108 194 115 260 -57 351Z','#04142167')
 pop()
}
function rung(y,s,i){
 let r=.047*s
 if(r<1)return
 push(0,y,0,r)
 rect(-20,-1,40,2.07,lin(0,-1,0,1,'#ffdd83','#e84324','#a71c16','#551821','#180f1e','#39211f'))
 rect(-19,-.89,36,.06,'#ffed99')
 if(s>134){
  seed=i*7253
  for(let j=0;j<48;j++){
   let u=rand()*38-19,v=rand()*1.52-.91
   rect(u,v,rand()**3*1.55+.02,.02+rand()*.07,j%4?'#320c1a77':'#ffb34aa8')
  }
  for(let side of [-1,1]){
   push(side*18.85,0,0,side,1)
   rect(-.54,-1.22,1.9,2.5,lin(0,-1.3,0,1.2,'#ffbb55','#9e2c1c','#2f1922','#100e1c'))
   rect(-.55,-1.1,.12,2.2,'#390e18');rect(-.72,-.88,.09,1.64,'#ec612f')
   pop()
  }
 }
 pop()
}
function rail(side,climb){
 push(0,0,0,side,1)
 g.transform(1,0,.927,1,0,0)
 let a=['#fcbb59','#cd331c','#751d1e','#220f1a','#061522','#0c1c24']
 for(let j=0;j<a.length;j++){
  let k=-.073+j*.025,l=k+.026
  path(`M0 0L${k*1400} 1400H${l*1400}Z`,a[j])
 }
 seed=1326
 for(let j=0;j<33;j++){
  let u=rand()*.097-.065,v=rand()*1200,w=rand()*360+12
  line(u*v,v,u*(v+w),v+w,j%3?'#2c111845':'#ffaf424f',.65+rand()*2)
 }
 for(let j=-1;j<12;j++){
  let d=Math.floor(climb)+j-climb
  if(d<.7)continue
  let y=730/d
  push(0,y,0,y/360)
  rect(-24,-15,53,31,'#250f18');rect(-24,-13,46,24,'#8a2518')
  rect(-23,-13,9,24,'#f04a21')
  dot(-3,0,9,'#161622');dot(-4,-2,6,'#a34023');dot(-6,-4,3,'#ffba56')
  pop()
 }
 pop()
}
function ladder(t,pulse){
 let q=.24+1.39*t-.067*S(1.39*t*TAU),a=q*PI
 let x=800+S(a)*39,y=38+9*K(a*2),r=.075*S(a+.47)-.045
 push(0,12*S(a*.42))
 g.drawImage(plate,-160,-140)
 pop()
 push(x,y,r)
 let sx=86*S(.81*t+.16),sy=256+143*S(t*1.17-.6)+24*S(2*a)
 halo(sx,sy,412,'#ffffed','#fff4ada0','#ffdb6e38','#ffe07b00')
 dot(sx,sy,42,'#ffffe5')
 let top=730/(13.75-q)
 for(let side of [-1,1]){
  push(0,0,0,side,1)
  path('M5 9 L2120 531 L2090 658 L6 18Z','#06202a')
  path('M9 17 L2090 658 L1920 620Z','#ffcb69')
  path('M5 9 L2120 1000 L1965 1063 L6 18Z','#06202a')
  path('M8 8 L1700 1196 L1630 1220Z','#1a212c')
  for(let i=14;i>=Math.floor(q);i-=2){
   let d=i-q
   if(d<.48)continue
   let z=730/d
   push(0,0,0,z)
   path('M.94 .96L2.35 .61L2.4 .74L.94 1.05Z','#0b1c25')
   path('M.94 .96L2.35 .61L2.34 .64L.94 .98Z','#a54327')
   path('M1 1 L2.04 1.12 L2.04 1.21 L1 1.07Z','#0a1921')
   pop()
  }
  pop()
 }
 rect(-1200,-300,2400,300+top,lin(0,top-100,0,top,'#07111b','#1c2730','#604432','#171922'))
 rect(-1200,top-6,2400,6,'#f5b156')
 for(let i=-11;i<=11;i++)line(i*top*1.04,top,i*top*.58,-30,'#0b1822',7)
 for(let i=14;i>=Math.floor(q);i--){
  let d=i-q
  if(d>.57&&730/d<top+1130)rung(730/d,730/d,i)
 }
 rail(1,q);rail(-1,q)
 let gap=abs(730/sy+q-Math.round(730/sy+q))
 let flash=sat(gap*4)*(.78+.22*pulse)
 g.globalAlpha=.16+.75*flash
 halo(sx,sy,187,'#ffffed','#fffbd6ab','#ffca5833','#ffcb5500')
 push(sx,sy,.12,1,.053)
 halo(0,0,670,'#fffbe6','#fff4a44a','#ff9b3e00')
 pop()
 g.globalAlpha=1
 for(let side of [-1,1]){
  let n=Math.floor((q+2.27-(side>0?1:0))/2)*2+(side>0?1:0),d=n-q
  let l=ramp(1.22,.39,d),u=S(l*PI)
  let z=mix(730/Math.max(.96,d),730/(d+2),l)-46*u
  let reach=1-ramp(.15,.5,l)+ramp(.63,.96,l)
  hand(side*(.317*z+40*u),z,(z/394)*(1+.27*u),side,u,reach,t)
 }
 seed=721
 for(let j=0;j<43;j++){
  let k=(rand()+t*(.39+rand()*.44))%1,z=180+822*k*k
  drop((rand()-.5)*(z*.88)+S(k*3)*30,z,k*(1+rand()**4*6))
 }
 pop()
}
function hermite(p,a,b,q,t){
 return a+.5*t*(b-p+t*(2*p-5*a+4*b-q+t*(3*a-p-3*b+q)))
}
function cycle(arr,x){
 let n=arr.length,i=Math.floor(x*n)
 return arr[i].map((a,j)=>hermite(arr[(i+n-1)%n][j],a,arr[(i+1)%n][j],arr[(i+2)%n][j],x*n-i))
}
const strides=[
 [37,-4,5,-36,48],[27,-23,0,-46,34],[1,-30,8,-32,54],[-24,-39,54,-9,80],
 [-32,-100,84,21,115],[0,-119,67,34,121],[49,-83,49,26,102],[60,-21,23,-4,79]
]
const poses=[
 [-.42,19,40, -1,-29,12,-33,54,49,-83,49,26,102],
 [-.23,23,23, 39,-22,1,-65,-31,-14,-99,64,-45,-28],
 [-.12,20,12, 3,-19,7,-72,-83,44,-68,61,36,110],
 [0,18,3, -23,-25,66,-59,-66,77,-26,62,108,136],
 [.53,18,-13, -35,-53,64,-83,-104,80,-11,61,137,159],
 [1.38,25,-27, -32,-70,65,-109,-127,53,-23,64,141,149],
 [2.12,38,-31, -31,-69,61,-109,-121,19,-24,76,133,140],
 [3,56,-20, -46,-76,46,-97,-99,-11,-41,76,117,125],
 [4,78,-12, -62,-112,2,-50,-33,-49,-63,37,95,107],
 [4.99,109,-5, -82,-139,-28,6,29,-72,-93,7,69,80],
 [6.26,155,9, -135,-179,-71,28,4,-111,-166,-54,-10,39],
 [7,176,18, -138,-218,-107,57,37,-82,-194,-104,-22,-2],
 [8,213,3, -187,-227,-125,119,121,-181,-209,-121,20,0],
 [9.4,232,-11, -214,-257,-161,158,165,-183,-208,-117,34,29],
 [11,194,-16, -173,-211,-131,94,84,-149,-172,-82,8,0],
 [12.5,165,7, -135,-206,-109,57,30,-117,-137,-45,-4,-7],
 [14.5,181,4, -166,-203,-116,15,4,-167,-173,-83,-14,-6]
]
function pose(u){
 let f=(u/.558+20.34)%1
 let p=[16+2*K(f*TAU*2),-7+2*S(f*TAU),...cycle(strides,f),...cycle(strides,(f+.5)%1)]
 if(u<=-.42)return p
 let j=1
 while(j<poses.length-1&&u>poses[j][0])j++
 const a=poses[j-1],b=poses[j],s=sat((u-a[0])/(b[0]-a[0]))
 return p.map((v,i)=>mix(v,hermite(poses[Math.max(0,j-2)][i+1],a[i+1],b[i+1],poses[Math.min(poses.length-1,j+1)][i+1],s),ramp(-.42,-.23,u)))
}
function child(x,y,z,u,ghost){
 let p=pose(u),air=ramp(-.28,.7,u),dark=u>4
 let front=ghost|| (dark?'#123c49':'#14232e'),back=ghost||'#080f19',light=ghost|| (dark?'#90fbe6':'#f3b156')
 push(x,y,0,z)
 function leg(i,f){
  let a=p[i]*D,b=p[i+1]*D,d=p[i+2]*D
  push(i===2?2:-2,0,-a)
  path('M-8 -3 C-10 3 -7 12 -6 17 Q-4 24 -4 33 Q0 39 4 35 C5 31 9 19 8 8 Q7 -5 -1 -6Z',f)
  if(!ghost)path('M-7 12 Q-6 14 -4 31 L-3 23 M7 2 Q9 9 5 22 L6 11',i===2?'#9f5236':light)
  push(0,33,a-b)
  path('M-3 -1 C-5 5 -6 9 -5 14 Q-2 24 -2 32 L2 33 L3 19 Q3 13 4 5 Q6 -5 1 -5 Q-2 -5 -3 -1Z',f)
  if(!ghost)path('M-5 7 Q-6 15 -2 26 L-3 15 M4 5 L2 31 L2 14',light)
  push(0,32,b+d)
  path('M-2 -2 Q-5 5 -2 5 L11 5 Q16 4 12 2 L6 1 L2 -2Z',f)
  if(!ghost)path('M-3 4 Q2 5 13 4 Q10 6 -2 5Z',light)
  pop();pop();pop()
 }
 function arm(i,f){
  let a=p[i]*D,b=p[i+1]*D
  push(40*S(p[0]*D)+(i===5?-2:2),-40*K(p[0]*D),-a)
  path('M-5 0 Q-6 6 -4 13 L-3 23 Q0 27 3 23 Q5 10 5 0 C5 -8 -5 -7 -5 0Z',f)
  if(!ghost)path('M-4 -3 Q-7 -1 -3 18 L-3 5 M5 -1 Q6 7 3 17Z',light)
  push(0,23,a-b)
  path('M-3 -1 Q-4 7 -1.6 21 Q0 23 1.7 21 C2 16 5 7 3 0 Q0 -5 -3 -1Z',f)
  if(!ghost)path('M-3 0 Q-4 8 -1.5 19 L-2 6',light)
  push(0,20,.22*K(u*3+i))
  if(air<.3)path('M-2 0 Q-4 3 -2 7 Q1 9 3 6 L4 3 L1 -1Z',f)
  else path('M-1.6 0 L-4 5 Q-4 6 -3 6 L-2 4 L-2 7 L-3 11 L-2 11 L-.5 7 L-.4 12 L.5 12 L1 7 L2 11 L2.8 10 L2.4 6 L4 9 L4 7 L2 2 L1 0Z',f)
  pop();pop();pop()
 }
 leg(7,back);arm(10,back);leg(2,front)
 push(0,0,p[0]*D)
 path('M-5 -55 Q-4 -44 -9 -42 L-4 -33 L7 -35 Q3 -45 5 -54Z',front)
 let red=ghost||lin(-10,0,10,0,'#721120','#dd2424','#ff4124','#ff7241')
 path('M-9 -43 Q-9 -32 -8 -22 C-8 -16 -14 -6 -10 1 Q-7 8 -1 6 Q3 3 5 -2 L10 -4 C10 -9 7 -14 8 -22 Q11 -36 5 -44 L2 -45 Q3 -32 -3 -32 Q-8 -32 -7 -45Z',red)
 if(!ghost){
  path('M-10 -1 Q-5 7 5 -4 L10 -5 Q4 -4 3 -8 Q-5 2 -10 -1','#9a1824')
  path('M-9 -6 L2 -14 L-8 -9 M-8 -12 L-1 -19 L-8 -14 M7 -29 L9 -38 L10 -27 L8 -16 M-9 -42 L-8 -22 L-7 -35','#ffb34b')
 }
 push(0,-53,p[1]*D)
 path('M-8 -12 Q-1 -23 9 -15 Q12 -12 11 -7 L14 -3 L11 -2 L11 0 L10 1 Q12 4 9 5 L2 5 L-8 0Z',front)
 if(!ghost)path('M9 -13 L11 -8 L10 -7 L14 -3 L11 -3 L10 2 L9 4 L8 0 L6 -7 L2 -10Z',dark?'#339597':'#9b4730')
 path('M-6 1 C-12 0 -15 -9 -11 -15 C-7 -23 9 -23 12 -13 L13 -8 L9 -9 L8 -11 L8 -8 L4 -9 L3 -4 L-1 -6 L-3 -4 L-4 2Z',back)
 if(!ghost){
  path('M-12 -9 Q-11 -24 6 -18 Q-6 -20 -12 -9 M-10 -5 Q-7 -16 4 -16 L-6 -13 M-6 -2 L-2 -10 L-6 -6',light)
  path('M-2 -2 Q-5 -7 -1 -7 Q2 -6 0 -3',null,'#b86540',.72)
 }
 push(-10,-6,-(p[0]+p[1])*D)
 let flow=ramp(3,6,u),ang=mix(2.69+S(u*11)*.23*(1-air)+air*.82,4.88,flow)+.35*ramp(11.6,14,u)
 for(let i=0;i<11;i++){
  let a=ang+.45*S(u*(5+6*(1-air))-i*.49)+.21*S(i*.42+u*4)
  push(0,0,a)
  dot(1.3,.42*K(i*PI),3.8-i*.14,back,2.85-i*.132)
  if(!ghost)line(.8,-1.6+i*.1,2.1,-.2,'#a9673e',.6)
  pop();g.translate(K(a)*3.58,S(a)*3.58)
 }
 push(0,0,ang+.54*S(7*u))
 let tie=ghost||scarlet
 path('M0 0 Q4 -10 7 -6 L3 -1 Q9 2 6 6 Q1 5 0 0 M1 -1 Q9 -8 17 -2 Q10 -4 2 2 L10 7 L1 3Z',tie)
 dot(1,0,2.4,tie)
 pop();pop();pop();pop()
 arm(5,front)
 pop()
}
function swift(x,y,s,a,beat,ink){
 push(x,y,a,s)
 let u=S(beat),w=24-15*u*u,v=-12+14*u
 g.beginPath();g.moveTo(-14,-4);g.lineTo(-5,-1)
 g.quadraticCurveTo(-2,-2,-4,-5);g.quadraticCurveTo(-7,v,-15,v-5);g.quadraticCurveTo(-1,v-4,4,-3)
 g.quadraticCurveTo(10,-3,10,-1);g.lineTo(13,0);g.lineTo(9,.8);g.quadraticCurveTo(8,3,5,3)
 g.quadraticCurveTo(3,w*.88,-17,w);g.quadraticCurveTo(-4,w*.61,-3,5)
 g.lineTo(-3,2);g.lineTo(-6,1);g.lineTo(-14,4);g.lineTo(-9,0);g.fillStyle=ink;g.fill()
 if(s>2.24){
  path('M-11 2 L-4 .3 L-7 .2 M6 -2 Q10 -3 10 -1 Q8 -2 6 -2','#617075')
  g.beginPath();g.moveTo(-11,w-2);g.quadraticCurveTo(0,w*.78,2,5)
  g.strokeStyle='#254250';g.lineWidth=.23;g.stroke()
 }
 pop()
}
function port(t){
 seed=338
 push(-24*t,0)
 for(let j=0;j<3;j++){
  let ink=['#446362','#123e47','#081f2c'][j]
  for(let x=-25;x<1900;){
   let w=rand()*81+10,h=rand()*85,y=831+57*j-h+26*S(x*.014+j)
   rect(x,y,w+1,340,ink)
   if(rand()>.5){
    rect(x+3,y-7,w*.7,8,ink)
    rect(x+5,y-22,5,22,ink)
   }
   for(let i=0;i<w-6;i+=9){
    if(rand()>.35)rect(x+4+i,y+11,5,8,'#ffdd8a87')
   }
   x+=w
  }
 }
 for(let i=0;i<7;i++){
  let x=65+i*309+rand()*42,y=822+rand()*93
  push(x,y,0,.5+rand()*.8)
  path('M-12 70 L-6 -106 L8 -106 L17 70Z','#153948')
  for(let j=0;j<4;j++)rect(-8,-95+j*20,16,10,'#d66a37')
  line(-5,-60,135,-172,'#143942',7);line(-5,-54,136,-164,'#143942',2)
  line(-36,-44,9,-117,navy,2);line(9,-117,135,-172,navy,2)
  line(130,-170,130,-80,navy,1);dot(130,-80,2.2,navy)
  line(-31,-48,48,-102,navy,6)
  rect(-32,-60,24,11,'#082535')
  for(let j=0;j<11;j++){
   line(7+j*11,-69-j*8.7,13+j*11,-61-j*8.7,navy,1.55)
  }
  pop()
 }
 pop()
}
function tower(x,y){
 seed=542
 push(x,y)
 rect(-2300,0,2300,94,lin(0,0,0,94,'#ffde89','#615349','#23272a','#13212a','#091920','#07121c'))
 for(let i=0;i<2800;i++){
  let x=-rand()*1800,y=rand()**2*94
  rect(x,y,.5+rand()**6*9,1+rand()*3,i%4?'#06121c66':'#fbd18838')
 }
 rect(-2300,0,2300,2,'#fffbc0')
 path('M0 90 L-35 114 H-328 Q-581 178 -593 670 H-2000 V90Z','#061620')
 path('M-324 94 L-901 251 L-504 100 L-14 91Z','#16333b')
 for(let j=0;j<5;j++){
  let x=-1095-j*156
  rect(x, -140,8,140,navy);rect(x,-140,1,140,'#eea652')
  rect(x-6,-9,19,9,navy)
 }
 for(let j=0;j<3;j++){
  rect(-2200,-140+j*48,1113,7,navy)
  rect(-2200,-141+j*48,1113,1,'#fba959')
 }
 pop()
}
function stage(t){
 let u=t-5,run=Math.min(u,0),flight=Math.max(u,0)
 let forward=run*223+196*(1-exp(-flight*1.49))
 let edge=748-forward,base=606+flight**2*18
 let y=530-189*u+44.8*u*u
 if(u<=0){
  let p=pose(u)
  let toe=i=>33*K(p[i]*D)+32*K(p[i+1]*D)+4*K(p[i+2]*D)+13*S(p[i+2]*D)
  let grounded=base-1.04*Math.max(toe(2),toe(7))
  let bounce=base-68+3*K((u/.558+.34)*TAU*2-.67)
  y=Math.min(grounded,mix(bounce,grounded,ramp(-.36,-.24,u)))
 }
 let x=726+run*18+flight*52
 return {u,edge,base,x,y,z:1.04+.095*S(.85*flight),forward}
}
function takeoff(t,pulse){
 let {u,edge,base,x,y,z,forward}=stage(t)
 push(-36*S(t*.4),-16*S(t*.7))
 g.drawImage(plate,-160,-140)
 pop()
 port(t)
 for(let j=0;j<26;j++){
  let a=t*(.14+j%3*.017)+j*4.12
  swift(805+K(a)*(431+175*K(j)),402+S(a)*(240+129*S(j*4))+28*K(j*.6+t),.24+.2*(1+S(j*8)),a+1.59,t*18+j*9,'#102531')
 }
 tower(edge,base)
 if(u<0)dot(x-21,base+1,49,'#28181c88',2.6)
 let dt=mix(.083,.372,ramp(-.2,1.4,u))
 for(let i=10;i>=1;i--){
  let tt=t-i*dt, h=stage(tt)
  if(tt<0)continue
  let xx=h.x-(forward-h.forward),yy=h.y+base-h.base
  let a=(1-i*.085)*(.18+.38*ramp(-.5,1,u))*(1-ramp(3.25,4.2,u))
  if(a<.025)continue
  g.globalAlpha=a
  child(xx,yy,h.z,h.u,i%3===1?'#cc391c':i%3===2?'#20878a':'#273844')
 }
 g.globalAlpha=1
 seed=113
 for(let i=0;i<370;i++){
  let k=rand(),d=k*(.62+1.6*ramp(-.28,1.5,u)),h=stage(t-d)
  let v=rand()*160-85
  let xx=h.x-(forward-h.forward)-k*rand()*162,yy=h.y+base-h.base+v+K(k*10+t*2)*k*80
  dot(xx,yy,(.28+rand()**2*1.37)*(1+pulse*.27),i%3?'#bf542675':'#16616b9a')
 }
 child(x,y,z,u)
}
export function paint(c,id,t,pulse=0){
 getPlate(c,id)
 push()
 g.lineJoin='round';g.lineCap='round'
 if(id===31)ladder(t,pulse)
 else if(id===32)takeoff(t,pulse)
 else fall(t,pulse)
 pop()
}
function galaxy(){
 seed=888
 rect(-160,-140,1920,1280,'#010810')
 halo(800,500,895,'#b4e5ca','#245561','#0c3242','#051420','#010711')
 push(800,500,-.42,1,.7)
 let grain=['#aafcf669','#1288a6a6','#8bf9d987','#f0eabe90','#438cbb88','#0616299c']
 for(let j=0;j<4;j++){
  let n=[2800,50000,62000,620][j]
  for(let i=0;i<n;i++){
   let r=rand()**1.46*1210,a=i%2*PI+1.81*Math.log(1+r/125)
   a+=.15*S(r*.008)+.26*S(r*.003)
   let w=(rand()+rand()+rand()-1.5)*(43+r*.28)
   let b=rand()
   r+=w*(j===0?.9:1)
   let x=K(a)*r,y=S(a)*r
   let f=b**(1+j)
   if(j===0){
    dot(x,y,22+f*99,i%3?'#40d0c510':'#0b39781c',9+f*57)
   }else if(j===1){
    dot(x,y,f*4.3+.46,i%3?'#030c18a1':'#13848d6d',f*4+.65)
   }else if(j===2){
    dot(x,y,.32+f*1.95,grain[i%6],.29+f*2.5)
   }else{
    let r0=rand()*64+30
    g.beginPath();g.arc(0,0,Math.max(.5,r),a,a+r0/Math.max(74,r))
    g.lineWidth=.18+rand()**3*1.32;g.strokeStyle=i%2?'#bcfff55a':'#041326aa';g.stroke()
   }
  }
 }
 pop()
 for(let i=0;i<18000;i++){
  let x=rand()*1900-150,y=rand()*1280-140,r=.23+rand()**9*1.34
  dot(x,y,r,i%4?'#96e7ed87':'#ffe29f8f')
 }
 speckle(66000,['#1969964d','#01102059','#caf6e01d'])
}
function bead(x,y,r,v,q){
 let a=v*r
 if(a>1.6){
  push(x,y,0,a,a*(1+.115*S(q)))
  g.beginPath();g.arc(0,0,1,0,TAU);g.lineWidth=.44/sqrt(a);g.strokeStyle='#c3ffef9a';g.stroke()
  path('M-.9 -.17 Q-.61 -1.12 .47 -.8 Q-.44 -.8 -.9 -.17 M-.72 .57 Q.29 1.11 .84 .21 Q.43 1.35 -.72 .57','#dbf6d2')
  dot(-.37,-.63,.16,'#ffffed')
  pop()
 }else{
  dot(x,y,r*(1-v*.64),'#dcf9e5')
 }
 if(r>2.2&&v<.75){
  let s=(1-v)*(.6+S(q)*.37)*r
  dot(x,y,.67, '#fff9d5',7*s);dot(x,y,4*s,'#f9ffe8',.6)
 }
}
function flock(t,j,n,scale,omega,radius,height,tilt,offset,ink){
 seed=275+j*41
 let theta=omega*t+offset
 push(800+S(t*.67+j)*66,472+K(t*.6+2*j)*94,tilt+.34*S(.67*t+j))
 for(let i=0;i<n;i++){
  let f=i/n,a=theta+f*(3.6+j*.22)+rand()*.3
  let r=radius*(1+.16*S(a*2+f*4)+.14*S(f*9+t))
  let w=(rand()-.5)*(.18+.54*f),k=K(a),s=S(a)
  let x=k*r*(1+w)+28*S(t*2+i),y=s*height+w*r*.58+13*S(t*3+i*.85)
  let z=scale*(.48+rand()*.94)*(1+.55*s)*(1.1-f*.55)
  let dir=Math.atan2(k*height,-s*r)+(omega<0?PI:0)
  dir+=.31*S(i*4+t*3)
  let b=i*7+t*(9+4*rand())+3*K(t*2.8+i)
  swift(x,y,z,dir,b,ink)
 }
 pop()
}
function fall(t,pulse){
 let a=t*.18+.15*S(t*.74)
 let x=798+127*K(t*.72)*exp(-t*.13)+39*S(t*1.28),y=441+52*S(t*1.15)+t*6
 let z=1.025-.56*ramp(0,4,t)+.88*ramp(5.8,10.48,t)
 let v=ramp(4.8,9.7,t)
 rect(0,0,1600,1000,'#010912')
 push(800,500,-a,1.116+abs(S(a))*.47+v*.2)
 g.drawImage(plate,-960,-640)
 pop()
 halo(x,y,338-96*ramp(0,4,t)+143*v,'#ffefb8ea','#a4f3dbc7','#60e1d566','#38ced400')
 seed=349
 for(let i=0;i<1210;i++){
  let k=rand(),d=(k+t*(.056+.055*rand()))%1,r=d*1045
  let th=rand()*TAU-a*1.7+d*1.64,xx=800+r*K(th),yy=503+r*S(th)*.69
  let l=(.54+rand()**6*4.5)*(1+pulse*.22)
  if(i<233)bead(xx,yy,l*(.4+d*2.66),v,i+t*4)
  else dot(xx,yy,l*(.12+.47*d),i%4?'#baffebb2':'#ffde94de')
 }
 flock(t,0,174,.42,1.31,378,245,-.57,0,'#06212b')
 flock(t,1,144,.64,-1.22,529,297,.53,2.1,'#041420')
 flock(t,2,85,1.45,1.44,497,194,-.62,1.24,'#010c15')
 seed=5593
 for(let i=0;i<178;i++){
  let k=(rand()+t*(.34+.21*rand()))%1,rad=rand()**4*4+.48
  let w=rand()-.5,h=k*733
  let xx=x+(w*(114+200*k)+38*S(t*4+k*9))*z+h*.1*S(t*2-k*3)
  let yy=y+5-h
  bead(xx,yy,rad*(1+v),v,t*6+i)
 }
 child(x,y,z,t+4)
 flock(t,3,47,2.33,-1.25,747,401,.55,3.7,'#010810')
 flock(t,4,19,5.02,1.42,887,443,-.42,.72,'#02070c')
 if(v>0){
  seed=479
  g.globalAlpha=v*.76
  for(let j=0;j<70;j++){
   let x=rand()*1730-70,y=1180-((rand()+t*(.15+rand()*.3))%1)*1410
   bead(x+S(j+t*2)*42,y,3+rand()**4*38,v,t*4+j)
  }
  g.globalAlpha=1
 }
}
