let c, shot, plates = {}
const {PI, sin, cos, exp, pow, sqrt} = Math
const ink='#06090e', gold='#f0ac54', milk='#fff1cb'
const hash=i=>{let n=sin(i*18.9131+.0442)*43652.6731; return n-Math.floor(n)}
const sat=x=>Math.max(0,Math.min(1,x))
const ease=(a,b,t)=>{let q=sat((t-a)/(b-a));return q*q*(3-2*q)}
const bell=(x,w)=>exp(-x*x/(w*w))
function save(x=0,y=0,r=0,s=1,h=s){c.save();c.translate(x,y);if(r)c.rotate(r);if(s!==1||h!==1)c.scale(s,h)}
function pop(){c.restore()}
function grad(g,stops){stops.forEach((k,i)=>Array.isArray(k)?g.addColorStop(k[0],k[1]):g.addColorStop(i/(stops.length-1),k));return g}
const L=(x,y,X,Y,...a)=>grad(c.createLinearGradient(x,y,X,Y),a)
const X=(x,w,...a)=>L(x,0,x+w,0,...a)
const Y=(y,h,...a)=>L(0,y,0,y+h,...a)
const R=(x,y,r,...a)=>grad(c.createRadialGradient(x,y,0,x,y,r),a)
function paintPath(p,f,s,w){if(f){c.fillStyle=f;c.fill(p)}if(s){c.lineWidth=w;c.strokeStyle=s;c.stroke(p)}return p}
const P=(d,f,s,w=1)=>paintPath(typeof d==='string'?new Path2D(d):d,f,s,w)
const S=(d,s,w)=>P(d,null,s,w)
function line(x,y,u,v,s,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=s;c.lineWidth=w;c.stroke()}
function E(x,y,r,h,f,s,w=1,a=0){let p=new Path2D();p.ellipse(x,y,r,h,a,0,PI*2);return P(p,f,s,w)}
function B(x,y,w,h,f,r=0,s,d=1){
 if(!r&&!s){c.fillStyle=f;c.fillRect(x,y,w,h);return}
 let p=new Path2D();p.roundRect(x,y,w,h,r);return P(p,f,s,d)
}
function glow(x,y,r,f){B(x-r,y-r,2*r,2*r,R(x,y,r,f,f[0]==='#'?f.slice(0,7)+'00':'transparent'))}
function plate(name,w,h,fn){
 if(!plates[name]){
  let a=typeof OffscreenCanvas!=='undefined'?new OffscreenCanvas(w,h):document.createElement('canvas')
  a.width=w;a.height=h;let old=c;c=a.getContext('2d');c.lineJoin='round';c.lineCap='round'
  fn();c=old;plates[name]=a
 }
 return plates[name]
}
export function release(){for(let a of Object.values(plates))a.width=a.height=1;plates={};shot=null}
function flecks(x,y,w,h,count,len,col='#ffebba25',angle=0){
 for(let i=0;i<count;i++){
  let u=x+w*hash(i*3),v=y+h*hash(i*3+1),l=len*hash(i*3+2),a=angle+hash(i*87)*.17
  line(u,v,u+cos(a)*l,v+sin(a)*l,i%4?col:'#00000924',hash(i*.621)*1.65+.3)
 }
}
function dust(t,d=1){
 save();c.globalCompositeOperation='lighter'
 for(let i=0;i<165*d;i++){
  let x=hash(267*i)*1630+28*sin(i+t*.46)+11*t,y=((hash(i+8)*1120+16*t*(hash(i*3)-.27)+18*sin(i+1.3*t)+1120)%1120)-60
  let r=pow(hash(i+36),4)*3+.6
  c.globalAlpha=(.24+.46*pow(cos(i+t*.8),4))*(.2+.8*bell(x+y*.54-1050,390))
  if(r>2.6)glow(x,y,r*3,'#ffc25f5a')
  line(x,y,x+r*.7,y-r*.38,i%5?'#ffda89':'#bde7de',r)
 }
 pop()
}
function shade(k=.8){
 save(800,475,0,1,.8)
 c.globalAlpha=k;B(-1000,-750,2000,1500,R(0,0,1000,'#02080c00',[.46,'#02070c15'],'#010509ff'))
 pop()
}
function screw(x,y,r,a=0){
 save(x,y,a,r/10)
 E(1,2,11,11,ink,'#e6ac583d',1)
 E(0,0,9,9,L(-5,-7,4,10,'#fff3bb','#a56a3a','#402824','#c89755'))
 line(-8,2,8,2,'#fff3c989',1.4);line(-9,0,9,0,ink,2.4)
 pop()
}
function mechanism(){
 B(0,0,2400,1450,X(0,2350,'#051821','#133739','#705134','#29272a','#083039'))
 for(let x=22;x<2450;x+=290){
  save(x,350,-.07)
  B(-25,-500,44,1200,X(-25,44,ink,'#5a432a','#382120','#da9355','#41291e'),21)
  for(let i=0;i<4;i++)screw(-6,-180+i*235,15,i+x)
  pop()
 }
 for(let i=0;i<23;i++){
  let x=200*i-800,b=hash(i)
  line(x,-50,x+1100,880,'#120c0f53',8);line(x+4,-50,x+1104,880,'#ffae6352',2)
  line(x+12,-50,x+1112,880,b>.5?'#ffcf8b72':'#2d2121',2)
 }
 B(0,270,2400,62,Y(270,62,'#161719','#c4904a','#4d3426','#130e15'))
 B(0,325,2400,25,'#751f1b')
 for(let i=0;i<32;i++){
  save(23+i*79,0,.024)
  for(let j=0;j<3;j++){
   let x=j*19
   B(x-3,0,8,1150,'#09071495')
   B(x,0,4,1150,X(x,4,'#2c2723','#ffdfa3','#865a42'))
   line(x+1,200+hash(i+j)*100,x+1,480,'#fff4bb80',1.7)
   screw(x,192+j*26,8,i*j)
  }
  pop()
 }
 flecks(0,0,2400,1000,5900,6)
 B(0,0,2400,1400,Y(60,1050,'#000918df','#21121530','#041518da',ink))
 B(0,680,2400,120,Y(680,120,'#140e11','#5b3926','#cf7745','#362018','#090a10'))
}
function felt(){
 save(70,98)
 B(-9,18,20,435,X(-9,20,'#2d181a','#d19b5c','#f0d396','#ac6c3d','#54291b','#1c1114'),5)
 line(-5,66,-5,420,'#fae8b87d',1.2)
 for(let i=0;i<23;i++)line(hash(i)*14-7,70+i*14,hash(i)*14-7,90+i*14,'#3825204d')
 B(-14,62,30,33,X(-14,30,'#462423','#a97648','#552921','#20171b'),7)
 S('M-9 88Q0 91 10 88 M-10 93Q-1 96 11 93','#f1af69',1.2)
 let wool=P('M-34 21C-39-17-36-57-17-70C2-83 29-72 38-53C48-31 43 3 35 25L21 63Q7 82-17 65Z',
 L(-21,-64,36,46,'#ffefc3','#dfb981','#986344','#644035','#2f1b19'),ink,2)
 save();c.clip(wool)
 P('M-5-80Q-35-52-14 23L0 76L-40 78L-54-80Z',X(-36,24,'#9f724f','#ebc491','#f6db99','#ca925e'))
 S('M-20 54Q-40-18-28-53Q-18-76 5-73','#fff9d2',4)
 P('M-8 29C-22-26-9-53 11-53C35-53 46-19 33 17L18 61L1 62Z','#bf4331','#ffcf87',1.7)
 P('M-4 23C-16-22-5-44 11-44C32-44 41-18 30 15L17 60L3 64Z',L(2,-46,9,65,'#774128','#d88c4e','#743920','#30191c'),'#421617',2)
 S('M6 43Q-11-23 9-34Q31-31 24 4 M3 24Q-5-27 8-28 M15-19Q6-18 12 22','#f1a6546b',1.4)
 flecks(-42,-78,92,155,980,3.7,'#fff7d24a',-.5)
 pop()
 for(let i=0;i<30;i++){
  let a=PI+i*.093,x=35*cos(a),y=28*sin(a)-46
  line(x,y,x-2+hash(i)*6,y-6*hash(i*9),'#ffeeae70',.9)
 }
 pop()
}
function damper(){
 save(0,0)
 B(35,184,7,300,X(35,7,'#452a23',milk,'#865132'))
 B(12,4,58,195,X(12,58,'#31201b','#d59553','#41241c','#191219'),5)
 B(8,5,27,196,X(8,27,'#919477','#496358','#253325','#201715'),4)
 B(36,5,31,196,Y(5,196,'#c98945','#60341c','#1d1212'),6)
 flecks(8,5,57,186,500,7,'#ffdd8621',1.49)
 screw(49,154,8,2)
 pop()
}
function rail(){
 B(0,86,2400,600,Y(90,425,'#791c15','#503522','#100d12','#07181d',ink))
 for(let i=0;i<32;i++){
  save(i*79,8)
  B(-16,10,32,110,X(-16,32,'#50402b','#deb97b','#463021','#36231c'),4)
  B(-27,4,55,36,X(-27,55,'#2e1e19','#9a7445','#523220','#120f12'),5)
  screw(0,19,11,i*5)
  P('M-13 31L-11 71L14 74L13 31','#40281b')
  S('M-3 64C16 44 29 61 32 92L47 156','#b07647',3)
  S('M-4 62C16 42 29 59 32 92','#ffe6aa',1.1)
  B(-30,79,42,114,X(-30,42,'#211519','#cc9156','#64402c','#0c0c0e'),5)
  for(let j=0;j<10;j++)line(-30,97+j*4,11,100+j*4,'#17171a',2.5)
  pop()
 }
 B(0,159,2400,31,Y(159,31,'#ee583d','#972116','#301515'))
 B(0,185,2400,115,Y(185,115,'#03141b','#2a4a46','#0a141b','#061117','#244141','#06090e'))
 B(0,193,2400,5,'#fbe2a673')
 for(let i=0;i<9;i++)screw(95+i*311,234,21,i*31)
 flecks(0,165,2400,158,3900,20,'#f9ebc71f')
}
const voice=[0,3,4,7,5,4,2,3,0,-2,0,5,9,7,5,2,3,4,6,4,3,1,-1,-3]
function playing(i,t){
 let n=Math.floor(t/.31),p=0
 for(let j=n-3;j<=n+1;j++){
  let a=t-j*.31-.018*sin(j*3)-.013*cos(j)
  if(voice[(j+240)%24]===i||(!(j%2)&&(-5+(j*3%7+7)%7-3)===i)||(!(j%4)&&i===voice[(j+240)%24]-3))
   p+=ease(-.105,-.012,a)*(1-ease(.016,.195,a))+.184*bell(a-.25,.056)
 }
 return sat(p)
}
function rays(t,k){
 save();c.globalCompositeOperation='lighter';c.globalAlpha=k
 c.transform(1,0,-.53+.017*cos(t*.58),1,0,0)
 for(let [x,w,col] of [[1080,652,'#ff952f23'],[991,157,'#ffe19e1a'],[1446,200,'#59d8e01b'],[775,73,'#fff1b50e']]){
  x+=27*sin(t*.65+x)
  B(x-w*.5,-70,w,1150,X(x-w*.5,w,col.slice(0,7)+'00',col,col.slice(0,7)+'00'))
 }
 pop()
}
function action(t,pulse){
 let back=plate('back',2400,1450,mechanism),hammer=plate('hammer',150,580,felt),pad=plate('pad',80,488,damper),bar=plate('bar',2400,465,rail)
 B(0,0,1600,1000,ink)
 save(800,460+22*sin(t*.5),-.155+.022*sin(t*.37),1.08+.012*t)
 c.transform(1,-.01,-.085,1,0,0)
 c.translate(-1050-29*t,-556)
 c.drawImage(back,0,0)
 for(let i=28;i>=3;i--){
  let a=playing(i-15,t+.027)
  c.drawImage(pad,i*79-26-28*a,316-4*a)
 }
 B(0,0,2400,1200,Y(125,780,'#06182244','#160f1468','#07161b96'))
 for(let i=28;i>=3;i--){
  let a=playing(i-15,t)
  save(i*79+1,818,.147+.014*sin(i*72)-a*.203,.99,1+.017*hash(i)+.169*a)
  c.globalAlpha=.28
  E(36,-421,47,81,'#070911',null,0,-.19)
  B(24,-395,18,400,'#070911')
  c.globalAlpha=1
  c.drawImage(hammer,-70,-525)
  if(a>.01){c.globalCompositeOperation='lighter';glow(-7,-441,82,`rgba(255,193,85,${.19*a})`)}
  pop()
 }
 c.drawImage(bar,0,790)
 B(0,0,2400,1350,X(230+t*25,1810,'#01111cf8','#04233197','#43201000','#0121327d','#020f19fe'))
 B(0,0,2400,1350,Y(165,880,'#08091455','#17081000','#03070c1a','#02080cf3'))
 pop()
 rays(t,.93)
 save();c.globalCompositeOperation='lighter';c.globalAlpha=.54+pulse*.38
 glow(932+83*sin(t*.43),226,520,'#ff9e432e');glow(246,560,540,'#2db5b226')
 pop();dust(t);shade()
}
export function paint(ctx,id,t,pulse=0){
 if(shot!==id){release();shot=id}
 c=ctx;save();c.lineCap='round';c.lineJoin='round'
 if(id===45)action(t,pulse)
 else if(id===46)duet(t,pulse)
 else uncase(t,pulse)
 pop()
}
function arm(dark){
 const colors=dark?['#102b34','#142c35','#060911','#102328','#050810','#03141e']:['#60827f','#efe9cb','#b3a789','#eee0b5','#7a6d58','#3d4c4b']
 P('M-57 74Q-70 80-72 162Q-99 207-83 254Q-107 292-85 316L-102 618L-111 1510H172L169 618L124 256Q112 217 99 210C105 171 93 115 62 68Q9 88-57 74Z',X(-86,200,...colors),ink,2)
 P('M-76 161Q-30 184 75 152Q-33 210-53 244Q-47 202-76 161 M38 182Q61 170 70 151L98 283L58 235L70 435L35 284Q72 246 38 182M-87 258L-41 228L-64 291L4 253L-79 361L-66 307Z','#000a135e')
 S('M-84 227Q-81 194-70 178M-85 313Q-96 292-82 260L-27 221 M-72 350Q-39 283 1 261M101 256L125 339M49 209L68 278',dark?'#376064':'#fff5d6b0',2.7)
 P('M-66 72Q-36 95 61 64L84 142Q25 196-77 164Z',X(-72,153,...colors),'#1215229e',1.5)
 S('M-65 79Q-11 96 59 72M-71 157Q15 184 79 138',dark?'#386368':'#fff8dd',2)
 S('M-65 82Q-11 99 59 75M-71 154Q15 181 79 135M14 86L28 164','#25253079',1.3)
 E(2,126,10,11,dark?'#102129':'#f7f0d3','#1a1416ae')
 E(4,124,4,4,'#201616bd')
}
function digit(x,y,dx,dy,w,bend,thumb=false){
 let a=Math.atan2(dx,-dy),h=Math.hypot(dx,dy)
 save(x,y,a,w/16,h/112)
 let b=bend
 let path=P(`M-18 9 Q-18 -9 ${b-16} -42 Q${b-16} -55 ${b*.5-14} -68 C-15 -83 -13 -101 -9 -108 Q-1 -116 8 -110 Q14 -105 13 -84 L${b+15} -48 Q${b+14} -15 19 7Z`,X(-16,34,'#ffdb95','#e7a268','#c37b50','#914830','#4a2523'),'#3c201c',1.3)
 save();c.clip(path)
 P(`M-25 -113L5 -114 Q-6 -100 -4 -84L${b-8} -51L${b+3} -45L${b-10} -42L-8 4L-24 8Z`,'#ffecae56')
 B(-25,-113,50,119,Y(-113,119,'#6c261c52','#fee79e21','#f7b36018','#75342032'))
 pop()
 P('M-9 -92 Q-9 -109 -4 -110 Q4 -112 7 -106 L8 -94 Q3 -87 -9 -92Z',Y(-110,20,'#ffe4b2','#d47753','#d99878'),'#824330',.8)
 S('M-8 -101Q-8 -111 2 -109','#fff4cb',1.7)
 S(`M${b-10} -56q8 4 17 1M${b-9} -52q6 3 10 2 M-8 -81Q0 -77 7 -80`,'#773c2a88',1)
 S(`M-12 -80L${b-13} -56M${b-13} -43L-14 -18`,'#fff3c9bb',1.8)
 if(thumb)S('M6 -71Q13 -51 10 -41','#501e1b72',1.8)
 pop()
}
function hand(v,black=false,stretch=0,grip=0){
 P('M-43 128L-47 71Q-64 33-60-44Q-41-66-22-60L53-40Q73-28 64 18L46 73L52 142Z',X(-60,128,'#ffce8e','#c57b53','#a25a3c','#633125','#2a1a1a'),'#3e211d',2)
 digit(-53,13,-62-12*stretch+12*v[0]+45*grip,-55+18*v[0]+10*grip,19,-3,true)
 P(`M-35 72Q-57 58-70 28Q${-79+7*grip} 7 ${-82+11*grip}-3Q-61-5-57-36L-13-46L0 25Z`,L(-79,0,-13,29,'#e8a66a','#bf7248','#8f432e'))
 for(let i=0;i<4;i++){
  let u=v[i+1]
  digit([-42,-9,24,51][i],[-49,-57,-51,-34][i],[-23,-3,19,38][i]*(1+.37*stretch-.42*grip)+u*(i<2?6:-7),[-106,-119,-109,-87][i]+u*31,16.4-i*.8,[-3,-1,2,4][i]+u*3)
 }
 P('M-58-44Q-58-63-39-61Q-17-61-10-66Q10-65 20-58Q38-54 44-44Q63-41 65-20Q72 12 49 65L51 93Q-6 116-46 94Q-47 74-57 53L-74 18L-44 30Z',L(-47,-30,37,81,'#e8a667','#d58b58','#a25a3f','#844732','#66312b'))
 P('M-72 15Q-41 49-40-32L-31-42L-28-11L-16 66L-27 78Q-44 67-56 42Z','#ffd68549')
 P('M55-25Q79 0 43 76L40 55L19 46Q44 45 55-25M-27-52L-18-30L-17 19L-28-26Z','#5425215e')
 for(let i=0;i<4;i++){
  save([-42,-9,23,49][i],[-48,-55,-46,-29][i]+6*v[i+1],(i-1)*.18)
  P('M-13 6Q-12-16 2-11Q10-8 11 1Q-3-1-6 14L-1 87Q-9 49-13 6',Y(-11,96,'#ffdf9551','#f3b87637','#fdd99700'))
  S('M-11 3Q-8-9-1-7','#ffedb477',2)
  S('M8 2Q6 19 11 42M9 4Q11-2 8-6','#68282446',1.3)
  pop()
 }
 S('M-48 26Q-35 51-18 56M-12 58Q0 63 6 70Q15 85 31 80M36-8Q41 5 33 11Q25 16 29 32','#5f513d65',1.4)
 S('M-52 50L-43 75 M-75-4Q-62 1-57-15','#ffdd9d88',1.4)
 arm(black)
}
const ebony=i=>[0,1,3,4,5].includes((i+70)%7)
function white(){
 B(0,0,39,338,Y(0,338,'#352720','#938268','#daca9e','#e5dab4','#fff2c7'),3)
 B(0,337,39,15,Y(337,15,'#58402c','#bd955e','#261b1a'),2)
 line(2,0,2,332,'#fff5cf7d',1.8)
 line(3,332,36,332,'#ffffe2',2)
 line(36,0,36,333,'#4b35244d',2)
 flecks(0,0,37,332,145,12,'#9c713624',1.45)
}
function blackKey(){
 B(0,1,26,218,Y(1,218,'#08080c','#140f0f','#292222','#0b090b'),4)
 B(1,1,22,199,Y(1,199,'#06060b','#192028','#0f1417','#42332b'),4)
 line(2,11,2,195,'#bda076ad',1.6);line(4,198,21,198,'#dbc798',2)
 line(1,201,1,212,'#ffe3b29d',1.3);line(24,197,24,215,'#41322a',2)
}
function piano(){
 B(0,0,2400,1500,Y(0,1500,'#071a21',ink,'#120c12',ink))
 B(0,175,2400,320,Y(175,320,'#061721','#10252b','#08151b','#07090c'))
 save(0,481,0,1,-.66);c.globalAlpha=.17
 for(let i=0;i<60;i++) {save(i*40,0);white();pop()}
 for(let i=0;i<60;i++) if(ebony(i-9)){save(i*40+27,0);blackKey();pop()}
 pop()
 B(0,146,2400,315,Y(146,315,'#061016','#041118cc','#01101824'))
 for(let [y,h] of [[174,61],[434,39],[835,59],[911,28]]){
  B(0,y,2400,h,Y(y,h,'#4f4635','#02070a','#14262a','#06090e','#130e11'))
  B(0,y+2,2400,3,X(0,2400,'#221c20','#98703c','#e1bf78','#151415'))
  flecks(0,y,2400,h,750,32,'#ffd18a12')
 }
 B(0,469,2400,12,'#8c241b')
 B(0,831,2400,8,'#551318')
 for(let i=0;i<60;i++){save(i*40,480);white();pop()}
 for(let i=0;i<60;i++)if(ebony(i-9)){
  save(i*40+27,480)
  P('M-18 0L16 0L41 221L25 227L-5 224Z',X(-11,52,'#16172624','#191324a5','#29161e54'))
  blackKey();pop()
 }
 B(0,480,2400,68,Y(480,68,'#120913d4','#06090c00'))
}
function bow(ghost=false){
 P('M-1090-20Q-557 12 64-23L126-23L125-14Q-512 20-1070-11L-1088 21L-1105 20L-1109-25Z',Y(-23,43,'#441d14','#c66c34','#41211c','#100e15'),ghost?'#ddfbfb':'#241516',1.8)
 S('M-1107-25Q-520 11 126-23','#ffc782',1.7)
 B(-1099,16,1130,8,Y(16,8,'#a3744a',milk,'#f2d992'))
 for(let i=0;i<5;i++)line(-1094,20+i,16,18+hash(i)*7,'#fff9dc',.65)
 B(-94,-21,102,13,X(-94,102,'#958b74','#f3d89c','#956543','#1e1417','#483128'),3)
 for(let i=0;i<32;i++)line(-94+i*2.1,-20,-95+i*2.1,-10,'#060a0f97',.9)
 P('M-7-14L86-17L88 26L-4 27L-4 17Q26-3-7-6Z',X(-4,91,'#19171b','#302822','#0b0a0d'),gold)
 E(53,6,9,9,'#bce1ca','#f7b86a',2)
 B(-8,13,17,14,Y(13,14,'#534639',milk,'#826851'))
 B(118,-25,28,13,X(118,28,'#ffdd95',ink,'#d0b27b',milk))
}
function apparition(t,pulse){
 let q=ease(.55,3.4,t)*(1-ease(9.4,11.5,t))
 if(!q)return
 save(800+28*sin(t*.87),374,.24+.041*sin(t))
 c.globalCompositeOperation='screen'
 c.globalAlpha=q*.44
 B(-94,-780,188,1600,X(-94,188,'#00202a00','#13657780','#26888696','#033a4400'))
 for(let i=-3;i<=3;i+=2){
  let x=i*17
  line(x*.71,-750,x*1.41,740,'#84ffea55',9)
  line(x*.71,-750,x*1.41,740,'#faffed',3-i*.47)
  line(x*.71+3,-750,x*1.41+8,740,'#f4d58c',1)
 }
 let slide=224+154*cos(2.32*t+.43*sin(t*2.7))+42*sin(4*t)
 for(let i=2;i>=0;i--){
  save(slide+i*14*sin(t*2),-18+36*sin(1.61*t)+i*11,-.052+.116*sin(t*2.34-i*.08))
  c.globalAlpha=q*(i?.11:.77)
  bow(true)
  if(!i){
   glow(10,0,206,'#44dbdb66')
   save(-8,-78,-2.91+.12*cos(t*2.3),.88)
   c.globalAlpha=q*.8
   let child=plate('child',300,800,()=>{
    save(150,158)
    P('M-38 20Q-40 192-99 380L-92 650H126L105 437Q47 181 43 2Z',Y(2,610,'#93b4a7','#325557','#06384800'))
    S('M-38 36Q-40 192-99 380M105 437Q47 181 43 16',Y(2,400,'#dcfbdd','#acd1be00'),2)
    digit(-37,12,-47,-77,18,-13)
    for(let j=0;j<4;j++)digit(-42+j*28,-43+4*j,-26+17*j,-78+3*j+7*cos(j),15,8)
    P('M-56-42Q-47-58-25-59L9-59Q46-51 54-26Q69-6 42 64Q-7 82-40 64Q-54 56-56-42Z',L(-64,-43,53,51,'#e4bd93','#b7815e','#93b4a7'))
    S('M-51-42Q-42-49-39-46M-13-46L-5 5M15-47L21-18M36-35L40-13','#f7dfb287',3)
    pop()
   })
   c.drawImage(child,-150,-158)
   pop()
  }
  pop()
 }
 c.globalAlpha=q*(.36+pulse*.38);glow(0,0,245,'#82eada86')
 pop()
}
function duet(t,pulse){
 const pianoLayer=plate('piano',2400,1500,piano)
 save(800,489,-.088+.043*sin(t*.28),1.11+.015*t)
 c.translate(-1200-14*sin(t*.86),-705+12*sin(t*.81))
 c.drawImage(pianoLayer,0,0)
 let hands=[]
 for(let sign of [-1,1]){
  let tt=t+(sign<0?.087:0)
  let x=1200+sign*(139+35*sin(tt*1.6+sign)+14*sin(tt*4)),y=757+32*sin(tt*2+sign)+9*sin(tt*6)
  let a=sign*(-.15+.143*sin(tt*1.9+sign))
  let v=[0,0,0,0,0]
  let beat=sign>0?.31:.62
  for(let j=Math.floor(tt/beat)-2;j<=Math.floor(tt/beat)+1;j++){
   let age=tt-j*beat-.026*cos(2*j)
   let u=ease(-.107,-.011,age)*(1-ease(.028,beat*.86,age))
   let i=[1,2,0,3,4,1,3,2,1,3,0,2][(j+120)%12]
   v[i]+=u;if(sign<0)v[(i+2)%5]+=u*.85
  }
  for(let i=0;i<5;i++)if(v[i]>.04){
   let xx=x+sign*[-106,-61,-12,42,81][i]
   let k=Math.floor(xx/40)
   B(k*40,702,39,130,'rgba(67,32,20,'+(.38*v[i])+')')
   B(k*40,813,39,6*v[i],'#d2b075')
  }
  hands.push([x,y,a,sign,v])
 }
 B(0,0,2400,1500,X(440,1520,'#011321f4','#053044b0','#3820100a','#042336ad','#031722f8'))
 B(0,480,2400,360,L(828,480,1554,777,'#01121a91','#fff0af43','#003246a0','#ffea9b36','#04243596'))
 for(let [x,y,a,sign,v] of hands){
  save(x+11,y+18,a,sign,1)
  E(0,0,172,214,R(0,-24,188,'#1c0d13e3','#13091692','#07121500'))
  for(let i=0;i<5;i++)E([-85,-52,-10,32,71][i],[-5,-96,-115,-93,-64][i]+15*v[i],17,55-13*v[i],'#1d10165e',null,0,[-.83,-.21,-.03,.16,.38][i])
  pop()
  save(x,y,a,sign*.99,1)
  hand(v,false,.42*sin(t*2+sign))
  pop()
 }
 pop()
 rays(t,.65);apparition(t,pulse);dust(t,.5);shade(.9)
}
const contour='M0-367C-98-367-160-321-160-245C-160-191-122-179-151-125C-127-139-99-111-99-43C-101 28-134 54-166 36C-136 89-194 108-195 179C-198 280-119 321 0 321'
function outline(){
 let q=new Path2D(contour)
 q.addPath(new Path2D(contour),new DOMMatrix([-1,0,0,1,0,0]))
 return q
}
function ribs(){
 let p=outline()
 save(0,24)
 P(p,X(-199,398,'#ffad58','#78301b','#461d16','#140e10','#542012'),ink,3)
 S(p,'#fd8745',2)
 pop()
 for(let i=19;i>0;i-=4){
  save(0,i)
  P(p,X(-199,398,'#601d10','#35181a','#591c10','#190c10','#150a0e'),i===19?'#cf5226':null,1.6)
  pop()
 }
}
function timber(){
 let p=outline()
 P(p,L(-150,-213,184,146,'#6b2114','#d36624','#f8b146','#be4a19','#6e1b11','#341113'),'#4e1f12',8)
 save();c.clip(p)
 B(-220,-380,440,720,X(-212,424,'#340811b0','#98370e4a','#fc9d2d80','#fff0930c','#75200930','#160810cb'))
 for(let a of [-1,1]){
  save(0,0,0,a,1)
  for(let i=0;i<390;i++){
   let x=i*.52
   line(x,-379,x+sin(x*.29)*1.8,343,i%3?'#2d090d30':'#fff1ad37',.3+hash(i)*1.4)
  }
  for(let i=0;i<98;i++){
   let y=i*7.5-380
   S(`M0 ${y} Q111 ${y+hash(i)*28-18} 221 ${y-11+14*sin(y*.06)}`,i%3?'#ffe6a40c':'#56130913',hash(i)*7)
  }
  pop()
 }
 flecks(-202,-379,403,696,4800,25,'#ffd88129',1.49)
 flecks(-202,-379,403,696,5300,1,'#ffecac34')
 let v=Y(-330,664,'#ffbe5b','#471812','#ffefac','#7f2715','#ef9950')
 S(p,'#220e11',5);S(p,v,3.5)
 for(let a of [.953,.936]){
  save(0,0,0,a,a===.953?.976:.968)
  S(p,'#340e0c',2.4)
  pop()
 }
 line(0,-366,0,321,'#ab460e5c',1.3)
 S('M-127-181Q-166-265-115-303M-106 279Q-181 255-168 164M-84-52Q-81-112-117-143M120 69Q149 83 153 123','#ffdd7b52',6)
 S('M-127-181Q-166-265-115-303M-106 279Q-181 255-168 164','#ffe99b91',1.7)
 glow(-128,124,102,'#ffce5666');glow(-87,-261,97,'#ffeda854')
 pop()
 S('M-157-264C-146-324-103-363-22-365 M-150-123Q-101-136-97-36 M-181 118Q-194 141-195 183Q-191 253-144 286M117 41Q131 51 165 37','#ffdb80',3)
}
function fHole(){
 P('M60-79C86-80 68 19 95 37Q110 47 95 61Q89 65 79 62C104 52 85 45 78 32C73 21 72 8 70-1L61-5L70-9C69-46 75-67 60-79Z','#0d0809','#ea8233',1.5)
 E(59,-74,10,11,ink,'#641d12',1.5)
 E(85,54,13,13,ink,'#8a3916',1.8)
 S('M81-1L89-4L81-6M64-77Q58-81 52-76 M75 47Q81 43 89 44','#371311',2.7)
 S('M70 3Q74 40 93 47M55-86Q74-91 77-66','#f29737',1.4)
}
function bridge(){
 P('M-47 26L-43 1L-49-15Q0-28 49-15L43 1L47 26L27 26Q28 21 33 19Q20 8 0 10Q-23 8-33 19L-27 26Z',Y(-22,48,'#f8d48a','#b97533','#813816'),'#511e12',2)
 E(0,-5,7,6,'#592211')
 for(let a of [-1,1]){
  save(0,0,0,a,1)
  P('M42 3Q27 7 27-2Q20 4 15 0Q14-7 22-9Q29-12 32-5L37 3Z','#642012')
  S('M36 17Q28 4 15 5M29-12L34-7','#f5c578',2)
  pop()
 }
 flecks(-38,-11,75,16,61,2)
 S('M-48-15Q0-28 48-15','#fff0b9',3)
}
function instrument(){
 save(250,810)
 ribs();timber()
 for(let a of [-1,1]){save(0,0,0,a,1);fHole();pop()}
 P('M-25-361L-19-624L21-624L31-361Z',X(-25,55,'#a65124','#e7aa54','#5e2617'))
 P('M-32-622Q-19-593 24-622L27-722Q53-756 22-782Q0-800-27-781Q-48-755-26-722Z',X(-33,66,'#713019','#f8ac49','#6c2517','#b7672b','#240e0f'),ink,3)
 B(-15,-720,30,91,ink,9)
 for(let i=0;i<4;i++){
  save(0,-646-i*22,0,i%2?1:-1,1)
  B(-31,-5,79,9,X(-30,80,ink,'#47312a','#241817'),4)
  E(58,0,15,18,X(44,28,'#1f191b','#4a3426','#09070b'),ink,2)
  for(let j=0;j<5;j++)line(-12+2*j,-5,-10+j*2,4,milk,1)
  pop()
 }
 for(let i=0;i<5;i++)B(-28,-739-i*10,56,8,Y(-739-i*10,8,'#ffb457','#582112'),5)
 P('M-17-602L-24-89L53-78L23-603Z','#210c0f73')
 P('M-20-619L-42-109Q0-104 42-109L19-619Z',X(-43,86,'#0a1015','#304144','#1c2022','#0b1014',ink),'#4d2112',2)
 S('M-19-616L-41-109Q0-104 42-109','#976947',1.8)
 B(-21,-626,42,9,Y(-626,9,'#82715a','#151318'))
 P('M-99 319L-117 332L-137 321L-108 274L-54 282L-67 339L-81 339Z',X(-130,63,'#452c1b','#ffcc79','#453026','#f7d78f'))
 P('M-8 237Q-18 313-81 307C-134 300-187 242-181 191Q-168 139-73 169Q-2 187-8 237Z',L(-152,170,-80,310,'#665041','#191b1c','#242022','#0a0b0f'),ink,3)
 P('M-23 234Q-22 285-80 281Q-154 265-158 204C-156 157-22 179-23 234Z',L(-77,186,-93,282,'#090a0e','#14171b','#3f3329'))
 S('M-180 193Q-168 139-73 169M-126 260Q-87 294-47 277','#dfae6985',2)
 B(-11,300,24,37,ink,5)
 P('M-34 152L57 149Q12 227 37 307L-19 316Z','#24090899')
 P('M-50 125Q0 114 50 125Q13 193 23 300Q0 316-23 300Q-11 209-50 125Z',X(-43,86,'#282129','#382c20','#18191a','#0b0d12',ink),ink,2)
 S('M-46 134Q0 124 46 134','#cdc29a',3)
 for(let j=-3;j<=3;j+=2){
  E(j*10,148,5,9,'#04050a','#675137',1)
  line(j*10,148,j*10,134,'#981d12',5)
 }
 screw(32,159,6,2)
 P('M-41 16L-5 62L81 64L46 13Z',Y(16,46,'#2c0709c0','#41130b00'))
 bridge()
 for(let j=-3;j<=3;j+=2){
  let w=1.64-j*.29
  S(`M${j*4.5+3}-625L${j*11.1+6} -16L${j*10+3} 136`,'#230f1060',w+1)
  S(`M${j*4.5}-625L${j*11.1} -16L${j*10} 136`,Y(-625,761,'#98866a','#b8ad94','#f6e3aa','#95876b','#fff9cf','#c2b59c'),w)
 }
 pop()
}
function caseShell(lid){
 let color=lid?['#473023','#271c19','#3a271c','#181718','#131215']:['#0f3743','#14525a','#06222d','#0d3841','#06131e']
 B(-287,-854,574,1260,'#05080d',132,'#010408',20)
 B(-282,-854,564,1254,X(-282,564,...color),125,'#674d36',6)
 B(-261,-834,522,1217,null,109,lid?'#905936':'#277177',3)
 save();c.setLineDash([5,6])
 B(-268,-841,536,1229,null,114,'#d9a76391',1.8)
 pop()
 if(lid){
  for(let i=0;i<6;i++){
   save(0,-743+i*196)
   B(-278,-52,554,87,Y(-52,87,'#1a1617','#301f17','#160e0e'),5,'#573727',2)
   for(let j of [-1,1])screw(j*247,-11,10,i)
   pop()
  }
  flecks(-245,-817,490,1170,9400,6,'#ffdead1e')
  flecks(-245,-817,490,1170,700,29,'#ffdead27')
 }else{
  for(let i=0;i<20;i++){
   save(0,-749+i*54)
   for(let a of [-1,1]){
    save(0,0,0,a,1)
    P(`M258-33Q202-8 ${138+hash(i)*65} ${-50+hash(i)*100}L156 39Q189 0 258-14Z`,Y(-31,48,'#08242b00','#3c918a55','#030c1388'))
    pop()
   }
   pop()
  }
  save(0,0,0,1.12,1.096)
  S(outline(),'#217076',19);S(outline(),'#0a3b44',14);P(outline(),'#020b11','#021b23',5)
  pop()
  B(-80,-803,160,480,'#041117',56,'#041d24',9)
  B(-164,-546,328,65,Y(-546,65,'#266069','#093039','#04181e'),9)
  flecks(-253,-821,506,1185,21000,4,'#5de4bf1a',.5)
 }
 for(let y of [-644,-188,203]){
  for(let j of [-1,1]){
   save(j*281,y)
   B(-18,-47,36,94,X(-18,36,'#513724','#d7a455','#613818','#311d19'),6,ink,2)
   for(let v of [-31,31])screw(0,v,6,y*v)
   B(-23,-17,47,34,Y(-17,34,'#442719','#a67c46','#3c271d'),7,ink,1)
   pop()
  }
 }
}
function cover(){
 B(-282,-854,564,1254,X(-282,564,'#040c14','#143f49','#09202b','#13454f','#02151f'),125,'#563d2a',9)
 flecks(-247,-805,494,1160,12400,4,'#76c6c622')
 for(let x of [-136,94]){
  B(x-71,-727,146,1012,Y(-740,1123,'#071722','#04232b','#061920'),62,'#296066',3)
 }
 save(80,216,PI/2, .86)
 bow();pop()
 for(let y of [-612,-39]){
  B(24,y,120,55,Y(y,55,'#346465','#15363b','#07181e'),9,ink,2)
  screw(41,y+22,8,3)
  screw(124,y+22,8,5)
 }
 B(-238,67,193,226,L(-238,67,-45,290,'#226169','#06242b','#020d15'),17,'#4f8681')
 S('M-232 79Q-155 115-48 79','#040f15',7)
}
function uncase(t,pulse){
 let box=plate('box',660,1370,()=>{save(330,900);caseShell(false);pop()})
 let lid=plate('lid',660,1370,()=>{save(330,900);caseShell(true);pop()})
 let inlay=plate('inside',660,1370,()=>{save(330,900);cover();pop()})
 let v=plate('violin',500,1200,instrument)
 let open=ease(.5,2.8,t),lift=ease(6.03,8.87,t),angle=PI*open
 B(0,0,1600,1000,L(50,0,1540,740,'#020c14','#134651','#06212d','#01050a'))
 save(800-78*(1-open),482+15*cos(t*.73),.285+.036*sin(t*.7),1.03+.01*t)
 for(let i=-9;i<10;i++){
  let x=i*131
  B(x,-900,126,1800,X(x,126,'#090c1066','#170a0c26','#120e1555','#00081076'))
  line(x,-900,x,900,'#87603e29')
 }
 c.drawImage(box,-330,-900)
 save(0,0,0,1,.89)
 E(0,-15,245,450,R(12,-8,420,'#010205','#010306ae','#02091300'));pop()
 let x=-44*lift,y=35*lift-210*pow(lift,4)
 let a=-.35*lift,scale=1+.33*lift
 save(x,y,a,scale*(1-.108*lift),scale)
 c.drawImage(v,-250,-810)
 if(lift>0){
  save();c.clip(outline());c.globalCompositeOperation='lighter';c.globalAlpha=.21*lift
  glow(-178+260*lift,-47,253,'#ffaf4f');pop()
 }
 pop()
 if(open<1){
  save();c.globalAlpha=1-ease(.17,.84,open)
  B(-286,-825,577,1223,'#00060ce6',120)
  pop()
 }
 save(-280,0)
 let thick=sin(angle)*31
 if(thick>1){
  let x=cos(angle)*533
  P(`M${x}-826l${thick}-4v1150l${-thick} 12Z`,X(x,thick,'#0f0c0e','#704226','#271819'))
 }
 c.transform(cos(angle),-.29*sin(angle),0,1+.084*sin(angle),0,0)
 c.drawImage(open<.5?lid:inlay,-50,-900)
 pop()
 let left=1-cos(Math.min(angle,PI/2)),reach=ease(1.62,3.76,t),touch=ease(3.64,6.05,t)
 let grip=ease(5.46,6.44,t)
 let u=319-508*left+483*reach-20*touch-36*bell(t-4.92,.42)-84*grip
 let h=-91-149*sin(Math.min(angle,PI/2))+430*reach-407*touch
 let r=-1.485+.46*reach-.37*touch+.28*grip
 let fingers=[0,1,2,3,4].map(j=>.22+.22*sin(t*3+j)+.39*grip)
 save(x,y,a,scale*(1-.108*lift),scale)
 save(u,h,r,1.12)
 save(14,19)
 E(0,-30,174,230,R(0,-34,186,'#110813f0','#0a051096','#02020b00'))
 pop()
 hand(fingers,true,-.55+.26*cos(t*.85),grip)
 pop();pop();pop()
 rays(t,.48);dust(t,.39);shade(.86)
}
