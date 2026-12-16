const {sin:S, cos:C, PI, min, max, pow, sqrt, abs} = Math
const tau = 2 * PI
const ink = '#06090e', night = '#08151e', ochre = '#ac5634', light = '#ffe4a3'
const clamp = x => max(0,min(1,x))
const ease = x => clamp(x)**2 * (3-2*clamp(x))
const mix = (a,b,t) => a+(b-a)*t
const r = i => { const a=S(17.517*i+43.99)*23981.7; return a-Math.floor(a) }
let c, cache, cached, fine
const paths = new Map()
function path(d,f,s,w=1) {
  let p = paths.get(d)
  if(!p) paths.set(d,p=new Path2D(d))
  if(f){ c.fillStyle=f; c.fill(p) }
  if(s){ c.strokeStyle=s; c.lineWidth=w; c.stroke(p) }
}
function oval(x,y,a,b,f,rot=0){
  c.beginPath(); c.ellipse(x,y,a,b,rot,0,tau); c.fillStyle=f; c.fill()
}
function rect(x,y,w,h,f){ c.fillStyle=f; c.fillRect(x,y,w,h) }
function line(x,y,u,v,f,w=1){
  c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineWidth=w;c.strokeStyle=f;c.stroke()
}
function stops(g,arr){
  arr.forEach((col,i)=>g.addColorStop(i/(arr.length-1),col))
  return g
}
const lin=(x,y,u,v,...a)=>stops(c.createLinearGradient(x,y,u,v),a)
const glow=(x,y,b,...a)=>stops(c.createRadialGradient(x,y,0,x,y,b),a)
function enter(x=0,y=0,a=0,z=1){ c.save();c.translate(x,y);if(a)c.rotate(a);if(z!==1)c.scale(z,z) }
function exit(){c.restore()}
function alpha(a){c.globalAlpha*=clamp(a)}
function fill(f){c.fillStyle=f;c.fill()}
function stroke(s,w){c.strokeStyle=s;c.lineWidth=w;c.stroke()}
function bake(id,w,h,draw){
  if(id!==cached){
    release()
    const ctx=c
    cache=typeof OffscreenCanvas==='function'?new OffscreenCanvas(w,h):document.createElement('canvas')
    cache.width=w;cache.height=h
    c=cache.getContext('2d')
    draw();c=ctx;cached=id
  }
  return cache
}
export function release(){
  if(cache)cache.width=cache.height=1
  cached=cache=null;paths.clear()
}

function braid(t){
  enter(-49,39,.22+.03*S(2*t))
  for(let i=0;i<17;i++){
    c.rotate(.05*S(1.83*t-i*.24)-.024)
    const z=1.1-i*.033
    enter(0,0,0,z)
    if(i&1)c.scale(-1,1)
    path('M-14 -9 Q-25 4 -7 19 Q3 29 11 18 Q23 6 13 -8Z',ink)
    path('M14 -8 Q19 5 6 12 Q1 15 -2 22 Q-1 13 -9 10 Q5 11 14 -8','#10222b')
    path('M-14 -7 Q-20 1 -8 10 Q-17 6 -14 -7','#35616b')
    if(fine)path('M-13 -4 Q-15 4 -5 9 M12 -4 Q13 4 3 10 M16 1 Q14 12 6 14',null,'#45727a',.34)
    exit();c.translate(0,13*z)
  }
  path('M-6 0 L6 -1 C7 22 22 33 3 51 Q8 45 -3 34 Q-16 22 -6 0',ink)
  rect(-8,-2,16,7,'#462221')
  exit()
}

function face(t,shut,mum,tear){
  const skin=fine?lin(-34,36,62,4,'#09212c','#19414b','#925842','#d28551','#ffdb93'):lin(-28,0,63,0,ink,'#35242a','#bd7040')
  path('M-47 50 C-68 33 -76 5 -65 -26 C-53 -76 -6 -83 31 -63 C57 -53 54 -27 53 -19 C52 -14 48 -10 52 -3 C54 3 61 13 66 17 Q69 21 63 23 L56 24 Q54 26 55 30 Q61 33 56 35 Q53 36 55 38 Q58 40 53 42 Q49 44 52 50 Q55 62 46 64 Q40 66 25 63 L4 60 L-28 79Z',skin)
  path('M-44 9 Q-17 -8 15 0 L4 9 Q18 6 28 15 Q11 14 6 24 Q2 33 12 39 Q14 53 36 61 Q-8 60 -20 48Z','#28202b59')
  path('M-3 43 Q18 60 33 61 Q48 66 52 54 Q51 66 42 65 L9 61 L-22 51Z','#3d2025')
  path('M49 -43 Q57 -31 50 -16 Q50 -10 52 -4 L65 17 Q68 20 62 22 L56 23 Q53 23 52 27 Q52 22 55 21 L59 19 Q62 18 60 15 Q44 -3 46 -12 Q53 -26 49 -43',fine?'#fff2be':'#f7bb6e')
  path('M45 -3 L42 12 Q39 19 47 22 L42 23 Q36 18 45 -3','#783934a3')
  path('M44 22 Q48 19 53 23 Q50 22 48 24Z','#39181d')
  enter(54,34,fine?0:.26*ease((t-(mum?7:29))/2));c.translate(-54,-34)
  path('M40 35 Q48 31 52 30 L56 31 L58 33 Q54 35 51 35Z','#923831')
  path('M38 35 Q49 36 56 35 Q51 38 54 39 Q47 40 38 35','#d1684c')
  path('M36 34 Q42 36 47 35 L56 35 M44 42 Q49 41 53 42',null,'#4c1e20',.76)
  exit()
  path('M53 27 L55 31 M56 38 L54 41 M52 49 Q55 57 50 61 M50 38 L53 38',null,'#fff3bb',1.12)
  path('M-1 -14 Q17 -24 41 -17 Q49 -15 46 -9 Q34 -4 33 7 Q14 8 0 -3Z','#722f286e')
  enter(0,-1.2*shut)
  path('M-3 -19 Q11 -25 23 -20 Q36 -15 44 -16 Q46 -15 43 -12 Q36 -11 21 -17 Q10 -21 -3 -19', '#2b1820')
  path('M14 -20 Q23 -19 39 -14 M34 -16 L42 -13 M30 -17 L41 -13',null,'#17161b',.55)
  exit()
  const o=1-shut
  enter(31,1)
  c.beginPath()
  c.moveTo(-13,-1)
  c.quadraticCurveTo(-3,4-11*o,9,1)
  c.quadraticCurveTo(0,5,-13,-1)
  fill('#efca97')
  enter();c.clip()
  oval(4,0,4.85,5.3,ink)
  oval(5,3,1.75,1.4,'#49675b')
  oval(6,-1,1.2,1.1,'#ffefb8');exit()
  c.beginPath();c.moveTo(-18,-4);c.quadraticCurveTo(-5,5-12*o,9,1);c.quadraticCurveTo(-2,7-11*o,-14,-.5);c.closePath();fill('#24161a')
  for(let i=0;i<7;i++)line(-12+i*2,1+i*.24-3*o,-16+i*2,1+i*.47-5*o,'#2d171c',.48)
  path('M-17 -6 Q-8 -10 4 -6 Q-8 -8 -17 -6 M-9 5 Q-1 9 7 5 Q0 10 -9 5','#7a372b')
  path('M-7 4 Q-3 6 6 4',null,light,.57)
  exit()
  if(fine){
    enter();alpha(tear*5)
    const y=6+49*tear*tear, x=35-10*S(tear*2.8)
    c.beginPath();c.moveTo(35,6);c.quadraticCurveTo(x,y*.63,x,y);stroke('#fff3c175',1.15)
    oval(x,y,1.18,1.8,'#fdf4cd');oval(x-.5,y+.24,.7,.85,'#81bdbc')
    exit()
    for(let i=0;i<72;i++){
      let x=3+32*r(i),y=11+23*r(i+92)
      if(y<30-abs(x-21)*.4)oval(x,y,.1+.33*r(i+150),.24,'#451c2266')
    }
    for(let i=0;i<30;i++){
      let x=-2+i*.88,y=37+S(i*.08)*10
      line(x,y,x+4,y-7,'#5a292827',.43)
    }
  }
  const hair = 'M-40 65 C-52 64 -68 47 -70 28 Q-78 19 -73 4 C-86 -23 -65 -54 -52 -59 Q-41 -75 -21 -74 C-6 -85 38 -76 46 -61 Q54 -53 50 -40 Q45 -47 37 -45 Q31 -46 29 -51 C20 -33 -7 -35 -9 -13 Q-13 3 -10 11 L-15 28 Q-19 23 -19 12 Q-27 3 -32 14 Q-42 28 -34 41Z'
  path(hair,lin(-61,-46,-30,23,'#102732',ink,'#12131c',ink))
  path('M-75 -10 Q-64 -64 -19 -70 Q-40 -62 -53 -42 Q-59 -36 -61 -21 Q-66 -32 -75 -10 M-66 19 Q-62 -4 -49 -8 Q-56 -1 -56 12 Q-59 24 -66 19','#204651')
  path('M-19 11 Q-28 -5 -35 8 Q-40 19 -31 27 C-24 36 -17 30 -19 23',lin(-34,10,-18,22,'#30252e','#905345','#d48554'))
  path('M-31 18 Q-36 6 -28 6 Q-22 8 -23 17 Q-27 14 -29 19 L-26 24 Q-31 24 -31 18','#482429')
  path('M-10 -73 Q24 -80 45 -58 Q34 -67 8 -68 Q25 -65 30 -56 Q9 -69 -10 -73','#8d5039')
  path('M6 -75 Q34 -72 46 -60 Q54 -52 51 -40 M49 -39 Q43 -46 37 -45',null,'#ffdb88',1.35)
  if(fine){
    for(let i=0;i<41;i++){
      const u=i/41
      c.beginPath();c.moveTo(36-36*u,-55-21*u)
      c.bezierCurveTo(23-48*u,-29-34*u,-37-50*u,-52+9*u,-58-7*u,31+u*16)
      stroke(i%3?'#6ea7af24':'#cca16b40',.27+r(i)*.43)
    }
    path('M26 -50 Q20 -38 2 -28 Q-11 -18 -6 8 M18 -44 Q-15 -32 -9 -7 M-65 -44 Q-85 -18 -72 6 M37 -67 Q59 -57 53 -35 M-15 -74 Q7 -86 32 -74',null,'#101924',.6)
    enter(-6,-18,.044*S(t*1.7))
    path('M0 0 C-8 19 16 24 5 46 M2 -3 C-3 18 12 20 10 36',null,'#251c20',.47)
    exit()
  }
  if(mum){
    path('M34 -50 Q18 -48 16 -33 Q5 -37 0 -22 Q-8 -24 -10 -8 Q-27 -29 -29 -50Z',ink)
    path('M-68 -40 Q-85 -37 -79 -13 Q-88 2 -74 13 Q-109 33 -86 53 C-76 70 -46 62 -44 42Z',ink)
    path('M-82 26 Q-70 20 -59 34 Q-74 27 -80 44 M-77 2 Q-66 -5 -72 -21 Q-59 -4 -77 2','#243541')
    oval(-24,30,5,6,'#f2a039');oval(-23,28,2.7,3,light)
  }
}

function violin(t,p){
  const shape='M-24 87 Q-31 69 -17 63 C6 54 42 60 54 70 L63 67 Q56 77 73 77 Q88 78 88 68 L94 71 C104 63 137 65 143 73 L146 88 Q149 98 135 102 L96 104 Q92 108 88 107 Q89 99 74 102 Q61 102 62 111 L56 109 Q20 122 -14 109 Q-24 106 -24 87'
  path(shape,lin(-20,103,148,70,'#381b1e','#ad4120','#e98436','#81321e','#ef9744','#7c2919','#ec9040'),ink,2.2)
  path('M-24 82 Q12 92 53 88 L62 90 L62 109 L56 108 Q9 120 -18 107Z M88 86 L143 81 Q154 98 133 102 L91 105Z',lin(0,81,0,113,'#321318','#87331b','#c9652c','#61221a'))
  path('M-24 89 Q0 100 55 95 L63 98 L61 109 L53 108 Q15 118 -17 106Z M94 93 L144 88 Q149 99 135 101 L94 104Z','#571e1c96')
  path('M-26 79 Q-4 92 55 87 L63 90 M63 86 Q79 90 90 85 L96 86 L146 81 M-21 106 Q14 119 57 109 L62 111 M89 106 L132 102',null,'#ffb859',1.25)
  path('M-12 65 Q21 58 51 71 L59 70 M97 72 Q120 64 139 71',null,'#ffe89d',1.2)
  if(fine){
    for(let i=0;i<40;i++){
      const x=1+i*1.31
      line(x,91,x-1,110-r(i)*7,i%3?'#f9b14834':'#130b0e42',.4)
    }
    for(let i=0;i<19;i++)line(-14+i*.5,70+i*.77,41,75+i*.54,'#fcb25d40',.29)
  }
  path('M38 83 Q31 82 38 79 C50 76 78 84 85 79 Q91 76 88 82 Q87 80 80 82 Q65 85 43 80Z','#3a110f')
  oval(38,81,3.1,1.82,ink);oval(87,80,2,1.52,ink)
  path('M-35 68 Q-1 54 20 60 Q30 65 43 63 Q51 64 48 68 Q37 78 2 78 Q-23 79 -35 74Z',ink)
  path('M-31 69 Q2 57 19 62 M-31 75 L-30 100 L-20 105',null,'#878076',1.23)
  path('M-9 73 L39 63 L40 72 L-8 76Z',night)
  path('M69 75 L68 54 Q73 51 79 54 L78 75 L74 75 Q73 66 72 75Z','#ffd388','#662813',.9)
  oval(73,62,2.2,2.5,'#63231b')
  path('M128 75 L248 60 L259 65 Q254 75 244 74 L151 81 L140 89Z',lin(0,66,0,82,'#ffae50','#97351b','#380e10'),ink,1)
  path('M96 60 L241 55 L244 64 L99 72Z','#08131a')
  path('M103 69 L240 60 M99 61 L241 55',null,'#48606a',.94)
  path('M241 55 Q262 61 277 55 Q292 51 291 65 Q292 77 278 75 L269 70 L247 73Z',lin(0,55,0,76,'#c97537','#692016','#341418'),ink,1.1)
  oval(281,65,7,6,ink);oval(281,65,5,5,ochre);oval(282,64,3,3,ink)
  for(let i=0;i<4;i++){
    const x=247+i*7,y=64+(i%2?6:-7)
    line(x,64,x+1,y,ink,3);oval(x,y,4,4.8,ink)
    line(36,65+i*1.9,73,52+i*1.5,'#eeeece',.49)
    line(73,52+i*1.5,242,55+i*1.2,i%2?'#e6b972':'#faf6d3',.43+p*.17)
  }
  for(let i=0;i<4;i++){
    const h=(.5+.5*S(t*(8+i*.74)+i*3.71))**2*10,x=172+11*i
    enter(x,57)
    path('M-4 7 Q-7 -1 1 -3 L7 -2 Q11 3 4 6 L4 16 L-2 17Z','#7d3728')
    enter(0,-h,-.2+i*.21)
    path('M-5 0 C-7 -14 -4 -21 7 -20 Q12 -19 16 -8 L14 17 L5 18 L5 -9 Q4 -11 3 0 Q1 5 -5 0',lin(-5,0,14,0,'#f5ac69','#ac5440','#49222a'))
    path('M-4 -4 Q-4 -14 1 -17 Q7 -22 10 -16',null,'#ffdb93',1.25)
    exit();exit()
  }
}

function limb(x,y,u,v,a,b,color,edge){
  const h=Math.hypot(u-x,v-y)
  enter(x,y,Math.atan2(v-y,u-x))
  c.scale(h,a)
  c.beginPath();c.moveTo(0,-1)
  c.bezierCurveTo(.28,-1.13,.53,-.83,.76,-b/a*1.14)
  c.lineTo(1,-b/a)
  c.bezierCurveTo(1.14,-b/a,1.14,b/a,1,b/a)
  c.lineTo(.93,b/a*1.1);c.lineTo(.88,b/a)
  c.bezierCurveTo(.45,.94,.34,1.2,0,1)
  c.bezierCurveTo(-.27,.89,-.26,-1,0,-1)
  fill(color)
  path('M0 -1 Q.24 -1.14 .59 -.83 Q.2 -.96 .16 -.7Z M.77 -.72 L.63 -.49 L.71 -.68 M.8 .72 L.63 .3 L.74 .69',edge)
  exit()
}

function bow(t,p){
  const phase= t<4.4 ? PI*ease(t/4.4) : PI+(t-4.4)*1.94+.53*S((t-4.4)*2.68)
  const d=137-99*C(phase)+6*S(phase*2)
  const a=.46+.12*S(t*1.64)+.06*C(phase)+p*.05
  const x=82-S(a)*d,y=54+C(a)*d
  const ex=-35-d*.49+S(t*2)*9,ey=211+29*S(phase-.7)-d*.07
  const wx=x-22,wy=y+17
  limb(-14,148,ex,ey,46,31,lin(-20,119,ex,ey,night,ink,'#0d1e2a'),'#1e3945')
  limb(ex,ey,wx,wy,33,20,lin(ex,ey,wx,wy,'#0d1d27',ink,'#0d1a22'),'#285460')
  enter(x,y,a)
  path('M0 24 L0 -333 L5 -333 L4 24Z',lin(0,0,5,0,'#9f784f','#fff5ce','#e8c380'))
  path('M-9 25 Q-2 -167 -6 -329 L6 -337 L2 -342 L-12 -333 Q-7 -203 -14 25Z',lin(-14,0,-6,0,'#29121a','#652117','#b84922'),ink,.93)
  path('M-7 -325 Q-2 -180 -9 17',null,'#ffb860',.75)
  rect(-14,-66,7,46,ink)
  for(let i=0;i<14;i++)rect(-14,-65+i*1.9,7,1,'#d7b975')
  path('M-14 -13 L5 -13 L5 -7 Q-4 -5 3 15 L-12 15Z',ink)
  oval(-6,5,3,3,light)
  rect(-15,18,8,9,'#bda486')
  exit()
  enter(x,y,a-.645)
  path('M-48 8 Q-35 1 -26 -10 L-11 -22 Q-4 -27 2 -24 L10 -15 Q18 -11 15 -2 L9 10 L3 18 Q-2 21 -8 17 L-14 21 Q-19 23 -22 20 L-37 33Z',lin(-5,-24,-14,23,'#ffc883','#be6746','#612c2b','#251b27'),ink,1)
  path('M-18 -14 Q-1 -28 7 -32 Q13 -31 12 -23 Q7 -9 5 -7 Q-1 -5 -2 -10 L1 -20 L-12 -8Z','#ce7852')
  path('M-20 -15 Q5 -36 9 -31 M12 -22 L7 -11 M-16 -7 L-6 -14 M9 -12 Q14 -10 14 -4',null,light,1.35)
  path('M-10 -6 Q1 -14 8 -10 L5 1 M-12 3 Q1 -6 6 1 L1 10 M-15 12 Q-4 6 3 10 L0 15 M-29 -1 L-19 -2',null,'#592627',1.23)
  path('M-63 6 L-39 -3 L-26 26 L-34 38 L-63 48Z',ink)
  exit()
}

function nell(t,p){
  const sway=.038*S(t*1.54-.85)+.018*S(t*2.11)+.016*p
  path('M-70 354 L45 344 Q75 375 64 430 L87 577 L76 593 L111 730 L111 746 L146 765 Q151 777 111 776 L68 770 L57 759 Q64 730 45 678 L15 587 L-6 456 Q-13 518 -34 575 L-63 744 Q-63 758 -37 774 L-31 783 Q-42 787 -73 781 L-107 773 L-104 751 Q-95 729 -97 691 Q-98 622 -83 568 Q-88 518 -86 468 Q-100 408 -70 354',ink)
  path('M-83 568 L-65 601 L-80 692 L-85 748 L-94 748 Q-98 615 -83 568 M4 456 Q35 537 36 591 L67 728 L13 578Z','#10232b')
  path('M65 429 L87 577 L76 593 L106 721 M103 752 L143 767 M-6 456 L-31 576 L-53 685',null,'#b77543',2.3)
  enter(0,369,sway);c.translate(0,-369)
  limb(25,144,123,231,40,29,ink,'#162630')
  limb(123,231,175,111,28,20,ink,'#55302a')
  path('M150 123 Q161 92 161 79 L193 72 L218 64 Q213 95 194 104 L181 128Z',lin(159,112,210,86,'#44222a','#b25b40','#f79859'))
  path('M-40 24 Q-25 50 8 53 L15 93 L33 130 L-48 150 L-51 105Z',lin(-36,99,16,83,'#0d2330','#563138','#af5940'))
  path('M-20 55 Q1 64 9 62 L16 103 Q-2 99 -20 55','#421d25')
  path('M-51 83 Q-28 99 15 100 L34 126 Q71 159 68 194 L54 258 L74 349 L58 356 L77 397 Q26 410 -26 404 L-99 415 L-88 322 L-78 266 L-88 167 Q-86 127 -57 115Z',lin(-89,185,78,190,'#17404b',night,ink,'#081018','#0d1f29'))
  path('M-57 84 Q-25 103 14 99 L34 139 L3 123 L-28 150 L-51 114Z',ink)
  path('M14 98 L34 132 L5 121 L-29 148 M-86 164 Q-88 131 -55 113 L-52 83 M-74 269 L-86 357 M-51 309 L37 341 L-67 327 M-68 368 Q-14 368 59 341',null,'#255262',1.28)
  path('M68 198 Q50 244 58 288 L71 353 M31 129 Q60 156 64 179',null,'#b36e3a',2.2)
  braid(t)
  const look=ease((t-27.3)/1.5)*(1-ease((t-33)/2.3))
  enter(33,63,-.11*(1-ease(t/2.2))+.045*S(t*1.54)+.026*C(t*2.4)+.027*p-.115*look)
  c.translate(-33,-63)
  face(t,ease((t-1.1)/1.58)-look,false,ease((t-4.2)/6.6))
  exit()
  enter(27,69,.038*S(t*1.68)+.013*p)
  c.translate(-27,-69)
  violin(t,p)
  bow(t,p)
  exit();exit()
}

function mother(t,p){
  path('M-70 388 L111 393 L124 623 L165 653 Q169 661 118 658 L85 657 L79 639 L53 465 L-48 464Z',ink)
  path('M44 414 L165 419 L195 626 L244 646 Q258 661 192 659 L161 652 L159 629 L85 490Z',ink)
  path('M168 436 L197 626 L238 644',null,'#985338',3)
  path('M-55 305 L56 301 Q75 353 133 373 Q186 385 177 443 L190 552 Q133 581 51 565 L13 471 Q-35 470 -83 445 Q-116 381 -55 305Z',lin(-90,430,154,401,ink,'#12131c',ink))
  path('M24 388 L130 380 Q157 382 165 423 Q138 396 111 399Z M58 424 L112 540 L88 531Z','#232128')
  const bend=.06+.061*S(1.58*t+.25)+.025*C(3*t)
  enter(0,329,bend);c.translate(0,-329)
  path('M-44 35 Q-20 58 16 59 L25 138 L-46 133Z','#7b3e31')
  enter(-23,66,.12*S(1.6*t+.85)+.13-.24*ease((t-5.7)/2))
  c.translate(23,-66)
  face(t,1-ease((t-6.25)/1.5),true,0)
  exit()
  const ivory=lin(-92,166,66,115,'#323039','#966042','#dd995c','#ffebaf')
  path('M-52 83 Q-10 106 20 88 L42 134 Q90 187 63 219 L52 291 L67 317 Q5 339 -71 318 Q-59 274 -80 237 Q-100 181 -80 136 L-59 110Z',ivory)
  path('M-52 86 L-15 124 L24 98 L19 80 Q-4 108 -52 86 M43 124 L74 183 L50 152 L18 131Z','#ffe9a7')
  path('M-43 191 Q-8 216 6 288 L-2 318 L-68 312Z M26 242 L66 214 L43 280 L52 302Z','#311b24a8')
  for(let i=1;i>=0;i--){
    let x=197+18*S(2.4*t+i*4)+14*i
    let y=246-x*S(bend)+i*2+4*S(4*t+i*3)+4*C(t*9)+4*p-6*ease(.5+.5*S(t*2.4+i))
    const ex=16+45*i+20*S(1.8*t+i),ey=269+i*3+7*C(t*3)
    limb(ex,ey,x-26,y,23,13,lin(100,y-12,102,y+25,'#f6b971','#a25439','#3a2026'),'#ffdc88')
    if(!i) {
      limb(-27,146,ex,ey,46,33,ivory,'#efbb79')
      line(ex-26,ey+18,ex+39,ey-13,'#f6c783',6)
    }
    enter(x-24,y,-.08*S(t*4))
    path('M-12 -10 Q17 -16 29 -8 L55 4 L46 12 L17 9 L-4 12Z','#c57549')
    for(let j=0;j<4;j++){
      const end=17+9*S(t*12+j*1.9+i*2)
      line(19+j*4,-6+j*3,42+j*5,3+j*3,'#f5ad64',6)
      line(42+j*5,3+j*3,45+j*6,end,'#c77043',5)
    }
    exit()
  }
  exit()
}

function piano(t){
  enter(0,76);c.scale(1,.72)
  rect(-489,-32,224,32,ink)
  rect(-468,-9,165,19,'#1b1920')
  rect(-462,0,164,265,ink)
  rect(-440,25,115,221,'#16131a')
  rect(-457,26,10,236,'#301d21')
  path('M-460 9 L-470 -29 L-345 -103 L-334 -95 L-347 -33 L-438 -9Z',ink)
  path('M-458 -12 L-349 -54 L-352 -27Z','#c77336')
  for(let i=0;i<22;i++)line(-441+i*4,-10,-446+i*4,-14-i*1.59,'#542228',2)
  rect(-451,66,169,123,'#090c13')
  path('M-311 4 L-294 142 Q-298 187 -249 211 L-249 230 L-312 243Z',ink)
  path('M-304 151 L-251 209 L-249 230 M-264 6 L-327 5 M-481 -34 L-354 -89',null,'#ce7437',3)
  exit()
  rect(-462,261,164,376,ink)
  rect(-328,271,157,40,ink)
  rect(-315,264,141,10,'#ffffcb')
  rect(-338,250,116,17,ink)
  path('M-313 306 L-174 302 Q-214 360 -209 419 L-214 608 L-193 626 L-193 658 L-473 658 L-473 619 L-275 598 L-267 372Z',ink)
  path('M-299 337 L-262 359 L-295 610Z','#442629')
  path('M-451 95 L-451 629 M-308 305 L-174 303 M-215 431 L-217 599',null,'#ce7437',3)
  enter(0,36)
  line(-300,170,-325,74,ink,9)
  path('M-290 180 Q-305 110 -305 54 Q-284 43 -280 53 L-262 172Z','#ffeab0',ink,3)
  for(let i=0;i<5;i++)line(-291,70+i*17,-282,68+i*17,ochre,2)
  enter(-276,174,.05*S(3*t))
  path('M-13 2 L-35 -113 L-17 -123 L8 1Z','#ffce75',ink,2)
  exit();exit()
  rect(-113,440,174,39,ink);rect(-100,475,22,183,ink);rect(20,475,21,183,ink)
  rect(-103,481,148,6,'#864228')
}

function windowLight(){
  rect(0,0,1800,1120,lin(0,120,1700,830,'#0c3540','#081d28','#020910','#115665','#9ae4c8'))
  rect(956,0,794,1120,lin(0,0,0,990,'#fbca75','#f6e7b1','#7ccac1','#156475','#07384c'))
  for(let i=0;i<32;i++){
    const x=979+r(i)*750,y=285+r(i+417)*174
    rect(x,y,100,207,i%2?'#2b6a736b':'#1a354954')
    rect(x,y,3,-124,'#866551a0')
    rect(x,y-53,33,2,'#866551a0')
  }
  rect(956,475,794,630,lin(0,475,0,1087,'#1b6067','#91d1b8','#117e85','#064958'))
  for(let i=0;i<1052;i++){
    const x=931+r(i)*805,y=486+r(i+311)*603
    oval(x,y,6+r(i+47)*69,r(i*2)*6,i%4?'#07303c45':'#e9eaba63',.068*S(i))
  }
  for(const x of [858,1378,1450,1700]){
    rect(x,0,69,1120,'#08212a');rect(x-21,0,23,1120,'#163e46')
    rect(x+66,0,12,1120,'#ecac5b')
  }
  rect(920,369,890,41,'#193840')
  rect(920,409,890,8,'#955a33')
  for(let i=0;i<14;i++){
    const x=i*63
    rect(x,0,69,1120,lin(x,0,x+68,0,'#020b12','#112d38','#050b15'))
  }
  rect(0,0,1800,1120,glow(1240,298,802,'#fff7b975','#f4bb623c','#15263700'))
  rect(0,0,1800,1120,lin(0,232,0,1120,'#04142100','#10202a17','#01101dbe'))
}
function close(t,p){
  const bg=bake(48,900,560,()=>{enter(0,0,0,.5);windowLight();exit()})
  const mv=69-58*C(t*.225)
  c.drawImage(bg,-mv,-48+17*S(t*.44),1800,1120)
  for(let i=0;i<64;i++){
    const x=950-mv+r(i)*873+20*S(t+i),y=387+r(i+51)*444+4*S(i+t*3)
    enter();alpha(.3+.29*S(i*2.75+t*2.23))
    oval(x,y,6+r(i+552)*20,6+r(i+552)*20,'#fff4c789');exit()
  }
  for(let i=0;i<107;i++){
    oval((r(i)*1621+t*7)%1610,r(i+1)*940-3*t+7*S(t+i),.6+r(i+221)*1.5,.9,'#ffebb792')
  }
  const s=3.82+.64*ease(t/10)
  const drift=.038*S(t*1.54-.85)+.018*S(t*2.11)+.016*p
  enter(671-335*s*drift+17*S(.54*t),361+13*C(t*.6),-.014+.021*S(.5*t),s)
  nell(t,p);exit()
  rect(606,0,994,911,glow(1321,214,720,'#ffe4883d','#ffb74d19','#fa993700'))
  rect(0,0,1600,1000,lin(0,746,0,1000,'#04111e00','#05141dc1'))
}
function sky(){
  rect(0,0,1600,1000,lin(0,0,0,1000,'#040712','#04212f','#11636d','#03131f','#06080f'))
  rect(0,0,1600,1000,glow(792,533,600,'#ecbb75','#50908380','#00091900'))
  enter(800,303,-.39)
  for(let i=0;i<187;i++){
    const x=1800*r(i)-900,y=(r(i+101)+r(i+201)+r(i+746)-1.5)*130
    const b=50+120*r(i+7541)
    oval(x,y,b,b,glow(x,y,b,i%3?'#438c921e':'#96756b16','#132e4600'))
  }
  exit()
  for(let i=0;i<4600;i++){
    const x=r(i*4)*1600, y=i%4?r(i+54)*810:533-(x-292)*.4+r(i+87)*133-86
    const a=.26+pow(r(i+400),7)*1.39
    oval(x,y,a,a,i%2?'#fff3c69b':'#9cd8da9e')
  }
}
function staves(t,p){
  for(const side of [1,-1]){
    enter(800,620);c.scale(side,1)
    for(let i=0;i<34;i++){
      const u=((i+t*1.82)/34)%1
      const x=72+650*pow(u,1.32)+92*S(u*5+t*.5),y=49-u*717
      const b=170+75*S(5*u+t*.33)
      enter(x,y,-.24*S(4*u+t*.7))
      alpha((1-u)*ease(u*6)*.64)
      path('M-70 0 L70 0 L52 -14 L-63 -14Z','#071b2b8c')
      line(-b*.55,0,b*.5,0,'#fff2b3',2.9)
      for(let j=1;j<5;j++)line(-b*.55,-j*3,b*.46,-j*3,'#85e4d8',.9)
      exit()
    }
    for(let j=0;j<3;j++){
      for(let k=0;k<5;k++){
        const a=k*6+j*114
        c.beginPath();c.moveTo(2,63)
        c.bezierCurveTo(171,12,275+a,-105-j*44,182+a+135*S(t*.5+j),-278-k*7)
        c.bezierCurveTo(92+a+80*S(t*.7+j),-420-k*8,648+123*S(t*.47+j),-481-a,951,-711-a)
        stroke(k===0?'#ffe4a8aa':'#83e8e48d',k===0?2.2+p:1)
      }
    }
    exit()
  }
}
function walls(t){
  const q=ease((t-.47)/5.32)
  if(q===1)return
  for(const side of [-1,1]){
    enter(800+side*843*q,725,side*q*1.4);c.scale(side,1)
    rect(-1,-865,950,868,lin(12,-558,807,-103,'#124654','#0b2434','#040b13'))
    rect(5,-734,434,652,'#061622')
    rect(14,-720,406,624,lin(0,-715,0,-88,'#c08759','#f1dfa0','#34818a','#083341'))
    for(let i=0;i<22;i++){
      const y=-362-74*r(i)
      rect(16+i*17,y,34,-92-y,i%2?'#112f3d60':'#06304068')
      rect(16+i*17,y,1.5,-83,'#222931b0')
    }
    rect(14,-284,406,189,'#0f4e5a')
    for(let i=0;i<98;i++)rect(16+356*r(i),-280+163*r(i+24),41*r(i+71),2,'#c0e4cb68')
    for(const x of [0,185,409]){
      rect(x,-735,26,654,'#101e29');rect(x,-735,3,654,'#de9a50')
    }
    rect(0,-570,430,22,'#0d222c');rect(0,-78,473,25,ink)
    rect(0,-56,464,2,'#5da6a3');rect(0,-11,1000,16,ink)
    for(let i=0;i<21;i++){
      const x=365+i*16+10*S(i*.2+t*.9)
      c.beginPath();c.moveTo(382+i*16,-835)
      c.bezierCurveTo(x,-457,x+86*S(i*.13+t),-195,x+65*S(t+i*.17),0)
      c.lineWidth=19;c.strokeStyle=i%3?'#123a46b6':'#09222fcc';c.stroke()
    }
    exit()
  }
}
function stage(t,p){
  c.drawImage(bake(49,1600,1000,sky),0,0)
  for(let i=0;i<92;i++){
    const x=1600*r(i),y=r(i+91)*663,z=(.51+.44*S(t*1.73+i*5))*5
    line(x-z,y,x+z,y,'#fff8d6ac',1)
    line(x,y-z*1.7,x,y+z*1.7,'#ffeca8ad',1)
  }
  staves(t,p)
  walls(t)
  for(let i=-17;i<=17;i++){
    const k=abs(i)
    const a=ease((t-1.5-k*.18)/2.23)
    const b=ease((t-4.24-k*.12)/4.9)
    const y=714-a*68+min(k,4)*2+max(0,k-3)*a*(8*S(t*1.18-k*.34)+7)-b*k*k*.83
    enter(800+i*(32+14*a),y,-i*(.036+.021*b))
    c.scale(1,1-.46*a)
    const paint=lin(0,0,0,638,'#cb9051','#4c2f29','#12313b','#04111c')
    path('M-15 0 H15 L70 694 H-70Z',paint,'#04111d',2)
    path('M-14 2 H14 L49 468 M-14 6 L-46 415',null,'#f2b9657d',1.4)
    for(let j=0;j<5;j++)line((r(i*7+j)-.5)*26,5,(r(i*7+j)-.5)*91,244+347*r(i+j*35),'#1718236d',1.5)
    oval(0,9,1.71,1.35,ink)
    exit()
  }
  rect(0,723,1600,277,lin(0,723,0,1000,'#080e1900','#030916df'))
  const q=ease(t/10.4)
  const z=.5+1.75*pow(1-q,2.24)
  const x=696+42*q, y=308+15*q
  oval(x,y+776*z,238*z,13*z,'#070916a5')
  enter(x,y,0,z);nell(t+11,p);exit()
  for(let i=0;i<128;i++){
    const a=r(i+72),u=(r(i)+.11*t*(.5+a))%1
    const x=800+(a-.5)*(194+950*u)+51*S(t+7*i+5*u),y=728-821*u
    line(x,y,x+u*2,y+1+5*r(i+9),i%3?'#ffe197be':'#affffb9c',.9+2*r(i))
  }
}

function solar(){
  rect(0,0,1600,1000,lin(0,0,0,620,'#030915','#0b3643','#30404a','#b55532','#0d222e'))
  rect(0,0,1600,760,glow(800,391,785,'#ffedb8','#ffad51','#d45728c4','#771f1400'))
  for(let i=0;i<1504;i++){
    const x=r(i)*1600,y=r(i+113)*560
    oval(x,y,.43+r(i+2),.79,'#ffe9a6a3')
    if(i%6===0)rect(x,y,153*r(i+256),.55,'#ffe79550')
  }
  const sun=glow(800,432,391,'#fffde0','#fff8bb','#ffe690','#ffce62','#ff952e')
  oval(800,430,391,391,sun)
  c.strokeStyle='#ffef9c';c.lineWidth=3;c.stroke()
  enter();c.clip()
  for(let i=0;i<3104;i++){
    const x=403+792*r(i*3),y=38+671*r(i+113)
    rect(x,y,1+181*pow(r(i+39),6),.4+r(i+88),i%3?'#fff4975c':'#bf4e221d')
  }
  for(let i=0;i<171;i++){
    let y=78+r(74*i)*534
    rect(315,y,1000,.4+r(i+517)*1.22,i%2?'#fff9ca52':'#96322412')
  }
  exit()
  for(let i=0;i<3;i++){
    c.beginPath();c.arc(800,430,398+i*i*7,0,tau);stroke('#ffd98760',1.6-i*.5)
  }
  for(let i=0;i<32;i++){
    let x=i%2?1600*r(i)*.22:1600-1600*r(i)*.22,y=195+356*r(i+22)
    oval(x,y,23+r(i+124)*265,1+r(i+129)*6,'#3d1d2d44',.014*S(i))
  }
}
function seaPrint(){
  const t=0
  rect(-80,0,1760,512,lin(0,0,0,466,'#5c3630','#192b35','#043243','#031a28','#040a11'))
  rect(-80,0,1760,512,lin(380,0,1220,0,'#ec512700','#ff8b338c','#ffde7e','#ff8b338c','#ec512700'))
  rect(-80,0,1760,512,lin(0,0,0,500,'#fdb25586','#1d142400','#030c16c8'))
  const paints=[ink,'#052232','#164451','#080f1c','#3d1d25','#ff812e','#ffb434','#ffe18a','#fff6bd','#82ccbf']
  const rows=paints.map(()=>new Path2D())
  for(let i=0;i<105;i++){
    const v=(i+1)/105,y=479*v*v,wave=1+v*13
    let x=-200
    const mid=808+S(i*5.42+t*2.17)*93
    while(x<1680){
      const u=x-800
      const q=i*47+Math.floor((x+200)*.05)
      const phase=t*(1.63+r(q))+.047*x+i*3
      const d=abs(x-mid)/(367-106*v)
      const gold=d+.35*S(phase)+r(q+512)*.22<1
      const z=y+wave*(.43*S(phase)+.32*S(.007*x+t+i))
      const w=(18+pow(r(q+317),2)*135)*(.37+v*1.1)
      const a=x+13*S(phase)
      const b=(.2+.86*r(q+64))*wave
      const layer=rows[gold?4+Math.floor(5*r(q+42)):Math.floor(4*r(q+318))]
      layer.moveTo(a,z);layer.quadraticCurveTo(a+w*.33,z-b,a+w*.67,z)
      layer.lineTo(a+w,z+b*.27);layer.quadraticCurveTo(a+w*.44,z+b*.93,a,z)
      if(r(q+68)>.51){
        const glint=rows[gold?8:(abs(u)<443?5:9)]
        const j=.51+.49*S(phase)
        glint.moveTo(a,z-b*.29);glint.lineTo(a+w*j,z-b*.46);glint.lineTo(a+w*.24,z-b*.21+j*1.54)
      }
      x+=w*.72
    }
  }
  rows.forEach((p,i)=>{c.fillStyle=paints[i];c.fill(p)})
}
function sea(t,p,h){
  enter(0,Math.floor(h))
  for(let i=0;i<72;i++){
    const u=i/72,y=Math.floor(u*u*490),d=Math.max(1,Math.floor((i+1)*(i+1)*490/5184)-y)
    const dx=(5+32*u)*S(i*.76+t*1.28)+(3+18*u)*S(i*.26-t*2.4)
    const dy=(.8+u*6)*S(i*.34+t*1.17)
    c.drawImage(cache,80+dx,640+y+dy,1600,d+1,0,y,1600,d+1)
  }
  for(let i=0;i<192;i++){
    const u=r(i),x=815+573*(r(i+138)-.5)+22*S(t+i),y=2+pow(u,2)*450
    const a=pow(.51+.48*S(t*3.2+5*i),5)*(2+p*3+6*u)
    oval(x,y,(i%3?3:9)*a,a*.38,i%3?'#fffac6':'#ff9e21')
    if(a>3.2)line(x,y-a*1.4,x,y+a*1.4,'#ffffe2',1.65)
  }
  exit()
}
function flock(t,z,b){
  const birds=[new Path2D(),new Path2D(),new Path2D()]
  for(let side of [-1,1]){
    for(let i=0;i<152;i++){
      const k=i+side*311
      const age=t-.24-8.4*r(k+471)
      if(age<0)continue
      const q=age*(.105+.058*r(k+62))
      const spread=pow(q,.89)
      const x=800+side*((side===1?141:149)*z+spread*(425+423*r(k+83)))+22*S(q*8+i)
      const y=b-z*(side===1?223:278)+28*S(k)-spread*(326+378*r(k+5))+q*q*251*(.35+r(k+6))+49*S(q*6+k)*ease(q*4)
      if(y<-100||x<-80||x>1680)continue
      const size=(2.8+23*pow(r(k+48),3))*ease(age*2.29)*(1+.58*q)
      const a=side*(.29-q*.46+.42*S(i+t*1.2)),sn=S(a),co=C(a)
      const wing=.21+S(t*(4+3*r(k+8))+i*81)*.68
      const p=birds[i%3],u=co*size,v=sn*size
      const l=x-u+v*wing,m=y-v-u*wing
      p.moveTo(l,m)
      p.quadraticCurveTo(x-u*.51+v*(wing+.16),y-v*.51-u*(wing+.16),x+v*.1,y-u*.1)
      p.lineTo(x+v*.22,y-u*.22)
      p.lineTo(x+u*.09+v*.11,y+v*.09-u*.11)
      p.quadraticCurveTo(x+u*.61+v*(wing+.15),y+v*.61-u*(wing+.15),x+u+v*wing,y+v-u*wing)
      p.quadraticCurveTo(x+u*.55+v*(wing-.13),y+v*.55-u*(wing-.13),x-v*.14,y+u*.14)
      p.lineTo(x-u*.11-v*.31,y-v*.11+u*.31)
      p.quadraticCurveTo(x-u*.26+v*(wing-.11),y-v*.26-u*(wing-.11),l,m)
    }
  }
  birds.forEach((p,i)=>{c.fillStyle=[ink,'#24141b','#512022bb'][i];c.fill(p)})
}
function duet(t,p){
  const sun=bake(50,1760,1152,()=>{solar();enter(80,640);seaPrint();exit()})
  const sunz=1+.17*ease(t/12)+.007*p
  enter(800,430,0,sunz);c.drawImage(sun,0,0,1600,602,-800,-430,1600,602);exit()
  const h=544+17*S(t*.28)
  sea(t,p,h)
  const z=.79+.33*ease(t/5.9)-.27*ease((t-8)/5.8)
  const b=671+5*S(t*1.79)+9*S(t*.73)
  flock(t,z,b)
  for(let i=0;i<52;i++){
    const y=i*5.93,a=.58+.41*C(t*3+i*251)
    const x=27*S(1.65*t+i*.43)+16*C(i*34+t)
    enter(800+x,b+y);alpha((1-i/52)*.9)
    oval(0,0,(283+24*a)*z*max(0,1-i/6),5.1,ink)
    oval(-141*z,0,(52+72*a)*(1-i/68)*z,2+4*a,ink)
    oval(101*z,0,(77+69*a)*(1-i/52)*z,3+4*a,ink)
    exit()
  }
  enter(800,b,.015*S(t*1.44),z)
  path('M-292 -8 L-247 -27 L263 -27 L298 -8 L263 16 L-251 16Z',ink)
  path('M-281 -11 L-244 -29 H260 L292 -11Z','#713224')
  for(let i=-20;i<=20;i++){
    const x=13.68*i
    pathKey(x,i)
  }
  path('M-295 -6 H297 M-261 12 H266',null,'#ae5729',1.82)
  enter(-163,-343,0,.42);nell(t+22,p);exit()
  enter(160,-292,0,.42)
  piano(t);c.scale(-1,1);mother(t,p)
  exit()
  exit()
  for(let i=0;i<29;i++){
    const x=800+z*(r(i)-.5)*695+16*S(t+i)
    oval(x,b+16+14*S(t*2+i),2+29*r(i+82),1.7,i%4?ink:'#ffce63')
  }
}
function pathKey(x,i){
  rect(x,-18,12.8,11,'#edb369')
  if(![0,3].includes((i+21)%7))rect(x-2,-21,5,9,ink)
}
export function paint(ctx,id,t,pulse=0){
  c=ctx;c.save();c.lineCap='round';c.lineJoin='round'
  fine=id!==50
  if(id===48) close(t,pulse)
  else if(id===49) stage(t,pulse)
  else duet(t,pulse)
  c.restore()
}
