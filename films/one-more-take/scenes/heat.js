let c,t,bg,scene
const {sin,cos,PI,abs,pow}=Math, tau=PI*2
const ink='#06090e', deep='#042330', petrol='#125765', mint='#5bb9b5', paper='#f2ebd1', white='#fff9de', honey='#f0ac54', red='#ef482f'
const rnd=i=>{const n=sin(17.319*i+53.385)*71231.45; return n-Math.floor(n)}
const sat=x=>Math.min(1,Math.max(0,x))
const s=(a,b,x=t)=>{let u=sat((x-a)/(b-a));return u*u*(3-2*u)}
const gate=(a,b,d,e,x=t)=>s(a,b,x)-s(d,e,x)
const paths=new Map()
function path(p){
 if(typeof p!=='string')return p
 if(!paths.has(p))paths.set(p,new Path2D(p))
 return paths.get(p)
}
function fill(p,f,l,w=1){
 p=path(p)
 if(f){c.fillStyle=f;c.fill(p)}
 if(l){c.strokeStyle=l;c.lineWidth=w;c.stroke(p)}
 return p
}
function mark(p,f,w=1){fill(p,null,f,w)}
function line(x,y,X,Y,f,w=1){
 c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=f;c.lineWidth=w;c.stroke()
}
function box(x,y,w,h,f,r=0){
 c.fillStyle=f
 if(!r)c.fillRect(x,y,w,h)
 else {c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
}
function oval(x,y,a,b,f,r=0,l,w){
 const p=new Path2D();p.ellipse(x,y,a,b,r,0,tau);return fill(p,f,l,w)
}
function grad(g,fs){fs.forEach((f,i)=>g.addColorStop(i/(fs.length-1),f));return g}
const g=(x,y,X,Y,...fs)=>grad(c.createLinearGradient(x,y,X,Y),fs)
const glow=(x,y,r,...fs)=>grad(c.createRadialGradient(x,y,0,x,y,r),fs)
function at(x=0,y=0,a=0,z=1,h=z){c.save();c.translate(x,y);if(a)c.rotate(a);if(z!==1||h!==1)c.scale(z,h)}
function end(){c.restore()}
function clip(p){c.save();c.clip(path(p))}
function hatch(p,x,y,w,h,f='#03111c66',step=5,slope=-.58,lw=1){
 clip(p)
 const a=new Path2D()
 for(let i=-Math.max(slope*h,0),j=1;i<w-Math.min(slope*h,0);i+=step*(.83+.33*rnd(++j))){
  const d=i+x
  a.moveTo(d,y);a.lineTo(d+slope*h+rnd(j)*1.7,y+h)
 }
 mark(a,f,lw);end()
}
function background(id,fn){
 if(id!==scene){
  release()
  scene=id
  bg=typeof OffscreenCanvas==='function'?new OffscreenCanvas(1600,1000):document.createElement('canvas')
  bg.width=1600;bg.height=1000
  const main=c;c=bg.getContext('2d');c.lineJoin=c.lineCap='round'
  fn()
  for(let i=0;i<13500;i++){
   box(1600*rnd(i),1000*rnd(i+78.5),1+3*rnd(i*4),.3+1.1*rnd(i+4),i%2?'#0408122a':'#fffcdd30')
  }
  c=main
 }
 c.drawImage(bg,0,0)
}
function dust(n=100){
 for(let i=0;i<n;i++){
  const x=(rnd(5*i)*1600+t*(3+9*rnd(i))+23*sin(.52*t+i))%1600,y=(1000*rnd(7*i)+t*8+15*cos(t*.51+i*13))%1000
  c.globalAlpha=.25+.25*cos(i*1.5+t*2)
  oval(x,y,.6+1.7*rnd(i+18),.38+rnd(i*8),white,i)
 }
 c.globalAlpha=1
}
function voile(side,shift=0,opacity=1){
 at(side===1?0:1600,0,0,side,1)
 c.globalAlpha=opacity
 function fold(i,k,bands){
  const x=shift+440-i*68
  const u=t*1.45-i*.22+side
  const p=new Path2D(),a=x+65*sin(u*.54), b=x+142*sin(u),d=x+164*sin(u-1.25),e=x-65+115*sin(u-2.22)
  for(let j=0;j<=bands;j++){
   const h=k+3*j
   p.moveTo(a+h,-20);p.bezierCurveTo(b+h,325,d+h,538,e+h,1050)
   if(bands===0){
    p.lineTo(-800,1050);p.lineTo(-800,-20);p.closePath()
   }
  }
  return p
 }
 for(let i=0;i<(opacity<.5?5:9);i++){
  const p=fold(i,0,0)
  fill(p,g(0,60,200,1000,i%2?'#092d4140':'#effdeb72','#a1d8cb55',i%2?'#23617156':'#e6dba477'),i===0?paper:'#fffce99b',i?1:4)
  mark(fold(i,-33,opacity<.5?6:10),'#ffffe934',1)
  mark(fold(i,-64,opacity<.5?4:8),'#12314134',1.2)
 }
 end()
}
function roofs(){
 box(0,0,1600,1000,g(0,0,0,920,'#f2dcab','#7daea4','#134054','#061a26'))
 for(let i=0;i<12;i++){
  at(i*172-40,60+50*rnd(i),0,.8+rnd(i)*.8)
  fill('M-50 0L12 -45H158L205 0V175H-50Z','#85a49c')
  box(64,-81,12,63,'#88a79c')
  for(let j=0;j<11;j++)box(j*18,8,6,85,'#819895')
  end()
 }
 for(let i=0;i<20;i++){
  at(i*117-75,102+67*sin(i*2.54),-.064,1.18+rnd(i)*.5)
  box(0,0,131,200,i%2?'#76948b':'#aab7a2')
  box(0,0,85,200,i%3?'#ddc999':'#adbeab')
  for(let j=0;j<25;j++){
   let x=7+(j%5)*23,y=12+Math.floor(j/5)*31
   box(x,y,10,20,'#ebdfbd');box(x,y,9,18,rnd(j+i)>.5?'#415d5c':'#618888')
   line(x,y+4,x+9,y+4,'#c3c8ab')
  }
  box(0,0,131,6,'#14364299')
  fill('M-9 0L25 -42H101L138 0Z',g(14,-33,30,15,'#9e694a','#764c3a','#24414a'),paper,1)
  hatch('M-9 0L25 -42H101L138 0Z',-10,-42,150,42,'#ffd08563',3,-.45)
  fill('M101 -42L138 0H84Z','#15384a')
  box(38,-63,13,34,'#765344');box(37,-63,5,32,'#efc887')
  line(59,-35,59,-91,deep);line(50,-79,79,-84,deep)
  for(let k=0;k<5;k++)line(k*6+50,-82-k,k*6+50,-75-k,deep)
  end()
 }
 box(0,0,1600,300,g(0,0,0,290,'#f7ecc373','#f7ecc300'))
}
function tree(x,y,h){
 at(x,y,0,h/200)
 for(let i=0;i<8;i++){
  line(0,200,145*rnd(i*8)-72,0,deep,6)
  line(1,200,145*rnd(i*8)-68,0,'#7a9778',1.5)
 }
 for(let j=0;j<35;j++){
  const X=161*rnd(x+j)-80,Y=125*rnd(y-j)-60,R=24+24*rnd(j)
  oval(X,Y,R,R*.89,g(X-9,Y-R,X,Y+R,j%4?'#497663':'#8c994f','#123b3c','#05202d'))
  for(let i=0;i<46;i++){
   const a=3.5*rnd(j+i*29)
   oval(X-R*cos(a),Y-R*.8*sin(a),3+6*rnd(i),2.9,i%3?'#1f5150':'#a7ae66',i)
  }
 }
 end()
}
const pool='M0 544L1600 373V1000H0Z'
function lido(){
 roofs()
 for(let i=0;i<14;i++)tree(i*150-50,272-i*9+40*rnd(i),153+21*rnd(i))
 at(0,0);c.transform(1,-.107,0,1,0,0)
 box(0,409,1700,216,g(0,397,0,516,'#748475','#cab681','#e8d3a3'))
 for(let i=0;i<32;i++){
  box(i*53,336,4,90,deep)
  line(i*53,340,i*53,417,paper)
  for(let j=0;j<6;j++)line(53*i+j*9,342,53*i+j*9,420,'#0a2833a8',1.5)
 }
 box(0,342,1700,5,deep)
 for(let i=0;i<60;i++){
  const x=1600*rnd(i),y=421+98*rnd(33+i)
  oval(x-24,y,37,4,'#06263588',-.15)
  if(i%4){
   at(x,y,.2*sin(i),.6+.44*rnd(i))
   oval(0,-38,4,5,deep)
   fill('M-2 -34Q-9 -33 -5 -15L-8 1H-6L0 -13L7 1H9L5 -15L6 -31L2 -34Z',i%3?'#4b342d':petrol)
   box(-5,-23,10,9,i%2?red:ink)
   line(-5,-32,-10,-16,deep,2)
   line(4,-30,8,-20,deep,2);end()
  }else{
   line(x,y,x,y-57,ink,3)
   for(let j=0;j<7;j++){
    const p=new Path2D();p.moveTo(x,y-71);p.lineTo(x-54+j*16,y-46);p.lineTo(x-38+j*16,y-46);p.closePath();fill(p,j%2?(i%8?red:petrol):paper)
   }
  }
 }
 box(0,530,1800,17,deep);box(0,531,1800,4,white)
 end()
 fill(pool,g(590,332,810,1060,'#042330','#168e9d','#74d8cc','#3aa4a8','#0a4058'))
 clip(pool)
 for(let i=0;i<6;i++)line(-30,600+126*i,1700,411+86*i,'#043a5442',16)
 for(let i=0;i<4600;i++){
  const x=1600*rnd(i),y=350+rnd(i+55.2)*665
  line(x,y,x+8+49*rnd(i*.4),y+5*cos(i),i%3?'#093e501d':'#e8ffd42b',.5+4*rnd(i))
 }
 end()
 fill('M0 1000V650L629 448L753 469L0 985',g(0,810,638,450,'#061623','#134b59','#86967c'))
 fill('M0 974L753 463V481L0 1000Z',deep,white,4)
 for(let i=0;i<28;i++)line(0,681+i*10,622+i*4,462+i*.35,'#f4e8aa36')
}
function tower(){
 fill('M566 530L649 489L745 499L651 548Z','#27424a',paper,3)
 fill('M603 514L614 220H673L700 491L664 516Z','#852724',ink,4)
 fill('M642 514L637 220H669L700 491L661 514Z',g(640,400,685,400,'#ae2921',red,'#ffa750'))
 hatch('M603 514L614 220H655L661 514Z',595,220,100,302,'#200e207a',3,-.7)
 for(let j=0;j<2;j++){
  at(0,-129*j)
  fill('M511 342L564 322L798 324L754 348Z','#f9ae66',paper,2)
  fill('M511 342L754 348V362L649 361L620 391L602 361H511Z',g(520,340,762,363,'#5e1823','#a83223',red),ink,2)
  fill('M754 348L798 324V337L754 362Z','#ea5836')
  box(754,341,99,7,paper);box(754,348,99,4,deep)
  mark('M519 340V310Q519 302 526 302L714 306Q721 306 721 314V345M519 319L720 323','#531f1b',4)
  mark('M518 340V310Q518 301 526 301L714 305Q721 305 721 314V345M519 318L720 322','#feb361',1.5)
  for(let i=0;i<8;i++)line(535+24*i,305,535+24*i,343,deep,2)
  end()
 }
 for(let j=0;j<2;j++){
  at(0,129*j)
  for(let k=0;k<14;k++){
   box(498+9*k,350-9.4*k,39,5,deep)
   box(498+9*k,350-9.4*k,39,1.5,paper)
  }
  for(let x of [499,538]){
   line(x,354,x+124,222,'#772425',8)
   line(x,350,x+124,218,red,2)
   line(x,317,x+125,185,ink,3)
   for(let i=0;i<6;i++)line(x+i*24,317-25*i,x+i*24,350-25*i,ink,2)
  }
  end()
 }
}
function diver(u,base){
 if(u<0||u>5.4)return
 const jump=s(1.45,1.85,u),air=Math.max(0,u-1.82),tuck=gate(1.15,1.56,1.58,1.91,u)
 const x=726+109*s(0,1.77,u)+153*air,y=base+4*sin(u*13)-180*air+375*air*air
 if(y<578){
  at(x,y,0,.89)
  c.beginPath();c.rect(-180,-550,400,550+(578-y)/.89);c.clip()
  c.translate(0,-30+12*tuck)
  c.rotate(.13+.32*tuck+2.79*s(0,1.05,air))
  const tone=base>300?'#301d19':'#211a1b'
  for(let k of [1,-1]){
   at(0,0,-.62*tuck+.5*k*sin(u*10)*(1-jump)+k*.41*sin(air*4))
   fill('M-4 -2Q-4 6 -1 15L1 29L9 31L9 29L5 27Q7 20 3 14Q7 0 4 -4Z',tone)
   end()
  }
  fill('M-5 2Q-4 -7 -7 -14Q-9 -20 -3 -21L-2 -25L3 -25V-21Q10 -17 5 -9L5 3Z',tone)
  oval(1,-28,5.8,6.7,tone,.2)
  line(5,-30,7,-27,honey,1.2)
  fill('M-5 -6L6 -5L6 4L-5 3Z',base>300?red:ink)
  for(let k of [1,-1]){
   at(0,-17,k*(.84*sin(9*u)*(1-jump)+.36)+tuck*1.35-jump*2.99)
   fill('M-3 0Q-3 9 1 13L4 23L6 24L4 11L2 0Z',tone)
   end()
  }
  end()
 }
 const hit=1.82+(180+Math.sqrt(180**2+1500*(578-base)))/750
 const d=u-hit,X=835+153*(hit-1.82)
 if(d>0){
  c.globalAlpha=1-s(1,2.1,d)
  for(let j=0;j<6;j++)oval(X,578,10+d*(46+j*12),6+d*(14+3*j),null,0,'#fffadaaa',2)
  for(let j=0;j<85;j++){
   let Y=d*(-150-195*rnd(j)+430*d)
   if(Y<0)oval(X+(.5-rnd(j+8))*d*295,578+Y+9*sin(j),1+4*rnd(j),1+10*rnd(j*8),white,j*.32)
  }
  c.globalAlpha=1
 }
}
function shot4(){
 background(4,lido)
 clip('M0 1000L753 482L1600 384V1000Z')
 for(let j=0;j<2;j++){
  const p=new Path2D()
  for(let i=0;i<480;i++){
   let y=418+rnd(i+43.8)*620+5*cos(t*2+i),x=(1600*rnd(i)+17*sin(i*5+t*2)+j*40)
   if(!j&&abs(x-972-.32*(y-460))>150+100*rnd(i+11))continue
   let w=(j?30:17)*(1.13+cos(i+t*4.4))
   p.moveTo(x,y);p.quadraticCurveTo(x+w*.44,y+5*sin(i+t*4),x+w,y-1)
  }
  mark(p,j?'#dbfce654':white,j?2:3.5)
 }
 for(let j=0;j<32;j++){
  let x=(1600*rnd(j)+t*(j%2?28:-28)+1600)%1600,y=490+470*rnd(19*j)+6*sin(4*t+j)
  if(y<635&&x>622&&x<1120)continue
  at(x,y,0,j%2?1:-1,1)
  oval(-19,4,32,6,'#07354477')
  oval(0,0,7,7,j%6?deep:red)
  line(-6,4,7,4,paper,2)
  mark('M-4 7Q-80 0 -108 14M-11 8L-66 15M-23 -4L-62 -5','#fdfddd88',2)
  if(sin(t*4+j)>0){
   at(-12,3,-.19-.22*sin(t*4+j))
   mark('M-11 0Q1 -22 7 -13L27 2','#523b2d',4);end()
  }
  end()
 }
 end()
 tower()
 for(let j=0;j<4;j++)diver(t-j*2.44+.15,j%2?347:218)
 voile(1,-24,.91);voile(-1,-30,.91)
 fill('M0 0H143L110 1000H0Z',g(40,0,145,0,ink,deep,'#668275',ink))
 fill('M1474 0H1600V1000H1505Z',ink)
 mark('M-15 902L1611 813',ink,34)
 mark('M-15 885L1611 796','#d8bf88',3)
 for(let i=0;i<14;i++)line(i*134,901-i*7.2,i*134,1000,ink,14)
}
function balcony(){
 box(0,0,1600,1000,deep)
 at(-230,390,0,1.34,1.14)
 roofs()
 for(let i=0;i<15;i++)tree(116*i,210-25*rnd(i),191)
 end()
 box(0,0,1600,790,g(0,26,0,746,'#389baf','#d0e7c7','#ffe7ad','#fff2c4b0','#c6efde6a'))
 box(0,770,1600,230,g(670,780,710,1000,'#6ad3ca','#237481'))
 for(let i=0;i<30;i++)oval(1600*rnd(i),700+rnd(i*3)*300,rnd(i)*40,5,'#fffad577')
 for(let i=0;i<12;i++){
  at(150*i,627)
  box(-7,0,14,390,ink);box(-7,0,3,390,'#729688')
  for(let j of [-1,1]){
   at(75,26,0,j,1)
   mark('M0 218C0 147 62 134 61 61C60 -2 5 2 12 41C16 64 42 54 39 38',deep,8)
   mark('M-3 218C-3 147 59 134 58 61C57 -2 2 2 9 41','#d1bb84',1.6)
   end()
  }
  end()
 }
 box(0,614,1600,32,g(0,614,0,646,'#fffac1','#235054',ink,deep))
 for(let j of [1,-1]){
  at(j===1?0:1600,0,0,j,1)
  box(0,0,364,1000,g(40,60,366,60,ink,ink,'#1b4348',ink))
  for(let i=0;i<12;i++)box(298+i*6,0,rnd(i)*5,1000,i%2?'#55776a':'#040c13')
  box(367,0,8,1000,paper)
  box(360,294,12,86,ink,4)
  end()
 }
 box(1072,0,40,1000,g(1072,0,1112,0,paper,'#8e8867',deep,ink))
 box(0,0,1600,1000,g(202,0,1395,0,'#020915f8','#0618297a','#ffffff00','#10334742','#020915e3'))
 box(0,0,1600,1000,glow(651,368,493,'#fffbb6cd','#ffde8b00'))
}
function fiddle(){
 const body='M-9 111C-63 108 -72 139 -66 171Q-64 190 -77 196C-37 199 -42 252 -77 246C-63 253 -91 277 -89 303C-86 354 -55 370 0 369C56 369 89 348 89 305C90 276 65 254 78 246C42 255 38 200 77 196Q64 191 66 170C73 126 39 107 9 111Z'
 at(8,-1);fill(body,'#351619',ink,5);end()
 fill(body,g(-80,206,90,220,'#e09743','#6f2417','#270f14','#722618','#bd5220','#ffc364'),ink,3)
 hatch(body,-90,110,186,260,'#1c070e64',3,.03)
 at(0,9,0,.95,.96);mark(body,'#2d1011',2);end()
 mark('M-82 290Q-95 351 -25 364M73 333Q105 304 66 257M64 183Q80 114 20 113','#ffdc81',3)
 fill('M-12 -35H11L15 146L-14 142Z','#532116',ink,3)
 oval(0,-39,17,18,'#6b321c',0,ink,3)
 oval(3,-41,12,13,'#34171a',0,honey,1)
 oval(6,-39,6,7,'#86371b')
 for(let i=0;i<4;i++){
  at(0,-22+i*13,0,i%2?-1:1,1)
  box(8,-3,15,6,ink);oval(24,0,6,10,ink);line(22,-8,25,-9,paper)
  end()
 }
 fill('M-9 23H10L21 202L-22 204Z',g(-16,140,19,140,ink,'#23262a',ink),ink,2)
 fill('M-10 365L-17 285Q0 273 17 285L10 365Z',ink)
 for(let j of [1,-1]){
  at(0,0,0,j,j)
  const y=j<0?-458:0
  c.translate(0,y)
  mark('M43 198C21 202 52 251 25 257',ink,6)
  oval(44,200,6,5,ink);oval(25,256,6,5,ink)
  end()
 }
 box(-25,230,50,6,paper,2)
 for(let i=-1.5;i<=1.5;i++){
  line(i*4,25,i*9,230,'#edd496',1.1)
  line(i*9,230,i*7,288,'#edd496',1.1)
 }
 oval(-41,344,38,21,ink,.31)
}
function braid(sway){
 at(-25,-19,-.14+.16*sin(t*1.55-.45)+sway*.38)
 for(let i=0;i<12;i++){
  const j=i%2?-1:1,z=1.31-i*.059
  at(0,0,0,j*z,z)
  fill('M-20 -8Q8 -10 19 9Q25 23 4 34Q3 20 -16 14Q-26 8 -20 -8Z',g(-18,0,17,20,'#18242a',ink,ink,'#393332'),ink,2)
  for(let k=0;k<6;k++) {
   at(k*1.23-2,-k*.9)
   mark('M-20 3C-17 14 5 13 6 28',k%2?'#0d1620':'#bc96633f',.9);end()
  }
  end()
  c.translate(0,17*z);c.rotate(.033*sin(1.47*t-.27*i))
 }
 fill('M-9 0Q-11 36 -26 47L-8 42L-14 53Q19 44 9 0Z',ink)
 mark('M4 0Q12 47 -17 54M1 0Q-2 29 -24 42','#86644c')
 at(0,0,.24*sin(t*2))
 for(let j of [-1,1]){
  at(0,0,.27*sin(t*3.7+j),j,1)
  fill('M1 3Q29 -40 40 -28Q61 -6 10 2Q34 4 47 28L30 22L23 32Q24 14 1 3Z',g(3,0,38,-8,'#92202a',red,'#ff7744'),'#76121b',1.5)
  mark('M4 0Q29 -12 38 -21M6 3Q24 6 34 16','#92241b',2);end()
 }
 box(-10,-8,21,18,red,6);line(-6,-7,5,-7,'#ffb764',2)
 end();end()
}
function nell(){
 const sway=.082*sin(t*1.78)+.035*sin(t*.8), lift=gate(3,4.4,5.8,7.4)
 at(728,701,sway*.36)
 c.translate(0,-390-10*lift+4*cos(t*3.5))
 const arm='M-121 46Q-166 44 -166 121Q-169 182 -183 217C-196 275 -163 332 -166 377L-138 399Q-135 345 -140 272L-119 187L-95 73Z'
 fill(arm,g(-182,89,-129,99,'#ffda8d','#b45d3c','#36222a',ink),ink,3)
 hatch(arm,-205,40,120,370)
 const skin='M-53 -79Q-37 6 -65 18Q-80 26 -125 35Q-161 43 -161 88L-123 211L99 229L154 107Q153 42 129 34Q53 20 49 1L42 -67Z'
 fill(skin,g(-109,1,100,64,'#efa854','#57332c','#261c23','#734334','#e29455'),ink,3)
 hatch(skin,-176,-50,350,204,'#220e2244',4,.45)
 mark('M-154 58Q-135 30 -86 27Q-46 20 -51 -7M52 3Q54 21 116 31',paper,4)
 mark('M-93 56Q-58 52 -27 84M35 83Q65 53 86 56','#2b1720',2)
 fill('M-112 36L-93 29Q-53 64 -64 163L-83 141Q-73 65 -112 36M87 26L106 30Q80 59 79 131L56 152Q56 67 87 26','#eb3227','#67191e',2)
 mark('M89 27Q66 56 63 103M-102 36L-88 53','#ffae69',3)
 const right=()=>{
 at(125,55,-.21+.056*sin(1.84*t)-lift*.074)
 const hand='M-17 5Q1 -38 25 -4Q40 20 31 120L32 161Q43 203 33 251L22 305L-7 313C-1 272 -19 225 -13 180L-23 93Z'
 fill(hand,g(-23,90,38,90,'#291920','#56302a','#ad603a','#fdd887'),ink,3)
 hatch(hand,-25,-4,77,320,'#260f1c5c',3.4,.63)
 mark('M25 -4Q39 20 32 109M35 184Q43 206 27 284','#ffecad',4)
 fill('M-7 293Q-8 306 -21 318Q-31 326 -24 353L-17 367L-15 332L24 329L24 289Z','#632d20')
 at(2,305,.08-.184*sin(t*1.78-.86)+lift*.25,.97)
 c.translate(0,-47);fiddle();end()
 for(let i=0;i<4;i++){
  at(2,312+i*11,-.22+i*.04,1-i*.043)
  fill('M24 -9Q32 -4 24 5L-9 6Q-21 -1 -8 -6Z',g(0,-8,2,5,'#ed995d','#9b5033','#402027'),'#2b1119',1.6)
  end()
 }
 fill('M20 290Q-3 300 -17 315Q-24 324 -14 325Q-4 325 19 313','#c57141','#51251f',2)
 end()
 }
 const dress='M-117 37Q-98 80 -94 112Q-13 148 95 100Q94 61 114 29L136 34Q97 121 118 200L106 267Q109 297 135 337L-150 336Q-115 291 -119 230Q-115 153 -142 41Z'
 fill(dress,g(-134,59,116,190,'#fff6c8','#8f9a85','#2d4b51','#12333e','#68827c'),ink,3)
 hatch(dress,-145,45,285,290,'#00203366',4,.36)
 clip(dress)
 for(let i=0;i<35;i++){
  at(-139+8.5*i,107+17*cos((i-16)*.1))
  mark('M0 0Q-3 20 3 45T4 143L-1 188',i%2?'#0214218a':'#fff1bc4a',.5+3*rnd(i));end()
 }
 end()
 mark('M-132 36Q-110 107 -113 123Q-23 163 106 111Q104 71 123 32','#dfd9ad',3)
 mark('M-117 37Q-98 80 -94 112Q-13 148 95 100Q94 61 114 29','#fff6cd',3)
 const w=45*sin(2*t)+21*sin(3.55*t)
 const skirt=new Path2D()
 skirt.moveTo(-121,257);skirt.quadraticCurveTo(-4,279,111,249);skirt.bezierCurveTo(151,359,213+w,444,231+w,615);skirt.lineTo(300+w,848);skirt.lineTo(-351,845);skirt.bezierCurveTo(-297+w,592,-218+w*.35,359,-121,257)
 fill(skirt,g(-201,440,187,522,'#fff1b6','#677c70','#173f46','#0c2a36','#6f8f83','#ffe3a8'),deep,3)
 clip(skirt)
 for(let i=0;i<57;i++){
  let x=-122+i*4.3,u=x*2.8+w
  const p=new Path2D()
  p.moveTo(x,250);p.bezierCurveTo(x*1.4,321,u+sin(2*t+i)*35,542,u+sin(2*t)*72,779)
  mark(p,i%3?'#011b2958':'#fff1c158',rnd(i)*10+1)
 }
 end()
 mark('M-126 262Q-17 288 114 258',deep,13)
 mark('M-126 256Q-17 280 114 252','#bcc2a3',3)
 right()
 at(-4,-32,-.09+lift*.19+.05*sin(1.8*t))
 const hair='M-42 39C-60 30 -89 15 -92 -16C-113 -34 -111 -75 -102 -82C-112 -153 -51 -190 12 -186Q102 -182 107 -95Q121 -74 96 -30Q81 23 30 28L11 39Z'
 fill(hair,g(-102,-123,79,9,'#cc8d4f','#422e28',ink,'#071521',ink,'#412823'),ink,3)
 clip(hair)
 for(let j of [-1,1]){
  at(0,0,0,j,1)
  for(let i=0;i<40;i++){
   at(i*2.9-77,-21+i*.67,.007*i)
   mark('M4 -204C90 -174 100 -100 66 -54Q50 -24 7 15',i%3?'#04070eb8':'#d0a26533',.7+rnd(i)*1.45);end()
  }
  end()
 }
 end()
 mark('M-103 -106C-103 -163 -47 -194 16 -185Q78 -181 95 -136','#ffd887',3)
 mark('M-102 -59C-135 -196 24 -239 95 -142M71 -168Q137 -118 103 -44Q84 -21 85 -1M-94 -114Q-134 -43 -73 -6M-103 -54Q-101 17 -67 18','#332224',1.5)
 fill('M91 -68Q117 -84 109 -51Q106 -12 83 -26Q94 -40 91 -68Z',g(88,-57,110,-44,'#643125','#ffc477'),ink,2)
 mark('M95 -55Q107 -70 103 -57L95 -36M87 -85Q107 -50 76 -7','#572723',2)
 for(let j=0;j<9;j++){
  at(79+j,-58,.15*sin(2*t+j));mark('M1 -12Q14 37 -36 70','#130f14ad');end()
 }
 end()
 braid(sway)
 end()
}
function shot5(){
 background(5,balcony)
 voile(-1,24,.34);voile(1,25,.25)
 nell()
 dust(134)
}
function parlour(){
 box(0,0,1600,1000,g(85,90,1030,727,ink,deep,'#21565a','#8d9a74','#fee4a4'))
 for(let i=0;i<3;i++){
  at(404+i*284,0,-.045)
  box(0,-50,23,1090,'#06233497');box(23,-50,4,1080,'#ffdc8e78')
  end()
 }
 fill('M1600 32L1040 127L1018 583L1460 995H1600Z',g(1040,170,1532,199,ink,'#233839',ink,ink),ink,5)
 for(let i=0;i<14;i++)line(1033,156+2.2*i,1600,60+1.9*i,i%4?'#171e20':'#ac8152',2)
 fill('M1036 117L1395 -43H1600L1600 39Z',ink,honey,3)
 fill('M1015 219L1600 154V524L1005 424Z',g(1036,352,1584,100,'#39443e',ink,deep,ink),ink,4)
 fill('M1043 341L1600 416V489L1020 398Z',ink)
 for(let i=0;i<2;i++){
  at(1114+165*i,243+i*24,.137+i*.06,.96,1.1)
  c.transform(1,0,-.11,1,0,0)
  fill('M-6 -4L155 -19L189 6L177 241L-10 231Z',g(-15,40,157,4,'#e6d098','#e1d8b2','#a8916e'),ink,3)
  for(let j=0;j<6;j++){
   for(let k=0;k<5;k++)line(6,19+j*32+k*3,156,16+j*32+k*3,'#462e25',.75)
   for(let k=0;k<15;k++){
    let x=8+10*k,y=17+j*32+rnd(j+k*31)*15
    oval(x,y,2.9,1.7,deep,-.4);line(x+2,y,x+2,y-10,ink,1.1)
    if(k%4===0)line(x,y-10,x+12,y-11,ink,2)
   }
  }
  end()
 }
 fill('M996 486L1600 634V1050H783L832 644Z',ink)
 mark('M994 477L1600 623',ink,24);mark('M992 467L1600 610','#9b7046',3)
 mark('M1020 528L1600 717','#bb7d48',2)
 mark('M1020 537L1600 726','#6b4229',2)
 at(944,588,.42)
 c.transform(1,0,-.55,1,0,0)
 for(let j=0;j<29;j++){
  box(26*j,0,24,164,'#665243',2)
  box(26*j,0,24,146,g(0,0,0,146,'#655742','#fff2c7','#c3b794','#e6d6ac'),2)
 }
 for(let j=0;j<29;j++)if(![2,6].includes(j%7)){
  box(26*j+18,-8,16,102,ink,3);box(26*j+20,-8,12,86,g(0,0,0,75,ink,'#253037'),2)
 }
 end()
 fill('M810 691L1600 1043H803Z',g(971,716,915,818,'#283a3d',ink))
 mark('M825 709L1499 1013','#75563b',4)
 box(0,0,1600,1000,g(121,0,1420,0,'#06101d99','#12283000','#ff9e4108','#030812aa'))
}
function fan(){
 at(227,452,0,.81,1)
 box(-21,135,40,445,ink)
 oval(0,0,203,203,'#06212a65',0,ink,8)
 for(let i=0;i<4;i++){
  at(0,0,4.41*t+i*PI/2)
  fill('M-20 -5C-42 -95 -42 -189 29 -185Q103 -172 125 -106Q30 -64 19 5Z',g(-22,-11,97,-164,'#091320','#053542','#041320'),ink,4)
  mark('M26 -184Q98 -170 121 -108','#728573',3)
  end()
 }
 for(let i=0;i<50;i++)line(0,0,201*cos(i*tau/50),201*sin(i*tau/50),ink,2)
 for(let r of [51,155,191,203])oval(0,0,r,r,null,0,ink,5)
 oval(0,0,47,47,g(-15,-42,18,41,'#4c5444',ink))
 oval(0,0,34,34,ink,0,'#716347',2)
 end()
}
function profile(){
 const face='M649 332Q607 300 619 225C623 160 713 131 772 168C812 186 812 224 828 243Q835 254 827 265Q823 273 833 285L862 314Q865 320 855 324L837 327Q832 330 840 341Q842 346 831 349Q839 358 826 363Q824 369 829 381Q830 395 814 398Q780 400 730 377L691 362Z'
 fill(face,g(670,302,848,219,'#37212a','#8d4636','#d79259','#f9d491','#fff7c8'),ink,3)
 hatch(face,599,192,231,220,g(685,281,800,218,'#210d207d','#49171910'),3,-.43)
 fill('M830 265Q798 251 783 263Q794 272 783 285Q806 272 818 287Z','#aa5c3da8')
 fill('M824 259Q814 245 788 244L754 256Q789 248 797 253L819 263Z','#341b1b')
 mark('M813 241Q800 235 786 238M813 233L794 231M803 251L789 248','#77402d',1.3)
 at(804,277,0,1,1-.88*gate(2.2,2.55,3.2,4.18)-.92*gate(6.9,7,7.24,7.57))
 fill('M-24 -8Q4 -10 14 4Q4 8 -24 -8Z','#fceed1')
 oval(7,0,4.5,5,ink)
 mark('M-23 -7Q-5 -10 14 2L24 -1M13 1L20 -4','#1e1016',3)
 mark('M-21 -12Q2 -15 13 -3M-1 6Q9 10 16 7','#75402c',1.2)
 end()
 mark('M774 281Q787 295 809 291M789 296Q800 300 808 297M804 320Q817 323 821 338','#8e4b35',1.3)
 fill('M827 275Q823 293 829 299L840 313L823 317L834 324L855 321L862 316Z','#ffe5a7')
 fill('M817 316Q822 326 832 324L838 321Q833 314 817 316','#8b4330')
 mark('M822 318Q829 316 834 322','#4b2923',2.4)
 fill('M804 346Q816 348 833 338Q849 346 830 349Q839 358 824 358Q819 352 804 346Z','#a6422c')
 mark('M803 345Q818 349 833 347','#3a1b19',2.2)
 mark('M826 353L833 352M835 327L853 323M810 208Q823 236 828 241',white,2.7)
 fill('M822 362Q806 362 804 358L818 368L824 379Z','#ac5e3e')
 fill('M728 291Q754 327 801 310Q776 332 785 360L791 375Q751 356 734 336Z','#81362c55')
 mark('M814 396Q783 399 752 379','#8d4531',1.8)
 for(let i=0;i<11;i++)oval(740+rnd(i)*58,282+rnd(27*i)*32,rnd(i)*1.35,.9,'#733025a4')
 const hair='M691 279C656 275 674 323 635 336C609 353 571 335 559 307Q512 292 545 244C518 214 552 181 562 169C563 133 619 88 657 102Q708 72 752 106C784 104 804 135 796 158Q826 176 804 222Q803 189 773 186C766 226 708 217 715 274L702 288Z'
 fill(hair,g(548,300,726,103,deep,ink,ink,'#242021','#653b2c'),ink,4)
 clip(hair)
 for(let j=0;j<47;j++){
  at(620+j*4.8,96+j*.86,.015*j,.89,1.12)
  mark('M37 -13C-72 34 14 62 -56 105S-39 190 -92 213',j%3?'#01060c96':'#dfa96b51',1.3+rnd(j));end()
 }
 end()
 oval(552,311,73,62,g(490,272,587,349,'#2d3b39',ink,ink),-.4,ink,4)
 for(let i=0;i<20;i++){
  at(542,306,i*.31,.6+.39*rnd(i))
  mark('M-2 -64Q86 -51 45 49Q65 -28 5 -21',i%3?'#030912':'#a1835d5a',1.5);end()
 }
 mark('M605 113Q648 88 689 112C735 67 804 128 790 151Q819 152 814 192M767 163Q774 208 735 216Q698 219 710 273M520 274Q456 278 494 339Q491 392 544 363M555 232Q512 203 568 166','#372424',2)
 mark('M661 101Q718 76 752 105Q794 103 799 153M788 133L800 156M791 165Q814 171 807 207','#f7bd66',2.5)
 fill('M713 284Q705 242 679 254Q653 264 681 299Q695 326 713 308',g(681,289,711,271,'#743b2d','#ce7951','#f5b871'),'#472326',2)
 mark('M681 280Q671 259 687 262Q704 266 698 284Q683 275 686 292Q694 300 701 295','#72332a',3)
 oval(700,308,7,8,honey,0,ink,2);oval(702,304,3,3,white)
 at(700,310,-.12*sin(t*2));oval(0,10,5,10,null,0,'#ffdb84',2.5);end()
 at(719,245,.07*sin(t*2.7));mark('M0 -13C-19 20 14 33 -3 51M9 -15C-18 5 29 33 0 55',ink,2);end()
}
function sleeves(lift){
 const blouse='M338 1100Q449 888 462 746Q412 570 509 448Q529 424 583 390L630 363Q671 380 709 451Q810 566 788 626L753 681Q718 746 822 1030Z'
 fill(blouse,g(441,659,766,504,ink,deep,'#36565a','#8a957e','#ece0af'),ink,4)
 hatch(blouse,395,365,437,679,'#0a263558',4,.31)
 fill('M642 391L691 443L756 595L724 478L679 412Z',deep)
 fill('M565 403L602 353Q677 366 709 458L744 543L683 482L661 507Z',g(566,371,701,494,'#ffefc6','#bfbb96','#61665a'),deep,3)
 mark('M580 389Q630 364 708 454M655 488L677 469L730 522','#ffecaf',3)
 const roll=s(2.47,5.69),armAngle=-.035-.765*lift+.09*sin(t*2.12)*lift-.12*s(7,10)
 at(667,724,armAngle)
 const fore='M-7 45Q-46 20 -22 -40Q55 -80 130 -55L281 -27L284 18Q155 32 31 51Z'
 fill(fore,g(141,-51,133,42,'#ffdf98','#d78850','#804334','#381f26'),ink,3)
 hatch(fore,-33,-16,301,77,'#501d265e',4,.54)
 mark('M154 -20Q207 -9 250 -12M241 -21Q248 0 245 12','#7e3b2c',1.6)
 at(265,-3,.18+.28*sin(t*2.8)*lift+.24*gate(4,5,6,7))
 for(let i=3;i>=0;i--){
  at(51,-14+i*10,.06+i*.067+.14*sin(t*2.82+i))
  fill('M-7 -12Q13 -16 36 -10L70 1Q81 7 66 11Q16 3 -9 10Z',g(4,-9,0,9,i?'#da9052':'#ffe9b1','#ac623c'),ink,2)
  mark('M38 -7L35 -1M56 1L68 5','#7a3e2f',1.3)
  end()
 }
 fill('M-10 -21Q23 -43 62 -29L67 -9Q59 0 57 22L4 23L-14 19',g(0,-33,4,17,'#ffeaad','#dd8b50','#80412c'))
 mark('M-13 -19Q15 -41 62 -29M-12 20L49 23','#3c191a',2)
 fill('M18 -19Q28 -39 35 -48Q47 -59 70 -54Q87 -49 68 -43L51 -39Q45 -15 35 -3',g(44,-51,54,-14,'#ffde93','#ce7b44'),'#6e3527',2)
 end()
 at(185-104*roll,0)
 fill('M-191 -35L-127 -45L-60 -61L-60 50L-157 53Z',g(-100,-58,-100,56,'#d6d3aa','#6a8378','#1c393e'),deep,2)
 const cuff='M-102 -62L-37 -62Q-7 -86 2 -50L-6 33Q-6 51 -29 56L-51 50L-83 53Z'
 fill(cuff,g(-78,-62,-83,55,paper,'#bab28d','#63716c','#1b3339'),ink,3)
 hatch(cuff,-100,-65,114,120,'#11293755',4,-.51)
 mark('M-23 -64Q-45 4 -31 53M-45 -51L-69 -12M-8 -61L-24 -13','#3d4e4c',3)
 mark('M-34 -61Q-7 -82 0 -46M-27 -61L-38 -23',white,4)
 at(-13,-49,.04-.4*(1-lift),lift,lift)
 if(lift>.05){
  const reach='M-158 -84L-132 -136Q-89 -91 -26 -52L-43 9Q-106 -29 -158 -84Z'
  fill(reach,g(-117,-102,-149,-37,'#ffd587','#a25435','#411e25'),ink,3)
  hatch(reach,-295,-149,293,161,'#4116266a',4,.6)
  fill('M-69 -67Q-26 -61 -5 -34Q10 -26 11 -7L-27 24Q-60 15 -76 -2',g(-13,-44,-55,11,'#ffeab1','#c67745','#87382c'))
  for(let i=0;i<4;i++){
   at(-5-i*11,-32+i*11,.1+.16*i+.15*sin(t*4+i))
   fill('M-16 4Q-8 -11 7 -7L31 7Q41 14 31 31Q23 38 22 20L0 15L-17 23',g(-1,-9,3,23,'#ffdf96','#b86841'),'#57251f',2)
   mark('M26 6L23 11M27 20L30 28','#ffd07c',2)
   end()
  }
 }
 end();end();end()
 const upper='M620 453Q553 421 522 496Q495 548 547 682Q542 701 565 719Q564 749 601 776Q633 811 711 749L689 670Q692 636 662 561Q652 470 620 453Z'
 fill(upper,g(514,602,678,535,'#081c29','#264349','#707f73','#fff0b6'),deep,3)
 hatch(upper,498,421,227,386,'#07192a6b',3.5,-.52)
 mark('M518 540Q528 429 608 448M543 664L600 685L566 640M571 721L634 734L600 713M663 574Q620 539 609 486','#031724ab',4)
 mark('M592 447Q642 446 655 535M555 675L603 691M598 706L636 714','#fff3bb',3)
}
function shot6(){
 background(6,parlour)
 fan()
 let lift=gate(.65,2.62,6.18,8.73)
 at(-10+15*cos(t*.81),4*sin(t*1.67))
 fill('M584 414Q625 354 615 279L700 300L753 364Q700 364 691 496Z',g(595,370,702,425,'#191622','#803d2c','#dc8946'),ink,3)
 at(644,324,.138+.15*gate(.7,3.1,4.7,7.8)+.022*sin(t*1.93))
 c.translate(-644,-324);profile();end()
 sleeves(lift)
 end()
 at(108,437)
 for(let j=0;j<6;j++){
  at(0,0,j*PI/3+1.52*t)
  fill('M0 0L1710 -394L1710 -241L0 0',g(341,0,1430,0,'#00182d00','#00102b6b','#00142f00'))
  end()
 }
 end()
 box(0,0,1600,1000,glow(960,170,539,'#ffda7e41','#f6b45800'))
 dust(149)
}
function unit(){
 at(810,428,-.179)
 c.transform(1,0,.18,.88,0,0)
}
function deck(){
 box(0,0,1600,1000,g(0,0,1600,950,ink,'#253637',ink))
 at(-63,81,-.24)
 for(let i=0;i<18;i++)box(i*118,-430,111,573,g(10,-200,140,175,'#655438','#ffdc95','#c89c64'),5)
 for(let i=0;i<18;i++)if(![1,5].includes(i%7))box(i*118+76,-430,64,467,ink,4)
 end()
 box(0,0,1600,1000,g(270,0,200,400,'#030f19af','#0a1020ce','#0d1819'))
 unit()
 box(-918,-366,1586,965,ink,50)
 box(-918,-256,1586,822,g(-918,439,625,567,ink,'#252931',ink,ink,'#102630'),37)
 for(let i=0;i<23;i++)box(-868,422+i*5,1465,2,i%3?'#000912':'#5b635c55',1)
 box(-928,-388,1588,834,g(-810,-218,486,519,'#765a3b','#d1b678','#292928','#997b4d','#c7c3a2','#353c3a'),35)
 box(-924,-382,1580,821,g(-860,-290,577,355,ink,'#2f3534','#192429',ink,'#0f1c24'),33)
 for(let i=0;i<1900;i++){
  const x=rnd(i)*1450-886,y=rnd(i+21.45)*768-361
  line(x,y,x+65*rnd(9*i),y,i%2?'#fcffc31c':'#00081566',.5)
 }
 for(let i=0;i<39;i++){
  box(-857,-315+i*17,411,13,'#575549',6)
  box(-857,-317+i*17,411,13,ink,6)
  for(let j=0;j<22;j++)box(-852+j*18,-317+i*17,2,12,'#1a2022')
 }
 box(-404,-323,779,461,ink,21)
 box(-399,-318,766,444,g(-364,-308,150,124,'#9a845e','#313638',ink,'#596562'),19)
 box(-393,-311,754,435,g(-364,-308,150,124,'#37474a',ink,'#111b1f'),13)
 box(-347,-282,666,380,'#000408',12)
 box(-338,-275,647,360,g(-310,-292,106,115,'#303c40',ink,'#151f22'),14)
 for(let i=0;i<17;i++)box(-317,-184+i*9,609,3,'#030710')
 box(-283,-241,539,283,g(-278,-242,190,-33,'#f3d99d','#cbb783','#fff0c3','#b19c6e'),16)
 for(let i=0;i<300;i++){
  const x=rnd(i)*490-274,y=rnd(i+11.55)*265-237
  line(x,y,x+24*rnd(i),y-.4,'#7549304d',.9)
 }
 box(-283,-202,539,21,'#cc3323')
 box(-283,-174,539,6,'#da4324')
 box(-283,4,539,25,'#a62920')
 box(-226,-162,429,154,'#1b1e20',38)
 box(-193,-142,361,114,'#060912',36)
 for(let x of [-314,286])for(let y of [-249,61]){
  oval(x,y,12,12,ink);oval(x,y,9,9,'#888172');line(x-5,y+5,x+5,y-5,ink,3)
 }
 for(let x of [400,503]){
  box(x,-309,89,431,'#111417',7)
  box(x+31,-259,20,330,ink,4)
  for(let i=0;i<35;i++)box(x+7,-256+9.4*i,i%5?10:18,1.7,'#ada681')
  const y=x===400?-167:-97
  box(x+15,y,58,75,'#02060c',4)
  box(x+15,y-11,58,61,g(x,y-11,x,y+50,'#707573','#0b1318','#3b3f3c'),3)
  box(x+15,y+17,58,5,paper)
 }
 box(-391,173,825,214,ink,16)
 box(-388,177,815,204,'#3e4545',9)
 box(-383,181,803,194,'#00040b',9)
 for(let i=0;i<21;i++){
  box(452,177+i*9,124,3,i%3?'#48504c':'#9c9a79',2)
 }
 for(let x of [-887,619])for(let y of [-345,391]){
  oval(x,y,18,18,ink);oval(x,y,12,12,'#546060');line(x-7,y-7,x+7,y+7,ink,4)
 }
 end()
}
function reel(x,angle){
 at(x,-85,angle)
 oval(0,0,67,67,ink,0,'#434b47',2)
 oval(0,0,55,55,'#c1b290',0,ink,2)
 oval(0,0,44,44,ink)
 for(let j=0;j<6;j++){
  c.rotate(PI/3)
  box(-7,32,14,17,'#dbccad',2)
  box(0,11,10,20,'#586368',2)
  line(0,12,0,30,'#f3deaf',1.5)
  line(-6,52,6,52,'#5b4c3a',2)
 }
 oval(0,0,18,18,'#1a2327',0,'#797b6e',2)
 oval(0,0,8,8,ink)
 end()
}
function keys(down){
 for(let j=0;j<6;j++){
  const hot=j===1,d=(hot||j===2)?down:0
  at(-370+131*j,182+24*d,0,1,1-.118*d)
  box(0,0,122,184,hot?'#64201c':'#4a4d46',7)
  box(0,5,122,173,hot?'#771812':'#272e2d',5)
  box(1,-12,120,149,g(0,-9,0,145,...(hot?['#ec8a4c','#d92818','#f23c1e','#ff6e3a']:['#cec4a1','#746f5c','#aba88d','#e7d7b5'])),7)
  for(let k=0;k<7;k++)line(5,86+k*6,117,86+k*6,hot?'#961b0b':'#5b5144',1.5)
  line(4,-7,116,-7,paper,2)
  line(7,133,114,133,'#fff5be',2.3)
  if(hot)oval(61,39,20,20,'#88151a',0,'#ffd299',2)
  else if(j===0)box(45,22,32,32,'#2b2d27')
  else if(j===5){box(44,20,11,37,deep);box(64,20,11,37,deep)}
  else{
   at(59,40,0,j===3?-1:1,1)
   if(j===2)fill('M-15 -21L23 0L-15 21Z',deep)
   else fill('M-27 -18L0 0V-18L28 0L0 18V0L-27 18Z',deep)
   end()
  }
  end()
 }
}
function hand7(){
 const hand='M-725 214Q-550 183 -443 91C-393 52 -333 11 -272 9L-171 -21Q-129 -29 -101 -21Q-66 -23 -38 -30Q-3 -34 9 -12Q19 11 -18 23L-110 47L-164 67L-204 103Q-185 117 -146 184Q-117 215 -92 225Q-87 248 -118 259Q-139 261 -171 229L-263 190Q-343 240 -444 259L-675 401Z'
 fill(hand,g(-326,10,-233,248,'#ffe8a4','#d48951','#7b3a2c','#311c21'),ink,5)
 hatch(hand,-630,-60,673,462,g(-290,-10,-265,155,'#92281810','#190d1e88'),4,.38)
 mark('M-627 188Q-500 151 -440 91Q-334 9 -274 12L-170 -19M-147 -23L-107 -19Q-58 -22 -36 -28Q-5 -32 6 -13','#fff1af',5)
 fill('M-53 -20Q-22 -35 -9 -20Q-2 -11 -11 -6L-46 6Q-57 0 -53 -20Z',g(-31,-23,-28,5,'#fff1c3','#d5845a'),'#a85c35',2)
 mark('M-49 -19L-23 -25M-27 -7L-10 -12',white,2)
 mark('M-98 -13Q-85 -4 -85 17M-90 -13L-83 1M-159 -13Q-147 -8 -145 16M-155 -5L-151 10M-189 33Q-231 35 -240 58M-336 81L-226 31M-208 101Q-267 98 -304 177M-176 195L-193 209M-122 240L-136 251','#632524',2.6)
 mark('M-111 30L-87 23M-385 77Q-320 52 -266 29M-207 36L-181 26','#ffdb89',2)
 for(let j=2;j>=0;j--){
  at(-245-j*54,64+j*31,.26+.13*j+.049*sin(t*2+j),1-j*.06)
  fill('M-60 5Q2 -34 41 -18L93 19Q109 25 110 43L100 125Q97 138 81 140Q61 141 63 117L66 72L28 60L-31 82',g(51,-20,15,92,'#ffcf80','#be6940','#783728','#311b23'),'#33181a',3)
  mark('M-15 -11Q21 -28 42 -14L88 17M104 39L106 51','#ffe0a1',3)
  mark('M91 27L76 39M87 24L80 26M71 82L95 85M67 75L89 80M33 -7L22 11','#71312a',2)
  fill('M73 104L93 105L90 128Q79 139 70 129Z','#b66342','#633026',1.4)
  end()
 }
}
function shot7(pulse){
 background(7,deck)
 const press=s(4.29,4.55),d=press+.12*gate(4.51,4.57,4.58,4.68),u=Math.max(0,t-4.58)
 unit()
 let a=-u*2.22
 reel(-146,a);reel(119,1.71*a+.4)
 box(-57,-119,90,67,'#292626',3)
 for(let j=0;j<14;j++)box(-49+j*5.4,-117,1, j%3?7:13,'#d6b777')
 line(-9,-55,9,-119,'#97603b',2)
 c.save();c.beginPath();c.roundRect(-345,-279,660,375,12);c.clip()
 const x=-442+85*t+55*sin(1.6*t)
 box(-351,-284,680,398,g(x,-90,x+192,10,'#1952691f','#ecdfaa3a','#fff6d13d','#3d675a10'))
 for(let j=0;j<6;j++)line(x-113+57*j,115,x+125+57*j,-305,'#d7fff215',j%2?2:49)
 for(let j=0;j<27;j++){
  const q=595*rnd(j)-339,y=-279+rnd(j+8)*343
  line(q,y,q+32*rnd(j+3),y+1.5,'#ffffda44')
 }
 end()
 keys(d)
 oval(-232,144,16,15,ink)
 oval(-232,144,11,10,u?'#ff3921':'#53171b')
 if(u){
  oval(-234,142,6,6,'#fff8b4')
  const R=98+27*pulse
  box(-232-R,144-R,R*2,R*2,glow(-232,144,R,'#ff6b20ba','#fe311644','#ef200000'))
 }
 const approach=gate(.5,3.01,4.97,7.46)
 at(-165-764*(1-approach),210+25*d+157*(1-approach)+11*sin(2.32*t)*(1-press),-.41+.07*sin(t*1.4))
 c.translate(0,-64*gate(.3,2.03,3.73,4.29))
 hand7()
 end()
 end()
 box(0,0,1600,1000,glow(773,363,856,'#03475200','#02071211','#020812ad'))
 dust(48)
}
export function release(){bg=null;scene=null;paths.clear()}
export function paint(ctx,id,seconds,pulse=0){
 c=ctx;t=seconds
 at()
 c.lineCap=c.lineJoin='round'
 if(id===4)shot4()
 else if(id===5)shot5()
 else if(id===6)shot6()
 else if(id===7)shot7(pulse)
 end()
 c=null
}
