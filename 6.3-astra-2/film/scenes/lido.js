const {sin,cos,PI,hypot,sqrt,atan2}=Math, TAU=2*PI
const ink='#060f19',blue='#0a3445',petrol='#125765',milk='#fff2cb',red='#ef482f'
const clamp=x=>Math.max(0,Math.min(1,x)),mix=(a,b,t)=>a+(b-a)*t
function ease(a,b,t){let p=clamp((t-a)/(b-a));return p*p*(3-2*p)}
const frac=x=>x-Math.floor(x)
function seed(i){let v=Math.imul(i+4171,0x45d9f3b);v=Math.imul(v^(v>>>16),0x45d9f3b);return ((v^(v>>>16))>>>0)/4294967296}
function keys(t,k){
  let i=1
  while(i<k.length-1&&k[i][0]<t)i++
  let a=k[i-1],b=k[i],p=ease(a[0],b[0],t)
  return a.slice(1).map((v,j)=>mix(v,b[j+1],p))
}
let c,atlas
export function release(){atlas=null;c=null}
function move(x,y,a=0,s=1,h=s){c.save();c.translate(x,y);if(a)c.rotate(a);if(s!==1||h!==1)c.scale(s,h)}
function back(){c.restore()}
function box(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function dot(x,y,w,h,col,a=0){c.fillStyle=col;c.beginPath();c.ellipse(x,y,w,h,a,0,TAU);c.fill()}
function path(d,col,w=0){let p=new Path2D(d);if(w){c.strokeStyle=col;c.lineWidth=w;c.stroke(p)}else{c.fillStyle=col;c.fill(p)}}
function line(col,w,...pts){
  c.beginPath();c.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1])
  if(w){c.lineWidth=w;c.strokeStyle=col;c.stroke()}else{c.fillStyle=col;c.fill()}
}
function grad(x,y,X,Y,...cols){let g=c.createLinearGradient(x,y,X,Y);cols.forEach((v,i)=>g.addColorStop(i/(cols.length-1),v));return g}
function glow(x,y,r,col){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');box(x-r,y-r,2*r,2*r,g)}
function tile(x,y,w,h,X,Y,W=w,H=h){c.drawImage(atlas,x,y,w,h,X,Y,W,H)}

function port(){
  box(0,0,2200,1050,grad(0,0,0,990,'#094565','#268e9d','#a6d6bd','#ffdda0'))
  glow(1270,570,650,'#ffdc86a0')
  dot(1270,570,124,124,'#fff7c9')
  for(let i=0;i<120;i++){
    let y=seed(i)*600+210,x=seed(i+999)*2300-100,w=seed(i+73)**2*480
    line('#ffe7b833',0,x-w,y+6,x+w*.57,y-3,x+w,y-2,x+4,y+5)
  }
  for(let i=0;i<4;i++){
    let col=['#71a8a4','#468992','#316975','#245265'][i]
    c.fillStyle=col;c.beginPath();c.moveTo(0,1080)
    for(let x=0;x<=2210;x+=8)c.lineTo(x,825+i*40+sin(x/260+i)*55+sin(x/88+i)*19+seed(x+i)*10+sin(x/19)*6)
    c.lineTo(2210,1080);c.fill()
  }
  for(let i=0;i<95;i++){
    let x=i*24,y=911+seed(i)*57,w=13+seed(i+100)*36
    box(x,y,w,110,'#285363')
    box(x+w*.58,y,w*.42,88,seed(i)>.4?'#c9b482':'#68938d')
    line('#153e50',0,x-2,y,x+w*.36,y-10,x+w*.74,y-10,x+w+3,y)
    for(let a=0;a<3;a++)box(x+w*.68,y+6+a*11,4,7,blue)
  }
  for(let x of [265,879,1906]){
    move(x,935)
    box(-12,-74,24,100,'#20495a');box(2,-74,10,80,'#eed099')
    line(blue,0,-15,-73,0,-143,14,-73);line(blue,1,0,-125,0,-160)
    box(4,-66,4,12,blue);back()
  }
  for(let i of [0,1,2,3]){
    move([467,618,1553,1749][i],980,0,i%2?.82:1.1,1)
    line(blue,7,-36,0,-10,-96,8,-96,40,0)
    line(blue,5,-56,-68,-26,-72,127,-186,135,-183,7,-66,-56,-61)
    line(blue,2,-56,-68,-17,-141,132,-185,129,-102)
    line(blue,3,-28,-72,-17,-141,8,-78,-17,-83)
    box(-38,-89,49,25,blue);box(-9,-84,18,10,'#d8c68d')
    for(let j=0;j<11;j++)line(blue,1,-16+12*j,-78-9*j,4+12*j,-68-11*j)
    back()
  }
  box(0,985,2200,65,'#194455')
  for(let i=0;i<490;i++){
    let x=seed(i+711)*2200,y=seed(i+333)*970
    line(i%2?'#fffbd71d':'#0323381d',.85,x,y,x+5+seed(i)*77,y-2)
  }
}
function build(){
  let ctx=c
  atlas=typeof OffscreenCanvas==='undefined'?document.createElement('canvas'):new OffscreenCanvas(2200,2360)
  atlas.width=2200;atlas.height=2360;c=atlas.getContext('2d')
  c.save();c.beginPath();c.rect(0,0,2200,1050);c.clip();port();back()
  move(160,2320);terrace(0);back()
  move(0,1050)
  for(let i=0;i<22000;i++){
    let x=seed(i)*1600,y=seed(i+25000)*1000,l=seed(i+65000)**8
    box(x,y,.7+4*l,1+seed(i+333)*1.6,i%3?'#040c2240':'#fff5cb65')
    if(i%11===0)line(i%2?'#fff9ca75':'#00233e4d',.75,x,y,x-2-l*32,y+2+l*15)
  }
  for(let i=0;i<280;i++){
    let x=seed(i)*1600,y=seed(i+43)*1000
    for(let j=0;j<8;j++)line(i%2?'#09233339':'#fff5ca45',.7,x+2*j,y+j,x+2*j-11,y+j+14)
  }
  back()
  move(1750,1450)
  dot(0,0,97,97,grad(-70,-70,60,70,'#fffde2cf','#23567490','#0315303a','#cbfffdbf'))
  path('M-90 1Q-79 -96 8 -92Q-40 -79 -53 -47Q-81 -36 -90 1M-37 84Q54 112 90 14Q74 77 -37 84','#fffde9')
  dot(42,-68,19,8,'#fffde9',.56);dot(0,67,23,5,'#fffde9')
  back();c=ctx
}
function sky(x,y,s=1){tile(0,0,2200,1050,x,y,2200*s,1050*s)}
function gulls(t,y){
  for(let i=0;i<9;i++){
    let x=490+i*103+t*(14+i)
    move(x,y+sin(i*3)*49+13*sin(t+i),-.14,.55+seed(i)*.6)
    let a=12*sin(3.6*t+i*20)
    path(`M-27 ${a}Q-16 ${a-5} 0 1Q11 ${a-10} 26 ${a-3}Q12 ${a-5} 2 4L-6 2Q-13 ${a-3} -27 ${a}`,i%3?blue:milk)
    back()
  }
}
function locks(t,wind,lift){
  let x=-33,y=15
  for(let j=0;j<11;j++){
    let a=.65+wind*.64+lift*.74+.32*sin(t*5.3-j*.58)+.14*sin(t*8-j*.35)-j*.034
    let X=x-11*sin(a),Y=y+11*cos(a),w=10-j*.47
    move(x,y,a)
    dot(0,4,w,11,ink)
    for(let d of [-1,1]){
      dot(d*w*.37,5,w*.57,8,d<0?'#0c1b28':'#152a35',d*.63)
      line(d<0?'#7b5745':'#30455a',.9,0,8,d*w*.79,2)
    }
    back();x=X;y=Y
  }
  move(x,y,.8+wind*.6+.7*sin(t*4))
  path('M0 0Q-29 -20 -26 -5Q-26 13 -2 3Q22 16 22 -6Q21 -16 0 0M-5 1Q-21 13 -27 34L-20 30L-16 37Q-13 17 0 3Q16 22 5 45L18 38Q18 12 4 2',red)
  line('#ffac69',2,-23,-8,-7,-2,3,2,17,-4)
  dot(0,0,5,6,'#b5221f')
  path('M-4 4L-10 22L1 18L7 24L4 3',ink);back()
}
function face(t,wind,lift,angle){
  move(0,-184,angle)
  locks(t,wind,lift)
  path('M-16 61L-14 28Q-47 15 -34 -18Q-15 -53 21 -35Q40 -28 36 -5L43 5L38 8L39 13L36 17Q39 28 30 29L14 28Q6 37 12 53',grad(-17,5,40,20,'#47303a','#a4543e','#ffc074'))
  path('M35 -16L36 -5L43 5L38 7L37 11L33 10L35 1M37 19Q38 28 30 29L18 28Q32 26 37 19',milk)
  path('M35 10L40 11Q35 21 29 13Z','#561d23');line('#ffdeb0',1,33,12,38,12)
  path('M23 0Q30 -6 35 -2Q30 -2 30 1L29 4L27 0',ink)
  line('#67302b',1,22,-7,30,-9,33,-8)
  path('M-12 39Q-40 23 -43 7Q-53 -33 -18 -45Q18 -57 36 -33Q44 -21 43 -11L40 -10L35 -23L37 -10L13 -8L12 -19L8 -6Q7 16 -6 27L-3 18Z',ink)
  path('M-44 -6Q-43 -42 -3 -46Q27 -47 38 -25Q7 -47 -17 -32L-32 -13L-32 -22','#273341')
  for(let j=0;j<7;j++)path(`M${5*j} ${-45+j*.75}q${18-j} 9 ${13-j*.35} ${30+j*.6}`,j%3?'#435064':'#ac7651',.77)
  dot(3,6,6,9,'#cf7951',-.46);path('M0 7Q0 -3 6 6L4 8','#693234',1.6)
  path('M-36 -19Q-57 -2 -40 30M-19 15Q-20 40 -34 44',ink,1.4)
  back()
}
function foot(far){
  path('M-11 -6Q-17 9 -9 13Q-5 16 8 12Q26 15 37 13Q45 11 42 6Q40 3 33 4L22 1Q11 -4 10 -11L-9 -12',far?'#63393a':grad(-3,9,8,-7,'#833c34','#d67747','#ffc57a'))
  path('M10 -9Q23 4 34 3L41 5L30 5Q16 1 10 -4',far?'#b86447':milk)
  for(let i=0;i<3;i++)line('#73362f',.9,31+i*3,13,33+i*3,9)
}
function leg(x,y,pitch,far){
  let r=Math.min(192,hypot(x,y)),a=atan2(-x,y),b=Math.acos(Math.min(1,r/192))
  let tone=far?grad(-19,0,22,0,'#292130','#86453a','#c57651'):grad(-19,0,19,0,'#723535','#cd7047','#f4a461','#ffe097')
  move(far?-6:3,0,a-b)
  path('M-22 -5C-31 19 -22 51 -15 76L-14 96Q-3 110 15 97Q17 85 19 72C27 32 31 -4 12 -12Z',tone)
  path('M19 9Q24 34 15 85Q28 41 23 9',far?'#a56144':milk)
  move(0,96,2*b)
  path('M-14 -5Q-12 2 -15 18Q-18 31 -14 48L-10 92Q-12 103 9 96Q9 53 14 22Q19 -6 11 -9Q-5 -15 -14 -5',tone)
  path('M14 -2L14 21L8 81L10 41L11 14Z',far?'#ed9652':milk)
  move(0,96,pitch-a-b);foot(far);back();back();back()
}
function towel(t,wind){
  move(0,0,-.15+wind*.73+.12*sin(t*8))
  let x=18*sin(t*6),y=16*sin(t*9),q=-90+35*sin(t*7)
  path(`M0 -5Q-28 16 -55 95Q-72 150 ${q} 231L${q+37} 243L${x+12} 211L${y+34} 224Q41 184 12 117Q-1 73 8 4Z`,grad(-72,120,24,109,'#8d1724','#ff3e21','#ac2022','#f04d34'))
  path(`M-6 7Q-5 103 ${q+37} 235Q-51 176 -6 7M4 10Q7 135 ${x+12} 211Q-15 118 4 10`,'#701224')
  line('#ffd292',3,q+4,219,q+36,229,x+10,196,y+31,209)
  for(let j=0;j<15;j++){let u=j/15;let a=mix(q,y+34,u),b=230-18*u+7*sin(u*7);line('#ce3022',1.4,a,b,a-5,b+10+seed(j)*9)}
  back()
}
function arm(a,b,far,carry,t,wind){
  move(far?6:-6,-120,a)
  let tone=far?grad(-11,0,13,0,'#362231','#844137','#df8753'):grad(-12,0,14,0,'#793336','#d4794a','#ffc077')
  path('M-14 -1C-18 15 -12 41 -10 69Q-8 80 9 71Q12 32 15 6Q16 -12 2 -15Q-11 -16 -14 -1',tone)
  move(0,69,b)
  path('M-10 -2Q-13 14 -9 31L-6 63L6 65Q9 42 11 16Q13 -7 4 -9Q-7 -11 -10 -2',tone)
  path('M10 0Q14 10 6 55L8 21',far?'#d18a4f':milk)
  move(0,62,carry?-.2:.18)
  if(carry){
    move(0,9,-a-b-.12);towel(t,wind);back()
    path('M-7 0L-11 15Q-9 24 1 21Q10 20 12 12L6 0',tone)
    for(let i=0;i<3;i++)line('#753431',1,-5+i*4,14,-6+i*4,20)
  }else{
    path('M-6 -2Q-10 10 -6 19L-2 35Q1 37 0 29L-1 18L4 37Q7 39 6 32L4 18L10 34Q13 35 12 30L8 16L15 28Q18 29 16 24L10 10Q19 16 18 11L6 -2',tone)
  }
  back();back();back()
}
function girl(t,p,dress){
  let {lean,head,far,near,arms,wind,lift}=p
  leg(...far,true)
  move(0,0,lean)
  arm(arms[0],arms[1],true,false,t,wind)
  face(t,wind,lift,head-lean)
  path('M-25 13Q-34 3 -23 -36Q-16 -72 -30 -110Q-34 -133 -13 -144L5 -146Q26 -141 26 -106L22 -48L31 -11L18 10Z',grad(-23,0,26,0,'#9b4636','#f49f5e','#ffce84'))
  path('M-26 12Q-34 6 -24 -36Q-19 -75 -29 -113Q-19 -95 -13 -120L-13 -140L-6 -142Q-4 -96 19 -101L17 -138L22 -134L25 -103L22 -48L31 -11Q10 -4 10 8L6 21Z',grad(-23,0,21,0,'#7d1021','#d81e1d',red))
  path('M18 -94L23 -99L21 -51L29 -15L15 -41Z','#ff8252')
  back()
  leg(...near,false)
  move(0,0,lean)
  path('M-27 -26Q-10 -38 19 -26L27 -16Q-2 -26 -4 13Q-25 18 -29 5',grad(-25,0,10,0,'#8b1623','#d9211e',red))
  if(dress){
    let dx=-45+sin(t*14)*16,dy=54+cos(t*15)*13
    path(`M-8 -144Q-33 -140 -29 -108L-30 -48Q-50 -9 ${dx-62} ${dy-24}Q${dx-36} ${dy+22} ${dx} ${dy+15}Q-11 ${dy+35} 55 ${dy+13}L26 -48L27 -105Q27 -133 11 -141L15 -102Q-10 -102 -8 -144`,grad(-77,42,37,55,'#607f86','#c4bc97','#fff4c9'))
    for(let j=0;j<12;j++){
      let x=dx-55+j*13
      path(`M${-26+j*4} -49Q${x*.45} -2 ${x} ${dy+10-Math.max(0,4-j)*6}L${x+7} ${dy+5-Math.max(0,4-j)*6}`,j%2?'#19354751':'#fff7cf99')
    }
    line('#b9976a',3,-30,-52,25,-49)
  }
  arm(arms[2],arms[3],false,dress,t,wind)
  back()
}
function sprint(t,u,drop,wind){
  function step(v){
    let [x,y,a]=keys(v,[[0,54,174,.02],[.12,20,164,0],[.32,-44,160,.42],[.45,-111,123,1.16],[.62,-133,46,1.38],[.78,-37,91,.9],[.93,49,153,.16],[1,54,174,.02]])
    if(v<.32){x=54-v*288;y-=drop*96*v}
    else y-=drop*31*(1-ease(.32,.65,v))
    return [x,y,a]
  }
  let a=cos(TAU*(u-.06))
  return {far:step(frac(u+.5)),near:step(frac(u)),arms:[.29-a*.92,-1.23,.33+a*.89,-.96],wind,lift:0,head:.16+sin(u*TAU*2)*.06,lean:.26+.07*a}
}
function rail(x,y,len,slope,near){
  let col=near?ink:'#152b33'
  for(let i=0;i<len;i+=72){
    move(x+i,y+i*slope)
    box(-5,-347,10,369,col);box(4,-341,2,340,'#bd8448')
    dot(0,-278,10,13,col);dot(0,-48,8,11,col)
    line(col,5,2,-277,36,-182+36*slope,72,-277+72*slope)
    line(col,5,2,-66,36,-182+36*slope,72,-66+72*slope)
    dot(36,-182+36*slope,12,12,col)
    back()
  }
  for(let [h,w] of [[-343,23],[-313,5],[-24,7]])line(col,w,x,y+h,x+len,y+h+len*slope)
  line('#b77b43',3,x,y-355,x+len,y-355+len*slope)
}
function stair(t){
  let clock=3.22*t+.027*t*t, count=Math.floor(clock),f=frac(clock),run=clock*144
  let drop=1-ease(20.96,21.48,clock),floorY=48*Math.min(clock,21)
  let pull=ease(1.65,5.85,t),sc=mix(2.72,1.18,pull)+ease(7,9.8,t)*.21
  let y=540+pull*150+13*sin(clock*TAU)+9*sin(t*7)
  let escape=ease(6.5,9.8,t)
  sky(-282-t*12,-510+escape*80,1.2);gulls(t,321)
  box(0,688+escape*40,1600,400,'#ffd480')
  move(800,y,.035*sin(t*2.5)-.043+pull*.065,sc)
  c.translate(-run,-floorY)
  let end=3810,gate=3600
  box(-800,-2000,end+800,3100,grad(0,0,1300,-1500,'#31555b','#12303b',ink))
  line('#0d2531',0,-600,-570,2900,565,3800,565,3800,1250,-600,1000)
  for(let i=-2;i<8;i++){
    let x=i*475+44,Y=Math.min(x/3,1008)
    if(Math.abs(x-run)>1250)continue
    move(x,Y)
    box(-49,-1300,40,1300,'#081621');box(-15,-1300,6,1300,'#895f44')
    box(80,-908,275,654,ink)
    box(93,-898,251,628,grad(0,-884,0,-263,'#427f82','#f8db98',milk))
    for(let j=0;j<4;j++)box(99+j*70,-898,9,630,'#27353a')
    for(let j=1;j<5;j++)box(93,-898+j*123,251,8,blue)
    line('#ffdc9488',0,91,-275,345,-275,-84,115,-309,115)
    for(let j=0;j<4;j++)line('#2e3c4044',8,100+j*70,-275,-310+j*67,120)
    box(61,-268,307,10,'#be9e66')
    for(let j=0;j<9;j++)line('#030e1b60',1,5,-66*j,410,-66*j)
    back()
  }
  rail(0,-83,3024,1/3,false)
  for(let i=count-10;i<=Math.min(count+10,20);i++){
    let x=144*i,Y=48*i
    move(x,Y)
    line('#c8b588',0,0,0,144,0,198,-80,56,-80)
    line('#5f7470',0,54,-79,195,-79,165,-35,11,-16)
    box(0,0,145,900,grad(0,0,0,240,'#726452','#203741','#0b1723',ink))
    box(-4,-3,154,7,'#f3c683');box(-4,5,154,9,'#263338')
    for(let j=0;j<28;j++){let x=seed(j+i*21)*139;box(x,seed(j+i*3)*61,6,1.6,'#ead09f5a')}
    back()
  }
  box(3024,1008,2800,1200,grad(3030,1070,4020,1070,'#1b3237','#b17b48','#ffdf9a'))
  line('#ffd37c',0,3024,1008,3070,928,5460,928,5460,1008)
  for(let i=0;i<14;i++){let x=3024+i*188;line('#0c172256',2,x+44,928,x,1008,x-385,1510)}
  if(t>4){
    move(gate,1008)
    box(-130,-1200,133,1200,'#0b1722');box(-5,-1276,27,1276,'#75543b')
    path('M0 0L0 -1200H400V-580Q4 -560 0 0',ink)
    path('M9 -44Q40 -558 400 -565','#f0bc75',5)
    box(0,-485,18,480,ink)
    for(let j=0;j<7;j++){
      move(38+j*43,0)
      box(-4,-495,8,470,ink)
      path('M0 -455Q55 -382 0 -273Q-53 -382 0 -455',ink,5)
      line(ink,0,-10,-491,0,-528,10,-491)
      back()
    }
    for(let Y of [-456,-262,-239,-21])box(0,Y,302,10,ink)
    for(let j=0;j<8;j++)line('#0a20308a',7,43*j,-5,43*j-498,332)
    back()
  }
  let hy=-186+12*sin(TAU*(f+.03))
  move(run,floorY+hy)
  dot(-20,-hy+5,110,9,'#0514238c')
  girl(t,sprint(t,frac(clock/2),drop,1),true)
  back()
  for(let i=1;i<8;i++){
    let x=475*i,Y=Math.min(x/3,1008)
    if(Math.abs(x-run)>1000)continue
    line('#ffdb9136',0,x+92,Y-275,x+346,Y-275,x-374,Y+408,x-644,Y+408)
  }
  if(run<3280)rail(-600,214,2880,1/3,true)
  for(let i=0;i<5;i++){
    let x=i?906*i-20:-225
    box(x,Math.min(x/3,1008)-1080,i===4?92:38,2010,ink)
    box(x+37,Math.min(x/3,1008)-1080,3,2010,'#c59058')
  }
  move(gate+210,1008,0,1-ease(6.93,8.2,t)*.94,1)
  for(let j=0;j<9;j++)box(j*58,-730,13,1180,ink)
  for(let Y of [-480,-274,-258,-29])box(0,Y,476,13,ink)
  back()
  back()
  if(t>6){
    c.save();c.globalAlpha=ease(6,8.65,t)
    glow(1040,383,730,'#ffbd5f88')
    c.globalAlpha=ease(8.22,10,t)
    box(0,0,1600,1000,grad(0,20,900,820,'#fff1c6','#ffdf85cc','#fff2c844'))
    back()
  }
}
function shade(x,y,r,a,clr){
  move(x,y,a,r/100)
  line(blue,4,0,-54,2,95)
  dot(0,0,102,12,'#112e39')
  for(let j=0;j<10;j++){
    let p=-cos(j*PI/10)*102,q=-cos((j+1)*PI/10)*102
    path(`M0 -54Q${p*.8} -41 ${p} 0 Q${(p+q)/2} 12 ${q} 0 Q${q*.8} -41 0 -54`,j%2?clr:milk)
    line('#55293555',1,0,-54,p,0)
  }
  dot(0,-55,3,5,blue);back()
}
function flags(t,x,y,w,d,n){
  let h=u=>4*u*(1-u)*d
  for(let i=0;i<n;i++){
    let a=i/n,b=(i+.78)/n,X=x+a*w,Y=y+h(a),H=y+h(b)
    line(blue,1.5,X,Y,x+w*(i+1)/n,y+h((i+1)/n))
    let k=t*5+i*1.3
    line([red,milk,'#f5b347',petrol,milk][i%5],0,X,Y,x+w*b,H,X+.59*w/n+10*sin(k),H+45+10*sin(k+2),X+10,Y+19+7*cos(k))
  }
}
function tiny(t,x,y,s,i){
  let k=t*3+i,a=.32*sin(k),clr=[ink,'#ad5436','#512732','#df9355'][i%4]
  move(x,y,.05*sin(k),s)
  line(clr,5,-2,-21,-4+a*6,-11,-4+a*7,0)
  line(clr,4,2,-21,4-a*6,-10,5-a*10,0)
  path('M-6 -37Q0 -42 7 -37L5 -30L6 -19L-5 -19',clr)
  box(-6,-24,12,6,i%3===0?red:ink)
  dot(0,-44,5,6,clr)
  dot(-1,-47,5,3,i%3?ink:milk)
  line(clr,3,-6,-35,-8-a*3,-25,-9+7*a,-21)
  line(clr,3,6,-36,11+a*9,-31,11+5*a,i%7?-24:-42)
  back()
}
function terrace(y){
  box(-140,y-85,1970,100,'#e0c296')
  box(-140,y-99,1970,26,'#315e63')
  box(-140,y-15,1970,14,'#295867')
  for(let j=0;j<132;j++){
    let x=j*14-106
    box(x,y-16,12,13,j%6?'#377779':milk)
    line('#bb9a75',.8,x-11,y-67,x,y-19)
  }
  for(let j=0;j<16;j++)shade(110*j-24,y-92,45+seed(j)*34,.1*sin(j),[red,'#f2943d',petrol][j%3])
}
function deck(t,y){
  tile(0,2120,1980,210,-160,y-200)
  for(let j=0;j<115;j++){
    let x=seed(j+49)*1970-149
    tiny(t,x+(j%3===0?42*sin(t*.5+j):0),y-20-seed(j)*47,.39+seed(j+35)*.66,j)
  }
  box(-140,y-20,1970,6,milk)
}
function pool(t,y,h){
  box(-180,y,2020,h+160,grad(0,y,0,y+h,'#27878d','#68c6b2','#22a1a1','#085e73','#05374e'))
  for(let j=0;j<64;j++){
    let v=j/64,Y=y+h*(.09*v+.91*v**2),S=.14+v*1.5
    for(let i=0;i<19;i++){
      let k=j*20+i,x=seed(k)*1910-160+35*sin(1.8*t+j*.5+i)
      let len=(25+seed(k+3)*138)*S,ph=t*(2+seed(k+52))+k
      let f=sin(ph)*S*5,w=(.95+sin(ph*.64)*.7)*S*4
      let col=['#0a536a90','#bdf4cf99','#ebffd699','#00314e66','#0c7289a8','#b9f3d988'][k%6]
      if(Math.abs(x-747+sin(ph)*v*120)<50+v*36)col=j%3?'#d5402780':'#44193271'
      if(x>846+f*30&&x<1030+sin(ph)*112&&i%2)col='#fffad9dc'
      line(col,0,x-len*.25,Y,x,Y-w,x+len*.44,Y+f-w,x+len,Y+f,x+len*.67,Y+f+w*.4,x+len*.27,Y+w*.6)
    }
  }
  for(let i=0;i<260;i++){
    let k=seed(i+432),x=seed(i+139)*1960-159,Y=y+h*k*k,z=sin(t*4+i*123)
    if(z>0.18){let s=.4+z*k*2.55;line(milk,0,x-s*9,Y,x,Y-s,x+s*14,Y-1,x,Y+s)
      if(i%18===0)line(milk,0,x-s,Y,x,Y-10*s,x+s,Y,x,Y+8*s)}
  }
}
function swimmer(t,x,y,s,i){
  let a=t*(4+seed(i)*2)+i
  move(x,y+3*s*sin(a),0,i%2?-s:s,s)
  for(let j=0;j<5;j++)line('#ccf8d9b0',2,8-17*j,sin(a+j)*4,40-13*j,5*sin(a+2*j))
  dot(-9,-4,19,5,blue)
  dot(6,-8,8,8,i%5?ink:'#8a4536',.3)
  dot(4,-11,8,5,[milk,red,'#ffc956',blue][i%4],.3)
  if(i%3){
    let u=cos(a),h=Math.max(0,sin(a))*27
    line('#243141',5,-12,-3,18*u-12,-h,34*u-7,-h*.6)
    line('#e89856',2,-12,-6,18*u-12,-h-2,34*u-7,-h*.6)
    for(let j=0;j<8;j++)dot(-32+j*3,1-13*frac(t*2+seed(j+i)),1.4,2,milk)
  }
  line('#a4e5d0',4,-23,1,14,1)
  back()
}
function diving(t){
  move(717,492)
  path('M-89 0Q-32 -186 -54 -353L-23 -353Q-13 -216 9 -129L41 0',grad(-53,0,28,0,'#6d2130',red,'#ff7a42'))
  line('#a82020',10,-50,-343,-102,0)
  for(let j=0;j<33;j++)line('#af4833',3,-50-j*1.57,-340+j*10,-27-j*1.36,-340+j*10)
  for(let i=0;i<3;i++){
    let y=-330+i*119,w=205-i*31
    path(`M-60 ${y+7}L${w} ${y+7}L${w-19} ${y+13}L56 ${y+27}Q-4 ${y+31} 0 ${y+91}L-29 ${y+87}L-27 ${y+22}L-60 ${y+17}`,blue)
    path(`M-26 ${y}L${w} ${y}L${w} ${y+8}L75 ${y+16}Q-2 ${y+21} 4 ${y+74}L-12 ${y+45}L-34 ${y+11}`,milk)
    box(-68,y,47,10,red)
    for(let j=0;j<6;j++)box(-58+j*29,y-36,3,36,blue)
    line(blue,3,-58,y-36,88,y-36)
    line(milk,1,-58,y-38,88,y-38)
    tiny(t,-14,y-1,.82,10+i)
    if(i!==1)tiny(t,58,y-1,.89,7+i)
  }
  let u=frac((t+.67)/4.3),p=clamp((u-.283)/.41)
  if(u<.682){
    move(104+70*clamp(u/.283)+p*111,-212-78*p+369*p*p,-.12+p*3.32,.91)
    let a=clamp(u/.28),s=sin(PI*p)
    path('M-4 -1L-6 -19L-3 -43Q0 -48 4 -42L6 -20L2 -2L0 4',ink)
    dot(0,-49,5,6,ink)
    for(let n of [1,-1]){
      line(ink,4,0,-41,n*10*(1-a)+n*20*s,-47-10*a,n*20*(1-a)+n*33*s,-39-40*a)
      line(ink,4,0,-20,n*10*sin(a*PI*2),0,n*15*sin(a*PI*2),6)
    }
    box(-5,-27,11,9,red)
    back()
  }
  if(u>.67){
    let q=(u-.67)*3
    for(let j=0;j<70;j++){
      let x=284+(seed(j)-.5)*q*134,y=36-254*q*(1-q)*seed(j+123)
      dot(x,y,1+seed(j+890)*3,1+(1-q)*8,'#fffad6d4',x>284?.4:-.4)
    }
    dot(287,37,6+q*80,2+q*3,'#fffad6be')
  }
  back()
}
function lido(t){
  move(800,468,.017-.004*t,1.11-.012*t)
  c.translate(-767-t*9,-470)
  sky(-322,-472,.96)
  gulls(t,215)
  deck(t,517)
  pool(t,517,580)
  diving(t)
  for(let i=0;i<49;i++){
    let d=seed(i+749),x=frac(seed(i+2)+(i%2?-t:t)*.014*d)*1920-160
    if(x>935&&x<1065&&d<.35)continue
    swimmer(t,x,536+d*d*392,.45+d*d*1.73,i)
  }
  for(let j=0;j<2;j++)for(let i=0;i<71;i++){
    let x=-110+i*26,y=684+j*176+.068*x+3*sin(t*4+i)
    dot(x,y,13,5.5,i%7<4?'#d4422a':'#e4dfb8');line(milk,2,x-6,y-3,x+5,y-3)
  }
  flags(t,-141,67,800,169,19)
  flags(t,1128,87,705,166,17)
  back()
  move(-t*16,0)
  line('#dcb378',0,-85,801,1090,1063,-55,1063)
  line(milk,12,-90,801,1090,1063)
  for(let i=0;i<23;i++)line('#794638',2,i*47,822+i*10.42,i*47-97,1070)
  for(let x of [462,621]){
    move(x,907+.22*(x-462))
    path('M0 0L0 -64C0 -173 74 -172 74 -73V-41',blue,18)
    path('M-4 0L-4 -64C-4 -173 70 -172 70 -73V-41',milk,7)
    back()
  }
  shade(101,732,283,-.18,red);back()
}
function blendPose(a,b,v){
  let p={}
  for(let k in a)p[k]=Array.isArray(a[k])?a[k].map((n,i)=>mix(n,b[k][i],v)):mix(a[k],b[k],v)
  return p
}
function leap(t){
  let ready=ease(1.28,2.47,t),dash=ease(2.25,2.78,t)*(1-ease(4.58,5.15,t))
  let rise=ease(5.42,6,t),jump=Math.max(t-6,0),flight=jump/2
  let [lean,head,a,b,d,e,knee,heel,flex]=keys(t,[
    [0,.11,.43,.03,-.23,.29,-.34,0,0,0],
    [1.25,.04,-.12,-.21,-.34,.18,-.24,0,0,1],
    [2.43,.38,.01,1.14,-.51,.81,-.21,35,8,9],
    [3,.21,.09,1.3,-.45,-.9,-.84,14,3,4],
    [4.85,.1,-.12,-1.64,-.51,-1.33,-.34,12,0,7],
    [5.55,.61,.08,1.32,-.22,1.03,-.25,76,1,41],
    [5.76,.49,-.04,.43,-.83,.21,-.58,52,9,30],
    [6,.15,-.31,-2.5,-.47,-1.99,-.38,0,36,-14],
    [6.5,.13,-.49,-2.61,-.14,-3.38,-.32,0,38,0],
    [7.25,.19,-.35,-2.53,-.16,-3.69,-.25,0,38,0],
    [8,.38,.09,-1.39,-.53,-4.15,-.33,0,38,0]
  ])
  let run=sprint(t,frac((t-2.53)*1.66),0,.91)
  let grounded=190-knee
  let p={lean,head,arms:[a,b,d,e],far:[-22+17*rise,grounded-4,.028*heel],near:[14+13*ready-29*rise,grounded,.028*heel],wind:.12+.1*sin(t*3)+rise*.9,lift:.14}
  if(t>6){
    let [x1,y1,f1,x2,y2,f2]=keys(jump,[
      [0,-5,186,1,-2,190,1],[.58,-55,180,1.15,-91,156,1.29],
      [1.24,37,138,1.14,-129,87,1.59],[2,87,116,.82,-61,160,1.21]
    ])
    p.far=[x1,y1,f1];p.near=[x2,y2,f2];p.lift=.15+flight*.94
  }
  p=blendPose(p,run,dash)
  let bounce=sin(TAU*(t-2.53)*3.32)
  let distance=910*(1-ease(2.32,5.08,t))
  let boardEnd=876+distance-287*jump
  let boardY=732+flex-37*ready+186*Math.sin(flight*PI)-97*flight*flight
  let X=776+38*ease(4.57,6.1,t)+53*flight
  let Y=boardY-mix(grounded+12+heel*.78,186-12*bounce,dash)-233*sin(PI*flight)+330*flight*flight
  let scale=1.45-.39*ease(.92,3.7,t)-.11*rise+.1*flight
  move(800,480,-.06+.025*sin(1.3*t)+.09*flight,scale)
  c.translate(-800,-480)
  sky(-228-(910-distance)*.116-jump*50,-337+105*flight,.995)
  gulls(t,246+flight*70)
  let horizon=653+flight*93
  deck(t,horizon)
  pool(t,horizon,500)
  for(let j=0;j<24;j++)swimmer(t,seed(j)*1840-100+25*sin(t+j),horizon+seed(j+1000)*194,.55+seed(j+639)*.68,j)
  flags(t,-104,117,586,148,13)
  move(boardEnd,boardY)
  let bend=t<=6?flex+dash*7*bounce:-14*cos(jump*17)*Math.exp(-jump*2.4)
  c.translate(0,t<=6?0:bend+14)
  path(`M-1950 ${-bend}H-760Q-230 ${-bend} 0 0L0 36Q-140 52 -760 ${46-bend}H-1950`,blue)
  path(`M-1950 ${-bend}H-760Q-230 ${-bend} 0 0L-3 9Q-220 ${8-bend} -760 ${9-bend}H-1950`,milk)
  line('#d89254',6,-760,19-bend,-320,19-bend*.71,0,19)
  for(let j=0;j<132;j++){let x=-j*14;box(x,2-bend*clamp(j/43),3,5,'#34414a90')}
  box(-740,40-bend,113,540,ink);box(-653,40-bend,24,540,red)
  path(`M-914 ${55-bend}v-390q0 -60 71 -60h240q70 0 70 64v383`,blue,22)
  path(`M-909 ${55-bend}v-390q0 -60 71 -60h240q70 0 70 64v383`,milk,7)
  back()
  move(X,Y)
  girl(t,p,false);back()
  if(t>7.5){
    let h=1040-201*ease(7.5,8,t)
    move(0,h)
    path('M-130 0Q100 -44 320 -27T651 4T965 -31T1273 8T1780 -27V350H-130',grad(0,-30,0,189,'#76d3c2','#006077','#03233d'))
    path('M-130 0Q100 -44 320 -27T651 4T965 -31T1273 8T1780 -27','#c7f6d5',6)
    back()
  }
  back()
}
function ribbon(t){
  let a=t-1.48
  move(800+68*sin(a*1.66),45+94*a+71*sin(a*.76),.5*sin(a*2.2)-.33,1.1)
  let X=0,Y=0
  for(let j=0;j<2;j++){
    let x=0,y=0,w=10
    for(let i=0;i<42;i++){
      let p=i/42,k=a*3.6-p*8+j*.67
      let z=-.6+j*.98+sin(k)*.76+.32*cos(5*p-a*3)
      X=x+sin(z)*(j?6:9.6);Y=y-cos(z)*(j?6:9.6)
      let v=sin(k+1.37*j+p*4)*12+1
      line(v>0?red:'#ae1928',0,x-w,y+1,x+w,y+1,X+v,Y-1,X-v,Y-1)
      line(v>0?'#ffb476':'#f04636',1.5,x-w,y,X-v,Y)
      x=X;y=Y;w=v
    }
  }
  move(0,0,.5*sin(a*4))
  path('M0 2C-73 -77 -89 38 -6 9C46 83 94 -10 8 -6L2 4C78 6 47 49 -3 4C-65 15 -66 -37 -6 8Z','#e42525')
  path('M-5 1Q-50 -45 -61 -5Q-50 -26 -5 5M5 -5Q75 -9 55 23Q60 -2 5 4','#ff8758')
  dot(0,2,13,11,red);back();back()
}
function bubbles(t,n,near){
  for(let i=0;i<n;i++){
    let k=i+near*630,a=seed(k),b=seed(k+1211),u=frac(seed(k+347)-t*(.081+.14*b))
    let r=(1.3+seed(k+78)**4*14)*(near?2.66:1)
    let x=800+(a-.5)*(460+1300*ease(1,5,t))+65*sin(t*(2+b)+i+u*8)
    let y=u*1170-75+130*ease(1,2.8,t)-r
    if(y>1070||y<-75||x<-90||x>1690)continue
    if(r<3.8)dot(x,y,r,r*.8,'#e4ffedac')
    else tile(1650,1350,200,200,x-r,y-r,2.3*r,1.7*r+sin(i+t*6)*r*.33)
  }
}
function plunge(t,pulse){
  let u=ease(.15,2.17,t),surface=747-941*u-85*sin(t*1.61)-130*ease(1.86,2.72,t)
  box(0,0,1600,1000,'#075368')
  move(800,405,-.19+.15*sin(t*1.55)+.59*sin(u*PI))
  c.translate(-800,-405)
  if(t<2.8){
    sky(-451,-110+t*23,1.25)
    move(0,surface-569)
    deck(t,563);flags(t,64,200,1337,191,21)
    back()
  }
  for(let k=0;k<9;k++){
    let y=surface+38*k+33*sin(t*6+k)
    let wave=new Path2D()
    wave.moveTo(-500,y)
    for(let i=-5;i<=22;i++){
      let x=i*102,Y=y+46*sin(i*.84+t*4+k)+20*sin(i*2.25+t*7)
      wave.quadraticCurveTo(x-58,Y-16,x,Y)
    }
    wave.lineTo(2300,k?y+190:1760);wave.lineTo(-500,k?y+190:1760)
    c.fillStyle=k===0?grad(0,y,30,y+1400,'#74dfcc','#055c72','#022235','#02162b'):grad(0,y,0,y+125,'#06375074','#042c4200')
    c.fill(wave)
    c.lineWidth=k%2===0?5:2;c.strokeStyle=k===0?milk:grad(0,y+70,0,y+181,'#9ef9d980','#9ef9d900');c.stroke(wave)
  }
  if(t<3){
    for(let j=0;j<330;j++){
      let v=seed(j+76),a=frac(seed(j)*.8+.75*t),d=j%2?1:-1
      let x=807+d*(a*680*seed(j+1227)+18),y=surface-4*a*(1-a)*531*v+142*a*a
      let r=seed(j+111)**3*19+2
      if(j%4===0)line('#d2fff1b4',0,x,y,x+r,y+33,x-d*110,y+175,x-7,y+30)
      dot(x,y,r,r*2.3,j%3?'#ecfff3d9':'#75d9cdd1',d*.5)
    }
  }
  back()
  if(t>1){
    c.save();c.globalAlpha=ease(1,2.6,t)
    for(let j=0;j<14;j++){
      let x=700+640*sin(j*9+t*.23),w=seed(j)*120+23,Y=70+420*seed(j+12)
      line(grad(0,0,0,780,'#96ffda49','#42c7b809','#031a2b00'),0,x,-50,x+w,-50,x*2.2-640,Y+560,x*2.2-867,Y+660)
    }
    back()
  }
  glow(770+cos(t)*97,Math.max(-65,surface-117),660+85*pulse,'#dafff0aa')
  if(t>.65){
    c.save();c.globalAlpha=ease(.65,1.53,t)
    bubbles(t,350,0)
    if(t>1.46)ribbon(t)
    bubbles(t,82,1)
    back()
  }
}
export function paint(ctx,id,t,pulse=0){
  c=ctx
  if(!atlas)build()
  c.save()
  c.lineJoin='round';c.lineCap='round'
  box(0,0,1600,1000,ink)
  if(id===24)stair(t)
  if(id===25)lido(t)
  if(id===26)leap(t)
  if(id===27)plunge(t,pulse)
  tile(0,1050,1600,1000,0,0)
  back();c=null
}
