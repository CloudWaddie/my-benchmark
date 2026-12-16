import {Surface} from '../surface.js'
const ink='#03060a', night='#0b111a', coal='#14202b', slate='#233341', steel='#536774', mist='#99aab2', silk='#c6d3d6', paper='#eaf3f3', gold='#ab914e', red='#9c252b'
const {sin,cos,PI,exp,sqrt,pow}=Math, turn=2*PI
let c, seed, cached
paint.release=()=>{cached=null}
const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const mod=n=>n-Math.floor(n)
function shape(f,d,s,w=1){
  const p=new Path2D(d)
  if(f){c.fillStyle=f;c.fill(p)}
  if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke(p)}
}
function line(s,d,w){shape(null,d,s,w)}
function rect(f,x,y,w,h){c.fillStyle=f;c.fillRect(x,y,w,h)}
function oval(f,x,y,a,b=a,r=0){c.fillStyle=f;c.beginPath();c.ellipse(x,y,a,b,r,0,turn);c.fill()}
function ring(s,x,y,a,b,w){c.strokeStyle=s;c.lineWidth=w;c.beginPath();c.ellipse(x,y,a,b,0,0,turn);c.stroke()}
function at(x,y,r=0,sx=1,sy=sx){c.save();c.translate(x,y);c.rotate(r);c.scale(sx,sy)}
function pivot(x,y,r){at(x,y,r);c.translate(-x,-y)}
function done(){c.restore()}
function stops(g,colors){colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
function rad(x,y,r,...colors){return stops(c.createRadialGradient(x,y,0,x,y,r),colors)}
function wash(y,h,...colors){return stops(c.createLinearGradient(0,y,0,h),colors)}
function glow(x,y,r,col='#eaf3f3'){oval(rad(x,y,r,col+'cc',col+'30',col+'00'),x,y,r)}
function dots(f,n,fn){
  c.fillStyle=f;c.beginPath()
  for(let i=0;i<n;i++)fn(i)
  c.fill()
}
function dot(x,y,r){c.moveTo(x+r,y);c.arc(x,y,r,0,turn)}
function foundation(id,fn){
  if(!cached||cached.id!==id){
    const canvas=new Surface(1500,1000), dst=c
    const start=seed
    c=canvas.getContext('2d');fn();c=dst;cached={id,canvas};seed=start
  }
  c.drawImage(cached.canvas,0,0)
}

function whirl(){
  rect(rad(771,396,644,paper,paper,mist,slate,ink),0,0,1500,1000)
  at(753,442,-.27,1,.78)
  for(let i=0;i<145;i++){
    let r=125+570*rand(),a=rand()*turn,len=.08+rand()*.86
    c.beginPath();c.arc(0,0,r,a,a+len)
    c.lineWidth=rand()**3*20+.6;c.strokeStyle=i%3?'#ecffff35':'#00122235';c.stroke()
  }
  for(let i=0;i<40;i++){
    let r=190+rand()*550,a=rand()*turn
    dots([paper+'cc',ink+'7d',steel+'ac',paper+'7e'][i%4],390,()=>{
      let u=rand(),v=a+u*1.6,b=r+(rand()-.5)*(rand()*124)
      dot(b*cos(v),b*sin(v),.4+rand()**3*5*(1-u))
    })
  }
  done()
  for(let i=0;i<400;i++){
    let x=rand()*1500,y=rand()*1000
    if(Math.hypot(x-750,y-370)>300)oval(i%3?mist:paper,x,y,.35+rand()*3)
  }
}
function orbit(t,front){
  at(736,front?560:417,-.24+.12*sin(1.6*t),1,front?.34:.6)
  for(let j=0;j<16;j++){
    const r=270+j*26+15*cos(t*2+j),a=2.78*t+j*2.4, k=front?1:-1
    dots([paper,mist+'cb',silk+'aa',paper+'a6'][j%4],40,i=>{
      let v=a-i*.019, y=r*sin(v), w=(1-i/45)
      if(y*k<0)return
      dot((r+rand()*16)*cos(v),y+rand()*26,(.5+rand()**2*6)*w)
    })
    if(k*sin(a)>.25){
      at(r*cos(a),r*sin(a),a)
      shape(j%4?paper:ink,'M-6 0L-3 -34L6 -8L2 17Z')
      done()
    }
  }
  done()
}
function dad(t){
  pivot(646,409,-.11+.095*sin(t*2.15+.5))
  shape(ink,'M601 446Q613 408 596 373Q562 337 575 294C582 248 669 242 698 291Q712 307 707 327L715 338L710 342Q715 353 728 361Q734 369 717 371L717 380L710 383L714 388Q710 391 709 396Q707 419 691 416L670 411L670 475Z',paper,2)
  shape(ink,'M610 391Q582 381 578 353L566 367L569 345Q557 340 548 311L561 323Q544 289 575 262L550 276Q580 244 612 239Q634 227 658 235L643 229Q708 236 723 278Q725 299 703 311Q703 296 678 283L690 303Q660 290 645 302Q625 312 628 347L609 330L597 343Z')
  shape(slate,'M560 300Q579 251 637 247L594 263L639 252Q605 263 586 293L592 275ZM631 242Q680 230 710 276L674 252L691 272Z')
  shape(steel,'M700 307Q687 295 675 294Q661 324 637 330L640 357L612 330Q585 329 606 362L620 367L633 387L603 365L618 385L615 409L658 442L665 412Q641 400 634 382Q680 423 701 407Q707 405 706 394Q690 395 680 379L712 375L711 368L722 365L708 345L691 347L682 337L705 340L699 331L675 325L702 324Z')
  shape(mist,'M701 308L702 322L674 325L690 310L674 307L680 301ZM674 350L705 346L722 365L708 364L694 359L707 369L680 373L689 366L675 371L654 359ZM701 407Q668 410 642 382L677 395L705 397Z')
  shape(paper,'M676 338Q689 327 704 339Q688 332 676 338M688 382L714 378Q704 390 688 382M710 351L726 365L716 365Z')
  line(ink,'M675 340Q685 329 702 339M602 349Q600 334 616 352L611 357L618 360',3)
  for(let i=0;i<12;i++)line(slate,`M${639+i*3} ${365+i*2}l10 -6`,1)
  line(mist,'M571 284Q591 252 624 246M637 242Q679 234 712 272M555 298Q553 317 568 326M589 367L600 380',2)
  done()
  shape(ink,'M557 463L597 420L626 426L672 458L675 432Q720 484 758 582L890 1360L343 1342L500 681Q487 491 557 463Z')
  shape(silk,'M477 866L505 740L520 604Q494 490 554 464L591 441L611 447L602 423L669 462L681 442Q714 485 722 556L745 676L774 738L747 727L787 833L647 806Z',ink,4)
  shape(steel,'M477 855L523 594L590 501L612 486L596 472L621 477L629 496L665 474L718 687L746 722L686 697L734 772L676 734L724 787L598 740L610 755L542 745Z')
  shape(coal,'M518 714L575 606L638 590L657 666L715 717L624 681L656 713ZM520 776L559 726L621 778L566 751Z')
  shape(paper,'M564 462L597 459L582 435L602 410L672 462L649 491L609 447L617 473ZM671 464L676 430L702 480L683 470L687 504Z',ink,3)
  line(ink,'M672 470L700 570M556 475L595 467L644 525',2)
  oval(ink,689,501,3)
}
function girl(t){
  const wave=sin(t*3.25)
  shape(ink,'M889 472Q990 445 1050 491L1082 548L1023 591L904 540Z')
  for(let j=0;j<2;j++){
    at(993,520+j*50,-.12+(.19*wave+.24)*(j?1:-1))
    shape(j?mist:steel,'M-10 -32L129 -19Q161 -19 182 -51L205 -65L226 -30Q202 -25 175 -4Q154 23 119 23L0 23Z',ink,3)
    shape(silk,'M144 -22L186 -55L212 -45L191 -15L161 8Z',ink,3)
    shape(ink,'M187 -56L190 -69Q213 -81 215 -57L222 -35L255 -11Q263 5 251 9Q227 10 206 -3L194 -27L208 -27L213 -42Z',mist,2)
    line(mist,'M214 -22Q232 -3 250 -2',3)
    done()
  }
  shape(ink,`M932 447Q1038 427 1077 ${434+wave*27}L1075 467L1082 462Q1075 505 1108 552L1089 556L1095 568L1027 579L1012 593Q941 582 908 520Z`)
  shape(slate,'M946 476L1057 457L986 486L1065 483L968 508L1088 534L1021 536L1079 562L973 549L1031 572L929 539Z')
  pivot(866,353,.09+.13*sin(3.25*t+.4))
  shape(ink,`M807 293Q779 264 795 226Q814 178 881 191C965 203 926 281 1000 ${284+23*wave}L980 ${292+19*wave}L993 307Q975 323 930 310L944 319L906 324L883 346L824 317Z`,silk,3)
  shape(mist,'M817 239Q813 252 808 263L797 272L801 278L795 286L797 296Q787 331 824 333L844 334L846 366L891 349L872 308Q904 259 862 233Z',ink,3)
  shape(paper,'M821 245L814 263L799 272L807 277L801 282Q830 278 830 313L810 306L802 314Q804 337 839 323L848 304L844 312L855 291L850 255Z')
  shape(ink,'M789 240Q807 177 871 201Q934 226 904 304L882 333L868 287L862 298L850 247L836 251L831 236L830 251L793 245L802 236ZM815 275Q817 251 838 262Q823 259 815 275M799 283Q830 273 829 306Q818 318 805 304L799 296L814 296L819 286Z')
  shape(paper,'M801 284L821 279L820 287L803 290Z')
  shape(steel,'M809 301Q813 292 825 296L827 304Q821 309 809 301Z')
  shape(slate,'M807 217Q832 188 885 206L855 207Q889 211 906 237L875 222L880 230L853 215L835 217L839 210ZM881 245Q918 302 964 300L937 304L945 310L900 300L911 315Z')
  line(steel,'M815 260Q820 251 830 252M864 241Q869 262 866 274M910 227Q934 297 976 290',2)
  for(let i=0;i<6;i++)line(steel,`M${831+3*i} 275l-4 8`,1)
  done()
  shape(gold,'M830 358L880 326L913 335Q927 354 950 389L981 420L977 430L990 456L970 451L980 465L932 513L870 471L842 443L818 403Z',ink,5)
  shape('#584628','M839 372L890 343L875 361L913 356L881 379L921 377L939 406L925 394L948 453L977 455L925 491L855 434Z')
  shape(gold,'M868 358Q839 349 812 376L757 421L717 427L713 420L665 426L668 470L700 479L708 473Q739 485 796 462L868 416Q894 388 868 358Z',ink,5)
  shape('#dac681','M669 433L701 428L702 440L742 433L714 445L761 437L825 374L851 362L801 422L845 400L764 444L710 455L672 447Z')
  shape('#594423','M705 471L734 452L725 466L776 449L862 397L828 427L878 405L789 462L744 474Z')
  for(let i=0;i<7;i++)line('#55401f',`M${668+i*5} 432l6 35`,2)
  for(let i=0;i<12;i++)line('#71532d',`M${775+i*7} ${439-i*5}l7 6`,1.5)
}
function dance(t){
  foundation(13,whirl)
  orbit(t,false)
  const spin=sin(t*2.16),lift=sin(3.25*t)
  at(740+spin*57,575+lift*24,.074*spin-.04,.886+.096*cos(t*2.16),.945)
  c.translate(-760,-553)
  shape(ink,'M658 453L829 506L984 441L1019 472L942 552L664 594Z')
  dad(t)
  pivot(684,445,-.055+.113*lift)
  girl(t)
  pivot(628,566,-.037*lift)
  shape(mist,'M558 594Q571 683 644 672C732 662 806 591 898 519Q931 498 945 453L954 402Q943 393 938 413L928 439L924 389Q915 374 910 391L907 419L897 398Q881 380 884 403L889 427L869 406Q855 396 861 416L878 449L864 478Q847 496 802 510L666 563L635 530Z',ink,5)
  shape(steel,'M597 603L627 647L706 621L678 646L794 573L873 498L904 471L926 433L934 453L949 424L931 479L893 521L735 636L651 670L599 655Z')
  shape(paper,'M659 571L844 499L808 526L747 545L771 546L640 587ZM865 413L891 446L873 479L887 455L879 441ZM919 394L921 424L913 416Z')
  line(ink,'M885 428L900 453L892 466M907 417L911 447M865 479L877 482M668 566L650 594',2)
  for(let i=0;i<20;i++)line(slate,`M${608+i*4} ${633+15*sin(i*.17)}l10 -12`,1.4)
  done()
  done()
  shape(mist,'M670 429Q601 424 591 446L582 464Q580 471 591 468L602 453L593 471Q594 479 602 475L614 456L607 473Q608 481 617 474L628 458L623 468Q622 475 633 469L651 455L671 459Z',ink,3)
  shape(paper,'M517 571Q515 450 584 464C646 461 645 515 672 552L690 565L672 571L678 583L629 601L545 625L521 604Z',ink,5)
  shape(steel,'M519 586L532 513L551 487L539 523L553 516L546 572L595 533L578 563L639 549L571 590L667 571L549 616Z')
  line(ink,'M538 603Q591 581 656 569M582 469Q626 466 641 518',2)
  done()
  orbit(t,true)
}
function trainSky(){
  rect(wash(0,960,ink,slate,mist,paper,steel,ink,ink),0,0,1500,1000)
  for(let j=0;j<5;j++){
    dots([paper+'88',mist+'77',ink+'66',paper+'aa',ink+'77'][j],1600,()=>{
      const x=rand()*1500
      dot(x,410+sin(x*.003)*64+(rand()-.5)*rand()*490,rand()**3*4+.5)
    })
  }
}
function town(t){
  for(let j=0;j<3;j++){
    const off=(170+260*j)*t, w=83+29*j
    for(let i=0;i<1500/w+2;i++){
      const x=i*w-off%w,y=235+j*162+71*sin((i+Math.floor(off/w))*15+j*43)
      rect([mist,steel,coal][j],x,y,w+2,881)
      rect([mist,steel,coal][j],x+w*.24,y-26,w*.51,44)
      if(i%4===j)rect([mist,steel,coal][j],x+w*.57,y-102,3,110)
      for(let k=0;k<11;k++){
        if(sin(77*(k+i+Math.floor(off/w))+j)<-.1)continue
        rect(k%3?paper:slate,x+12+(k%3)*w*.27,y+12+24*(k/3|0),w*.19,5+j*3)
      }
    }
  }
  for(let i=0;i<4;i++){
    const x=1750-mod(.62*t+i*.25)*2200
    rect(night,x,0,22,804)
    line(coal,`M${x} 261q-275 104 -550 0M${x} 283q-275 144 -550 0`,4)
    rect(ink,x-38,270,101,9)
  }
  for(let i=0;i<7;i++){
    const x=1800-mod(t*.43+i*.227)*2100,y=445+105*sin(i*87)
    glow(x,y,i%2?70:93);rect(paper,x-3,y-3,80,7)
  }
  rect(slate,0,653,1500,22);rect(paper,0,655,1500,4)
  rect(night,0,712,1500,137)
  shape(ink,'M0 0H1500V1000H0ZM262 720L1484 699L1496 137Q1000 112 435 164Q390 186 262 720')
}
function headphones(t){
  const sway=sin(1.3*t), blink=exp(-((mod(t*.378+.31)-.5)**2)*1580)
  shape(ink,'M0 392Q338 249 465 463L594 826L1086 957L1088 1000H0Z')
  at(697,709,.019*sway);c.translate(-697,-709)
  shape(ink,'M357 990L439 805Q446 713 569 666L638 589L767 651L855 737L898 816L965 925L1000 1020Z')
  shape(mist,'M582 664L633 501L791 576L791 685L859 736L880 837L788 782Z')
  shape(coal,'M606 606L708 540L795 620L787 722L761 675L769 710L676 652L718 713Z')
  shape(slate,'M423 967L443 830Q453 740 556 721L729 824L598 796L661 860L618 845L683 944L580 836L637 969L541 870Z')
  shape(silk,'M522 697L564 655L604 631L685 690L852 834L891 887L841 860L705 782Z',ink,4)
  shape(night,'M486 714L583 631L664 681L854 840L662 743Z')
  line(paper,'M510 716L577 655L672 714L813 810M524 727L577 669L658 717L784 803',5)
  shape(paper,'M800 685L851 719L883 800L852 769Z')
  pivot(719,589,.037*sway+.028*sin(t*.76))
  c.translate(8*sway,10*sin(t*1.2))
  shape(ink,'M900 328Q924 411 909 481Q887 552 923 580L895 570L899 606L826 593L823 633L661 609L605 461Z')
  shape(mist,'M700 279Q833 181 908 288C947 343 923 390 921 415Q922 434 949 471C955 482 946 487 929 490L926 504L931 511L926 519L918 522L924 529L918 538L910 542Q904 552 905 566Q905 599 871 596L817 588Q771 592 757 648L622 548Z',ink,4)
  shape(silk,'M825 313L920 348L918 382L880 365L843 367L884 390L898 423L872 448L859 439L811 444L852 455L872 469L880 493L850 529L789 535L833 549L844 575L792 554L727 496Z')
  shape(paper,'M917 420L946 476L927 479L910 461L921 484L911 494L929 509L913 508L897 521L920 528L898 542L902 568Q900 602 859 588L819 572L866 579L882 546L877 505L868 462L850 457L892 430Z')
  shape(ink,'M840 384Q883 358 908 393Q882 375 840 384M897 517L916 515L929 511L922 519L912 518ZM905 483Q909 479 920 489Z')
  shape(steel,'M891 514Q909 500 924 505L930 510L906 513L896 520ZM912 533L924 529L917 538L898 538Z')
  at(889,423,-.05,1,1-.945*blink)
  shape(paper,'M-36 -12Q-1 -22 17 -7L12 8L-4 12Z')
  oval(ink,6+2*sin(t),-3,9,14);oval(paper,10,-5,2)
  done()
  shape(ink,`M838 416Q866 ${379+42*blink} 906 ${412+13*blink}L918 ${404+13*blink}L909 ${418+11*blink}Q875 ${397+27*blink} 838 416`)
  line(steel,`M862 437Q884 ${444-10*blink} 898 ${434-5*blink}M849 398Q878 379 901 398`,2)
  shape(ink,`M945 363Q932 372 901 366L892 322L889 369L845 369L827 335Q842 435 807 544L793 615L805 590L793 650L716 641L723 623L696 642L583 665L526 653L531 643L491 649L497 623L468 644Q485 529 475 418C454 72 839 83 920 263Q944 311 945 363Z`)
  shape(coal,'M501 563C447 274 575 173 710 183Q535 203 533 406L539 350L553 488L590 342L578 536L532 617L549 561L515 626ZM723 193Q883 214 925 321L875 266L892 313L854 267L858 294Q789 207 723 193M723 582L806 417L777 599L780 554L751 622Z')
  for(let i=0;i<33;i++){
    let x=i*5+627
    line(i%4?slate:steel,`M${x} ${181+((i-13)**2)*.2}Q${x+120} 220 ${x+128} ${267+rand()*96}`,rand()*2+.4)
  }
  for(let i=0;i<23;i++){
    let x=463+i*7+rand()*6
    line(i%5?slate:mist,`M${x} ${371+rand()*113}Q${x+15} 612 ${x-10-13*sway} ${615+rand()*67}`,1.5)
  }
  line(ink,`M829 334Q856 503 ${798+12*sway} 600M840 344Q843 429 826 506`,3)
  shape(slate,'M677 465C661 248 607 159 722 149Q598 123 578 217Q560 288 623 481Z',ink,7)
  line(silk,'M611 398Q524 110 719 149',4)
  line(ink,'M629 405Q543 124 704 151',10)
  at(652,473,-.19)
  oval(ink,8,0,87,120)
  oval(steel,-3,0,81,111)
  oval(night,-7,-1,78,107)
  ring(slate,-8,0,67,96,5);ring(silk,-19,-4,60,87,3)
  oval(steel,-16,-8,57,81)
  oval(coal,-19,-6,53,76)
  shape(ink,'M-60 23L21 -51Q52 2 2 61L-41 58Z')
  dots(mist,120,i=>dot(-54+i%10*7,-40+(i/10|0)*6+8*cos(i%10*.32),.9))
  shape(silk,'M-77 -9Q-65 -111 4 -87L-28 -81L-18 -77Q-58 -67 -77 -9Z')
  done()
  line(ink,`M658 581C640 750 ${839+sway*48} 791 733 1040`,8)
  line(mist,`M656 581C637 750 ${835+sway*48} 791 731 1040`,2.5)
  done();done()
}
function windowSeat(t){
  foundation(14,trainSky);town(t);headphones(t)
  for(let i=0;i<14;i++){
    let x=2200-mod(.48*t+.158*i)*3200,y=202+rand()*530
    shape(i%2?'#cee2e62b':'#03060a42',`M${x} ${y}l320 -12 220 3 -540 22Z`)
    dots(i%3?'#b3cfd68c':paper,25,j=>dot(x+rand()*410,y+rand()*9,rand()**3*3+.4))
  }
  const px=2000-mod(t*.68)*2700
  shape('#03060a5c',`M${px} 0h170l-412 870h-213Z`)
  glow(px-120,335,172,'#bdd2de')
  shape('#c8e8ff17','M432 0H712L253 895H123ZM751 0H785L330 1000H286Z')
}
function tide(){
  rect(rad(750,420,642,paper,paper,mist,slate,ink),0,0,1500,1000)
  for(let i=0;i<280;i++){
    let x=rand()*1650-150,y=80+rand()*483
    shape(i%2?ink+'19':paper+'36',`M${x} ${y}l${rand()*426} -26 -153 27Z`)
  }
  for(let j=0;j<6;j++)dots([paper,ink+'44',paper+'67'][j%3],1200,()=>{
    let x=rand()*1500
    dot(x,318+115*cos(x*.009+j*5)+rand()**2*160,rand()**3*4+.4)
  })
  oval(paper,750,330,124)
  for(let j=0;j<3;j++){
    let d='M0 1000'
    for(let i=0;i<=100;i++)d+=`L${15*i} ${406+j*32+58*sin(i*.098+j*.3)+rand()*13-40*cos(i*.19+j)}`
    shape([steel,slate,night][j],d+'V1000Z')
  }
  rect(wash(474,680,steel,slate,ink),0,474,1500,526)
  for(let i=0;i<512;i++)rect(i%2?mist:ink,rand()*1500,475+rand()*147,rand()*77,rand()*2)
}
function hatch(t){
  at(750+20*sin(t*1.62),610+2*sin(t*20)+10*sin(t*1.37),.015*sin(t*4),.79+.062*sin(t*1.38))
  oval(ink,0,72,162,17)
  shape(ink,'M-116 64L-109 -38L-77 -101Q-75 -110 -48 -110H73L83 -97L109 -38L118 57L108 80H74L70 66H-70L-73 80H-108Z')
  shape(red,'M-113 15L-109 -36L-76 -99L-64 -105L73 -105L81 -95L105 -42L113 -30L115 28L98 52H-107Z')
  shape('#ed6051','M-112 -6L-107 -44L-78 -98L-68 -103H68L76 -100L-67 -95L-88 -39L-68 -32L103 -34L103 -27L-101 -22Z')
  shape(night,'M-94 -38L-71 -92H72L93 -38ZM-100 -34L-133 -39L-132 -52L-109 -51ZM106 -33L110 -52L135 -52L134 -42Z')
  shape(steel,'M-88 -42L-68 -88H66L86 -42Z')
  shape(ink,'M-65 -41V-60Q-62 -74 -37 -63L-30 -40H28L33 -61Q55 -78 67 -59L72 -40Z')
  shape(silk,'M-87 -47L-66 -87H3L-44 -68L-26 -71ZM25 -68L59 -89L69 -84Z')
  rect(ink,-115,0,230,37);rect(ink,-123,43,246,20);rect(steel,-118,44,213,3)
  rect(mist,-29,9,58,22);rect(silk,-29,11,55,16);rect(ink,-12,-13,24,8)
  for(let side of [-1,1]){
    at(0,0,0,side,1)
    rect('#eb2922',58,4,55,23);rect('#ffb094',63,6,48,9)
    rect(red,60,17,51,4);glow(85,15,42,'#ff402c');rect(paper,65,8,39,6)
    done()
  }
  done()
}
function crossing(t){
  foundation(15,tide)
  at(750,408,.024*sin(t*1.6))
  shape(wash(0,613,steel,coal,night,ink),'M0 0L1020 650H-1020Z')
  for(let side of [-1,1]){
    at(0,0,0,side,1)
    shape(slate,'M0 0L1160 429V799L833 792Z')
    shape(ink,'M0 0L1040 90V506Z')
    shape(paper,'M0 0L1090 77V99ZM0 0L976 357V386ZM0 0L1176 834V861Z')
    for(let i=0;i<6;i++)line(i%2?steel:mist,`M0 0L1020 ${111+i*41}`,2+i)
    for(let i=0;i<45;i++){
      let u=i+1-mod(t*7.4),s=6/(u+.4)
      rect(ink,224*s,24*s,6*s,82*s)
      rect(mist,230*s,24*s,2*s,82*s)
      if(i%3===0)shape(silk,`M${66*s} ${110*s}l${-22*s} ${-41*s}h${6*s}L${75*s} ${110*s}Z`)
    }
    done()
  }
  const z=mod(.62+t*.34)
  for(let i=5;i>=0;i--){
    const d=i+1-z,s=.48/d
    at(0,0,0,s)
    shape(ink,'M-405 216L-355 -704L-344 -708L-340 -594H340L344 -708L356 -704L405 216H304L285 -423L238 -463H-238L-285 -423L-304 216Z')
    shape(steel,'M-318 -544H318L299 -511H-300Z')
    for(let k=0;k<12;k++)shape(ink,`M${-314+k*52} -546l26 34 26 -34h-12l-14 19 -14 -19Z`)
    for(let side of [-1,1]){
      at(0,0,0,side,1)
      shape(slate,'M298 -565H338L365 173L318 145L310 -45L336 22L310 -200L322 -173Z')
      shape(mist,'M285 -462L303 -442L309 120ZM351 -636L390 147L378 154Z')
      line(paper,'M306 -433L320 63',3)
      oval(paper,348,-700,7)
      done()
      let curve=''
      for(let n=0;n<=35;n++){
        let f=n/35,p=.48/(d+f),x=side*348*p,y=(-650+2190*f*(1-f))*p
        if(n%2===0)line(night,`M${x} ${y}V${p*130}`,Math.max(p*4,.8))
        curve+=`${n?'L':'M'}${x} ${y}`
      }
      line(ink,curve,13*s);line(mist,curve,2*s)
      if(i===0){
        let near=`M${side*348*s} ${-650*s}`
        for(let n=1;n<=35;n++){
          const f=n/35,p=.48/Math.max(.1,d-f),x=side*348*p,y=(-650+2190*f*(1-f))*p
          near+=`L${x} ${y}`
          if(n%2===1)line(night,`M${x} ${y}V${p*130}`,4*p)
          if(d-f<.1)break
        }
        line(ink,near,12*s);line(mist,near,2*s)
      }
    }
    done()
  }
  for(let j=0;j<32;j++){
    let angle=(j%2?-1:1),v=rand()*1.05-.51
    at(0,0,0,angle,1)
    let x=88+mod(rand()+t*(.47+j*.037))**2*803
    shape(j%4?'#dceef26c':paper,`M${x*.27} ${x*v*.27}L${x} ${x*v}v${1+rand()*5}Z`)
    dots(j%2?paper:silk,24,()=>{let r=x+rand()**2*231;dot(r,r*v+rand()*16,r*rand()*.005+.3)})
    done()
  }
  for(let side of [-1,1]){
    at(20*sin(t*1.62),207,0,side,1)
    shape('#ce292c99','M68 0Q111 112 385 635L285 635L50 0Z')
    for(let i=0;i<6;i++)line(i%2?red:'#fa6456',`M${63+i*4} 0Q97 115 ${225+39*i} 651`,rand()*3)
    dots('#fd604b',75,()=>{let y=rand()*487;dot(62+y*(.18+rand()*.25),y,rand()*4)})
    done()
  }
  done()
  hatch(t)
}
function cityRain(){
  rect(wash(0,1030,night,slate,mist,silk,steel,night,ink),0,0,1500,1000)
  for(let i=0;i<210;i++){
    let x=1500*rand(),y=rand()*526
    shape(i%2?'#03060a25':'#eaf3f321',`M${x} ${y}l-72 412 60 -219Z`)
  }
  for(let i=0;i<6;i++)dots(i%2?paper+'80':ink+'48',1751,()=>{
    let x=1500*rand()
    dot(x,356+82*sin(x*.013+i*2)+rand()*210,rand()**2*4+.5)
  })
}
function street(t){
  at(750+65*sin(.76*t),429,.027*sin(t*.84))
  for(let side of [-1,1]){
    at(0,0,0,side,1)
    for(let i=9;i>=0;i--){
      let s=1.9/(i+1-mod(t*.9)),n=i+Math.floor(t*.9),h=177+173*sin(39*n+side)
      at(0,0,0,s)
      shape(i<3?night:i<6?slate:steel,`M154 90V${-h}l44 -36L360 ${-h-20}V104Z`)
      shape(coal,`M198 ${-h-36}L360 ${-h-20}V104H198Z`)
      rect(slate,213,-h-55,4,127)
      rect(steel,152,-h,6,94)
      for(let j=0;j<9;j++){
        if(sin(n*4+j*5)>.42)continue
        rect(j%2?mist:silk,162+j%3*12,-h+10+Math.floor(j/3)*22,8,8)
        rect(j%3?steel:paper,216+j%4*24,-h+10+Math.floor(j/4)*29,17,8)
      }
      line(ink,'M114 79V-192Q105 -217 59 -224',4)
      oval(paper,63,-222,13,4,.22);if(i<6)glow(65,-222,38)
      rect(mist,147,-49,9,78);rect(silk,147,-48,8,57);rect(paper,158,-32,55,10)
      done()
    }
    shape(wash(0,360,steel,slate,ink),'M0 0L1140 198V800H0Z')
    shape(silk,'M0 0L625 451L680 490ZM0 0L1163 206L1120 185Z')
    for(let i=0;i<4;i++){
      let d=mod(t*.21+i*.25),x=95+d**3*912,y=x*.142
      at(x,y,0,x/100)
      shape(ink,'M-23 6L-22 -4L-19 -6L-13 -16Q0 -18 13 -16L19 -6L22 -4L23 6L20 9H-20Z')
      shape(slate,'M-16 -7L-12 -15H12L16 -7Z')
      line(steel,'M-16 -8L-12 -15H9',.76)
      rect(ink,-19,6,6,5);rect(ink,13,6,6,5)
      done()
      for(let a of [-1,1]){
        const color=side===-1?'#d14737':paper,b=x+x*a*.14
        glow(b,y,x*.32,color);oval(side===-1?'#ff7b69':paper,b,y,x*.059,x*.022)
        shape(color+'84',`M${b} ${y}l${x*.4} ${x*2}l${x*-.33} 0Z`)
      }
    }
    done()
  }
  done()
}
function hand(){
  shape(ink,'M321 1002L361 818Q406 733 427 646L472 657L531 711L499 855L464 1010Z')
  shape(mist,'M377 809L419 697Q411 657 432 618L502 531Q515 516 541 527L578 533Q602 538 604 564L608 589L598 596L574 571L558 570L573 599L580 623L604 601L617 591Q634 587 635 605L632 625Q629 643 617 652L587 687Q563 727 509 750L480 828L442 852Z',ink,5)
  shape(steel,'M390 793Q434 703 432 652L483 582L460 630L515 579L477 635L559 574L574 618L576 640L605 607L615 608L578 664L599 659L562 708L503 748L479 821L444 817L470 762Z')
  shape(silk,'M416 696L427 642L449 613L471 608L479 589L497 579L501 562L526 555L526 540L571 536L593 545L600 567L574 554L544 568L561 596L528 571L501 589L510 593L480 612L459 639L458 621Z')
  shape(paper,'M424 658L433 620L505 531L527 528L586 541L536 541L506 552L493 576L468 593L453 618L441 621ZM575 639L613 597L626 595L619 609L607 616Z')
  shape(coal,'M496 750L525 712L541 677L556 680L574 644L566 682L595 665L568 709ZM458 758L484 692L476 732ZM587 586L572 575L567 596L579 620L572 637L601 597Z')
  line(ink,'M463 592L508 567L537 573L552 589M486 559L523 545L550 548L580 562M446 613L468 604L500 601L516 611M587 586L574 571L552 561M624 596Q604 616 617 623L632 617M464 676L484 638M510 641L533 622',2.6)
  for(let j=0;j<12;j++)line(slate,`M${506+j*4} ${731-j*3}l6 -18`,1.5)
  shape(gold,'M162 1320L327 865L353 809L351 792L382 739Q428 744 513 809L484 874L477 872L426 1310Z',ink,6)
  shape('#443929','M306 980L350 835L387 813L451 848L496 816L453 878L468 882L429 1005Z')
  shape('#dbc682','M333 866L360 799L374 797L385 757L432 774L397 771L379 814Z')
  for(let j=0;j<15;j++)line(ink,`M${385+j*8} ${750+j*4.6}l-24 50`,2.4)
}
function drive(t){
  shape(ink,'M-10 688Q295 778 510 724Q802 668 1131 734L1520 702V1010H-10Z')
  line(steel,'M0 685Q270 736 399 725M1076 733L1500 697',4)
  for(let a of [-1,1]){
    at(750,880,0,a,1)
    ring(slate,139,0,111,111,9);ring(mist,139,0,103,103,2)
    for(let i=0;i<31;i++){
      at(139,0,i*.14+.93)
      rect(i%5?silk:red,0,84,3,i%5?9:18)
      done()
    }
    line(red,`M139 0l${-56+a*sin(t*2)*29} -62`,6)
    done()
  }
  at(750,781,.178*sin(t*1.76)+.046*sin(4.72*t),.87)
  c.translate(-750,-835)
  ring(ink,750,835,284,284,76)
  ring(steel,750,835,314,314,5);ring(slate,750,835,300,300,12)
  ring(steel,750,835,250,250,3)
  shape(ink,'M420 716Q726 775 1083 724L1041 821L911 883L846 1052H635L568 882L432 821Z')
  shape(slate,'M476 748Q701 782 1028 750L1002 782L903 781L871 768L617 777L572 794Z')
  shape(night,'M607 788L901 788L871 948L823 979H676L633 947Z')
  line(slate,'M641 941L613 796L895 795L886 851',3)
  ring(steel,750,871,30,22,3)
  for(let a of [-1,1]){
    at(750,0,0,a,1);c.translate(-750,0);hand();done()
  }
  done()
}
function rain(t){
  foundation(16,cityRain);street(t)
  const a=.13+1.31*(.5-.5*cos(t*3.7))
  for(let i=0;i<2;i++)dots(i?paper+'c6':night+'90',615,()=>{
    let r=rand(),y=mod(rand()+t*(.1+r**3*.8))*796,x=rand()*1590-y*.11
    let dx=x-(x>785?802:126)
    if(dx>0&&Math.hypot(dx,763-y)<761&&Math.abs(Math.atan2(763-y,dx)-a)<.29)return
    dot(x,y,r**3*3+.45)
  })
  for(let i=0;i<150;i++){
    let y=mod(rand()+t*(.57+rand()))*886,x=rand()*1610-y*.16
    line(i%3?mist+'9c':paper+'bc',`M${x} ${y}l${-8-rand()*9} ${29+rand()*85}`,rand()*2+.4)
  }
  for(let x of [126,802]){
    at(x,763,-a)
    shape(ink,'M-12 12L1 -12L364 -24L199 -40L184 -52L741 -11L743 -1L489 -13L454 -7L401 -2Z')
    line(mist,'M188 -50L740 -11M83 -10L378 -21',2)
    done()
  }
  drive(t)
}
export function paint(ctx,id,t){
  c=ctx;seed=id*173
  c.lineCap='round';c.lineJoin='round'
  if(id===13)dance(t)
  if(id===14)windowSeat(t)
  if(id===15)crossing(t)
  if(id===16)rain(t)
}
