const {sin,cos,PI,min,max,abs}=Math, tau=PI*2
let c,plate,last
const ink='#040911',blue='#092837',deep='#061824',sea='#175267',foam='#8dd3ce',light='#eef3d9'
function rand(i){let n=Math.imul(i+1979,0x9e3779b1);n=Math.imul(n^n>>>15,0x85ebca77);return ((n^n>>>16)>>>0)/4294967296}
function ease(a,b,x){let k=min(1,max(0,(x-a)/(b-a)));return k*k*(3-2*k)}
function hill(x,s=1){return Math.exp(-x*x/(s*s))}
function save(x=0,y=0,r=0,s=1,v=s){c.save();c.translate(x,y);if(r)c.rotate(r);if(s!==1||v!==1)c.scale(s,v)}
function end(){c.restore()}
function alpha(a){c.globalAlpha*=a}
function grad(g,cols){cols.forEach((v,i)=>g.addColorStop(i/(cols.length-1),v));return g}
function L(x,y,u,v,...cols){return grad(c.createLinearGradient(x,y,u,v),cols)}
function R(x,y,r,...cols){return grad(c.createRadialGradient(x,y,0,x,y,r),cols)}
function shape(p,f,s,w=1){if(typeof p==='string')p=new Path2D(p);if(f){c.fillStyle=f;c.fill(p)}if(s){c.lineWidth=w;c.strokeStyle=s;c.stroke(p)}return p}
function line(p,s,w=1){shape(p,null,s,w)}
function clip(p){c.clip(typeof p==='string'?new Path2D(p):p)}
function box(x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
function oval(x,y,rx,ry,f,s,w=1,r=0){let p=new Path2D;p.ellipse(x,y,rx,ry,r,0,tau);return shape(p,f,s,w)}
function haze(x,y,w,h,col,r=0){save(x,y,r,w,h);box(-1,-1,2,2,R(0,0,1,col,col.slice(0,7)+'00'));end()}
function makePlate(id,fn){
  if(last!==id){
    release()
    plate=typeof OffscreenCanvas==='undefined'?document.createElement('canvas'):new OffscreenCanvas(1600,1000)
    plate.width=1600;plate.height=1000
    let ctx=c;c=plate.getContext('2d');c.lineCap='round';c.lineJoin='round';fn();c=ctx;last=id
  }
  c.drawImage(plate,0,0)
}
export function release(){if(plate)plate.width=1;plate=null;last=null}
function flecks(n,spread=1600,h=1000){
  const p=new Path2D()
  for(let i=0;i<n;i++){let x=rand(i*5)*spread,y=rand(i*5+1)*h;p.moveTo(x,y);p.lineTo(x+rand(i*5+2)*4,y+rand(i*5+3)*2)}
  line(p,'#bce5d825',.8)
}
function dust(t,n,z){
  for(let i=0;i<n;i++){
    const a=rand(16*i),b=rand(16*i+1),d=rand(i*16+2),m=t*(.19+.38*d)+i*3
    let x=(a*1800+17*t*d+21*sin(m))%1800-80,y=b*1090-65+13*cos(m*1.3)-t*2
    let w=(.3+2*d*d)*z
    if(i%17===0)haze(x,y,8*w,6*w,'#bfe9dd38')
    else {save(x,y,m);alpha((.12+.65*sin(m)**2)*a**.4);oval(0,0,w,w*(.2+.7*b),light);end()}
  }
}
function room(){
  box(0,0,1600,1000,L(40,400,1360,160,ink,blue,sea,'#4facb0',deep,ink))
  box(452,0,672,716,L(460,224,1031,460,'#0b3548','#5fb0b5','#e7f7df','#408494'))
  for(let i=0;i<13;i++){
    const x=450+51*i
    box(x,0,54,716,L(x,0,x+53,0,'#00364742','#f0ffdc24','#0d444126'))
  }
  box(421,0,58,800,L(420,0,481,0,ink,deep,'#386b76',deep))
  box(640,0,43,740,L(640,0,683,0,'#093142',sea,'#397f88','#103e50'))
  box(1028,0,41,800,blue)
  for(let i=0;i<16;i++){
    let y=i*38-28
    shape(`M436 ${y}l680 ${-62+i*7}v21L436 ${y+16}Z`,L(422,0,1100,0,'#082433c7','#17536757','#084057a6'))
    line(`M455 ${y+17}l659 ${-57+i*7}`,'#d3ffdf72',1.8)
  }
  box(427,580,660,22,sea)
  box(434,581,645,4,light)
  for(let j=0;j<4;j++){
    let x=[511,527,984,999][j]
    line(`M${x} 0l-6 584`,'#0c2c397c',2)
  }
  for(let j=0;j<14;j++){
    save(812,70,-.45+rand(j)*.27)
    box(-1400,j*44,1530,6+52*rand(j+3),L(-930,0,5,0,'#78f6ec00','#b1e9cd16','#fffcd834'));end()
  }
  haze(782,278,444,410,'#faffd78c')
  box(0,720,1600,280,ink)
  box(0,715,605,8,sea)
  shape('M269 421Q291 519 246 676L185 697Q169 704 166 715H427Q420 693 382 690L333 680Q296 543 313 437Z',L(226,320,331,320,ink,blue,ink,sea),'#6daba7',1.5)
  oval(302,699,100,8,deep,sea,2)
  shape('M857 752L976 425L1111 313L1123 -12L1605 -10V1008H718Z',L(1081,400,1415,456,sea,deep,ink,'#0c2330',ink))
  shape('M911 395L1011 365H1156L993 490L912 440Z',L(911,398,1017,475,sea,ink,blue))
  shape('M911 395H1150L997 508L911 468Z',L(931,404,954,464,ink,blue,ink),sea)
  line('M911 395L1111 393',foam,2)
  shape('M1144 -14L1153 364L938 707L961 1000H1600V0',L(1120,240,1490,697,ink,'#091923',ink))
  for(let i=0;i<15;i++){
    let d=rand(i+2)*81
    line(`M${1122+d} 0l2 366L${895+d} 729`,['#79cec94d','#041522','#92b0a52a'][i%3],1+rand(i)*5)
  }
  shape('M1053 411L1044 102Q1080 89 1098 95L1244 34L1248 339Z',L(1051,50,1213,301,'#a4d5c9',sea,deep),foam)
  save();c.transform(.91,-.38,.032,.95,1046,113)
  for(let i=0;i<12;i++){
    let y=22+i*22
    for(let j=0;j<5;j++)box(9,y+j*2.4,183,.8,'#031422a6')
    for(let j=0;j<23;j++){
      let x=12+rand(i*41+j)*176,v=y+rand(i*62+j)*12
      oval(x,v,2.7,1.45,deep);box(x+1.9,v-7,.9,7,blue)
    }
  }end()
  shape('M1000 443L1255 322L1276 329L1040 490L982 470Z',L(992,440,1013,478,'#9bd0c1',ink,blue,ink),deep)
  shape('M916 810L1180 420L1212 429L979 930L798 1020L741 930Z',L(873,765,961,816,sea,deep,ink))
  line('M903 849L1181 431','#6cb5b7ab',3)
  flecks(18000)
  haze(36,962,789,801,'#030710de')
  fan(null)
  haze(1481,788,705,406,'#03060bee')
}
function fan(t){
  save(319,372,-.09)
  if(t!==null){
    save(0,0,0,.69,1)
    save(-28,0,13.7*t-.6*cos(t))
    for(let k=0;k<3;k++){
      for(let j=0;j<3;j++){
        save(0,0,-.15*j);alpha(j===0?.31:.11)
        shape('M-11 0C-127 -71 -104 -144 -31 -179Q65 -214 102 -138C106 -98 7 -71 13 3Z',L(-47,-69,110,-125,ink,sea,'#97b9ac'),foam);end()
      }
      c.rotate(tau/3)
    }
    end()
    oval(0,0,45,45,L(-15,-45,32,28,'#78b8b3',deep,ink),foam,1.4)
    oval(4,0,32,32,null,sea,3)
    end();end()
    return
  }
  shape('M-90 -67L-193 -41Q-238 8 -193 58L-79 98Z',L(0,-62,0,81,sea,ink,blue,ink),sea)
  for(let j=0;j<13;j++)oval(-187+4*j,7,19,46,null,'#06121d',2)
  save(0,0,0,.69,1)
  oval(-54,0,208,208,'#09283661',sea,5)
  for(let i=0;i<46;i++){
    let a=tau*i/46
    line(`M-56 0L${208*cos(a)-54} ${208*sin(a)}h54`,'#062130',2)
  }
  for(let i=0;i<60;i++){
    save(0,0,tau*i/60)
    line('M0 33Q1 157 0 208','#03111c',3.4)
    line('M1 37L2 207','#9cd4caab',1.2);end()
  }
  for(let r of [39,88,147,203,209]){
    oval(0,0,r,r,null,ink,5);oval(2,-1,r,r,null,'#72aca9',2)
  }
  end();end()
  haze(375,300,304,348,'#1a5f7066')
}
function keyboard(t){
  save();c.transform(1,.28,-.62,.98,1024,406)
  box(-30,0,214,610,ink)
  for(let j=0;j<32;j++){
    let y=j*18,down=hill((y-151-16*sin(t*1.9)),11)*5*abs(sin(t*6))+hill(y-243-29*sin(t*1.5),12)*6*abs(sin(7*t))
    save(0,y+down)
    box(-17,0,182,17,L(0,0,165,0,'#397581','#d5ecd8','#669196',foam,light))
    box(-17,0,182,2,'#f4fee3')
    box(-17,0,3,17,foam)
    end()
  }
  for(let i=0;i<32;i++)if(![2,6].includes(i%7)){
    save(0,i*18+14);box(57,0,110,10,ink)
    shape('M57 0L65 -9H165V0Z','#183544',foam,.8)
    end()
  }
  end()
  shape('M1200 419L1525 307L1600 308V1000H820L881 919Z',L(1003,694,1339,910,blue,ink,'#030609'))
  line('M1200 421L900 907',sea,4)
  line('M1214 415L914 904','#7bb1ac80',1.4)
  shape('M1159 479Q1201 435 1240 439L1600 312V357L1254 483Q1185 512 1175 551L921 945V1000H865V951Z',L(1128,539,1163,561,ink,blue,ink),deep)
  line('M920 935L1175 543Q1189 505 1210 504','#3d777d',2)
}
const face='M573 351C566 255 586 185 689 189C743 192 768 219 775 260C779 276 769 284 776 298Q785 316 800 331Q806 340 781 342Q776 349 781 354Q782 359 769 361Q780 369 771 373Q762 377 764 388C770 422 724 408 694 402Q665 412 661 501L524 445Q601 417 573 351Z'
const hair='M559 409C537 395 537 372 510 359C458 343 491 307 505 297C504 170 563 161 613 143C643 129 687 151 716 150C770 149 767 222 729 229C669 238 653 298 634 320C601 347 628 387 601 411Q608 388 594 374Q578 380 575 403Z'
const top='M538 414Q575 419 597 422Q643 447 662 466Q681 491 698 552C706 591 754 625 751 663C750 701 708 727 706 810L430 859Q389 763 415 670C429 616 410 529 465 488Q516 455 538 414Z'
function profile(t){
  for(let j=1;j<=3;j++){
    save(-j*(7+sin(t)*4),-3*j,.012*j);alpha(.24/j)
    line(face,foam,2);line(hair,foam,2);end()
  }
  save();clip(shape(face,L(606,340,788,259,deep,'#144256','#39808a','#9bd6c7','#f3f8de'),light,2))
  haze(716,352,81,60,'#bde4d2c9')
  haze(722,298,49,23,'#082237f2',-.15)
  shape('M615 327Q651 391 741 410L660 486L625 424Z',L(664,372,646,451,sea,deep,'#44848c'))
  shape('M664 313Q716 333 763 299L753 309Q717 339 693 352Z','#07455847')
  shape('M772 297Q772 333 759 338L792 340Q801 332 772 297','#f2fcd786')
  let hatch=new Path2D
  for(let j=0;j<106;j++){
    let x=593+rand(5*j)*160,y=219+rand(5*j+1)*210
    hatch.moveTo(x,y);hatch.quadraticCurveTo(x+7,y+12,x+20,y+15)
  }
  line(hatch,'#e1efd827',.72)
  end()
  line('M768 244Q781 258 773 284M776 301L800 332Q804 338 786 340M763 390Q769 420 700 403',light,3.1)
  shape('M696 286C714 274 734 268 760 278Q762 283 753 284C735 276 720 277 696 286',deep)
  for(let j=0;j<11;j++)line(`M${697+j*3} ${284-j*.7}q14 -10 29 -6`,'#123342b3',1)
  shape('M715 296Q741 311 769 300Q745 317 715 296',ink)
  line('M718 291Q742 287 759 298','#113748',1.1)
  line('M718 298Q742 311 765 304',light,1.5)
  for(let j=0;j<11;j++)line(`M${736+j*2} ${303+sin(j*.37)}q8 4 14 ${-1+rand(j)*6}`,ink,1.05)
  shape('M756 337Q765 333 771 341Q767 339 762 340Z',blue)
  shape('M746 362C758 364 770 350 780 354L777 360Q768 361 772 366Q764 378 746 362',L(763,353,766,375,sea,deep,'#def0cc'))
  line('M746 362Q761 365 774 360',ink,1.3)
  line('M760 371Q770 373 774 367',light,1.4)
  line('M656 373Q693 402 718 406','#2f6872',1.5)
  oval(503,345,64,58,L(444,354,552,313,sea,ink,'#183c4b',ink),foam,1.2,-.38)
  for(let i=0;i<26;i++){
    let a=rand(i)*tau
    oval(501+7*cos(a),346+7*sin(a),40+i*.85,26+i*.71,null,i%4===0?'#69b2ad8d':'#030912d7',1.3,a*.35)
  }
  save();clip(shape(hair,L(546,174,630,340,sea,ink,deep,ink),foam,1.4))
  for(let i=0;i<88;i++){
    let k=rand(i),j=rand(i+41)
    line(`M${775-k*31} ${130+k*103}C${677+j*41} ${44+220*k} ${645-j*29} ${188+64*k} ${617-27*k} ${198+k*109}S${502+80*k} ${306+k*51} 480 ${286+j*96}`,i%3?'#0c2c396e':'#91d7ce6a',.7+j*1.6)
  }end()
  for(let j=0;j<15;j++){
    line(`M${564+j*3} 200C${617-j} ${123+j*.4} 672 ${136-j} 704 ${146+j}S778 ${182+j*2} 733 ${221+j}`,j%4?'#1040548c':'#b6efdc99',1)
  }
  for(let j=0;j<5;j++){
    line(`M598 354C${620+3*j} 405 ${553-6*sin(3*t+j)} 413 ${579+7*sin(2*t+j)} ${433+j*4}`,j===2?sea:ink,1.4)
    line(`M711 220C${674+4*j} 242 687 272 ${671+j*2} 291Q${661-8*sin(2*t)} 307 ${681+j*2} ${327+j*4}`,j===4?sea:ink,1.4)
  }
  shape('M631 331C622 304 594 295 594 322Q599 348 620 356Q638 362 631 331Z',L(595,349,631,324,blue,'#73b2af',sea),'#97cfbf',1.7)
  shape('M619 327C614 304 590 314 609 336Q610 326 615 333Q604 343 622 345Z',blue)
  save(623,354,.09*sin(t*2.9))
  oval(0,3,5.5,5.5,'#eaac50','#fff3ba',1.6)
  oval(0,11,6,9,null,'#f7c873',2.6);haze(1,7,18,18,'#fcce6969');end()
}
function blouse(){
  for(let j=1;j<4;j++){save(-9*j,2*j);line(top,'#93e1cf4a',1.6);end()}
  save();clip(shape(top,L(398,615,707,532,'#174253','#071926','#235367','#71aba8','#eff4d8'),foam,2))
  shape('M625 460Q718 688 607 815L687 838Q686 711 738 702Q646 628 625 460','#0a29367d')
  for(let j=0;j<28;j++){
    let x=470+rand(j)*201
    line(`M${x} 467Q${x-54} 571 ${x+25} 680T${x-20} 857`,j%3?'#e0ffee25':'#0818245e',rand(j+7)*4)
  }
  for(let j=0;j<17;j++)line(`M445 ${799+j*4}q190 ${-78+rand(j)*52} 293 ${-89+rand(j+14)*24}`,'#05122294',2)
  end()
  shape('M531 397Q628 409 666 480Q621 441 557 465L510 438Z',L(538,402,583,460,foam,sea,deep),'#8ad0c7',2)
  line('M525 408Q596 414 654 471',light,1.4)
  shape('M417 815Q568 824 709 781Q737 821 709 851C805 861 924 900 913 1033H339Z',L(429,818,491,1005,ink,blue,ink),deep)
  line('M436 822Q603 824 713 791',sea,3)
}
function playingArm(t,near,pulse){
  let d=near?0:1.34,u=t*2.3+d
  let elbow=near?572:767,ey=(near?689:610)+7*sin(u*.71),x=(near?851:930)+13*cos(u*.76)+8*sin(3*u),y=(near?625:545)+6*sin(u)-7*abs(sin(u*2.8))+6*pulse
  let b=near?585:657,g=near?609:538
  shape(`M${b-87} ${g}Q${elbow-95} ${ey+72} ${elbow} ${ey+48}C${elbow+80} ${ey+37} ${x-85} ${y+28} ${x} ${y+21}L${x} ${y-20}C${x-87} ${y-18} ${elbow+98} ${ey-60} ${elbow+48} ${ey-38}Q${elbow+31} ${ey-32} ${elbow+11} ${ey-42}L${b} ${g-24}Z`,L(x-70,y-15,x-53,y+60,'#a9dac6','#5c9b9d',blue,deep),foam,1.6)
  save(x,y)
  const tone=L(-30,-20,-12,54,'#a9dac6','#5c9b9d',blue,deep)
  shape('M-20 -19Q17 -18 47 -26Q72 -30 93 -6L72 18Q68 29 92 41Q107 55 79 54Q65 50 47 39Q32 24 -18 22Z',tone)
  for(let k=0;k<4;k++){
    let h=(near?49:47)-17*max(0,sin(u*3+k*1.8))+4*sin(u+k),a=52+13*(3-k),f=a+38+8*sin(k+u*2)
    shape(`M${a-15} ${-17+k}Q${a+5} -28 ${f-6} 12Q${f+1} 19 ${f+6} ${h-9}Q${f+4} ${h+7} ${f-7} ${h-2}L${f-21} 22L${a-17} 11`,tone,sea,1.1)
    line(`M${a-12} ${-17+k}Q${a+4} -26 ${f-6} 12L${f+5} ${h-8}`,light,2.4)
  }
  line('M-21 -19Q10 -15 47 -26',light,2.1)
  for(let j=0;j<6;j++)line(`M${-138+j*5} ${8+j*5}Q-52 ${7+j} 42 ${-12+j*5}`,'#c0f2d348',1)
  end()
  if(near){
    save(536,514,.04*sin(u*.71))
    shape('M-92 53C-88 -31 -6 -76 44 -28C82 10 40 67 84 100L104 130Q45 181 -48 174C-48 133 -105 90 -92 53Z',L(-74,85,69,27,'#32616d',deep,'#34707a','#c6e4cd'),'#83c7bb',1.7)
    shape('M-65 24Q-24 143 53 110Q-21 122 -65 24M-69 60Q-22 172 46 126Q-7 154 -69 60','#71a8a8')
    shape('M-59 156Q42 162 90 110L110 142Q41 194 -43 185Z',L(-54,181,102,136,sea,'#accfc2',deep,'#9dd0ba'),foam,1.6)
    line('M-46 177Q33 187 105 136',light,1.3)
    for(let j=0;j<26;j++)line(`M${-65+rand(j)*95} ${3+rand(j+24)*51}q11 36 ${20+rand(2*j)*20} ${38+rand(j)*46}`,'#9cd6c34d',1)
    end()
  }
}
function mother(t,pulse){
  makePlate(42,room);fan(t);keyboard(t)
  let lean=8*sin(t*.79)-8*ease(6,8,t)+12*ease(8,11,t),breath=sin(1.64*t)
  save();alpha(.88);playingArm(t,false,pulse);end()
  save(lean,3*breath)
  save(624,411,.042*sin(t*1.6)+.052*sin(t*.88)+.054*ease(9,12,t));c.translate(-624,-411);profile(t);end()
  blouse();end()
  playingArm(t,true,pulse)
  haze(787,305,191,211,'#a6fce323')
  dust(t,125,1)
}
function soundboard(){
  box(0,0,1600,1000,R(1120,91,870,'#438c8e',blue,ink))
  for(let j=0;j<18;j++){
    let x=rand(j)*1780
    save(x,-20,.36);box(0,0,rand(j+6)*74,609,L(0,0,0,546,'#94cdc133','#83cad100'));end()
  }
  for(let j=0;j<55;j++)haze(rand(j)*1600,rand(j*5)*446,6+rand(j+3)*52,6+rand(j+3)*52,j%2?'#ade3d621':'#f6c78520')
  save(800,593,.086);c.translate(-800,-593)
  box(-160,279,1950,842,ink)
  box(-160,297,1950,122,L(0,297,0,419,deep,'#0f4055',ink,'#387383',deep))
  for(let i=0;i<17;i++)box(-100,320+rand(i)*83,1950,rand(i+3)*2,'#89cbc924')
  box(-200,401,2100,9,'#9b443e')
  box(-200,411,2100,40,ink)
  box(-200,843,2100,201,L(0,843,0,1030,deep,ink,blue,ink))
  box(-200,863,2100,3,'#49767b')
  for(let j=0;j<65;j++){
    let x=rand(j)*2048-200
    box(x,865,rand(j+16)*250,.8,'#9ce2cd55')
  }
  ivory(null)
  end()
  flecks(11000)
}
function ivory(keys){
  for(let j=-8;j<=8;j++){
    if(keys&&!keys[j])continue
    let x=800+132*j,y=keys?keys[j]:0
    save(x,0)
    let edge=L(-66,0,66,0,'#112e3c','#618691','#273d49','#305361','#122632')
    box(-65,718+y,130,104,edge)
    box(-64,760+y,129,64,L(0,760+y,0,820+y,'#07131fce','#040c14a6'))
    let d=740+y
    let p=`M${-24-13*j} 415L${96-13*j} 415L64 ${d-4}Q64 ${d+3} 59 ${d+3}H-60Q-65 ${d+2} -65 ${d-4}Z`
    save();clip(shape(p,L(0,412,0,d,blue,'#43838c','#95bdb6','#e3e7cd','#90c9c3'),deep,1.7))
    box(-66,413,225,362,L(-98,481,96,500,'#08344992','#1736424c','#dbf6de58','#44858c00'))
    for(let i=0;i<16;i++){
      let r=rand(i+j*53),x0=-63+121*r
      line(`M${x0} ${d}q${11+rand(i*4)*3} -70 ${36-13*j} -307`,i%3?'#16404b25':'#f2f9dd4d',rand(i+4)*1.25)
    }
    box(-66,d-15,150,22,L(0,d-15,0,d+4,'#b8dec700','#e3fee7','#68989b'))
    end()
    line(`M-61 ${d}H58`,'#f3ffdf',2)
    line(`M-61 ${d+8}H58`,'#10323c',2)
    end()
  }
  for(let j=-8;j<8;j++)if((!keys||keys[j]||keys[j+1])&&![2,6].includes((j+14)%7)){
    save(800+j*132+66,0)
    let k=27-8*j
    shape(`M-35 488l36 52L${k+43} 415H${k-33}Z`,'#0421329a')
    shape(`M-33 467L${k-32} 364H${k+36}L39 469L35 535H-36Z`,L(-26,495,40,488,blue,ink,deep),ink,3)
    shape(`M-32 466L${k-29} 365H${k+36}L38 466Q30 470 -32 466`,L(0,362,0,469,ink,sea,deep),sea,1.5)
    line(`M${k+35} 368L37 466H-30`,foam,1.7)
    line('M31 471V531H-32','#215061',2)
    end()
  }
}
function digit(i,x,y,base,flex,down){
  const w=[.82,.95,1,1.04][i],bend=[-27,-45,-77,-97][i]+flex*31
  save(x,y,0,w,(y-base)/357)
  const q=bend,a=q-123+i*7
  const path=`M${a-64} -405Q${a-20} -429 ${a+29} -381C${a+73} -348 ${q-12} -308 ${q+37} -260C${q+60} -234 40 -163 43 -122Q44 -99 47 -73C51 -31 34 -1 ${4-6*down} 0C-26 1 -35 -25 -36 -48Q-39 -73 -43 -91C-55 -130 ${q-17} -164 ${q-36} -192Q${q-47} -201 ${q-55} -217Q${a+20} -259 ${a-109} -294Z`
  const glow=i===3?'#f4f4d7':'#8cbeb5'
  save();clip(shape(path,L(-65,-96,51,-114,ink,blue,'#306b7a','#8bc1b9',glow),deep,2))
  box(-390,-441,486,440,L(0,-392,0,-18,'#092634','#10445aa9','#43839139','#17899000'))
  haze(q-21,-197,109,59,'#040913bb',-.47)
  haze(-21,-94,81,22,'#03142180',-.38)
  haze(-11,-42,64,52,'#a9e5d668')
  haze(3,-4,64,25,'#ffd6849e')
  for(let k=0;k<9;k++){
    let v=-101+rand(k)*20
    line(`M-52 ${v}Q-26 ${v+6} 10 ${v-18}`,'#0427369a',rand(k+9)*1.5)
    line(`M${q-62} ${v-126}q11 21 67 3`,'#051d2c9c',rand(k+9)*1.5)
  }
  for(let k=0;k<15;k++){
    let a=rand(k)*56
    line(`M${q+a} -250q-29 5 -40 41M${a/2-37} -57q13 11 18 33`,'#c8ebdc40',rand(k+6)*1.55)
  }
  shape('M23 -87Q48 -108 48 -76Q48 -35 28 -18Q15 -17 10 -28Q7 -56 23 -87',L(11,-61,45,-55,'#175369','#87b4b4','#cce0c9'),glow,1.8)
  shape('M14 -66Q34 -93 45 -76Q41 -102 24 -88Q16 -77 14 -66','#d5e7d19c')
  line('M14 -34Q21 -24 33 -31M38 -77Q37 -58 25 -40','#d1e8cbba',1.5)
  line('M31 -17Q26 -11 12 -15',deep,1.2)
  if(i===1){
    shape(`M${a-37} -361q21 49 108 -13l30 29q-69 77 -139 27Z`,L(a,-346,a+72,-378,'#392d2a','#ffe399','#704b36','#fcbd60'),'#fce5a4',1.9)
  }
  if(i<3)box(-400,-440,500,450,`rgba(0,15,29,${.57-i*.18})`)
  end()
  line(`M${a+29} -381C${a+73} -348 ${q-12} -308 ${q+37} -260C${q+60} -234 40 -163 43 -122Q44 -99 47 -73C51 -31 34 -1 2 0`,glow,i===3?3:1.7)
  end()
}
function wrist(x,y,r){
  save(x,y,r)
  let outline='M-1380 -476C-809 -275 -689 -162 -517 -136C-437 -124 -362 -161 -278 -124Q-185 -89 -137 -9C-119 24 -134 98 -177 118Q-303 128 -438 64C-553 32 -632 122 -811 49L-1350 0Z'
  save();clip(shape(outline,L(-381,-128,-416,86,'#a6d6c2','#276578','#10384d',deep,ink),blue,1.4))
  haze(-546,-71,292,103,'#98dace67',.04)
  haze(-211,-46,91,59,'#dcf7d55b',.58)
  for(let j=0;j<49;j++){
    let k=rand(j)*155
    line(`M-1130 ${-111+k}C-669 ${-36+k*.6} -509 ${-172+k*.68} -311 ${-114+k}Q-226 ${-83+k} -168 ${19+k*.58}`,j%3?'#b9eade2b':'#010e1d50',rand(10+j)*2)
  }
  line('M-677 37Q-509 -77 -368 -65M-556 23Q-435 -77 -348 -63','#bcf2d81f',6)
  end()
  line('M-1380 -476C-809 -275 -689 -162 -517 -136C-437 -124 -362 -161 -278 -124Q-185 -89 -137 -9',light,3.4)
  end()
}
function thumb(x,y,base){
  save(x,y,0,1,(y-base)/320)
  let p='M-733 -371Q-555 -442 -385 -339C-304 -296 -220 -241 -180 -200Q-142 -176 -91 -143C-60 -119 -4 -116 21 -59C38 -27 16 -5 -6 -2C-47 6 -79 -12 -105 -32Q-133 -53 -168 -66C-282 -105 -292 -166 -421 -194Q-566 -220 -649 -261Q-748 -306 -733 -371'
  save();clip(shape(p,L(-207,-249,-308,-93,'#89c4bc','#2a6677','#092639',ink)))
  box(-761,-430,520,294,L(-594,-259,-336,-259,deep,'#0a2a3a00'))
  haze(-539,-397,289,146,'#3d77839d',.2)
  haze(-98,-100,170,77,'#79b8af70',.47)
  haze(-20,-36,65,43,'#d3e8bc8f',.23)
  haze(-165,-107,33,70,'#061522bf',.61)
  for(let j=0;j<9;j++){
    let x=-185+rand(j)*38
    line(`M${x} -59q-16 -35 42 -82`,'#7dbcb763',rand(j+4)*1.4)
  }
  for(let j=0;j<20;j++){
    let a=rand(j)*113
    line(`M${-531-rand(51+j)*129} ${-352+a}Q-341 ${-298+a} -261 ${-204+a}M-115 ${-136+a*.69}q46 -4 100 36`,j%3?'#b8e4cf33':'#04102077',rand(88+j)*2)
  }
  shape('M-66 -121Q-40 -128 -4 -90Q20 -66 18 -48Q8 -45 -23 -61Q-75 -90 -66 -121',L(-28,-104,-54,-71,'#d5e7c8','#428191','#0c3747'),foam,1.5)
  line('M6 -78Q17 -58 16 -52Q-1 -54 -15 -59',light,3)
  end()
  line('M-387 -339Q-240 -258 -180 -200Q-142 -176 -91 -143C-60 -119 -4 -116 21 -59C38 -27 16 -5 -6 -2',foam,2)
  end()
}
function solo(t,pulse){
  box(0,913,1600,90,ink)
  c.translate(0,-87)
  makePlate(43,soundboard)
  save(800,593,.086);c.translate(-800,-593)
  const slide=132*(-2+ease(.94,1.73,t)+ease(4.91,6.4,t)+ease(8.58,9.18,t)+ease(9.83,10.54,t)-ease(11.63,12.43,t))
  const notes=[[.1,1],[.64,3],[1.91,2],[2.47,4],[3.07,2],[3.65,1],[4.24,0],[4.71,2],[6.23,1],[8,3],[8.41,4],[9.2,2],[9.68,3],[10.6,0],[10.93,2],[11.34,4],[12.44,1],[12.84,3]]
  let hold=[0,0,0,0,0],press=[...hold],keys={},ys=[],xs=[]
  for(const [when,i] of notes){
    const d=t-when
    hold[i]=max(hold[i],ease(when===8?-1.91:-.27,when===8?-1.02:-.112,d)*(1-ease(.16,.52,d)))
    press[i]=max(press[i],ease(-.115,.035,d)*(1-ease(.155,.285,d)))
  }
  let a=sin(t*2.36),b=7*sin(t*3.4)+3*pulse,arc=hill(t-5.66,.49)+hill(t-9,.48)+hill(t-10.22,.35)+hill(t-12,.41)
  for(let i=0;i<5;i++){
    const hover=i===3?9:4
    let lift=(1-hold[i])*(58+26*sin(t*4+i*1.62)+arc*48+(i===4?55:0))
    xs[i]=800+slide+132*(i-3)+(1-hold[i])*(11*sin(t*3.2+i)+(i===4?31:0))
    ys[i]=593+(i-3)*8+press[i]*44-lift-hover*(1-press[i])
    if(press[i])keys[Math.round((xs[i]-800)/132)]=press[i]*44
  }
  ivory(keys)
  for(let j=0;j<5;j++){
    const x=xs[j],y=ys[j],z=593+(j-3)*8+press[j]*44
    haze(x,z+6,128,33,'#00111b85')
    haze(x,2*z-y,48,90,'#07253897',.2)
    haze(x-11,z,53,11,'#03111dc8')
  }
  let base=211+b+12*a-55*arc+16*press[3],root=800+slide-19*a
  for(let j=0;j<4;j++)digit(j,xs[j],ys[j],base+abs(2-j)*27,sin(t*3+j)*.45+hold[j]-.4,press[j])
  wrist(root,base+7,.035*sin(t*1.71))
  thumb(xs[4],ys[4],base+50)
  end()
  haze(1260,189,601,560,'#a6fdea29')
  haze(13,683,716,768,'#040714e7')
  haze(1600,989,827,644,'#020611f5')
  dust(t,151,1.73)
}
function skin(){
  box(0,0,1600,1000,ink)
  let mask='M276 -91Q175 130 188 407C203 609 246 704 315 869L426 1073L1094 1095Q1293 803 1346 506Q1396 236 1286 -80Z'
  save();clip(shape(mask,L(223,0,1351,153,ink,blue,'#387383','#6fa7a4','#175067',deep,ink)))
  haze(841,19,486,527,'#bcdec079')
  haze(874,628,382,314,'#6eaba997')
  haze(998,634,282,206,'#86c6ba7d',-.18)
  haze(571,671,262,239,'#57898986',.13)
  haze(770,1022,724,457,'#051523ef')
  haze(441,735,337,504,'#03162794',-.24)
  for(let i of [-1,1]){
    save(800,424,0,i,1)
    haze(246,-27,328,213,'#051528f6',-.14)
    haze(170,-52,131,154,'#000c1efe')
    haze(225,88,169,68,'#051627a5',-.14)
    haze(167,49,117,56,'#7bb7a874',.22)
    haze(87,158,78,215,'#05142490',.24)
    haze(252,121,160,38,'#88ccb670',-.16)
    haze(329,-209,261,59,'#8acebd5e',-.13)
    haze(370,181,171,67,'#9ed4c842',-.21)
    haze(271,37,167,46,'#accab587',-.16)
    for(let j=0;j<21;j++){
      let x=143+rand(61+j)*60,y=68+rand(121+j)*42
      line(`M${x} ${y}q80 ${34-rand(j)*37} ${100+rand(j+41)*107} ${-36+rand(j+33)*28}`,j%2?'#03192938':'#b2edd421',rand(7*j)*1.6)
    }
    for(let j=0;j<22;j++)line(`M${332+rand(j+2)*35} ${-7+rand(j)*35}q${30+rand(j+3)*54} -11 ${68+rand(j+3)*48} ${-25+rand(j+5)*63}`,j%3?'#0513274a':'#abcbbb3b',rand(61+j)*1.7)
    end()
  }
  haze(799,476,55,223,'#accbbfa7',.034)
  haze(821,507,24,178,'#d7e6bb7e',.08)
  haze(795,651,86,82,'#a7c8abcc')
  haze(755,660,80,64,'#568e8c83')
  haze(774,718,147,58,'#021528de')
  haze(697,675,49,57,'#74a9a26e')
  haze(904,679,37,38,'#82c6ba82')
  haze(799,698,52,30,'#76a799d1')
  for(let side of [-1,1]){
    save(793,710,0,side,1)
    haze(71,-1,46,17,'#020913ef',-.28)
    shape('M36 9Q69 -15 93 -10Q100 -3 69 1Z','#02111da1')
    line('M108 -60Q133 -10 91 6','#041b2991',2.2)
    haze(142,58,182,50,'#05172888',1.03)
    end()
  }
  haze(792,844,196,74,'#2c5867aa')
  haze(797,838,143,27,'#040b13fd')
  shape('M607 829Q670 830 745 802Q781 804 798 813Q828 805 846 802L973 836Q899 853 804 847Q681 852 607 829',L(0,801,0,853,'#2c6271','#0d2c40',ink))
  shape('M635 836Q758 850 796 841Q845 851 953 841Q906 918 796 903Q713 908 635 836',L(0,842,0,905,ink,'#315967',deep))
  for(let i=0;i<2;i++){
    let dot=new Path2D
    for(let j=0;j<24500;j++){
      let x=rand(673*j+14+i)*1190+185,y=rand(841*j+41+i)*990
      dot.moveTo(x,y);dot.lineTo(x+rand(j)*2,y+rand(j+3))
    }
    line(dot,i?'#cdf7cf24':'#000c1c31',1.32)
  }
  for(let i=0;i<340;i++){
    let x=rand(i*5)*650+472,y=rand(i*5+4)*270+473,w=.54+rand(i)*2.6
    oval(x,y,w,w*.83,'#0717274a')
  }
  end()
  for(let i of [-1,1]){
    save(800,0,0,i,1)
    shape('M463 -85Q513 85 480 184Q588 422 482 833Q602 610 861 1043V-96Z',L(450,0,820,0,deep,ink,'#02050a'))
    for(let j=0;j<66;j++){
      let x=392+rand(j+27)*214
      line(`M${x} -8C${x+143} 302 ${x+118} 415 ${x+rand(j)*90} 793`,j%4===0?'#38717a3e':'#040b12d7',rand(43+j)*5.28)
    }
    shape('M328 1050Q442 885 539 848Q607 804 814 851V1030Z',L(470,865,574,993,deep,ink,'#010206'))
    end()
  }
  box(0,0,1600,1000,R(800,378,790,'#01030a00','#03041104','#020612ee'))
}
function reflected(x,y,width,height,t,col){
  save(x,y,.057,width/11,height)
  for(let j=-6;j<=6;j++){
    let h=sin(t*1.91+j*.6)*.16
    box(j,-.5+h,.91,.88,col)
    if(![2,6].includes((j+7)%7))box(j+.72,-.5+h,.38,.56,'#061b2c')
  }
  end()
}
function brow(side,b,t){
  save(800,425,0,side,1)
  save(-b*9,b*5+(side<0?2:-5),-.037*b)
  alpha(side<0?.74:.84)
  haze(215,-138,198,62,'#04101dee',-.26)
  const p='M67 -125C135 -129 211 -193 314 -199Q410 -198 461 -125Q388 -174 318 -171C229 -166 139 -72 74 -96Z'
  shape(p,L(71,0,467,0,'#081d29a8',ink,ink,'#081b25a0'))
  for(let j=0;j<3;j++){
    let path=new Path2D()
    for(let k=0;k<95;k++){
      let a=rand(k*5+j)*.983,y=rand(k*7+j+2)
      let x=68+a*356,h=-98-82*sin(a*2.19)**1.6+22*(y-.55)+67*a**7
      path.moveTo(x,h)
      path.quadraticCurveTo(x+12,h-24+32*a,x+19+rand(6*k)*33,h-37+57*a)
    }
    line(path,['#061222a0','#69959b51','#050917d5'][j],j===1?.95:1.87)
  }
  end()
  save();alpha(b*.65)
  haze(50,-145,12,84,'#071d31a8',.17)
  haze(36,-136,8,51,'#e0ffdc94',.18)
  haze(32,-97,17,36,'#0917277b',-.15)
  line('M52 -191Q43 -149 56 -102','#0e32434c',2)
  end();end()
}
function eye(t,side,blink,furrow,dx,dy){
  save(800,425,0,side,1)
  save(215,side<0?7:0,side<0?.03:-.034)
  const op=1-blink,high=4+op*(59-11*furrow+3*sin(t+side)),low=43-8*furrow,fall=blink*(low-3)
  const upper=`M-124 22C-97 ${14-76*op+fall} 17 ${44-1.92*high+fall} 128 -8`
  const lower=`C56 ${low+7} -32 ${low+17} -124 22`
  const lid=upper+lower
  haze(-14,-49,179,84,'#0c263bd6')
  haze(-48,-47,103,39,'#97cfb78c',-.19)
  haze(14,-38,135,38,'#719d9f95',.06)
  let crease=`M-126 8Q-65 ${-123-12*op} 117 -27`
  line(crease,'#041425b5',3.5)
  line(`M-115 -4Q-44 ${-120-13*op} 101 -40`,'#addccc63',1.5)
  haze(0,27,134,38,'#041222b3')
  save();clip(shape(lid,L(-94,2,109,10,'#4c777d','#b4ceb9','#ccdeca','#94beb6','#173a4f'),deep,2.5))
  haze(-111,14,42,24,'#684745bf')
  save(-13+side*dx,dy)
  oval(0,0,62,64,R(0,13,64,ink,sea,'#62968e',sea,ink),deep,3)
  for(let j=0;j<4;j++){
    let path=new Path2D
    for(let k=0;k<47;k++){
      let a=rand(j*47+k+252)*tau,r=27+rand(17*k+j)*20,v=51+rand(8*k+j)*9
      path.moveTo(r*cos(a),r*sin(a));path.lineTo(v*cos(a+.042),v*sin(a+.042))
    }
    line(path,['#d7e5c064','#0514219a','#06101c90','#d6ddb354'][j],j*.38+.7)
  }
  oval(0,0,32+furrow*6,34+furrow*6,'#02060e',ink,3)
  haze(3,13,81,46,'#052131c8')
  end()
  box(-130,-80,270,150,L(0,-33,0,51,'#020715f5','#0b243680','#0218223f','#adc9b339'))
  save(-9+dx*side*.63,-1+dy*.33,-.03*side)
  alpha(.56);reflected(3,19,88,19,t,foam);end()
  let hx=side*-33+side*dx*.52
  haze(hx,-8,20,22,'#cdfefa82')
  shape(`M${hx-5} -16l7 -2l3 14l-7 2Z`,light)
  oval(hx+13,-7,2.5,3.5,light)
  oval(hx-6,14,2.5,1.6,'#e7fcea')
  end()
  line(upper,'#020712',6)
  line(`M-119 18C-98 ${11-78*op+fall} 17 ${37-1.93*high+fall} 128 -10`,'#081021b2',5)
  line('M128 -8'+lower,'#011122',2.4)
  for(let j=0;j<42;j++){
    let q=rand(j*37)*.74+.26,k=1-q
    let x=-124*k**3-291*k*k*q+51*k*q*q+128*q**3,y=22*k**3+3*(14-76*op+fall)*k*k*q+3*(44-1.92*high+fall)*k*q*q-8*q**3
    line(`M${x} ${y}q${9*q} ${-9*op+5} ${q*(6+rand(j)*25)} ${(12-29*op)*(rand(j+23)+.15)}`,ink,1+rand(j+4)*1.36)
    if(q>.55)line(`M${-124*k**3-96*k*k*q+168*k*q*q+128*q**3} ${22*k**3+3*k*k*q*(low+17)+3*q*q*k*(low+7)-8*q**3+4}q8 6 11 ${8+rand(j)*13}`,'#071624b0',1.3)
  }
  let tear=ease(.1,9,t)
  line(`M126 -5C56 ${low+11} -32 ${low+19} -121 25`,'#74ada8',2.4+tear*2.6)
  line(`M72 ${low*.74}Q-10 ${low+17} -97 29`,L(-99,0,80,0,'#5fa59ccc','#f7fee7','#bdfffb35'),1.2+tear*2.3)
  for(let j=0;j<12;j++){
    let v=rand(j)*108-88
    oval(v,low+1-v*v*.00195+rand(j+5)*3,1+rand(j+22)*5,rand(j+13)*2.2,'#e2f5dcb2')
  }
  if(side===1){
    save(-68,low-5,0,.36+.72*tear,.26+tear*.95)
    shape('M-22 -3Q-17 2 -16 10Q-4 27 13 14L19 2Z',L(0,-4,0,18,'#65b0b0c7','#0e3045b9','#9acec4c4'))
    oval(-6,13,6,2.5,light);haze(-6,13,27,13,'#b6ede561');end()
  }
  end();end()
}
function listen(t){
  let b=ease(1.15,8.83,t),blink=hill(t-2.26,.098)+.49*hill(t-7.72,.112),dx=-21+26*ease(1.04,1.16,t)-13*ease(2.22,2.31,t)+18*ease(5.74,5.83,t)-11*ease(8.27,8.42,t)+.78*sin(t*6.3),dy=12-12*ease(2.15,2.32,t)+9*ease(5.73,5.84,t)-5*ease(8.29,8.42,t)
  box(0,0,1600,1000,ink)
  save(800+5*sin(t*.97),420-9*b+4*sin(t*1.32),-.037+.017*b,.862+.04*b)
  c.translate(-800,-420)
  makePlate(44,skin)
  haze(838,630,161,279,'#61969545',.185)
  box(0,0,1600,140,L(0,0,0,140,ink,'#04091100'))
  box(0,884,1600,116,L(0,884,0,1000,'#04091100',ink))
  for(let s of [-1,1]){brow(s,b,t);eye(t,s,blink,b,dx,dy)}
  save();c.globalCompositeOperation='screen'
  for(let i=-7;i<=7;i++){
    let x=800+63*i+28*cos(t*.85)
    let y=514-62*hill(i,1.57)+14*sin(i*.79+t*1.22)
    let skew=.08*sin(t+i*.67)+i*.035
    save(x,y,skew);alpha((.085+.085*cos(i*.65+t*1.15))*hill(i,5.5))
    box(-28,-70,53,154,L(0,-70,0,84,'#51bbd200','#8ee7d6','#c4f8dc','#48caca00'))
    if(![2,6].includes((i+7)%7))box(19,-36,24,48,'#1b737b')
    end()
  }
  end();end()
  dust(t,41,.73)
}
export function paint(ctx,id,t,pulse=0){
  c=ctx
  save()
  c.lineJoin=c.lineCap='round'
  if(id===42)mother(t,pulse)
  if(id===43)solo(t,pulse)
  if(id===44)listen(t)
  end()
  c=null
}
