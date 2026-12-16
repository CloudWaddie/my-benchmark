const P='#ede9da', K='#101112', O='#ff4b16', G='#aaa99f'
const {sin,cos,PI,floor,abs,min,max,pow}=Math
const seed=n=>{let v=sin(n*47.43+3.2)*14363.47;return v-floor(v)}
const mix=(a,b,k)=>a+(b-a)*k
function ease(a,b,t){let k=max(0,min(1,(t-a)/(b-a)));return k*k*(3-2*k)}
const outlines=new Map()
let c,atlas,stored
function path(d){
  if(!outlines.has(d))outlines.set(d,new Path2D(d))
  return outlines.get(d)
}
function art(d,f=K,s,w=1){
  let a=typeof d==='string'?path(d):d
  if(f){c.fillStyle=f;c.fill(a)}
  if(s){c.lineWidth=w;c.strokeStyle=s;c.stroke(a)}
}
function line(d,s=K,w=1){art(d,null,s,w)}
function box(x,y,w,h,f=K){c.fillStyle=f;c.fillRect(x,y,w,h)}
function oval(x,y,w,h,f=K,s,l=1){
  let a=new Path2D();a.ellipse(x,y,w,h,0,0,PI*2);art(a,f,s,l)
}
function poly(pts,f=K,s,w){
  let a=new Path2D();a.moveTo(pts[0],pts[1])
  for(let i=2;i<pts.length;i+=2)a.lineTo(pts[i],pts[i+1])
  art(a,f,s,w)
}
function rule(x,y,u,v,f=K,w=1){poly([x,y,u,v],null,f,w)}
function at(x,y,s=1,r=0,sy=s){c.save();c.translate(x,y);c.rotate(r);c.scale(s,sy)}
function end(){c.restore()}
function code(x,y,w,h,f=K,n=0){
  const a=new Path2D()
  for(let i=0,j=1;i<65;j++){
    const b=seed(j+n)<.3?2.3:seed(j*19+n)*1.3+.34
    a.rect(x+i*w/65,y,b*w/65,h)
    i+=b+.5+seed(j*13)*1.9
  }
  art(a,f)
}
function cuts(x,y,w,h,n,tilt=0,f=K,l=.8){
  const a=new Path2D()
  for(let i=0;i<n;i++){
    let v=y+i*h/n
    a.moveTo(x,v);a.lineTo(x+w,v+tilt)
  }
  line(a,f,l)
}
function sleeve(i){
  let f=[K,P,O,P,K,K,P,O][i],g=f===P?K:P
  art('M-98 -117 Q0 -141 98 -117 L98 107 Q95 126 0 128 Q-96 126 -98 107Z',f,K,3)
  c.save();c.clip(path('M-97 -112H97V105Q0 132 -97 105Z'))
  if(i===0||i===2||i===5){
    for(let j=0;j<4;j++)oval(25,-6,96-j*19,102-j*20,j%2?f:g)
    box(-100,-112,64,220,f)
    box(-43,-112,12,222,g)
    if(i===2)box(-98,-8,194,16,K)
    if(i===5)code(-90,-110,50,220,g)
  }else if(i===1||i===7){
    box(-98,-110,69,220,g)
    oval(-27,-3,99,100,g)
    oval(-12,-3,50,51,f)
    box(-102,-89,18,181,f)
    code(77,-104,21,220,g)
  }else if(i===3){
    for(let j=-3;j<=3;j++)poly([-110,61*j,110,61*j-121,110,61*j-93,-110,61*j+28],K)
  }else{
    for(let j=0;j<4;j++)oval(-60+j*52,10,23,99,g)
    box(-100,-46,200,44,f)
    code(-90,-39,176,30,g)
  }
  box(-99,-120,13,240,K)
  for(let j=0;j<22;j++){
    let x=95-j*j*.095
    box(x,-120,1.4,245,K)
    box(-x,-120,.7,235,P)
  }
  c.globalAlpha=.48
  for(let j=0;j<20;j++)box(38+j*1.5,-120,.69,241,P)
  end()
  for(let j of [-1,1]){
    let d=j<0?'M-100 -117 Q0 -94 100 -117':'M-100 108 Q0 139 100 108'
    line(d,K,11);line(d,P,5);line(d,K,2)
  }
  oval(0,-118,99,12,P,K,3);oval(0,-118,90,8,K);oval(0,-116,84,6,P)
}
function cache(id,w,h,draw){
  if(stored===id)return
  if(atlas)release()
  atlas=typeof OffscreenCanvas!=='undefined'?new OffscreenCanvas(w,h):document.createElement('canvas')
  atlas.width=w;atlas.height=h
  const old=c;c=atlas.getContext('2d')
  c.lineJoin='round'
  draw()
  stored=id
  c=old
}
function can(i,x,y,w,h){
  c.drawImage(atlas,i*224+6,6,212,276,x-w*.53,y-h*1.038,w*1.06,h*1.09)
}
function aisle(t,p){
  cache(23,1792,288,()=>{for(let i=0;i<8;i++){at(i*224+112,144);sleeve(i);end()}})
  const fall=ease(3,8,t), peak=ease(6,12,t),h=412+35*sin(.85*t)+90*fall
  const scroll=2.3*t+.13*t*t+sin(t)*.4
  const bend=sin(t*.84)*88+sin(t*.38)*58
  const x0=800+bend,y0=h
  at(800,500,1+p*.008)
  c.translate(-800,-500)
  for(let i=-17;i<=17;i++)rule(x0,y0,800+i*182,1200,i%3?G:K,i%3?.8:2)
  for(let i=0;i<35;i++){
    let z=(i+35-scroll%35)%35+.05
    let y=h+960/z
    if(y>1150)continue
    box(-100,y,1800,3/z)
    let k=1-fall
    if(k>0){
      let w=820/z,y=h-1060/z
      poly([x0-w,y,x0+w,y,x0+w*1.11,y-92/z,x0-w*1.11,y-92/z],K)
      box(x0-w*.9,y-70/z,w*1.8,54/z,P)
    }
  }
  for(let i=-4;i<=4;i++)rule(x0,y0,800+285*i,-140,K,i%2?2:6)
  for(let i=0;i<2;i++){
    const s=i?1:-1
    for(let j=0;j<8;j++)rule(x0,h,800+s*(330+j*28),-110,P,2)
  }
  const sweep=scroll%1
  const van=(s,z)=>800+bend*(1-1.2/z)+s*(820+fall*165*sin(.92*z+t))/z
  c.imageSmoothingEnabled=false
  for(let j=20;j>=0;j--){
    const z=j+1-sweep, id=j+floor(scroll),distance=1450/z
    if(z<.075)continue
    for(let s of [-1,1]){
      const u=van(s,z),v=van(s,z+1)
      const w=distance*(.47+.38*peak)
      const n=id*3+s*43
      const ridge=1.9+1.85*cos(id*.66+s+.16*t)+1.2*sin(id*1.43+.31*t)
      const base=h+distance*(.64+.11*fall*sin(t+s*3+id))
      for(let row=0;row<6;row++){
        const y=base-row*distance*.346
        const low=h+(y-h)*z/(z+1)
        if(peak<1){
          const offset=peak*1700
          poly([u+s*offset,y,v+s*offset,low,v+s*(offset+w),low,v+s*(w+offset),y+distance*.04,u+s*offset,y+distance*.04],K)
          rule(u+s*offset,y+distance*.01,v+s*offset,low+distance*.01,row===2?O:P,9/z)
        }
        const rise=ease(2.2+row*.47,7.4+row*.52,t)
        const step=abs(row-ridge)
        const shrink=1-peak*ease(ridge+1.2,ridge+2.3,row)
        const bw=mix(distance*.261,w,rise)*shrink,bh=mix(distance*.297,w*1.23,rise)*shrink
        const x=mix(u+s*distance*.15,u+s*bw*(step*.29+.18)-s*distance*.21*peak+s*distance*.52*ease(1.22,.08,z),rise)
        const by=mix(y,base-row*w*1.17+distance*.37*peak,rise)
        if(by<-110||by-bh>1160||bw<2||x+bw<-100||x-bw>1700)continue
        let a=floor(seed(n+row*7)*7)
        if(a===2&&row!==2)a=4
        if((id+2*s)%9===0&&row===1)a=7
        if(x+bw*.53<-36||x-bw*.53>1636)continue
        can(a,x,by,bw,bh)
      }
    }
  }
  for(let j=70;j>0;j--){
    let f=j/70,g=(j-1)/70
    const y=h+670*f*f,b=h+670*g*g
    const strip=a=>x0+(800-x0)*a+sin(a*7+t*1.8)*a*(68+peak*158)
    const x=strip(f),v=strip(g)
    poly([v-82*g*g,b,x-82*f*f,y+1,x+82*f*f,y+1,v+82*g*g,b],P)
    rule(x-82*f*f,y,v-82*g*g,b,O,1+f*5)
    if(seed((j+floor(scroll*8))%20)<.57)rule(x-54*f*f,y,x+76*f*f,y,K,f*f*12)
  }
  end()
}
function basket(x,y,s){
  at(x,y,s,.2)
  art('M-13 -8H13L12 9H-12Z',P,K,2)
  for(let j=-8;j<=8;j+=4)box(j,-6,1,13)
  line('M-12 -2L1 3L12 -2',K,2)
  end()
}
function crown(x,y,k,r,i,hero=false){
  at(x,y,k,r)
  let coat=hero?O:i%4?K:P,edge=hero?O:K,lapel=coat===K?P:K
  if(i%3===1&&!hero)basket(22,0,.9)
  art('M-22 -9Q-19 -19 -9 -11L0 -13Q16 -17 22 -9L25 7Q24 11 19 10L15 6Q10 17 -9 14L-16 8L-21 11L-25 8Z',coat,edge,1.6)
  line('M-17 6L-15 -5M16 5L16 -3M-12 1Q0 17 13 0',lapel,1)
  if(i%5===2&&!hero)cuts(-13,5,23,8,5,-2,lapel,.8)
  art('M-8 -5Q-10 -12 -5 -16L-1 -17L0 -20L3 -17Q8 -17 9 -6Q10 6 0 7Q-9 7 -8 -5Z',hero?P:i%4===2?P:K,hero?O:i%4===2?K:lapel,1.35)
  if(hero&&!i)line('M-7 -8Q-9 3 0 3Q9 3 7 -8',K,2)
  if(i%6===3)oval(-2,6,5,6,K,P,1)
  if(i%4===1)line('M-8 -7Q-8 -15 1 -15',hero?O:P,1.4)
  end()
}
function counter(x,i,t){
  at(x,0)
  art('M-44 97H18L39 152V243H-32V178L-44 150Z',P,K,2)
  box(-39,102,52,39)
  cuts(-34,110,40,27,6,0,P,1)
  box(-12,146,34,12)
  box(-26,166,59,70)
  for(let j=0;j<4;j++)box(-24,167+(j*16+t*19)%64,55,.85,G)
  code(-19,188+9*sin(i+t),44,22,P,i)
  crown(-61,159,.8,PI/2,11+i)
  rule(-80,263,-80,730,G,.9)
  for(let j=0;j<6;j++)box(47,103+j*18,j===5?20:9,1.1)
  end()
}
function plan(t,p){
  let travel=ease(.6,10.6,t), arrive=ease(9.4,12.5,t)
  let x=-690*(1-travel)+12*sin(3*t)*sin(travel*PI), y=327+311*ease(3,8.65,t)+84*ease(7.5,10,t)-70*arrive
  let z=1.26-.43*sin(travel*PI)+.69*ease(10.8,14,t)
  let head=mix(390,640,ease(2.8,9,t))-113*ease(11.6,14,t)
  at(800,head,z,.033*sin(.51*t))
  c.translate(-x,-y)
  for(let j=-11;j<10;j++){
    box(j*88,-200,1,1800,'#d3d0c3')
    box(-2000,88*j,4000,.8,'#d3d0c3')
  }
  for(let j=0;j<3;j++){
    rule(-1900,67-j*11,1500,67-j*11,K,j?1.4:6)
    rule(-1900,845+j*13,1500,845+j*13,K,j?1:3)
  }
  for(let j=-13;j<=8;j++){
    const u=j*168,n=[4,1,5,2,4,0,2,3,1,9,3,5,2,1,4][j+9]??4
    if(abs(x-u)>1000/z+90)continue
    counter(u,j+15,t)
    for(let a=0;a<n;a++){
      const id=(j+15)*19+a,cycle=(t*1.15-a*.19+j*17+45)%4
      const advance=11*(ease(0,.6,cycle)-ease(1,4,cycle))
      const yy=275+a*41-advance,xx=u+seed(id)*20-10
      crown(xx+sin(1.4*t+id)*2,yy,.84+seed(11*id)*.25,.38*sin(id+.58*t),id)
    }
    code(u-62,874,116,31,K,j+102)
    for(let a=0;a<4;a++)crown(u+a*42-74+(t*59)%168,937+15*sin(t+8*a),.85,.24*sin(j+a)+1.58,70+a)
    crown(u-(t*85)%168,15+6*sin(t*4),.9,-1.48,55)
  }
  const trail=new Path2D()
  for(let j=0;j<=t;j+=.08){
    const k=ease(.6,10.6,j)
    trail.lineTo(-690*(1-k)+12*sin(3*j)*sin(k*PI),327+311*ease(3,8.65,j)+84*ease(7.5,10,j)-70*ease(9.4,12.5,j))
  }
  c.setLineDash([5,5]);line(trail,O,3.3);c.setLineDash([])
  const r=1.41*(1-ease(8.7,11.9,t))+.25*sin(2.1*t)*sin(travel*PI)
  at(x,y,1,r)
  for(let j of [-1,1]){
    const b=sin(8*t+j)*(1-arrive)
    crown(j*(27.6+1.4*sin(t)),b*3+j*2,1.1+.055*j,b*.12-j*.18*arrive,j===1?1:0,true)
  }
  end()
  end()
}
function procession(id,x,y,size,tilt,phase){
  const dark=id%4!==1
  const f=dark?K:P,b=dark?P:K
  at(x,y,size,tilt)
  const width=.79+seed(id*23)*.47
  at(0,0,width,0,1)
  art('M-30 -48L-22 -10Q-49 3 -68 9Q-101 18 -108 63L-132 299L-106 313L-107 410H89L72 229L86 207Q77 129 79 110Q90 93 72 54L62 30Q51 8 17 -7L16 -44Z',f,K,2)
  if(id%5===0){
    c.save();c.clip(path('M-22 -9Q-98 -4 -107 51L-131 319H88L82 100L66 28L16 -6Z'))
    cuts(-141,19,240,296,46,-51,b,id%2?2:4)
    end()
  }
  line('M-37 -4L21 16L29 2M-65 12Q-41 14 -31 92L-34 176L-17 253M51 50L61 110L52 169',b,2)
  if(id%3===0){
    line('M-56 9Q-102 83 -109 252',b,12)
    line('M-56 9Q-102 83 -109 252',f,7)
  }
  end()
  at(-4,-34,1,.14*sin(phase)+.08)
  art('M-33 12Q-34 -6 -42 -26C-54 -75 2 -91 26 -65Q38 -52 35 -39L45 -21L36 -19L38 -14L35 -12L37 -9L33 -6Q37 5 27 6L14 7L11 23L-26 22Z',f,K,2)
  switch(id%6){
    case 0:
      art('M-44 -17Q-58 -28 -47 -39Q-62 -56 -41 -67Q-37 -91 -15 -83Q5 -96 13 -82Q35 -86 37 -63L30 -49L8 -54Q5 -22 -20 -19L-28 5L-41 -2Z')
      oval(-51,-26,21,22);line('M-42 -49Q-50 -65 -28 -72M-46 -42Q-53 -28 -40 -23',P,1.6)
      break
    case 1:
      art('M-44 -24Q-57 -54 -34 -67L-31 -80L14 -85L27 -76L34 -58L66 -47Q70 -42 35 -44L20 -50L-6 -43L-21 0L-39 2Z')
      line('M-42 -48L31 -56',P,3)
      break
    case 2:
      art('M-55 16Q-58 -45 -41 -66Q-9 -103 25 -74Q46 -65 43 -40L29 -38L22 -57L18 -36L5 -18L10 16Z')
      line('M-43 5Q-52 -73 -15 -76M-37 -10Q-45 -45 -29 -60',P,1.1)
      break
    case 3:
      art('M-42 -32Q-58 -73 -34 -74L-39 -87L-20 -83L-20 -93L-9 -87L11 -91Q45 -81 39 -64L33 -52L0 -57L-8 -36L-32 -10Z',P,K,2.2)
      cuts(-32,-72,57,16,6,-6)
      break
    case 4:
      art('M-44 5Q-48 -23 -48 -39Q-55 -71 -20 -79L-39 -86L-30 -91Q1 -81 19 -85L38 -61L23 -57L5 -49L-18 -14Z')
      oval(-36,-78,20,18)
      break
    default:
      art('M-52 -59Q-48 -88 -7 -86Q27 -91 37 -56L48 -50L41 -37L-52 -28L-55 -45Z')
      line('M-50 -43L38 -53M-45 -38L34 -47',P,1.6)
  }
  if(id%2===0)line('M1 -35L44 -37L40 -22L29 -25L24 -35',b,2)
  line('M-6 -30C-23 -46 -22 -10 -9 -11',b,1.8)
  end();end()
}
const head='M-60 -1L-54 -59Q-73 -90 -71 -153C-70 -206 -41 -223 10 -222C64 -221 78 -178 72 -134L69 -93Q67 -69 53 -53L57 1Z'
function ear(x,y,s){
  at(x,y,s,0,1)
  art('M0 -14C5 -29 17 -28 16 -10L12 5Q14 20 4 20Q-2 20 -2 8',P,K,2.2)
  art('M3 -8Q11 -27 12 -13Q12 -5 7 -1L8 5L3 10Q7 2 2 0L8 -11L10 -17Z')
  line('M11 -2L8 13',K,.8)
  end()
}
function face(k,full){
  at(55,-121,.18+.9*k,0,1)
  art('M-11 -73Q17 -76 24 -42L23 -24L27 -19L23 -9L38 16Q40 20 29 21L26 24L28 30L24 33L27 36L24 42Q29 56 17 60L-2 63L-23 95L-42 36Z',P)
  line('M-11 -73Q17 -76 24 -42L23 -24L27 -19L23 -9L38 16Q40 20 29 21L26 24L28 30L24 33L27 36L24 42Q29 56 17 60L-2 63L-23 95',K,2.5)
  art('M18 -14L26 -17L22 -11L11 -8L-4 -9L16 -10Z M13 -5L24 -7L19 1Z M30 20L19 18L23 21Z M13 31L27 29L21 33Z')
  line('M-5 -4L14 0M7 4L19 4M12 14L3 31L5 38M3 44L14 53M20 -32L6 -30M20 -25L-4 -22M8 1L14 8M4 -2L-12 -3',K,1.2)
  if(full)line('M-29 -12L31 -14L30 -3Q30 11 20 11Q12 11 10 -12',K,2.6)
  end()
}
function curl(x,y,w,r,s=1){
  at(x,y,s*w/64,r,w/66)
  art('M-36 9Q-30 -22 -3 -15Q27 -4 33 -19Q30 3 7 3C-11 1 -23 -8 -36 9',P)
  art('M-36 9Q-30 -21 -3 -12Q27 0 33 -19Q23 -6 5 -12Q-34 -26 -36 9M-27 4C-5 -19 8 12 33 -10C14 15 -11 -12 -27 4M-20 5Q-12 -2 6 4Q21 9 32 0Q25 11 7 7Q-13 1 -20 5')
  end()
}
function hairTom(k){
  at(-14*k,-119)
  art('M-64 40Q-90 34 -84 12Q-101 3 -81 -22C-97 -35 -79 -54 -78 -55Q-89 -82 -59 -87Q-62 -108 -35 -103Q-20 -124 4 -114Q18 -126 35 -107C58 -115 66 -91 67 -91C91 -86 80 -64 82 -61Q100 -49 83 -27Q87 -11 67 2Q59 12 61 29Q53 46 36 45Q25 54 14 48Q-1 61 -20 50Q-39 54 -44 44Z',P,K,3)
  curl(-23,-88,72,-.26,-1);curl(39,-78,69,.46)
  curl(-64,-55,41,-.94,-1);curl(-18,-56,88,-.28)
  curl(54,-39,70,-.9)
  curl(-47,-26,73,.3,-1);curl(9,-22,73,-.38)
  curl(-56,10,68,.82,-1);curl(8,18,94,-.13)
  curl(-13,37,66,.15,-1);curl(56,-3,58,-.96)
  art('M-76 25L-59 36L-44 32Q-21 56 -10 39L-13 51L-2 49L2 43L26 40L36 28L30 43L53 30Q30 63 10 57L-13 59Q-49 50 -76 25')
  line('M-75 -75Q-72 -109 -33 -103M-85 -14Q-104 -40 -74 -58M16 -110Q66 -121 65 -78M-82 26Q-89 37 -61 47M-7 -109Q-45 -132 -55 -95',K,1.3)
  end()
}
function hairHarold(k){
  at(-13*k,-119)
  art('M-68 -57C-78 -25 -36 -37 -16 -23Q20 -13 40 -29Q64 -36 64 -64L69 -53L72 -27Q58 -12 51 21L39 37Q18 35 14 42L6 37L-18 36L-27 43L-44 37L-54 42L-63 25L-74 -17Z',P)
  line('M-73 3L-76 -41L-72 -33L-71 -52M-65 5Q-60 37 -38 41Q0 53 49 33L54 28M53 8L61 -31L69 -45',K,2)
  const a=new Path2D()
  for(let j=0;j<85;j++){
    const x=j*1.47-62,q=abs(x)/63,y=35-21*q**3
    const l=3+seed(j)*17
    a.moveTo(x,y-l);a.quadraticCurveTo(x*.98,y,x*.89-4,y+3+seed(j*32)*7)
    if(q>.48||seed(j*38)<.18){
      a.moveTo(x,-4-44*q**4-seed(j)*15)
      a.quadraticCurveTo(x*1.12+5,-9-14*q*q,x*.94,9-14*q*q+seed(j*37)*16)
    }
  }
  line(a,K,.89)
  line('M-68 -34Q-57 -87 -12 -93M-69 -37Q-59 -103 3 -106M-56 -72Q-32 -110 23 -99M32 -92Q58 -84 65 -54',K,.9)
  end()
}
function elder(t,x,y,full,k,step){
  const flip=full?-1:1
  const breath=sin(1.6*t+(full?1.4:0))
  at(x,y,flip,.011*breath+.02*step,1)
  if(full){
    art('M-174 526Q-189 185 -158 60Q-151 34 -134 28L-81 8L-64 -21L58 -17L89 14L146 42Q162 47 173 85L198 523Z',P,K,4)
    art('M-166 84Q-151 45 -135 55L-147 53Q-170 85 -148 140L-139 185L-153 259L-149 170ZM113 55Q137 66 133 144L127 193L136 230L123 211Q120 132 113 55M67 337L127 242L108 277L114 278Z')
    line('M-129 56Q-113 109 -124 208L-118 288L-127 383M-127 52Q-101 121 -119 195M-117 133Q-4 143 124 127M-117 139Q-4 149 124 133M-16 143L-9 205L-6 165M-140 47Q-98 29 -83 25',K,1.8)
    cuts(-119,140,43,67,16,-3,G,1.1)
    line('M-81 217L-116 189L-100 244M123 237L10 308L78 272L19 324M-154 259L-127 230L-169 290',K,1.5)
  }else{
    art('M-209 566Q-193 365 -192 168Q-181 53 -149 42L-87 15L-66 -16L57 -27L75 6L146 38Q168 57 172 164L180 556Z',K,P,2.6)
    art('M-187 389L-157 222L-171 163L-151 192L-160 105L-146 193L-157 247ZM-158 76Q-146 39 -130 54Q-143 44 -158 76M114 60Q154 44 162 136Q148 45 114 60M-118 60L-73 42L-102 49Z',P)
    line('M-133 57Q-101 88 -121 204L-111 285M-130 55Q-97 82 -114 162M-5 37L-7 96L-2 176L-4 445M112 78L126 186L118 212L132 301M-174 333L-136 292L-173 351',G,1.2)
    cuts(-112,59,77,56,20,-19,G,.65)
    cuts(-179,292,28,84,26,-46,P,.5)
  }
  at(4+10*k,15+breath*1.8,full?1.035:1,.04*step+.079*k,1)
  art(head,P,K,3.4)
  c.save();c.clip(path(head))
  cuts(-80,-145,67,149,42,12,K,1.1)
  cuts(-73,-118,32,141,48,17,K,2.2)
  cuts(-65,-94,141,58,24,-17,K,1)
  art('M-66 -111L53 -88L37 -65L4 -52L-28 -55L-59 -28Z')
  line('M-40 -38Q-20 -27 39 -38M-36 -32Q-12 -22 28 -32M27 -42L53 -59',K,1.8)
  end()
  if(k>.03)face(k,full)
  ear(-67,-107,-1)
  if(full)hairTom(k)
  else hairHarold(k)
  ear(62-36*k,-103,1)
  end()
  if(full){
    art('M-86 -20Q-35 -42 61 -28L86 -8L85 28L48 50L-84 20L-94 -3Z',O,K,1.8)
    art('M-88 -12L-17 -23L-64 -12L-32 -14L-76 -5ZM14 6L69 -11L82 -2L67 -6Z')
    art('M-92 -8Q-2 16 79 -2L104 41Q62 53 8 49Q-63 54 -109 39Z',P,K,3.1)
    line('M-104 34Q-18 54 100 37M-84 2L-44 9',K,1.4)
    at(79,-8,1,.026*sin(t*2.35)+.05*step)
    art('M-4 10Q9 42 5 64Q22 101 14 143L35 133L32 77L22 26L16 6Z',O)
    for(let i=0;i<11;i++)rule(15+i*1.9,141-i,13+i*1.9,148-i+seed(i)*7,O,1.7)
    line('M10 34L24 95L22 117M15 139L34 128',K,1.3)
    end()
  }else{
    art('M-67 -17Q2 -40 70 -24L88 12L99 42Q-1 26 -101 48L-86 16Z',K,P,2.3)
    line('M-78 12L-63 -10Q-21 -25 51 -23M-93 40Q-56 30 2 30L83 35',G,1.4)
    cuts(-74,9,37,22,8,-17,P,.9)
  }
  end()
}
function queue(t,p){
  cache(25,8*288,3*570,()=>{
    for(let i=0;i<24;i++)procession(i+1,i%8*288+163,floor(i/8)*570+145,1,0,i)
  })
  const march=v=>ease(1,2,v)+ease(4.2,5.5,v)+ease(9.8,10.9,v)+ease(14.4,16.2,v)
  const zoom=.977+.14*ease(.1,9.5,t)+.076*ease(11.2,18,t)
  at(800,450,zoom)
  c.translate(-800,-450)
  for(let j=-4;j<6;j++){
    const x=837+j*289-29*march(t+.5)-6*t
    poly([x,180,x+17,180,x+359,-159,x+262,-159])
    rule(x+26,178,x+380,-158,K,2)
    rule(x+81,171,x+655,-142,G,1.4)
    box(x-12,207,148,8);code(x,218,110,24,K,12+j)
    rule(x,182,x,209)
    rule(x-48,218,x-48,480,K,5)
  }
  for(let j=0;j<3;j++)box(-190,259+j*9,2070,j===0?3:1)
  for(let row=0;row<3;row++){
    const s=[.47,.79,1.39][row]
    for(let j=0;j<26;j++){
      const id=row*30+j+1
      const v=t-.16*j+row*.89,walk=march(v)
      const x=800+(j-11)*162*s+(walk-2)*s*91-58*march(t)+row*41+51*sin(id)
      if(x<-320||x>1910)continue
      const y=327+row*79+seed(id)*88*s+sin(t+id)*4+sin(walk*PI*2)*6
      const n=(id*7+floor(id/12))%24
      const size=s*(.86+.23*seed(67*id))
      at(x+size*(sin(.88*t+id)*4+7*sin(walk*PI*2)),y,size)
      c.imageSmoothingEnabled=false
      const depth=min(570,148+(470+560/zoom-y)/size)
      c.drawImage(atlas,n%8*288,floor(n/8)*570,288,depth,-163,-145,288,depth)
      end()
    }
  }
  for(let j of [0,1]){
    const v=t-j*.16,walk=march(v)
    const turn=j?ease(6.8,8.35,t)-ease(11.1,12.5,t):ease(5.7,7.3,t)-ease(9.7,11.24,t)
    const step=sin(walk*PI*2)
    elder(t,670+j*258+5*sin(.89*t+j)+8*step+4*(walk-2),453+j*65+6*sin(.77*t+j)-step*4,j,turn,step)
  }
  end()
}
function wine(){
  art('M-24 -223Q-31 -230 -25 -243H26Q31 -236 24 -223L24 -112C25 -73 72 -75 72 -11L72 214Q70 231 4 231Q-71 231 -72 214V-11C-72 -75 -25 -73 -24 -112Z')
  art('M-18 -210H-11L-13 -99Q-13 -80 -41 -63L-56 -38L-48 -62Q-19 -86 -18 -110Z M-62 -23L-54 -38V187L-58 184Z M-65 205Q-1 234 56 211Q1 228 -65 205',P)
  box(-25,-234,50,7,O)
  cuts(13,-199,9,83,25,0,P,.88)
  art('M-70 -11Q-4 5 70 -11V145Q10 160 -70 145Z',P)
  art('M-13 -4H27Q40 28 67 54L66 86Q13 90 -1 124L-30 123Q-36 71 -68 69L-68 33Q-18 36 -13 -4')
  oval(-3,54,26,32,P)
  oval(-3,54,17,22,K)
  code(-49,130,88,15)
  for(let j=0;j<14;j++)box(45+1.85*j,-8,1.15,155)
  line('M-62 165Q0 178 62 165M-52 193Q-1 209 43 198',P,1.4)
}
function tin(){
  art('M-99 -45L99 -45L99 48Q2 81 -99 48Z',P,K,3)
  oval(0,-48,99,21,P,K,4)
  oval(0,-47,90,16,P,K,1.7)
  oval(22,-47,29,10)
  oval(27,-47,17,6,P)
  line('M-91 43Q0 74 91 43M-98 -36Q0 -6 98 -36',K,2.5)
  art('M-89 -30L-49 -23L-49 51L-89 42Z')
  for(let i=0;i<7;i++)box(-79+i*4,-23+i,1.7,60,P)
  code(57,-20,35,65)
  art('M-35 16L-42 -19L-12 -5Q0 -10 10 -6L42 -21L36 16Q38 46 4 49Q-30 48 -35 16Z')
  art('M-24 13Q-12 11 -7 20Q-21 25 -24 13M22 13Q13 11 7 20Q23 25 22 13M-6 28H5L0 33Z',P)
  for(let j=-1;j<=1;j++)for(let s of [-1,1])rule(s*13,33+3*j,s*49,36+11*j,P,1.45)
}
function candle(t,j,k){
  at(0,0,1,(j-1)*.052)
  box(-8,-70,16,140,P)
  for(let i=0;i<9;i++)poly([-8,-64+i*15,8,-70+i*15,8,-64+i*15,-8,-58+i*15],O)
  line('M-8 70V-70H8V70ZM0 -71L-2 -86',K,2.3)
  if(k>0){
    at(0,-82,k*(1+.13*sin(t*6+j)),.16*sin(t*7+j),k*(1+.1*cos(t*9-j)))
    art('M0 1C-25 -8 0 -29 3 -43C4 -23 24 -7 0 1',O)
    art('M-1 -1Q-8 -5 0 -18Q6 -9 -1 -1',P)
    end()
  }
  end()
}
function cake(){
  oval(0,74,168,36,P,K,3.5)
  oval(0,69,156,33)
  art('M-133 -46H133V66Q126 92 0 92Q-129 92 -133 66Z',P,K,3)
  art('M-132 -24Q-121 5 0 5Q121 5 132 -24V-5Q117 21 0 21Q-121 21 -132 -5Z')
  art('M-132 26Q-121 52 0 52Q121 52 132 26V44Q117 68 0 68Q-121 68 -132 44Z')
  for(let j=0;j<2;j++){
    at(0,46*j)
    line('M-130 6Q-117 31 0 31Q114 31 130 6',K,1.4)
    end()
  }
  for(let j=0;j<25;j++){
    const x=129-j*j*.11
    box(x,-32,1.24,101)
    box(-x,-34,.85,105)
  }
  oval(0,-53,134,30,P,K,3.4)
  oval(0,-53,115,21,P,K,1.3)
  for(let j=0;j<22;j++){
    let a=j*2*PI/22
    at(121*cos(a),-55+28*sin(a),.85+.15*sin(a))
    art('M-14 3Q-21 -6 -8 -9Q-14 -14 5 -21Q2 -15 12 -12Q24 -9 14 4Q1 10 -14 3Z',P,K,2)
    art('M-9 4Q-15 0 -4 -7Q-9 -11 4 -18Q0 -12 6 -9Q7 -4 1 -4Q-13 -2 -9 4')
    end()
  }
  for(let j=-2;j<=2;j++){
    at(j*51,-87+abs(j)*4)
    oval(0,0,11,12,O)
    rule(-3,-5,-7,-4,P,3)
    end()
  }
}
function flower(j){
  for(let a=0;a<10;a++){
    at(0,0,.8+seed(a+j)*.42,a*.628+j)
    art('M-2 1C-13 -20 -11 -38 -4 -35Q3 -44 8 -35Q15 -28 1 1Z',j%3===0?K:P,K,1.6)
    line('M0 -8L-3 -31M3 -12L3 -22',j%3===0?P:K,1.13)
    end()
  }
  oval(0,0,12,12,j%3===0?P:K)
  for(let i=0;i<9;i++)oval(6*cos(i*5),7*sin(i*5),1.6,1.6,j%3===0?K:P)
}
function bouquet(t){
  art('M-124 -95L-19 164L29 147L118 -114L34 -75Z',P,K,2)
  for(let j=0;j<6;j++){
    at(0,67,1,.81*cos(j*3.75)+.04*sin(t+j))
    rule(0,90,1,-174,K,4)
    art('M1 -101Q-31 -138 -18 -191Q4 -156 1 -101M1 -96Q4 -139 38 -169Q35 -119 1 -96')
    end()
  }
  for(let j=0;j<6;j++){
    let x=[-60,5,94,-75,57,-3][j]+sin(t*1.3+j)*4,y=[-119,-162,-108,-68,-76,-98][j]
    rule(0,67,x,y,K,3)
    at(x,y,1.06+sin(j)*.25,t*.09+j)
    flower(j)
    end()
  }
  art('M-106 -53L25 149L104 -55L-17 -4L-46 -19Z',P,K,3)
  art('M-104 -51L-19 -6L29 115L-21 38Z')
  line('M-12 -7L42 80M12 -6L54 -27L17 6L31 39M65 -14L40 60',K,1.8)
  at(-15,58,1,-.18)
  box(-26,0,73,19,O)
  art('M0 7Q-79 -46 -70 -6Q-62 21 -2 13M2 7Q62 -63 68 -27Q78 3 2 16M4 14Q-60 37 -31 121L-51 106Q-73 31 4 14',O)
  line('M-10 8Q-59 -19 -60 -8Q-60 2 -10 8M15 5Q59 -35 55 -20Q52 -12 15 5',P,4)
  end()
  end()
}
function object(i,t,lift){
  if(i===0)wine()
  if(i===1)bouquet(t)
  if(i===2)tin()
  if(i===3)cake()
  if(i===4)for(let j=0;j<3;j++){
    at((j-1)*34,abs(j-1)*8)
    candle(t,j,ease(.56,.9,lift))
    end()
  }
}
function dinner(t,p){
  cache(26,5*240,360,()=>{
    for(let i=0;i<5;i++){
      at(120+240*i,180,.68)
      object(i,i,1)
      end()
    }
  })
  const move=389*(1-ease(.1,4.2,t))-56*ease(4,6.4,t)
  const lift=ease(3.2,9.5,t), burst=ease(8,15.8,t)
  at(800,630,1,-.047*(1-lift))
  const belt=659*ease(4.4,9,t)
  box(-950,-56+belt,1900,183)
  box(-950,-41+belt,1900,3,P)
  box(-950,106+belt,1900,2,P)
  for(let j=-8;j<12;j++){
    const x=j*150+move
    rule(x,-39+belt,x-50,104+belt,G,1.4)
    code(x,139+belt,128,27,K,j+8)
    box(x,188+belt,123,4)
    oval(x,207+belt,7,7,K)
  }
  rule(-900,belt+172,1011,belt+172,K,2)
  end()
  const start=[[412,401],[1046,475],[625,605],[828,565],[1210,618]]
  const dest=[[662,401],[972,351],[974,599],[774,611],[782,411]]
  for(let j=0;j<26;j++){
    const i=(j+3)%5,k=ease(7.2+j*.19,10.4+j*.21,t)
    if(!k)continue
    const r=264+floor(j/8)*235+32*sin(t+j),a=j*2.4+t*.24
    const x=800+cos(a)*r*k,y=472+sin(a)*r*k*.93
    if(x<0||x>1600||y<-100||y>1100)continue
    at(x,y,(.55+.11*sin(j))*k,a+PI/2+.4*sin(j))
    c.drawImage(atlas,240*i,0,240,360,-176,-264,352,528)
    end()
  }
  at(800,468,1-.07*lift-.015*burst,.06*lift*sin(.9*t))
  c.translate(-800,-468)
  for(let i of [0,1,3,4,2]){
    const k=ease(2.8+.35*i,8+.31*i,t)
    const x=mix(start[i][0]+move,dest[i][0],k)+k*(11*sin(t+i)+burst*(dest[i][0]-800)*.2)
    const y=mix(start[i][1],dest[i][1],k)+k*(12*sin(1.45*t+i)+burst*(dest[i][1]-477)*.29)-48*sin(k*PI)
    const a=mix(i===4?1.46:-.047,[-.25,.3,.18,-.075,-.04][i],k)+k*.065*sin(t*1.2+i)
    at(x,y,1-.06*k,a)
    object(i,t,k)
    end()
  }
  end()
}
export function paint(ctx,id,t,pulse=0){
  c=ctx
  c.save()
  box(0,0,1600,1000,P)
  c.lineJoin='round'
  if(id===23)aisle(t,pulse)
  if(id===24)plan(t,pulse)
  if(id===25)queue(t,pulse)
  if(id===26)dinner(t,pulse)
  end()
  c=null
}
export function release(){
  if(atlas){atlas.width=atlas.height=1;atlas=null}
  stored=null
  outlines.clear()
}
