import {Surface} from '../surface.js'
import {follow} from './lift.js'
const ink='#03060a', soot='#0b111a', lead='#233341', pewter='#536774', mist='#99aab2', white='#eaf3f3', gold='#ab914e'
let c,seed,cache,key,twig,leaf
paint.release=()=>{cache=key=null}
const {PI,sin,cos}=Math
const r=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
const ease=x=>(x=Math.min(1,Math.max(0,x)),x*x*(3-2*x))
function grad(x,y,X,Y,...stops){
  const g=c.createLinearGradient(x,y,X,Y)
  stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s))
  return g
}
function box(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function p(d,col=ink,edge,w=1){
  const a=typeof d==='string'?new Path2D(d):d
  if(col){c.fillStyle=col;c.fill(a)}
  if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke(a)}
  return a
}
function line(x,y,X,Y,col,w=1){
  c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()
}
function oval(x,y,w,h,col,a=0){
  c.fillStyle=col;c.beginPath();c.ellipse(x,y,w,h,a,0,PI*2);c.fill()
}
function at(x,y,a=0,s=1,v=s){c.save();c.translate(x,y);c.rotate(a);c.scale(s,v)}
function end(){c.restore()}
function clip(x,y,w,h){c.beginPath();c.rect(x,y,w,h);c.clip()}
function panel(x,y,w,h,radius,col){
  c.beginPath();(c.roundRect||c.rect).call(c,x,y,w,h,radius);c.fillStyle=col;c.fill()
}
function still(id,w,h,draw){
  if(typeof OffscreenCanvas==='undefined'){draw();return}
  if(key!==id){
    const old=c
    cache=new Surface(w,h)
    c=cache.getContext('2d')
    c.lineJoin=c.lineCap='round'
    draw()
    c=old;key=id
  }
  c.drawImage(cache,0,0)
}
function hardware(){
  seed=64
  box(0,0,1470,1400,grad(220,0,1460,0,ink,soot,lead,pewter,soot))
  for(let x=50;x<790;x+=113){
    box(x,0,26,1400,ink);box(x+27,0,4,1400,pewter)
    box(x+31,0,72,1400,grad(x+30,0,x+100,0,lead,soot,ink))
  }
  for(let x of [822,869,922,1260,1340,1433,1461]){
    box(x,0,14,1400,ink);box(x+15,0,2,1400,pewter)
  }
  box(944,0,305,1400,grad(925,0,1254,0,soot,lead,pewter,lead))
  for(let i=0;i<1250;i++){
    let x=700+r()*770,y=r()*1600-300,h=30+r()*550,m=sin(x*.13)*5
    p(`M${x} ${y}q${m} ${h*.55} 0 ${h}q${m+r()*6} ${-h*.5} 0 ${-h}`,r()<.63?'#03060a64':'#99aab237')
  }
  at(1100,700)
  panel(-107,-284,215,573,85,'#03060a99')
  panel(-98,-275,196,550,74,ink)
  panel(-93,-271,186,540,70,grad(-87,-16,90,11,pewter,ink,lead,ink,white))
  panel(-88,-267,176,533,65,grad(28,-261,-25,267,mist,lead,soot,pewter,lead))
  panel(-78,-257,156,514,59,ink)
  panel(-76,-255,152,510,57,grad(-75,0,75,50,lead,pewter,soot,lead))
  panel(-63,-210,128,425,40,grad(5,-201,16,216,soot,ink,pewter,white))
  panel(-59,-207,119,415,38,ink)
  panel(-49,-192,98,389,31,grad(-50,0,49,0,ink,soot,ink))
  p('M-53 175L-54 -161Q-53 -197 -24 -201Q-45 -178 -42 -135L-45 175Z',soot)
  for(let i=0;i<420;i++){
    let x=(r()<.5?-1:1)*(62+28*r()),y=-213+426*r()
    line(x,y,x-3*r(),y+20*r(),r()<.7?'#03060aac':'#eaf3f359',.2+1.2*r())
  }
  for(let y of [-232,234]){
    oval(1,y,13,13,ink);oval(0,y,11,11,pewter)
    oval(-1,y-2,9,8,lead);line(-8,y+4,8,y-5,ink,4);line(-7,y+6,7,y-2,mist,1.5)
    for(let j=0;j<7;j++)line(18+j*4,y+4,20+j*4,y-4,ink)
  }
  p('M62 -169L65 147L61 182L61 12Z M-86 -98L-82 -12L-87 156Z',mist)
  end()
  box(1461,0,9,1400,ink);box(1461,0,1.5,1400,white)
}
function wool(t,adult){
  const rib=adult?14:18
  at(-240,-89,.43+.05*sin(t*1.2),1,adult?.86:1)
  p('M-1100 -238Q-595 -222 -370 -159Q-328 -170 -309 -156C-245 -182 -149 -131 -111 -134Q-77 -153 -62 -119L-62 117Q-85 141 -123 124Q-147 158 -195 143C-245 180 -375 133 -523 170L-1100 200Z',grad(0,-158,0,166,'#d4bd75',gold,'#6a5430',ink),ink,6)
  p('M-827 6Q-383 112 -255 54L-307 94Q-158 73 -107 -74Q-96 -1 -141 86L-91 41L-95 111Q-179 149 -342 131L-762 163Z M-321 -145Q-241 -121 -247 39Q-287 -134 -381 -129Z M-149 -129Q-194 -91 -211 -37Q-204 -111 -149 -129', '#392f20')
  for(let j=-8;j<=8;j++){
    c.beginPath()
    for(let i=0;i<26;i++){
      let x=-653+i*20,y=j*15+13*sin(x*.014+j*.051)
      c.moveTo(x,y);c.quadraticCurveTo(x+14,y,x+18,y+8);c.quadraticCurveTo(x+5,y+8,x,y)
      c.moveTo(x,y+2);c.quadraticCurveTo(x+13,y+8,x+16,y+14);c.quadraticCurveTo(x+2,y+11,x,y+2)
    }
    c.fillStyle=j<1?'#4a331775':'#100f0c88';c.fill()
  }
  p('M-137 -115Q-110 -144 -71 -130L-8 -127Q8 -127 17 -106C39 -37 31 48 8 101Q4 119 -13 120L-102 124Q-127 126 -134 111C-110 22 -106 -75 -137 -115Z',grad(0,-132,0,124,'#e2cc8b',gold,'#79602e','#271e15'),ink,6)
  for(let j=-6;j<=6;j++){
    const y=j*rib
    p(`M${-118-9*cos(j*.9)} ${y}q48 -9 ${134+6*cos(j*.4)} -1q-81 -1 -136 9Z`,'#1e1817')
    for(let k=0;k<10;k++){
      const x=k*12-111
      line(x,y+3,x+6,y-3,'#271c0c',1.6)
      line(x+2,y+6,x+10,y+2,j<3?'#dcc37b':'#81683a',2)
    }
  }
  p('M-3 -122C29 -76 20 73 -11 114Q-6 127 11 110C45 41 36 -91 10 -118Z','#34281b',ink,3)
  end()
}
function hand(t,adult,bend){
  let skin=grad(-144,-153,-168,103,white,'#ccd8d9',mist,pewter,lead)
  at(-74,-94,-.25*(1-bend)+.015*sin(2*t))
  p('M-160 -57C-111 -65 -85 -45 -51 -68C-25 -83 -16 -94 6 -93Q41 -103 53 -85C63 -70 49 -52 28 -47Q12 -44 5 -31L-42 58L-182 -10Z',skin,ink,5)
  p('M56 -78Q39 -50 14 -56Q-6 -39 -63 -42L-82 14L-24 30Q-4 -31 25 -44Q51 -50 56 -78',pewter)
  p('M17 -89Q42 -95 50 -86L44 -75Q33 -70 15 -74Q10 -79 17 -89','#dce4e5',pewter,1.5)
  p('M-14 -84Q-17 -69 -9 -63L-12 -73L-7 -65Z M-20 -78L-16 -68L-21 -73Z',lead)
  end()
  let shape='M-320 -207Q-255 -150 -195 -149C-150 -148 -126 -140 -96 -128Q-62 -127 -44 -108L-8 -63L-13 -12L-26 51L-65 111Q-88 127 -112 114C-175 90 -199 42 -237 23L-320 -6Z'
  p(shape,skin,ink,6)
  p('M-276 -55Q-229 -9 -190 -8C-129 -3 -140 63 -78 38L-60 105Q-82 122 -109 111C-173 88 -210 32 -249 21Z',pewter)
  p('M-273 -40C-198 -15 -131 99 -85 93L-94 109Q-122 111 -194 51L-243 22Z',lead)
  for(let i=0;i<29;i++){
    let x=-204+i*3.8,y=35+i*2.8
    line(x,y,x+7+i*.49,y-14-17*sin(i*.12),lead,1.25)
  }
  if(adult){
    p('M-221 -113Q-144 -92 -94 -99L-127 -94Q-185 -94 -221 -113M-223 -81Q-168 -78 -75 -41Q-152 -63 -175 -65ZM-198 -49L-83 16L-135 -9Z M-176 -87Q-120 -70 -89 -81Q-112 -63 -176 -87',pewter)
    p('M-228 -105Q-176 -83 -114 -94Q-186 -74 -228 -105M-220 -68Q-132 -49 -87 -34L-164 -49Z',white)
  }
  for(let i=3;i>=0;i--){
    const k=bend+.035*sin(1.8*t+i*.68),x=[-75,-64,-70,-91][i],y=[-95,-42,14,65][i]
    const stretch=[1,1.09,.99,.8][i]*(adult?1.09:1)
    at(x,y,.23+.09*i-(1-k)*(.28-i*.04),stretch,adult?.88:1)
    const X=92+45*(1-k),Y=34+12*k
    p(`M-36 -25Q-3 -37 17 -29L65 -15Q${X+2} -8 ${X+4} 8L${X+10} ${Y}C${X+13} ${Y+25} ${X-23} ${Y+34} ${X-33} ${Y+12}L${X-43} 21Q16 22 -5 25L-31 17L-11 8L-50 -6L-15 -16Z`,grad(0,-25,3,50,i===0?white:i===3?mist:'#cad6dc',mist,pewter,lead,ink))
    p(`M-35 -25Q-3 -37 17 -29L65 -15Q${X+2} -8 ${X+4} 8L${X+10} ${Y}C${X+13} ${Y+25} ${X-23} ${Y+34} ${X-33} ${Y+12}L${X-43} 21Q16 22 -5 25L-31 18`,null,ink,4)
    p(`M-31 11Q-1 16 13 10L${X-37} 9L${X-22} ${Y}Q${X-4} ${Y+16} ${X+9} ${Y-8}Q${X+12} ${Y+23} ${X-17} ${Y+24}L${X-34} ${Y+10}L${X-43} 22Q-6 29 -31 11`,lead)
    p(`M${X+3} 9Q${X-10} 15 ${X-19} 13Q${X-8} 21 ${X+3} 9M${X+5} 16Q${X} 19 ${X-15} 20L${X-5} 21Z M44 -20Q38 -17 39 -12L47 -18Z M-11 -23L-1 -17L-15 -18Z`,lead)
    p(`M-18 -25Q-2 -31 22 -23L54 -13L14 -18Z M${X-17} -8Q${X+1} -6 ${X+2} 6L${X-4} 4Z`,white)
    for(let h=0;h<8;h++)line(X-37+h*4,26+h*.8,X-31+h*4,16+h*.4,lead,1)
    end()
  }
  wool(t,adult)
}
function closeDoor(t,adult){
  const reach=adult?1:ease(t/1.65),bend=adult?.92+.072*sin(t*1.7):ease((t-1)/1.25)
  const slide=adult?0:110*ease((t-1.9)/2.3)+86*ease((t-3.6)/3.6)+34*ease((t-7)/5)
  const x=870-slide,y=465
  box(850,0,650,1000,grad(800,0,1490,0,lead,white,white,mist))
  for(let i=0;i<6;i++){
    let bx=1100+i*100
    box(bx,0,32,1000,grad(bx,0,bx+32,0,soot,lead,pewter))
    for(let j=0;j<4;j++)box(bx,76+j*270,100,14,pewter)
  }
  at(Math.round(x)-940,0)
  still('metal',1340,1000,()=>{
    at(940,y,.045)
    at(-1100,-700)
    hardware()
    end();end()
  })
  end()
  at(x,y,.045)
  const sway=sin(t*1.8),dx=(reach-1)*260,dy=(reach-1)*140
  at(dx,dy)
  at(-35,65+(1-reach)*80,.013)
  c.globalAlpha=.72
  p('M-880 -550L-203 -164Q-47 -208 13 -150L-18 -96Q73 -74 -58 120Q-115 166 -216 54L-991 -114Z')
  end()
  at(5*sway-8,4*sin(t*1.37)-9,-.028*sway+(1-reach)*.16,adult?1.16:.92,adult?1.06:.98)
  hand(t,adult,bend)
  end()
  end()
  end()
  const shaft=620+sin(t*.9)*110+slide
  box(shaft-200,0,400,1000,grad(shaft-200,0,shaft+200,0,'#03060a00','#03060a09','#eaf3f321','#03060a12','#03060a00'))
  if(!adult)box(x+264,0,1236-x,1000,grad(x+264,0,x+500,0,'#eaf3f300',`rgba(234,243,243,${slide/610})`))
}
export function paint(ctx,id,t,start){
  c=ctx;c.lineJoin=c.lineCap='round'
  if(id===10||id===39)closeDoor(t,id===39)
  else house(t,id===40,start<120)
}
function grasses(x,y,size,wind){
  at(x,y,wind,size)
  for(let j=0;j<19;j++){
    const a=r()*3-1.5,h=22+57*r(),m=12+24*r()
    at((r()-.5)*24,0,a)
    p(`M0 0Q-10 ${-h*.8} ${m} ${-h}Q-4 ${-h*.71} 6 0`,r()<.68?ink:lead)
    end()
  }
  end()
}
function bush(x,y,l,h,color,count){
  c.beginPath()
  for(let j=0;j<count;j++){
    let a=r()*PI*2,d=Math.sqrt(r()),u=x+l*cos(a)*d,v=y+h*sin(a)*d
    c.moveTo(u,v)
    c.ellipse(u,v,2+r()*9,1+r()*3.6,(r()-.5)*1.6,0,PI*2)
  }
  c.fillStyle=color;c.fill()
}
function courtyard(rain){
  seed=34351
  box(0,0,1500,1000,ink)
  const edge=rain?904:1018
  at(0,0)
  clip(460,75,580,681)
  box(460,75,580,681,grad(0,80,0,610,rain?pewter:mist,white,white,white))
  for(let j=0;j<3;j++){
    let col=['#cfdbdc','#afbec4','#83969f'][j],d=`M410 600`
    for(let i=0;i<=128;i++){
      let x=410+5*i,y=338+j*49+39*sin(x*.013+j*.55)+13*cos(x*.041)+r()*7
      d+=`L${x} ${y}`
    }
    p(d+'L1050 600Z',col)
  }
  for(let i=0;i<300;i++){
    let x=410+r()*680,y=448+r()*79
    p(`M${x} ${y}l5 -42l5 42`,r()<.6?'#93a6af':'#afbec4')
  }
  for(let i=0;i<5;i++){
    let x=480+i*114,y=407+r()*44
    box(x,y,103,78,mist);box(x+21,y,34,53,pewter)
    p(`M${x-18} ${y+4}l40 -28h71l32 28Z`,pewter)
    line(x-16,y+6,x+124,y+6,lead,3)
  }
  box(632,249,7,254,lead)
  for(let j=0;j<3;j++){
    let y=260+j*21
    line(612,y,654,y+2,lead,4)
    for(let x of [616,649]){
      line(x,y,x,y-8,lead,4)
      p(`M443 ${y-85}Q535 ${y-35} ${x} ${y-8}Q834 ${y+43} 1088 ${y-103}`,null,lead,j===0?1.7:.8)
    }
  }
  for(let j=0;j<7;j++){
    let x=455+j*57,y=423+r()*37
    bush(x,y,51,36,pewter,160)
  }
  box(441,481,650,270,grad(0,480,0,750,white,mist,white,mist,lead))
  for(let i=0;i<510;i++){
    let x=438+620*r(),y=482+r()*264
    line(x,y,x+50*r(),y-.7, r()<.4?'#eaf3f382':'#53677482',r()*2)
  }
  for(let i=0;i<8;i++){
    at(748+sin(i*2)*24,493+i*15+i*i*2.45,.02*cos(i),.27+i*.15)
    p('M-98 0L-67 -13L58 -16L90 -10L109 -1L103 7L65 11L-80 9L-98 5Z',lead)
    p('M-98 0L-65 -13L57 -16L92 -8L107 -2L76 3L-62 6Z',i%2?pewter:mist)
    p('M-88 -1L-57 -12L64 -14L34 -10L-30 -9Z',white)
    for(let j=0;j<9;j++){
      let x=r()*122-75,y=r()*11-9
      line(x,y,x+12*r(),y,lead,1)
    }
    end()
  }
  for(let f of [-1,1]){
    at(750,0,0,f,1)
    p('M77 505L77 414L357 304L355 695L225 659Z',lead)
    p('M62 426L62 411L349 282L349 338Z',ink)
    p('M55 417L70 397L348 261L363 273Z',pewter)
    for(let i=0;i<28;i++){
      let x=64+i*9,y=406-i*4.3
      line(x,y,x+5,y+6+i*.3,ink,2+i*.16)
      line(x+3,y-2,x+9,y+i*.26,white,1)
    }
    for(let i=0;i<20;i++){
      let x=72+i*14,y=423-i*4.9
      line(x,y,x,y+72+i*10,soot,4)
      line(x+6,y,x+6,y+63+i*10,pewter,2)
    }
    for(let i=0;i<11;i++){
      let x=102+i*22,y=495+i*14
      bush(x,y-14,32+i*4,22+i*4,soot,135)
      bush(x,y-29-i*2,32+i*4,11+i*2,lead,48)
      at(x,y+.25*i,0,.5+i*.13)
      p('M-40 8L-29 -13L-7 -21L20 -17L35 -8L41 12L24 20L-27 17Z',ink)
      p('M-38 7L-27 -12L-7 -20L21 -16L5 -13L-11 -6Z',pewter)
      end()
    }
    end()
  }
  p('M1043 626Q921 549 927 444C927 365 889 338 902 246Q880 212 828 198C782 190 779 153 737 155Q656 145 596 186Q655 129 740 138C796 135 787 164 837 174L892 184Q851 129 876 69L892 80Q879 135 932 181L958 238L948 311Q999 275 1044 277Q976 300 959 344C941 407 971 488 1040 524Z',ink)
  p('M900 213Q850 142 865 101Q868 145 913 177L945 202L922 200L936 251L918 226L923 290L910 244Z M939 325Q919 391 949 460Q940 388 939 325',lead)
  for(let i=0;i<20;i++){
    let x=500+r()*500
    bush(x,112+49*r(),71,39,ink,240)
  }
  for(let i=0;i<42;i++){
    let x=475+r()*178,y=190+r()*100
    if(x>568&&y>230)continue
    bush(x,y,40,22,i%2?lead:soot,85)
  }
  p('M496 321Q566 242 638 202Q589 243 539 315L526 383Z',ink)
  at(605,522)
  p('M-34 22Q-11 11 -15 -41L-26 -45L-27 -53L-20 -60L-22 -95L-45 -93Q-19 -109 -11 -121L-6 -124Q-14 -130 0 -140Q12 -131 7 -124L15 -119Q22 -106 44 -94L24 -93L21 -60L28 -56L27 -48L15 -44Q8 10 31 22Z')
  box(-13,-89,27,27,mist);box(-8,-85,17,23,white);box(-1,-89,3,27,lead)
  p('M-40 -96L-14 -119L-3 -122L9 -116L-9 -115L-18 -107Z M-24 -55H21L19 -51H-23Z M-15 -39Q-9 -22 -18 8L-8 1L-8 -39Z',pewter)
  end()
  for(let i=0;i<12;i++){
    grasses(478+12*i,559+r()*33,1.22-i*.06,-.12)
    grasses(850+15*i,542+r()*51,.6+i*.04,.1)
  }
  for(let i=0;i<16;i++){
    let x=432+i*43
    p(`M${x} 90l3 28q16 15 40 0v-29Z`,soot)
    line(x+3,119,x+42,118,lead,2)
  }
  end()
  for(let side of [-1,1]){
    at(side===1?edge:490,0,0,side,1)
    box(0,85,651,677,ink)
    box(1,111,4,615,pewter);box(14,97,34,620,soot)
    box(22,103,1,611,lead)
    for(let i=0;i<12;i++){
      let x=57+52*i
      box(x,125,42,472,grad(57,110,555,520,lead,soot,ink,soot))
      box(x,125,2,472,lead)
      for(let j=0;j<6;j++)box(x,109+j*83,46,7,ink)
      box(x,618,40,82,soot)
    }
    panel(14,405,17,86,7,lead)
    panel(16,408,13,80,6,ink)
    for(let i=0;i<190;i++){
      let x=6+r()*436,y=120+r()*590
      line(x,y,x+.4,y+58*r(),r()<.74?'#03060a90':'#53677437',r()*1.8)
    }
    end()
  }
  box(0,0,1500,109,ink)
  for(let j=0;j<5;j++){
    box(0,73+j*7,1500,2,j%2?soot:lead)
    box(0,716+j*8,1500,7,ink)
    box(0,716+j*8,1500,1.5,j%2?pewter:lead)
    box(491,716+j*8,edge-491,1.8,j%2?white:mist)
  }
  box(0,756,1500,245,grad(0,756,0,1000,soot,ink,ink))
  p(`M490 756L${edge} 756L${edge+160} 1000H330Z`,grad(0,756,0,1000,pewter,lead,soot))
  p(`M620 756L${edge-53} 756L${edge+36} 1000H521Z`,grad(0,756,0,997,mist,pewter,lead))
  for(let j=0;j<1200;j++){
    let x=r()*1500,y=756+r()*245
    line(x,y,x+r()*192,y-.5,r()<.6?'#03060a77':'#99aab233',.3+r()*2.5)
  }
  for(let i=-5;i<=5;i++)line(750+i*129,756,750+i*250,1000,ink,3)
  for(let y of [793,873,987]){
    line(0,y,1500,y,ink,5)
    line(0,y+3,1500,y+3,lead,1)
  }
  for(let i=0;i<2;i++){
    at(590+i*66,726-i*6,.07+i*.08,.88)
    p('M-25 -14Q-15 -46 19 -29Q35 -21 32 13Q25 32 -25 22Q-40 16 -25 -14Z',ink,pewter,1)
    p('M-28 5Q-28 -26 -10 -30Q18 -42 30 -16L29 7Q7 -3 -28 5',lead)
    p('M-27 0Q3 -35 25 -15Q22 -22 13 -26Q-16 -39 -27 0 M-23 13Q0 25 30 12L22 20Q2 26 -23 13',mist)
    p('M-21 -17Q6 -24 20 -17L25 -11L-25 -11',ink)
    end()
  }
}
function leg(side,phase){
  let stride=sin(phase)*side
  let lift=Math.max(0,-side*cos(phase)),bend=lift*lift*32
  let x=side*(23+5*stride+8*lift),y=-21-stride*20-bend
  at(x,y,-side*.11)
  p('M-17 -21L16 -20Q25 -5 24 14L17 20L-17 19L-21 13Z')
  p(`M-16 10Q2 ${10-bend} 19 9L19 16Q3 19 -16 15`,lead)
  end()
  at(side*22,-226,.027*sin(phase),side,(226+y)/210)
  p('M-27 0L33 0Q38 63 24 104L28 126L24 135Q29 168 22 186L24 208L-17 209L-22 198L-18 192L-20 126L-16 111L-21 95Z')
  p('M25 17L26 74L16 103L26 121L0 100L12 103L-7 73L15 91Z M-14 135L17 114L-11 141L-7 180Z M-14 198L17 184L12 192L21 198Z',soot)
  p('M34 11Q30 85 19 95L27 66Z M26 137L19 188L20 145Z',pewter)
  end()
  if(bend>2){
    at(x,y+9)
    oval(0,1,17,6+bend*.37,soot)
    for(let i=-11;i<14;i+=5)line(i,-6,i+1,5,lead)
    end()
  }
}
function carry(t){
  const phase=t*5.05,step=sin(phase),s=.38+.69*Math.exp(-t*.16),sway=cos(phase)
  const x=764+step*7*s+22*sin(t*.55),y=507+236*Math.exp(-t*.31)
  at(x,y,0,s)
  p('M-53 -26L-12 -20L1 85L15 -15L49 -26L72 108L53 164Q147 215 119 273L144 397L-173 487L-200 325L-104 273Q-171 244 -108 165L-84 133Z',grad(0,-12,0,446,'#03060ac9','#03060a05'))
  oval(0,-2,83,11,'#03060a7f')
  leg(1,phase);leg(-1,phase)
  at(0,5*cos(phase*2),-.026*step)
  at(57,-347,.075-.16*step,1,.94+.06*sin(phase))
  p('M-3 0L23 4L28 58Q40 123 29 157Q37 174 30 191L16 204L7 201L12 181L6 189L5 170Q16 150 11 124Q-3 89 -3 64Z')
  p('M23 76Q30 107 25 151L33 124Z M27 183L24 195L29 190Z',pewter)
  end()
  p('M-29 -210L-50 -217Q-64 -239 -44 -250L-51 -313L-77 -301Q-97 -338 -80 -355L-35 -380L-28 -396L27 -393L35 -378Q72 -366 79 -354Q92 -338 91 -295L55 -286L47 -271L58 -247L52 -237L58 -224L48 -215Z',grad(-52,0,95,-20,ink,soot,lead,'#778991'),ink,4)
  p('M-71 -352L-19 -373Q15 -361 51 -367L29 -352L2 -352L46 -313L19 -333L54 -284L22 -304Q27 -261 46 -242L8 -258L47 -225L-51 -223L-48 -289Z')
  p('M-22 -381Q59 -381 74 -353L41 -366L17 -365Z M64 -356Q83 -345 88 -302L59 -296L79 -306L69 -334L64 -317Z M49 -280L51 -257L36 -281Z M19 -219L51 -224L35 -233L52 -230L54 -219Z',mist)
  p('M-50 -311Q-34 -280 28 -274L-6 -286L23 -287Q-19 -304 -34 -321Z M-33 -239L20 -248L-24 -249Z',lead)
  for(let i=0;i<12;i++)line(42+i,-359,64+i,-334+i*3,soot,1.3)
  at(2,-392,.11+.046*sin(phase*.5))
  p('M-26 7L-30 -15Q-46 -30 -35 -44Q-47 -76 -22 -87Q-7 -96 19 -88Q44 -83 37 -45Q50 -40 34 -17L28 -13L25 10Z')
  p('M-37 -48Q-45 -67 -28 -79L-39 -77Q-28 -93 -7 -91L-13 -96Q18 -93 30 -83Q40 -74 41 -49L36 -60L36 -35L27 -17L1 -12L6 -17L-18 -13Z')
  p('M-31 -78Q-11 -92 7 -86L-14 -83L3 -82L-25 -72Z M17 -84Q39 -79 34 -52Q31 -72 17 -75L30 -72Z M36 -38Q46 -47 35 -24L39 -38Z',lead)
  p('M-27 -1Q3 6 28 -2L34 14L-9 9L-32 17Z',pewter,ink,3)
  end()
  at(-62,-355,.07*step)
  at(-29,89,.3*step)
  p('M-14 -10L16 -3Q20 18 8 53L-15 54Q-19 16 -14 -10Z')
  p('M-19 37L9 41L9 64L-20 62Z',mist)
  p('M-18 53L8 54Q21 72 -2 77L-33 70Q-47 63 -37 58Z')
  line(-37,65,-7,73,pewter,2)
  end()
  p('M-47 39L28 26L48 80L37 96L-51 103L-60 95Z')
  p('M-26 52L-44 96L-25 86L-29 96L-16 95Z M6 61L9 93L23 92Z',lead)
  p('M-31 -27Q-64 -21 -59 24L-55 53L-13 66L24 52L19 18L38 9Q70 13 86 -10L79 -28Q41 -17 21 -25Z','#594a2b',ink,4)
  p('M-32 -24Q-49 -19 -57 9L-53 41L-49 15L-42 35L-40 11L-30 22L-34 49L-6 38L-18 45L16 47L14 15L7 7L35 5Q59 15 81 -5L77 -23L43 -15Z',soot)
  p('M-57 11Q-57 -31 -33 -23L-47 -15Z M14 -24L51 -18L74 -23L76 -16L60 -12L38 -13Z',gold)
  p('M75 -24L88 -31Q94 -33 94 -24Q106 -32 112 -20L108 -11L92 -7L80 -7Z',pewter,ink,2.5)
  line(94,-16,109,-20,ink,1.8);line(96,-12,107,-15,ink,1.5)
  at(-8,-42,-.24+.045*sin(phase))
  p('M-39 33Q-44 9 -40 -7Q-37 -37 -4 -40Q29 -42 38 -20L42 22L33 20L37 27L11 28L18 25L-7 35L-5 30L-38 37L-33 25Z')
  p('M-39 21Q-45 -32 -10 -35Q-29 -24 -29 -3L-34 -13Z M-31 14L-20 -4L-26 15Z M-20 -26Q8 -48 31 -18Q12 -32 -2 -28L4 -31Z',lead)
  end()
  end()
  p('M-62 -308Q-61 -284 -82 -276Q-63 -260 -7 -272L10 -267L4 -245Q-56 -232 -100 -255Q-115 -272 -99 -304Z')
  p('M-93 -278Q-90 -254 -19 -260L-36 -253Q-85 -253 -93 -278Z M-8 -270L11 -279L27 -276L9 -270L32 -269L34 -265L13 -263L36 -258L31 -254L16 -256L29 -249L24 -246L6 -251L-6 -246Z',lead)
  end()
  end()
}
function bough(x,y,l,a,n,t){
  at(x,y,a+.058*sin(t*1.55+x*.12+y*.05+n),l/100)
  p(twig??=new Path2D('M-2 2Q40 6 102 -21Q47 1 -2 -3Z'))
  if(n){
    bough(94,-18,69,-.26,n-1,t+.8)
    bough(63,-8,67,.67,n-1,t)
    bough(38,-4,48,1.09,n-1,t+.3)
  }else{
    for(let k=0;k<5;k++){
      at(96-k*17,-18+k*4,.38+sin(k*47)*1.25+.21*sin(t*2.1+k),.65+.4*sin(k*2.51))
      p(leaf??=new Path2D('M0 0L17 6L16 -17L27 0L51 -19L39 5L71 1L38 16L54 28L27 21L24 37L14 14Z'),k%3?ink:lead)
      end()
    }
  }
  end()
}
function weather(t,rain,edge){
  seed=5631
  at(0,0);clip(490,113,edge-490,605)
  bough(885,192,111,2.93,3,t)
  bough(861,152,98,.29,3,t+1)
  bough(532,211,106,-.4,3,t-.6)
  bough(946,302,79,2.78,2,t+2)
  for(let j=0;j<4;j++){
    grasses(524+28*j,576+j*4,.71,.22*sin(t*1.6+j*.56))
    grasses(869+29*j,571+j*4,.86,.22*sin(t*1.6+j*.56))
  }
  if(rain){
    for(let j=0;j<340;j++){
      let speed=410+r()*423,y=(r()*670+t*speed)%670+90
      let x=485+r()*545-y*.145+26*sin(t*.91+j*.003)
      line(x,y,x+6,y-speed*.061,j%3?'#eaf3f3ce':'#53677486',.8+r())
    }
    for(let i=0;i<49;i++){
      let q=(r()+t*(.53+r()*1.2))%1,x=504+399*r(),y=515+r()*200
      c.globalAlpha=(1-q)*.86
      c.strokeStyle=i%3?white:lead
      c.beginPath();c.ellipse(x,y,1+q*33,1+q*5,0,0,PI*2);c.stroke()
      line(x-4*q,y,x-12*q,y-34*q*(1-q),white,1.2)
      line(x+5*q,y,x+12*q,y-54*q*(1-q),white,1.5)
    }
    c.globalAlpha=1
    for(let j=0;j<21;j++){
      let x=497+j*21,y=((t*(.6+r()*.8)+r())%1)**2
      line(x,118,x+2,123+15*r(),white,2)
      oval(x-48*y,122+y*634,1.6,3+y*13,white,.08)
    }
  }else{
    for(let j=0;j<12;j++){
      let a=(t*.18+r())%1
      at(523+r()*387+74*sin(a*6+j),160+464*a,a*7+j,1,sin(a*12+j))
      p('M-8 0Q1 -7 8 0Q0 4 -8 0',j%2?white:pewter)
      end()
    }
  }
  end()
  for(let j=0;j<46;j++){
    let y=758+r()*165,x=510+332*r()
    line(x,y,x+45*r()*sin(t*(1+r())+j),y+.4,'#eaf3f342',1+r()*2)
  }
  let a=541+174*sin(t*.76)
  box(490,113,edge-490,604,grad(a,678,a+316,566,'#03060a40','#03060a00','#eaf3f31a','#03060a10','#03060a33'))
}
function house(t,rain,childhood){
  still(rain?'night':'morning',1500,1000,()=>courtyard(rain))
  weather(t,rain,rain?904:1018)
  if(!rain){
    carry(t)
    if(childhood)follow(c,t)
  }
}
