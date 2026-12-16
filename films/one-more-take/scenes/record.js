const {sin,cos,PI,exp,abs,min,max} = Math, TAU=PI*2
const ink='#020409', ice='#d9fcff', brass='#f6be79'
let c, plate, kind
const rnd=i=>{const x=sin(i*73.771+3.184)*32765.81;return x-Math.floor(x)}
const sat=x=>min(1,max(0,x))
function ease(a,b,x){let v=sat((x-a)/(b-a));return v*v*(3-2*v)}
function at(x=0,y=0,angle=0,w=1,h=w){
  c.save();c.translate(x,y);if(angle)c.rotate(angle);if(w!==1||h!==1)c.scale(w,h)
}
function pop(){c.restore()}
function colors(g,list){
  list.forEach((v,i)=>typeof v==='string'?g.addColorStop(i/(list.length-1),v):g.addColorStop(...v))
  return g
}
const L=(x,y,a,b,...s)=>colors(c.createLinearGradient(x,y,a,b),s)
const V=(y,h,...s)=>L(0,y,0,y+h,...s)
const H=(x,w,...s)=>L(x,0,x+w,0,...s)
const R=(x,y,r,...s)=>colors(c.createRadialGradient(x,y,0,x,y,r),s)
function finish(f,s,w=1){
  if(f){c.fillStyle=f;c.fill()}
  if(s){c.lineWidth=w;c.strokeStyle=s;c.stroke()}
}
function box(x,y,w,h,f,r=0,s,b){
  if(!r&&!s){c.fillStyle=f;c.fillRect(x,y,w,h);return}
  c.beginPath();c.roundRect(x,y,w,h,r);finish(f,s,b)
}
function disc(x,y,r,f,s,b){c.beginPath();c.arc(x,y,r,0,TAU);finish(f,s,b)}
function oval(x,y,w,h,f,s,b){c.beginPath();c.ellipse(x,y,w,h,0,0,TAU);finish(f,s,b)}
function line(x,y,a,b,s,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(a,b);finish(null,s,w)}
function shape(d,f,s,w){
  const p=new Path2D(d)
  if(f){c.fillStyle=f;c.fill(p)}
  if(s){c.strokeStyle=s;c.lineWidth=w||1;c.stroke(p)}
}
function halo(x,y,w,h,col,rot=0){
  at(x,y,rot,1,h/w)
  disc(0,0,w,R(0,0,w,col+'bf',col+'36',col+'00'))
  pop()
}
function dust(t,n,light=1,seed=0){
  at()
  const a=c.globalAlpha*light
  for(let i=1;i<=n;i++){
    let u=i+seed,q=rnd(u*17),z=q**5,r=.48+z*3
    let x=((rnd(u)*1800+t*(5+24*z)+25*sin(u+t*.37))%1800)-95
    let y=(rnd(u*5)*1200+1100-t*(2+12*z)+20*sin(t*.47+u*7))%1200-100
    let f=.12+.85*(.5+.5*sin(t*(.51+q)+3*u))**3
    c.globalAlpha=a*f*(z>.65?.33:.86)
    if(i%29===1){
      halo(x,y,26,26,'#48ddeb')
      line(x-14,y,x+14,y,ice,.65);line(x,y-4,x,y+4,ice,.65)
    }
    disc(x,y,r,u%9===2?brass:ice)
  }
  pop()
}
function shafts(t,light){
  at(710+130*sin(.46*t),-25,.51)
  c.globalCompositeOperation='lighter'
  c.globalAlpha*=light
  for(let i=0;i<12;i++){
    let x=880*rnd(i)-440+48*sin(t*.4+i),w=5+100*rnd(i*23)
    box(x-w,-700,2*w,2400,H(x-w,2*w,'#4bccff00',i%2?'#63fbff06':'#569fd20c','#56f1ff00'))
  }
  pop()
}
function patina(x,y,w,h,n,seed=0){
  at()
  for(let i=seed+1;i<n+seed;i++){
    let a=x+w*rnd(i*17),b=y+h*rnd(i*13),d=.7+42*rnd(i*19)**12
    c.globalAlpha=.024+.25*rnd(i)**4
    line(a,b,a+d*cos(i),b+d*sin(i),i%5?ice:ink,.3+rnd(i*9)*1.2)
  }
  pop()
}
function screw(x,y,r,ang){
  at(x,y,0,r/20)
  disc(0,0,21,ink,V(-21,43,'#1c2930','#000','#3e606b'),2.4)
  disc(-1,-1,17,L(-7,-16,12,14,'#e5f4e9','#658b98','#1c3038','#0a161e','#779ba3'),ink)
  disc(-1,-1,13,null,'#ebfdff40')
  c.rotate(ang)
  for(let i=0;i<2;i++){
    box(-3,-11,6,22,ink,1);line(-3,-10,-3,10,'#b3e5e6',.9);c.rotate(PI/2)
  }
  pop()
}
function polished(x,y,r,warm){
  let g=c.createConicGradient(-2.24,x,y)
  let s=warm?['#4a2719','#ffdd95','#77421d','#341f18','#b87630','#ffdf9e','#62411d','#fff4ce','#663017','#231713','#8a5025','#eab368','#4a2719']:
    ['#07141f','#7ba2ac','#0a2330','#050c18','#37616d','#9de1e8','#184256','#effffe','#284b56','#0c2027','#4b7378','#648c92','#07141f']
  disc(x,y,r,colors(g,s))
}
function hub(){
  disc(0,0,102,'#02070d')
  disc(0,0,99,L(-20,-88,37,90,'#fffbe2','#8f947e','#38362d','#e9dcaa'))
  disc(0,0,94,'#555443','#fff7de',1.5)
  disc(0,0,90,L(-95,25,75,-38,'#e6d8ab','#fffce0','#ccc7a7','#ffffeb'))
  for(let j=0;j<6;j++){
    at(0,0,j*PI/3)
    shape('M-31 -73 Q-22 -82 -9 -82 L10 -82 Q25 -81 31 -73 L26 -68 Q0 -77 -26 -68Z','#918f75','#faf2d0',2)
    box(-26,-70,52,7,'#827e64',2)
    disc(0,-78,3,'#675e4e','#fffde2',1.3)
    pop()
  }
  for(let i=0;i<4;i++){
    let r=[69,66,62,60][i]
    c.beginPath()
    for(let j=0;j<6;j++){
      let a=j*PI/3
      c.arc(0,0,r,a+.15,a+PI/3-.15)
      c.arc(0,0,r-17,a+PI/3-.18,a+PI/3+.18)
    }
    c.closePath();finish(['#fffce6','#afaa8b','#6e6d60',ink][i])
  }
  for(let j=0;j<6;j++){
    at(0,0,j*PI/3)
    box(45,-6,16,12,'#fffada',1.8)
    line(44,-6,44,6,'#938870',2)
    pop()
  }
  shape('M-9 -100 L8 -100 L6 -86 L-7 -86Z','#37271d')
  disc(0,-91,2,'#f4a057')
}
function cassette(){
  const bevel=L(-316,-312,162,350,'#6f99a7','#132e37','#132838','#00050a','#45626b','#070b0e')
  box(-552,-343,1104,712,ink,34,'#123341',2)
  box(-551,-349,1102,697,bevel,32,'#02131d',3)
  box(-546,-346,1092,683,V(-341,667,'#93d3d8','#132738','#071119','#0e2430','#15323e','#74888a'),30)
  box(-543,-342,1086,678,L(-470,-310,350,270,'#264652','#09121d','#06111a','#1b323e','#07151d'),30,ink,3)
  box(-535,-334,1070,662,null,26,'#6595aa70',1.3)
  box(-527,-327,1054,649,null,24,'#020711',4)
  for(let j=0;j<2;j++){
    at(0,0,0,j?-1:1,1)
    for(let i=0;i<88;i++){
      let y=i*5.5-237
      line(463,y,526,y,'#03070c',3)
      line(463,y+2,526,y+2,'#54809778')
    }
    box(475,-154,47,296,bevel,22,ink,3)
    box(480,-151,37,282,'#010912',18,'#507783',1.4)
    for(let i=0;i<42;i++)line(487,-132+6*i,511,-132+6*i,'#90c6d34a',2)
    for(let i=0;i<3;i++)box(245+i*75,-343,61,8,ink,2)
    screw(503,-304,20,.4+j);screw(503,293,20,1.2*j)
    pop()
  }
  box(-465,-301,930,490,'#0f1920',31,bevel,6)
  box(-458,-296,916,476,ink,27,'#05080a',6)
  at()
  box(-453,-291,906,464,L(-407,-268,370,120,'#65695f','#faedc9','#ced7c0','#fbf2d3','#716d5b'),25,'#595344',2)
  c.clip()
  for(let i=0;i<450;i++){
    const y=rnd(i)*470-293
    line(-454,y,451,y+.4,'#69553512',rnd(i)*2.6)
  }
  const red=H(-453,906,'#852018','#fb4128','#f8472c','#e63a27','#7d1517')
  box(-460,-200,920,33,red)
  box(-460,-162,920,5,red)
  box(-460,120,920,16,red)
  box(-460,142,920,4,red)
  for(let i=0;i<2;i++)line(-413,-248+i*28,414,-248+i*28,'#403a30a6',1)
  patina(-450,-289,900,460,4900)
  pop()
  box(-400,-150,800,293,'#171c20',89,'#60594c',3)
  box(-395,-145,790,281,V(-145,280,'#000709','#1d3842','#050c15','#415a61'),81,'#00060e',3)
  box(-384,-135,768,258,ink,74,'#7296a2',1.5)
  at()
  c.clip()
  for(let j of [-1,1]){
    at(j*210)
    let r=j<0?189:154
    polished(0,0,r,false)
    disc(0,0,r,'#1c100be8')
    for(let i=104;i<r;i+=.88){
      disc(0,0,i,null,i%3<1?'#bc835439':'#000208b0',.64)
    }
    disc(0,0,r,null,'#b18569',1.4)
    disc(0,0,109,'#011017','#424346',3)
    pop()
  }
  box(-390,-140,780,277,V(-140,277,'#000109','#1d668e12','#0c293300','#000610af'))
  for(let i=-4;i<=4;i++)box(i*17-1,-6,2,abs(i)%4?11:23,'#a1b8ad')
  box(-390,-123,780,4,'#89d5e257')
  pop()
  for(let j of [-1,1]){
    disc(210*j,0,114,null,bevel,5)
    disc(210*j,0,110,ink,'#0b1517',3)
  }
  shape('M-416 346 L-371 218 Q-367 203 -350 203 L350 203 Q367 203 371 218 L416 346Z',bevel,'#63808b',3)
  shape('M-408 347 L-365 223 Q-360 211 -346 211 L346 211 Q360 211 365 223 L408 347Z',V(211,135,'#050910','#122634','#02070e'),ink,3)
  for(let i=0;i<27;i++)line(-352-i*1.4,217+4.6*i,352+i*1.4,217+4.6*i,'#39607053')
  for(let j of [-1,1]){
    disc(j*266,278,36,bevel,ink,2);disc(j*266,278,30,ink,'#1e343d',2)
    box(j*140-26,261,52,38,ink,15,'#284451',4)
    box(j*81-43,335,86,20,ink,5);box(j*276-38,336,76,22,ink,4)
  }
  screw(0,243,20,.52)
  patina(-528,-322,1056,655,4500,110)
}
function tape(t,end){
  c.drawImage(plate,0,0,2240,1480,-560,-365,1120,740)
  for(let j of [-1,1]){
    const x=j*210
    at(x,0,t*(j<0?-1.34:-1.79)+j)
    c.drawImage(plate,0,1480,420,420,-105,-105,210,210)
    pop()
    disc(x,0,104,L(x-15,-110,x+42,90,'#011721ba','#023e431a','#fee7a000','#05091270','#000816b0'))
    if(end){
      at(x,0,-t*(j<0?1.34:1.79)+j)
      polished(0,0,39,false)
      for(let k=0;k<3;k++){
        c.rotate(TAU/3);box(-9,-53,18,29,'#14232a',5,'#476879',1.8)
      }
      disc(0,0,30,'#101923','#000',2);disc(0,0,10,'#354448','#141d21',3)
      pop()
    }
  }
}
function opening(t,p){
  box(0,0,1600,1000,'#010308')
  const bloom=ease(.5,6.4,t),rush=ease(6.9,11.6,t)
  at()
  c.globalAlpha=ease(.02,2.2,t)
  halo(660,355,1080,770,'#104e63',-.22)
  shafts(t,.8-.55*rush)
  dust(t,218,.73,729)
  const scale=.64+.035*t+4.7*rush**2.6
  at(800,471+21*cos(t*.61),-.29+.022*t+.17*rush,scale,scale*(.80+.18*bloom))
  c.translate(-206*ease(7.2,10.6,t),-19*rush**3)
  c.globalAlpha*=ease(.86,5.76,t)
  tape(t,false)
  at()
  box(-558,-362,1116,728,null,34);c.clip()
  box(-558,-362,1116,728,L(-478,-191,337,237,'#00162989','#01121b00','#02172147','#000b1390'))
  box(-558,-362,1116,728,R(-445+119*t-547*rush,-91,700,'#00081700','#00081815','#01040b94'))
  c.globalCompositeOperation='lighter'
  let x=190*sin(.77*t)+80*t-240-610*rush
  box(-558,-362,1116,728,L(x-300,-120,x+245,192,'#4c8ba400','#6193af04','#639ebe44','#9ff8ff0d','#5c899400','#5d9ba500'))
  pop()
  halo(-488+104*t,-337,190,10,'#74f5ff')
  pop()
  at()
  c.globalAlpha*=1-ease(1.8,5.7,t)
  for(let i=0;i<330;i++){
    let a=i*2.4+t*.32,r=(70+rnd(i)*28)*(.65+ease(3.8,0,t)*rnd(3*i)*5)
    let j=i%2?1:-1
    disc(800+133*j+r*cos(a),490-33*j+r*sin(a)*.82,.5+rnd(i*7)*1.45,i%6?'#99e6ff85':'#fffbd9ee')
  }
  pop()
  c.globalCompositeOperation='lighter'
  c.globalAlpha*=.14+bloom*.25+p*.14
  halo(430+77*t,150,650,369,'#4095ae',-.2)
  shafts(t,.74)
  pop()
  dust(t,137,ease(0,2,t)*.81)
}
function deck(){
  const rim=H(-553,1106,ink,'#8dabb3','#21282d','#030913','#b1abab','#0b1d21')
  box(-556,-790,1112,1600,rim,32,ink,7)
  box(-545,-790,1090,1600,L(-450,-350,357,640,'#33444a','#080f14','#212f36','#0c1d21'),22,ink,6)
  for(let j of [-1,1]){
    box(j*511-10,-496,20,1040,'#040911',5,'#35434b',1.5)
    line(j*532,-694,j*532,700,'#40525b',3)
  }
  for(let i=0;i<34;i++)box(-454,-800+i*14,906,9,'#02070e',3,'#3f585f',1.4)
  box(-494,-323,988,620,ink,32,'#566979',5)
  box(-484,-314,968,597,rim,29,'#05060b',4)
  box(-476,-307,952,581,V(-309,544,'#0d1a21','#263340','#0a1218'),24,'#080c11',3)
  box(-448,-279,896,538,ink,13,'#374c52',2)
  box(-435,-269,870,512,'#00050a',13,'#1c282d',5)
  box(-488,314,975,74,H(-488,975,'#24383e','#516268','#15272f','#30414a'),3,ink,4)
  for(let i=0;i<7;i++)line(-472,318+i*10,470,318+i*10,'#8db8b722')
  box(-455,331,172,33,ink,4,'#6c7671',2)
  for(let i=0;i<39;i++)box(-451+i*4.3,333,2,29,i<21?'#343c3f':'#455356')
  for(let i=0;i<6;i++)box(218+i*37,336,27,17,'#090d12',3,'#637177')
  box(-480,403,960,234,'#010308',12,'#55656d',4)
  patina(-490,-335,980,921,2400)
}
function key(i,pressed){
  let y=pressed*36
  at(((i===1?2:i===2?1:i)-2.5)*152,403+y)
  const red=i===0
  box(-71,27,142,165-y,V(38,154-y,'#090b10','#1f2429','#000209'),8,ink,4)
  box(-71,122,142,60-y,red?'#3d0909':'#131e24',6,'#02060a',3)
  box(-71,0,142,133,V(0,133,...(red?['#ff9474','#bf3724','#9e1917','#eb442d','#721c18']:['#94acb5','#394c57','#14232d','#233640','#2a3941'])),8,'#050a0f',2)
  line(-66,4,-66,125,'#d5efea70',2);line(68,4,68,125,'#020508',4)
  for(let j=0;j<6;j++)line(-64,92+j*6,63,92+j*6,'#00060e78',2)
  line(-64,130,63,130,red?'#ed705f':'#62787f',2)
  at(0,46)
  if(!i)disc(0,0,14,'#611516')
  if(i===1)shape('M-14 -16 L16 0 L-14 16Z','#d5e0da')
  if(i===2||i===3){
    if(i===2)c.scale(-1,1)
    shape('M-20 -13 L0 0 L-20 13 Z M0 -13 L20 0 L0 13Z','#acb9b7')
  }
  if(i===4)box(-13,-13,26,26,'#bec5bb')
  if(i===5){box(-11,-13,7,26,'#bcc6bd');box(4,-13,7,26,'#bcc6bd')}
  pop();pop()
}
function closing(t){
  const run=min(t,7.3),d=max(t-7.3,0),snap=ease(0,.073,d)+.16*sin(d*68)*exp(-d*14)
  box(0,0,1600,1000,'#010205')
  const zoom=.86-.012*t
  at(789,310+4*t+1.6*exp(-d*30)*sin(d*120),.065-.004*t,zoom,zoom*.92)
  c.drawImage(plate,440,1480,1150,1600,-575,-790,1150,1600)
  at(0,-11,0,.711,.683)
  tape(run,true);pop()
  at()
  box(-433,-268,866,509,null,11);c.clip()
  box(-433,-268,866,509,V(-268,509,'#010811ea','#05243143','#0523314f','#000307ee'))
  const x=-180+16*t
  box(-433,-268,866,509,L(x-285,-128,x+293,248,'#bdddec00','#b7ddea10','#91cfde45','#80bed329','#50b7c200','#3b697300'))
  line(-79+18*t,-278,-428+18*t,259,'#b4dee62b',4)
  pop()
  for(let i=0;i<6;i++)key(i,i===1?1-snap:0)
  at(92,0)
  disc(-186,348,25,'#030508','#737770',2)
  disc(-186,348,19,R(-189,343,21,'#713829','#580f0e','#250709'))
  at()
  c.globalAlpha*=1-ease(0,.17,d)
  halo(-186,348,112,76,'#e82c10')
  disc(-186,348,16,R(-191,342,22,'#ffe1ba','#ff5631','#f41a09','#b12910'))
  halo(-186,348,170,3,'#fc4f13')
  pop()
  disc(-192,340,3,'#ffede29c')
  pop()
  pop()
  box(0,0,1600,1000,R(755,420,697,'#0006130d','#02071230','#000103d6','#000103'))
  dust(t,65,.35)
  box(0,0,1600,1000,`rgba(0,0,0,${ease(7.52,8.98,t)})`)
}
const chrome=['#030910','#588c96','#e9fffe','#305865','#091821','#020609','#0d2634','#5f8893','#061821']
function chassis(){
  box(-480,-430,2720,1800,L(390,-400,1200,894,'#244654','#021321','#294651','#080b0e'))
  for(let i=0;i<30;i++){
    const x=rnd(i*5)*2490-372,y=rnd(i*17)*1700-420
    box(x,y,420,170,'#07121c',28,'#2f474e',4)
    box(x+15,y+15,390,140,'#020710',21,'#0b202d',6)
    screw(x+43,y+44,19,i)
    screw(x+370,y+115,18,-i)
  }
  for(let i=0;i<20;i++){
    const x=-450+i*9
    shape(`M${x} -460 Q${x} 100 ${x+300} 125 T${x+960} -100`,null,i%3?'#6d341f':'#ac6037',7)
    shape(`M${x} -460 Q${x} 100 ${x+300} 125 T${x+960} -100`,null,'#ffc5878a',1)
  }
  shape('M250 69 L605 -22 L1004 61 L981 652 L220 823 L156 268Z',V(62,662,'#587887','#0f1720','#102633','#070d12'),'#061016',16)
  for(let x of [316,858]){
    box(x-47,117,94,412,ink,45,'#70939c',3)
    box(x-32,152,64,222,H(x-32,64,...chrome),32)
    screw(x,190,33,x)
  }
  box(0,806,1988,310,L(38,800,1355,920,'#0a1521','#58707a','#08131b'),32,'#080b0e',7)
  for(let i=0;i<32;i++){
    const x=i*62
    box(x,850,35,260,ink,12,'#497380',2)
    line(x+4,865,x+4,1092,'#30515e',3)
  }
  patina(-335,-220,2300,1380,10400)
  halo(642,445,753,539,'#000107')
  halo(1218,266,596,313,'#000107')
  for(const [x,y] of [[1212,91],[121,133]]){
    const rim=H(x-388,776,'#2c170e','#a86229','#fec971','#79491c','#261611','#bd793a','#2f1712')
    oval(x,y+60,388,188,rim)
    for(let i=60;i>0;i-=5){
      c.beginPath();c.ellipse(x,y+i,388,188,0,0,PI)
      finish(null,i%10?'#110c0e':'#755c3a')
    }
  }
}
function lathe(r,gold){
  polished(0,0,r,gold)
  for(let i=0;i<r;i+=1.64)disc(0,0,i,null,i%3>1?'#03050951':'#fffdb20e',rnd(i)+.3)
  for(let i of [.34,.41,.86,.93,.973,.99]){
    disc(0,0,i*r,null,'#130e11',4)
    disc(0,0,i*r+2.3,null,gold?'#ffdfa695':ice,1.25)
  }
  for(let i=0;i<6;i++){
    at(0,0,i*TAU/6)
    let y=-r*.64,s=r*.156
    disc(0,y,s+6,null,gold?'#fbd397':'#89bbc4',4)
    disc(0,y,s+2,'#02070c',gold?'#723b1f':'#122029',7)
    disc(0,y,s-3,V(y-s,s*2,'#01060c','#0b0a0b',gold?'#804723':'#223d4b'))
    disc(0,y*.63,6,ink,'#f3dba6')
    pop()
  }
  for(let i=0;i<210;i++){
    c.rotate(TAU/210)
    line(0,r*.87,0,r*(i%5?.89:.92),'#211918cc',2.2)
  }
  patina(-r*.7,-r*.7,r*1.4,r*1.4,1500)
}
function wheel(x,y,t){
  at(x,y)
  at(0,0,0,1,.49);c.rotate(t)
  c.drawImage(plate,0,1800,784,784,-392,-392,784,784)
  pop()
  oval(0,0,388,190,L(-320,-61,368,191,'#ffcd8356','#05091abb','#00121d10','#020811aa'))
  oval(0,8,114,54,H(-114,228,...chrome),ink,2)
  box(-114,-46,228,55,H(-114,228,...chrome))
  oval(0,-46,114,54,H(-114,228,...chrome),ink,4)
  at(0,-46,0,1,.49)
  polished(0,0,104,false)
  disc(0,0,75,ink,'#49727d',6)
  screw(0,0,65,t)
  pop();pop()
}
function head(){
  box(-219,22,438,365,H(-219,438,...chrome),63,ink,5)
  box(-192,176,384,222,H(-192,384,'#03141e','#b9e6ea','#21495c','#0b202a','#02111e','#95b7c4','#284753'),38,'#0c151b',3)
  box(-134,155,268,284,H(-134,268,...chrome),38,ink,6)
  box(-111,174,222,256,H(-111,222,'#57787e','#95bec7','#0a131c','#102736','#163342'),28,'#bfdae1',2)
  for(let i of [-1,1]){
    box(i*33-20,190,40,221,H(i*33-20,40,'#03060b','#ca8643','#8d4824','#f1cf8c','#030709'),6,ink,4)
    box(i*33-11,201,22,201,'#140d09',4)
  }
  box(-220,-16,440,204,L(-105,4,51,167,'#89abb5','#405e6a','#132633','#050b10','#3a5361'),66,'#020810',5)
  box(-214,-7,428,182,null,62,'#89c9cc',2)
  box(-178,26,356,103,'#051017',46,'#7998a4',2)
  box(-140,38,280,75,H(-140,280,...chrome),39,'#0b2631',4)
  for(let j of [-1,1])screw(104*j,75,32,2.2*j)
  for(let i=0;i<97;i++){
    line(-85,3+1.8*i,106,3+1.8*i,i%2?'#f8efdd13':'#01122235',.6)
  }
  patina(-198,12,396,319,2310)
}
function shaft(x,y,r,h,t){
  at(x,y)
  box(-r,0,2*r,h,H(-r,r*2,...chrome))
  for(let i=0;i<17;i++){
    let a=t+i*TAU/17
    if(cos(a)>0)line(r*sin(a),r*.31*cos(a),r*sin(a),h,'#99d1e339',1.5)
  }
  at(0,0,0,1,.34)
  polished(0,0,r,false)
  disc(0,0,r,null,'#cff7ff',2)
  disc(0,0,r*.82,null,ink,2)
  screw(0,0,r*.53,t)
  pop();pop()
}
function magnetic(t,p){
  const path='M-530 695 L234 404 C407 337 626 329 790 340 L1160 377 Q1228 384 1281 369 L2250 116'
  const ribbon=path+' L2250 267 L1281 520 Q1228 535 1160 528 L790 491 C626 480 407 488 234 555 L-530 846Z'
  const x=(t*594)%2040-410
  at()
  const band=new Path2D(ribbon)
  c.clip(band)
  box(-530,109,2870,850,H(0,1700,'#04151d','#152432','#03070b','#203345','#030810','#291711','#080507','#304859','#020812','#00050a','#203544'))
  for(let i=0;i<58;i++){
    at(0,rnd(i+7)*148)
    shape(path,null,i%2?'#c8f2ff1a':'#00030680',.4+rnd(i)*1.4)
    pop()
  }
  for(let i=0;i<14;i++){
    let a=(t*512+rnd(i+71)*2342)%2342-400
    line(a,230,a+29,698,'#efd2a41c',.6+3*rnd(i))
  }
  c.globalCompositeOperation='lighter'
  box(-500,0,2800,1000,L(x-295,420,x+156,351,'#00b8ff00','#3186ff0a','#30b5ff9e','#2161cb1c','#41d8ff00'))
  at(0,12)
  shape(path,null,H(x-500,707,'#53d9ff00','#2aaaff36','#6adcffbc','#94f6ff00'),19)
  pop()
  pop()
  shape(ribbon,null,'#98edffbb',2)
  const y=x<235?404-(x-234)*.38:x<580?338+(580-x)**2*.00055:x<1200?339+max(x-790,0)*.1:377-(x-1240)*.26
  at()
  c.globalCompositeOperation='lighter'
  halo(x,y,221,6,'#5ce2ff',x<235?-.33:x>1240?-.24:.05)
  halo(x,y,75+p*35,64,'#227afa')
  halo(x,y,19,17,'#cbf9ff')
  pop()
}
function transport(t,p){
  let k=t/11,x=325+988*k,y=384+50*sin(k*PI)
  const z=1.17+.16*cos(k*TAU)+.32*ease(8,11,t)
  box(0,0,1600,1000,ink)
  at(800,449,-.198+.26*k,z,z)
  c.translate(-x,-y)
  c.drawImage(plate,0,0,2720,1800,-480,-430,2720,1800)
  wheel(1212,91,-1.19*t)
  wheel(121,133,1.67*t)
  at()
  c.globalCompositeOperation='lighter'
  halo(1162+269*cos(t*1.19),96+116*sin(t*1.19),151,16,'#f8ad4f',-.24)
  halo(121+267*cos(t*1.67),146+113*sin(t*1.67),111,13,'#f8ad4f',-.24)
  pop()
  shaft(1212,123,93,345,-4.2*t)
  shaft(245,167,108,334,-3.4*t)
  shaft(1736,49,123,324,-3.8*t)
  const press=ease(.47,1.34,t)
  at(615,84+80*press+1.3*sin(t*28))
  c.drawImage(plate,790,1800,460,465,-230,-23,460,465)
  pop()
  halo(579,462,341,120,'#01030a')
  magnetic(t,p)
  halo(1171,563,341,178,'#01030a')
  at(1212,445+103*(1-press),0,1.01)
  box(-185,38,370,354,H(-185,370,'#09131e','#2b3942','#19262e','#040b0e','#03070a'),18)
  for(let i=0;i<57;i++){
    let a=t*2.83+i*TAU/57
    if(cos(a)>0)line(184*sin(a),40,184*sin(a),374,'#57607445',1.4)
  }
  oval(0,383,185,69,V(322,115,'#080b12',ink))
  oval(0,35,185,69,V(-46,154,'#3c505c','#07141b','#02060b','#162b34'),ink,3)
  oval(0,35,167,61,null,'#607686')
  at(0,35,0,1,.38);c.rotate(t*2.83)
  polished(0,0,108,false);disc(0,0,90,ink,'#223c47',3);screw(0,0,67,.3)
  pop()
  pop()
  at(393-37*k,725+37*cos(t*.5),-.135)
  box(-841,-76,887,156,H(-841,887,...chrome),51,ink,11)
  box(-790,-53,761,100,ink,40,'#253c47',8)
  for(let i=0;i<15;i++){
    line(-362+i*21,-55,-332+i*21,41,H(-363+i*21,37,...chrome),17)
  }
  screw(-14,0,51,2.3)
  pop()
  pop()
  box(0,0,1600,1000,R(790,406,973,'#06233000','#02102235','#00030bf2'))
  shafts(t,.47)
  dust(t,117,.48,614)
}
function poolPlate(){
  box(-900,-850,1800,1700,L(-571,-694,283,606,'#032234','#157083','#40b5bb','#118594','#075063'))
  for(let i=-22;i<23;i++){
    line(41*i,-850,41*i,850,'#06243465',1.4)
    line(-900,41*i,900,41*i,'#0a506c9a',1.2)
  }
  for(let i=-2;i<3;i++){
    const x=i*488
    box(x-19,-214,38,1140,'#032637')
    box(x-93,-241,186,37,'#042533')
    for(let j=0;j<26;j++)line(x-17,-204+j*41,x+17,-204+j*41,'#b5effb37',1.8)
    box(x+205,-850,18,1700,'#02182870')
  }
  for(let i=0;i<620;i++){
    let x=1800*rnd(i)-900,y=1700*rnd(3*i)-850
    halo(x,y,25+110*rnd(i*11),5+28*rnd(i*2),i%3?'#076579':'#70ccbe',.25*sin(i))
  }
  for(let i=-2;i<3;i++){
    const x=i*488+244
    line(x,-850,x,850,'#071727',6)
    for(let j=-40;j<=40;j++){
      const a=x+2*sin(j*.62+i)
      const red=(j+40)%12<3
      box(a-12,j*22-9,24,18,H(a-12,24,...(red?['#5d2520','#ff6d47','#d02b14','#661a10']:['#214d55','#fffcd7','#b2cdc0','#32616c'])),4,ink,1)
      line(a-10,j*22+5,a+9,j*22+5,'#06081476',2)
    }
  }
  patina(-900,-850,1800,1700,11400)
  box(-900,-850,1800,1700,V(-850,1700,'#001926bf','#07657324','#0442646e'))
  at(0,1710)
  box(-900,-850,1800,1700,ink)
  c.globalCompositeOperation='lighter'
  for(let k=0;k<2;k++){
    for(let i=0;i<525;i++){
      const a=rnd(i+53)*1920-960,b=rnd(91*i+3)*1810-905
      const s=54+142*rnd(i*43)
      c.beginPath()
      for(let j=0;j<31;j++){
        let u=a+(k===0?j*s/30:0),v=b+(k===0?0:j*s/30)
        let x=u+30*sin(.042*v+.011*u)+22*cos(.036*u-.013*v)+6*cos(.1*u+.087*v)
        let y=v+16*sin(.031*u+.008*v)+32*sin(.03*v-.007*u)+4*sin(.101*v+.074*u)
        c.lineTo(x,y)
      }
      finish(null,'#79f4dd18',8)
      finish(null,i%4?'#78eefa38':'#fffed9a3',.7+rnd(i+9)*2)
    }
  }
  pop()
}
function thread(t,p){
  box(0,0,1600,1000,'#01050c')
  const wet=ease(2.4,9,t),flat=ease(5.4,9.3,t),turn=ease(3.7,9.6,t)
  const width=78+100*ease(2,8,t)+1175*ease(8,14.4,t)
  const r=-.18-(PI/2-.18)*turn
  halo(735,428,1092,503,'#0a374c',r)
  dust(t,165,1-ease(4,12,t),1833)
  at(800,477,r)
  const N=242,P=[]
  for(let i=0;i<=N;i++){
    let u=(i-N/2)*10
    const a=u*.0051-t*1.16,b=u*.0036+t*.68
    const y=(1-flat)*(146*sin(a)+57*sin(b))
    const tw=.9*u*.005-.92*t+1.14*sin(b)
    const h=width*((1-flat)*cos(tw)+flat*(1-u*.00071))
    const dx=(1-flat)*68*sin(tw)
    P.push([u,y,dx,h])
  }
  function strip(start,end,f){
    c.beginPath()
    for(let i=0;i<=N;i++){
      const [u,y,dx,h]=P[i]
      c.lineTo(u+start*dx,y+start*h)
    }
    for(let i=N;i>=0;i--){
      const [u,y,dx,h]=P[i]
      c.lineTo(u+end*dx,y+end*h)
    }
    c.closePath();finish(f)
  }
  const wave=185*sin(.94*t)
  strip(-1,1,H(-1010+wave,2040,'#000306','#324958','#060c14','#06151b','#174354','#01050a','#1d2833','#03060c','#1f4751','#02040b','#132836','#010409'))
  at()
  c.globalAlpha*=wet
  strip(-1,1,H(-960+wave,1880,'#042534','#11687a','#38a9ac','#061e33','#177085','#49c4c2','#0b3451','#178a92','#053b4b'))
  pop()
  const water=ease(9.25,10.92,t)
  if(water>0){
    at()
    c.globalAlpha*=water
    c.rotate(PI/2)
    const start=165-65*ease(9,14,t)
    for(let y=-586;y<622;y+=3){
      let hw=width*(1+y*.00071)
      let sy=y+start+47-25*(t-9)+5*sin(.039*y+t*2.1)+3*sin(.1*y+t)
      let x=(8*sin(.051*y-2*t)+4*sin(.113*y+t)+2*cos(.24*y+3*t))*hw/850
      c.drawImage(plate,27-x,sy+850,1746,3.2,-hw,y,hw*2,3.15)
    }
    c.globalCompositeOperation='lighter'
    for(let y=-586;y<622;y+=3){
      let hw=width*(1+y*.00071)
      let sy=y+41*sin(.018*y-t)+22*cos(t*.6)
      let x=55*sin(.013*y+t*.93)+18*sin(y*.055+t)
      c.drawImage(plate,94-x,sy+2560,1612,3.1,-hw,y,hw*2,3.05)
    }
    pop()
  }
  if(water<1){
    at()
    c.globalAlpha*=1-water
    for(let i=0;i<26;i++){
      let v=rnd(i+14)*1.96-.98
      strip(v,v+.0035,i%3?'#9feaff29':'#000306d0')
    }
    for(let j of [-1,1]){
      strip(j,j*.985,'#83e5ef')
      strip(j*.956,j*.943,'#77b8b988')
      const v=j*(.84-.5*wet)
      let x=460*sin(.92*t+j)
      strip(v,v-j*(.03+.32*wet),H(x-1020,2040,'#42f9ff00','#0b9cdb75','#5fdfff47','#a0fdffcd','#b4f6eb22','#47dbd455','#62dfec00'))
      strip(v,v-j*.015,H(x-1020,2040,'#ffffff10','#a8f8ef','#54e2fa6e','#ffffff','#62d7ff66','#6fe7f9'))
    }
    pop()
  }
  c.globalCompositeOperation='lighter'
  for(let i=0;i<166;i++){
    let u=(rnd(i+4)*2200+167*t)%2200-1100
    let a=P[Math.floor(u/10+121)],v=i%2?1:-1
    let n=v*(1-(.06+.93*wet)*rnd(i*12+3)),x=u+a[2]*n,y=a[1]+a[3]*n
    const f=.5+.5*sin(i*21+3*t)
    if(f<.45)continue
    at(x,y,0)
    c.globalAlpha*=(f-.45)*1.68
    if(i%9===0)halo(0,0,90,23,'#25ccf8')
    if(water>.2)oval(0,0,.7+1.4*f,4+13*rnd(i),i%6?'#78cbd09c':ice)
    else line(-8,0,8,0,ice,1)
    pop()
  }
  pop()
  box(0,0,1600,1000,R(800,462,948,'#00071500','#01111d15','#000714ba'))
  shafts(t,.36+.4*wet)
  dust(t,83,.54+wet*.29)
}
function prepare(id){
  const k=id===53?1:id
  if(kind===k)return
  release()
  const [w,h]=k===1?[2240,3080]:k===2?[2720,2584]:[1800,3410]
  plate=typeof OffscreenCanvas!=='undefined'?new OffscreenCanvas(w,h):Object.assign(document.createElement('canvas'),{width:w,height:h})
  const target=c
  c=plate.getContext('2d')
  if(k===1){
    at(1120,730,0,2);cassette();pop()
    at(210,1690,0,2);hub();pop()
    at(1015,2270);deck();pop()
  }else if(k===2){
    at(480,430);chassis();pop()
    at(392,2192);lathe(388,true);pop()
    at(1020,1823);head();pop()
  }else{
    at(900,850);poolPlate();pop()
  }
  c=target
  kind=k
}
export function release(){
  if(plate)plate.width=plate.height=0
  plate=kind=null
}
export function paint(ctx,id,t,pulse=0){
  c=ctx
  if(id!==3||t>=9.25)prepare(id)
  at()
  if(id===1)opening(t,pulse)
  if(id===2)transport(t,pulse)
  if(id===3)thread(t,pulse)
  if(id===53)closing(t)
  pop()
  c=null
}
