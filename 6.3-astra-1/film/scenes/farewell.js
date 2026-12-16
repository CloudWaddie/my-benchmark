import {Surface} from '../surface.js'
const ink='#03060a', indigo='#0b111a', sea='#233341', lead='#536774', tin='#99aab2', pearl='#c5d3d6', white='#eaf3f3', red='#9c252b', wool='#ab914e'
const {sin,cos,PI,pow}=Math
let c,seed,plate,last
paint.release=()=>{plate=last=null}
function r(n=1){return n*((seed=(1664525*seed+1013904223)>>>0)/4294967296)}
function box(f,x,y,w,h){c.fillStyle=f;c.fillRect(x,y,w,h)}
function p(f,d,s,w=1){
  const a=typeof d==='string'?new Path2D(d):d
  if(f){c.fillStyle=f;c.fill(a)}
  if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke(a)}
  return a
}
function line(f,d,w){p(null,d,f,w)}
function oval(f,x,y,a,b,ang=0,s,w){let d=new Path2D();d.ellipse(x,y,a,b,ang,0,PI*2);return p(f,d,s,w)}
function fade(x,y,X,Y,...colors){
  let g=c.createLinearGradient(x,y,X,Y)
  colors.forEach((s,i)=>g.addColorStop(i/(colors.length-1),s))
  return g
}
function move(x,y,a=0,sx=1,sy=sx){c.save();c.translate(x,y);c.rotate(a);c.scale(sx,sy)}
function end(){c.restore()}
function clip(d){c.save();c.clip(typeof d==='string'?new Path2D(d):d)}
function cut(f,x,y,u,v,w,b=0){
  const d=new Path2D()
  d.moveTo(x,y);d.quadraticCurveTo(x+u*.45-w*v*.006,y+v*.45+w+b,x+u,y+v)
  d.quadraticCurveTo(x+u*.56+w*v*.006,y+v*.56-w*.35+b,x,y);p(f,d)
}
function plank(x,y,w,h,f){
  box(f,x,y,w,h)
  for(let i=0;i<w*.34;i++)cut(r()<.3?'#8da5b444':'#010204cc',x+r(w),y+r(h*.8),r(4)-2,h*.2,1+r(2))
  box(ink,x,y,2,h)
  box(lead,x+w-2,y,1,h)
}
function flowers(x,y,s){
  move(x,y,0,s)
  for(let i=0;i<85;i++){
    let X=r(490)-245,Y=r(220)
    move(X,Y,r(4)-2,.5+r(.9))
    const d=p([ink,indigo,sea,ink,sea][i%5],'M0 80Q-58 27 0 -47Q55 18 0 80Z',ink,2)
    clip(d)
    p('#03060a99','M0 80L-80 70V-70H-2Z')
    p(lead,'M0 -46Q6 38 -1 88Z')
    for(let j=0;j<7;j++)line(j%3?lead:tin,`M-40 ${j*15-55} Q-24 ${j*15-22} 1 ${j*15-18}Q22 ${j*15-25} 39 ${j*15-56}`,j%3?.75:1.2)
    end();end()
  }
  for(let i=0;i<10;i++){
    move(r(420)-210,r(165)-10,r()-.5,.6+r(.65))
    oval(ink,0,0,59,49)
    for(let j=0;j<85;j++){
      let a=r(6.28),l=Math.sqrt(r()),Y=sin(a)*l*48
      move(l*cos(a)*57,Y,r(5),.55+r(.7))
      let col=[white,pearl,tin,lead,sea,indigo][Math.max(0,Math.min(5,Math.floor(Y/19+r(3)+1.2)))]
      p(col,'M0 -1Q-14 -4 -8 -10Q-1 -15 1 -3Q10 -15 11 -5Q11 1 3 1Q13 7 6 11Q0 13 -1 3Q-12 12 -11 3Q-10 -1 0 -1',ink,1.2)
      oval(ink,0,0,2,2);end()
    }
    end()
  }
  end()
}
function house(){
  box(ink,0,0,1500,1000)
  for(let i=0;i<32;i++)plank(i*47,180,47,560,i%3?indigo:sea)
  box(fade(0,215,0,710,lead,white,white,pearl),585,195,325,530)
  box('#ffffff88',641,356,190,359)
  for(let i=0;i<8;i++){
    box('#a2afb788',596,342+i*47,44,2)
    box('#879ba66b',835,342+i*47,49,2)
  }
  for(let x of [592,638,830,869])box('#98a7ae88',x,302,8,408)
  box('#63748155',590,311,310,20)
  p(tin,'M588 715V531H606V552H623V658H690V696L863 698V574H900V720')
  for(let i of [0,1]){
    let x=i?871:213
    box(fade(0,250,0,689,indigo,lead,sea),x,258,379,440)
    for(let j=0;j<22;j++){
      box(ink,x+j*18,255,9,433)
      box('#9eaab250',x+9+j*18,255,1,421)
    }
    for(let j=0;j<7;j++){
      box(ink,x,258+j*68,379,j===4?19:7)
      box(lead,x,265+j*68,379,1)
    }
    for(let j=0;j<12;j++)plank(x+j*31,601,31,101,indigo)
  }
  for(let x of [187,355,542,869,1080,1236])plank(x,210,43,510,indigo)
  for(let x of [583,868])box(white,x,274,2,415)
  for(let x of [540,904])box(ink,x,265,13,458)
  box(ink,0,701,1500,299)
  for(let i=0;i<6;i++){
    const y=701+i*54,x=493-i*82,w=510+i*164
    const d=p(fade(x,0,x+w,0,sea,tin,i?lead:pearl,sea,ink),`M${x} ${y} h${w} l61 23 q-221 -2 -${w+125} 1Z`)
    clip(d)
    p(i===0?white:tin,`M${594-i*53} ${y} l${280+i*95} -3 l36 31 l-${350+i*102} 2`)
    for(let j=0;j<88;j++)cut(r()>.5?'#03060a7d':'#eaf3f380',x+r(w),y+r(24),r(103),-1,r(2))
    end()
    box(indigo,x-64,y+26,w+124,26)
    for(let j=0;j<35;j++)cut(lead,x+r(w),y+27+r(14),r(45),-2,r(2))
    line(ink,`M${x+w*.31+i*13} ${y}l-8 12 -10 3 -1 12v25 M${x+w*.67} ${y}l8 10 -2 5 10 10 v22`,3)
  }
  p('#03060abe','M715 694L806 696L838 728H694L702 753L642 780L658 811L573 835L798 811L780 777L834 761L808 718L747 703Z')
  box(ink,0,0,1500,268)
  for(let i=0;i<21;i++){
    let x=i*76
    p(sea,`M${x} 149l${(754-x)*.07} 106h40l${(x-754)*.07} -106`,ink,4)
  }
  box(ink,0,225,1500,36)
  for(let i=0;i<100;i++)cut(i%4?sea:lead,r(1500),228+r(32),r(150),-1,r(2))
  box('#02040866',0,257,1500,23)
  for(let k=0;k<4;k++){
    for(let i=-2;i<26;i++){
      let x=63*i,y=162-k*58-48*pow((x-750)/800,4)
      move(x,y,0,1.02)
      p(fade(0,-79,0,18,lead,sea,ink),'M-43 -86L21 -86L39 1Q27 23 -4 14L-35 8Z',ink,3)
      p(sea,'M-40 -93Q-20 -101 -17 -83L13 -5L-19 -5Z',ink,2)
      line(tin,'M-19 -6Q-15 -16 -9 -15L-42 -88M10 2Q21 14 46 6',1.8)
      oval(indigo,-2,-2,16,15,0,ink,4)
      line(lead,'M-15 -2C-15 -20 12 -17 9 0C7 13 -10 10 -8 -1Q-6 -9 2 -4',2)
      end()
    }
  }
  flowers(193,628,1.42);flowers(1281,613,1.55)
  flowers(429,762,.95);flowers(1055,754,1)
  flowers(195,867,1.8);flowers(1308,900,1.86)
  for(let i=0;i<145;i++){
    let y=r(1000)
    cut('#03060a88',r(300),y,r(190),-99,r(8))
    cut('#03060a88',1199+r(300),y,r(151),-99,r(10))
  }
}
function gran(t){
  move(752,697)
  p(ink,'M-46 -104L36 -103L33 -18Q63 -2 38 3H13L3 -6L5 -68L-8 -86L-17 -22L-9 -6Q-14 4 -45 3Q-63 4 -45 -15Z')
  p(tin,'M-46 -32L-20 -30L-20 -14L-46 -12ZM10 -37L33 -41V-16L11 -16Z')
  line(pearl,'M-52 -4L-37 -1L-15 -3M12 -3Q26 1 45 -3',2)
  p(indigo,'M-56 -229L56 -227L51 -149L69 -58Q48 -42 12 -48L-5 -55Q-28 -45 -69 -61Z',ink,5)
  p(ink,'M-33 -189L-61 -60L-39 -56L-14 -157L-19 -58L7 -48L2 -153L28 -48L51 -49L38 -153')
  for(let i=0;i<16;i++)cut(lead,-50+r(95),-61-r(13),r(10)-5,-r(79),1)
  move(0,-216,sin(t*2)*.024)
  p(ink,'M-27 -135Q-85 -120 -86 -64L-89 5Q-73 28 -59 17L-56 32Q2 50 58 36L56 -58Q71 -36 87 -40Q106 -47 109 -85L82 -99L69 -87Q62 -122 22 -139Z')
  p(sea,'M-77 6Q-95 -95 -45 -120L-32 -95L-63 -64L-56 -28Z M33 -118Q58 -113 67 -76L81 -55Q48 -68 33 -118')
  p(tin,'M-19 -153L19 -154L26 -131L1 -98L-23 -130Z',ink,2)
  p(lead,'M-44 -125L-31 -131L-22 -95L25 -94L33 -128L44 -124L40 -46L57 77Q24 92 -59 76L-39 -37Z',ink,4)
  p(sea,'M-38 -29L-55 74L-36 79L-19 -18L-14 71L-3 -37L23 -20L42 77L55 76L30 -49L5 -32')
  line(tin,'M-55 69Q-1 81 49 72M-33 -89H32M-35 -77L-30 -48M-46 33L-20 36L-22 51Q-36 66 -45 49',1.5)
  for(let i=0;i<23;i++)cut('#16212c',r(70)-35,-22,r(7)-4,r(90),1)
  p(ink,'M-85 -9Q-70 -31 -47 -33L-20 -39L-13 -11Q-71 28 -85 -9')
  p(tin,'M-25 -34L-6 -46L7 -46L22 -40Q28 -35 12 -37L29 -30Q35 -27 27 -25L13 -24L21 -21Q17 -15 -5 -18L-21 -13Z',ink,2)
  line(lead,'M-14 -34L13 -29M-18 -26L11 -23M-76 -6L-36 -17M-67 -24L-34 -30',1.5)
  move(0,-121,-.08+.06*sin(t*2.7))
  oval(lead,-29,-61,20,19,0,ink,4)
  p(tin,'M-36 -23Q-49 -28 -45 -40Q-43 -45 -37 -39Q-37 -85 -2 -80Q41 -82 39 -40Q47 -45 44 -32L37 -23L32 -21Q28 -6 10 3Q-7 10 -24 -7Z',ink,3)
  p(pearl,'M-12 -62L23 -62L33 -40L28 -19L12 -1L0 -2L-9 -25L-17 -24Z')
  p(ink,'M-40 -33Q-59 -94 -5 -96Q49 -99 39 -36Q35 -57 14 -66Q2 -52 -25 -48L-30 -27Z')
  p(tin,'M-44 -47Q-54 -98 0 -93Q42 -95 39 -52Q31 -73 12 -72Q-11 -54 -30 -55Z')
  for(let i=0;i<22;i++)line(i%3?lead:white,`M${i*1.8-40} ${-55-i*.58}Q${i-42} ${-78-i*.5} ${5+i*.31} ${-89+i*.58}`,1.1)
  p(ink,'M-26 -32Q-15 -44 -6 -33Q-16 -38 -26 -32M7 -33Q20 -46 28 -36Q16 -40 7 -33M-24 -41Q-9 -54 -4 -42Q-10 -48 -24 -41M8 -43Q20 -55 28 -43Q20 -48 8 -43M-10 -16Q3 -9 16 -19Q5 -4 -10 -16')
  line(lead,'M-27 -29L-20 -29L-14 -26M9 -29L22 -29L30 -34M-2 -38L-3 -26L3 -24L6 -25M-10 -22L-14 -14M15 -24L21 -18M-4 -8L6 -9',1.45)
  end()
  move(92,-62,.16+.33*sin(t*4.4)+.06*sin(t*7.1))
  p(ink,'M-21 -4Q-18 -34 -13 -68L15 -66L16 -23Q25 14 3 20Q-12 23 -21 -4')
  line(lead,'M-10 -53L-15 -14M-13 -5L-2 -36M-10 -60L11 -59',2)
  move(0,-65,.19*sin(t*4.4-.9),-1,1)
  p(pearl,'M-10 1Q-9 -10 -19 -23Q-26 -35 -19 -34L-10 -25L-15 -48Q-15 -57 -10 -51L-5 -32L-6 -55Q-5 -65 -1 -57L1 -34L4 -54Q7 -62 9 -54L7 -32L14 -48Q19 -52 18 -44L13 -24Q17 -18 10 0Z',ink,2.4)
  line(lead,'M-8 -23Q-2 -17 -2 -10M-6 -27L8 -29M-8 -5L7 -6',1.4)
  end();end();end();end()
}
function chime(t){
  move(536,222,.09*sin(t*3.8))
  line(tin,'M0 0V103',2)
  p('#9aaebc8f','M-21 117Q-25 85 0 84Q22 85 22 117Q0 124 -21 117Z',pearl,1.7)
  line(white,'M-17 110Q-16 91 -4 89M-21 116Q0 112 22 116',2)
  move(0,109,.34*sin(t*3.8-.8)+.17)
  line(white,'M0 0V45',1.2)
  oval(tin,0,17,5,6)
  let v=sin(4.2*t)*17
  p(pearl,`M-9 43H8Q${v} 79 ${v+19} 110L${v} 117Q${v-16} 88 -9 43`)
  line(lead,`M-5 48Q${v-11} 83 ${v+6} 112`,2)
  end();end()
}
const glass='M123 713Q164 423 274 219Q289 194 342 190Q733 172 1136 190Q1202 192 1217 222Q1313 407 1374 708Q1381 747 1331 747Q845 759 163 746Q116 746 123 713'
function carBack(){
  box(indigo,0,0,1500,1000)
  for(let i=0;i<114;i++){
    const x=r(1500)
    cut(i%2?sea:lead,x,r(600),-96,-565,r(3))
  }
  p(fade(0,50,0,1000,'#45111a',red,'#45111a','#351017',red,'#45111a'),'M-34 1005Q-9 660 67 465L184 139Q209 75 336 76Q702 54 1175 75Q1288 78 1311 153L1459 551L1547 1007Z',ink,18)
  p(ink,'M2 742Q74 363 191 144Q205 118 295 111Q806 92 1227 114Q1293 125 1307 169Q1449 491 1494 768L1370 447L1291 163Q1279 143 1212 139Q738 123 291 140Q235 141 216 165L162 251L74 508Z')
  line('#d56250','M121 357L190 161Q222 82 384 91L917 80M1317 191Q1294 95 1145 97',4)
  p(ink,glass,ink,60);line(lead,glass,41);line(indigo,glass,38)
  p(fade(0,175,0,762,ink,indigo,sea,ink),glass)
  clip(glass)
  p(ink,'M220 311Q770 282 1269 316L1390 545L1030 462L895 404H553L402 532L78 643Z')
  p(fade(0,310,0,482,sea,lead,sea),'M354 466L416 333L1065 325L1189 457Z')
  p(ink,'M637 346Q642 337 668 337H810Q828 339 821 367H644Z M730 345V302H744V345')
  for(let i=0;i<2;i++){
    move(i?1500:0,0,0,i?-1:1,1)
    p(ink,'M26 490L266 265L382 285L297 570Q307 524 342 508Q311 404 339 400Q417 380 484 401Q505 413 487 509Q534 523 544 629L547 753L31 770Z')
    p(fade(190,309,265,538,sea,tin,sea),'M199 375L304 292L336 298L263 562L199 574Z')
    p(sea,'M342 502Q318 411 345 404Q365 394 450 399L358 413Q349 443 359 495L404 511Z M275 638Q298 518 345 515L474 516Q320 517 275 638')
    p(indigo,'M101 631Q125 578 205 599Q326 606 355 720L493 750H78')
    for(let k=0;k<49;k++)cut(sea,174+r(183),650+r(76),-r(45),-r(90),r(2))
    end()
  }
  end()
  p(ink,'M0 819Q696 851 1500 811L1500 822Q703 862 0 828Z M532 1007V931Q539 908 565 909L953 912Q972 913 974 941V1007Z')
  line('#ca5048','M30 804Q770 831 1456 802M29 834Q706 869 1416 833',5)
  for(let i=0;i<2;i++){
    move(i?1500:0,0,0,i?-1:1,1)
    p(ink,'M-10 881H370Q394 886 392 906L379 1012H-10Z')
    box('#67131c',0,898,356,89)
    for(let j=0;j<21;j++)box(red,j*17,903,10,75)
    box('#d7574f',34,911,299,4)
    end()
  }
}
function palm(t,sign){
  const a=t*6+sign
  const X=182+13*sin(a+.6),Y=95+26*sin(a*.8)
  move(0,0,0,sign,1)
  p('#52442a',`M70 150Q119 95 145 128L${X-34} ${Y}L${X+39} ${Y}Q254 274 169 300Q104 305 67 250Z`,ink,6)
  p(ink,'M116 140Q137 183 128 226Q143 207 170 195Q116 249 175 280Q215 271 224 228Q224 308 143 306L102 248Z')
  move(X,Y,-.18+.32*sin(a)+.09*sin(t*10))
  p(wool,'M-39 -5Q3 -12 40 -5L43 46Q1 62 -42 49Z',ink,5)
  for(let j=-36;j<39;j+=6)line('#52442a',`M${j} -2l${j/11} 48`,2)
  move(0,0,.18*sin(a-.9),-1,1)
  const h=p(pearl,'M-27 2C-22 -16 -34 -25 -46 -43C-50 -51 -61 -55 -66 -65C-70 -76 -58 -78 -50 -73L-31 -57Q-24 -56 -27 -65L-44 -115C-48 -130 -34 -135 -28 -121L-10 -80Q-6 -79 -7 -87L-16 -140C-17 -157 0 -157 2 -142L9 -90Q12 -82 14 -90L18 -135C22 -150 36 -145 35 -130L31 -80Q31 -68 37 -75L50 -107C56 -118 68 -113 64 -100L50 -61C42 -42 44 -28 32 -18Q24 -9 28 4Q-3 10 -27 2',ink,3.6)
  clip(h)
  p(tin,'M-65 -79Q-75 -58 -32 -53Q-17 -45 -18 -29Q-7 -12 11 -20Q40 -24 41 -74L62 -112L66 -42L29 11L-31 16L-67 -53Z M-50 -130L-28 -70L-23 -64L-22 -81ZM-11 -149L-9 -81L0 -77Z M20 -142L13 -81L21 -80Z')
  p(white,'M-41 -113L-38 -125L-21 -91ZM-3 -144L0 -148L5 -110Z M28 -140L33 -132L28 -94ZM-18 -60Q-18 -30 8 -39L-2 -57Z')
  line(lead,'M-28 -55Q-11 -52 -8 -27M-15 -63Q2 -51 23 -64M7 -49L27 -55M-16 -14L15 -13M-16 -8L8 -8M-32 -94L-22 -98M-3 -114L4 -116M20 -106L29 -105M46 -87L53 -85',1.6)
  end();end();end();end()
}
function eye(blink){
  p(ink,'M-41 -16Q-22 -39 9 -29L19 -25Q-19 -30 -41 -16')
  move(0,2,0,1,blink)
  const d=p(white,'M-30 6Q-7 -20 22 3Q7 22 -19 14Z')
  clip(d)
  oval(ink,-1,4,16,17)
  oval(white,-7,-2,5,4);oval(tin,6,10,2,2)
  end();end()
  p(ink,`M-39 ${blink*12-10}Q-27 ${blink*8-6} -21 -7Q2 -21 25 6Q0 ${blink*7-13} -27 8L-40 1L-29 1Z`)
  line(sea,`M-30 ${10+blink*3}Q-16 ${11+blink*7} -8 ${10+blink*5}`,1.8)
}
function girl(t){
  move(752+18*sin(3*t),451+10*sin(t*5)+6*sin(9*t),.047*sin(t*3.2))
  p(wool,'M-144 353Q-128 228 -146 178Q-144 124 -89 109L-50 101L48 100L116 122Q143 134 143 181L139 350',ink,7)
  p('#695731','M-144 356Q-117 224 -142 150L-105 166L-76 233L-121 196L-93 293L-15 270L-75 321L94 305L98 188L121 156L137 325Z')
  for(let j=0;j<29;j++){
    let x=-117+j*8
    for(let y=161;y<321;y+=13)line('#3f342676',`M${x} ${y}l3 5 3 -7`,1.4)
  }
  p(tin,'M-47 56L-44 111Q-8 160 40 113L44 65Z',ink,5)
  p('#5c492d','M-71 96Q0 179 68 91L83 110Q-1 205 -88 109Z',ink,4)
  for(let j=-74;j<77;j+=6)line(wool,`M${j} ${136-j*j/160}l${j*.11} 13`,2)
  line('#58472c','M-8 158V328M9 158V328',3)
  for(let j=174;j<337;j+=48)oval(wool,0,j,6,7,0,ink,3)
  move(0,-10,-.12+.12*sin(t*3.17+.8))
  let k=10*sin(4*t)
  p(ink,`M-156 76Q${-132+k} 13 -145 -51C-150 -219 140 -244 145 -54Q146 57 ${156+k} 76L127 65L142 82L52 99L29 81L-76 92L-116 72L-142 82L-137 63Z`,sea,3)
  for(let s of [-1,1]){
    move(0,0,0,s,1)
    p(tin,'M93 2Q118 -25 123 4Q123 31 98 37Z',ink,4)
    line(lead,'M104 6Q117 -5 112 14L104 22',2)
    end()
  }
  const d=p(pearl,'M-103 -37C-106 16 -100 45 -85 62C-65 88 -19 107 2 106Q42 103 83 62Q100 42 104 -16L87 -101L-64 -117Z',ink,4)
  clip(d)
  p(tin,'M-125 -107H112L116 16L86 -45L79 -32L55 -39L10 -27L-42 -38L-81 -30L-93 2Q-103 44 -46 88Q-14 108 27 93L15 111H-128Z')
  p(white,'M9 19L15 30H5Z M58 26L84 18L78 27L61 31Z M-75 21L-48 28L-72 28Z')
  for(let s of [-1,1]){
    move(49*s,0,-s*.14,-s,1)
    let blink=.08+.92*(1-pow(Math.max(0,cos(t*3.45+.5)),8))*(1-pow(Math.max(0,cos(t*2.15+2.9)),s===1?2:90))
    eye(blink)
    for(let j=0;j<7;j++)cut(lead,-39+j*5,27+r(5),-6,10,1.8)
    end()
  }
  p(ink,'M-5 31L1 28L5 31L0 30ZM-36 45Q-39 48 -37 52L-40 51Z')
  move(0,50,-.045,1,.78+.19*sin(t*9)+.1*cos(4*t))
  const laugh=p(ink,'M-37 -2Q-3 7 35 -4C30 19 19 38 0 38Q-24 34 -37 -2')
  clip(laugh)
  p(white,'M-30 -1Q0 7 30 -5L26 6L16 9L14 5L13 10L1 11L0 8L-1 11L-14 10L-17 7L-19 9L-28 6')
  p(lead,'M-27 32Q-10 11 18 25L27 39L-19 43Z')
  end();end();end()
  p(ink,'M-136 70Q-160 -203 -2 -177Q159 -192 130 80L101 74Q114 -3 78 -74L86 -43L53 -40L48 -68L47 -40L-3 -38L-13 -72L-8 -39L-58 -44L-63 -65L-63 -43L-81 -47L-81 -69Q-110 14 -97 80L-128 68Z')
  for(let s of [-1,1]){
    move(0,0,0,s,1)
    p(sea,'M4 -175Q114 -185 138 -68L127 -85L131 -65L118 -88L114 -74Q89 -158 4 -175')
    p(lead,'M-6 -175Q93 -175 127 -103Q73 -171 -6 -175M136 -34Q138 19 148 62L141 49Z')
    for(let i=0;i<32;i++){
      let x=82+r(48),y=-90+r(28)
      line(i%4?sea:lead,`M${x} ${y}Q${x+24} ${y+54} ${x+14+k*.7} ${62-r(75)}`,r(1.7))
      if(i<18)cut(i%4?sea:lead,r(76),-116+r(14),r(10)+3,9+r(16),1+r(2))
    }
    for(let i=0;i<19;i++){
      let X=i*4
      line(i%6?indigo:sea,`M${X*.53} -158Q${X*.92} -133 ${X} ${-43-r(45)}`,1)
    }
    end()
  }
  end()
  palm(t,-1);palm(t,1)
  end()
}
function windowLight(t){
  for(let i=0;i<11;i++){
    let x=(t*590+i*593)%2550-610
    p(i%3?'#01061121':'#deeeee21',`M${x} 158h${i%3?61:197}l456 613h-${i%3?74:245}Z`)
  }
  for(let j=0;j<8;j++)line('#090e1652',`M110 ${216+70*j}q682 10 1290 0`,1.7)
  p('#b4ced51a','M124 635Q469 495 714 549T1388 589L1439 760H112Z')
  for(let i=0;i<35;i++)cut('#eaf3f345',(r(2300)+605*t)%1820-170,204+r(534),18+r(98),-3,r(1.9))
  end()
  p(ink,'M921 750L590 696L399 685L399 671L976 703L976 711L713 699L964 735Q990 753 961 787L912 784Z')
  line(lead,'M408 674L973 705M648 702L959 740',3)
  oval(indigo,940,758,26,26,0,ink,5)
}
function ocean(){
  box(fade(0,0,0,520,ink,indigo,sea,lead,tin),0,0,1500,1000)
  for(let i=0;i<800;i++)cut('#02050a46',r(1500),r(500),r(245),-r(31),r(3))
  let moon=oval(white,760,334,219,217)
  clip(moon)
  for(let i=0;i<140;i++){
    let a=r(7),l=145+r(81)
    cut('#8fa1ac30',760+cos(a)*l,334+sin(a)*l,r(90),-r(18),r(9))
  }
  end()
  for(let j=0;j<3;j++){
    let d='M-10 520'
    for(let x=-10;x<1520;x+=9)d+=`L${x} ${512-(.75+.23*cos(x/72+j*3)+.09*sin(x/13+j)+.44*sin(x/349+j))*pow(Math.abs(x-765)/706,1.8)*(98-j*27)-r(5)}`
    p([lead,sea,ink][j],d+'V550H-10Z')
  }
  box(fade(0,514,0,647,sea,indigo,ink),0,514,1500,167)
  box(ink,0,513,1500,3)
  for(let i=0;i<1050;i++){
    let x=r(1560)-60,y=518+r(119)
    cut(i%3?sea:lead,x,y,6+r(67),-r(2),.6+r(2.8))
  }
  box(ink,0,641,1500,359)
  box(fade(0,665,0,756,lead,sea,ink),0,665,1500,89)
}
function drive(t){
  move(737-59*sin(.75*t)+12*sin(2*t),692+sin(t*26)*1.1,.01*sin(t*14))
  p(fade(-320,0,-73,0,'#eaf3f300','#eaf3f36e',white),'M-88 -30L-397 -10L-420 16L-91 -18Z')
  oval(ink,0,1,138,6)
  p(red,'M-99 -10L-95 -38L-84 -42L-51 -47L-19 -75Q-13 -80 -6 -80L66 -79Q73 -78 74 -71L90 -42L91 -14L81 -10Z',ink,4)
  p(ink,'M-46 -46L-18 -74H62L75 -44ZM-98 -18L89 -23L89 -13H-99')
  p(tin,'M-37 -51L-15 -71H11V-49ZM18 -70H57L66 -49H18Z')
  p(ink,'M-19 -49L-11 -54L-13 -60Q-10 -71 -1 -65L2 -59L1 -54L6 -48ZM35 -48L40 -54Q36 -67 48 -63L51 -55L56 -48Z')
  line(ink,'M11 -46L10 -21H-37L-40 -42M-3 -40H6M42 -40H51',1.7)
  line('#f7927a','M-90 -39L-50 -44L-15 -77H62M-49 -42L81 -40',2)
  line(white,'M-94 -33H-85M83 -28H91',6)
  for(let x of [-63,59]){
    oval(ink,x,-13,17,17)
    oval(lead,x,-13,9,9);oval(indigo,x,-13,6,6)
    move(x,-13,-t*35)
    line(tin,'M-6 0H6M0 -6V6',2)
    end()
  }
  end()
}
function coast(t){
  for(let j=0;j<4;j++){
    move(((t*(33+j*12)+[335,1050,142,945][j])%3100)-740,125+j*103,-.088,1,.53)
    p(j===0?indigo:'#233341bc','M-731 53Q-460 27 -403 12Q-300 -3 -269 -15Q-223 -18 -144 -17Q-93 -44 -12 -42Q40 -40 79 -19Q144 -25 216 -8L472 -6L334 1L583 4L-226 22L235 29Z')
    for(let i=0;i<32;i++)cut(j?lead:sea,-550+r(721),-12+r(61),r(598),-r(26),r(7))
    end()
  }
  for(let j=0;j<308;j++){
    let h=r(),x=749+(r()-.5)*(432-h*140)*(r()+.2),y=518+119*h
    cut(sin(t*5+j*23)>.27?white:tin,x+sin(4*t+j)*h*12,y+cos(j+t*4)*1.5,(9+r(66))*(.73+.33*sin(t*5+j)),.8,1+r(2.7),sin(j+t)*2)
  }
  for(let i=0;i<7;i++){
    move((t*28+687+i*44)%1660-86,320-22*i+sin(i*2)*52+sin(i+t*2)*5,cos(i+t)*.3,.52+r(.57))
    let y=sin(t*6+i)*10
    p(ink,`M-24 ${y}Q-6 -8 0 1Q7 -6 22 ${y-4}Q7 -3 -1 6Q-9 -5 -24 ${y}`)
    end()
  }
  for(let i=0;i<11;i++){
    let x=(t*430+i*162)%1782-180
    box(ink,x,620,8,52)
  }
  box(ink,0,626,1500,9)
  box(tin,0,626,1500,2)
  for(let j=0;j<81;j++) cut(j%3?ink:lead,(t*470+r(2010))%1980-310,668+r(83),80+r(219),0,1+r(3))
  for(let j=0;j<6;j++)box(tin,(t*523+j*322)%1932-335,708,182,4)
  drive(t)
  for(let i=0;i<26;i++){
    let X=(t*753+i*74)%1924-262
    move(X,880+r(60),-.3,.5+r(.63))
    for(let j=0;j<8;j++){
      let a=92+r(160),b=r(195)+14*sin(t*3+i)
      let d=new Path2D()
      d.moveTo(0,0);d.quadraticCurveTo(b*.3,-a*.9,b,-a)
      d.quadraticCurveTo(b*.33,-a*.8,16,0)
      p(j%3?ink:indigo,d)
    }
    end()
  }
}
function petals(t){
  for(let i=0;i<17;i++){
    let x=750+(i%2?1:-1)*(194+r(340)),y=695+r(247)
    move(x,y,-.25+.26*sin(t*2+x),.32+r(.25))
    let sway=18*sin(2.3*t+x)
    line(sea,`M0 108Q-8 55 ${sway} 2`,4)
    move(sway,0,-.21*sin(2.3*t+x))
    p(indigo,'M0 72Q-41 45 0 -47Q56 18 0 72Z',ink,3)
    line(lead,'M0 -47Q6 19 0 72M-21 1L2 30L20 4M-13 -18L2 3L15 -13M-15 32L0 51L20 32',2)
    end();end()
  }
  for(let i=0;i<13;i++){
    const x=(r(1720)+t*68)%1720-135+37*sin(t+i), y=(r(800)+t*59)%840+187
    move(x,y,t*2+i,.7+.3*sin(t+i),.55*cos(t*3+i))
    p(i%2?pearl:sea,'M-10 1Q-4 -9 9 -3Q1 7 -10 1')
    end()
  }
}
export function paint(ctx,id,t){
  if(last!==id){
    plate=new Surface(1500,1000)
    c=plate.getContext('2d')
    seed=152
    ;[null,house,carBack,ocean][id]()
    last=id
  }
  c=ctx
  c.drawImage(plate,0,0)
  seed=45
  if(id===1){
    gran(t);chime(t)
    petals(t)
    for(let i=0;i<42;i++){
      const x=536+r(390),y=295+r(359)
      oval('#ffffffb0',x+27*sin(t+i),y+27*cos(t*1.3+i*6),r(2),1)
    }
  }else if(id===2){clip(glass);girl(t);windowLight(t)}
  else coast(t)
}
