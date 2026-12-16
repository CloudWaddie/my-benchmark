const B = '#101112', W = '#ede9da', O = '#ff4b16', G = '#96948b'
const {sin, cos, floor, PI, abs, pow, min, max} = Math
const tau = PI*2
const frac = x => x-floor(x)
const rand = n => frac(sin(n*41.385+9.22)*8731.53)
const mix = (a,b,x) => a+(b-a)*x
function ease(a,b,t) {
  const x = min(1,max(0,(t-a)/(b-a)))
  return x*x*(3-2*x)
}
function place(c,x,y,s=1,a=0) {
  c.save()
  c.translate(x,y)
  if(a) c.rotate(a)
  c.scale(s,s)
}
function box(c,f,x,y,w,h) {
  c.fillStyle=f
  c.fillRect(x,y,w,h)
}
function pen(c,f,w) {
  c.strokeStyle=f
  c.lineWidth=w
  c.stroke()
}
function path(c,f,d,l,w=1) {
  const p=new Path2D(d)
  if(f) {c.fillStyle=f; c.fill(p)}
  if(l) {c.strokeStyle=l; c.lineWidth=w; c.stroke(p)}
  return p
}
function oval(c,f,x,y,r,h=r,l,w=1,a=0) {
  c.beginPath()
  c.ellipse(x,y,r,h,a,0,tau)
  if(f) {c.fillStyle=f; c.fill()}
  if(l) pen(c,l,w)
}
function poly(c,f,...pts) {
  c.beginPath()
  c.moveTo(pts[0],pts[1])
  for(let i=2;i<pts.length;i+=2) c.lineTo(pts[i],pts[i+1])
  c.closePath()
  c.fillStyle=f
  c.fill()
}
function line(c,l,w,...pts) {
  c.beginPath()
  c.moveTo(pts[0],pts[1])
  for(let i=2;i<pts.length;i+=2) c.lineTo(pts[i],pts[i+1])
  pen(c,l,w)
}
function comb(c,f,x,y,w,h,n,dx=0,width=1) {
  c.beginPath()
  for(let i=0;i<n;i++) {
    const a=x+w*i/n
    c.moveTo(a,y)
    c.lineTo(a+dx,y+h)
  }
  pen(c,f,width)
}
function code(c,f,x,y,w,h,seed) {
  c.beginPath()
  let j=0
  while(j<w) {
    const a=1+floor(5*rand(seed++))
    c.rect(x+j,y,a,h)
    j+=a+1+floor(4*rand(seed++))
  }
  c.fillStyle=f
  c.fill()
}
function barber(c,t) {
  box(c,B,-51,-133,102,263)
  c.save()
  c.beginPath()
  c.rect(-44,-110,88,212)
  c.clip()
  box(c,W,-50,-120,100,230)
  for(let i=-4;i<=3;i++) {
    const y=75*(i+frac(t*.83))
    poly(c,O,-45,y,45,y-50,45,y-17,-45,y+33)
    poly(c,B,-45,y+40,45,y-10,45,y+8,-45,y+58)
  }
  comb(c,B,26,-110,19,215,9,0,1.2)
  box(c,W,-27,-110,8,214)
  c.restore()
  for(const s of [-1,1]) {
    c.save()
    c.scale(1,s)
    oval(c,B,0,-127,48,42)
    oval(c,B,0,-169,10)
    oval(c,W,-20,-148,13,6,null,1,-.6)
    box(c,B,-62,-130,124,16)
    box(c,W,-62,-126,124,2)
    box(c,W,-62,-112,124,2)
    c.restore()
  }
  line(c,B,3,76,-107,76,116,153,116)
  line(c,B,6,-134,37,-56,37,-56,77,-134,77)
}
function cinema(c,t) {
  poly(c,B,-178,-52,71,-141,190,-55,190,128,-178,128)
  comb(c,W,-175,-52,80,176,19)
  for(let i=0;i<5;i++) {
    const x=-82+40*i
    box(c,W,x,51,33,74)
    box(c,B,x+4,54,26,65)
    box(c,O,x+4,54,2+11*ease(-1,1,sin(t*2+i)),65)
  }
  poly(c,O,25,-142,64,-165,64,12,25,12)
  comb(c,W,35,-143,26,141,5)
  poly(c,W,-172,-5,90,-48,194,-3,194,40,-172,40)
  poly(c,B,-165,3,89,-38,187,3,187,32,-165,32)
  poly(c,W,-155,10,90,-27,180,11,180,18,-155,18)
  for(let i=0;i<32;i++) oval(c,(i+floor(7*t))%4?W:O,-155+i*10.8,25,2.9)
  for(let i=0;i<6;i++) oval(c,W,46,-135+i*14,3.2)
  line(c,B,2,-194,139,180,139)
  line(c,B,1,-90,151,126,151)
}
function stop(c,t) {
  const x=750*(frac(t*.57)-.5)
  c.save()
  c.beginPath()
  c.rect(-195,-170,390,310)
  c.clip()
  box(c,B,x-195,-49,310,132)
  box(c,O,x-195,-41,310,17)
  for(let i=0;i<7;i++) box(c,W,x-187+43*i,-18,33,54)
  for(let i=0;i<2;i++) oval(c,B,x-144+i*210,87,17,17,W,4)
  c.restore()
  line(c,B,3,-202,125,206,125)
  box(c,W,-93,-121,16,244)
  box(c,B,-90,-121,9,245)
  box(c,B,-124,-163,76,89)
  box(c,W,-120,-159,68,79)
  oval(c,O,-86,-128,24)
  box(c,B,-119,-136,66,15)
  box(c,W,-76,-50,42,82)
  comb(c,B,-74,-44,36,72,14,0,1.7)
  line(c,B,3,-80,-52,-32,-52,-32,34,-80,34)
  line(c,W,17,4,68,155,68)
  line(c,B,11,4,68,155,68)
  for(let i=0;i<2;i++) box(c,B,23+i*105,68,6,55)
}
function bowls(c,t) {
  for(let i=0;i<30;i++) {
    const y=-38+i*6
    line(c,B,rand(i)*1.4,-179,y,186,y)
  }
  for(let i=0;i<3;i++) {
    const x=i===0?-64:i===1?81:212-190*ease(0,1.35,t%2.3)
    const y=i===0?-6:i===1?10:84
    oval(c,B,x-30,y+48,83,8)
    oval(c,B,x,y,57,54,W,2)
    oval(c,W,x-19,y-33,22,5,null,1,-.49)
    for(let j=0;j<10;j++) {
      const a=j*.11+.09
      line(c,W,1,x+cos(a)*44,y+sin(a)*44,x+cos(a)*52,y+sin(a)*52)
    }
    place(c,x,y,1,i===2?x/53:-.63+i)
    oval(c,null,13,-4,22,27,W,2)
    oval(c,i===2?O:W,13,-4,12,16)
    c.restore()
  }
  oval(c,O,-106,95,16,16,W,2)
}
function laundry(c,t) {
  path(c,null,'M-210 -140Q14 -40 207 -123',B,3)
  for(let j=0;j<3;j++) {
    const x=-141+j*136
    const a=sin(t*4+j)*.12
    place(c,x,-87-x*x*.001,1,a)
    c.transform(1,0,.13*sin(t*3+j),1,0,0)
    if(j===1) {
      path(c,W,'M-54 0L-112 32 -82 97 -56 85 -60 213Q-32 206 -14 219T59 205L53 79 78 97 105 27 50 0 18 0Q-1 39 -22 0Z',B,3)
      path(c,B,'M-54 0L-82 96 -56 77 -46 188 -34 22 -10 40 -21 0ZM19 1L40 36 18 27 3 47Z')
      comb(c,B,27,33,26,168,9,-15)
      for(let k=0;k<6;k++) oval(c,B,0,47+k*26,2.1)
    } else {
      path(c,j?B:O,'M-50 1L48 0 49 197Q16 196 -1 212T-47 204Z')
      comb(c,W,-44,8,43,183,11,6)
      line(c,W,3,-45,186,4,188,46,174)
    }
    for(const s of [-1,1]) box(c,B,s*40,-18,6,35)
    c.restore()
  }
}
function library(c,t) {
  for(let j=0;j<2;j++) {
    let x=-188
    while(x<175) {
      const a=floor(x)+j*31
      const w=10+rand(a)*25, h=74+rand(a+4)*52
      place(c,x,j*151-13)
      if(x< -98) c.transform(1,0,.15,1,0,0)
      const f=x<=-14&&x+w> -14 ? O:B
      if(f===O) c.translate(0,-24*(1+sin(3*t)))
      box(c,f,0,-h,w-2,h)
      box(c,W,2,-h+9,w-6,rand(a+28)*9)
      box(c,W,2,-17,w-6,2)
      box(c,W,3,-8,w-8,1)
      if(rand(a+3)>.4) comb(c,W,5,-h+24,w-8,h-52,4)
      c.restore()
      x+=w
    }
    box(c,B,-202,j*151-12,407,9)
  }
}
const memories=[barber,cinema,stop,bowls,laundry,library]
function paper(w,h) {
  const canvas=typeof document==='undefined'?new OffscreenCanvas(w,h):document.createElement('canvas')
  canvas.width=w
  canvas.height=h
  return canvas
}
let plates
function ticket(c,stub) {
  box(c,W,-367,-212,734,424)
  comb(c,B,-360,-212,720,5,53,0,7)
  comb(c,B,-360,207,720,5,53,0,7)
  for(const s of [-1,1]) {
    for(let i=0;i<11;i++) oval(c,B,s*347,i*36-180,7)
    for(let i=0;i<26;i++) box(c,B,s*255,i*16-202,2,7)
    oval(c,B,s*367,0,33)
    box(c,B,s*326,-211,2,424)
  }
  code(c,B,-242,173,268,22,32)
  line(c,B,1,-240,-186,242,-186)
  line(c,B,2,-240,166,242,166)
  box(c,O,193,175,49,17)
  if(stub) {
    code(c,B,-226,-135,369,273,23)
    box(c,O,171,-135,57,273)
  }
  place(c,273,143,1,-PI/2)
  code(c,B,0,0,288,35,83)
  c.restore()
  oval(c,O,-292,-132,24)
  oval(c,B,-292,-132,13)
  comb(c,B,-311,-73,36,147,9)
  oval(c,B,-291,126,19)
}
function tickets(c,t,p) {
  c.imageSmoothingEnabled=false
  if(!plates) {
    plates=paper(744,864)
    const q=plates.getContext('2d')
    q.translate(372,216)
    ticket(q,false)
    q.translate(0,432)
    ticket(q,true)
  }
  const fly=pow(t/15,4)
  const k=t*.477+fly*12.4-.2
  const u=k-.111*sin(k*tau+.05)
  place(c,800+sin(t*1.7)*20,452,1,-.047+.103*sin(.8*t)+fly*.55)
  for(const s of [-1,1]) {
    place(c,s*(643+62*cos(t*.9)),0,.57+fly*.13,-s*.28+sin(t*.5)*.16)
    for(let i=-4;i<=4;i++) {
      const v=u*s*1.18
      place(c,0,428*(i+frac(v)))
      c.drawImage(plates,0,432,744,432,-372,-216,744,432)
      c.restore()
    }
    c.restore()
  }
  const span=442-80*fly
  for(let i=3;i>=-3;i--) {
    const n=floor(u)+i, y=(n-u)*span
    if(abs(y)>1040) continue
    const scale=1+(.03*p)-.00000036*y*y
    place(c,32*sin(y*.003+t*.79),y,scale,.048*sin(t+y*.002))
    c.transform(1,0,.06*sin(y*.004+t*.6),1,0,0)
    box(c,B,-372,-216,744,432)
    c.drawImage(plates,0,0,744,432,-372,-216,744,432)
    c.save()
    c.beginPath()
    c.rect(-229,-185,458,349)
    c.clip()
    memories[(n%6+6)%6](c,t)
    c.restore()
    const hit=ease(-.12,.05,u-n)
    if(hit>0) {
      oval(c,B,169,-99,49*hit)
      oval(c,null,169,-99,53*hit,53*hit,O,3)
    }
    c.restore()
  }
  for(let n=floor(u)-7;n<=u;n++) {
    const q=u-n
    place(c,169+q*370,-99-q*470+230*q*q,.98+q*.55,q*6)
    oval(c,q<.2?O:W,0,0,49,49*(.12+.88*abs(cos(q*4))))
    c.restore()
  }
  c.restore()
}
function wheel(c,x,y,s,a) {
  place(c,x,y,s)
  oval(c,null,0,0,80,112,B,15)
  oval(c,null,0,0,80,112,W,2)
  oval(c,null,0,0,69,99,B,5)
  c.beginPath()
  for(let i=0;i<32;i++) {
    const q=i*tau/32+a
    c.moveTo(5*cos(q+1),7*sin(q+1))
    c.lineTo(76*cos(q),106*sin(q))
  }
  pen(c,B,1.25)
  oval(c,B,0,0,12,15)
  oval(c,W,-3,-2,4)
  c.restore()
}
function chair(c) {
  path(c,B,'M-106 102L341 51 418 60 75 134 -111 123Z')
  comb(c,B,-126,123,209,11,79,118,1.3)
  wheel(c,70,-27,.84,.4)
  for(let i=0;i<2;i++) {
    place(c,55*i*2,-26*i,1-.13*i)
    line(c,B,9,-97,-42,113,44,161,40,152,-77,62,-66)
    line(c,B,8,57,-19,150,-14,190,51,230,53)
    poly(c,B,174,51,231,48,244,56,177,64)
    line(c,W,2,166,2,192,52,225,53)
    oval(c,B,139,87,20,28)
    oval(c,W,139,87,12,19)
    line(c,B,8,160,37,143,86)
    oval(c,B,140,87,6)
    c.restore()
  }
  path(c,null,'M-63 -66L-102 -239Q-104 -254 -121 -253L-151 -247M64 -72L21 -258Q18 -273 3 -273L-28 -268',W,14)
  path(c,null,'M-63 -66L-102 -239Q-104 -254 -121 -253L-151 -247M64 -72L21 -258Q18 -273 3 -273L-28 -268',B,8)
  line(c,B,17,-153,-247,-119,-252)
  line(c,B,17,-28,-268,8,-274)
  path(c,B,'M-103 -224Q-48 -209 24 -246L53 -119Q-8 -94 -74 -105Z',W,2)
  path(c,null,'M-96 -214Q-43 -202 19 -235M-74 -115Q-6 -104 45 -127',W,1)
  comb(c,W,-92,-203,24,78,6,20)
  path(c,null,'M35 -161L154 -175 161 -103M-66 -134L64 -147 77 -80',B,11)
  poly(c,B,-69,-77,66,-108,171,-110,94,-75,95,-56,-71,-54)
  poly(c,W,-57,-80,58,-103,156,-104,94,-84)
  poly(c,B,-46,-81,52,-100,150,-103,62,-84)
  line(c,B,13,-69,-137,66,-149)
  line(c,W,2,-64,-139,67,-151)
  wheel(c,-58,2,1,0)
  line(c,B,13,-59,2,89,-15,142,35)
  line(c,W,2,-57,0,88,-17,141,34)
  oval(c,B,-58,1,13,15)
  oval(c,W,-58,1,6)
  line(c,B,7,15,-64,23,-93,32,-99)
}
function passage(c,t,p) {
  box(c,B,0,0,1600,1000)
  const rise=ease(10.5,16,t)
  const v=t*.68+.014*t*t+2.7*rise*rise
  const x=800+sin(t*.82)*51+rise*72*cos(t*3)
  const y=421+43*cos(t*.79)
  place(c,x,y,1,.032*sin(t*.72)-rise*1.57)
  poly(c,W,-1,0,1,0,2130,1470,-2130,1470)
  poly(c,O,-2,0,2,0,240,-1800,-240,-1800)
  for(const s of [-1,1]) {
    c.save()
    c.scale(s,1)
    poly(c,W,0,0,1950,-1390,1950,-1610)
    poly(c,G,0,0,1900,920,1900,1299)
    for(let j=0;j<10;j++) line(c,B,j%4?1:4,0,0,1900-j*190,1660)
    c.restore()
  }
  for(let i=21;i>=0;i--) {
    const z=i+1-frac(v)
    const scale=1.86/z
    const k=floor(v)+i
    if(scale>6) continue
    place(c,0,0,scale)
    const b=z/(z+1)
    box(c,B,-410,-383,820,67)
    box(c,W,-411,-321,822,3)
    box(c,W,-106,-363,212,27)
    box(c,O,-101,-358,202,17)
    if((k+1)%3===0) {
      box(c,O,-190,-313,380,20)
      comb(c,B,-190,-313,380,18,42,0,2)
    }
    box(c,B,-459,292,918,3)
    box(c,B,-431,273,862,1)
    for(const s of [-1,1]) {
      c.save()
      c.scale(s,1)
      poly(c,W,428,-313,428,285,428*b,285*b,428*b,-313*b)
      const m=mix(b,1,.17), n=mix(b,1,.67)
      poly(c,B,428*m,-242*m,428*n,-242*n,428*n,284*n,428*m,284*m)
      poly(c,W,428*m,-230*m,428*n-6,-230*n,428*n-6,273*n,428*m,273*m)
      poly(c,B,427*m,-220*m,427*n-9,-220*n,427*n-9,-41*n,427*m,-41*m)
      if(k%3===s+1) poly(c,O,427*m,-218*m,427*n-10,-218*n,427*n-10,-44*n,427*m,-44*m)
      if(i<6) {
        line(c,B,5,428*m,65*m,428*m+10,65*m)
        comb(c,B,431*m,211*m,(n-m)*378,45*m,10)
        for(let j=0;j<6;j++) line(c,W,1,427*m,(-207+j*7)*m,427*n-10,(-207+j*7)*n)
      }
      box(c,B,393,-336,40,633)
      box(c,k%4===0?O:W,402,-320,4,609)
      box(c,W,417,-301,1.7,576)
      box(c,B,372,-329,15,632)
      box(c,W,368,-329,3,632)
      box(c,B,367,252,21,29)
      c.restore()
    }
    c.restore()
  }
  for(const s of [-1,1]) {
    c.save()
    c.scale(s,1)
    poly(c,B,0,0,1970,308,1970,440)
    poly(c,O,0,0,1970,329,1970,362+p*21)
    line(c,W,1.5,0,0,1800,389)
    c.restore()
  }
  box(c,B,-33,-32,66,64)
  box(c,O,-6,-28,12,50)
  const z=12.94-t
  if(z>.07) {
    const f=1.54/z
    place(c,(-54-69*ease(10.4,12.9,t))*f,151*f,f)
    chair(c)
    c.restore()
  }
  c.restore()
}
function bed(c,j) {
  box(c,B,-115,-195,227,408)
  comb(c,B,-113,214,220,30,93,51)
  for(const s of [-1,1]) {
    box(c,B,s*109-7,-226,14,465)
    oval(c,B,s*109,-229,9)
    box(c,W,s*109-4,-219,2,411)
    box(c,B,-115,s*210-3,231,8)
    box(c,B,-115,s*222-1,231,2)
  }
  comb(c,B,-101,-213,207,26,18,0,4)
  path(c,W,'M-94 -191L92 -190 94 -45 101 184 -100 186Z')
  path(c,B,'M-91 -182L-41 -166 78 -179 87 -98 18 -52 -99 -81Z')
  place(c,0,-137,1,j?.12:-.05)
  path(c,W,'M-81 -48Q-72 -39 -48 -46Q30 -56 84 -41L80 -18Q87 10 74 28L81 41Q46 33 22 44Q-39 50 -85 36L-80 19Q-91 -6 -81 -48Z',B,2)
  path(c,B,'M-80 34L-63 30 -74 27Q-39 42 -4 24Q27 12 56 13Q36 18 18 30Q33 29 56 20L38 32Q62 23 72 30L64 34Q42 30 22 40Q-45 47 -80 34M-82 -41L-45 -31 -75 -35 -63 -30Z')
  for(let i=0;i<16;i++) {
    const y=7+2.3*i
    line(c,B,.65,-60+rand(i)*8,y-16*rand(i),-30,y,36,y-23,59,y-26)
  }
  c.restore()
  const blanket=path(c,W,j?
    'M-106 -65Q-30 -103 49 -72L96 -82 108 186 -105 191Z':
    'M-104 -88L-69 -82Q-39 -93 43 -79L92 -57 105 185 -102 191Z',B,3)
  c.save()
  c.clip(blanket)
  comb(c,B,-149,-89,253,299,78,58,.75)
  path(c,B,'M-107 -43L-54 36 -93 4 -71 38 -101 21 -66 105 -91 84 -64 182 -110 193ZM106 -77L52 6 82 -19 48 54 89 11 43 121 80 70 65 128 88 86 77 190 120 190ZM76 186L-54 161 47 186 -113 175 -93 212 99 202Z')
  path(c,W,'M-133 -110L106 -109 88 -29Q17 -53 -24 -32Q-48 -21 -111 -45Z',B,2)
  path(c,B,'M-103 -61L-31 -42 74 -53 5 -39 -61 -34ZM23 -75L65 -49 82 -44Z')
  for(let i=0;i<22;i++) {
    const x=-84+8*i
    line(c,B,rand(i)*1.5,x,-28,x+17,3+56*rand(i+2))
  }
  c.restore()
  box(c,B,-117,178,234,13)
  box(c,W,-110,182,212,1)
  comb(c,W,-96,195,193,12,17,0,6)
}
function kettle(c) {
  path(c,null,'M-113 -13C-136 -235 143 -251 104 -25',B,29)
  path(c,null,'M-118 -19C-142 -250 149 -242 113 -15',W,2)
  path(c,B,'M-84 -47C-81 -61 82 -61 92 -42L108 1Q136 4 173 -80L216 -63Q183 40 143 81L135 112Q118 149 3 149Q-117 151 -134 116L-138 93Q-137 21 -84 -47Z',W,3)
  const body=path(c,W,'M-80 -45Q2 -27 82 -42Q138 58 122 104Q101 124 3 128Q-101 131 -123 105Q-131 53 -80 -45Z')
  c.save()
  c.clip(body)
  path(c,B,'M-137 124L-80 -50 -24 -32 -60 121 -19 124 -32 98 -2 47 -1 131 22 126 54 46 69 74 82 -9 105 14 119 122Z')
  comb(c,B,-80,-57,170,198,53,34)
  comb(c,W,-104,-29,42,182,17,-40)
  c.restore()
  oval(c,B,3,-41,96,24)
  oval(c,W,3,-48,85,18)
  oval(c,B,3,-52,72,12)
  box(c,B,-12,-75,28,24)
  oval(c,O,2,-77,27,14)
  oval(c,W,193,-72,20,5,null,1,.37)
  path(c,null,'M116 52Q163 18 188 -52M-129 114Q-2 162 130 114',W,2)
}
function cup(c,j) {
  oval(c,B,-8,69,181,56)
  oval(c,W,0,55,180,57,B,5)
  oval(c,W,0,56,153,42,B,2)
  oval(c,B,0,58,114,31)
  path(c,null,'M88 -56C215 -123 167 20 73 22',B,30)
  path(c,null,'M100 -58C200 -109 160 4 79 20',W,8)
  const china=path(c,W,'M-108 -84L-103 -31Q-101 17 -64 46L-60 64Q-9 84 57 63L62 46Q117 6 107 -84Z',B,4)
  c.save()
  c.clip(china)
  path(c,B,'M-129 -87Q-112 59 -6 67L-50 81 -126 44ZM65 -101Q93 2 21 55L34 55 11 77 111 58 110 -92Z')
  comb(c,B,12,-87,84,164,28,-45)
  c.restore()
  oval(c,W,0,-84,110,30,B,4)
  oval(c,B,0,-84,98,23)
  oval(c,W,0,-78,84,15)
  oval(c,j?O:B,0,-72,65,9)
  path(c,null,'M-104 -51Q-5 -1 104 -51',j?O:B,4)
  path(c,null,'M-100 -42Q-3 6 100 -42',B,1)
}
function shoe(c,j) {
  c.scale(j?-1:1,1)
  path(c,B,'M-60 -147C-71 -209 41 -222 63 -171Q82 -103 70 -72C45 -15 121 90 74 169Q-1 224 -77 181Q-103 165 -85 96Q-50 28 -60 -147Z',W,4)
  path(c,null,'M-42 -155Q-23 -200 41 -169Q73 -146 50 -18Q59 41 71 112C82 201 -95 203 -75 115L-42 26 -45 -76Z',W,2)
  path(c,W,'M-52 -124C-59 -201 62 -194 51 -110L25 -34 -30 -37Z')
  oval(c,B,0,-96,42,62)
  path(c,null,'M-62 65Q-7 89 70 60M-63 73Q-7 97 70 68',W,2)
  for(let i=0;i<7;i++) {
    line(c,W,3,-28,-50+i*13,26,-40+i*13)
    line(c,W,2,-27,-39+i*13,27,-49+i*13)
  }
  path(c,null,'M-5 -46C-101 -112 -88 -4 -5 -46C109 -113 56 -10 -5 -46Q35 -7 -47 38',W,3)
  comb(c,W,-45,94,48,47,19,-9)
  oval(c,W,-24,143,23,5)
}
let atlas
function stock() {
  if(atlas) return atlas
  atlas=paper(1536,1536)
  const c=atlas.getContext('2d')
  ;[bed,bed,kettle,cup,cup,shoe,shoe].forEach((fn,i)=>{
    place(c,256+i%3*512,256+floor(i/3)*512)
    fn(c,i%2)
    c.restore()
  })
  return atlas
}
function remnants(c,t,p) {
  const atlas=stock()
  const wind=ease(3,14,t), breakage=ease(9,15,t)
  const angle=.09*t+.14*sin(t)+wind*wind*8.5
  place(c,800+sin(t)*18,439+sin(2*t)*13,1)
  for(let i=0;i<59;i++) {
    const a=i*2.4+angle*.68, r=285+rand(i+11)*701
    place(c,r*cos(a),r*sin(a),.73+.4*rand(i),a+.18)
    const k=45+rand(i+3)*wind*317
    line(c,i%8?B:O,1+5*rand(i+7),0,0,26,k)
    if(i%4===0) comb(c,B,2,0,22,k,7,26)
    c.restore()
  }
  for(let i=0;i<7;i++) {
    const j=i<2?0:i<3?1:i<5?2:3
    const center=[1.07,4.12,6.49,8.71][j]
    const dt=t-center
    const stage=ease(-1.78,-.39,dt)*ease(2.54,.44,dt)
    if(dt< -2.6) continue
    const a=angle+1.92*j
    const side=[-1,1,0,1,-1,1,-1][i]
    const r=[155,0,141,99][j]*side+320*(1-stage)*Math.sign(dt)
    const spiral=1-.61*ease(9,12,t)
    const x=(cos(a)*r+sin(a)*(1-stage)*378)*spiral
    const y=(sin(a)*r-cos(a)*(1-stage)*378)*spiral
    const scale=(.65+.48*stage+.045*p)*(j===2?.68:1)*ease(-2.6,-1.7,dt)
    const force=ease(7+j*.72,13.5+j*.47,t)
    const dx=512*(i%3),dy=512*floor(i/3)
    const rot=(1-stage)*(.88*dt+angle)+.07*sin(t*2+i)+side*.08+wind*.24*sin(i+t)
    const half=[164,164,222,186,186,101,101][i]
    place(c,x,y,scale,rot)
    if(force===0) {
      c.drawImage(atlas,dx+256-half,dy,half*2,512,-half,-256,half*2,512)
    } else {
      for(let k=0;k<64;k+=2) {
        const q=k+190*i
        const spread=force*(.05+.95*ease(rand(q)*.55,1,force))
        const offset=spread*(rand(q+11)-.5)*2350
        const h=16*max(.02,1-spread*rand(q+3)*2)
        const sy=k*8-256+spread*420*(rand(q+27)-.5)
        if(h>.4) c.drawImage(atlas,dx+256-half,dy+k*8,half*2,16,-half+offset,sy,half*2,h)
        if(rand(q+29)<force&&k>9&&k<55) {
          const len=(50+rand(q+7)*291)*force
          box(c,q%11?B:O,offset,sy,len,1+3*rand(q+26))
          box(c,B,offset+len+8,sy,rand(q+19)*34,7)
          box(c,B,offset+len+49,sy,8,7)
        }
      }
    }
    c.restore()
  }
  if(wind>.25) {
    for(let i=0;i<floor(1150*wind*wind);i++) {
      const a=i*2.41+angle*(.25+.47*rand(i))
      const r=790*frac(rand(i+3)+t*.31)
      const d=2+breakage*19*rand(i+5)
      box(c,i%15?B:O,cos(a)*r,sin(a)*r,d,d*rand(i+8)*2)
    }
  }
  c.restore()
}
let towers
function facade(c,k,bars,ink,z) {
  const w=100,d=52
  box(c,ink,-w,-z,w,z)
  poly(c,W,0,0,d,-d,d,-z-d,0,-z)
  line(c,B,1.6,0,-z,d,-z-d,d,-d,0,0)
  poly(c,W,-w,-z,0,-z,d,-d-z,d-w,-z-d)
  line(c,B,2,-w,-z,0,-z,d,-z-d,d-w,-z-d,-w,-z)
  if(!bars) {
    poly(c,B,-w*.72,-z-d*.38,-w*.38,-z-d*.38,-w*.18,-z-d*.7,-w*.52,-z-d*.7)
    if(rand(k+6)>.68) {
      line(c,B,2,-w*.39,-z-d*.51,-w*.39,-z-d*1.26)
      oval(c,O,-w*.39,-z-d*1.26,3)
    }
    c.beginPath()
    for(let l=1;l*21<z;l++) {
      for(let j=1;j<5;j++) {
        if((l*5+j+k)%7) c.rect(-w+w*(j-.5)/5,-z+l*21-9,w*.13,9)
      }
    }
    c.fillStyle=W
    c.fill()
  }
  c.beginPath()
  for(let j=1;j<10;j++) {
    const u=j*.1*d
    c.moveTo(u,-u)
    c.lineTo(u,-u-z)
  }
  pen(c,B,w*.018)
  if(bars) {
    c.beginPath()
    for(let j=0;j<15;j++) {
      const width=1+floor(rand(k+j)*6)
      const u=-w+j*w/15
      c.rect(u,-z,width*w*.009,z)
    }
    c.fillStyle=W
    c.fill()
  }
}
function block(c,x,y,w,h,k,bars,tear,t) {
  if(!towers) {
    towers=paper(1280,1024)
    const q=towers.getContext('2d')
    for(let i=0;i<8;i++) for(let j=0;j<2;j++) {
      place(q,104+i*160,508+j*512)
      facade(q,i,j,i<4?B:O,130+(i%4)*88)
      q.restore()
    }
  }
  const type=min(3,floor(h/100)), orange=rand(k)>.914
  const sx=(type+(orange?4:0))*160
  const height=130+type*88
  const z=h*(1-tear)
  const sy=z/height
  const cut=floor(bars*(height+76))
  const top=height+76-cut
  place(c,x,y)
  c.transform(w/100,-.24*w/100,0,sy,0,0)
  if(top) c.drawImage(towers,sx,508-height-76,160,top,-104,-height-76,160,top)
  if(cut) c.drawImage(towers,sx,1020-cut,160,cut,-104,-cut,160,cut)
  if(tear>0) {
    for(let j=0;j<6;j++) {
      const r=rand(k+j+5),v=-100+j*17
      const len=tear*(23+270*r)/sy
      const shift=tear*29*sin(t*8+k+j)
      poly(c,j===3?O:orange?W:B,v,-height*.46,v+7,-height*.46,v+shift+2,len,v+shift,len)
    }
  }
  c.restore()
}
function mechanism(c,t,p,gap) {
  box(c,B,-1450,-1120,2900,2240)
  for(const s of [-1,1]) {
    c.save()
    c.scale(s,s)
    c.translate(0,gap)
    box(c,W,-1420,0,2840,1460)
    box(c,O,-1420,4,2840,114)
    box(c,B,-1420,121,2840,22)
    box(c,B,-1420,146,2840,380)
    for(let j=-28;j<=28;j++) {
      const x=j*52+frac(t*3)*52
      poly(c,B,x-24,0,x,-38,x+21,0,x+16,33,x-26,33)
      poly(c,W,x-23,0,x,-37,x-14,-1,x-15,16,x-23,32)
      box(c,B,x-26,33,2,88)
      line(c,B,2,x+16,32,x-22,81)
      box(c,W,x-14,103,18,6)
    }
    for(let j=0;j<12;j++) {
      const y=150+(1-cos(PI*frac(t*2.75+j/12)))*181
      box(c,j===1?O:W,-1400,y,2800,j%3?2:9+5*p)
    }
    for(let j=-30;j<30;j++) {
      const x=j*46
      box(c,W,x,151,4,372)
      box(c,B,x+6,151,24,372)
      box(c,W,x+11,151,1,372)
      oval(c,B,x+19,549,10)
      line(c,W,1,x+16,544,x+22,554)
    }
    comb(c,B,-1300,601,2600,300,225,300,7)
    c.restore()
  }
}
function city(c,t,p) {
  c.imageSmoothingEnabled=false
  const bars=ease(2.3,7.25,t), sink=ease(6,14,t), jaws=ease(11.8,16.65,t)
  const crush=ease(16.9,17.92,t)
  const wobble=sin(t*12)*.026*p
  const roll=(.14*sin(t*.79)+sink*1.27+sink*sink*PI*1.64)*(1-.02*jaws)+wobble
  const zoom=1.21+.21*sin(t*.57)+.49*sink-.62*jaws+crush*1.22
  place(c,800+14*p*sin(t*15),mix(572,449,sink),zoom,roll)
  const gap=298-198*sink+59*sin(t*2.4)*sink*(1-.62*jaws)+jaws*44-crush*174
  if(sink>0) {
    c.save()
    c.globalAlpha*=ease(6,9.5,t)
    mechanism(c,t,p,gap)
    c.restore()
  }
  if(jaws<1) {
    const yy=frac(t*.32+sink*2.11)
    const xx=frac(t*.46+sink*3.8)
    const v=floor(t*.46+sink*3.8)
    const u=floor(t*.32+sink*2.11)
    const collapse=ease(9.5,15.72,t)
    for(let row=-8;row<=9;row++) {
      const ay=(row+yy)*267
      for(let col=10;col>=-10;col--) {
        const ax=(col-xx)*178
        const idx=(col+v)*137+row-u
        const x=ax+ay*.54
        const y=ay*.51-ax*.24
        if(abs(x)>990||y< -830||y>1210) continue
        const h=82+rand(idx+24)*286
        const w=73+rand(idx+1)*46
        const shred=ease(.07,.98,collapse*1.5-rand(idx+3)*.61)
        if(shred>=.99) continue
        const pull=shred*shred
        const k=1-pull*.89
        const b=ease(rand(idx+1)*.4,1,bars)
        block(c,x*k,y*k+pull*99,w*k,h,idx,b,shred,t)
      }
    }
  }
  const debris=sink*(1-crush)
  for(let i=0;i<floor(420*debris);i++) {
    const a=i*2.4+t*(.75+rand(i))
    const m=frac(rand(i+19)-t*(.46+.49*rand(i+22)))
    const r=m*970+18
    const x=r*cos(a),y=r*sin(a)
    const f=rand(i+62)
    const width=1+f*8
    const length=(5+171*m)*rand(i+5)
    const dx=cos(a+.44)*length,dy=sin(a+.44)*length
    poly(c,i%8===0?O:i%3?W:B,x,y,x+width,y,x+dx+width,y+dy,x+dx,y+dy)
  }
  c.restore()
  if(crush>0) {
    const h=pow(crush,3)*610
    box(c,B,0,0,1600,h)
    box(c,B,0,1000-h,1600,h)
  }
}
export function paint(c,id,t,pulse=0) {
  c.save()
  box(c,W,0,0,1600,1000)
  if(id===15) tickets(c,t,pulse)
  if(id===16) passage(c,t,pulse)
  if(id===17) remnants(c,t,pulse)
  if(id===18) city(c,t,pulse)
  c.restore()
}
export function release() {
  for(const canvas of [atlas,plates,towers]) if(canvas) canvas.width=canvas.height=0
  atlas=plates=towers=null
}
