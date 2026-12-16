const K='#101112', W='#ede9da', O='#ff4b16', G='#928f85', L='#d3cfc0', D='#494a47'
const {sin,cos,PI,abs}=Math
const ease=(a,b,t)=>{const u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*(3-2*u)}
const ramp=(t,...keys)=>{
  for(let i=2;i<keys.length;i+=2) if(t<=keys[i]) return keys[i-1]+(keys[i+1]-keys[i-1])*ease(keys[i-2],keys[i],t)
  return keys[keys.length-1]
}
let c,tile,dots
export function release(){tile=dots=undefined}
function screen(){
  if(!tile){
    tile=typeof OffscreenCanvas==='function'?new OffscreenCanvas(144,144):document.createElement('canvas')
    tile.width=tile.height=144
    const g=tile.getContext('2d')
    g.fillStyle=K
    for(let n=0;n<36*36;n++){
      const f=sin(n*117.42)*.5
      g.beginPath()
      g.ellipse(2+n%36*4+f,2+(n/36|0)*4+f,.88+.35*f,1.62+f,.52,0,2*PI)
      g.fill()
    }
    dots=c.createPattern(tile,'repeat')
  }
}
function at(x,y,s=1,r=0,sy=s){c.save();c.translate(x,y);if(r)c.rotate(r);c.scale(s,sy)}
function pop(){c.restore()}
function path(d,col=K,stroke,w){
  const p=new Path2D(d)
  if(col){c.fillStyle=col;c.fill(p)}
  if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke(p)}
}
const line=(d,w=1,col=K)=>path(d,null,col,w)
const box=(x,y,w,h,col=K)=>{c.fillStyle=col;c.fillRect(x,y,w,h)}
function dot(x,y,a,b=a,col=K,r=0){
  c.fillStyle=col;c.beginPath();c.ellipse(x,y,a,b,r,0,PI*2);c.fill()
}
function shade(d,base=null,opacity=1){
  if(base)path(d,base)
  c.save();c.globalAlpha*=opacity
  path(d,dots);c.restore()
}
function fade(a,col=W){if(a>0){c.save();c.globalAlpha*=a;box(-100,-100,1800,1200,col);pop()}}
function etch(x,y,n,dx,dy,l,b,col=K,w=1){
  let p=''
  for(let i=0;i<n;i++){
    const q=.75+.25*sin(7.1*i),v=x+i*dx,u=y+i*dy
    p+=`M${v} ${u}q${l*.35*q} ${b*.42*q} ${l*q} ${b*q}`
  }
  line(p,w,col)
}
function marks(x,y,n,a,b,col=K){
  for(let i=1;i<=n;i++) dot(x+cos(i*16.7)*a*sin(i),y+sin(i*5.25)*b, .24+.47*abs(sin(i*7)),.39+.72*abs(sin(i*14)),col,i)
}
function barcode(x,y,w,h,col=K){
  for(let i=0;i<w;){const a=1+(i*5%7);box(x+i,y,a,h,col);i+=a+2+(i*3%5)}
}
function milk(){
  path('M-25 0L-27-100 -13-122 -13-132 23-132 23-116 33-102 33-2Z',W,K,2.3)
  path('M13 0L12-100 23-116 33-101 33-3Z',D)
  path('M-24-101L-12-117 21-116 11-100Z',L)
  path('M-26-81L12-80 13-49 -26-50ZM-12-126H23V-130H-13Z')
  line('M-12-117L22-116M-26-98H11M-24-47L12-46M-19-42L6-41',1.2)
  dot(-8,-65,7,10,W,-.3)
  barcode(-21,-31,23,14)
}
function greens(){
  path('M0 4L-14-66C-27-61-47-89-41-98Q-56-125-36-115Q-28-137-22-104Q-16-76 0-70L-10-131Q-22-143-5-155Q17-154 8-127L8-83Q31-140 42-129Q56-121 41-115Q49-105 26-94L11-59 9 0Z')
  line('M6-5L-3-138M-5-17Q-2-82-37-106M3-39Q12-83 34-119',1.4,W)
  path('M-25-62L-18-47 24-49 30-71Z',W,K,1)
}
function bread(){
  path('M-18 0Q-24-76-16-147C-11-186 20-181 21-150L15-2Z',L,K,2)
  path('M-14-141Q1-159 13-151Q1-152-14-141M-17-119Q0-139 13-130Q0-131-17-119M-17-98Q0-118 13-106Q0-109-17-98')
  shade('M-11-155Q6-181 15-155L7-16H20V-160Q8-188-11-155')
  path('M-26-88L-13-82 0-85 27-75 19-3 -22-1Z',W,K,1.2)
  etch(-16,-76,6,3,.6,4,44,G)
}
function groceries(){
  at(-34,77,1,-.16);milk();pop()
  at(14,95,.86,.28);greens();pop()
  at(48,97,1,.27);bread();pop()
}
function straps(x,y,back=false){
  const i=back?7:0
  const d=`M${-57+i} 12 Q${x*.26-55+i} ${y+22-i} ${x-10+i} ${y-i} Q${x+13+i} ${y-11-i} ${x+22+i} ${y+7-i} L${54+i} 11`
  line(d,13,K);line(d,.8,D)
}
function lip(open=1){
  path(`M-103 3Q-77 ${-17*open} -19 ${-13*open}T102-2L84 84 -99 81Z`,K,K,3)
}
function tote(weight=1,open=1){
  at(0,0,1,0,.85+.15*weight)
  const mid=9*open+4*weight
  const outline=`M-102-2L-73 1Q-53 -3 -35 ${mid*.6}Q-6 ${mid+6} 38 ${mid*.5}L55 0 105-3 101 16 105 51 100 84 105 123 93 134Q55 ${138+weight*13} 7 ${137+weight*14}L-65 138 -97 133 -104 127 -101 94 -107 65 -99 29Z`
  path(outline,W,K,2.5)
  shade('M-102 1L-72 4 -86 62 -73 43 -84 104 -56 133 -80 119 -68 137 -99 132 -102 99 -97 56Z M100 1L74 93 78 111 36 145 89 135 103 122 98 83 103 51Z',L)
  path('M-98 16L-87 33 -100 88 -94 44 -104 65ZM-75 5L-50 3 -67 39 -61 12ZM65 3L79 2 71 40 73 12 51 74ZM97 21L100 53 82 98Z M-98 109L-65 133 -96 122ZM92 116L68 134 97 128Z')
  path('M-102 91L-82 98 -62 96Q8 106 70 97L83 98 100 93 102 101 82 105 70 104Q0 113-63 103L-83 105 -102 98Z',O)
  line(`M-98 6L-79 10 -56 9 Q1 ${mid+16} 55 9L99 4 M-78 14L-83 54 -78 111 -62 130M85 10L76 90 82 113M-61 9L-65 27 -52 31 -49 10 M48 11L49 29 62 27 62 7M-72 132Q12 156 88 130`,1.15)
  etch(-58,34,9,2.5,2,-9,46,G,.65);etch(60,41,7,-1,5,-22,40,G,.7)
  marks(8,116,38,55,10,G)
  pop()
}
function loaded(x,y,s,r=0){
  at(x,y,s,r);straps(-2,-80,true);lip();groceries();tote();straps(-2,-80);pop()
}
function portrait(tom){
  path('M-46 4Q-43-45-4-48C18-50 39-30 37-13L39-2 35 4 49 22Q50 25 40 26L39 33 36 35 39 38 36 43Q41 53 31 55L9 54 6 83 -45 65 -26 37Z',W,K,2.4)
  shade('M-39-16L-12-3 -19 16 -5 16 -3 5 10 36 37 44 18 55 8 56 7 78 -37 58 -26 36Z',D)
  etch(-21,32,11,2.3,1.2,10,12,K,1)
  shade('M-31-25Q0-44 27-30L12-20 1-14 -2 6 10 16 31 36 22 42 -8 27 -22 6Z',L)
  path('M-13 4C-26-14-34 12-17 22L-9 19 -10 15 -3 12Z',W,K,1.6)
  line('M-23 9Q-25-3-16 5L-19 11Q-11 12-16 17M9 31Q20 44 30 42M26 24Q33 27 33 33M24 8L31 11M20 11L26 13M18 13L24 15M14-13L35-15M16-10L34-11M4 4L12 1',1.1)
  path('M18 3Q23-4 36-2L33 2Q24 0 18 3M21 5L34 6 31 9 27 9ZM32 24L40 23 38 26ZM29 34L41 32 37 36Z')
  etch(-6,18,11,2.5,1.7,3,9,K,.9)
  marks(12,20,14,6,5)
  if(tom){
    path('M-44 28Q-56 19-49 12Q-66 4-56-8Q-63-21-48-28Q-57-40-39-40Q-40-54-24-51C-12-65 1-57 6-57Q17-64 24-51C49-53 47-35 42-33Q51-18 35-18L28-26Q22-19 13-24Q9-13-4-19L-6-4 -12 3Q-29-9-27 15L-34 8Q-29 23-44 28Z',W,K,2)
    shade('M-47-17Q-25-5-11-25L-5-21 -14 2 -28 0 -35 24 -42 6Z')
    line('M-49-23Q-34-41-16-39T19-47M-44-31Q-32-45-23-43M-34-22Q-18-27-14-35M-16-25Q4-18 19-39M7-26Q25-29 25-39M30-42Q43-41 37-27M-50-12Q-51 1-42 0M-48 5Q-45 19-39 15',1.5)
    path('M-39 41Q-21 55 15 63L26 72 11 92 -55 72Z',O)
  }else{
    path('M-42 29Q-55 18-48-3L-45-25Q-36-11-14-15L-7-7 -9 2 -17-2Q-31-3-24 14L-30 9 -29 24Z',W,K,1.3)
    etch(-45,-16,6,4,2,-3,29,G)
    line('M-23-42Q8-52 27-29M-19-39Q8-45 18-36',.9,G)
  }
}
function cuff(x,y,b,u,tom=false,w=35){
  const a=Math.atan2(u-y,b-x),h=Math.hypot(u-y,b-x)
  at(x,y,1,a,w/35)
  const edge=`M-12-30 Q${h*.4}-45 ${h*.63}-37L${h*.72}-40 ${h}-31 ${h+2} 29 ${h-28} 30Q${h*.47} 50 1 37Q-35 32-12-30`
  path(edge,tom?W:K,K,3)
  shade(`M4 6L${h*.42} 23 ${h*.62} 6 ${h*.55} 25 ${h-6} 12 ${h-2} 27 ${h*.49} 40 2 35Z`,tom?L:D)
  line(`M${h-11}-31l2 61M${h-23}-31l3 62 M0 20Q${h*.24} 37 ${h*.4} 30`,1.4,tom?K:G)
  etch(h-55,-31,8,2,0,-15,26,tom?K:G,1)
  dot(h-31,17,4,4,tom?K:G)
  pop()
}
function fist(x,y,s=1,r=0){
  at(x,y,s,r,abs(s))
  path('M-34-18L-15-20Q-8-26 5-23L17-20 28-8 26 9Q25 20 17 16Q13 27 6 22Q1 27-6 21L-15 20 -22 11 -35 10Z',W,K,2.3)
  shade('M-31 2L-8 7 19-2 23 8 12 16 -13 17 -33 9Z',L)
  line('M-14 14Q-17 4-9 5L3 9 6 21M-6 5Q-7 1 2 1L12 5 16 17M5 1Q5-6 12-5L21-1 25 11M-19-13Q3-13 11-18M-30-1L-16 3',1.6)
  path('M-8-10Q-1-17 10-17L24-10 29 0Q23 6 18 1L11-5 -1-3',W,K,1.4)
  marks(-9,-10,7,6,3,G)
  pop()
}
function pack(t,p){
  const open=ease(.4,2.3,t),up=ease(10.1,12,t),pull=ease(9.65,11.55,t)
  const full=(ease(3.5,4.25,t)+ease(6.1,6.9,t)+ease(8.7,9.6,t))/3
  const x=800+9*sin(2*t)*open,y=510+22*full-58*up,scale=1.37+.24*open
  box(0,737,1600,3);box(0,750,1600,18);box(0,789,1600,1)
  for(const side of [-1,1]){
    at(800+side*228,350+side*19,-side*1.82,0,1.82)
    const tom=side>0
    path('M-172 403L-178 207Q-166 64-117 14L-54-17 -9-4 11 49 39 244 32 401Z',tom?W:K,K,2)
    shade('M-161 413L-152 152Q-127 20-59 8L-83 61 -41 104 -21 226 -63 198 -42 291 -10 417Z',tom?L:D)
    line('M-115 31Q-54 11-14 127M-46 82L-32 174M-84 31L-40 37 -6 13',2,tom?K:G)
    const nod=sin(t*2.36+(tom?0:1.6))
    at(7+6*nod,-62+4*nod,1,.41+.08*nod-.25*up)
    portrait(tom);pop()
    path('M-67-17L-22 19 3 60 -45 38 -55 18 -80 5Z',tom?W:K,tom?K:G,1.5)
    if(tom)path(`M-13 19L4 32Q${10+11*sin(t*2)} 61 36 76L24 86Q5 73-13 19`,O)
    pop()
  }
  const hold=open*(1-pull),a=-64*hold-18,b=64*hold+18,h=-24-60*pull
  at(x,y,scale)
  straps(b,h,true);lip(open)
  pop()
  const tx=x+b*scale,ty=y+h*scale
  cuff(1115,465,tx+32,ty,true,48);fist(tx,ty,-1.32)
  const moves=[bread,greens,milk]
  let handX=tx,handY=ty
  for(let i=0;i<3;i++){
    const q=t-2.36-2.63*i,rest=98-i*10,ang=[.24,-.17,-.12][i]
    const cx=x+scale*(49-i*41)+ramp(q,-.41,480-i*4,.06,318+58*i,1,15,1.7,0)
    const cy=y+scale*ramp(q,-.41,535,.08,89,.87,-9,1.78,rest,1.96,rest+5,2.2,rest)
    if(q>=-.41){
      at(cx,cy,scale,ang+.19*(1-ease(.4,1.65,q)));moves[i]();pop()
    }
    if(q>=-.77&&q<2.63){
      const v=ease(-.77,-.03,q)*(1-ease(1.75,2.57,q))
      handX+=(cx+41-handX)*v;handY+=(cy-125-handY)*v
    }
  }
  cuff(422,478,x+a*scale-31,ty,false,53)
  at(x,y,scale,0,1.17+.32*up)
  tote(full,open);pop()
  at(x,y,scale);straps(a,h);pop()
  fist(x+a*scale,ty,1.42)
  const elbow=1217+99*ease(1070,1300,handX)
  cuff(1114,393,elbow,551,true,62)
  cuff(elbow,551,handX+46,handY,true,57)
  fist(handX,handY,-1.68,.08)
}
function nape(tom){
  path('M-25 29Q-24 43-31 63L30 58 24 24Z',G,K,2)
  path('M-37 1Q-46-33-19-41Q3-50 23-38Q42-24 36 1Q46-6 42 11L38 21 31 22Q29 45 5 46Q-18 46-30 23Q-42 22-42 2Z',W,K,2)
  shade('M-35-17Q-31 10-6 16L23 3 32-16 33 16 17 40 -22 40Z',L)
  if(tom){
    path('M-33 30Q-46 30-42 12Q-55 6-47-9Q-53-19-41-25Q-45-43-26-40Q-24-54-5-48Q8-60 23-46Q42-46 39-32Q54-30 46-14Q55-2 42 7Q48 17 36 24L30 36Q18 31 11 40L-11 39 -20 32Q-34 41-33 30Z',W,K,2.4)
    shade('M-43-19Q-31 10-7-5L-16 5 5 3Q22 12 34-13L33 11 43 4Q38 39 7 36L-22 31 -37 26Z')
    line('M-43-8Q-36 20-16 4M-39-21Q-16-2 7-18M-24-32Q-20-25-8-26M-25 18Q-10 10 4 21T34 9M20-33Q41-33 36-17M-31 23Q-26 33-8 28M2-7Q17 0 29-21M-36-30Q-19-14-2-37',1.5)
  }else{
    path('M-34 1Q-40-20-32-23L-24-6Q0 7 21-7L34-23 34 10 26 38 16 36 2 41 -22 35Z',W,K,1.5)
    etch(-31,-6,16,4,.26,3,29,G,1.1)
    line('M-25 17L-17 33M26 4L23 21M-19 19Q0 34 20 18M-41 3L-37 15M40 3L36 16M-31-21Q-25-37-10-40',1.5)
  }
}
function leg(x,y,foot,lift,r,side){
  at(x,y,side,r,(foot-y-lift)/246)
  path('M-30 0H31L19 54 22 91 18 117 25 139 20 176 24 214 18 224 -25 223 -20 199 -24 186 -18 143 -23 118 -21 99Z')
  path('M-22 214Q-17 217 18 214L22 236 39 242Q40 251 34 252L-18 252 -24 247Z')
  path('M-15 117L10 124 -10 124 -19 154ZM-11 162L-16 214 4 214 -9 208ZM7 12L18 15 8 119Z',D)
  line('M-22 223L18 219M-20 246L35 246M-15 145L14 129',1.3,G)
  pop()
}
function back(x,y,tom,walk,lean,reachX,reachY,seat=0){
  const z=tom?1.15:1,sg=tom?-1:1
  at(x,y,1,lean)
  at(-17*seat,-258+seat*61,1,walk*.036-lean*.46-.28*seat)
  nape(tom);pop()
  at(0,0,z,0,1-.17*seat)
  if(seat>0){
    c.beginPath()
    c.rect(-157,-240,314,370-seat*119)
    c.clip()
  }
  const torso=tom?'M-39-208Q-84-195-90-173L-86-103 -91-28 -77 32Q-4 47 83 27L92-33 83-123Q96-189 36-209Z':'M-34-210Q-78-199-86-177L-73-80 -70-18 -84 93Q-2 111 77 96L80 77 68-55 87-170Q78-202 31-209Z'
  path(torso,tom?W:K,K,3)
  shade(tom?'M-44-201Q-68-165-44-93L-69-137 -59-63 -20-22 -75-49 -34-5 8-2 -67 6 51 15 79 4 69 26Q-36 43-75 25L-84-88 -80-176Z':'M-73-153L-61-164 -52-66 -25-80 -53-54 -52 58 -28 91 -75 89 -67 5Z',tom?L:D)
  path('M-46-200L-37-222Q3-231 36-219L48-201Q3-209-46-200Z',tom?L:K,tom?K:G,1.7)
  line(tom?'M-72-168L-66-118 -81-55M-74 16Q0 28 75 16M-60-151Q11-135 73-157M-3-204L-2-146 M60-114L70-62 54-23':'M-4-201L-2 21 -12 89M0 27L1 94M-73-173L-61-132M-73 90Q-23 97 0 94 M68-17L61 74',1.3,tom?K:G)
  etch(-65,-181,11,2,-1,13,48,tom?D:G,.8)
  if(tom)path(`M-43-210L-37-222Q5-230 40-218L43-209 -25-211Q${-55+walk*10}-175 ${-45+walk*17}-138L${-61+walk*17}-141 -55-184Z`,O)
  pop()
  const free=-sg*(96*z+13*walk-35*seat)
  fist(free,39+walk*13-seat*57,sg*.76,1.59)
  cuff(-sg*76*z,-150,free,21+walk*13-seat*57,tom,28)
  const dx=reachX-x,dy=reachY-y
  const a=cos(lean)*dx+sin(lean)*dy,b=-sin(lean)*dx+cos(lean)*dy
  const u=sg*(94*z+13+6*walk),v=-71
  cuff(sg*72*z,-161,u,v,tom,30)
  cuff(u,v,a-sg*10,b-14,tom,24)
  fist(a,b,sg*.82,sg*.6)
  pop()
}
function exit(t,p){
  const open=ease(4.6,9.7,t),step=t*4.26,beat=sin(step),s=1.15-.27*ease(-2,12,t)
  const h=760+60*(1-open),light=ease(2,10,t)
  fade(.21*light,'white')
  for(const side of [-1,1]){
    at(800,0,side,0,1)
    const d=11+open*499
    box(d,-1,9,h);box(d+15,0,1,h)
    box(d+18,0,4,h,G);box(d+38,0,1,h,L);box(d+499,0,28,h)
    box(d+28,349,677,5);box(d+28,360,677,2)
    barcode(d+46,380,641,35,L)
    box(0,h,801,2);box(0,h+9,801,6,K)
    for(let i=0;i<7;i++)line(`M${35+i*149} ${h+20}l${i*116} 291`,1.5,G)
    pop()
  }
  at(800,486-47*(1-s),s)
  dot(0,249,248,9,L)
  for(const side of [-1,1]){
    const tom=side===1,b=sin(step+(tom?.5:0)),x=side*(134-17*open)+b*6,y=(tom?25:-9)+4*cos(step*2)
    for(const j of [-1,1])leg(x+j*31,y-7,252,Math.max(0,j*b)*37,.047*j*(1+b),j)
  }
  const bx=beat*11,by=55+5*cos(step*2)+12*beat
  loaded(bx,by+54,.65,-.085*beat)
  for(const side of [-1,1]){
    const tom=side===1,b=sin(step+(tom?.5:0))
    back(side*(134-17*open)+b*6,(tom?25:-9)+4*cos(step*2),tom,b,-side*.048+b*.021,bx+side*17,by)
  }
  pop()
}
function bench(x,y){
  at(x,y)
  path('M17 6H42L34 173H14ZM417 5H433L437 173H411ZM-4-8L9-21H437L456-4 454 11 -4 12Z')
  line('M0-4H449M6-11H441M11-17H437M19 18L18 169M421 21L418 170',1.4,G)
  box(-4,12,456,2,G)
  dot(227,175,246,2,L)
  pop()
}
function alone(t){
  const a=ease(.89,2.66,t),b=ease(3.03,5.56,t),sit=ease(6.3,11.7,t),collapse=ease(10,14,t)
  const off=sin(PI*a)+sin(PI*b),jolt=ramp(t,0,0,.37,1,.67,.47,1.1,.73,2.6,.29,3.66,.66,5.6,.22)
  const s=ramp(t,0,1.9,.43,1.29,1.64,1.14,6.7,.95,14,.86)
  at(800,474-144*(s-.9)+26*jolt,s)
  const x=-118+88*a+85*b+29*sit,y=13*jolt-12*off+59*sit
  const angle=.145*jolt-.14*sin(PI*b)-.045*sit-.08*collapse
  dot(x,249,155,6,L)
  bench(-94,76)
  for(const j of [-1,1]){
    const l=j===1?sin(PI*a):sin(PI*b)
    leg(x+j*27,y-14,249,44*l,-.135*l+.17*off*(1-l)-.29*sit,j)
  }
  const bx=x+ramp(t,0,144,.34,89,.59,107,1,98,1.95,121,2.72,99,4.48,119,6.8,109,11,116)
  const by=y+43+12*jolt-21*sit
  loaded(bx,by+59-13*sit,.73,ramp(t,0,0,.34,.27,.61,-.09,1,.15,1.75,-.1,2.81,.1,4,-.14,5.75,.09,8,0,10.8,.1))
  back(x,y,false,off,angle,bx,by,.69*sit+.31*collapse)
  pop()
}
function wrist(tom){
  const base=tom?W:K
  path('M-96-134L-113-103 -203-27 -278-65 -650-143 -650-538 -338-390 -304-319 -278-308 -222-232 -170-208 -135-149Z',base,K,3.5)
  shade('M-125-120L-157-135 -180-162 -155-110 -243-144 -229-122 -380-226 -564-262 -650-180 -246-49 -203-27Z',tom?L:D)
  path('M-125-115L-226-211 -158-158 -166-175ZM-220-47L-191-83 -341-140 -200-63ZM-184-119L-207-155 -271-189Z')
  line('M-211-45Q-157-79-126-137M-231-45Q-173-95-147-156M-191-181L-329-303M-261-88L-435-183M-152-148L-214-203',1.5,tom?K:G)
  etch(-199,-90,17,2,-2,-63,-47,tom?K:G,.9)
  dot(-247,-89,10,11,tom?K:G)
  dot(-247,-89,7,8,tom?G:K)
  path('M-169-34L-196-38 -108-134 -80-99Z',L,K,2)
  etch(-177,-49,13,6,-6,14,13,K,.9)
}
function knuckle(x,y,r,s=1){
  at(x,y,s,r)
  line('M-13-6Q1-1 12-7M-9-2Q3 1 10-3M-8 2Q4 4 8 1M-4 6L5 5',1)
  marks(-3,-10,5,7,3,G)
  pop()
}
function handskin(){
  path('M-163-42Q-150-40-114-7C-105 4-99 22-81 29L-27 41 -8 27 -23-23 -48-51Q-87-70-98-101L-116-89Z',W,K,2.4)
  shade('M-163-42Q-147-36-118-10Q-97 23-79 28L-39 37 -38 17 -86 2 -138-66Z',L)
  path('M-140-49Q-111-34-97-35L-122-28 -96-13 -113-16ZM-109-71Q-93-48-69-39L-74-36 -63-25 -96-47Z')
  line('M-136-36Q-124-38-125-51M-124-33Q-117-36-120-43M-117-30L-113-36M-108-61Q-78-26-62-29T-20 5M-89-16Q-70-13-69-19T-59-16L-41-7 M-122-69Q-111-53-114-49',1.3)
  etch(-123,-64,8,2,-2,10,12,G)
  marks(-86,-31,25,23,21,G)
  dot(-74,-21,1.9,2.5,G)
  dot(-57,-36,1.8,1.4,G)
}
function curled(q){
  handskin()
  path('M-61-38Q-42-49-24-34L-7-28C3-27 9-31 25-24Q37-18 31-8Q25 0 8-2L-2 2 -15 21 -45 22',W,K,2.3)
  line('M12-23Q8-9 23-9L31-12M6-24L4-14M1-23L-1-17M-24-27Q-12-25-13-12',1.2)
  for(let i=0;i<3;i++){
    at(-71+i*23,9-i*7,1,.13-i*.035)
    path('M-10 0Q-14 9-8 16L-8 39Q-5 52 9 51Q21 49 18 31L15 10Q17-4 4-8',W,K,2.3)
    shade('M-9 5Q-10 15-4 20L-6 42 6 47 1 34 2 18Z',L)
    knuckle(5,21,.05,.72)
    line('M4 45L7 37Q11 34 16 38',.91);pop()
  }
  at(-8,2,1,-.21-q*.54)
  path('M-8-3Q-13 4-10 17L-10 39C-12 55-2 64 10 63L22 61Q32 54 24 46L12 45 11 26 13 14Q15 0 9-6',W,K,2.2)
  shade('M-9 18L-5 49 15 59 -2 58 -9 48Z',L)
  knuckle(1,32,.04,.7);pop()
}
function laying(q){
  handskin()
  path('M-45-26Q-28-43-13-29L12-24 38-29Q53-33 68-26Q73-19 66-13L36-7 8 6 -15 12 -48 9',W,K,2)
  line('M10-21L10-11M13-21L14-16M51-26Q51-16 68-19',1.2)
  for(let i=0;i<4;i++){
    const spread=q*(1-.03*i),h=[69,87,93,80][i]
    at(-70+i*22,13-i*9,1,-.1-(.69+.08*i)*spread)
    at(0,0,1,0,.68+.32*spread)
    path(`M-10-5Q-17 6-12 16L-12 35 -10 ${h-12}Q-9 ${h+1} 3 ${h}Q15 ${h} 13 ${h-14}L13 39Q17 30 13 16Q17-7 6-9`,W,K,2)
    shade(`M-12 14L-9 33 -10 ${h-9} -2 ${h-2} -5 34 0 25Z`,L)
    path(`M-4 ${h-9}L-3 ${h-17}Q3 ${h-21} 9 ${h-16}L9 ${h-8}Q1 ${h-3}-4 ${h-9}`,W,G,1.4)
    knuckle(0,29,.06,.72);knuckle(2,h-23,-.06,.57)
    line('M-11 1L0 12M-9-4L3 5M-4-8L5-1',.97)
    pop();pop()
  }
}
function clasp(t,p){
  const q=ease(3.05,4,t),hook=ease(.6,2.4,t),glow=ease(4,9.93,t)
  const beat=t*4.26,s=1.59+.24*q+.07*p+.07*glow
  if(glow>0)box(-100,-100,1800,1200,`rgb(${237+18*glow},${233+22*glow},${218+37*glow})`)
  at(800+20*sin(beat),449+14*cos(beat*2)+15*sin(beat)-23*glow,s,.035*sin(beat))
  at(-13*sin(beat),220+12*sin(beat),2.03,.061*sin(beat))
  lip();groceries();tote();pop()
  for(const i of [-1,1]){
    const j=sin(beat-.68)*17
    const d=`M${-128+i*22+j} 257Q${-89+i*35} 100 ${-41+i*32+49*q} 21 Q${i*40+q*18} -4 ${50+i*26} 24L${116+i*27+j} 259`
    line(d,30);line(d,1,D)
  }
  at(38-16*hook,0,-1,.08+.045*cos(beat),1)
  wrist(true);curled(hook);pop()
  at(-38+14*hook+87*q,-6-40*sin(PI*q)-24*q,1,-.06-.06*cos(beat)-.06*q)
  wrist(false)
  if(q===0)curled(hook)
  else laying(ease(3.05,3.77,t))
  pop()
  pop()
  fade(.94*ease(7.2,10,t)**2,'#fff')
}
function plastic(t,x,y,u,v,air){
  const breath=sin(t*6.2),s=(x+u)/2,h=(y+v)/2
  const w=(u-x)*.43+38+12*breath+air*22,f=sin(t*4.62)*6+air*14*sin(t*5.3)
  const a=s-w+f,b=s+w+f,l=h+96+19*breath,r=h+91-17*breath
  const bottom=h+333-67*air+f,drift=air*(102+23*breath)
  const A=a+drift,B=b+drift
  const tail=`L${b+f*.6} ${h+126} Q${B+29} ${bottom-63} ${B+12} ${bottom-19}L${B+27} ${bottom} ${B-23} ${bottom-11} ${B-41} ${bottom-1} ${s+drift} ${bottom-11+f} ${A-24} ${bottom+22} ${A-4} ${bottom-13} Q${a-38} ${h+155+f} ${a} ${l}`
  const rim=`M${a} ${l} Q${s-23} ${h+27-f} ${b} ${r}`
  c.save()
  c.globalAlpha*=.89
  path(`${rim}${tail}`,L,K,1.7)
  path(`${rim}Q${s+46} ${h+148+f} ${a} ${l}`,D,K,1.25)
  path(`M${a} ${l} Q${s-21} ${h+155+f} ${b} ${r}${tail}`,W,K,1.6)
  shade(`M${a} ${l}L${a+8+f} ${l+49} ${A+16} ${bottom-21} ${A+34} ${bottom-18} ${a+22} ${l+23} ${s-5} ${l+43}Z M${b} ${r}L${B} ${bottom-21} ${B-31} ${bottom-6} ${b-15} ${r+28} ${s+12} ${h+165}Z`,L,.53)
  pop()
  for(let i=-1;i<=1;i+=2){
    const e=i<0?a:b,k=i<0?l:r,X=i<0?x:u,Y=i<0?y:v
    const d=`M${e} ${k+37}Q${e+22*i+f} ${k-40} ${X+7*i} ${Y}Q${X} ${Y-18} ${X-12*i} ${Y+2}C${X-31*i-f} ${Y+28} ${e-21*i} ${k} ${e-42*i} ${k+19}`
    line(d,16,K);line(d,13,W);line(d,4,L);line(d,.82,G)
    for(let j=0;j<6;j++){
      const C=e-i*(3+j*5)
      line(`M${C} ${k-17+j*7} Q${C+drift*.49+f} ${k+59} ${C+drift*.66-2*i} ${bottom-66+j} L${C+drift+9*i} ${bottom-19}`,j%2?1:.62,j===2?K:G)
    }
    path(`M${e+drift} ${bottom-11}L${e+drift*.7-16*i} ${bottom-83} ${e+drift-3*i} ${bottom-37} ${e+drift-24*i} ${bottom-28}Z`,G)
  }
  line(`M${a} ${l+7}Q${s+5} ${h+171+f} ${b} ${r+5}M${A} ${bottom+5}L${s+drift} ${bottom-20+f} ${B+13} ${bottom-7} M${s+drift} ${bottom-41}L${s+drift*.33-12} ${h+170} ${a+10} ${l+28}`,1,G)
}
function pinch(q){
  wrist(false)
  handskin()
  for(let i=0;i<3;i++){
    at(-73+i*17,9-i*4,.9,.18-i*.12)
    path('M-13-2L-9 24Q-6 41 9 44L21 45Q31 42 28 35L14 23 11 5 3-6',W,K,2)
    shade('M-11 4L-8 24 4 36 14 41 4 40 -9 28Z',L)
    knuckle(1,21,-.24,.61);pop()
  }
  path('M-47-9Q-20-16-6-7L10-2Q24 3 23 11Q21 18 9 16L-9 14 -32 17 -44 11',W,K,2)
  line('M-20-6L-20 7M-17-5L-15 3M8 12L18 11 20 7',1.3)
  at(-51,-27,1,.13*q)
  path('M-24-17Q-12-10 12-11Q29-10 47 1C58 5 61 18 55 24Q48 26 34 20L10 15 -9 15 -23 12',W,K,2.2)
  shade('M-23 2L-1 9 25 8 44 21 4 13 -16 15Z',L)
  path('M40 3Q38 8 39 14L51 19Q58 13 53 9Z',W,G,1.1)
  knuckle(20,0,-.99,.8)
  pop()
}
function spare(t){
  const tension=ramp(t,0,7,2.7,13,3.74,35,4.22,16,5.28,23,6.63,56,7.38,27,8.88,32,9.53,141,9.95,127,11.32,146,14,113,16,119)
  const loose=ease(9.15,9.59,t),gust=ease(12.6,15.8,t)
  const crinkle=sin(t*33)*1.17+2.1*sin(t*13)
  const jerk=ramp(t,0,34,3.03,-12,4.4,10,6.6,-24,7.31,3,8.71,8,9.34,-75,9.59,23,10.12,-36,10.46,7,11.3,-7,13.1,38,16,43)
  at(800+9*sin(t*1.15),409+jerk,1.58+.06*sin(t*.3)-.38*loose,.032*sin(3*t))
  const x=-tension-13+crinkle,u=tension+12,y=16*sin(2.28*t)+crinkle,v=-11*sin(2.28*t)+6
  path('M-601 567L-573 111Q-380 19-293 51L-228 61Q-129 37-62 91L-13 120Q75 59 163 73Q251 81 300 261L390 540Z')
  shade('M-332 57Q-146 50-50 123L-17 147 -60 164 -26 161 -124 228 -22 181 -74 309 -236 338Z',D)
  etch(-255,74,18,5,1,57,40,G,1.3)
  plastic(t,x,y,u,v,loose*(.48+gust*.52))
  at(u,v,-1,.11+.017*crinkle,1);pinch(cos(t*16));pop()
  at(x,y,1,.13+.015*crinkle);pinch(sin(t*12));pop()
  pop()
}
function shadow(t){
  at(1880-202*t,699,.93,-.05,.32)
  c.transform(1,0,-1.25,1,0,0)
  c.globalAlpha*=.18*ease(.3,3,t)*(1-ease(7,10,t))
  line('M-129-194H-95L-69-149 185-135 157-45 -41-45 -89-174M-39-45L-55-14H146M145-14L140-1M-42-14L-46-1',10)
  for(let i=0;i<14;i++)line(`M${-64+i*18}-139L${-33+i*14}-45`,4)
  for(let i=0;i<5;i++)line(`M-53 ${-61-i*16}H168`,3)
  dot(-47,4,18);dot(141,4,18);pop()
}
function distant(t){
  const away=ease(-2,12,t),wind=sin(t*4),breath=sin(t*1.85)
  fade(.29+.68*away,'#fff')
  at(800,509-33*away,1.12-.73*away)
  bench(-247,54)
  dot(-28,226,272,3,L)
  path('M43-54Q-12-64-70-29Q-99-20-103 8L-136 187 -171 209 -174 217 -168 223 -95 223 -89 211 -85 187 -57 49 39 52 82 32 89-5Z')
  path('M42-34L-38-2 -58 18 -86 164 -52 67 28 50 73 40ZM-104 182L-113 200 -138 213 -113 206 -92 201Z',D)
  path('M29-21Q-38-10-58 20L-85 195Q-106 204-120 217L-119 225H-41L-37 212 -39 190 -24 61 62 53 89 28 73-35Z',K,G,1.2)
  line('M-50 188L-46 135 -39 82M-84 192L-46 199M-107 219L-51 218M-154 216L-119 212M-72 116L-57 44',1.5,G)
  const d=7*ease(1,9,t)
  at(10,0,1,-.024*breath-.009*d)
  at(-59,-190+d,-.9,-.78,.9);portrait(false);pop()
  path('M-73-129L-43-179Q22-188 60-143Q92-107 97-26L107 18 133 50Q118 62 41 52L-68 36 -38 2 -45-34 -73-77Z')
  shade('M-26-157Q50-157 67-91L45-48 77-86 55-27 68-40 67-5 37 21 11-7 -33-50Z',D)
  path('M83-61L57 6 94-24 63 11 100 24 40 27Z')
  line('M-57-157L-35-175 2-167M-45-150L-69-132 -47-94M94-4L85 21 118 48 M95 31L128 53',1.55,G)
  cuff(6,-117,-15,-39,false,30)
  cuff(-15,-40,-106,-12,false,25)
  pop()
  loaded(75,143,.54,.01)
  const e=3*wind+2*breath
  at(-118,-4+e,.48,.99+.16*wind,.48)
  plastic(t,-46,0,47,0,.86)
  pop()
  fist(-114,-11+e,-.77,-.37);fist(-86,-2,.68,.44)
  pop()
  shadow(t)
  fade(ease(8.1,11.73,t),'#fff')
}
export function paint(ctx,id,t,pulse=0){
  c=ctx
  c.save()
  c.lineCap='round'
  c.lineJoin='round'
  box(-100,-100,1800,1200,W)
  screen()
  if(id===32)pack(t,pulse)
  if(id===33)exit(t,pulse)
  if(id===34)clasp(t,pulse)
  if(id===35)alone(t)
  if(id===36)spare(t)
  if(id===37)distant(t)
  c.restore()
  c=undefined
}
