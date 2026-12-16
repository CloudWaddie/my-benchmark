const paper = '#ede9da', ink = '#101112', red = '#ff4b16', grey = '#bbb9af', pale = '#dedbce'
const { sin, cos, PI, floor, abs } = Math
const mix = (a,b,k) => a+(b-a)*k
function ramp(a,b,t) {
  const u = Math.min(1,Math.max(0,(t-a)/(b-a)))
  return u*u*(3-2*u)
}
let c,hands
const tiles = new Map()
export function release() {
  tiles.clear()
  hands=null
}
function at(x,y,s=1,sy=s,r=0) {
  c.save()
  c.translate(x,y)
  if (r) c.rotate(r)
  c.scale(s,sy)
}
function pop(){c.restore()}
function style(path,fill,stroke,w) {
  if(fill){ c.fillStyle=fill; c.fill(path) }
  if(stroke){ c.lineWidth=w; c.strokeStyle=stroke; c.stroke(path) }
}
function d(path,fill=ink,stroke=null,w=1){
  style(new Path2D(path),fill,stroke,w)
}
function line(path,w=1,col=ink){ d(path,null,col,w) }
function box(x,y,w,h,col=ink){c.fillStyle=col;c.fillRect(x,y,w,h)}
function oval(x,y,rx,ry,col=ink,stroke=null,w=1) {
  const p = new Path2D()
  p.ellipse(x,y,rx,ry,0,0,PI*2)
  style(p,col,stroke,w)
}
function hatch(x,y,w,h,step=5,wt=1,col=ink,slant=-.55) {
  const key=[w,h,step,slant].join(',')
  let p=tiles.get(key)
  if(!p){
    p=new Path2D()
    for(let i=-Math.max(h*slant,0);i<w-Math.min(h*slant,0);i+=step){
      p.moveTo(i,0)
      p.lineTo(i+h*slant,h)
    }
    if(tiles.size<120) tiles.set(key,p)
  }
  at(x,y)
  c.beginPath();c.rect(0,0,w,h);c.clip()
  style(p,null,col,wt)
  pop()
}
function etch(path,x,y,w,h,step=5,wt=1,col=ink,slant=-.55) {
  c.save();c.clip(new Path2D(path))
  hatch(x,y,w,h,step,wt,col,slant)
  pop()
}
function handle(path,width=64) {
  line(path,width,ink)
  line(path,width*.81,'#71716a')
  line(path,width*.76,ink)
  c.setLineDash([3,8])
  line(path,1.5,grey)
  c.setLineDash([])
}
let ca,sa,pitch,rise
function plane(x,y,z,face=0) {
  c.save()
  const xx=ca,xy=sa*pitch,yx=-sa,yy=ca*pitch
  c.transform(face===2?yx:xx,face===2?yy:xy,face?0:yx,face?rise:yy,
    x*xx+y*yx,x*xy+y*yy-z*rise)
}
function slab(x,y,z,w,h,lid=paper) {
  if(rise>.025){
    plane(x,y+h,z,1)
    box(0,0,w,z,ink)
    pop()
    if(abs(sa)>.008){
      plane(sa>0?x+w:x,y,z,2)
      box(0,0,h,z,grey)
      hatch(0,0,h,z,4,1.5)
      pop()
    }
  }
  plane(x,y,z)
  box(0,0,w,h,lid)
  c.lineWidth=2;c.strokeStyle=ink;c.strokeRect(0,0,w,h)
  pop()
}
function bed(x,side) {
  slab(x-2,-130,81,124,9,ink)
  if(rise>.025){
    plane(x,-119,80,1)
    box(0,0,120,53)
    hatch(4,4,112,40,9,1.3,paper,0)
    box(2,0,118,2,paper)
    pop()
  }
  slab(x,-121,32,120,226,ink)
  slab(x,-121,46,120,218)
  if(rise>.025){
    plane(x,97,46,1)
    box(1,1,118,22,paper)
    hatch(0,0,120,25,3,1.1)
    box(0,10,120,4,side<0?ink:red)
    box(0,40,120,7,paper)
    box(0,37,7,10);box(112,37,7,10)
    pop()
  }
  plane(x,-121,46)
  d('M4 8L26 10 84 6 109 14 110 58 77 64 26 58 3 58Z')
  d('M8 3Q42 10 77 3L109 5 106 18Q114 39 103 52L107 59 71 53 20 54 8 48 10 25Z',paper,ink,1.8)
  etch('M11 8L25 24 26 41 58 52 12 50ZM88 7L105 9 106 49 97 37 100 25Z',8,4,102,50,3,1.2)
  line('M68 9L73 15M82 10L78 20M46 49L39 40M14 26L30 30M81 36Q69 44 49 39',1.2)
  d('M-3 64L57 70 96 62 124 65 121 219 -2 217Z',paper,ink,2)
  d('M1 83L69 91 100 78 119 82 120 94 85 97 14 99Z')
  d('M-1 66L67 71 119 65 122 84 89 82 67 92 -3 85Z',paper,ink,1.6)
  etch('M0 83L25 113 40 150 15 129 65 191 52 210 0 217ZM105 90L121 113 119 199 94 157 112 162 82 134 115 147Z',0,82,121,137,3.5,1.2)
  line('M33 103L57 124 19 114M4 192L30 171 41 181M55 70L50 80M63 90L42 76M102 110L93 144M16 214L33 187 69 210M90 189L121 182',1.3)
  const trim=side<0?ink:red
  box(0,182,120,11,trim)
  box(0,177,120,2,trim)
  box(0,201,120,3,trim)
  pop()
}
function windowPane(x,w,t) {
  box(x-5,13,w+10,131)
  box(x,17,w,119,paper)
  box(x+w/2-2,17,4,119)
  box(x,73,w,5)
  box(x-10,143,w+20,6)
  for(let j=0;j<2;j++){
    at(x+j*w,17,j?-1:1,1)
    d(`M0 0H23L${15+4*sin(t)} 33 9 80Q21 98 18 121H0Z`,grey,ink,1.6)
    line('M5 0L3 111M13 0L7 75 15 121',2)
    pop()
  }
  box(x+w*.62,116,14,19)
  line(`M${x+w*.7} 118q0 -10 -15 -23m15 23q0 -18 11 -30m-11 30l3 -29`,1.8)
  oval(x+w*.7+12,89,4,5,red)
}
function apartment(t,story) {
  const gap=story?0:mix(79,2,ramp(13.7,18.3,t))
  plane(-250,-165,0)
  box(0,0,500,330,paper)
  if(story<0){
    for(let y=0;y<10;y++)for(let x=0;x<14;x++) if((x+y)%2===0)box(x*35,y*33,35,33,grey)
  }else{
    hatch(0,0,500,330,19,1.1,grey,0)
    for(let i=0;i<26;i++){
      box(19*i,(i*87)%251,19,1,grey)
      box(19*i+5,(i*63)%181,1,73,pale)
    }
  }
  const length=35+95*sin(t*.18)
  d(`M0 0L425 0 440 124 ${320+length} 330 54 330 0 251Z`,'#1011121c')
  if(!story){
    for(const i of [0,1]) {
      const x=209+i*67
      d(`M${x} 0h61l${length} 330h-61Z`,paper)
    }
    for(const s of [-1,1]){
      const x=s<0?130-gap:250+gap
      d(`M${x} 39L${x+120} 39 ${x+142} 283 ${x+5} 289Z`)
    }
    line('M0 0H500V330H403M330 330H0ZM332 330V260Q403 260 403 330',2)
  }else{
    d('M234 81L421 82 434 269 205 280Z',ink)
    hatch(237,89,178,174,5,1,paper,.6)
  }
  c.strokeStyle=ink;c.lineWidth=6;c.strokeRect(0,0,500,330)
  pop()
  if(rise>.025){
    plane(-250,165,0,1)
    box(0,0,500,13)
    pop()
    plane(sa>0?250:-250,-165,0,2)
    box(0,0,330,12)
    pop()
    plane(-250,-165,220,1)
    box(0,0,500,220,paper)
    hatch(0,0,500,220,16,1.4,grey,0)
    box(0,208,500,12);box(0,0,500,6)
    windowPane(191,120,t)
    box(14,22,94,198)
    box(21,29,78,191,paper)
    box(91,30,6,189)
    box(28,31,60,179,ink)
    oval(79,133,4,4,red)
    if(story){
      windowPane(348,118,t+1)
    }else{
      box(345,52,88,65);box(349,56,80,56,paper)
      d('M354 103L374 77 393 98 414 70 423 106Z')
      oval(388,71,7,7,red)
      box(343,119,90,3,grey)
    }
    pop()
    if(abs(sa)>.015){
      plane(sa>0?-250:250,-165,220,2)
      box(0,0,330,220,ink)
      hatch(5,5,325,200,5,1,paper,-.42)
      box(42,20,110,195,paper)
      box(49,30,95,183)
      box(53,37,88,170,paper)
      box(97,33,4,174);box(61,93,5,21);box(132,93,5,21)
      for(let j=0;j<13;j++)box(200+j*8,153,5,49,paper)
      box(195,157,115,4,paper);box(195,196,115,4,paper)
      pop()
    }
  }
  if(!story){
    const side=sa>0?1:-1
    bed(side===1?-gap-120:gap,-side)
    bed(side===1?gap:-gap-120,side)
    const cabinet=201
    slab(cabinet,-126,54,41,47)
    plane(cabinet+20,-103,56)
    oval(0,0,14,14)
    oval(0,0,10,10,paper)
    pop()
    if(rise>.025){
      plane(cabinet,-104,108,1)
      box(18,16,4,37)
      d('M8 0H31L40 23H0Z',paper,ink,2)
      pop()
    }
  }else if(story<0){
    slab(-229,-138,87,144,59)
    slab(82,-132,164,122,66)
    plane(82,-65,164,1)
    box(2,3,117,158,paper)
    for(let i=0;i<4;i++){
      box(3,34+37*i,116,5)
      for(let k=0;k<13;k++)box(6+8.5*k,10+37*i,4+k%4,24,k===i?red:ink)
    }
    pop()
    slab(-104,-12,54,216,108)
    plane(-104,-12,55)
    for(const x of [48,164]){
      oval(x,49,31,31,paper,ink,2)
      oval(x,49,22,22,paper,ink,1)
      box(x+34,25,3,52);box(x-39,25,3,52)
    }
    oval(103,42,10,10,red);oval(113,75,10,10,red)
    pop()
    slab(-178,20,46,52,59);slab(126,20,46,52,59)
    for(const x of [-178,173]){
      plane(x,22,96,2)
      box(0,0,55,6);box(0,0,5,52);box(50,0,5,52)
      for(let i=0;i<4;i++)box(11+i*10,5,3,43)
      pop()
    }
    plane(-229,-79,87,1)
    for(const x of [7,74]){
      box(x,5,62,76,paper)
      box(x+2,8,57,70)
      box(x+7,12,49,63,paper)
      oval(x+31,18,5,5)
    }
    pop()
    plane(-208,-107,144,1)
    d('M10 26L39 26 37 43Q35 56 24 57Q11 55 10 26Z')
    line('M20 30Q11 9 0 -1M24 29L25 -5M27 37Q29 4 47 6',2)
    for(const x of [0,25,47])oval(x,x===25?-6:1,6,9,red)
    pop()
  }else{
    slab(-199,-126,104,107,58)
    plane(-199,-68,104,1)
    box(3,5,98,94,paper)
    for(let i=0;i<3;i++){
      box(6,9+30*i,92,25)
      box(39,21+30*i,26,3,paper)
    }
    pop()
    plane(-170,-92,171,1)
    box(19,14,4,53)
    box(5,63,34,5)
    d('M7 0L33 0 42 25H0Z',red,ink,1.5)
    pop()
    slab(55,-75,54,146,134)
    slab(60,-95,99,140,34)
    plane(60,-61,99,1)
    d('M7 9Q20 -3 73 7L130 4 127 46H6Z',paper,ink,2)
    hatch(9,10,119,30,5,1)
    pop()
    plane(55,-60,58)
    box(8,4,126,107,paper)
    box(70,5,3,104)
    pop()
    slab(47,-89,72,20,150)
    slab(194,-89,72,20,154)
    slab(-140,28,31,148,76)
    plane(-140,28,32)
    box(18,14,55,40)
    hatch(19,17,46,35,5,1,paper,0)
    oval(103,39,26,26)
    oval(103,39,17,17,ink,paper,.7)
    oval(103,39,9,9,red)
    oval(103+cos(t*3)*5,39+sin(t*3)*5,2,2,paper)
    pop()
  }
}
function rooms(t,second) {
  if(second)t+=13
  const fold=ramp(1,10.8,t), turn=ramp(13,24,t), open=ramp(16.6,26.8,t)
  const ang=.57*fold-.985*turn-.043*sin(t*.52)*fold
  ca=cos(ang);sa=sin(ang)
  pitch=1-.462*fold-.235*open
  rise=.825*ramp(4.2,11.8,t)+.125*open
  const zoom=1.24+.08*fold+.19*ramp(13.5,18.3,t)-.43*open
  const width=370+140*fold+90*open
  for(const s of [-1,1]){
    const x=800+s*width
    box(x,0,1,1000)
    for(let k=-1;k<47;k++){
      const y=k*23+((t*18)%23)
      box(x+5,y,k%5?4:14,1)
      box(x-12,y,4,1)
      if(k%10===0)box(x-5,y,10,10,red)
    }
  }
  c.save()
  c.globalAlpha=.52-.31*fold
  for(let i=-10;i<34;i++)box(800-width,i*40+(t*18)%40,width*2,1,grey)
  for(let i=-17;i<18;i++)if(abs(i*40)<width)box(800+i*40,0,1,1000,grey)
  pop()
  c.save()
  if(t<2.95){
    const y=mix(70,910,ramp(0,2.95,t))
    box(800-width,y,width*2,2,red)
    c.beginPath();c.rect(0,-10,1600,y+10);c.clip()
  }
  at(800,419+121*fold-43*open,zoom,zoom)
  plane(-250,-165,0)
  for(const side of [-1,1]){
    at(side===-1?0:500,0,side,1)
    line('M-25 -25H60M30 -37V353M16 -6L40 -44M15 348L42 316M0 330H53M0 0H53',1)
    hatch(41,39,15,258,6,1.6,ink,0)
    for(let i=0;i<36;i++)box(59,55+i*6,15,i%4+1)
    pop()
  }
  line('M0 -76V-18M500 -76V-18M-15 -55H515M-15 -71L16 -39M485 -71L517 -39',1.4)
  line('M250 -320V510',1.6,red)
  pop()
  const distance=234+520*(1-open)
  if(open>.001){
    at(30*(1-open),distance,.8+.2*open)
    apartment(t,-1)
    pop()
  }
  apartment(t,0)
  if(open>.001){
    at(-53*(1-open),-distance,.8+.2*open)
    apartment(t,1)
    pop()
  }
  pop();pop()
}
function cuff(left) {
  d('M244 -95L352 249 572 188 514 -120Z',paper,ink,3)
  line('M349 232L547 176',2)
  etch('M241 -91L351 249 472 217 378 -69Z',230,-80,300,340,5,1.7)
  const path='M-73 -102L63 41Q83 62 110 68L153 124 195 158Q201 188 229 212L273 289Q370 211 606 157L600 103 575 37 580 -43 555 -184Z'
  d(path,left?ink:paper,ink,5)
  etch('M26 -53L109 21 280 131 236 112 267 167 218 145 316 228 545 174 271 293 183 186Z',14,-35,570,340,4,2,left?paper:ink)
  d('M200 154L358 213 293 165 416 187 276 142 391 163 256 120Z',left?ink:grey)
  line('M151 1Q342 54 535 42M293 242Q432 177 596 144M335 225L222 137 180 119M487 177L536 155 563 111 590 110',2,left?grey:ink)
  line('M500 169L458 -47M515 167L493 58',1.5,left?paper:ink)
  for(let i=0;i<2;i++){
    oval(548-i*12,107-i*48,19,19,ink,paper,2)
    oval(552-i*12,106-i*48,14,15,ink,grey,1)
    oval(550-i*12,106-i*48,3,3,paper)
  }
}
function fist(left) {
  const arm='M350 188Q394 254 391 301C392 346 374 389 389 438Q404 475 443 494L544 516 639 489 656 429Q675 372 641 318L593 263Q566 224 545 131Z'
  d(arm,paper,ink,4)
  etch('M345 165L428 198Q419 244 449 352L481 473 414 493 375 439 388 311Z',350,160,175,360,4,2.6)
  etch('M386 196L525 127 579 228 518 201 435 255Z',380,110,207,166,4,1.4,ink,.3)
  d('M388 290L405 347 399 390 414 423 402 407 422 456 455 499Q374 466 386 393Z')
  d('M398 404Q358 437 384 479C399 506 431 531 452 514L485 479Z',ink)
  handle('M229 920C272 706 342 524 438 459Q543 421 643 479Q661 502 693 614C733 748 714 813 740 963',69)
  line('M249 920L241 960 181 946 188 910M707 946L708 979 776 979 772 942',5)
  line('M195 892L246 911 212 917 247 892M708 933L768 952 716 952 769 935',2,paper)
  const f1='M394 403C393 449 409 506 431 532Q443 547 464 542Q485 537 489 515L472 409'
  const f2='M468 414C482 465 459 500 495 546Q512 565 543 549Q562 536 560 505L547 405'
  const f3='M546 410Q554 447 549 484C544 517 555 542 579 546Q613 553 624 503L622 420'
  d(f1,paper,ink,3.5)
  d(f2,paper,ink,4)
  d(f3,paper,ink,4)
  d('M406 483Q427 543 465 517L474 502Q477 545 447 541Q419 534 406 483M481 495Q501 540 541 519L553 503Q544 553 523 553Q495 553 481 495M551 499Q561 532 607 511Q599 543 581 544Q556 543 551 499')
  for(let i=0;i<3;i++){
    at(396+76*i,403+9*i,.94,1,-.12+i*.07)
    etch('M1 0Q14 16 25 69L67 103 40 129Q6 116 5 66Z',0,-4,72,140,3.8,1.9)
    line('M19 58Q31 51 50 53M23 62Q32 57 56 56M39 61L53 60M34 6Q46 -1 59 4M44 9L55 8M24 85L32 89',1.5)
    d('M49 83Q68 58 65 20L71 34 69 84 62 105 59 87Z')
    pop()
  }
  d('M463 417Q457 385 414 309L449 361 475 394 489 391 471 407 476 435ZM542 420Q539 384 469 256Q491 301 538 362L540 333 553 383 567 394 554 397 546 442Z',grey)
  etch('M458 235Q502 305 514 362L545 390 503 322ZM584 275Q609 326 595 377L630 430 658 371Z',440,230,226,213,4,.9,ink,-.27)
  line('M423 312C374 335 464 375 428 391M497 281Q470 330 507 359L506 383M561 327Q573 345 579 372M598 393Q602 365 622 362M404 370L418 360M428 396L447 390M503 408Q515 398 525 401M573 409L587 403',1.6)
  d('M584 222L608 278Q668 320 658 401L644 402 645 357 625 305Z')
  cuff(left)
}
function finger(k,left,phase) {
  const a=mix(1.23,.1,k)+(left?.009:-.016)*sin(phase)
  at(639,414,1,1,a)
  const path='M-22 -33C-3 -47 23 -36 44 -23Q53 -17 69 -16L99 -9Q110 -6 119 -8C140 -10 166 -8 177 7Q185 23 169 35C157 46 135 45 110 46Q94 51 78 48L43 46C-4 51 -25 30 -31 4'
  d(path,paper,ink,3.5)
  d('M-29 6Q-12 31 49 32L91 39 126 35Q169 42 178 15Q181 46 119 45L89 48 30 46Q-22 41 -29 6')
  etch('M-24 -21Q-1 17 36 17L92 36 169 31 145 50 64 55 -20 49Z',-33,-31,216,90,3.7,1.6)
  line('M51 -16Q45 -1 53 8M58 -12Q52 -7 55 1M95 20L92 34M101 13Q94 20 95 37M110 27L107 34M24 -19L39 -11',1.6)
  d('M131 -2Q143 0 146 18Q167 21 175 12Q167 -4 131 -2',pale,ink,1.6)
  line('M141 2L156 4M147 7L165 8',1,grey)
  pop()
}
function street(t) {
  const travel=t*.292
  at(800+25*sin(.48*t),312+10*cos(t*.37))
  for(const side of [-1,1]){
    at(0,0,side,1)
    d('M0 0L1240 1480 1240 803Z',pale)
    d('M0 0L1240 1460 1240 1501Z')
    line('M0 0L1250 931M0 0L1210 1310M0 0L840 1640',1)
    const run=travel+(side===1?.4:0)
    for(let i=11;i>=-1;i--){
      const j=i+floor(run), q=j-run+.45
      if(q<-.8)continue
      const l=1/(q+1), r=1/Math.max(.22,q), black=(j+side)%3===0
      const X=(u)=>510/Math.max(.22,q+1-u)
      const wall=(u,v,w,h,col)=>{
        const x=X(u), y=X(u+w)
        c.fillStyle=col;c.beginPath()
        c.moveTo(x,v*x/510);c.lineTo(y,v*y/510)
        c.lineTo(y,(v+h)*y/510);c.lineTo(x,(v+h)*x/510);c.fill()
      }
      wall(0,-557,1,964,paper)
      wall(0,-552,1,968,black?ink:pale)
      wall(0,367,1,47,ink)
      wall(0,-385,1,41,ink)
      wall(0,-394,1,5,paper)
      wall(0,-551,1,152,ink)
      wall(0,-541,.014,946,ink)
      const other=black?paper:ink
      wall(.82,-678,.12,131,ink)
      wall(.83,-665,.1,5,paper)
      wall(.84,-719,.035,50,ink)
      wall(.895,-719,.035,50,ink)
      if(i>5)continue
      if(i<4){
        for(let k=-330;k<367;k+=31)wall(0,k,1,1,other)
        for(let k=0;k<10;k++)wall(.1*k,-548,.015,150,paper)
      }
      for(let k=0;k<3;k++){
        const x=.105+k*.31
        for(const down of [0,1]){
          const y=down?79:-259, h=k===2&&down?320:204
          wall(x-.012,y-10,.221,h+22,other)
          wall(x,y,.194,h,paper)
          wall(x+.01,y+10,.174,h-22,ink)
          wall(x+.087,y+10,.009,h-22,paper)
          wall(x+.01,y+84,.174,6,paper)
          wall(x-.023,y+h,.245,9,ink)
          if(i<5){
            wall(x+.015,y+104,.067,h-124,grey)
            if(k!==2||!down)wall(x+.123,y+104,.04,87,pale)
            else wall(x+.054,y+168,.092,11,paper)
          }
        }
      }
      d(`M${359*l} ${349*l}L${359*r} ${349*r} ${359*r} ${440*r} ${359*l} ${440*l}Z`)
      for(let k=0;k<10;k++){
        const z=1/Math.max(.22,q+.1*k)
        box(359*z,284*z,3*z,88*z)
      }
      if(j%4===1&&q>.22){
        at(314*r,0,r,r)
        box(0,-442,9,909)
        box(-9,315,28,154)
        line('M4 -341L4 -437Q0 -512 -85 -478',8)
        d('M-117 -451Q-109 -479 -85 -479T-49 -451Z')
        oval(-83,-447,21,7,paper,ink,3)
        pop()
      }
    }
    line('M0 0Q201 -210 823 -383M0 0Q351 -238 973 -434',1.4)
    for(let k=0;k<35;k++){
      const z=1/((k+t*-.876+100)%35+.2)
      line(`M0 ${1280*z}L${1080*z} ${1320*z}M${1110*z} ${1327*z}L${1580*z} ${1210*z}`,1.2*z)
    }
    pop()
  }
  pop()
}
function legs(s,phase) {
  d('M-60 245L58 244 61 312 20 342 -4 353 -53 333Z')
  for(const side of [1,-1]) {
    const stride=side*s
    const shift=16*stride
    const lift=Math.max(0,-side*cos(phase))
    at(side*28,295,side,1+stride*.097-.093*lift,-side*(.021+.031*stride-.062*lift))
    d('M-29 0L32 0 31 92 27 140 31 149 28 166 33 199 25 277 29 307 24 318 -19 312 -26 298 -24 241 -25 171 -28 132Z',ink)
    etch('M-25 76L-19 106 -18 151 11 159 -17 166 -11 236 -14 299 -22 298 -24 160Z',-33,21,59,280,3,1,paper)
    line('M21 123L7 152 29 149M-11 196L11 216M-15 285L22 293M-15 305L9 298',1,grey)
    at(1,303-shift*.25,1,1+s*side*.15+.42*lift)
    d('M-18 0L22 -2Q29 14 39 18L41 30Q17 40 -16 30Z',ink,paper,1.1)
    d('M-14 22L27 25 37 22 25 28 -14 27Z',grey)
    if(lift>.25){
      d('M-16 13Q11 22 32 13L40 26Q26 36 -15 28Z','#444445',ink,1)
      line('M-10 18L17 22M-8 21L27 25M26 16L32 21',1,paper)
    }
    pop();pop()
  }
}
function head(dark,turn,phase) {
  at(-2+turn*5,1,1,1,.05*turn)
  d('M-31 39L-19 71 -23 92 26 95 23 68 32 35Z',grey,ink,2)
  etch('M-32 43L-21 83 18 69 30 51Z',-32,40,62,48,3,1.8)
  d('M-30 45Q-43 34 -41 49Q-39 63 -30 62M31 41Q42 33 40 47L37 59 29 60',paper,ink,1.8)
  if(turn>.1){
    at(18*ramp(.1,.85,turn)-18,0)
    d('M24 25Q37 27 37 42L45 54 40 56Q40 71 33 74L19 73 26 47Z',paper,ink,2)
    pop()
  }
  if(dark){
    d('M-28 59L-36 35Q-44 24 -37 8Q-27 -9 1 -10L-9 -14Q31 -14 37 3L35 -3Q45 11 33 39L27 37 24 62 21 58 9 65 -21 61 -26 55Z')
    for(let i=0;i<6;i++)line(`M${-35+i*2} ${15+i*3}q9 -22 43 -19`,.95,grey)
    line('M-24 48L-26 25M-21 57L-21 44M28 29L26 42',1,paper)
  }else{
    d('M-33 48Q-47 43 -39 30Q-50 14 -37 8Q-41 -4 -22 -8Q-14 -19 2 -14Q18 -20 23 -11Q48 -11 39 9Q50 17 34 36L36 53Q29 75 15 67Q3 81 -9 68Q-24 75 -28 61Q-39 60 -33 48')
    for(let j=0;j<4;j++){
      at(-35+17*j,17+sin(j*7)*7,.75+.23*cos(j*4),1,j*.13-.27)
      line('M0 5Q-6 -9 10 -15M4 15Q-3 -2 9 -8M13 4Q-5 27 19 32M11 16Q12 26 23 29',1.1,grey)
      pop()
    }
    d(`M-27 66Q-10 80 29 66L42 89 15 102 -34 94Z`,red,ink,2)
    at(-23,86,1,1,.08*sin(phase*2))
    d('M-7 -3Q-27 17 -20 41L-17 62 3 70Q-6 50 -1 32L17 5Z',red)
    line('M-17 55L2 64M-20 48L-9 53',1,ink);pop()
  }
  pop()
}
function body(dark,t) {
  const colour=dark?ink:paper, reverse=dark?paper:ink
  const hem=dark?348:267
  const shape=`M-79 115Q-71 102 -31 91L-28 78 27 77 32 89Q75 100 82 120L63 203 65 223 57 242 65 252 60 267 75 ${hem-9}Q9 ${hem+8} -73 ${hem}L-62 259 -67 209Z`
  d(shape,colour,ink,2.4)
  etch(`M-80 111L-52 131 -37 175 -47 208 -12 234 -39 225 17 251 -47 232 -28 ${hem} -69 ${hem} -81 164Z`,-80,111,115,245,3,dark?.85:1.7,reverse)
  d(`M64 127L49 182 10 222 46 199 33 223 -2 231 55 228 21 247 64 242Z`,dark?'#353532':grey)
  line(`M-30 81Q-6 77 28 80L39 102Q3 94 -36 105ZM0 100L-3 180 3 226 1 ${hem-5}M-54 105L-35 130M-34 119L-7 128M65 115L48 125M-60 ${hem-10}Q3 ${hem-2} 58 ${hem-12}`,1.45,reverse)
  if(dark){
    line('M-55 232L52 235 53 250 -52 247ZM1 252L-6 345',1,grey)
    oval(-38,240,2.6,2.6,paper);oval(38,243,2.6,2.6,paper)
    d('M-4 340L4 282 8 349Z',paper)
  }else{
    d('M-61 238L-36 245 11 241 -20 247 40 247 57 236 57 249 39 256 -36 253Z')
    line('M-60 257L52 259M-43 108L-38 93M-62 215L-47 217M-55 132Q-1 145 55 133',1.5)
  }
  const glance=dark?t:t-3.6
  head(dark,ramp(3,5,glance)*(1-ramp(6,9,glance))+.19*sin(t),t*2.8)
}
function sleeve(dark,hx,hy) {
  const colour=dark?ink:paper, reverse=dark?paper:ink
  const angle=Math.atan2(76-hx,hy-109)
  at(76,109,1,Math.hypot(hx-76,hy-109)/217,angle)
  d('M-13 208L-16 229Q-20 244 -10 257L6 261 14 254 14 240 8 216Z',paper,ink,2)
  d('M-11 221L-9 243 -5 254 0 256 -3 240 5 258 13 252 5 263 -12 258 -17 241Z')
  line('M-6 228L0 241M9 239L10 251',1.6)
  const path='M-20 7Q-6 -11 7 1C24 18 20 53 24 76L32 108 27 117 34 138 28 148 24 179 21 219 -20 221 -17 204 -28 129 -22 115 -26 84 -23 27'
  d(path,colour,dark?'#61615a':ink,2)
  d('M-24 38L-6 94 14 118 -8 109 13 129 -19 115 -6 166 7 198 -5 189 3 216 -17 219 -26 132Z',ink)
  etch('M-12 18L-6 71 15 91 0 85 5 111 25 130 1 119 -8 144 7 187 -12 196 -24 114Z',-24,18,51,182,3,1,dark?paper:grey)
  line('M-17 212L19 210M-18 207L20 204M20 131L9 130M15 166L19 158',1.3,reverse)
  pop()
}
function tote(swing) {
  at(0,0,1,1,swing)
  for(const s of [-1,1]){
    at(0,0,s,1)
    line('M11 97Q8 3 27 -4Q51 -13 61 100',9)
    d('M12 -14Q16 -21 25 -16L36 -15 39 -3 32 4 27 3 24 8 14 4Z',paper,ink,2)
    line('M18 -10L19 3M24 -10L27 4M31 -12L33 1',1.6)
    pop()
  }
  d('M-79 74L-52 78 -30 74 13 79 73 72 75 101 82 115 74 117 71 184 76 197 48 204 -55 207 -79 201 -75 155 -81 148 -76 136Z',paper,ink,2.6)
  d('M-76 78L-64 106 -70 146 -59 168 -41 146 -57 191 -25 199 -63 202 -77 199 -69 182 -74 153 -78 146 -73 122ZM74 103L59 142 70 162 60 187 26 195 72 194 65 180 74 154Z')
  etch('M-59 83L-42 77 -49 184 -18 207 -59 192 -63 147ZM54 82L73 140 41 197 66 196 72 100Z',-70,77,150,130,3,1.4)
  line('M-73 85L-4 90 73 83M-48 81L-40 150M37 174L54 126M-25 197L37 199',1.3)
  line('M-75 101L-11 106 78 98',5,red)
  for(const s of [-1,1]){
    at(0,0,s,1)
    box(51,78,10,16);box(7,80,9,18)
    pop()
  }
  pop()
}
function walk(t,laden) {
  const clock=t+(laden?16:0)
  const p=clock*5.58, beat=sin(p), step=cos(p*2)
  const zoom=laden?1.035+.83*ramp(1,17,t):.88+.155*ramp(0,16,t)
  const gap=laden?129:169-22*ramp(1,16,t)+8*sin(t*.59)
  at(800,480+1.9*step,zoom,zoom)
  c.translate(-800,-(laden?464+69*ramp(0,15,t):464))
  street(clock)
  const swing=.097*sin(p-.7), shift=5*beat
  const weight=540+step*4
  for(const side of [1,-1]){
    const dark=side===1, s=sin(p+(dark?0:2.77))
    const x=800-gap*side+shift, y=(dark?176:214)+4*step
    const w=dark?1:1.075, h=dark?1:.94
    at(x,y,w*side,h)
    oval(0,630,93,18,'#1011121e')
    d(`M-54 ${620-s*19}L-335 1005 -252 1020 16 678 143 1005 57 ${620+s*19}Z`,'#10111224')
    legs(s,p+(dark?0:2.77))
    c.rotate(.023*s)
    at(0,0,-1,1)
    sleeve(dark,95+6*s,322+s*27)
    pop()
    body(dark,t)
    const hx=laden?(gap-26)/w+7*s:98+6*cos(p)
    const hy=laden?(weight-y)/h-32:316-s*28
    sleeve(dark,hx,hy)
    pop()
  }
  if(laden){
    at(800+shift,weight)
    tote(swing)
    pop()
  }
  pop()
}
function printHand(left){
  if(!hands){
    const surface=typeof OffscreenCanvas!=='undefined'?new OffscreenCanvas(1840,1180):
      typeof document!=='undefined'?document.createElement('canvas'):null
    if(!surface){fist(left);return}
    surface.width=1840;surface.height=1180
    const saved=c
    c=surface.getContext('2d')
    c.lineJoin='round'
    for(let i=0;i<2;i++){
      at(120+i*920,190)
      fist(!i)
      pop()
    }
    c=saved
    hands=surface
  }
  c.drawImage(hands,left?0:920,0,920,1180,-120,-190,920,1180)
}
function touch(t) {
  const a=t*3.54, meet=ramp(4.5,11.3,t), lift=ramp(11,15.5,t)
  at(800+7*sin(a*.5),458+6*cos(a),.913+.014*t,.913+.014*t,-.009*sin(a*.5))
  c.translate(-800,-458)
  d('M-150 827L133 816 307 842 581 818 721 848 863 844 1043 851 1273 835 1792 803 1760 1341 -140 1360Z',paper,ink,4)
  line('M-113 867L117 845 305 881 585 859 729 876 1082 890 1396 863 1775 877',2)
  line('M-110 909L121 889 305 919 585 898 729 915 1082 929 1396 902 1775 916',13,red)
  etch('M110 826L300 850 394 1134 175 1071ZM1100 876L1285 841 1414 1099 1245 1067ZM668 863L740 856 903 1085 800 1113Z',70,829,1440,340,4,1.5)
  for(let j=0;j<2;j++) for(const side of [1,-1]){
    const left=side===1
    const x=mix(-52,8,meet)+2.5*sin(a*.5)
    const y=left?0:mix(39,21,meet)-16*lift+5*sin(a+.7)
    at(left?x:1600-x,y,side,1)
    if(j===0) printHand(left)
    else {
      const k = left?ramp(.8,5.8,t):ramp(4.4,10.3,t)
      finger(k*(left?1+.053*lift:.98-.093*lift),left,a)
    }
    pop()
  }
  pop()
}
export function paint(ctx,id,t,pulse) {
  c=ctx
  c.save()
  c.lineJoin='round'
  box(0,0,1600,1000,paper)
  if(id===10||id===11) rooms(t,id===11)
  if(id===14) touch(t)
  if(id===12||id===13) walk(t,id===13)
  pop()
  c=null
}
