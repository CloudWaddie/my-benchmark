import {Surface} from '../surface.js'
const ink='#03060a', coal='#0b111a', blue='#233341', lead='#536774', fog='#99aab2', white='#eaf3f3'
const {sin,cos,PI,abs,pow}=Math
const cycle=(v,m)=>((v%m)+m)%m
function random(s){
  return ()=>((s=Math.imul(1664525,s)+1013904223|0)>>>0)/4294967296
}
function shade(g,colors){
  colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c))
  return g
}
function pen(c){
  function fill(color,d){
    c.fillStyle=color;c.fill(new Path2D(d))
  }
  function stroke(color,w,d){
    c.lineWidth=w;c.strokeStyle=color;c.stroke(new Path2D(d))
  }
  function oval(color,x,y,a,b=a,r=0){
    c.fillStyle=color;c.beginPath();c.ellipse(x,y,a,b,r,0,2*PI);c.fill()
  }
  function grad(x,y,X,Y,...cols){return shade(c.createLinearGradient(x,y,X,Y),cols)}
  function glow(x,y,r,...cols){return shade(c.createRadialGradient(x,y,0,x,y,r),cols)}
  function cut(d,f){
    c.save();c.clip(new Path2D(d));f();c.restore()
  }
  function pool(x,y,r,color){
    c.fillStyle=glow(x,y,r,color,color.slice(0,7)+'00');c.fillRect(x-r,y-r,2*r,2*r)
  }
  return {fill,stroke,oval,grad,glow,cut,pool}
}
let last
paint.release=()=>{last=null}
function plate(c,k,fn,w=1500,h=1000){
  if(k!==last?.key){
    const canvas=new Surface(w,h)
    fn(canvas.getContext('2d'))
    last={key:k,canvas}
  }
  c.drawImage(last.canvas,0,0)
}

function seat(c){
  const {fill,grad,stroke,cut}=pen(c),R=random(771)
  const back='M0 0H311Q418 61 446 163C472 255 441 321 452 402C472 558 568 712 496 1000H0Z'
  fill(grad(197,302,460,258,ink,coal,blue,lead),back)
  cut(back,()=>{
    stroke(fog,4,'M332 0Q437 80 432 220C410 489 534 627 489 1000')
    stroke(ink,16,'M300 0Q412 80 399 229C378 464 503 627 445 1000')
    stroke(blue,6,'M294 0Q409 80 393 229C370 464 497 627 439 1000')
    c.setLineDash([9,11])
    stroke(fog,2,'M305 0Q416 80 405 229C386 464 511 627 451 1000')
    c.setLineDash([])
    for(let i=0;i<78;i++){
      let y=R()*1000
      stroke(ink,1+R()*4,`M${R()*450} ${y+100}q120 -50 211 -55t180 -45`)
    }
    fill('#03060aa8','M170 0Q301 50 310 240Q284 673 402 1000H0V0Z')
  })
  fill(ink,'M925 0L1031 0L1162 599Q1190 700 1500 662V1000H860L673 700Z')
  fill(blue,'M1025 0L1065 0L1179 601Q1201 665 1500 611V697Q1179 758 1158 606Z')
  stroke(fog,3,'M1078 0L1189 600Q1212 658 1500 597')
  stroke(lead,4,'M1020 0L1154 606Q1187 776 1500 713')
  fill(coal,'M1225 778Q1300 788 1500 754V880L1193 931Z')
  stroke(blue,3,'M1223 777Q1300 788 1500 753')
}
const face='M539 485C513 330 594 155 754 195C846 217 891 292 896 378C899 409 885 431 893 451C899 470 918 486 935 500Q947 511 936 520C927 528 908 529 905 539Q904 548 912 552Q920 559 909 566Q906 569 912 574C916 585 902 590 898 596C892 606 901 618 894 635C883 664 848 674 801 668Q754 665 729 698L717 778L521 759Z'
function girl(c){
  const {fill,grad,glow,stroke,oval,cut}=pen(c),R=random(111)
  fill(ink,'M398 673C338 637 303 492 317 366C324 141 451 44 651 60C782 70 865 157 884 323L700 584L647 743Q510 741 398 673')
  fill(glow(866,450,368,white,'#ccd8d7',fog,lead),face)
  cut(face,()=>{
    fill('#33465780','M551 180L930 206L906 394L887 374L883 402L869 379L862 413L801 396L815 429L716 392Q741 475 667 554Q710 628 824 664L806 698L701 752L454 714Z')
    fill(lead,'M682 578Q711 662 854 665L746 801L536 795L575 558Z')
    fill(blue,'M630 591Q740 668 810 669Q727 676 688 732L601 699Z')
    fill('#53677466','M911 532Q877 523 869 509Q882 539 907 545L919 526')
    fill('#5367744f','M895 413Q842 390 789 419Q863 408 891 451Z')
    fill('#ffffff9c','M882 404Q887 360 841 276L898 303L916 454Q916 478 941 503L925 511Q914 498 890 493Q898 492 916 495Q872 455 882 404')
    fill('#eaf3f37b','M911 600Q907 681 783 661Q867 655 879 619Q888 607 911 600')
    for(let i=0;i<99;i++){
      let x=621+R()*148,y=590+(x-621)*.54-R()*17
      stroke('#2333415c',.5+R(),`M${x} ${y}l${-9-R()*17} ${22+R()*31}`)
    }
    for(let i=0;i<42;i++){
      let x=680+R()*107,y=491+R()*27
      stroke('#53677494',.6+R(),`M${x} ${y}q-3 7 -${6+R()*12} ${9+R()*19}`)
    }
    for(let i=0;i<44;i++){
      let x=695+R()*196
      stroke('#23334180',.6+R()*1.3,`M${x} ${320+R()*59}l-13 ${14+R()*29}`)
    }
  })
  stroke(ink,4,face)
  fill(ink,'M759 408Q796 375 836 383Q853 386 859 395Q849 392 842 394Q821 386 759 408')
  stroke(blue,1.4,'M775 397Q825 372 850 390M834 390L851 398')
  fill(ink,'M750 442Q761 453 779 449Q826 463 856 435Q841 461 808 463Q776 463 762 454L772 454Q756 451 750 442')
  fill(ink,'M789 456Q765 459 755 454Q767 463 785 461L774 466Q792 464 802 460M800 460L792 467L810 461')
  stroke(blue,1.75,'M775 437Q814 451 850 431M799 471Q810 473 823 469')
  fill('#233341ba','M887 520Q880 514 873 515Q879 510 886 514L895 521Z')
  stroke(blue,1.25,'M868 508Q865 519 875 522')
  fill('#53677480','M877 584Q893 581 905 576L900 587Q892 593 877 584')
  stroke(white,3,'M891 578L903 574')
  fill(fog,'M667 474Q636 423 598 459Q566 489 600 536Q630 572 657 543')
  fill(blue,'M650 493C629 445 594 462 603 497Q608 469 626 483Q606 513 642 527Q624 514 643 497Z')
  stroke(white,2,'M589 489Q592 446 627 452')
  const bob='M387 692C288 516 261 287 385 149C477 49 620 28 732 78C836 124 881 200 909 319Q909 338 915 354L884 357L870 318L876 362L842 368L831 351L834 370L777 376Q756 339 742 304Q749 356 765 378L727 380L708 351L719 391L688 390Q706 475 722 552Q677 488 661 430Q646 471 681 533Q645 492 629 437Q633 462 638 471Q592 417 584 478Q580 520 629 556L669 700L612 714L588 668L601 717L529 722L517 700L520 722L436 711L416 668L424 705Z'
  fill(ink,bob)
  cut(bob,()=>{
    fill(coal,'M285 330Q413 10 694 69C525 83 457 218 434 330Q465 117 699 78Q520 146 495 308Q517 127 700 76Q659 128 620 269Q637 114 710 70Q759 163 770 254Q788 159 710 74Q831 118 868 332Q875 98 683 16H328Z')
    fill(blue,'M364 214Q405 105 557 71Q473 91 410 183L459 144L416 207Q459 129 572 93Q477 149 449 203L477 181L460 220Q540 134 578 139L523 201Q613 99 668 86Q435 221 421 527Q390 403 422 291L395 340Q409 260 437 224Q350 339 382 552Q322 421 387 277L337 373L351 268Z')
    fill(blue,'M685 66Q859 96 912 325L888 272L900 346L859 240L857 269L820 192L831 245Q794 127 685 66')
    for(let i=0;i<172;i++){
      let x=300+R()*420,y=353+R()*433,curv=65+R()*85
      let d=`M${x} ${y}Q${x-curv} ${y-390} ${612+R()*85} ${61+R()*25}`
      stroke(i%4?ink:blue,.6+R()*(i%4?5:1.7),d)
    }
    for(let i=0;i<91;i++){
      let x=660+R()*295
      stroke(i%5?ink:lead,.55+R()*(i%5?6:1.45),`M${x} ${377+R()*30}Q${x-51} 115 ${660+R()*34} 65`)
    }
    for(let i=0;i<65;i++){
      let x=372+R()*199
      stroke(i%3?lead:fog,.5+R()*2,`M${x} ${204+R()*43}q${6+R()*11} -26 ${25+R()*32} ${-40-R()*34}`)
    }
    fill('#03060a9e','M291 309Q472 233 559 302L585 241L723 317L861 349L918 374V767H287Z')
  })
  stroke(lead,2.4,'M305 446Q258 125 551 62M681 64Q860 113 907 322M615 348Q650 473 697 513')
  stroke(ink,2.2,'M576 53C791 17 907 187 926 360M673 83Q753 125 797 390M547 60C439 57 312 179 290 292M549 221Q511 566 613 741M635 221Q652 453 734 546M656 264Q655 508 718 575')
  stroke(fog,1.5,'M693 69Q840 101 892 256M346 211Q384 114 519 71')
  fill('#9d864d','M250 1160C317 810 405 767 520 746L656 690L727 704Q798 793 873 1160Z')
  fill('#433d2a','M287 1000L353 853Q486 719 627 768L545 794L513 810Q640 809 692 852Q501 801 440 1000')
  fill('#675734','M699 743L744 811L779 941Q754 884 685 851L747 870L658 790Z')
  const rib='M417 778Q616 741 658 664Q689 643 717 665Q719 694 749 725Q660 815 502 822Z'
  fill('#ab914e',rib)
  cut(rib,()=>{
    for(let i=0;i<48;i++){
      let x=450+i*6.5,y=794-.0018*(x-450)**2
      stroke('#4f412b',2+R()*2,`M${x} ${y}q9 52 54 98`)
      stroke('#dbc182',1.6,`M${x+3} ${y}q9 52 54 98`)
    }
  })
  stroke(ink,5,rib)
  for(let i=0;i<36;i++){
    let x=393+R()*365
    stroke('#03060a5e',1+R()*2,`M${x} 997l${R()*37} -${32+R()*125}`)
  }
}
function asleep(c,t){
  const {fill,grad,oval,pool,cut,stroke}=pen(c)
  c.fillStyle=grad(0,0,0,803,ink,blue,lead,coal);c.fillRect(0,0,1500,1000)
  for(let i=0;i<10;i++){
    let x=1550-cycle(882*i+t*(152+i*24),1300),y=390+92*sin(i*12)
    pool(x,y,126,'#eaf3f32e')
    oval('#eaf3f337',x,y,18+i*2,12+i*2)
  }
  seat(c)
  let b=sin(t*1.87+.38)+.14*sin(3.74*t+.7)
  c.translate(740+3*b+3*sin(t*2.5),452-7*b+1.4*sin(9*t));c.rotate(-.405+.016*b+.011*sin(t*1.27));c.translate(-740,-450)
  plate(c,4,girl,1100,1160)
  let smile=sin(1.21*t-.35)*4-2*sin(1.87*t+.38)
  fill(ink,`M914 562Q876 569 852 ${555+smile}q-4 -3 -2 -6q-6 4 -4 11l3 -3Q874 573 907 569Z`)
  stroke('#536774aa',1.3,`M840 ${552+smile}q-3 2 -1 8`)
  let drift=5*sin(4*t)+2*sin(t*9)
  stroke(ink,2,`M636 298Q661 487 ${718+drift} ${582+drift}M655 248Q710 417 ${757+drift} 405`)
  stroke(blue,2,`M342 341Q293 581 ${437+drift} 728M411 417Q430 680 ${495+2*drift} 737`)
  let y=472+350*sin(1.21*t-.35)+115*sin(t*2.42)
  cut(face,()=>{
    c.clip(new Path2D('M679 381L909 336L956 487L919 637L767 695L671 719L626 547Q565 510 596 463Q614 444 648 470L703 525Q682 457 679 381'))
    let g=grad(785,y-137,855,y+137,'#0b111a75','#0b111a6f','#03060a00','#03060a00','#0b111a58','#0b111a79')
    c.fillStyle=g;c.fillRect(495,120,490,692)
    c.globalCompositeOperation='screen'
    fill(grad(785,y-97,855,y+97,'#eaf3f300','#eaf3f30a','#eaf3f338','#eaf3f300'),face)
  })
  c.translate(-2*b,-11*b);c.rotate(.003*b)
  fill(grad(471,809,699,1016,'#af9454','#86703d','#52472d','#26231e'),'M273 1250C296 1067 335 824 450 793Q615 738 716 1033L799 1260Z')
  fill('#393225','M305 1160Q329 905 457 816Q393 921 413 986L536 872Q457 980 446 1034L538 963L434 1160Z')
  stroke('#e0c483',3,'M371 856Q442 745 557 799')
  for(let i=0;i<19;i++){
    let x=454+i*9
    stroke('#4e402b9a',1.7,`M${x} ${833+.004*(x-530)**2+13*sin(i*8)}q-26 69 -83 118`)
  }
}

const glass='M328 293Q724 280 1164 290Q1200 291 1202 322L1190 547Q1187 580 1150 581L334 574Q303 574 301 541L296 329Q296 296 328 293'
function features(c){
  const {fill,stroke,grad,cut}=pen(c),R=random(182)
  c.fillStyle=ink;c.fillRect(0,0,1500,800)
  fill(grad(429,320,1028,371,blue,fog,'#d2dcdb',fog,lead),'M382 235L411 498L476 570L501 725L983 741L1056 554L1100 220Z')
  fill(lead,'M536 168Q441 378 537 437Q520 465 558 485L623 506L539 518L481 626L409 422L453 177Z')
  fill('#536774be','M481 346L655 353Q717 375 743 426L730 452L701 480Q701 467 690 466Q599 490 530 441L500 386Z')
  fill(blue,'M815 387L948 337L1043 294L1018 459Q976 513 924 510Q962 497 963 473L923 485L809 454L799 438L816 410L779 428Z')
  fill('#c5cdcb','M813 473L851 510Q901 521 930 516L874 533L815 520L839 552L811 537Z')
  fill(blue,'M808 419Q777 456 810 535L836 575L799 645L794 555L772 452Z')
  fill(white,'M721 393Q738 416 767 407L755 441L769 510L777 547L749 527L730 558L747 493L740 425Z')
  fill('#53677487','M728 432L714 494L684 537L715 487Z')
  fill(ink,'M334 211L361 623L522 694L508 607L459 530L500 557Q448 475 490 381L504 437L516 349L575 258L616 203Z')
  fill(ink,'M1065 672L983 657Q1034 557 1023 446L1004 475L1001 356Q949 287 942 214L1176 198L1196 662Z')
  fill(ink,'M516 190Q616 304 853 304L793 287Q900 326 962 301L918 282L1012 339L1026 186Z')
  for(let i=0;i<48;i++){
    let x=429+R()*146,y=273+R()*96
    stroke(i%5?ink:lead,.8+2*R(),`M${x} ${y-99}q-75 122 -51 ${143+R()*64}`)
  }
  for(let i=0;i<24;i++){
    let x=863+R()*141
    stroke(i%4?ink:blue,.9+R()*3,`M${x-127} ${186+R()*72}q74 44 191 ${52+R()*56}`)
  }
  for(let i=0;i<91;i++){
    let x=825+R()*199,y=492-(x-873)*.17+R()*48
    stroke('#2333417a',.45+R()*1.25,`M${x} ${y}l${-7-R()*23} ${20+R()*37}`)
  }
  for(let i=0;i<45;i++){
    let x=780+R()*24,y=427+R()*133
    stroke(blue,.3+R()*.95,`M${x} ${y}l${6+R()*9} ${6+R()*16}`)
  }
  for(let i=0;i<89;i++){
    let x=489+R()*143,y=494+R()*44
    stroke('#23334177',.5+R(),`M${x} ${y}l-21 ${13+R()*26}`)
  }
  stroke(ink,2.1,'M725 401L734 419L720 485M775 490Q768 416 796 392M783 382L773 404M806 556L794 518M516 349Q501 391 515 421')
  stroke(lead,1.25,'M645 309Q719 293 803 310M703 340Q741 332 828 345M738 402L717 364M708 442L682 494')
}
function eye(c,side,op,look,dx,brow,t){
  const {fill,stroke,oval,cut,grad}=pen(c)
  c.save();c.translate(750+side*126,436+side*1.2);c.scale(side,1)
  c.save()
  c.translate(0,brow)
  fill(ink,'M-89 -29Q-88 -48 -68 -56Q-3 -87 46 -81Q87 -77 122 -45Q73 -65 50 -60Q24 -59 -41 -36Q-69 -26 -89 -29')
  const R=random(6+side)
  for(let i=0;i<30;i++){
    let x=R()*168-82,y=-71+.0029*(x-26)**2+R()*15
    stroke(i%6?ink:blue,.7+R()*2.3,`M${x} ${y}q18 ${.14*x-8} ${23+R()*19} ${x*.14-5}`)
  }
  c.restore()
  let h=15-41*op, H=17-49*op, edge=13-15*op
  let top=`M-72 13C-44 ${h+5} -7 ${H} 20 ${h+4}Q56 ${h+5} 84 ${edge-4}`
  let shape=top+'Q1 37 -64 11L-72 13'
  if(op>.09)fill(grad(0,-23,0,19,lead,fog,white),shape)
  if(op>.09)cut(shape,()=>{
    let x=side*dx-6,y=1+look
    oval(ink,x,y,27.3,30)
    oval(blue,x,y+4,23.3,23)
    oval(ink,x,y-2,19,21)
    fill('#0b111a95',`M-92 -44H93V${edge}Q17 ${H+11} -81 17Z`)
    for(let i=0;i<11;i++){
      let a=i*.22+.48
      stroke(lead,.9,`M${x+20*cos(a)} ${y+22*sin(a)}l${5*cos(a)} ${5*sin(a)}`)
    }
    oval(white,x+side*(10+2*sin(t*5)),y-6,5,3,-.4*side)
    oval(fog,x-side*9,y-3,1.6)
  })
  fill(ink,top+`Q94 ${edge-7} 103 ${edge-4}L79 ${edge+1}Q54 ${h+8} 11 ${h+9}Q-33 ${h+3} -72 15`)
  stroke(ink,2.8,top)
  fill(ink,`M-68 11Q11 33 88 ${edge-4}Q32 25 2 21Q-28 22 -68 11`)
  stroke(ink,1.45,`M-68 ${3-op*13}Q-11 ${h-26} 44 ${h-4}L78 ${edge-11}M-58 26Q18 46 62 15M71 14L99 18M-75 21L-56 12`)
  stroke(white,1.85,`M-52 20Q-9 29 11 22`)
  for(let i=0;i<21;i++){
    let x=R()*129-56
    stroke(ink,.6+R()*.9,`M${x} ${29-.003*x*x+R()*6}l${6+R()*10} ${4+R()*3}`)
  }
  c.restore()
}
function road(c,t){
  const {fill,grad,oval,pool,stroke}=pen(c),R=random(1009)
  c.fillStyle=grad(0,158,0,873,ink,blue,lead,coal,ink);c.fillRect(0,0,1500,1000)
  for(const s of [-1,1]){
    c.save();c.translate(750,661);c.scale(s,1)
    for(let j=0;j<11;j++){
      let k=cycle(.65*t+j*.36+.1*s,3.96),z=pow(2.72,k),x=27*z
      fill(j%2?coal:ink,`M${x} ${-z*(5+R()*6)}L${x*2} ${-z*19}V${3*z}L${x} ${1.7*z}Z`)
      if(j%3)stroke(blue,z*.8,`M${x} ${-z*8}l${z*12} ${-z*3}`)
    }
    for(let i=0;i<18;i++){
      let k=cycle(.62*t+i*.221+.24*s,3.98),z=pow(2.72,k),x=(17+R()*9)*z,y=(-1-R()*14)*z
      let r=(1+R()*1.13)*z
      pool(x,y,r*3.5,i%4?'#ccdfe677':'#f4ca7470')
      oval(i%4?'#eaf3f398':'#e8cba277',x,y,r*1.1,r)
      oval('#ffffff5d',x,y,r*.81,r*.7)
      if(i%3===1)stroke('#99aab246',r*.27,`M${x} ${1.8*z}l${x*.21} ${z*1.1}`)
    }
    for(let i=0;i<7;i++){
      let k=cycle(t*.92+i*.7,4.9),z=pow(2.72,k)
      stroke('#99aab28f',z*.31,`M${10*z} ${3*z}l${6*z} ${1.8*z}`)
    }
    c.restore()
  }
  fill(ink,'M0 922Q425 844 751 868Q1179 857 1500 889V1000H0ZM0 0H1500V114Q792 63 0 151Z')
  stroke(lead,2,'M0 915Q427 836 751 860Q1179 849 1500 881')
}
function mirror(c,t){
  const {fill,stroke,cut,grad,pool}=pen(c)
  road(c,t)
  c.translate(750+4*sin(t*2.6),433+4*sin(3.27*t)+1.6*sin(t*15))
  c.rotate(-.044+.005*sin(t*5.4));c.translate(-750,-433)
  fill(ink,'M820 -110L829 104Q828 135 783 177L701 239L693 291H797L794 240L880 157Q895 146 894 115L896 -110Z')
  stroke(lead,4,'M841 97Q848 126 798 182L723 244L717 277')
  const frame='M304 249Q731 230 1176 245Q1248 246 1244 306L1229 566Q1227 627 1163 627L826 623L808 650L691 648L670 623L315 615Q256 614 255 562L251 310Q249 253 304 249'
  fill(ink,frame);stroke(lead,3.4,frame)
  fill(blue,'M252 348L254 300Q256 254 311 251Q749 235 1176 249Q1236 253 1237 294L1181 268Q524 265 301 278Q267 281 252 348')
  stroke('#99aab29c',2.5,'M274 321Q269 278 333 277Q695 265 1121 272M306 595L1174 605M699 625H803')
  let p=cycle(t+.95,5.83)
  const smooth=x=>.5+.5*Math.tanh(x)
  let glance=smooth((p-1.65)*13)-smooth((p-4.61)*13)
  let blink=Math.max(Math.exp(-(((p-1.56)*12)**2)),Math.exp(-(((p-4.66)*11)**2)))
  cut(glass,()=>{
    c.save()
    c.translate(-15+14*glance+5*sin(t*2.3),10-13*glance+4*sin(3.2*t))
    c.translate(750,435);c.rotate(.02*sin(t*2)-.026*glance);c.translate(-750,-435)
    plate(c,5,features,1280,720)
    for(const s of [-1,1]){
      eye(c,s,(.71+.23*glance+.04*sin(t*4.5))*(1-blink),9-13*glance+.9*sin(t*5),-13+22*glance+2*sin(t*4),-glance*(8+4*s)+3*sin(t*2)+4*blink,t)
    }
    c.restore()
    let x=355+cycle(267*t,1030)
    c.fillStyle=grad(x-388,452,x+136,371,'#03060a8f','#03060a65','#03060a00','#03060a0a','#03060a77')
    c.fillRect(256,249,1000,372)
    fill('#eaf3f315',`M${x+31} 270L${x+70} 270L${x-47} 618H${x-117}Z`)
    fill('#03060a44','M271 370L340 318L1175 307L1225 364V256H243Z')
    stroke('#ffffff6b',3,'M334 566L1166 570L1195 304')
  })
  stroke(fog,3,glass)
  pool(1189,300,119,'#eaf3f321')
}
function firmament(c){
  const {fill,stroke,oval,grad,glow}=pen(c),R=random(782)
  c.fillStyle=glow(1155,976,980,'#aec0c4','#596e79','#253845','#101b29',coal)
  c.fillRect(0,0,1700,1200)
  for(let j=0;j<6;j++){
    let y=100+R()*800,x=R()*1700
    c.save();c.translate(x,y);c.rotate(-.42);c.scale(1,.19)
    c.fillStyle=glow(0,0,660,'#99aab225','#53677400')
    c.fillRect(-660,-660,1320,1320)
    for(let i=0;i<65;i++){
      let a=R()*930-465,b=R()*450-190
      stroke(i%3?'#53677419':'#99aab217',1+R()*6,`M${a} ${b}q${178+R()*120} ${-60+R()*120} ${176+R()*394} -4`)
    }
    c.restore()
  }
  for(let i=0;i<1340;i++){
    let x=R()*1700,y=R()*1031,f=R()
    oval(f>.89?white:f>.68?fog:lead,x,y,.35+f*f,.3+f)
    if(f>.984){
      stroke(fog,.85,`M${x-5} ${y}h10M${x} ${y-5}v10`)
      oval(white,x,y,1.95)
    }
  }
}
function trails(c,t){
  const {stroke,fill,grad,pool,oval}=pen(c),R=random(722)
  c.save()
  c.translate(1320,1450)
  c.rotate(-.018*t)
  for(let i=0;i<351;i++){
    let r=703+R()*1500,a=3.26+R()*2.63,v=.01+R()*.15
    let x=cos(a)*r,y=sin(a)*r
    c.beginPath()
    c.arc(0,0,r,a,a+v)
    c.strokeStyle=i%6?'#99aab252':'#eaf3f3a0';c.lineWidth=.35+R()*1.08;c.stroke()
    if(i%4===0)oval(white,x,y,1.5+sin(i+t*4)*.6)
  }
  c.restore()
  for(let i=0;i<2;i++){
    let f=cycle(t-.45-2.4*i,5.3)/1.53
    if(f>=1)continue
    let s=i?1:-1,x=750+s*(f-.51)*974,y=127+404*f-58*sin(f*PI)+i*42
    c.save();c.translate(x,y);c.rotate(s*(.36+f*.25));c.scale(s,1)
    c.globalAlpha=pow(sin(PI*f),.7)
    fill(grad(-570,0,2,0,'#99aab200','#99aab247','#eaf3f3e6',white),'M-590 33Q-239 0 0 -3L3 0L0 3Q-239 7 -590 33')
    stroke(white,1.2,'M-241 8Q-83 1 2 0')
    pool(0,0,56,'#eaf3f395');pool(0,0,20,'#ffffffb4')
    fill(white,'M-37 0L-3 -2L1 -19L3 -2L15 0L2 2L1 20L-2 3Z')
    for(let j=0;j<27;j++)oval(fog,-R()*200,R()*16-7,.5+R())
    c.restore()
  }
}
function houses(c){
  const {fill,stroke,grad,oval}=pen(c)
  for(let row=0;row<2;row++){
    c.save()
    c.beginPath();c.rect(0,1200+540*row,2552,540);c.clip()
    for(let i=-1;i<=4;i++){
      let j=cycle(i,4),R=random(112283+j*63123+638*row)
      c.save()
      c.translate(i*638,1200+540*row+258+90*R())
      c.scale(1,.67+R()*.42)
      let dark=row?ink:blue,mid=row?blue:lead
      fill(dark,'M-80 60L312 -101L681 -7L707 547L-80 542Z')
      if(j%2){
        stroke(dark,5,'M232 -71V-226M134 -181L342 -201M123 -201L163 -154M163 -207L195 -161M196 -211L225 -167M224 -214L247 -169M258 -216L279 -174M294 -214L312 -186')
        stroke(dark,1.8,'M229 -162L133 -39M235 -153L317 -81')
      }
      fill(mid,'M-128 28Q42 20 198 -122L503 -171Q576 -89 748 -62L364 27L146 -54L-128 55Z')
      fill(dark,'M-116 46Q72 3 199 -113Q279 -39 418 2L745 -57L719 -32L393 32Q294 7 198 -83Q76 18 -116 76Z')
      stroke(fog,2,'M-132 24Q-6 22 199 -125L504 -176Q586 -90 740 -65')
      stroke(dark,11,'M191 -125L504 -176')
      for(let k=0;k<19;k++){
        let x=205+k*16.6,y=-125-k*2.69
        stroke(dark,4+R()*5,`M${x} ${y}q64 88 210 119`)
        stroke(mid,1.6,`M${x} ${y-4}q86 105 206 117`)
        oval(dark,x+209,y+119,8,7)
      }
      if(row){
        fill(grad(414,44,423,188,coal,mid,blue),'M447 54L606 18L608 134L447 165Z')
        for(let k=0;k<8;k++)stroke(ink,5,`M${448+k*22} ${51-k*5}v128`)
        stroke(ink,7,'M429 99L656 51')
        stroke(blue,3,'M373 68L373 317M391 67V312M27 146L167 85')
      }
      c.restore()
    }
    c.restore()
  }
}
function skyPlate(c){
  c.save()
  c.beginPath();c.rect(0,0,1700,1200);c.clip()
  firmament(c)
  c.restore()
  houses(c)
}
function lamp(c,x,y,k,t){
  const {stroke,fill,grad,oval,pool}=pen(c)
  c.save();c.translate(x,y);c.scale(k,k);c.rotate(-.14)
  fill(ink,'M271 -149L299 -149L394 1169L311 1164Z')
  stroke(lead,3,'M272 -146L313 1004M280 73L295 381')
  stroke(ink,19,'M172 -121H397M217 -59H362')
  stroke(lead,2,'M181 -125H393M217 -63H360')
  for(let i=0;i<4;i++){
    let a=182+i*67
    stroke(ink,8,`M${a} -120v-36`)
    for(let j=0;j<3;j++)oval(ink,a,-134-j*6,10-j,3)
    stroke(lead,1.5,`M${a-6} -147h11`)
  }
  fill(ink,'M300 90L374 96L382 244L306 253Z')
  stroke(lead,4,'M303 96L376 101M315 227L379 225M283 180L376 176')
  stroke(ink,6,'M280 99C197 -77 429 -77 358 110Q336 175 327 81Q315 42 341 -66M214 -75L288 32L357 -57M223 -76V-106M353 -52V-92')
  for(let i=0;i<8;i++)stroke(coal,5,`M${306+i*9} 116v91`)
  stroke(ink,16,'M286 2L62 -78Q3 -100 0 -20')
  stroke(lead,3,'M282 -6L60 -85Q9 -105 0 -42')
  stroke(ink,7,'M289 68L88 -69M235 -21L279 42')
  fill(ink,'M-23 -55Q-6 -62 21 -55L27 -35Q47 -33 60 -15L91 -3L92 8H-93L-95 -4Q-44 -13 -41 -33L-24 -37Z')
  stroke(lead,3,'M-79 -7L-41 -22L-36 -31L8 -38M-17 -55L16 -54')
  let b=1+.035*sin(30*t)+.039*sin(13*t)
  pool(0,20,325*b,'#eaf3f35c');pool(0,18,142*b,'#eaf3f3bd')
  fill(grad(0,1,0,328,'#eaf3f336','#eaf3f313','#eaf3f300'),'M-74 6L-323 339H305L76 6Z')
  fill(white,'M-64 7Q-45 53 25 36Q56 30 64 7Z')
  oval('#ffffff',0,6,88,10)
  stroke('#ffffffc6',2.1,'M-216 6H200')
  stroke('#eaf3f380',1.3,'M-93 14H144')
  c.restore()
}
function sky(c,t){
  const {fill,stroke,grad}=pen(c)
  if(last?.key!==6){
    const canvas=new Surface(2552,2280)
    skyPlate(canvas.getContext('2d'))
    last={key:6,canvas}
  }
  c.drawImage(last.canvas,t*6,54-7*sin(1.5*t),1500,1000,0,0,1500,1000)
  trails(c,t)
  for(let row=0;row<2;row++){
    let x=cycle(t*(119+153*row),2552),y=379+111*row
    c.drawImage(last.canvas,0,1200+540*row,2552,540,-x,y,2552,540)
    if(x>1052)c.drawImage(last.canvas,0,1200+540*row,2552,540,2552-x,y,2552,540)
  }
  let a=cycle(.242*t-.159,1)
  a-=.085*sin(a*2*PI)
  let poles=[]
  for(let i=-1;i<=2;i++){
    let f=i-a,x=704+1203*f,k=1.15-.24*f,y=416+102*f+81*f*f
    poles.push({x,y,k})
  }
  for(let i=0;i<3;i++){
    let p=poles[i],q=poles[i+1]
    for(let j=0;j<7;j++){
      let dx=[159,225,358,288,226,321,303][j],dy=[-178,-188,-205,-97,-93,-99,89][j]
      let x=p.x+p.k*dx,y=p.y+p.k*dy,X=q.x+q.k*dx,Y=q.y+q.k*dy
      let d=`M${x} ${y}Q${(x+X)/2} ${(y+Y)/2+110+31*j+12*sin(j+2*t)} ${X} ${Y}`
      stroke(ink,j<3?3:5,d)
      if(j===5)stroke(lead,1,d)
    }
  }
  for(let p of poles)if(p.x>-650&&p.x<1700)lamp(c,p.x,p.y,p.k,t)
  for(let i=0;i<5;i++){
    let y=402+i*18+92*sin(2.5*t+.06*i)
    stroke(ink,i===2?8:3,`M-60 ${y+360}Q${435+167*sin(t*2)} ${y+345} 1570 ${y-230}`)
  }
  c.translate(0,4*sin(6.5*t))
  fill(ink,'M-1 -10H1502V149Q1320 23 1160 22L373 31Q169 37 -3 390ZM-5 757Q276 1064 1476 878L1504 757V1010H-5Z')
  stroke(blue,6,'M-12 427Q178 62 368 41L1107 28Q1353 21 1516 168M-18 728Q226 1031 1493 854')
  fill(grad(0,746,0,991,'#03060a00',ink),'M0 747H1500V1010H0Z')
}

export function paint(ctx,id,t){
  if(id===4)asleep(ctx,t)
  if(id===5)mirror(ctx,t)
  if(id===6)sky(ctx,t)
}
