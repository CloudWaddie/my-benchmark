let g, plate, last, seed, twigs, flats
const pi=Math.PI, tau=2*pi, {sin,cos,pow,abs,min,max,floor}=Math
const ink='#06090e', milk='#f2ebd1', ice='#a9d0cb', dusk='#163944'
function r(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
function between(a,b){return a+(b-a)*r()}
function sat(v){return min(1,max(0,v))}
function s(a,b,x){let v=sat((x-a)/(b-a));return v*v*(3-2*v)}
function blend(a,b,u){return a+(b-a)*u}
function rgb(a,b,u){
 let v=''
 for(let i=16;i>=0;i-=8)v+=Math.round(blend(a>>i&255,b>>i&255,u)).toString(16).padStart(2,'0')
 return '#'+v
}
function save(x=0,y=0,a=0,w=1,h=w){g.save();g.translate(x,y);if(a)g.rotate(a);if(w!=1||h!=1)g.scale(w,h)}
function done(){g.restore()}
function alpha(a){g.globalAlpha=sat(a)}
function gradient(q,colors){colors.forEach((c,i)=>q.addColorStop(i/(colors.length-1),c));return q}
function grad(x,y,X,Y,...colors){return gradient(g.createLinearGradient(x,y,X,Y),colors)}
function halo(x,y,w,...colors){return gradient(g.createRadialGradient(x,y,0,x,y,w),colors)}
function box(c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h)}
function path(p,c,l,w=1){if(typeof p=='string')p=new Path2D(p);if(c){g.fillStyle=c;g.fill(p)}if(l){g.strokeStyle=l;g.lineWidth=w;g.stroke(p)}}
function trace(p,c,w){path(p,null,c,w)}
function cut(p){g.clip(typeof p=='string'?new Path2D(p):p)}
function line(c,w,x,y,X,Y){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()}
function oval(c,x,y,w,h=w,a=0,l,k=1){g.beginPath();g.ellipse(x,y,w,h,a,0,tau);if(c){g.fillStyle=c;g.fill()}if(l){g.strokeStyle=l;g.lineWidth=k;g.stroke()}}
function grain(x,y,w,h,n,br=milk,dk=ink){
 save()
 for(let i=0;i<n;i++){
  let f=r(),X=x+w*r(),Y=y+h*r()
  alpha(.03+r()*.17)
  box(r()<.43?br:dk,X,Y,f<.06?r()*14:r()*2,.35+2*r())
 }
 done()
}
function hatch(p,c,step,dx,dy){
 save();cut(p)
 let q=new Path2D()
 for(let i=-1500;i<1900;i+=step){let y=between(-5,5);q.moveTo(i,y);q.lineTo(i+dx,y+dy)}
 trace(q,c,.75);done()
}
function plaster(x,y,w,h,n){
 save()
 for(let i=0;i<n;i++){
  let u=x+r()*w,v=y+r()*h
  alpha(.025+.11*r())
  g.beginPath();g.moveTo(u,v)
  for(let j=0;j<13;j++){u+=between(-12,12);v+=between(-1,9);g.lineTo(u,v)}
  g.fillStyle=r()<.3?milk:ink;g.fill()
 }
 done()
}
function piano(cold){
 const black='#080d12'
 path('M667 383L1046 368V635L1010 647L657 648Z',ink)
 path('M659 386L704 380L699 622L655 644Z',grad(655,0,700,0,'#30464a','#11171a',ink))
 path('M647 363L677 346L1045 343L1056 365Z',ink)
 path('M648 362L629 323L1017 318L1057 356L1057 364Z',grad(0,319,0,364,'#1e3036',ink),'#607378',1)
 line('#939993',1,635,325,1017,320)
 for(let i=0;i<21;i++)line('#142129',1,651+i*17,335,673+i*17,356)
 path('M643 363L1056 357L1053 370L648 374Z',black,'#393837',1)
 path('M670 376L1042 372V498L670 504Z',grad(662,370,1003,450,cold?'#505f65':'#856a4c','#273338',ink,'#1a2228'))
 for(let i=0;i<3;i++){
  save(682+119*i,383-1.7*i,-.011)
  box('#070c12',0,0,110,84);box('#2c383a',2,4,108,80)
  box(grad(5,0,91,89,i===0&&!cold?'#46382b':'#191f22','#080c13'),5,7,102,74)
  line('#787365',1,6,81,108,81);done()
 }
 for(let i=0;i<85;i++)line(i%3?'#b1c4b512':ink,.6,671+r()*22,380+i*1.36,689+r()*52,379+i*1.36)
 path('M668 503L1038 496L1064 521L684 529Z','#282a29')
 for(let i=0;i<52;i++){
  let x=i*7.18,y=507-i*.132
  line(i<15&&!cold?milk:'#b6b8a9',6.8,673+x,y,682+x,y+16)
 }
 for(let i=0;i<51;i++)if(i%7!=1&&i%7!=4)line(ink,4.8,676+i*7.18,505-i*.132,681+i*7.18,514-i*.132)
 path('M665 487L679 487Q681 503 690 506L694 529H676L653 510ZM1028 480Q1045 501 1060 500L1066 522H1046L1028 498Z',black,'#676862',1)
 path('M677 526L1067 518V541L676 548Z',black)
 line('#87755c',2,676,528,1066,520);line('#384852',1,685,544,1065,537)
 for(let x of [684,1040]){
  save(x,542)
  path('M-3 0H22V9L17 12L12 84L19 91L17 101H-4V90L1 84L0 13L-3 10Z',ink,'#283339',1)
  line('#82928e',1,2,16,3,76);oval('#847861',8,103,5,3);done()
 }
 if(!cold){
  path('M773 489L762 406Q795 393 827 407Q864 397 892 399L906 486Q874 481 838 492Q807 482 773 489Z',grad(766,0,901,0,milk,'#b3aa83','#58594c','#cdcdb7','#7e8272'),ink,2)
  for(let j=0;j<2;j++){
   save(769+j*64,417,-.045);g.transform(1,0,.13,1,0,0)
   for(let i=0;i<5;i++){
    for(let k=0;k<5;k++)line('#262a29',.55,0,13*i+1.45*k,52,13*i+1.45*k)
    for(let k=0;k<9;k++){let x=3+r()*48,y=i*13+r()*8;oval(ink,x,y,1,.8);line(ink,.5,x+1,y,x+1,y-4)}
   }
   done()
  }
  path('M931 357L920 343L1004 341L1017 356V365L931 366Z','#0a0b10','#494d48')
  path('M920 343L1004 341L1017 355L932 356Z','#323636')
  path('M937 345L972 344L978 352H941Z',ink,'#777970')
  for(let i=0;i<6;i++)box(i?'#bbc7bb':'#ef482f',980+i*5,351,4,4)
  trace('M1001 354Q1085 349 1076 453T1096 629L1180 621',ink,2)
 }
}
function room(cold){
 seed=314
 box(grad(270,90,1100,760,'#405866','#233641','#0f1a22','#10141b'),0,0,1600,1000)
 path('M0 0H1600V82L1260 176L347 120L0 103Z',grad(0,0,0,169,'#0b161e','#204454','#102734'))
 path('M0 49L346 118V676L0 915Z',grad(0,0,360,0,ink,dusk))
 path('M346 118L1260 176V625L346 678Z',halo(528,351,755,cold?'#70868c':'#cda765',cold?'#3a535e':'#4e5148','#172933','#0b161d'))
 for(let j=0;j<9;j++)line(j%3==0?'#80988f50':'#050e1577',2.3,345,117+j*2.7,1260,175+j*1.6)
 for(let i=0;i<36;i++){
  let x=357+i*25
  line('#08192237',1,x,142+.058*(x-357),x,634)
  for(let j=0;j<15;j++)oval('#bbc4ab15',x+12,166+j*32+(i%2)*16,1.8,5,.3)
 }
 plaster(322,125,924,530,1000)
 for(let i=0;i<5;i++)line(i%2?'#596b67':'#081117',6,344,646+i*6,1270,599+i*6)
 path('M0 755L346 676L1260 620L1600 640V1000H0Z',grad(0,640,50,1000,'#0d181c','#1e3035','#091219',ink))
 for(let i=-15;i<=16;i++){
  let X=770+i*129
  line('#040b11',3,780+i*43,671-i*2.55,X,1000)
  line('#435051',1,781+i*43,672-i*2.55,X+3,1000)
  for(let j=0;j<20;j++){let u=r(),Y=683+310*u,x=780+(43+85*u)*(i+r());line(r()>.4?'#b2c7b518':ink,.7,x,Y,x+between(2,23)*i*.27,Y+between(3,35))}
 }
 path('M368 517L619 527L1349 1000H493L379 686Z',grad(450,584,661,964,cold?'#b3d6dc50':'#ffce7690','#ffdf8310','#e7f4e800'))
 for(let j=0;j<120;j++){let y=674+273*r();line('#cdd8be22',between(.35,2),404+140*r()+(y-674)*.33,y,555+r()*175+(y-674)*.94,y-between(0,7))}
 path('M357 159L640 173L637 573L354 580Z',ink)
 path('M374 177L624 188L622 556L372 562Z',grad(390,180,476,554,cold?'#748d9a':'#589086',cold?'#b6d2dc':milk,cold?'#a5bac2':'#fff3b8','#458383'))
 for(let j=0;j<240;j++){
  let x=385+230*r(),y=185+r()*126
  oval('#23444830',x,y,3+r()*13,2+r()*6,r())
 }
 for(let i=0;i<37;i++)line('#20333160',1,371,193+i*10,624,200+i*9.7)
 for(let i=0;i<12;i++)line('#0b1d23dc',7,371,183+i*10,624,190+i*10)
 for(let x of [372,485,499,619]){
  box('#213237',x,174,9,398);box('#cab392',x+8,180,1.7,384)
 }
 for(let y of [310,551,566]){box('#213138',362,y,270,11);box('#998979',367,y,269,2)}
 box('#101819',347,572,300,10)
 line(ink,5,332,149,678,165)
 for(let x of [368,637])for(let i=0;i<7;i++)oval(null,x+i*5,152+(x-368)*.055,4,7,0,ink,1.6)
 if(!cold){
  path('M624 223L1230 521L1260 615L623 360Z',grad(612,270,1200,520,'#e2bd7ca3','#dda35963','#be854114'))
  for(let i=0;i<14;i++)line('#06101a45',4,629,226+i*9,1230,521+i*7)
 }
 path('M652 635L1040 614L1326 685L900 727L672 675Z','#02060bba')
 piano(cold)
 if(cold)shroud()
 box(halo(770,414,830,'#0c0e1000','#0c0e1000','#020811bf'),0,0,1600,1000)
 path('M0 0H231V620L324 647V1000H0ZM1600 0H1305L1250 1000H1600Z',ink)
 for(let i=0;i<13;i++)line(i%3?'#152831':'#04070d',6,1216+8*i,0,1172+7*i,1000)
 for(let i=0;i<13;i++)line(i%3?'#0c1720':'#030609',6,260+8*i,0,255+7*i,1000)
 grain(0,0,1600,1000,39500)
}
function shroud(){
 let fabric='M649 360L631 318Q747 308 813 316Q940 304 1019 312L1063 355Q1055 427 1084 507L1102 591L1129 646L1090 644L1074 654L1041 649L1026 636L1019 557L994 494Q962 419 909 420Q869 432 823 430Q717 414 696 491L679 531L664 631L636 648L598 643L622 557L641 486Z'
 path(fabric,grad(632,335,1100,410,'#d6e1dd','#546570','#83929b','#26343e','#6c7477','#1d2935'))
 save();cut(fabric);seed=288
 for(let i=0;i<53;i++){
  let x=620+r()*440,h=between(125,435),k=x<754?-41:x>939?48:8
  save(x,311+r()*26);g.transform(1,0,k/h,1,0,0)
  path(`M0 0Q${between(-18,18)} ${h*.48} -11 ${h}L22 ${h}Z`,grad(-12,0,19,0,'#030d2122','#0c142665','#d4e8e62a','#e1dfdf00'))
  done()
 }
 trace('M633 325Q794 307 851 323T1014 317L1052 355M615 627L650 633L666 627M1030 626L1078 645L1118 635','#d6f4ed70',2)
 done();hatch(fabric,'#09213258',4,-124,670)
}
function bench(x,y,a){
 save(x,y,a)
 for(let dx of [-53,47,-66,60]){
  save(dx,abs(dx)<56?-10:0)
  path('M-4 0H8L6 14L4 19L6 25L3 63L6 68L3 73H-3L-5 68L-2 63L-5 25L-3 19L-6 14Z',ink,'#30393a')
  line('#707775',1,-4,24,-2,50);done()
 }
 path('M-74 -13Q-78 -24 -62 -27L53 -29Q67 -29 75 -15L74 4L-73 7Z',grad(0,-28,2,6,'#626468','#121620',ink))
 trace('M-71 -11Q-25 -8 71 -14M-68 2L68 -1','#786e5f',1.3)
 done()
}
function mother(t,p){
 let play=s(5.25,6.85,t),rise=s(1.9,5.6,t),breath=sin(t*2.2)*1.5
 let u=play*sin(t*2),v=play*sin(t*4.6)
 save(839,584)
 oval('#06070985',40,85,151,14)
 path('M-45 -42L-79 -27Q-97 -23 -86 11L-73 55Q-46 62 18 50L56 45L57 -21Z',ink)
 path('M-71 54L-70 65Q-85 74 -70 77L-39 75L-49 48M18 47L25 67L45 64L39 38','#362a28')
 bench(-8,8,0)
 save(-6+3*u,0,-.034+u*.037)
 path('M-37 -57Q-52 -43 -57 -40Q-76 -32 -65 -11Q-46 4 35 -2Q70 -5 47 -37L33 -60Z',grad(-63,0,28,0,'#765438','#231e20',ink,'#111820'),ink,1)
 trace('M-37 -55L-51 -26L-52 -14M-27 -56Q-36 -32 -32 -8M-4 -51L-14 -25L-16 -6M8 -49Q11 -29 32 -9','#8a7a623d',1)
 let X=blend(-10,1,rise)+u*3,Y=blend(-121,-143,rise)+breath+2.8*p*play
 for(let side of [-1,1]){
  let lift=s(side<0?3.65:4.22,side<0?5.9:6.38,t)
  let finger=sin(10*t+side*5)*2+sin(19*t)*1.2
  let wx=side*(51+lift*37+play*9*sin(t*2+side)),wy=blend(-31,-79,lift)-sin(pi*lift)*18+play*finger
  let ex=X+side*(59+10*lift+v*1.9),ey=Y+79+8*(1-lift)+1.3*v
  let color=side<0?'#cc895b':'#86553c'
  save(wx,wy,side*(-.19+.19*lift+.04*v),side,1)
  path('M-8 4L-4 -6Q0 -12 5 -10L17 -6Q23 -4 22 -1L20 0Q16 -3 12 -2L17 3L11 4L7 2L3 6Z',color,ink,.7)
  for(let j=0;j<4;j++)line('#482a22',.8,10-j,-7+2*j,20-j,-4+2.3*j)
  done()
  let fore=`M${ex-side*10} ${ey}Q${ex} ${ey+24} ${wx+side*6} ${wy+3}L${wx-side*4} ${wy-4}L${ex+side*5} ${ey-9}Z`
  path(fore,grad(ex-9,0,ex+14,0,side<0?'#ffe6af':'#53322a',color,'#623725'))
  save(X,Y,0,side,1)
  let E=side*(ex-X),H=ey-Y
  let sleeve=`M29 0Q50 -2 54 18Q${E+4} ${H-23} ${E+9} ${H-19}L${E+8} ${H-13}L${E+14} ${H-3}Q${E} ${H+5} ${E-15} ${H+3}L30 27Z`
  path(sleeve,grad(30,12,E+11,8,'#4b433a',side<0?milk:'#8b7c65',side<0?'#fdd390':'#383331'))
  trace(`M48 10L49 31L${E+2} ${H-17}L${E-9} ${H-12}M${E+8} ${H-12}L${E-5} ${H-6}`,'#271e1b89',1.6)
  done()
 }
 let top=`M-36 -47L-43 -59L-40 -69L${X-46} ${Y+10}Q${X-46} ${Y-1} ${X-16} ${Y-7}L${X+13} ${Y-8}Q${X+46} ${Y-3} ${X+46} ${Y+8}L39 -72L44 -56L34 -48Q1 -40 -36 -47Z`
 path(top,grad(-47,Y,19,-47,'#fff8cd','#efdeb4','#a29376','#5d5547','#23272a'))
 save();cut(top)
 for(let j=0;j<12;j++){
  let q=sin(j*32)*27
  path(`M${q} -43Q${q*1.5} -74 ${q*1.3+X} ${Y+10+21*sin(j*3)}Q${q*1.3+X+4} -88 ${q+7} -41Z`,j%2?'#f9ebb228':'#150e1040')
 }
 for(let k=0;k<15;k++)line('#31262257',.65,-49,-46-k*1.9,-23,-50-k*1.2)
 done()
 save(X,Y,.21*(1-rise)+.04*u)
 path('M-12 -35L-11 -20Q-11 -11 -24 -7L-13 3L9 4L20 -9Q10 -11 11 -27Z',grad(-19,-16,12,-22,'#ffe0a3','#a75b37','#35211c'))
 path('M-19 -13Q-2 -3 16 -13L27 -5Q1 12 -26 -6Z','#e2d8b6','#6b5a42')
 save(0,-20,-.34*(1-rise)+.08*sin(t*1.3))
 path('M-20 -11Q-26 -5 -16 0L-9 8L14 5L22 -22L-19 -28Z','#b97449')
 path('M-21 -5Q-28 -11 -24 -17Q-29 -31 -17 -37Q-13 -44 -3 -41Q11 -45 16 -37Q27 -35 24 -23Q28 -16 21 -6Q21 5 9 9L-12 6Q-17 -6 -21 -5Z',grad(-25,-17,11,-16,'#b3854a','#382923','#100e12',ink))
 oval('#130f12',2,6,17,12,-.24)
 for(let j=0;j<13;j++)trace(`M${-18+j*2} ${-38+abs(j-8)*1.7}q-9 12 4 22t13 17`,j%2?'#c081434a':'#08080aa0',.8)
 trace('M-24 -27Q-21 -39 -13 -38M-23 -22Q-32 -16 -23 -9M-17 -3Q-20 7 -13 11M-11 2Q-1 -7 13 3M-9 9Q-4 15 7 12','#d09c5b80',1)
 oval('#ffe3a2',-20,-3,2.2,3.1);oval('#ffffe0',-21,-4,1.25)
 done();done();done();done()
}
function mourners(t){
 let lean=s(.35,2.3,t)-s(2.8,4.5,t)*.92, walk=max(0,t-4.05)
 let x=833-110*walk*s(0,1,walk),a=walk*5.6
 let y=591-53*s(2.82,4.51,t)+2.6*sin(a*2)
 for(let side of [1,-1]){
  let X=x+side*(115+lean*6),Y=356+lean*59+3*sin(2*a)+side*10
  save(X,Y,0,-side,1)
  let H=668-Y,waist=H-142+lean*13
  for(let j of [-1,1]){
   let st=a+.38*side+(j==-1?pi:0),go=s(0,.48,walk),k=j*13+side*go*38*sin(st),f=go*max(0,cos(st))*19
   let K=k*.44+lean*27+f*side*.5
   path(`M${k-15} ${H-f-19}L${k-16} ${H-f}Q${k-10} ${H-f+5} ${k+28} ${H-f+2}Q${k+39} ${H-f-5} ${k+17} ${H-f-10}L${k+9} ${H-f-18}Z`,ink)
   path(`M${j*14-23} ${waist-12}L${K-20} ${H-86}L${k-20} ${H-f-28}L${k-16} ${H-f-11}L${k+16} ${H-f-8}L${k+18} ${H-f-23}L${K+21} ${H-75}L${j*13+22} ${waist-9}Z`,j==1?'#0d1117':'#060910')
   trace(`M${j*14-16} ${waist+15}L${K-12} ${H-84}L${k-14} ${H-f-20}L${k+5} ${H-f-13}`,'#66737973',1.4)
  }
  let B=lean*54
  save(B+4,-3,.32+.6*lean)
  path('M-17 16L-23 -11Q-8 -42 12 -35Q24 -29 24 -16L23 -10L25 -6L23 -3Q25 2 30 6Q31 9 25 9L24 13L23 14L24 16L22 19Q25 27 16 26L9 24L4 42L-17 31Z',grad(-16,0,28,0,ink,'#212832','#60727b','#aab1b3'))
  path(side==1?'M-17 16Q-38 -16 -21 -31Q-5 -45 13 -36L-1 -33Q7 -29 9 -26Q-3 -27 -3 -15L1 -2L-7 -4L-8 9Z':'M-17 12Q-36 -11 -22 -32Q-14 -42 -6 -39Q1 -44 10 -39Q28 -38 30 -29Q34 -25 28 -20L18 -23Q14 -17 10 -18L6 -8L2 -1L-4 -3L-7 12Z',ink)
  trace('M11 -7Q18 -10 24 -6M20 -3L15 -4M23 14L17 14M10 24L3 20M-20 -25Q-13 -37 0 -35M-6 3Q-12 -8 -3 -6L-1 1','#2e363c',1.4)
  path('M-16 15L12 32L11 46L-21 23Z','#879395')
  done()
  path(`M${B-9} 11L${B+24} 39L31 ${waist-13}L42 ${waist+19}L-55 ${waist+14}Q-42 ${waist-37} ${B-46} 46Q${B-48} 23 ${B-9} 11Z`,grad(-43,0,31,0,ink,'#161e27',ink),ink,2)
  trace(`M${B+1} 20L${B+16} 56L${B+8} 59L${B+14} 67L22 ${waist-16}`,'#455059',1.4)
  let W=abs(X-x)-66,h=y-Y-22,e=blend(6,33,lean)
  path(`M${W-11} ${h-4}L${W-9} ${h+16}L${W-1} ${h+29}L${W+10} ${h+27}L${W+12} ${h+16}L${W+17} ${h+14}L${W+8} ${h-5}Z`,'#77838a')
  path(`M${W-16} ${h-16}L${W+6} ${h-20}L${W+11} ${h}L${W-12} ${h+6}Z`,'#cad2d1')
  path(`M${B-36} 46Q${B-28} 18 ${B-6} 35L${e+14} ${h*.54}L${W+11} ${h-7}L${W-15} ${h}L${e-19} ${h*.56}Z`,grad(B-32,43,W,h,'#28333b','#06090d','#121b24'),ink)
  trace(`M${B-35} 42L${e-17} ${h*.56}L${W-13} ${h-7}M${e-15} ${h*.55}l16 4l-12 4`,'#58636b',1.2)
  done()
 }
 bench(x,y,.026*sin(a))
 for(let side of [-1,1]){
  save(x+side*73,y-17,0,side,1)
  path('M-10 -3L6 -6L12 4Q11 15 2 17L-2 15L-2 6L-9 4Z','#6b7579')
  trace('M0 8L2 16M4 7L6 14M7 5L10 12','#192633',1)
  done()
 }
}
function fan(t,cold){
 save(558,526)
 path('M-317 138L60 137L123 190V420H-400Z',ink)
 line('#736b56',2,-202,139,62,139)
 path('M-51 140Q-53 126 -26 123Q-11 118 -14 36H9Q-2 115 20 121Q46 125 49 139Z',grad(-34,0,21,0,ink,'#16262c',ink),ink,3)
 line('#5b6864',1,6,39,11,114)
 save(0,0,0,cold?.89:.83+.16*sin(t*.78),1)
 oval('#07131b33',0,0,88)
 save(0,0,cold?.23:12.45*t)
 for(let i=0;i<3;i++){
  g.rotate(tau/3)
  path('M-9 -7Q-50 -56 -19 -74C10 -94 47 -66 33 -42Q8 -25 9 -5Z',grad(-26,-68,31,-22,'#20353b',ink,'#18222b'),ink,2)
  trace('M-24 -67Q-5 -86 18 -72','#647474',1)
 }
 done()
 for(let i=0;i<32;i++){
  g.rotate(pi/16);trace('M0 0Q-9 -41 0 -89',ink,1.45)
 }
 for(let i of [19,40,61,80,88])oval(null,0,0,i,i,0,ink,i==88?4:1.4)
 oval('#0e1920',0,0,19,19,0,ink,3);oval(ink,0,0,9)
 trace('M-65 -61Q-25 -99 32 -82M-14 -14Q0 -25 15 -12','#ac9f7b',1.2)
 done();done()
}
function inside(t,cold,p){
 let wind=cold?.06:.5+.28*sin(1.7*t)+.16*cos(2.9*t)
 if(!cold){
  save();cut('M210 0H1450L1260 176L347 120Z')
  for(let i=0;i<31;i++){
   let y=i*5.8+8*sin(i+t*2),x=390+215*sin(i*58+t*.25)+y*1.9
   let q=new Path2D();q.moveTo(x,y)
   for(let j=0;j<6;j++)q.quadraticCurveTo(x+j*89+45,y+26*sin(i*.83+j*3+t*1.6),x+(j+1)*89,y+13*sin(i*2-j+t))
   trace(q,'#80ede829',1.1+4*abs(sin(t+i)))
  }
  done()
 }
 for(let side=0;side<2;side++){
  save(side?609:352,side?160:149,0,side?1:-1,1)
  for(let j=11;j>=0;j--){
   let x=j*4.4,d=wind*(83+j*7),a=sin(t*1.9+j*.45)*wind,h=419+a*17+cos(j*2)*4
   let end=x+d*.7+23*a
   let fabric=`M${x} 0C${x+5} 177 ${x+d+35*a} 230 ${end} ${h}l-17 5C${x+d-20} 241 ${x-11} 186 ${x-8} 0Z`
   path(fabric,grad(x,0,x+33,408,cold?'#7c9195aa':'#fff3c0aa',cold?'#40556199':j%3?'#ffefbe9c':'#a29d818f',cold?'#657981c9':'#f4d59580'),cold?'#e0f5ff20':'#ffe8b469',.7)
  }
  done()
 }
 if(cold)mourners(t);else mother(t,p)
 if(!cold){
  path('M419 245L1219 745L537 702Z',grad(477,279,949,643,'#ffdf8e42','#ffdb8421','#ffca7100'))
  box(halo(536,410,333,'#fff1b559','#ffd78a14','#ffd78a00'),192,75,680,680)
 }
 seed=633
 for(let i=0;i<95;i++){
  let x=439+465*r()+17*cos(t*.46+i),y=250+438*r()+14*sin(t*.65+i)
  oval(cold?'#afcbd05a':'#fff0c883',x,y,.25+r()*.95)
 }
 fan(t,cold)
 if(cold)box('#13243532',0,0,1600,1000)
}
function rail(x,y,w,h){
 save(x,y)
 for(let j=0;j<w;j+=37){
  save(j,0,0,1,h/136)
  line(ink,4,0,0,0,136)
  trace('M2 0Q3 17 19 25Q34 19 35 0M1 135Q4 118 18 109Q33 118 35 135M18 25C-22 60 28 91 29 67C30 55 -5 58 8 89L18 110Q55 61 19 49 10 64Q4 82 30 76 28 47Q26 34 18 25',ink,2.5)
  oval(ink,18,67,5);done()
 }
 for(let j of [0,6,h-6,h])line(ink,4,-4,j,w+9,j)
 line('#92908b',1.8,-3,-2,w+10,-2);done()
}
function exterior(){
 seed=911
 box(grad(0,124,1600,856,'#12212a','#41525b','#b3b4a9','#788988','#112531'),0,0,1600,1000)
 plaster(0,0,1600,1000,3500)
 for(let i=0;i<87;i++){
  let x=r()*1600,y=820*r(),l=between(8,280)
  box(grad(x,y,x,y+l,'#020a1326','#00000000'),x,y,between(1,13),l)
 }
 for(let y=31;y<1000;y+=85){
  line('#111f285c',1.7,0,y,1600,y)
  line('#dbe0cc54',1.2,0,y+2,1600,y+2)
  for(let j=0;j<4;j++)line('#00081940',1,430*j+(y%2)*230,y,430*j+(y%2)*230,y+85)
 }
 for(let i=0;i<17;i++){
  let x=r()*1600,y=r()*900
  for(let j=0;j<20;j++){
   let X=x+between(-12,14),Y=y+r()*9
   line('#121d2788',1,x,y,X,Y);x=X;y=Y
  }
 }
 for(let off of [-736,0,736]){
  save(off,0)
  path('M560 166L615 290H1092L1049 168ZM1000 217L1070 281V755L1000 699Z','#12222a9f')
  box('#556268',558,116,482,75)
  for(let j=0;j<7;j++){
   let w=[255,255,248,241,233,234,228][j]
   box(grad(0,112+j*10,0,122+j*10,'#ccd1c0','#465662','#152530'),800-w,112+j*10,2*w,10)
  }
  for(let side of [579,992]){
   box(grad(side,0,side+34,0,'#ccd3c9','#7c8684','#a8aaa6','#223440'),side,185,34,535)
   box('#2a3e47',side-2,193,40,51)
   for(let i=0;i<5;i++)line('#94a199',2,side+i*7,193,side+6+i*5,238)
  }
  box('#0d1b24',611,184,381,540)
  box(grad(650,201,904,704,'#627b81','#3b555c','#0c1b26','#050c16','#111e29'),629,206,342,498)
  for(let x of [625,961]){
   save(x,207,0,x==625?1:-1,1)
   for(let i=0;i<19;i++){
    let U=i*5
    path(`M${U} 1C${U+16} 236 ${U*.25} 342 ${U*.73} 467L${U*.73+8} 472Q${U+23} 180 ${U+11} 0Z`,grad(0,0,0,469,'#b1c7c083','#75878c78','#4c595849'))
   }
   done()
  }
  path('M630 551Q717 513 788 534L970 492L970 691H629ZM630 304Q748 312 839 276L968 269L969 393Q890 397 821 432L629 459Z','#c2d2c612')
  for(let x of [618,782,803,965]){
   box('#06131c',x,193,18,537)
   box('#4f5d65',x+1,193,11,534)
   box('#a2aaa6',x,193,2,534)
  }
  for(let y of [192,344,362,698]){
   box('#13212b',618,y,363,16);box('#6c7b7f',619,y,358,11)
   box('#cad1c5',619,y,358,2)
  }
  box('#22303b',750,488,34,4)
  box(grad(0,719,0,773,'#222e37','#65747a','#283740','#132432'),483,720,637,53)
  path('M480 770H1121L1069 835H536Z','#1d303a')
  rail(503,563,592,153)
  for(let j=0;j<4;j++)line(j%2?'#213039':'#788582',3,478,723+j*4,1123,723+j*4)
  done()
 }
 box(grad(371,0,422,0,'#07111a','#849093','#1a2a33','#08141e'),371,0,51,1000)
 for(let y=39;y<1000;y+=240)for(let j=0;j<3;j++)box(j==0?'#7c8480':ink,368,y+j*4,57,4)
 grain(0,0,1600,1000,73522)
 box(halo(850,387,921,'#02070d00','#06091131','#020811c4'),0,0,1600,1000)
 grow()
}
function grow(){
 seed=289
 let b=new Path2D(),bark=new Path2D(),leaves=[]
 function branch(x,y,a,l,w,n){
  let A=a+between(-.25,.25),X=x+cos(A)*l,Y=y+sin(A)*l,F=x+cos(a)*l*.65,G=y+sin(a)*l*.65
  let dx=-sin(a)*w,dy=cos(a)*w,rx=-sin(A)*w*.76,ry=cos(A)*w*.76
  b.moveTo(x+dx,y+dy);b.quadraticCurveTo(F+rx,G+ry,X+rx,Y+ry)
  b.lineTo(X-rx,Y-ry);b.quadraticCurveTo(F-rx,G-ry,x-dx,y-dy);b.closePath()
  for(let j=0;j<w*.65-1;j++){
   let d=between(-1,1)
   bark.moveTo(x+dx*d,y+dy*d);bark.quadraticCurveTo(F+rx*d,G+ry*d,X+(d+.1)*rx,Y+ry*d)
  }
  if(n<2){
   for(let j=0;j<(n?2:4);j++){
    let u=between(-pi,pi),rad=between(6,46),z=between(10,28)
    leaves.push({x:X+rad*cos(u),y:Y+rad*sin(u),z,u:u+pi*.5,k:r()*tau,col:floor(7*r()),drop:between(3.28,7.6)+Y/1200})
   }
  }
  if(n<=0)return
  branch(X,Y,A+between(-.24,.24),l*between(.69,.88),w*.74,n-1)
  let side=r()<.5?-1:1
  branch(X,Y,A+side*between(.38,.93),l*between(.55,.82),w*.5,n-1)
  if(n>2&&r()<.35)branch(F,G,A-side*.76,l*.66,w*.38,n-2)
 }
 for(let [x,y,a,l,w,n] of [[1170,538,-2.84,218,18,6],[1048,305,-2.21,158,18,5],[1151,486,-1.22,200,39,6],[1228,636,-.71,192,19,5],[1147,505,-1.79,180,27,5],[1290,734,-3,148,7,4],[0,575,-.49,212,16,5],[0,162,.19,224,13,5]])branch(x,y,a,l,w,n)
 let leaf=new Path2D('M0 1Q-3 -1 -9 1L-14 0L-10 5L-14 8L-13 9L-19 12L-10 11L-11 15L-15 19Q-6 15 -4 16L-4 19L-3 18L0 27L4 15L8 16L8 15L14 19L11 12L18 10L14 9L15 7L10 6L14 1L5 3Z')
 let vein=new Path2D('M0 -9L0 23M-12 9L0 4L10 7M-10 15L0 9L11 15')
 let spring=[0x042321,0x142e24,0x1f4336,0x266052,0x58824a,0x94a44e,0xc7c365]
 let gold=[0x381d0c,0x642c12,0xac4415,0xe4661c,0xf8ac33,0xffd166,0xfbe5a1]
 save(0,1000)
 cut('M0 0H1600V1000H0Z')
 g.clearRect(0,0,1600,1000)
 path(b,ink);trace(bark,'#5b615650',1.4)
 done()
 twigs={leaves,leaf,vein,spring,gold}
}
function rain(t,force,n=485,snow=false){
 if(force<.01)return
 seed=696
 save();alpha(force)
 for(let j=0;j<3;j++){
  let p=new Path2D()
  for(let i=0;i<n;i++){
   let fast=r()+j*.42
   let x=(r()*1950+3900+t*(snow?52:318)*fast)%1950-250
   let y=(r()*1160+t*(snow?84:1190)*(fast+.5))%1160-90
   if(snow)x+=sin(t*4+i)*21
   p.moveTo(x,y);p.lineTo(x+(snow?1:9*fast),y+(snow?1:41*fast))
  }
  trace(p,snow?'#faffecad':'#cce8ef70',(.45+j*.37)*(snow?2:1))
 }
 done()
}
function autumn(t){
 let a=s(1.08,4.7,t),b=s(4.8,8.9,t),wind=.45+s(1.8,4.7,t)*1.85-.88*b
 let q=wind*(sin(t*3)+.35*sin(t*6))
 box(grad(909,120,725,861,rgb(0xece7ad,0xffb555,a)+'77',rgb(0x609f8b,0xdf8840,a)+'40','#07161730'),0,0,1600,1000)
 save();alpha(b);box(grad(0,79,0,941,'#7d939fce','#365567b0','#011427cc'),0,0,1600,1000);done()
 let {leaves,leaf,vein,spring,gold}=twigs
 g.drawImage(plate,0,1000,1600,1000,Math.round(q*1.4),Math.round(q),1600,1000)
 path('M1483 1045Q1375 863 1269 741L1217 629Q1143 558 1117 520Q1076 409 1009 275L1040 263Q1110 360 1146 438Q1148 371 1223 285L1245 301Q1180 423 1184 516Q1257 617 1287 681Q1428 789 1512 950L1577 1024Z',grad(1036,393,1428,832,'#07090e','#141b20',ink))
 seed=63
 for(let i=0;i<21;i++){
  let x=r()*71
  trace(`M${1117+x} 490Q${1110+x} 540 ${1192+x} 610L${1265+x} 749Q${1357+x} 863 ${1393+x} 920`,i%2?'#93998526':'#05090f',r()*2)
 }
 let colors=[]
 for(let i=0;i<7;i++){
  colors.push(rgb(spring[i],gold[i],s(.31+i*.33,3+i*.3,t)))
 }
 for(let L of leaves){
  let d=max(0,t-L.drop)
  if(d>2.6)continue
  let movement=sin(t*3.6+L.x*.01+L.k*.6)*wind
  let x=L.x+movement*5+q*2+d*(241+L.k*24)+sin(d*6)*64
  let y=L.y+movement*2-q*(L.x-1152)*.006+d*d*228+sin(d*9)*20
  if(x< -45||x>1645||y< -42||y>1042)continue
  let k=L.z/19
  save(x,y,L.u+.24*movement+d*3.7,k*(.1+.9*cos(d*11+movement*.36)),k)
  path(leaf,colors[L.col])
  if(L.z>20)trace(vein,'#090d1377',.72)
  done()
 }
 rain(t,b*.78)
 if(b>.01){
  save();alpha(b);seed=474
  for(let i=0;i<58;i++){
   let x=425+810*r(),y=571+((r()*280+t*r()*346)%280)
   line('#dff7fba3',.7,x,y,x+.5,y+r()*14)
  }
  done()
 }
}
function crane(x,y,k){
 save(x,y,0,k,abs(k))
 let C='#243843'
 path('M-16 150L-12 0H13L16 150L6 150L4 32H-3L-6 150Z',C)
 box(C,-21,-25,44,26);box('#657574',-18,-21,17,10)
 trace('M-44 13L-38 -1L22 -95L158 -137L16 -71L-14 20Z',C,4)
 trace('M-40 -2L-16 -164L156 -137M-12 -160L14 -25M140 -126V16M147 -129V16',C,1.6)
 box(C,138,13,12,8)
 for(let j=0;j<7;j++)line(C,1,19+j*17,-95-j*5,32+j*17,-78-j*8)
 done()
}
function block(x,y,n,rows,d,h,c,detail){
 let w=n*d,W=d*.455,H=h*.57,R=detail?58:29
 flats=flats.filter(f=>f.x+f.w<x-5||f.x>x+w+5||f.y+f.h<y-R)
 save(x,y)
 path(`M-7 0L20 -${R}H${w-23}L${w+9} 0Z`,grad(0,-R,0,0,'#182833','#09151e'))
 for(let i=0;i<w;i+=7)line('#7f92902f',1,i,0,(i*(w-48)/w)+24,-R)
 for(let j=0;j<n-1;j++){
  let U=between(8,w-16),v=-R-r()*47
  box('#15252e',U,v,13,-v-6)
  box('#07121b',U-3,v-4,18,5)
  if(j%2==0){
   line(ink,1,U+6,v,U+6,v-43)
   for(let u=0;u<5;u++)line(ink,1,U-10,v-25-u*5,U+22,v-22-u*5)
  }
 }
 box(grad(0,0,w*.72,h*rows,c,'#253942','#12232e'),0,0,w,h*rows+30)
 box(grad(0,0,0,34,'#050e19de','#06102000'),0,0,w,35)
 for(let i=0;i<5;i++)line(i%2?'#71837c':'#0a1824',3,-4,-8+3*i,w+4,-8+3*i)
 plaster(0,0,w,h*rows,detail?415:140)
 for(let i=0;i<rows;i++){
  let Y=i*h
  box('#111b249e',0,Y+h-5,w,8)
  box('#77888f7e',0,Y+h-5,w,1.6)
  for(let j=0;j<n;j++){
   let X=d*(.5+j)-W/2,T=Y+h*.19,target=detail&&j==2&&i==2
   box('#0c1822a6',X-2,T-3,W+11,H+13)
   box('#82918e82',X-3,T-4,W+6,H+8)
   box('#061321',X,T,W,H)
   box(grad(X,T,X+W,T+H,'#354551','#172732','#050916'),X+3,T+2,W-6,H-5)
   box('#15222d',X+W*.5-1,T,2,H);box('#0b151c',X,T+H*.32,W,2)
   box('#697875',X-9,T+H,W+18,3)
   if(detail){
    box('#0b1822',X-9,T-9,W+18,5)
    box('#71807c',X-9,T-11,W+18,2)
    for(let u=0;u<7;u++)line('#0c1b26a6',1,X-18+u,T-2,X-18+u,T+H)
    if(j==0||j==4||target){
     save(X-10,T+H-17,0,(W+20)/222, .14)
     rail(0,0,222,134);done()
     box('#07131d',X-15,T+H+2,W+30,7)
    }
   }
   flats.push({x:X+x,y:T+y,w:W,h:H,phase:r()*9,tone:r(),shade:r(),target})
  }
 }
 for(let u of [3,w-9]){
  box('#06131a',u,0,6,h*rows+16)
  box('#5c7076',u+1,0,1.5,h*rows+16)
 }
 done()
}
function city(){
 seed=217;flats=[]
 box(grad(0,0,0,659,'#122c3c','#68868c','#f8cc90','#4f737a','#163e48'),0,0,1600,1000)
 for(let j=0;j<310;j++){
  let x=r()*1600,y=r()*275
  line('#e2eac723',r()*3,x,y,x+between(2,116),y+r()*3)
 }
 for(let j=0;j<67;j++){
  let x=r()*1600,h=125+r()*104
  box('#2d444d65',x,413-h,22+r()*69,h)
 }
 crane(454,264,.85);crane(1054,254,-.81);crane(214,295,-1.3);crane(1483,267,-1.1)
 block(-48,272,9,7,59,62,'#43606b',false)
 block(1139,319,10,8,53,55,'#496270',false)
 block(937,342,6,5,82,89,'#596b6e',false)
 block(177,377,6,5,78,78,'#475862',false)
 block(580,231,5,5,88,93,'#7c867e',true)
 block(-70,159,4,6,85,105,'#354c55',false)
 block(1341,137,4,6,87,101,'#2f4950',false)
 for(let i=0;i<2;i++){
  let x=i?1051:300,w=i?302:269
  box('#0a1a22',x,616,w,76)
  for(let j=0;j<5;j++){
   box('#2b3a40',x+j*w/5+5,627,w/5-9,56)
   flats.push({x:x+j*w/5+6,y:630,w:w/5-13,h:53,tone:r(),phase:r()*9,shade:.19})
  }
  box('#090e19',x-7,601,w+14,22)
  box('#748589',x-7,604,w+14,2)
 }
 flats=flats.filter(f=>f.y+f.h<689&&f.x>0&&f.x<1600&&(f.x+f.w<297||f.x>1352||f.y==630||f.w==88*.455||f.y+f.h<601))
 box(grad(0,688,0,1000,'#18292f','#0b151f','#233540',ink),0,689,1600,311)
 for(let i=0;i<420;i++)box('#a4bdb616',r()*1600,702+r()*150,between(2,112),.4+r()*2)
 grain(0,0,1600,1000,45414)
 box(halo(800,377,908,'#01050a00','#0a162132','#010611b3'),0,0,1600,1000)
 save(0,1000,0,.25)
 g.clearRect(0,0,6400,1000)
 box(grad(0,0,0,720,'#020616','#04172bde','#030914b6'),0,0,1600,1000)
 box(grad(1600,0,3055,520,'#e79439','#ffbe6c00'),1600,0,1600,1000)
 box(halo(4000,142,570,'#ffa85b94','#fff6c21c','#f7a54a00'),3200,0,1600,745)
 done()
}
function years(t){
 let phase=t*3.37,night=.5-.5*cos(phase),year=t*1.64
 let winter=pow(.5-.5*cos(year),7),fall=pow(.5-.5*sin(year+.58),4)
 save()
 alpha(.15+.8*night);g.drawImage(plate,0,1000,400,250,0,0,1600,1000)
 alpha(winter*.23);box('#b5d6d3',0,0,1600,1000)
 alpha(.18*(1-night)*(1-winter));g.drawImage(plate,400,1000,400,250,0,0,1600,1000)
 alpha(.55*(1-night)*(1-winter))
 let sun=800+731*sin(phase)
 g.drawImage(plate,800,1000,400,250,sun-800,0,1600,1000)
 done()
 for(let f of flats){
  let {x,y,w,h,tone,shade,target,phase:a}=f
  let on=target?s(1.5,1.67,t):s(.03,.37,sin(1.4*phase+7*a)+.43*cos(phase*3.73+35*a)-.55+night*.54)
  if(on<.02)continue
  save();alpha(target?on:on*(.24+.57*night))
  let c=target?'#ffe7ad':tone<.25?'#88cece':tone<.58?'#e08943':'#ffe2a2'
  let b=y+h*shade*.38
  box(grad(x,b,x+w,y+h,'#4c4240',c,c,'#896045'),x+2,b,w-4,y+h-b-2)
  box('#03111ac9',x+w*.48,b,w*.06,y+h-b)
  box('#041421a6',x,b+.24*h,w,2)
  box('#100b1580',x+2,b,w*.24*shade,y+h-b)
  if(!target&&tone>.56){
   for(let i=0;i<6;i++)box('#26182095',x+2,b+i*3.7,w-4,1.1)
  }
  if(shade>.64){
   box('#161821cc',x+2,y+h-8,w*.68,7)
   oval('#12111baa',x+6,y+h-9,2,5)
  }
  if(target){
   box('#292321',x+9,y+h-10,w-18,9)
   for(let i=0;i<11;i++)box('#49231655',x+3,b+2*i,w-6,1)
   box(halo(800,448,101,'#ffe0a276','#ff9b3900'),690,342,220,220)
  }
  done()
 }
 seed=531
 for(let i=0;i<21;i++){
  let d=i%2==0?1:-1,X=(r()*2431+t*between(1501,2692))%2431-397,Y=705+r()*42
  save(d==1?X:1600-X,Y,0,d,1)
  let c=d==1?'#ace7e1':'#ff4c28'
  box(grad(-254,0,0,0,c+'00',c+'56',c+'d2'),-251,0,251,2+r()*3)
  box(grad(-60,4,0,4,c+'00',c+'bf'),-56,7,56,2)
  let reflected=grad(-36,11,-40,83,c+'6b',c+'00')
  path('M-123 12L-5 12L-46 85L-80 84Z',reflected)
  for(let j=0;j<12;j++)line('#162530ac',1,-133,15+5*j,2,15+5*j)
  oval(c,0,2,9,2)
  done()
 }
 path('M0 635L278 672L429 796L658 869L848 841L938 902L1197 758L1600 685V1000H0Z',grad(0,674,0,986,'#16232e',ink,'#03060a'))
 trace('M0 635L278 672L429 796L658 869L848 841L938 902M938 902L1197 758L1600 685','#142330',12)
 trace('M0 632L278 669L429 793L658 866L848 838L938 899M938 899L1197 755L1600 682','#445258',2)
 for(let x of [163,210,1363,1410,1467]){
  box(ink,x,654,37,133)
  box('#101620',x-3,648,44,11)
  line('#434851',1,x+1,655,x+1,767)
 }
 trace('M0 329Q680 621 1600 462M0 340Q688 649 1600 470',ink,2.1)
 trace('M0 83Q844 380 1600 112',ink,1.3)
 for(let x of [353,1212]){
  save(x,706,0,x<800?1:-1,1)
  path('M-12 53L-4 -329H4L10 53Z',ink)
  trace('M0 -119Q7 -164 73 -165',ink,5)
  oval(ink,74,-162,18,6);oval(milk,74,-159,12,2)
  box(halo(74,-159,65,'#f9b05673','#ffae4600'),7,-224,132,132)
  done()
 }
 rain(t,winter*.76,277,true);rain(t,fall*.45,250)
}
export function release(){plate=last=twigs=flats=g=null}
export function paint(c,id,t,pulse=0){
 if(last!==id){
  let height=id==35?2000:id==37?1250:1000
  if(!plate){
   plate=typeof OffscreenCanvas!='undefined'?new OffscreenCanvas(1600,height):document.createElement('canvas')
   plate.width=1600
  }
  plate.height=height
  twigs=flats=null
  g=plate.getContext('2d');g.lineJoin=g.lineCap='round'
  if(id==35)exterior()
  else if(id==37)city()
  else room(id==36)
  last=id
 }
 g=c;save()
 g.lineCap=g.lineJoin='round'
 g.drawImage(plate,0,0,1600,1000,0,0,1600,1000)
 if(id==35)autumn(t)
 else if(id==37)years(t)
 else inside(t,id==36,pulse)
 done()
}
