import {Surface} from '../surface.js'
const k='#03060a', b='#0b111a', s='#233341', m='#536774', a='#99aab2', w='#eaf3f3', o='#ab914e'
const {sin,cos,PI,exp}=Math
let c, seed, plate, scene
paint.release=()=>{plate=scene=null}
const rand=()=> (seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296
const go=(x=0,y=0,r=0,u=1,v=u)=>{c.save();c.translate(x,y);c.rotate(r);c.scale(u,v)}
const end=()=>c.restore()
const path=(d,f,l,n=1)=>{let p=new Path2D(d);if(f){c.fillStyle=f;c.fill(p)}if(l){c.lineWidth=n;c.strokeStyle=l;c.stroke(p)}return p}
const line=(d,f=k,n=1)=>path(d,null,f,n)
const box=(x,y,h,j,f)=>{c.fillStyle=f;c.fillRect(x,y,h,j)}
const oval=(x,y,h,j,f,r=0)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,h,j,r,0,PI*2);c.fill()}
function fade(g,arr){arr.forEach((f,i)=>g.addColorStop(i/(arr.length-1),f));return g}
const grad=(x,y,h,j,...arr)=>fade(c.createLinearGradient(x,y,h,j),arr)
const glow=(x,y,r,...arr)=>fade(c.createRadialGradient(x,y,0,x,y,r),arr)
function cut(p,fn){c.save();c.clip(p);fn();end()}
function hatch(p,x,y,width,height,tilt,gap,color){
  cut(p,()=>{
    c.fillStyle=color;c.beginPath()
    const dx=tilt*height
    for(let i=x-Math.max(dx,0);i<x+width-Math.min(0,dx);i+=gap*(.74+.53*rand())){
      let j=gap*(.14+.4*rand()),z=i+dx/2+rand()*3-1
      c.moveTo(i,y);c.quadraticCurveTo(z-j,y+height/2,i+dx,y+height);c.quadraticCurveTo(z+j,y+height/2,i,y)
    }c.fill()
  })
}
function tufts(x,y,l,col){
  go(x,y,0,l)
  for(let i=0;i<11;i++){
    let z=rand()*30-15,h=8+rand()*35
    path(`M0 2 Q${z*.25} ${-h*.9} ${z} ${-h} Q${z*.42} ${-h*.72} 3 2Z`,col)
  }end()
}
function wall(left){
  go(left?792:792,395,0,left?-1:1,1)
  for(let d of [70,108,179,295,530]){
    let u=d/240
    go(d,0,0,u)
    path('M-20 -270L230 -520V284L-20 145Z',k)
    for(let i=-18;i<230;i+=9+rand()*5){
      let h=138+i*.56,top=-191-i*.64
      path(`M${i} ${top}v${h-top}l${7+rand()*3} 5V${top}Z`,rand()<.5?b:'#121e28')
      line(`M${i} ${h}l1 ${top-h}`,rand()<.55?s:'#17252f',1+rand()*2)
      if(rand()<.7)line(`M${i+3} ${top+6}v${60+rand()*92}`,k,2)
    }
    for(let i of [0,175]){
      go(i,-115-i*.43,0,1+i*.003)
      path('M0 0L90 -23V76L0 69Z',k,s,2)
      path('M6 4L86 -16V65L6 63Z',left?s:'#4a606c')
      for(let j=9;j<88;j+=6)line(`M${j} ${4-j*.22}V68`,b,rand()*3+1.6)
      line('M3 35L89 27M44 -8V68',k,5)
      end()
    }
    for(let h of [-189,-27,115]){
      path(`M-22 ${h}l264 ${h*.92}v17L-22 ${h+9}Z`,k)
      line(`M-22 ${h}l264 ${h*.92}`,s,2.4)
    }
    for(let i of [-19,96,161])line(`M${i} ${-195-i*.7}V${138+i*.56}`,k,10)
    path('M-30 -317L243 -579L247 -437L-83 -171L-104 -198Z',k)
    path('M-74 -198L-20 -312L255 -583L255 -469Z',s)
    for(let i=0;i<32;i++){
      let x=i*10-72,y=-196-i*8.56
      path(`M${x} ${y}q5 6 13 -10l59 -138Z`,k)
      line(`M${x} ${y}q4 5 9 -7`,m,2)
    }
    line('M-89 -181L250 -461M-58 -169L240 -407',b,7)
    for(let j=0;j<16;j++)line(`M${j*20-49} ${-163-j*16.1}l14 9`,s,4)
    path('M-39 127L242 278V329L-42 157Z',b)
    for(let i=-38;i<240;i+=24)line(`M${i} ${151+i*.54}l1 26m-1 -26l22 11`,s,2)
    for(let j=0;j<6;j++){
      let i=rand()*220-45
      tufts(i,176+i*.62,.25+rand()*.84,k)
    }
    end()
  }end()
}
function lane(){
  box(0,0,1500,1000,grad(0,0,0,477,s,m,a,w))
  box(0,0,1500,650,glow(800,308,364,w,'#eaf3f300'))
  for(let j=0;j<3;j++){
    let d='M350 480'
    for(let i=350;i<1200;i+=7)d+=`L${i} ${297+j*42+24*sin(i*.023+j)+17*sin(i*.009+1)+rand()*14}`
    path(d+'V490H350Z',[a,m,s][j])
  }
  for(let i=0;i<12;i++){
    let x=535+i*48,y=315+rand()*82
    path(`M${x} 440V${y}l28 -18 38 17V445Z`,s)
    line(`M${x-6} ${y+3}l34 -23 48 23`,b,6)
    for(let j=0;j<4;j++)box(x+11+j*9,y+10,6,11,rand()<.25?a:b)
  }
  box(0,382,1500,618,grad(0,391,0,925,m,s,b,k))
  path('M876 423L1004 464L411 1000H0V775Z',grad(950,437,465,1000,w,a,m,s))
  for(let i=0;i<2300;i++){
    let h=rand()**2,x=rand()*1500,y=394+614*h,l=(1+h*16)*(rand()**2*8+1)
    path(`M${x} ${y}l${l} ${-l*.095}l${-l*.81} ${l*.1+rand()*(1+4*h)}Z`,rand()>.32?'#03060a6e':'#d6edf32f')
  }
  line('M0 891L697 440M1510 786L893 442M47 1000L650 484',k,8)
  line('M14 901L696 441M1500 804L884 438',m,3)
  wall(true);wall(false)
  for(let i of [0,1,2]){
    let x=[702,602,430][i],u=[.28,.52,1][i], y=396+293*u
    go(x,y,-.044,u)
    line('M0 0L0 -755M-64 -694H63M-43 -651H60',k,14)
    line('M6 0L6 -751',m,2)
    line('M-35 -697L0 -646L34 -695',k,4)
    for(let j of [-54,-28,33,58])line(`M${j} -691v-25`,b,9)
    box(-17,-643,35,64,b);box(-23,-619,49,6,k)
    end()
    for(let j=0;j<5;j++){
      let v=x+(j-2)*27*u-29*u,z=y-704*u+(j%2)*62*u
      line(`M${v} ${z}Q${v+55} ${z+165*u} ${[766,694,600][i]+j*8} ${[312,202,130][i]+j*7}`,b,u*2.4)
      if(i===2)line(`M${v} ${z}Q800 ${192+j*15} 1475 ${-286+j*55}`,k,j*.6+1)
    }
  }
  line('M92 4Q689 425 1204 -25M626 -80Q831 195 1324 60M570 75Q994 380 1214 20',b,2)
  go(900,461,-.005)
  path('M-13 1V-185L115 -259V69Z',k)
  path('M0 0V-154L89 -194V43Z',w)
  path('M48 21V-165L89 -188V45Z',a)
  for(let i=51;i<90;i+=6)line(`M${i} ${-151-i*.46}V${i*.46}`,b,3)
  for(let h of [-118,-75,-35,1])line(`M47 ${h}l42 ${h*.25+13}`,b,4)
  path('M46 -173L53 -178V24L46 22Z',b)
  path('M-40 -158L90 -234L139 -224L-17 -147Z',b,k,5)
  line('M-12 2L100 55M-18 8L95 64',k,5)
  for(let i=0;i<7;i++)tufts(107+rand()*60,58+rand()*17,1+rand()*2,k)
  end()
  box(650,100,570,560,glow(924,389,198,'#eafffd69','#eaf3f300'))
  for(let i=0;i<37;i++){
    let x=rand()<.5?rand()*167:1360+rand()*150
    tufts(x,590+rand()*423,1+rand()*5,k)
  }
}
function leg(q){
  const swing=sin(q),lift=Math.max(0,-cos(q)),z=33*swing-22*lift,h=563+z
  go(0,262,0,1,(h-262)/301)
  let p=path(`M-55 0Q-65 50 -49 117L-58 155L-52 165Q-59 208 -56 248L-63 275Q-44 292 -8 281L-6 251L-1 162L-4 147Q7 74 11 14Z`,s,k,4)
  path('M-55 0Q-62 73 -44 112L-52 87L-50 142L-31 154L-55 145L-47 165L-54 219L-43 179L-56 259L-41 251L-62 276L-12 283L-8 267L-24 264L-8 257L-5 177L-17 168L-4 167L-35 150L-4 156L-7 141L-29 137L-8 131L-1 74L13 34Z',k)
  hatch(p,-67,7,86,274,-.19,4,'#03060aab')
  line('M-52 31Q-53 95 -40 124M-52 173L-55 231M-46 152L-20 161',m,1.7)
  go(-31,277,-.07+.12*swing,1,1+lift*.46)
  path('M-22 -4Q-43 15 -30 28Q-17 35 17 31L21 4L15 -5Z',k,k,2)
  line('M-30 17Q-30 27 13 22L16 9',s,2)
  if(lift>0){
    go(0,26,0,1,lift)
    path('M-28 0Q-35 -35 -6 -43Q17 -45 16 -18L13 0Q-10 6 -28 0Z',b,s,2)
    for(let i=0;i<5;i++)line(`M-25 ${-6-i*5}l31 -4`,s,2)
    end()
  }end();end()
}
function childFeet(q){
  path('M23 147Q71 112 99 142L127 166L102 205L67 220Z',b,k,3)
  for(let i=1;i>=0;i--){
    go(131-18*i,185+20*i,-.16+.18*sin(q-.45-i*.69)+.065*sin(2*q),1-i*.086)
    path('M-20 -27Q16 -30 22 -7Q27 3 22 20Q18 39 25 62L1 69Q-12 43 -12 14L-32 5Z',i?m:a,k,3)
    path('M-17 -10Q-2 0 9 8Q1 18 9 47L4 62L-11 23Z',s)
    line('M17 4Q23 7 19 17M18 27L22 49',w,2)
    go(11,60,.13+.15*sin(q-1.35))
    path('M-15 -7L11 -9Q12 1 14 7Q24 19 20 27Q11 43 -3 44Q-21 47 -18 33Q-13 18 -15 -7Z',i?m:a,k,3)
    line('M-14 -2L11 -5M-14 2L10 0M-15 27Q-7 28 0 40',s,2)
    end();end()
  }
}
function fatherBack(q){
  go(3,42,-.09+.048*sin(q-.35))
  path('M-33 61L-32 16L31 10L31 47L45 68L-43 81Z',s,k,3)
  path('M-39 10C-58 -35 -27 -54 9 -46Q52 -42 44 13L38 30L32 22L27 39L23 31L18 40L15 36L-7 45L-21 40L-24 46L-35 29L-36 35Z',k)
  line('M-45 3Q-47 -50 3 -49M-45 -9Q-39 -51 -11 -55M-1 -49Q54 -48 45 14M34 -36Q45 -30 49 -12',s,2)
  for(let i=0;i<14;i++){
    let j=i*2.9
    line(`M${-10+j} ${-44+j*.35}q17 11 ${18-j*.33} 31`,i%3?s:m,.5+rand())
  }
  path('M39 7Q53 -3 47 19Q41 36 36 24L41 17L39 14Z',m,k,2)
  line('M42 13Q45 5 45 11L41 21',k,1.5)
  end()
  path('M-84 137Q-126 153 -113 217Q-111 262 -72 259L-38 220Z',s,k,3)
  path('M72 154Q107 156 115 174Q116 223 86 246Q70 257 34 222Z',m,k,4)
  path('M67 168L104 191L91 186L77 225L93 208L84 238L45 220Z',s)
  let shirt=path('M-32 86Q-73 92 -81 105Q-93 113 -103 159L-83 183L-62 176L-56 214L-64 251L-55 257L-67 264Q-57 285 4 285L62 280L55 271L68 265L56 255L62 216L63 182L108 178Q111 134 90 114Q83 105 40 88Z',grad(-50,147,78,168,m,a,w),k,4)
  path('M-72 107Q-53 147 4 170L-30 164L18 202L-34 183Q-9 210 20 216L-23 209L-6 235L35 247L-18 245L-4 257L-60 254L-52 229L-65 176L-93 183Z',s)
  path('M-63 265L-30 255L-41 261L38 271L19 280L57 278Q-16 296 -63 265M53 257L27 244L60 251L37 233L60 213Z',b)
  path('M71 117Q81 132 64 167L54 217L45 191L13 204Q59 177 71 117M95 142L100 165L80 163Z',m)
  path('M-55 96L-34 80Q1 98 34 78L47 97Q15 95 -4 111Z',a,k,3)
  line('M-56 125Q6 136 72 125M-52 128Q11 139 68 128M68 174Q88 169 107 172M68 117Q75 144 63 157M-38 258L5 267',s,1.5)
  hatch(shirt,-94,108,129,181,.52,4,'#03060a61')
  hatch(shirt,34,154,76,128,-.42,3.6,'#03060a3b')
  line('M47 91Q96 102 100 133M105 143L108 176M62 185L59 204',w,3)
}
function childTop(q,lower,ground){
  go(-75,95+14*lower,.07+.045*sin(q-.55)+.02*sin(2*q))
  let knit=path('M-45 32Q-49 -4 1 -9Q43 -13 56 18Q59 43 33 72L-33 97L-53 89Z',o,k,4)
  hatch(knit,-61,-16,124,112,.33,4,'#2f2517a0')
  go(-27,45,.105+.086*sin(q-.7),1,1.1)
  go(3,76,.09+.13*sin(q-1.15))
  const finger=c.getTransform()
  const fx=finger.e-ground.e+finger.a*3+finger.c*46, fy=finger.f-ground.f+finger.b*3+finger.d*46
  const det=ground.a*ground.d-ground.b*ground.c
  const target=[(fx*ground.d-fy*ground.c)/det,(fy*ground.a-fx*ground.b)/det]
  path('M-11 -6Q-9 6 -12 15L-14 31Q-12 37 -8 30L-6 23L-5 44Q-2 50 1 42L3 47Q8 48 8 41Q13 43 14 37Q18 37 17 29L15 20L10 -6Z',a,k,2.6)
  line('M1 42L0 29M8 41L6 28M14 37L11 26',s,1.6)
  end()
  let sleeve=path('M-16 -15Q4 -29 18 -7Q23 10 19 37L23 46L19 57L21 65L15 68L15 79Q-1 85 -17 79L-17 68L-23 62L-18 53L-23 45Q-16 30 -22 14Z',o,k,3)
  hatch(sleeve,-25,-17,47,105,-.27,3.6,'#3928159e')
  path('M-19 5L-7 33L5 39L-10 36L-14 44L5 53L-10 51L-5 62L-18 66L-16 53L-21 45Z','#493921')
  line('M-17 67Q-3 71 15 66M18 8Q21 14 17 29','#332921',2)
  end()
  go(-1,-4,.08*sin(q-.31))
  path('M-47 -15L-15 -52L18 4Q9 47 -11 42L-23 39L-28 33L-35 29L-34 23L-45 22L-44 13Z',a,k,3)
  path('M-51 19C-68 -11 -52 -57 -21 -63C18 -74 54 -51 53 -14L58 32L43 37L40 30L39 38Q17 44 -11 39Q-1 15 -17 -9L-21 13L-28 -6L-45 9Z',k)
  for(let i=0;i<13;i++){
    let x=i*3.8
    line(`M${-28+x} ${-57+x*.13}Q${18+x*.8} -43 ${7+x} ${33+rand()*7}`,i%3?s:m,.5+rand()*.86)
  }
  line('M-49 -41Q-17 -81 25 -58M34 -53Q58 -39 58 5M-53 12Q-68 -34 -37 -53',m,1.5)
  path('M-42 10Q-35 14 -27 10Q-32 18 -44 11Z',k)
  line('M-33 29L-26 30',s,1.8)
  end();end()
  return target
}
function paw(q,x,y,front){
  let lift=Math.max(0,sin(q))
  go(x+cos(q)*3,y,cos(q)*.054,1,(front ? .81 : 1)*(1-.29*lift+.08*cos(q)))
  path('M-18 -6Q-26 12 -14 43L-11 74L-15 91Q-9 99 7 95Q14 94 13 88L9 76L18 44L21 13L17 -11Z',front?m:a,k,3)
  path('M-18 9L-7 31L-9 21L1 34L16 24L4 51L-3 51L-5 70L-11 80L-14 43Z',front?s:m)
  path('M1 83L5 56L13 38L7 77L13 91L1 94Z',front?a:w)
  if(lift>.3){
    go(-1,86,0,1,lift)
    oval(0,0,10,9,s)
    oval(0,-5,6,5,k)
    for(let z of [-6,0,6])oval(z,4,2,3,k)
    end()
  }
  end()
}
function nori(t,target,lower){
  const q=8.9*t+.55*sin(t*1.64), hop=5*cos(2*q)
  const x=-171+sin(q)*3+sin(t*2.1)*13
  const tilt=-.15-.57*lower+.075*sin(q+.4)
  const mx=target[0]-62*cos(tilt)-11*sin(tilt),my=target[1]-62*sin(tilt)+11*cos(tilt)
  const hx=(x+8)*(1-lower)+mx*lower,hy=(-176+hop+sin(t)*9)*(1-lower)+my*lower
  path(`M${x-28} -12L${x+43} -13L-844 1020L-1230 1020Z`,k)
  oval(x,-5,56,13,'#03060abb')
  go(x,hop)
  paw(q,-18,-112,true);paw(q+PI,29,-112,true)
  end()
  go(hx,hy,tilt)
  path('M3 -17Q3 -36 22 -58Q31 -38 25 -21Z',w,k,3)
  path('M-40 44Q-43 31 -39 -1Q-32 -36 3 -31Q29 -33 33 -17L59 -15Q69 -15 62 -4Q55 14 33 16L29 28L14 23L23 33L-10 39Z',w,k,3)
  path('M-36 2L-4 -19L14 -15L8 -9L16 -5L-1 7L11 2L2 11L20 10L1 29L-34 44Z',a)
  path('M-31 -8Q-50 -19 -41 -59Q-17 -48 -9 -31L-6 -17L-1 -23L-8 -2L-19 -9L-22 -1Z',k)
  path('M-39 -50Q-21 -39 -17 -22L-32 -32L-36 -23Z',s)
  path('M12 -11Q20 -19 26 -10Q21 0 12 -11Z',k)
  oval(21,-12,1.5,1.3,w)
  path('M53 -14Q67 -23 67 -13L63 -5L58 -6Z',k)
  line('M59 -4Q41 9 32 6',k,1.7)
  end()
  go(x,hop)
  let dx=hx-x,y=hy-hop
  let fur=path(`M-42 -79Q-53 -107 ${dx-34} ${y+12}L${dx-40} ${y-1}Q${dx-20} ${y+15} ${dx+13} ${y+5}L${dx+10} ${y+15}L${dx+28} ${y+10}L${dx+38} ${y+44}L${dx+33} ${y+39}Q53 -107 44 -67Q30 -30 -42 -79Z`,grad(-34,-119,40,-133,a,w),k,2.6)
  hatch(fur,-56,-193,140,132,-.33,4,'#53677466')
  path(`M${dx-34} ${y+19}Q${dx} ${y+38} ${dx+32} ${y+20}l2 9Q${dx} ${y+47} ${dx-36} ${y+26}Z`,b)
  paw(q+PI,-24,-100,false);paw(q,21,-100,false)
  path('M-43 -112Q-65 -86 -43 -50L-42 -62L-31 -49L-23 -60L-13 -42L-13 -53L0 -44L10 -63L16 -54L23 -64L37 -50L38 -63L47 -53Q55 -93 35 -112Z',a)
  path('M-47 -121Q-47 -79 -16 -62L-18 -79L4 -64L5 -78L21 -63L17 -79L38 -59L32 -75L44 -64Q53 -108 20 -128Z',w)
  line('M-30 -61L-38 -72M19 -52L12 -60M-17 -47L-25 -61M48 -66L43 -55',m,2)
  go(-13,-91,-.21+.37*sin(q*.79))
  let tail=path('M10 3Q-9 -19 -3 -42C18 -112 -74 -115 -67 -59Q-69 -35 -45 -27L-49 -39L-30 -34L-39 -48Q-52 -61 -37 -65Q-19 -65 -33 -43L-38 -32L-32 -35Q-33 -6 -17 7L-17 1L-5 10',w,k,3)
  path('M-48 -43Q-61 -78 -32 -76Q-10 -75 -21 -41Q-29 -27 -12 -7L-21 -14L-15 -2Q-30 -15 -30 -32Q-13 -69 -38 -67Q-54 -60 -42 -49Z',m)
  hatch(tail,-77,-97,95,99,.27,4,'#53677459')
  end();end()
}
export function follow(ctx,t) {
  c=ctx
  seed=759
  const scale=.4+.42*exp(-t*.23)
  go(752+9*sin(t*2),545+237*exp(-t*.34),0,scale)
  nori(t,[0,0],0)
  end()
}
function walk(t){
  let q=t*4.84+.29*sin(t*1.7),u=.94/(1+.046*t),x=773+(1-u)*184+7*u*sin(q-.26),y=400+359*u
  const lower=exp(-(((t-9.5)/2.03)**4))
  box(760,220,360,355,glow(916,383,153+14*sin(2*t),'#eaf3f342','#eaf3f300'))
  for(let i=0;i<10;i++)oval(920+sin(2*t+i*2.7)*37+cos(t+i)*15,302+i*13+12*cos(t*2.3+i),1.4,.9,i%2?k:w)
  go(x,y,0,u)
  const ground=c.getTransform()
  oval(0,0,79,11,'#03060a99')
  for(let i of [1,-1]){
    let z=i*sin(q)*33
    path(`M${-32*i-23} ${z}l44 0L${-417-68*i} 1020L${-989-137*i} 1020Z`,k)
  }
  let j=sin(q),bob=6*cos(2*q)-5
  go(0,-565+bob+37*lower)
  go(0,260,0,1,1-.12*lower)
  c.translate(0,-260)
  const side=j>0?1:-1
  for(let i of [-side,side]){
    go(0,0,0,i,1);leg(i===1?q:q+PI);end()
  }
  end()
  go(0,270,-.031*sin(q+.32)-.18*lower)
  c.translate(0,-270)
  go(0,11*lower)
  childFeet(q)
  end()
  fatherBack(q)
  const target=childTop(q,lower,ground)
  end();end()
  nori(t,target,lower)
  end()
}
function shirt(){
  box(-100,-100,1700,1200,grad(891,414,1344,188,k,b,s))
  let collar=path('M1067 -60Q1158 161 1067 372L923 611L1071 621L1573 116V-120Z',grad(1068,110,1311,303,b,m,w),k,9)
  hatch(collar,844,-65,620,663,-.39,6,'#03060aba')
  path('M1132 -92Q1248 150 982 561L1240 181L1183 213Q1221 96 1132 -92',k)
  line('M1550 51Q1177 460 1026 568',s,5)
  let chest=path('M-71 546Q695 786 982 551Q1117 467 1274 331Q1423 182 1553 180L1594 1100H-70Z',grad(945,556,1090,886,w,a,m,s),k,8)
  hatch(chest,500,492,1192,461,.74,7,'#0b111a36')
  path('M931 569Q1117 513 1213 469Q1127 575 1112 665L1510 336Q1217 543 1253 474L1311 410L1179 461L1380 269Z',w)
  path('M550 830Q706 710 859 710Q809 737 677 785L849 758L724 809L961 772L654 897L548 900Z',s)
  path('M530 1012Q949 692 1267 441Q1191 537 1101 603Q1018 641 952 738Z',m)
  let seam=path('M310 1090Q668 767 877 643Q1188 484 1352 291Q1220 513 968 701Q822 788 555 1089Z',grad(851,596,941,735,w,a),s,4)
  hatch(seam,300,387,951,701,-.16,6,'#2333414d')
  line('M442 991Q800 668 954 621Q1202 473 1324 328M551 1066Q796 794 958 690Q1142 571 1220 459',m,3)
  go(955,664,-.55)
  oval(-13,11,61,35,s)
  oval(0,6,49,39,k)
  oval(0,0,49,39,w)
  oval(2,1,39,31,m)
  oval(2,4,37,29,a)
  oval(2,6,32,25,w)
  for(let i of [-1,1])for(let j of [-1,1])oval(i*10,j*8+3,5,4,k)
  line('M-10 -5L10 11M10 -5L-10 11',s,4)
  end()
  path('M826 1052Q1003 802 1220 725Q1349 689 1564 506L1476 635L1277 751L1458 701L1191 828L1314 763Q1115 792 826 1052',b)
}
function sleep(t){
  let stride=sin(4.76*t+.19*sin(t)),rise=cos(9.52*t),breath=sin(2.02*t)
  box(0,0,1500,1000,k)
  go(765+stride*11,542+rise*7,.036*stride,1.09+.012*breath)
  c.translate(-765,-542)
  c.drawImage(plate,0,0,1500,1000)
  go(737,651+5*breath+.8*rise,.013*stride+.016*breath)
  c.translate(-737,-651)
  oval(589,664,335,69,'#03060ada',-.18)
  let neck=path('M-30 323L559 460Q612 625 780 665Q649 738 591 880L442 1126H-110Z',grad(498,616,674,694,'#31281b',o),k,7)
  hatch(neck,-43,535,797,575,.54,8,'#03060a95')
  line('M430 1078Q656 650 683 683M405 1097Q644 650 677 686','#39291c',10)
  let f=path('M474 152C727 4 890 129 873 272Q870 324 856 344Q843 364 875 394Q905 423 923 438Q936 452 918 465L906 470Q900 478 909 489Q917 501 904 510Q914 523 900 533Q892 543 902 555C927 594 869 658 792 669Q705 680 583 632L338 552Z',grad(590,513,900,396,m,a,'#c3d1d4',w),k,7)
  let shade=path('M524 624L434 381L580 112L864 128L876 275L851 328L842 274L810 346L816 281L750 345L762 282L666 375L638 421L686 400L605 499Q595 557 654 608Q724 654 823 656Q750 679 632 652Z',s)
  hatch(f,485,235,325,404,-.56,5,'#0b111a51')
  hatch(shade,513,162,340,486,.39,5,'#03060a91')
  path('M650 366Q732 299 824 338Q750 317 673 376Z',s)
  go(768,400,-.025*breath+.01*sin(6*t))
  path('M-81 -13Q-16 34 58 -1Q69 -7 78 -18Q69 1 52 9Q-26 44 -81 -13Z',k)
  path('M-63 -11Q-14 17 47 -4Q-15 13 -63 -11Z',m)
  for(let i=0;i<14;i++){
    let x=22+i*3,y=15-i*.99
    path(`M${x-5} ${y}q9 5 ${13+rand()*8} ${-i*.69-1}q-6 6 -16 5Z`,k)
  }
  end()
  path('M865 459Q875 474 906 469Q882 486 875 480Z',a)
  path('M866 464Q877 459 884 468Q871 466 866 464Z',s)
  go(897,511,0,1,1.03+.19*breath)
  path('M-52 1Q-37 5 -25 0L9 -11Q0 1 10 4L-16 7Z',s)
  path('M-46 3Q-23 -4 9 -3L9 3Q-13 5 -46 3Z',k)
  path('M-18 18L1 22Q-14 32 -22 21Z',m)
  end()
  for(let i=0;i<21;i++)line(`M${715+i*4} ${478+rand()*9}l${-rand()*19} ${11+rand()*16}`,'#53677496',1.4)
  path('M-161 -163L709 -150Q843 3 852 139Q901 175 897 286L873 288L864 226L858 301L819 305L810 213L794 304L750 301L763 203L738 305L683 300L620 434Q556 620 647 732Q458 919 148 981L-131 748Z',k)
  for(let i=0;i<44;i++){
    let x=346+i*12
    path(`M${x-125} -81Q${x+16} 67 ${x-35} ${201+rand()*113}Q${x+rand()*22} 58 ${x-125} -81`,i%3?b:s)
  }
  go(624,268,.022*sin(4.76*t-.6))
  c.translate(-624,-268)
  path('M702 156Q548 427 661 678L632 698L562 532Q565 628 601 732L538 780L496 651L517 791L389 860L193 166Z',k)
  for(let i=0;i<53;i++){
    let x=126+i*10,z=844-i*3.1+rand()*54
    path(`M${x-74} 71Q${x-160} 439 ${x+22} ${z}Q${x-170-rand()*14} 422 ${x-74} 71`,i%4?b:s)
  }
  line('M667 234Q567 505 672 648M618 309Q569 590 685 703M523 404Q529 680 597 804',k,4)
  end()
  end()
  for(let i=0;i<4;i++){
    let v=(t*.321+i*.12)%1
    go(911+123*v,512-53*v+8*sin(v*6+i),-.56)
    c.globalAlpha=.21*sin(PI*v)**2
    box(-114,-114,228,228,glow(0,0,13+69*v,w,'#eaf3f300'))
    end()
  }
  end()
}
function porch(){
  box(0,0,1500,1000,s)
  go(744,490,-.19)
  box(-720,-660,1530,1330,grad(-90,-406,45,434,k,m,a,b))
  for(let j=-8;j<10;j++){
    box(j*95,-500,92,1090,b)
    for(let i=0;i<8;i++)box(j*95+rand()*91,-530,rand()*4,1100,s)
  }
  box(-452,-375,897,873,k)
  box(-425,-353,842,850,grad(0,-333,0,500,a,w,w,m))
  for(let i=-4;i<=4;i++){
    box(i*96,-350,7,802,s)
    if(i%2)box(i*96+31,-350,3,802,m)
    box(-425,i*81,844,6,b)
  }
  box(-562,-422,1190,57,k)
  box(-463,-355,46,873,k)
  box(268,-383,27,932,k)
  box(-342,-248,531,594,glow(-132,-31,251,w,'#eaf3f300'))
  end()
  let door=path('M-66 970L101 555Q143 378 253 263Q331 178 504 159Q886 93 1137 143Q1283 189 1292 472L1314 1062H1588V-118H-75Z',k)
  path('M32 872Q103 293 358 172Q695 38 1135 107Q1263 131 1298 343Q1226 145 1126 136Q668 101 390 181Q168 245 32 872Z','#721c23')
  line('M40 848Q143 212 438 166Q708 92 1106 124Q1296 136 1298 551',a,4)
  line('M24 759Q133 231 362 151Q757 20 1131 95Q1348 135 1335 674',s,13)
  hatch(door,0,-5,1366,146,.67,5,'#23334156')
  path('M-41 142Q42 271 95 457Q136 605 241 647L183 1088H-104Z',k)
  path('M-22 178Q63 316 124 530Q151 606 217 632L189 660Q90 581 70 424Z',s)
  path('M1307 222Q1327 306 1346 481L1359 1050H1550V505L1444 707Q1403 700 1389 295Z',b)
  line('M1313 314L1354 899',s,9)
}
function head(t){
  let jaw=path('M-105 -37Q-109 -122 -24 -125Q84 -139 100 -65L89 7L77 68Q54 107 7 133Q-11 140 -29 130Q-65 106 -84 59L-96 11Z',b,k,5)
  path('M-105 -21L-64 -48L-71 -5L-87 13L-56 8L-73 29L-63 69L-37 107L-15 119L-26 132L-72 91L-97 29Z',m)
  path('M-70 -32Q-14 -54 62 -83L78 -31L53 -46L65 -18L38 -25L3 -15L-14 19L-41 -15L-67 -6Z',s)
  path('M29 24L61 0L58 17L78 14L48 72L6 115L32 70L25 62L62 27Z',s)
  hatch(jaw,-108,-120,212,256,-.44,4,'#03060aab')
  path('M69 62L82 28L91 -29L96 -47Q106 -11 87 45L64 83L27 114Z',a)
  path('M-34 9L-16 26L-31 54L-23 60L-12 57L-26 53L-10 25L-15 7Z',m)
  path('M-23 56L-16 60L-2 47L9 52L-5 61Z',k)
  path('M-40 76Q-19 83 19 71L4 79L-21 84Z',k)
  path('M-27 76Q-14 79 3 73Q-11 80 -27 76M-22 87L-8 86L-1 83Q-12 92 -22 87',m)
  for(let i of [-1,1]){
    go(-8+42*i,-6,-i*.14,i,1)
    path('M-31 5Q-15 -15 12 -14L32 -3L15 -6L22 -2Q5 -10 -24 6Z',k)
    path('M-28 14Q-8 2 23 10L15 16L-20 20Z',k)
    go(0,15,0,1,.15+.85*(1-exp(-((sin(t*1.02+.4))**2)*130)))
    path('M-19 1Q-6 -7 18 -5Q8 3 -19 1Z',m)
    oval(-3,-2,8,6,k);oval(-7,-4,1.6,1.4,w)
    end()
    line('M-12 22Q-2 22 15 16',s,1.6)
    end()
  }
  path('M-95 -15C-131 -49 -126 31 -83 37L-87 17L-101 11L-95 4L-106 -4Z',m,k,4)
  path('M89 -17Q117 -52 105 0Q101 23 85 31L92 6L100 -9Z',a,k,3)
  path('M-103 -17Q-146 -86 -97 -136Q-56 -182 18 -150Q113 -164 110 -60L96 -9L84 -4Q93 -76 46 -102Q11 -62 -47 -43L-22 -70L-76 -32L-78 -60L-92 9Z',k)
  for(let i=0;i<20;i++){
    let z=rand()*54
    path(`M48 ${-128+z*.24}Q${-61+z} ${-185+z*.96} ${-109+z*.87} ${-37-z*.37}Q${-59+z} ${-174+z*.99} 48 ${-128+z*.24}`,i%3?b:s)
  }
  line('M-120 -48Q-129 -165 -13 -165M-112 -109Q-69 -183 23 -148M-81 -35Q-9 -83 2 -108M-88 -35Q-53 -33 -11 -85M57 -117Q117 -87 108 -18',k,3)
  line('M29 -148Q99 -163 107 -69M-119 -65Q-112 -133 -62 -148M58 -122Q98 -107 95 -71',m,2)
}
function hand(t,p){
  go(600+88*p,705-7*p+9*sin(t*2),-.16-.35*p,.72+.55*p)
  path('M-132 3L-76 -28Q-39 -80 20 -71L67 -44L67 36Q41 79 -26 94L-120 102',grad(-97,12,-63,91,s,b),k,5)
  path('M-36 26Q-5 62 37 44L3 68Q-31 73 -36 26M-110 76L-69 90L-131 89Z',k)
  for(let i=3;i>=0;i--){
    go(27+i*7,-49+i*27,.14*i-.38+.13*sin(t*1.3-i*.74),1-.06*i)
    let finger=path('M-33 -24Q-11 -27 25 -24L85 -16Q105 -15 116 5L131 45Q133 63 115 62Q98 62 89 32L77 21Q27 23 -35 15',b,k,3.5)
    path('M-29 -23Q23 -27 75 -16L99 -12L118 13L96 -2L74 -6L66 -1L64 -6Q23 -16 -29 -10Z',i===0?w:a)
    path('M34 6Q56 7 78 3L71 10L97 20L114 54L97 41L86 22L56 19Z',k)
    line('M27 -16L31 -3M34 -17L38 -9M82 -11L78 -2',s,2)
    hatch(finger,-12,-27,144,76,-.31,4,'#03060a59')
    end()
  }
  go(-56,-10,-.21+.16*sin(1.6*t))
  path('M-46 7Q-7 -14 -9 -69Q-9 -114 42 -145Q59 -155 72 -140Q85 -121 48 -92Q36 -76 38 -54Q49 -19 26 18L-15 48',s,k,4)
  path('M-41 1Q-14 -20 -8 -74Q-3 -118 49 -146L65 -142L40 -123L17 -93L0 -44L2 -33Z',a)
  path('M-20 43L17 -12L29 -67L43 -97L63 -102L45 -79L45 -39L54 5L93 29Z',k)
  line('M4 -85L19 -78M9 -90L25 -83M45 -127Q59 -144 70 -132',m,2)
  end();end()
}
function reach(t){
  let p=1-exp(-.51*t),u=.9+.31*p+.027*sin(t*1.7)
  let x=776-77*p+15*sin(t*1.48),y=303+81*p+6*sin(t*2.1),r=-.2+.12*p+.035*sin(t)
  go(x,y,r,u)
  let body=path('M-73 37Q-167 48 -219 80Q-275 102 -308 264L-158 331L-119 293L-102 794H500L447 394L568 356Q471 87 351 74L111 2Z',grad(-135,178,352,36,a,w,m),k,6)
  path('M-118 83L-87 160L-121 232L-93 213L-38 238L-113 261L-43 285L-115 299L-134 616L-196 296L-240 263L-157 263L-197 214L-119 242Z',s)
  path('M-161 51L-247 100L-256 178L-214 134L-255 230L-213 182L-168 151L-186 94Z',w)
  path('M-94 59L50 232L207 65L297 89L285 40L94 1Z',s)
  path('M214 109Q238 257 438 352L373 223L487 319L374 136L403 154L349 86Z',s)
  path('M216 49L357 123L407 171L351 84Z',w)
  hatch(body,-290,19,817,605,.24,5,'#03060a59')
  path('M-84 32Q-29 169 51 200L111 18Z',k)
  path('M-82 49L-14 163L-97 196L-114 62Z',a,k,5)
  path('M50 187L116 -13L181 38L182 203L120 153Z',w,k,5)
  line('M50 187Q76 348 159 615M74 177Q91 338 187 587M-288 240L-155 305M168 238L336 202L352 321L288 365L215 365Z',s,4)
  for(let y of [249,382,511]){
    oval(4+y*.23,y,10,11,b)
    oval(6+y*.23,y-2,7,8,a)
  }
  path('M416 385L624 792L725 766L559 351Z',b,k,6)
  go(0,0,-.08+.23*sin(.96*t+.6))
  head(t)
  end();end()
  const pt=(h,j)=>`${x+u*(h*cos(r)-j*sin(r))} ${y+u*(h*sin(r)+j*cos(r))}`
  let arm=path(`M${pt(-297,269)}Q${333-44*p} ${768+99*p} ${465-42*p} ${813+70*p}Q528 ${836+89*p} ${628+79*p} ${750+17*p}L${593+58*p} 666L${pt(-180,322)}Z`,grad(445,596,437,849,m,s,k),k,6)
  hatch(arm,305,488,404,416,-.47,5,'#03060aaa')
  hand(t,p)
  path('M-30 555Q180 622 335 844Q446 922 673 927Q1266 921 1550 641V1055H-40Z',k)
}
export function paint(ctx,id,t){
  c=ctx
  if(id!==scene){
    plate=new Surface(1800,1200)
    c=plate.getContext('2d')
    c.scale(1.2,1.2)
    seed=120
    if(id===9)lane()
    if(id===8)shirt()
    if(id===7)porch()
    c=ctx
    scene=id
  }
  c.drawImage(plate,0,0,1500,1000)
  seed=759
  if(id===9)walk(t)
  if(id===8)sleep(t)
  if(id===7)reach(t)
}
