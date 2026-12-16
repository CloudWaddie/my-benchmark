const {sin,cos,PI,sqrt,floor,abs}=Math, tau=PI*2
const ink='#06090e', sea='#042330', ice='#5bb9b5', bone='#f2ebd1', gold='#f0ac54', red='#ef482f'
const rnd=n=>{let a=sin(n*17.329+4.91)*41981.248;return a-floor(a)}
const sat=x=>Math.max(0,Math.min(1,x))
const fade=(a,b,x)=>{let q=sat((x-a)/(b-a));return q*q*(3-2*q)}
const mix=(a,b,f)=>a+(b-a)*f
let cache,shot
export function release(){if(cache)for(let a of Object.values(cache))a?.close?.();cache=null;shot=null}
function image(w,h,fn){
  const s=typeof OffscreenCanvas!=='undefined'?new OffscreenCanvas(w,h):Object.assign(document.createElement('canvas'),{width:w,height:h})
  const g=s.getContext('2d')
  g.lineJoin='round'; g.lineCap='round';fn(g)
  return s.transferToImageBitmap?s.transferToImageBitmap():s
}
function grad(g,...colors){colors.forEach((a,i)=>g.addColorStop(i/(colors.length-1),a));return g}
const lin=(c,x,y,X,Y,...s)=>grad(c.createLinearGradient(x,y,X,Y),...s)
const halo=(c,x,y,r,...s)=>grad(c.createRadialGradient(x,y,0,x,y,r),...s)
function rect(c,col,x,y,w,h){c.fillStyle=col;c.fillRect(x,y,w,h)}
function circle(c,col,x,y,r,s,w=1){
  c.beginPath();c.arc(x,y,r,0,tau)
  if(col){c.fillStyle=col;c.fill()}
  if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}
}
function path(c,d,col,s,w=1){
  let p=new Path2D(d)
  if(col){c.fillStyle=col;c.fill(p)}
  if(s){c.lineWidth=w;c.strokeStyle=s;c.stroke(p)}
}
function line(c,col,w,...a){
  c.beginPath(); c.moveTo(a[0],a[1])
  for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.strokeStyle=col;c.lineWidth=w;c.stroke()
}
function poly(c,col,...a){
  c.beginPath();c.moveTo(a[0],a[1])
  for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.fillStyle=col;c.fill()
}
function set(c,x=0,y=0,a=0,s=1,v=s){c.save();c.translate(x,y);if(a)c.rotate(a);c.scale(s,v)}
function repeat(c,n,f){
  c.save()
  for(let i=0;i<n;i++){f(i);c.rotate(tau/n)}
  c.restore()
}
function space(c,k){
  let y=k===17?310:460
  let colors=k===18?['#fff4c7','#85caca','#28616a','#08232f',ink]:k===17?['#ffe5a1','#80c4b6','#165763','#072c3b','#050a15']:['#c49751','#32716e','#0c3746','#051925',ink]
  rect(c,halo(c,800,y,k===18?810:715,...colors),0,0,1600,1000)
  set(c,800,y)
  for(let i=0;i<250;i++){
    c.rotate(rnd(i)*tau)
    let s=100+rnd(i+15)*350
    poly(c,i%2?'#ffeab408':'#02081708',0,0,-36,s,10,1000,34,s*1.1)
  }
  for(let j=0;j<5600;j++){
    let x=rnd(j*3)*1800-900,h=rnd(j*3+1)*1600-800,v=rnd(j*3+2)
    rect(c,v>.92?'#ffe7aa99':'#f9f5cc24',x,h,v*1.8,v<.35?v*56:v*1.7)
  }
  c.restore()
}
function air(c,t,n,s=1){
  for(let i=0;i<n;i++){
    let u=rnd(i*5),v=rnd(i*5+1),w=rnd(i*5+2),r=.55+w*w*2.8
    let x=1600*u+18*sin(i+t*w),y=1030*(1-((v+t*(.025+.09*w)*s)%1))
    rect(c,i%3?'#fff4cd70':'#ffc26c',x,y,r,r*(1.3+w*sin(i+t*5)))
  }
}
function bow(c){
  path(c,'M-13 283L-13 -276L-11 -272L-8 282Z',lin(c,-13,0,-8,0,bone,'#edc079','#9e5932'))
  path(c,'M-12 -276L-15 -284Q-6 -281 3 -288Q11 -281 10 -267C-11 -90 5 130 13 283L7 284Q-10 -52 5 -268Q4 -275 -12 -276',lin(c,0,-270,0,265,'#ffc566','#8b3518','#ffc87d','#702410'),ink,1.8)
  path(c,'M-9 -282L1 -286Q10 -282 8 -262Q-7 -62 11 277',null,'#ffe5a6',1.3)
  path(c,'M-16 280L-16 261Q0 265 4 240L10 235L12 284Z',ink,bone,1.1)
  circle(c,'#94dfda',-4,273,4,gold,1)
  rect(c,lin(c,4,0,15,0,gold,bone,ink),4,283,11,14)
  for(let j=0;j<30;j++)line(c,j%4?'#e0c39a':'#753c10',.9,4,167+j*1.7,11,166+j*1.7)
}
function hammer(c){
  rect(c,lin(c,-7,0,7,0,'#622e10',bone,'#84472b'),-7,-161,14,160)
  path(c,'M0 -128L-29 -137L-32 -162Q-18 -191 24 -177L39 -169L39 -140Z',lin(c,0,-178,0,-131,bone,'#cfa46c','#53422d'),ink,3)
  path(c,'M11 -179Q-40 -205 -47 -163Q-50 -123 9 -130Q-52 -146 -17 -171Q-6 -175 11 -172Z','#762316',red,2)
  path(c,'M17 -192C-81 -232 -82 -84 9 -123L9 -130C-58 -121 -50 -202 16 -178Z',lin(c,-61,0,14,0,bone,'#fee5bf','#987a50'),bone)
  for(let i=0;i<6;i++)path(c,`M${10-i} ${-190+i*2}C${-76+i*6} -221 ${-75+i*6} -96 0 ${-122-i*1.5}`,null,'#44281b60',.75)
  circle(c,ink,0,0,15,gold,2);circle(c,bone,0,0,7);line(c,ink,2,-5,2,5,-2)
}
function ribbon(c,f){
  path(c,`M-6 0C-17 36 ${-76+f*15} 47 ${-91-f*10} ${109+7*f}L-71 94L-65 107C-49 63 -10 45 5 -1Z`,'#cc211d')
  path(c,`M5 1Q${34-f*24} 53 ${103+f*21} ${54-16*f}L91 66L103 79Q18 79 -4 4Z`,red)
  path(c,'M-4 2Q-70 -56 -66 -11Q-49 22 -2 6Q-54 13 -62 -17Q-49 -32 -4 2','#842015')
  path(c,'M-4 6Q-68 -4 -62 -21Q-64 -44 -22 -15L2 -1Q-39 -50 -67 -35Q-93 7 -4 6Z','#ff5436')
  path(c,'M4 5Q52 -44 60 -26Q66 3 4 6Q71 26 76 -25Q73 -71 1 -1Z','#ec2f1e')
  path(c,'M1 6Q43 15 60 -26Q71 -1 38 8L9 11Z','#941718')
  path(c,'M-11 -5L8 -9L13 7L-2 14L-10 8Z','#ff5834')
  path(c,'M9 -4Q54 -49 68 -35M-64 -34Q-45 -42 -8 -10M-9 -3L-2 -6',null,'#ffb576',2)
}
function spool(c){
  circle(c,'#030711',0,0,124,'#e6c789',2)
  for(let i=0;i<30;i++)circle(c,null,0,0,75+i*1.55,i%4?'#93705280':'#fae2aa70',.85)
  circle(c,lin(c,-80,-80,80,80,bone,'#7cc2b7',bone),0,0,76,ink,4)
  circle(c,ink,0,0,39,gold,3)
  repeat(c,6,()=>{
    path(c,'M-19 -63Q0 -71 19 -63L10 -46L-10 -46Z',sea,ink,1.8)
    path(c,'M-8 -41L-7 -26L7 -26L8 -41',bone)
    line(c,bone,1,0,-103,0,-78)
    circle(c,ink,36,-60,2.9)
  })
  circle(c,'#092231',0,0,21,bone,1.4)
  circle(c,'#02070b',0,0,12,gold,1.5)
}
function wheel(){
  const bg=image(1600,1000,g=>space(g,16))
  const ring=image(1760,1760,g=>{
    g.translate(880,880)
    circle(g,'#03111ddd',0,0,854,gold,2)
    for(let j=0;j<25;j++){
      circle(g,null,0,0,184+j*26,j%5?'#4a8684':'#ddc285',j%3?.8:2)
    }
    repeat(g,48,i=>{
      poly(g,i%2?'#073f4c':'#185763',0,-186,0,-806,88,-680)
      poly(g,i%2?'#051520':'#598d87',0,-555,78,-601,91,-705)
      poly(g,i%3?'#eff9d5':'#efb361',0,-702,0,-841,60,-837,44,-752)
      poly(g,ink,0,-703,44,-749,70,-814,56,-695)
      poly(g,i%2?'#bce2c4':'#c9a263',0,-187,47,-437,39,-383)
      line(g,'#eebf7d',1.2,0,-174,0,-830)
      for(let j=0;j<12;j++)line(g,'#eddaa798',.8,3,-699+10*j,61,-666+9*j)
      circle(g,gold,0,-541,5,ink,3)
    })
    repeat(g,288,i=>line(g,i%6?bone:gold,i%6?1:4,0,-518,0,i%6?-502:-488))
    for(let i=0;i<4;i++)circle(g,null,0,0,482+i*13,i%2?ink:bone,i%2?4:1.2)
    circle(g,'#030b14',0,0,196,bone,1.8)
    repeat(g,84,i=>line(g,i%7?gold:red,i%7?2:6,0,-182,0,i%7?-164:-136))
  })
  const tools=image(900,640,g=>{
    set(g,146,145);spool(g);g.restore()
    set(g,346,305);bow(g);g.restore()
    set(g,490,235);hammer(g);g.restore()
  })
  return {bg,ring,tools}
}
function carousel(c,t,p){
  const {bg,ring,tools}=cache
  c.drawImage(bg,0,0)
  let u=t*(.44+.043*t),z=.82+.16*cos(t*1.57)+.35*fade(4,6,t)-.47*fade(6,8,t)+1.38*fade(9,11,t)+.035*p
  let l=t*3.75,q=floor(l)+fade(.05,.41,l%1)
  set(c,800+29*sin(t),447+44*cos(t*.82),.41*sin(.56*t),z,z*(.82+.17*cos(1.17*t)))
  set(c,0,0,-u*.73)
  c.drawImage(ring,-880,-880)
  c.restore()
  set(c,0,0,u*.41)
  repeat(c,12,i=>{
    set(c,0,-615,.24*q+i,.76)
    c.drawImage(tools,0,0,285,285,-146,-145,285,285)
    c.restore()
  })
  c.restore()
  set(c,0,0,-u*.32+.115*q)
  repeat(c,16,i=>{
    set(c,0,-186,.42+.4*sin(t*7-i*1.57),1.35)
    c.drawImage(tools,410,3,148,260,-80,-232,148,260)
    c.restore()
  })
  c.restore()
  set(c,0,0,u*.91)
  repeat(c,12,i=>{
    set(c,0,-431+47*sin(i*PI+t*9),.36+.17*cos(t*3))
    c.drawImage(tools,308,6,78,604,-38,-299,78,604)
    c.restore()
  })
  c.restore()
  set(c,0,0,-.6*u)
  repeat(c,8,i=>{
    let f=sin(t*7+i*1.57)
    set(c,0,-285+13*f,2.66+.19*f,.86+.12*f)
    ribbon(c,f)
    c.restore()
  })
  c.restore()
  set(c,0,0,q*PI/6+.28*u,1.08)
  c.drawImage(tools,0,0,285,285,-146,-145,285,285)
  c.restore()
  c.restore()
  air(c,t,125)
}
function pearl(a,b,t){
  return `rgb(${a.map((x,i)=>Math.round(mix(x,b[i],t))).join(',')})`
}
function keys(){
  let bg=image(1600,1000,g=>{
    space(g,17)
    g.translate(800,310)
    for(let j=0;j<83;j++){
      let r=95+j*9.3
      g.beginPath();g.arc(0,0,r,-PI+rnd(j)*1.7,rnd(j)*1.9)
      g.lineWidth=j%6?.6:1.4;g.strokeStyle='#feefc850';g.stroke()
    }
    circle(g,'#ffffd6',0,0,57)
  })
  const fog=[136,192,177],sky=[239,235,204]
  let palette=Array.from({length:64},(_,i)=>{
    let q=i/63
    return [[2,8,14],[9,32,42],[28,77,83],[83,140,139],[166,194,174],sky,[255,255,228],[241,159,59]].map(a=>pearl(a,fog,q))
  })
  return {bg,palette}
}
function river(c,t,p,lane){
  let main=lane===0, side=lane===1?1:-1
  let progress=main?7*t+.5*t*t:lane===1?-7*t:10*t
  let speed=progress-floor(progress), count=main?78:46
  function edge(i){
    let z=(i-speed)*.67+1.8,D=560/z
    let w=.19*z-t*1.2
    let x=main?sin(w)*1.34+sin(t*.7+z*.12)*.082*z:side*(8.2+3.4*cos(w*.63)+z*.08)
    let y=main?4.7+.55*sin(w*1.7)+.075*z*cos(w*.6):1.8+6*sin(w*.53+lane)
    let theta=main?.16*sin(w)+.25*cos(t+z*.075):.7*sin(w*.9)+side*.59
    let length=main?7.8:5.3
    return {x:x*D,y:y*D,dx:length*D*cos(theta),dy:length*D*sin(theta),D,z}
  }
  let b=edge(count)
  for(let i=count-1;i>=0;i--){
    let a=edge(i)
    let k=i+floor(progress),r=rnd(k*17)
    let strike=(t*3.52+r*8)%5,hit=strike<1?sin(strike*PI):0
    let down=hit*.14
    let colors=cache.palette[floor(63*fade(9,main?54:31,b.z))],D=b.D
    let h1=a.x-a.dx*.5,h2=b.x-b.dx*.5
    let v1=a.y-a.dy*.5+a.D*down,v2=b.y-b.dy*.5+b.D*down
    let x1=a.x+a.dx*.5,x2=b.x+b.dx*.5,y1=a.y+a.dy*.5,y2=b.y+b.dy*.5
    if(main){
      if(h2<h1){
        poly(c,colors[0],h1,v1,h2,v2,h2,v2+1300,h1,v1+1300)
        line(c,colors[2],1.5,h1,v1,h1,v1+1250)
      }
      if(x2>x1){
        poly(c,colors[1],x1,y1,x2,y2,x2,y2+1300,x1,y1+1300)
        line(c,colors[2],1,x2,y2,x2,y2+1250)
      }
    }
    poly(c,colors[1],h1,v1,x1,y1,x1,y1+a.D*.34,h1,v1+a.D*.34)
    poly(c,colors[3],h1,v1,x1,y1,x1,y1+a.D*.12,h1,v1+a.D*.12)
    poly(c,hit>.64?colors[7]:colors[r<.19?4:5],h1,v1,h2,v2,x2,y2,x1,y1)
    poly(c,colors[4],x1,y1,x2,y2,x2-.16*b.dx,y2-.16*b.dy,x1-.18*a.dx,y1-.18*a.dy)
    line(c,colors[6],Math.max(.7,D*.018),h1,v1,x1,y1)
    line(c,colors[0],Math.max(.8,D*.016),h2,v2,x2,y2)
    if(main&&hit>.32&&D>22){
      let x=h2+.25*b.dx,y=v2+.25*b.dy
      line(c,bone,.04*D,h1,v1,h1+.4*a.dx,v1+.4*a.dy)
      circle(c,halo(c,x,y,D,'#fff8ba','#ffa52187','#ffb12800'),x,y,D)
      for(let j=0;j<13;j++){
        let vx=(rnd(j+k)-.5)*D*2.7,vy=(.3+rnd(j-k)*2.5)*D
        let f=strike-.1
        line(c,j%2?'#ee8820':'#fffade',D*(1.12-f)*.037,x+vx*f,y-vy*f,x+vx*(f+.12),y-vy*(f+.12))
      }
    }
    if((k%7+7)%7!==2&&(k%7+7)%7!==6){
      let x=h2+b.dx*.405,y=v2+b.dy*.405,hh=D*.16
      let dx=x2-x,dy=y2-y
      let xx=(h1+a.dx*.405-x)*.28,yy=(v1+a.dy*.405-y)*.28
      poly(c,'#15313974',x,y,x+dx,y+dy,x+dx+xx*1.8,y+dy+yy*1.8,x+xx-D*.27,y+yy*1.3)
      poly(c,colors[0],x+xx,y+yy,x2+xx,y2+yy,x2+xx,y2+yy-hh,x+xx,y+yy-hh)
      poly(c,colors[1],x-xx,y-yy-hh,x+xx,y+yy-hh,x+xx,y+yy,x-xx,y-yy)
      poly(c,colors[0],x-xx,y-yy-hh,x2-xx,y2-yy-hh,x2+xx,y2+yy-hh,x+xx,y+yy-hh)
      line(c,colors[3],D*.014,x-xx,y-yy-hh,x2-xx,y2-yy-hh)
      line(c,colors[2],D*.022,x+xx,y+yy-hh,x2+xx,y2+yy-hh)
      line(c,hit>.7?gold:colors[5],D*.015,x-xx,y-yy-hh,x+xx,y+yy-hh)
    }
    b=a
  }
}
function flight(c,t,p){
  c.drawImage(cache.bg,0,0)
  set(c,800,298+40*sin(.9*t),.23*sin(t*1.3)-.28*sin(t*.74),1+.04*p)
  river(c,t,p,1);river(c,t,p,2);river(c,t,p,0)
  c.restore()
  circle(c,halo(c,800,310,210,'#fffbdab0','#f6dd913a','#fed27c00'),800,310,210)
  air(c,t,105,1.6)
}
function player(c,a,b){
  const edge='#8bbfb0',dim='#25555b',black='#040910'
  path(c,'M-54 -120Q-78 -114 -60 -60L-46 5L-52 134L-47 136L-32 11L29 11L42 134L47 134L41 6L-32 -1L-45 -75L-40 -99Z',black,edge,1.2)
  path(c,'M-40 9L-34 124L-30 124L-28 64L14 64L17 131L22 131L22 7L12 6L14 60L-28 60L-28 8Z',black,dim,1.2)
  path(c,'M-56 -111Q-67 -104 -52 -60M-50 -108Q-58 -98 -50 -87',null,dim,1.5)
  path(c,'M32 -8Q98 -22 95 8L77 105Q76 115 100 125Q107 130 103 132L68 132L58 121L52 117L68 29L0 28Z',black,dim,1.5)
  path(c,'M-33 -48C-19 -18 98 -40 83 12L69 61Q61 84 61 111L72 122L88 128Q92 136 54 134L38 125L37 111L40 96L35 59L29 15Q-76 26 -33 -48Z',black,edge,1)
  path(c,'M-33 -31Q41 -33 75 -15Q28 -24 7 -15L52 -13Q6 -14 -18 -4Z',dim)
  path(c,'M69 6Q64 34 56 82L56 36Z',dim)
  set(c,0,0,.085*a+.036*b)
  let wrist=-146+6.6*b
  path(c,`M-5 -122Q26 -134 53 -87Q84 -91 103 -127L105 ${wrist}L121 ${wrist}L120 -128Q116 -114 99 -89Q74 -55 55 -53Q25 -50 -9 -93Z`,black,edge,1)
  path(c,'M53 -73L96 -99L110 -125L88 -86Z',dim)
  path(c,'M-32 0Q-51 -11 -34 -54C-27 -82 -57 -121 -17 -143L-11 -154L12 -155L17 -137C32 -124 38 -108 28 -94L23 -52Q19 -43 34 -22L-9 2Z',black,edge,1.2)
  path(c,'M-39 -20Q-26 -41 -29 -76L-16 -49L-8 -70L-11 -39L1 -50L-16 -22L2 -28Z',dim)
  for(let i=0;i<9;i++)line(c,'#a2c2a250',.6,-36+i*1.5,-24-i,-28+i*1.4,-35-i*2)
  path(c,'M-26 -137L-14 -143L24 -121L12 -125L9 -119Z',edge)
  path(c,'M-14 -147C-2 -166 -31 -165 -28 -191Q-18 -221 13 -214C35 -209 27 -191 31 -183L37 -172L31 -170L29 -164Q30 -152 20 -154L6 -153L5 -138L-18 -140Z',black,bone,1.4)
  path(c,'M-25 -166Q-51 -164 -47 -181Q-46 -197 -31 -192C-26 -217 7 -229 25 -209Q36 -197 27 -184Q21 -179 23 -188Q8 -170 4 -180Q-4 -165 -13 -164L-18 -153Z',black)
  path(c,'M-46 -176Q-48 -195 -32 -190Q-18 -223 13 -214M-29 -181Q-26 -210 0 -210M6 -213Q-2 -197 -24 -193M22 -208Q31 -200 25 -188',null,edge,1.6)
  path(c,'M-30 -184Q2 -194 5 -205Q6 -195 -12 -186L-8 -191Z',dim)
  circle(c,gold,3,-167,2)
  set(c,8,-144,.06*b-.06)
  path(c,'M95 3L94 12Q101 22 111 17L117 1Z',black)
  path(c,'M1 -6Q14 -17 35 -9Q33 -5 46 -6Q64 -17 80 -5L142 0Q160 -8 158 6L138 6L75 9Q63 20 48 12Q46 7 34 12Q15 20 -2 8Z','#502315',gold,1.6)
  path(c,'M2 -6Q10 -12 29 -9L45 -5L36 -2L24 3L64 -1L71 7L48 10Q27 5 11 11Z','#c56c2f')
  path(c,'M58 -6L148 0L148 4L59 1Z',black,bone,.8)
  line(c,bone,1,20,-9,48,-12,153,0)
  line(c,bone,2,48,-14,48,-4)
  circle(c,black,151,1,5,gold)
  for(let j=0;j<4;j++){
    line(c,black,3,135+j*3,-6+(j%2)*16,135+j*3,2)
    path(c,`M${95+j*5} 1l-3 -8q0 -4 4 -2l6 13`,black,edge,.8)
  }
  c.restore()
  let h=-12+40*a,k=-80-42*a
  let ex=-39+16*a,ey=-62+10*b
  path(c,`M-22 -132C-55 -134 ${ex-17} ${ey-16} ${ex-8} ${ey+6}Q${ex+3} ${ey+21} ${h+8} ${k+6}L${h} ${k-7}L${ex+14} ${ey-13}L-6 -111Z`,black,edge,1.25)
  poly(c,dim,-35,-115,ex-4,ey+3,ex+4,ey-6)
  line(c,dim,2,ex+4,ey+3,h,k)
  set(c,h,k,Math.atan2(52-h,k+149),.37)
  c.translate(0,-262)
  c.drawImage(cache.stick,-27,-306)
  c.restore()
  path(c,`M${h-7} ${k-6}q8 -14 18 -7l7 6l-2 3l-8 -2l6 7l-9 7l-11 -4Z`,black,bone)
  c.restore()
}
function hall(){
  const bg=image(1600,1000,g=>{
    space(g,18)
    g.translate(800,434)
    for(let j=0;j<120;j++){
      let x=rnd(j)*1800-900,h=abs(x)*.54+rnd(j+9)*160
      rect(g,lin(g,x,0,x+31,0,'#03132984','#9acaac4d','#091f317a'),x,-560,31,h)
    }
    for(let j=0;j<44;j++){
      let l=260+j*16
      g.beginPath();g.ellipse(0,0,l,l*.71,0,0,tau)
      g.lineWidth=j%6?.8:3;g.strokeStyle=j%5?'#fbefc044':'#ffe59b9a';g.stroke()
    }
    repeat(g,144,j=>{
      let h=rnd(j)*220+385
      poly(g,'#fffdc314',-17,-h,13,-h,26,-900)
      line(g,'#ffe4b574',1,0,-h,15,-679)
    })
    circle(g,'#fff9d999',0,0,215,'#ffffdb',1.8)
    for(let j=0;j<160;j++){
      let x=rnd(j)*1500-750
      poly(g,'#fffad708',x,-600,x+32,-584,x*2+12,530)
    }
    rect(g,lin(g,0,192,0,550,'#04141b00','#031420cc',ink),-800,192,1600,380)
  })
  const stick=image(54,612,g=>{g.translate(27,306);bow(g)})
  cache={stick}
  const band=image(1728,1136,g=>{
    for(let j=0;j<32;j++){
      let a=sin(tau*j/32),b=cos(tau*j/32)
      set(g,j%8*216+61,floor(j/8)*284+203,0,.575)
      player(g,a,b);g.restore()
    }
  })
  return {bg,stick,band}
}
function orchestra(c,t,p){
  c.drawImage(cache.bg,0,0)
  const q=fade(.3,9.6,t),a=t*(6+.36*t)
  const zoom=1.3-.85*fade(.6,8.2,t)+.065*p+.38*fade(8.35,10,t)
  set(c,800,439,.08*sin(t*1.5)+.39*q*sin(t*1.1),zoom)
  for(let j=11;j>=0;j--){
    let alpha=fade(.5+j*.53,1.9+j*.53,t)
    if(!alpha)continue
    let N=9+j*2,dir=j%2?-1:1,r=482+j*151
    let angle=dir*(t*.28+q*1.3)+j*1.7
    let y=-j*22+46
    let tilt=.09*sin(t*1.7+j*.6)+q*.18*sin(j*.84+t)
    set(c,0,y,tilt)
    c.globalAlpha*=alpha*(.99-j*.046)
    c.beginPath();c.ellipse(0,0,r,r*.365,0,0,tau);c.strokeStyle='#ffdf96';c.lineWidth=2;c.stroke()
    for(let n=0;n<N;n++){
      let f=n*tau/N+angle,x=cos(f)*r,z=sin(f),v=z*.365*r
      let scale=(.78-.032*j)*(1+.22*z)*alpha
      if(abs(x)>964/zoom+200||v+y>800/zoom+330||v+y< -760/zoom-150)continue
      let phase=floor((a+.21*j+.36*sin(f)+.08*n)*32/tau+32)%32
      set(c,x,v,.22*q*sin(f+1.5*t),scale*(n%2?-1:1),scale)
      c.drawImage(cache.band,phase%8*216,floor(phase/8)*284,216,284,-106,-353,376,494)
      c.restore()
    }
    c.restore()
  }
  for(let s of [-1,1]){
    let x=151+12*sin(t*2.15)+34*q
    set(c,s*x,73+12*sin(2*t)*s,.052*sin(t*3+s),-s,1)
    player(c,sin(a+s*.1),cos(a+s*.1));c.restore()
  }
  c.restore()
  air(c,t,170,1)
}
function violin(g){
  g.translate(200,453)
  let maple=lin(g,-114,0,127,0,'#531a0e','#df6521','#f5a336','#b23b10','#561408','#ffb337')
  const contour='M0 -133C-116 -136 -76 -49 -124 7C-70 -1 -67 90 -126 93C-98 111 -152 147 -132 224Q-115 307 0 308Q115 307 132 224C152 147 98 111 126 93C67 90 70 -1 124 7C76 -49 116 -136 0 -133Z'
  set(g,6,9)
  path(g,contour,'#401211',ink,6)
  g.restore()
  path(g,contour,maple,'#ffc858',3)
  g.save();g.clip(new Path2D(contour))
  for(let i=0;i<512;i++){
    let x=280*rnd(i)-140
    line(g,i%3?'#45180526':'#ffda902e',.15+rnd(i-7),x,-141,x+.36,315)
  }
  for(let i=0;i<100;i++){
    let v=rnd(i)*440-133
    poly(g,'#63220018',-140,v,25,v+11,139,v-6,125,v+4,5,v+18)
  }
  rect(g,halo(g,-52,167,193,'#ffd56c66','#d74b1711','#3c0c0670'),-150,-150,300,470)
  g.restore()
  set(g,0,3,0,.951,.965)
  path(g,contour,null,'#38130b',3.7)
  path(g,contour,null,gold,.8)
  g.restore()
  for(let s of [-1,1]){
    set(g,0,0,0,s,1)
    path(g,'M44 15C41 -7 70 -3 61 21L59 45L68 42L59 50C56 69 68 78 71 80Q89 95 72 102C58 106 62 84 72 94C44 81 51 59 52 52L42 54L53 48C58 30 64 4 53 9Q60 23 44 15Z',ink,'#ffb24e',1.5)
    path(g,'M97 4Q67 38 92 82M120 150Q155 268 28 294M24 -125Q84 -122 92 -43',null,'#ffd37e',2.4)
    g.restore()
  }
  path(g,'M-13 -319L-23 -364Q-33 -407 -22 -427Q0 -450 22 -427Q33 -407 23 -364L13 -319Z',maple,gold,2)
  path(g,'M-13 -332L-17 -403L17 -403L13 -332Z',ink)
  for(let j=0;j<4;j++){
    set(g,0,-391+j*18,0,j%2?1:-1,1)
    path(g,'M-23 -3L35 -3C46 -25 56 -7 51 5Q48 14 36 3L-23 3Z',ink,'#e8ad65',1.3)
    g.restore()
    line(g,gold,1,j*6-9,-390+j*18,j*6-9,-312)
  }
  for(let j=0;j<3;j++)rect(g,maple,-20,-431+j*9,40,7)
  path(g,'M-16 -320L16 -320L28 14L-28 14Z',lin(g,-26,0,27,0,ink,'#603020',ink,'#201e1f',ink),'#e4ab72',1.4)
  path(g,'M-38 70Q0 61 38 70L39 75L16 76L11 70L-11 70L-16 76L-39 75Z',bone,'#592710')
  path(g,'M-28 136Q0 130 28 136L29 152Q12 198 12 290L-12 290Q-11 198 -29 152Z',lin(g,-27,0,27,0,'#180d13','#53322b',ink,ink),'#fdc46f',1.2)
  path(g,'M-115 248C-120 196 -15 211 -14 247Q-6 289 -51 300Q-106 289 -115 248Z',lin(g,-80,218,-34,279,'#472317',ink,'#331711'),ink,4)
  path(g,'M-101 228Q-78 214 -31 228M-28 145L28 145',null,'#ffd39d',1.6)
  for(let j=0;j<4;j++){
    line(g,j%2?bone:gold,1.3,(j-1.5)*6,-319,(j-1.5)*13,67,(j-1.5)*11,158)
    circle(g,ink,(j-1.5)*11,158,3.5,gold)
  }
}
function script(c,x,y,step,width,seed){
  for(let j=-2;j<=2;j++)line(c,'#403427',step*.14,x,y+j*step,x+width,y+j*step)
  let n=floor(width/(step*2))
  for(let i=0;i<n;i++){
    if(i%8===7){line(c,ink,step*.24,x+step*1.1,y-step*2,x+step*1.1,y+step*2)}
    else{
      let v=y+step*(floor(rnd(seed+i)*8)-3)*.5
      c.beginPath();c.ellipse(x+step,v,step*.8,step*.52,-.36,0,tau);c.fillStyle=ink;c.fill()
      line(c,ink,step*.19,x+step*1.67,v,x+step*1.67,v-step*3)
      if(i%8<3)line(c,ink,step*.52,x+step*1.69,y-2.7*step,x+step*3.69,y-2.7*step)
    }
    x+=step*2
  }
}
function storm(){
  const bg=image(1600,1000,c=>space(c,19))
  const wood=image(400,800,violin)
  const stick=image(54,612,c=>{c.translate(27,306);bow(c)})
  const paper=image(1024,480,c=>{
    for(let j=0;j<8;j++){
      set(c,(j%4)*256,floor(j/4)*240)
      path(c,'M13 18Q89 38 220 12Q174 93 221 203Q141 234 36 216Q48 71 13 18',lin(c,25,0,219,0,'#8c6843','#ffe7b2','#ffffdb','#d7c598','#655737'),ink,2)
      for(let m=0;m<4;m++)script(c,46,59+39*m,4.6,144,m+j*11)
      path(c,'M13 18Q89 38 220 12C247 12 239 59 215 46L226 40Q233 21 218 25L208 43Q92 61 41 45Z',lin(c,0,13,0,52,gold,bone,'#907650'),ink,1.5)
      path(c,'M33 188Q80 217 206 188C234 177 239 208 221 214Q152 235 34 218Q8 200 33 188Z',lin(c,0,186,0,221,'#987243',bone,'#b79258'),ink,1.5)
      circle(c,'#72512b',218,201,10,bone,2)
      c.restore()
    }
  })
  return {bg,wood,stick,paper}
}
function staff(c,t,i,size,life,p){
  let phase=t*1.8+3.13*i,dir=i%2?-1:1
  let angle=i*2.4+t*.52*dir+1.6*life,alpha=life*(2.8+.35*p)
  const a=[],b=[]
  let n=40
  for(let j=0;j<=n;j++){
    let k=j/n,f=k*size
    let v=angle+dir*(f*(.85+alpha)+.18*sin(phase+f*6))
    let r=32+f*1130, w=(.15+f)*((i%4)*27+33)*cos(phase+f*6.8)
    let x=cos(v)*r,y=sin(v)*r*.73
    let o=v+dir*Math.atan(f*(2+alpha))
    a.push([x+w*sin(o),y-w*cos(o)])
    b.push([x-w*sin(o),y+w*cos(o)])
  }
  c.beginPath()
  for(let j=0;j<=n;j++)c.lineTo(...a[j])
  for(let j=n;j>=0;j--)c.lineTo(...b[j])
  c.closePath()
  c.fillStyle=i%4===0?'#0a3e49':lin(c,-500,-242,625,204,'#9c7b47',bone,'#ffe6ad','#be894c','#f9f0d0')
  c.fill()
  c.strokeStyle=i%4===0?gold:ink;c.lineWidth=1.25;c.stroke()
  c.beginPath()
  for(let k=-2;k<=2;k++){
    let f=.5+k*.11
    for(let j=0;j<=n;j++){
      let x=mix(a[j][0],b[j][0],f),y=mix(a[j][1],b[j][1],f)
      if(j)c.lineTo(x,y);else c.moveTo(x,y)
    }
  }
  c.strokeStyle=i%4===0?'#b5ede0':'#281e1a';c.lineWidth=1.05;c.stroke()
  c.fillStyle=c.strokeStyle
  c.beginPath()
  for(let j=0;j<n;j++){
    let f=.28+.055*floor(rnd(i*100+j)*9)
    let x=mix(a[j][0],b[j][0],f),y=mix(a[j][1],b[j][1],f)
    let dx=b[j][0]-a[j][0],dy=b[j][1]-a[j][1],w=sqrt(dx*dx+dy*dy)*.068
    c.moveTo(x,y)
    c.ellipse(x,y,w,w*.63,Math.atan2(dx,-dy)-.34,0,tau)
    c.moveTo(x,y)
    c.lineTo(x+dx*.37,y+dy*.37)
    c.lineTo(x+dx*.37+.014*dy,y+dy*.37-.014*dx)
  }
  c.fill()
}
function shatter(c,t,p){
  let d=t-2.38,z=.84+.38*fade(.12,2.5,t)+.06*p
  set(c,0,0,.31*cos(t*1.1)-.18,z)
  if(d<=0)c.drawImage(cache.wood,-200,-453)
  else{
    c.globalAlpha*=1-fade(.65,1.66,d)
    for(let j=0;j<15;j++){
      let u=d*(.5+rnd(j)*.75)
      let y=j*52-427
      set(c,(rnd(j+2)-.5)*u*940,y*(1+2*u),u*(rnd(j+5)-.5)*8,1+u)
      c.drawImage(cache.wood,0,j*52,400,52,-200,-26,400,52)
      c.restore()
    }
  }
  if(d<.9){
    set(c,180*sin(t*9),29+30*sin(t*3)-Math.max(d,0)*720,PI/2+.13*sin(t*5)+Math.max(d,0)*3,1.29)
    c.drawImage(cache.stick,-27,-306)
    c.restore()
  }
  c.restore()
}
function explosion(c,t,p){
  let d=t-2.38,q=fade(2.38,7.99,t),f=fade(2.38,3.1,t)
  c.drawImage(cache.bg,0,0)
  set(c,800,448)
  for(let j=0;j<76;j++){
    let a=rnd(j)*tau+t*(.25+rnd(120+j)*.42)
    let r=90+((rnd(j+4)+t*.41)%1)*910
    let u=cos(a),v=sin(a)
    line(c,j%2?'#e5d79a80':'#71c8bd80',.6+.6*q,r*u,r*v,r*.7*u,r*.7*v)
  }
  if(d>0){
    for(let j=0;j<14;j++){
      let size=fade(0,.57+j*.05,d-.294*j)
      if(size>.01)staff(c,t,j,size,q,p)
    }
  }
  if(d<1.67)shatter(c,t,p)
  if(d>0){
    let u=d*(.33+.058*d)
    for(let i=0;i<298;i++){
      let r=(u*(.66+rnd(i+3)*.76)-rnd(i)*.87+1)%1
      if(i>32+q*266)break
      let a=rnd(i+6)*tau+u+r*r*2
      let x=r*r*1050*cos(a),y=r*r*810*sin(a)
      let s=(.025+r*r*.89)*(.39+rnd(i+45))*f
      const extent=s*(i%5?172:308)
      if(abs(x)>800+extent||y>552+extent||y< -448-extent)continue
      set(c,x,y,a+1.7+t*(rnd(i)*3-1.5),s,s*cos(i+t*5))
      if(i%5)c.drawImage(cache.paper,i%4*256,floor(i%8/4)*240,256,240,-128,-120,256,240)
      else c.drawImage(cache.stick,-27,-306)
      c.restore()
    }
    let radius=(80+87*p+q*q*266)*f
    circle(c,halo(c,0,0,radius,'#fffdec','#ffd560aa','#f7943300'),0,0,radius)
    circle(c,'#fffce3',0,0,(5+q*35)*f)
  }
  c.restore()
  air(c,t,185,2)
  if(d>0&&d<.28)rect(c,`rgba(255,246,196,${.84*(1-d/.28)})`,0,0,1600,1000)
}
function finale(c,t,p){
  if(t<8)return explosion(c,t,p)
  if(t<8.66){
    if(!cache.freeze)cache.freeze=image(1600,1000,g=>explosion(g,8,.84))
    let m=1-fade(8.19,8.65,t)
    rect(c,ink,0,0,1600,1000)
    set(c,800,448,0,.2+.8*m,m*m)
    c.drawImage(cache.freeze,-800,-448)
    c.restore()
  }else rect(c,ink,0,0,1600,1000)
  let n=1-fade(8.49,9.45,t)
  if(t>8.42&&n>0){
    line(c,red,1,800-250*n*n,448,800+250*n*n,448)
    circle(c,gold,800,448,3.5*n)
  }
}
const makers=[wheel,keys,hall,storm],scenes=[carousel,flight,orchestra,finale]
export function paint(c,id,t,pulse=0){
  if(shot!==id){release();cache=makers[id-16]();shot=id}
  c.save()
  c.lineCap='round';c.lineJoin='round'
  scenes[id-16](c,t,pulse)
  c.restore()
}
