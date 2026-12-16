import {Surface} from '../surface.js'
const K='#03060a', N='#0b111a', D='#233341', B='#536774', S='#99aab2', W='#eaf3f3', R='#9c252b', O='#ab914e'
const {sin,cos,pow,PI}=Math
let c,seed,plate,scene
paint.release=()=>{plate=scene=null}
const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const range=(a,b)=>a+(b-a)*r()
const smooth=x=>(x=Math.min(1,Math.max(0,x)),x*x*(3-2*x))
const rect=(f,x,y,w,h)=>{c.fillStyle=f;c.fillRect(x,y,w,h)}
function p(f,d,s,w=1){
  const path=new Path2D(d)
  if(f){c.fillStyle=f;c.fill(path)}
  if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke(path)}
}
function ell(f,x,y,a,b=a,rot=0){
  c.fillStyle=f;c.beginPath();c.ellipse(x,y,a,b,rot,0,PI*2);c.fill()
}
function line(f,w,x,y,X,Y){
  c.strokeStyle=f;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()
}
function at(x,y,rot,scale,fn){
  c.save();c.translate(x,y);c.rotate(rot);c.scale(scale,scale);fn();c.restore()
}
function grad(x,y,X,Y,...stops){
  let g=c.createLinearGradient(x,y,X,Y)
  stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s))
  return g
}
function glow(x,y,w,h,color){
  c.save();c.translate(x,y);c.scale(w,h)
  const g=c.createRadialGradient(0,0,0,0,0,1)
  g.addColorStop(0,color);g.addColorStop(1,'rgba(153,190,210,0)')
  rect(g,-1,-1,2,2);c.restore()
}
function blade(f,x,y,X,Y,bend,w){
  const a=(x+X)/2,b=(y+Y)/2+bend
  c.fillStyle=f;c.beginPath();c.moveTo(x,y)
  c.quadraticCurveTo(a,b-w,X,Y);c.quadraticCurveTo(a,b+w,x,y);c.fill()
}
function wood(f,x,y,w,h,n){
  for(let i=0;i<n;i++){
    let X=x+w*r(),Y=y+h*r()
    line(f,range(.4,2.4),X,Y,X+range(-3,3),Math.min(y+h,Y+range(10,105)))
  }
}
function wire(x,y,X,Y,bend,w=2,f=K){
  p(null,`M${x} ${y}Q${(x+X)/2} ${(y+Y)/2+bend} ${X} ${Y}`,f,w)
}
function pole(x,y,s){
  at(x,y,-.013,s,()=>{
    rect(K,-9,0,20,750);rect(D,-9,9,2,680)
    for(const a of [12,56,134]){
      rect(K,-74,a,142,7)
      for(let i=-68;i<67;i+=31){
        rect(K,i,a-17,4,17)
        for(let j=0;j<3;j++)ell(K,i+2,a-16+j*4,6,2)
      }
      line(K,3,-64,a,0,a+49);line(K,3,52,a,0,a+49)
    }
    rect(K,14,83,31,50);rect(D,17,87,3,42)
    for(let i=0;i<7;i++)wire(-22,42+r()*56,38,109,i*18,1.4)
    for(let i=0;i<23;i++)rect(K,-13,160+i*22,26,3)
  })
}
function town(){
  seed=397
  rect(grad(0,0,0,610,N,B,S,D),0,0,1500,1000)
  glow(700,320,500,220,'#eaf3f3ac')
  for(let i=0;i<150;i++){
    let x=range(-100,1410),y=range(40,403)
    blade(i%4?'#0b111a16':'#eaf3f320',x,y,x+range(70,520),y-range(1,46),range(-17,18),range(.5,12))
  }
  for(let row=0;row<2;row++)for(let x=-110;x<1600;){
    let w=range(75,205),a=range(.21,.62),h=range(22,53),y=range(364,476)+row*63,f=row?N:D
    rect(f,x,y,w,642-y)
    p(f,`M${x-14} ${y}l${w*a} ${-h}h${w*.63}l${w*(.37-a)+27} ${h+6}h${-w-27}`)
    line(row?B:S,1.8,x-12,y,x-12+w*a,y-h)
    for(let i=0;i<w-33;i+=40){
      rect(r()<.16?S:K,x+i+12,y+14,24,25);rect(f,x+i+23,y+13,1.5,27)
    }
    if(r()<.72){
      let u=x+.54*w,v=y-h-range(24,76)
      line(f,1.7,u,v,u,y);line(f,2,u-28,v,u+30,v-4)
      for(let i=-24;i<26;i+=9)line(f,1,u+i,v-10-i*.07,u+i+5,v+5-i*.07)
    }
    x+=w-8
  }
  pole(367,95,.88);pole(1096,18,1.06);pole(943,296,.45)
  for(let i=0;i<5;i++){
    let a=i*17
    wire(-50,-190+a,360,95+a,135,3)
    wire(1090,22+a,1590,-135+a,113,i%2?5:2)
    wire(357,154+a,953,290+a*.35,55+i*9,i===1?4:1.45)
    wire(953,290+a*.35,1096,124+a,53)
  }
  wire(1114,168,1540,372,93,7);wire(1115,180,1540,380,96,1.8)
  wire(-20,19,1120,156,265,2);wire(-20,25,1120,156,270)
}
function tileRoof(x,y,w,h){
  at(x,y,0,1,()=>{
    p(K,`M-30 0Q0 8 13 5L145 ${-h} H${w-126} L${w} 0l24 -3 -16 21H-25Z`)
    rect(K,130,-h-12,w-248,17)
    rect(B,134,-h-12,w-259,2)
    for(let i=0;i<=w;i+=20){
      const a=145+i*(w-271)/w
      wire(a,-h,i,1,10,range(1,4),D)
      wire(a+4,-h,i+4,1,10,1,B)
    }
    for(let j=1;j<h/14;j++){
      let q=j*14/h
      blade(D,145*(1-q),-h+j*14,w-126*(1-q),-h+j*14,5,4)
    }
    for(let i=-19;i<w+16;i+=16){
      ell(D,i,7,8,8);ell(K,i+1,9,6,6)
      wire(i-8,7,i+8,7,-17,2,r()<.33?S:B)
    }
    rect(D,-13,22,w+26,3)
  })
}
function flower(x,y,scale){
  at(x,y,range(-.26,.26),scale,()=>{
    ell(N,0,0,34,29)
    for(let i=0;i<43;i++){
      const a=i*2.4,u=Math.sqrt(i/43),X=cos(a)*u*32,Y=sin(a)*u*29
      let col=Y>11?D:Y<-8&&r()<.33?S:B
      if(r()<.25)col=D
      let q=r()*PI
      for(let j=0;j<4;j++){
        let v=q+j*1.57,size=range(2.9,5.9)
        ell(col,X+cos(v)*4,Y+sin(v)*4,size,size*.73,v)
        if(j===3)line(N,1,X,Y,X+cos(v)*5,Y+sin(v)*5)
      }
      ell(Y<1?W:N,X,Y,1.35)
    }
  })
}
function bank(x,y,w,h){
  for(let i=0;i<190;i++){
    let X=x+range(-1,1)*w,Y=y+range(-.85,.9)*h+60*pow((X-x)/w,2)
    at(X,Y,range(-3.05,.2),range(.45,1.18),()=>{
      p(i%4?K:D,'M-5 0Q17 -29 32 -18L31 -21 44 -13 44 -16 74 0Q43 31 23 22L26 18 16 18Q0 10 -5 0',N,1.45)
      blade(i%5?D:B,0,1,74,0,-8,2.6)
      for(let j=1;j<6;j++)line(i%5?N:B,1,9*j,-3,9*j+10,-17+j*.9)
    })
  }
  for(let i=0;i<16;i++){
    const X=x+range(-.86,.86)*w
    flower(X,y+range(-.74,.58)*h+55*pow((X-x)/w,2),range(.62,1.46))
  }
}
function home(){
  town()
  rect(K,205,344,1050,355)
  rect(N,296,388,830,265)
  wood(D,296,393,830,245,520)
  for(let i=288;i<1180;i+=48)rect(K,i,403,7,232)
  tileRoof(180,336,1080,129)
  for(const x of [356,922]){
    rect(K,x-11,427,216,181)
    rect(grad(0,430,0,595,N,B,D),x,440,198,153)
    for(let j=0;j<198;j+=10)rect(K,x+j,436,j%50?4:8,165)
    for(let j=0;j<5;j++)rect(K,x,451+j*33,198,4)
    rect(B,x-9,605,215,2)
  }
  rect(K,600,342,293,323)
  rect(D,622,372,250,281)
  rect(K,630,382,234,277)
  for(const x of [600,881]){
    rect(N,x,327,17,330);rect(B,x,378,2,280);wood(D,x,383,17,268,35)
    rect(D,x-7,631,30,32)
  }
  for(let i=0;i<20;i++)rect(B,638+i*11,378,5,21)
  p(K,'M502 357 Q592 349 732 171 L760 171 Q890 343 990 356 L986 371 Q884 371 747 245 Q600 390 502 377Z')
  p(N,'M567 361 Q665 328 749 223 Q805 289 935 356Z')
  for(let j=-8;j<9;j++){
    let x=749+j*16
    rect(D,x,241+Math.abs(j)*13,4,115-Math.abs(j)*13)
  }
  rect(K,675,295,142,13);rect(K,631,331,234,10);rect(K,739,225,19,130)
  for(let i=0;i<2;i++){
    c.save();c.translate(748,0);c.scale(i?1:-1,1)
    p(K,'M-2 184Q136 349 247 344L245 359Q150 379 -4 218')
    for(let j=0;j<4;j++)p(null,`M0 ${185+j*9}Q125 ${346+j*8} 246 ${344+j*7}`,j===0?S:j%2?D:B,j===0?4:2)
    c.restore()
  }
  ell(K,748,183,21,20);ell(D,748,182,14);ell(K,748,184,10)
  rect(K,589,350,313,22);rect(B,602,359,295,2)
  rect(grad(0,649,0,940,D,K),0,650,1500,370)
  for(let i=0;i<5;i++){
    let x=585-i*23,y=652+i*20
    rect(K,x,y,325+i*46,18)
    blade(B,x,y,1500-x,y,-2,5)
  }
  for(let i=0;i<390;i++){
    const x=range(290,1210),y=range(753,987)
    blade(i%8?N:B,x,y,x+range(5,100),y+range(-3,3),-1,range(.4,4))
  }
  bank(334,614,284,135);bank(1149,607,268,146)
  bank(485,671,176,103);bank(1036,687,173,117)
}
function run(x,y,len,w,f){
  c.fillStyle=f;c.beginPath();c.moveTo(x-w,y)
  c.quadraticCurveTo(x,y+6,x-w*.35,y+len*.54)
  c.lineTo(x-w*.08,y+len);c.lineTo(x+w*.27,y+len*.41)
  c.quadraticCurveTo(x+.6*w,y+2,x+w,y);c.fill()
  ell(f,x,y+len,w*.25,w*.49)
}
function runningInk(t,edge,level,span,n){
  for(let i=0;i<n;i++){
    let sign=i%2?1:-1,X=750+sign*(edge+range(0,span)),y=level+range(-105,127)
    const q=(t*range(.061,.24)+r())%1,a=smooth(q*2.4)*(1-smooth((q-.7)*3.35))
    let w=range(1.4,13)*a
    run(X,y,a*range(67,305),w,i%7?K:B)
    ell(K,X,y,w*1.3,w*2.2)
    ell(K,X+1,y+q*330,w*.48,w*.84)
  }
}
function rain(t){
  c.save();c.globalAlpha*=.27
  for(let i=0;i<186;i++){
    let v=range(330,811),y=(r()*1100+t*v)%1100-70,x=r()*1600-y*.15+14*sin(.8*t+i)
    line(i%5?S:W,range(.45,1.4),x,y,x-5,y+v*.05)
  }
  c.restore()
}
function ripples(t,x,y,w,h){
  for(let i=0;i<39;i++){
    let q=(r()+t*range(.47,1.22))%1
    c.beginPath();c.ellipse(x+w*r(),y+h*r(),q*range(6,47),q*5,0,r()*PI,6)
    c.strokeStyle=`rgba(234,243,243,${.45*(1-q)})`;c.lineWidth=1.25;c.stroke()
  }
}
function threshold(t){
  const u=(1-cos(.61*t+.37))*.5,left=682+99*u,right=852
  const wash=grad(0,607,0,920,'#eaf3f3b5','#99aab240','#99aab200')
  p(wash,`M${left} 649 L852 649 1160 968 ${left-161} 966Z`)
  for(let i=0;i<95;i++){
    let y=range(651,923),x=range(left-(y-650)*.46,right+(y-650)*.7)
    blade(i%4?D:W,x-20,y,x+range(2,58),y+1,-1,range(.5,4))
  }
  for(let i=0;i<5;i++)rect(K,497,658+i*20,497,11)
  rect(grad(0,402,0,649,'#adbabc',W,'#fffef2'),640,407,214,241)
  rect(S,826,407,5,233);rect(B,831,412,1,234)
  rect(grad(left-169,0,left,0,K,B,S),640,406,left-640,243)
  for(let j=left;j>=640;j-=14)rect(K,j-3,407,4,244)
  for(let j=0;j<7;j++)rect(K,638,408+39*j,left-638,4)
  rect(K,left-8,402,10,251)
  glow(811,542,226-64*u,244,`rgba(234,243,243,${.38+.06*sin(4*t)})`)
  for(let i=0;i<13;i++){
    let x=786+55*sin(i+t*.87),y=486+69*cos(t*.66+i*93)
    blade(D,x-3,y,x+3,y,4*sin(i+t*19),1.8)
  }
  for(let i=0;i<43;i++){
    let sg=i%2?1:-1,x=750+sg*(range(177,520)),y=range(497,738)
    let a=.55+.44*sin(t*.83+i*.4),l=sg*range(48,290)*a
    blade(K,x,y,x+l,y+155*a,56,range(6,47)*a)
    for(let j=0;j<4;j++)ell(K,x+l+sg*j*9,y+a*155+range(-14,17),range(1,6)*a)
  }
  runningInk(t,121,594,433,106);ripples(t,540,740,514,197);rain(t)
}
function car(){
  ell(K,0,1,139,15)
  for(let [x,y] of [[-93,-14],[18,-8],[98,-12]]){
    ell(K,x+5,y,21,28);ell(N,x-1,y,16,24)
    ell(B,x-2,y,10,15);ell(K,x-1,y+1,8,12);ell(D,x-2,y,4,7)
    for(let i=0;i<7;i++)ell(S,x-2+cos(.9*i)*8,y+sin(.9*i)*13,1)
  }
  p(R,'M-128 -25L-126 -61Q-126 -66 -115 -69L-82 -76 -46 -114Q-41 -119 -29 -119L63 -119Q76 -117 80 -110L109 -64L115 -58L117 -20L48 -13H37Q37 -41 18 -42Q1 -41 -2 -12L-73 -19Q-75 -49 -93 -49Q-110 -49 -112 -24Z',K,3)
  p('#54141f','M43 -107L75 -113L109 -64L115 -58L117 -19L43 -14 39 -60Z')
  p(K,'M-75 -73L-40 -113L33 -111L35 -67Z M43 -110L74 -111L106 -65L43 -61Z')
  p(grad(-50,-119,-41,-70,S,D,K),'M-68 -75L-37 -108L-15 -108L-20 -73Z M-12 -74L-9 -108H29L31 -70Z M48 -106H73L99 -68L47 -65Z')
  p(B,'M-39 -109L-24 -108L-60 -75H-69Z M-7 -107H3L-9 -88Z M49 -104H71L49 -92Z')
  p('#ea8273','M-130 -64L-80 -75L-43 -115Q-40 -119 -29 -119H65L32 -115L-39 -114L-76 -72L29 -66Z')
  p(null,'M-71 -69L-68 -26L-15 -22L-17 -70 M-123 -37L-113 -36 M-74 -34L-2 -28',K,2)
  p(null,'M42 -57L114 -61L114 -25L43 -21Z',K,2)
  rect(K,-33,-63,13,4);rect(K,-79,-80,16,8);rect(S,-78,-79,11,1.3)
  p(K,'M37 -28L120 -32L120 -17L39 -12Z M-132 -36H-113V-24H-132Z')
  p(B,'M39 -27L119 -32L120 -29L39 -24Z')
  p(S,'M67 -47L92 -48V-35L67 -34Z')
  for(let x of [45,99]){
    rect(K,x,-51,14,18);rect('#ac242f',x+1,-50,12,8);rect('#e56b56',x+1,-49,11,2)
    rect(B,x+1,-39,12,3)
  }
  line(K,1,32,-115,4,-151)
}
function lot(){
  town()
  rect(D,0,510,1500,122)
  for(let i=0;i<1500;i+=11){
    rect(N,i,510,5,119);rect(i%3?B:S,i+4,511,1,110)
  }
  wood(K,0,512,1500,103,456)
  rect(K,0,508,1500,4);rect(K,0,592,1500,55)
  for(let x=0;x<1500;x+=64){
    rect(D,x,597,62,19);rect(D,x-32,618,62,19)
    rect(B,x,597,62,2)
  }
  for(let i=0;i<600;i++){
    let x=r()*1500,y=range(581,621)
    blade(K,x,629,x+range(-26,26),y+32*sin(x*.024),2,7)
  }
  rect(grad(0,625,0,924,D,N,K),0,625,1500,375)
  glow(693,662,519,172,'#99aab2df')
  p(grad(0,633,0,980,'#eaf3f3c2','#53677400'),'M657 634L720 634L784 970L533 945Z')
  for(let i=0;i<5;i++){
    const x=776+(i-3)*139,X=x+(x-747)*1.97
    p(grad(0,639,0,1000,W,B,D),`M${x} 639h8L${X+25} 1000H${X}Z`)
    if(i<4){rect(K,x+26,645,89,10);rect(B,x+26,642,89,5);rect(S,x+25,641,89,2)}
  }
  for(let i=0;i<1600;i++){
    let x=range(0,1490),y=range(627,997)
    blade(i%7?i%3?'#03060a99':'#23334170':'#99aab2aa',x,y,x+range(-88,75),y+range(-2,2),-1,range(.3,4))
  }
  p(K,'M748 635L751 272Q748 227 709 227H649V218H711Q760 218 762 268L768 635Z')
  p(null,'M749 627L752 270Q750 228 711 228H654',B,3)
  rect(K,744,603,26,30);rect(B,745,604,3,26)
  p(K,'M596 234L608 219Q630 207 681 217L690 233Z')
  ell(W,642,234,43,4)
  p(grad(0,235,0,651,'#eaf3f385','#eaf3f31f','#eaf3f34c'),'M602 233L686 233L962 670L343 666Z')
  glow(642,240,213,175,'#eaf3f3cd')
  for(let i=0;i<76;i++){
    let y=range(684,877),x=range(816,986)+(y-680)*.12
    line('#9c252b59',range(.8,4),x,y,x+range(-32,22),y)
  }
  at(863,681,0,.87,car)
}
function empty(t){
  for(let j=0;j<3;j++)wire(356,112+j*9,1094,63+j*12,161+j*8+12*sin(t*1.3+j*.3),j===2?4:1.6)
  const q=(t*.117+.02)%1
  for(let i=0;i<7;i++){
    let x=1590-q*2140+76*i,y=290+sin(i*12.2)*47+37*cos(q*8+i*.41)-146*q
    at(x,y,-.19,range(.65,1.2),()=>{
      let a=sin(t*5.8+i*.48)*25
      p(K,`M-16 0Q-13 -6 -7 -4 Q-15 ${a*.65} -28 ${a}Q-8 ${a*.82} 0 -5 Q9 ${a*1.35} 31 ${a}Q18 ${a*.64} 5 1L16 6L11 7Q-4 5 -10 1Z`)
    })
  }
  const f=.23+.13*sin(3*t)+.42*pow(.5+.5*cos(13*t),20)
  glow(642,237,224,154,`rgba(234,243,243,${f})`)
  const light=(.5-.5*cos(t*.79+.5))*1730-75
  glow(light,565,269,93,'#eaf3f383')
  glow(light-155,745,419,97,'#eaf3f3af')
  p('#eaf3f32a',`M${light-86} 629L${light+116} 629L${light-97} 819L${light-575} 908Z`)
  p('#03060a9a',`M748 631L768 631L${784+(751-light)*1.18} 888L${734+(751-light)*1.18} 887Z`)
  for(let i=0;i<75;i++){
    const x=range(525,727),y=range(651,859)+5*sin(3*t+i)
    blade(i%4?N:W,x,y,x+range(17,55)+10*sin(t*3+i),y-2,3,range(.4,2.8))
  }
  ripples(t,335,660,799,297);rain(t)
}
function memory(){
  town()
  rect(K,246,504,464,171)
  tileRoof(215,502,512,95)
  for(let x=295;x<687;x+=75){
    rect(x===520?W:B,x,537,62,86)
    for(let i=0;i<60;i+=10)rect(K,x+i,535,4,96)
    rect(K,x,561,65,4)
  }
  pole(548,303,.49)
  wire(298,239,552,343,103,3);wire(555,342,879,216,159,2)
  rect(K,0,634,1500,400)
  for(let i=0;i<96;i++)run(range(301,790),range(591,701),range(49,355),range(1,18),i%3?D:B)
}
function portrait(t){
  rect(K,0,0,1500,1000)
  glow(1014,463,617,636,'#536774cf')
  for(let i=0;i<120;i++){
    let x=range(890,1500),y=range(0,1000)
    blade(i%3?N:B,x,y,x+range(37,244),y-124+18*sin(i+t),-22,range(.3,5))
  }
  const look=sin(t*1.16-.4),breath=sin(3.25*t),startle=smooth((t%6-1.3)*3)*(1-smooth((t%6-3)*.7))
  const jaw=8*breath+17*startle
  p(W,'M117 1000Q234 867 461 780L579 667L811 751Q887 814 974 1000Z')
  p(D,'M187 1000L472 785Q731 842 761 1000L519 924L343 1000Z')
  c.save();c.translate(690+11*look,567-10*startle-3*breath);c.rotate(.049*look-.085*startle);c.translate(-690,-567)
  p(grad(540,621,898,398,N,D,B,S,W),`M395 457Q390 138 650 140C823 118 905 216 897 335L902 352L889 389Q886 404 898 427C911 466 950 507 959 524Q965 535 951 540L910 552Q898 558 904 572L916 592L912 602L871 613L897 ${629+jaw}L884 ${650+jaw}Q912 ${697+jaw} 870 ${717+jaw}Q851 ${727+jaw} 796 ${712+jaw}L746 701Q712 742 746 871L430 746Q531 635 440 578Z`,K,6)
  p(W,'M506 603Q417 544 393 463Q344 379 393 261Q363 277 331 319Q357 229 466 172L406 193Q488 93 653 113Q754 84 842 157L884 186L858 184L908 232Q863 211 816 236Q759 275 703 267Q755 276 773 267Q687 313 661 373L658 474L621 485L574 442L528 508Z')
  p(B,'M398 434Q385 268 573 197L501 258Q628 158 777 171Q698 203 639 268L729 217Q580 331 608 434L531 450L477 549Z')
  p(N,'M456 685L514 562Q468 439 549 385L582 386Q608 300 706 251Q661 306 662 428L681 398L666 478Q680 571 775 677L734 694L720 825Z')
  for(let i=0;i<126;i++){
    let a=r(),x=range(555,824),y=133+range(-44,63)+(x-701)*.21
    let X=x-range(139,354),Y=y+range(77,263)+18*sin(3*t+i*.43)
    p(null,`M${x} ${y}Q${x-188} ${y-33} ${X} ${Y}`,a<.17?D:a<.43?S:W,range(.5,3.5))
  }
  p(S,'M628 474Q573 377 518 426Q489 460 553 533C603 593 633 526 614 496L590 507Q549 475 560 458L600 496Z',K,6)
  p(K,'M521 473Q501 407 563 428Q595 443 601 473Q536 409 535 469Q549 435 575 468Q523 463 572 517L544 504L576 541Q539 524 521 473')
  p(D,'M680 304Q755 285 802 339L782 309L843 351L893 324L884 362L853 405L778 425L730 394L794 405Q740 354 680 304')
  p(K,'M698 330Q772 343 795 373L752 352Q793 399 833 400Q792 427 740 401L764 426Q720 419 688 395Q735 450 804 449L730 472Q798 472 847 439L868 447Q886 431 880 409L903 360L860 382L877 351L840 364Q800 321 698 330')
  p(B,'M744 492Q777 464 815 462L854 455L868 435Q827 483 791 484L800 520L755 547L788 556L753 594L712 533')
  p(K,'M893 415Q898 479 962 528L944 507Q926 481 893 415 M866 510Q845 531 858 548Q868 557 894 552Q905 548 922 547Q901 546 890 538Q856 527 865 544Q854 535 866 510')
  p(K,'M868 547Q815 586 808 640Q814 612 830 598L824 612L854 566L846 574L862 562 M845 621Q869 590 914 589L919 600L907 606L895 604L869 615Z')
  const gap=631+jaw
  p(K,`M844 619Q878 599 916 596Q899 598 885 608L893 ${gap-11}L880 ${gap+15}Q865 ${gap-8} 844 619`)
  p(W,'M873 609L901 601L894 612L880 614Z')
  p(S,`M858 ${gap-8}Q893 ${gap-14} 906 ${gap-9}Q913 ${gap+1} 889 ${gap+9}L881 ${gap+22}L866 ${gap+9}L832 ${gap-1}L852 ${gap+1}`,K,3)
  p(K,`M702 534Q748 ${666+jaw} 877 ${708+jaw}L840 ${719+jaw}L748 702L745 828L604 696L612 570L651 669Q728 732 774 686Q710 641 702 534`)
  p(null,'M860 519 Q836 520 844 549 Q793 599 800 633 M822 530 Q824 548 806 561 Q784 582 795 624 M841 494 Q810 505 795 521 M802 488Q774 497 748 489',D,2)
  p(W,'M862 517 Q845 528 854 549L831 566L845 546Q839 526 862 517 M827 566Q795 600 803 644Q802 607 827 566')
  for(let i=0;i<69;i++){
    let x=range(722,859),y=range(497,694)
    if(y>633||x<799)blade(D,x,y,x+range(-46,-6),y-range(17,59),6,range(1,3))
  }
  for(let i=0;i<14;i++){
    let x=range(765,818),y=range(226,308),X=range(875,897)
    blade(i%5?D:W,x,y,X,y+range(-13,17),range(-26,32),range(.8,3.5))
  }
  for(let i=0;i<15;i++){
    let x=range(690,757),y=range(391,476)
    blade(i%4?N:W,x,y,range(779,835),range(414,462),15,range(.6,4))
  }
  for(let i=0;i<55;i++){
    let x=range(791,883),y=range(654,689)+jaw+(x-851)*.35
    line(N,range(.7,1.7),x,y,x-3,y-6)
  }
  const blink=1-.975*pow(.5+.5*cos(2.07*t+2.2),157)
  let brow=16*startle+12
  at(835,396,0,1,()=>{
    c.save();c.scale(1,blink*.8)
    const eye=new Path2D('M-50 12Q-20 -24 25 -23Q40 -10 37 13Q22 34 -23 20Z')
    c.fillStyle=W;c.fill(eye);c.clip(eye)
    let X=14+10*look+7*sin(t*4.5),Y=-3-7*startle
    ell(K,X,Y,16,26);ell(B,X,Y+1,12,22);ell(K,X+3,Y-5,11,21)
    ell(W,X+6,Y-5,4.3);ell(W,X-6,Y-1,1.8)
    c.restore()
    blade(K,-53,13,31,-16*blink,-29*blink,7)
    blade(S,-58,17,35,16+blink*3,17*blink,4)
    blade(W,-35,15,11,21,11*blink,2.8)
    blade(W,-64,18,24,25,34,3)
    blade(D,-31,24,20,33,17,8)
    p(S,`M-97 ${-57-brow} Q-52 ${-87-brow} 16 ${-53-brow}L55 -60L34 -36Q16 -24 -24 -42L-2 -31Q-48 ${-56-brow} -97 ${-57-brow}Z`,K,3)
    for(let i=0;i<25;i++){
      let x=range(-89,7)
      blade(i%4?W:K,x,-57-brow+range(-14,6),x+range(15,56),-40+range(-9,5)+x*.12-brow*.67,range(-8,8),range(1,3))
    }
  })
  let fall=pow((t*.21+.08)%1,2)*171
  blade(W,799,419,793,426+fall,1,2);ell(W,793,426+fall,2.7,5.8)
  c.restore()
  if(plate){
    c.save();c.globalCompositeOperation='screen';c.globalAlpha=.7+.2*sin(t*.81)
    c.drawImage(plate,202,244,569,585,202+32*sin(t*.61),244+11*cos(.8*t),569,585);c.restore()
  }
  c.save();c.translate(-293,0);runningInk(t,0,604,261,54);c.restore()
  p(W,'M142 995L453 760L469 674Q534 711 709 829L820 965L775 1000L636 857L539 855L441 790Z',K,7)
  p(K,'M451 762L653 840L574 837L613 902L542 854L399 914L470 847L382 877Z')
  for(let i=0;i<33;i++)blade(D,range(331,457),range(907,1000),509,range(804,853),-12,range(1,5))
}
function steps(){
  rect(K,0,0,1500,1000)
  glow(753,414,531,458,'#23334196')
  rect(N,582,0,56,565);wood(D,590,0,46,550,86)
  rect(B,641,0,5,580)
  rect(grad(661,0,827,0,B,D,N),654,0,228,556)
  for(let i=0;i<13;i++)rect(K,658+16*i,0,8,578)
  for(let j=0;j<5;j++)rect(K,645,j*121,211,13)
  rect(W,654,0,21,560)
  rect(K,0,540,1500,460)
  for(let i=0;i<5;i++){
    let y=543+i*76
    rect(grad(414,0,1060,0,K,B,S,D,K),220,y,1071,32)
    blade(W,488,y+31,976,y+31,1,4)
    for(let j=0;j<180;j++){
      let x=range(330,1010),Y=range(y+1,y+32)
      line(j%7?'#03060a6e':S,range(.3,2),x,Y,x+range(3,75),Y+1)
    }
    wood(N,401,y+33,586,39,57)
  }
  p(grad(0,200,0,760,'#eaf3f310','#eaf3f3a1'),'M654 0L675 0L898 570L650 570Z')
}
function child(t,up){
  ell(K,39,1,94,9)
  p(K,'M-47 -23Q-52 -86 -24 -106L24 -87Q76 -67 77 -3L34 5L-35 3Z')
  for(let i=0;i<2;i++){
    at(-56+i*27,-37,.08+.15*sin(2.86*t+i*1.5),1,()=>{
      p(i?S:B,'M-13 0 Q-27 -31 4 -33Q21 -30 18 -6L2 59L-16 58Z',K,3)
      p(W,'M-18 34L11 38L7 61Q-3 75 -16 56Z M-18 50Q-26 58 -36 62Q-49 69 -38 75L2 76Q12 64 5 55L-8 60Z',N,2)
      p(K,'M-38 75H4V79H-39Z M-6 59L-12 67L-28 59L-26 57Z')
      line(B,2,-18,41,7,44)
    })
  }
  p(N,'M-33 4L-36 -45L-18 -76L28 -66Q71 -63 68 -7L83 -2Q42 8 -33 4',K,3)
  for(let i=0;i<7;i++)blade(B,27,-41,-29+14*i,-1,-3,3)
  c.save();c.translate(14,-37);c.rotate(.047*sin(3*t)+.09*up);c.translate(-14,37)
  p(O,'M-15 -119Q23 -139 37 -107Q53 -85 56 -43L62 -22Q49 -10 10 -17L-21 -63Z',K,3)
  p('#534224','M18 -116Q42 -110 48 -64L31 -70L49 -52L36 -50L57 -27L29 -18L4 -44L19 -72Z')
  for(let i=0;i<8;i++)blade(K,21+i*4,-33,28+i*4,-19,1,1.4)
  at(-6,-115,.14+.51*up+.026*sin(t*2),1,()=>{
    p(K,'M-63 -3Q-81 -113 -9 -107C57 -109 52 -48 55 -13L63 9Q21 22 -8 6Z')
    p(S,'M-51 -64L-56 -36L-62 -26L-54 -22Q-52 -1 -43 2L-15 0L-8 13L8 7L-8 -65Z',K,2)
    p(W,'M-51 -53L-55 -34L-60 -27L-52 -25L-49 -17L-32 -21L-42 -29L-37 -43Z')
    p(K,'M-66 -46Q-54 -100 -11 -99L9 -68L24 7L-25 4L-29 -52L-31 -40L-47 -41L-48 -51L-52 -41Z M-54 -36Q-46 -40 -39 -35L-46 -35L-47 -29L-51 -29Z M-54 -14L-46 -15L-52 -12Z')
    ell(W,-49,-34,1,1)
    for(let i=0;i<31;i++){
      let x=range(-64,29)
      p(null,`M-6 -105 Q${x} -105 ${x-4} -48`,i%3?D:B,range(.4,1.75))
    }
    for(let i=0;i<12;i++){
      let x=range(-28,50)
      p(null,`M${x} -61Q${x-1} -4 ${x+5+6*sin(t*3+i*.1)} 9`,i%4?N:B,1.2)
    }
    p(null,'M-68 -42Q-68 -117 1 -105',W,2)
  })
  p(O,'M26 -90Q26 -63 -5 -44L-53 -50L-55 -73L-19 -75L-11 -96Q-5 -110 9 -106',K,3)
  p('#ddc476','M-52 -73L-15 -75Q-15 -107 6 -104Q-9 -94 -3 -66L-14 -69L-45 -63Z')
  p(W,'M-52 -71L-69 -71Q-76 -70 -75 -56L-70 -49L-67 -57L-57 -54L-51 -57Z',K,2)
  for(let i=0;i<12;i++)line('#664f2c',1.4,-50+i*2.9,-72,-47+i*3,-51)
  c.restore()
}
function waiting(t){
  let phase=(t*.127+.04)%1,up=smooth((phase-.14)*4)*(1-smooth((phase-.53)*3))
  glow(699,436,171,342,`rgba(234,243,243,${.36+.16*cos(t)})`)
  let x=1750*phase-122
  p('#03060ad9',`M${x-310} 945Q${x-296} 739 ${x-116} 670Q${x-183} 490 ${x-64} 479Q${x+67} 461 ${x+23} 652Q${x+183} 667 ${x+204} 949Z`)
  at(761,571,0,.84,()=>child(t,up))
  for(let i=0;i<88;i++){
    let X=range(623,875)+31*sin(t*.84+i),Y=(r()*635+t*range(6,23))%635
    ell('#eaf3f3a1',X,Y,range(.3,1.6))
  }
  const reach=204+55*cos(.84*t)
  for(let side of [-1,1]){
    c.save();c.translate(750,540);c.scale(side,1)
    rect(grad(reach-85,0,reach+142,0,'#03060a00',K),reach-85,-540,227,1000)
    rect(K,reach+142,-540,610,1000)
    for(let i=0;i<49;i++){
      let Y=range(-580,499),X=reach+range(-37,169)+41*sin(t*.92+i*.013)
      blade(K,range(429,819),Y+range(-174,208),X,Y,range(-122,121),range(4,98))
      for(let j=0;j<4;j++)ell(K,X+range(-22,36),Y+range(-27,21),range(1,6))
    }
    c.restore()
  }
  runningInk(t,reach-33,416,144,56)
  rect(grad(0,626,0,910,'#03060a00',K),0,626,1500,374)
}
export function paint(ctx,id,t){
  c=ctx
  if(id!==scene){
    scene=id
    plate=typeof OffscreenCanvas==='undefined'?null:new Surface(1500,1000)
    if(plate){
      c=plate.getContext('2d')
      seed=681
      ;({21:home,22:lot,23:memory,24:steps})[id]()
      if(id===23){
        c.globalCompositeOperation='destination-in'
        rect(grad(202,0,771,0,'#0000','#000','#000','#0000'),0,0,1500,1000)
        rect(grad(0,244,0,829,'#0000','#000','#000','#0000'),0,0,1500,1000)
      }
      c=ctx
    }
  }
  if(id!==23){
    if(plate)c.drawImage(plate,0,0)
    else {seed=681;({21:home,22:lot,24:steps})[id]()}
  }
  seed=317
  ;({21:threshold,22:empty,23:portrait,24:waiting})[id](t)
}
