const {sin:S,cos:C,PI,abs:A} = Math
const ink='#060910', blue='#0d2a35', cold='#28505a', teal='#5d9a98', cream='#fff3cf', sun='#ffca73', gold='#de9143', red='#ef482f', rust='#973c26'
let g, cache, last, focus
const cut=x=>Math.max(0,Math.min(1,x))
function ramp(a,b,t){let x=cut((t-a)/(b-a));return x*x*(3-2*x)}
function beat(t,a,d){return Math.exp(-(((t-a)/d)**2))}
function seed(n){return ()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)}
function go(x=0,y=0,r=0,s=1,q=s){g.save();g.translate(x,y);if(r)g.rotate(r);if(s!==1||q!==1)g.scale(s,q)}
function back(){g.restore()}
function tint(o){g.globalAlpha*=cut(o)}
function stops(k,cs){cs.forEach((c,i)=>k.addColorStop(i/(cs.length-1),c));return k}
function grad(x,y,u,v,...cs){return stops(g.createLinearGradient(x,y,u,v),cs)}
function glow(x,y,r,c){return stops(g.createRadialGradient(x,y,0,x,y,r),[c,c.slice(0,7)+'00'])}
function p(d,f,s,w=1){let k=typeof d==='string'?new Path2D(d):d;if(f){g.fillStyle=f;g.fill(k)}if(s){g.strokeStyle=s;g.lineWidth=w;g.stroke(k)}return k}
function l(d,s,w=1){p(d,null,s,w)}
function e(x,y,a,b,f,r=0){let k=new Path2D();k.ellipse(x,y,a,b,r,0,PI*2);p(k,f)}
function box(x,y,w,h,f){g.fillStyle=f;g.fillRect(x,y,w,h)}
function clip(k){g.save();g.clip(k)}
function sparkle(x,y,s,v=1){
 go(x,y,0,s,s*v);e(0,0,65,65,glow(0,0,65,'#fff2ac9a'))
 p('M-75 0 Q-3 -1 0 -55 Q2 -1 73 0 Q2 2 0 55 Q-2 2 -75 0',cream);back()
}
function grit(n){
 let r=seed(n)
 for(let i=0;i<10000;i++){
   let x=r()*1650-25,y=r()*1040-20
   box(x,y,1+r()**5*13,.5+r()*2,i%2?'#ffeabb17':'#0623321b')
 }
}
function dust(t,n=85){
 let r=seed(525)
 for(let i=0;i<n;i++){
   let x=r()*1600+22*S(i+t*.68)+t*4,y=(r()*1010+t*(3+r()*8))%1010,b=r()**3
   if(S(i+t)>.1)e(x,y,.6+b*3,.4+b,gold+'96',i+t)
 }
}
function room(id){
 const m=id===13,r=seed(904)
 go(m?1600:0,0,0,m?-1:1,1)
 box(-50,-50,1700,1100,grad(450,730,1220,70,ink,'#0c3443','#16626a','#609c93'))
 for(let i=0;i<480;i++){
   let x=r()*1500
   box(x,-20,r()**7*32+1,1050,r()>.5?'#040e1717':'#6cc4b411')
 }
 for(let x of [40,324,633,909]){
   box(x,0,13,1000,'#02121c77');box(x+13,0,2,1000,'#71b5a253')
   p(`M${x+40} 740 v-580 l192 -24 v604Z`,null,'#03212e88',5)
 }
 go(m?955:1060,0,-.055)
 box(-50,-70,50,920,blue);box(-25,-70,4,940,teal)
 box(0,-50,690,830,grad(0,560,0,20,'#5fc5c0','#dbede0','#fffad4'))
 for(let i=0;i<75;i++){
   let x=r()*760,y=390-r()*90
   box(x,y,r()*58+7,300,r()>.5?'#12627335':'#538c9c48')
 }
 for(let i=0;i<400;i++){
   let x=r()*750,y=557+r()*175
   box(x,y,r()*52,1+r()*4,r()>.5?'#fffdda99':'#167d8d88')
 }
 for(let x of [0,88,330,352,598]){
   box(x,-40,18,820,grad(x,0,x+18,0,'#05222c','#19515b',cream))
   box(x+18,-40,4,820,'#fff9ce')
 }
 box(0,183,700,17,blue);box(0,196,700,4,cream)
 box(-90,733,850,48,blue);box(-86,730,840,10,sun)
 back()
 p('M1010 38L1200 -10L405 938L-90 1010L-90 730Z',grad(1100,210,339,805,'#fff1ba6b','#ffce7b05'))
 p('M1340 30L1740 -50L460 1000L260 1000Z','#fff1a91f')
 for(let i=0;i<36;i++){
   let x=970+r()*730
   p(`M${x} 0l${r()*30} 0 -1030 1010Z`,'#fff2c311')
 }
 p('M-60 768 L1660 863V1080H-60Z',grad(0,795,0,997,blue,ink))
 for(let i=0;i<7;i++)l(`M-70 ${760+i*8}l1760 ${108-i*4}`,i===0?gold:'#38717966',i===0?4:2)
 if(!m){
   p('M-80 -20H470 Q412 64 340 100 Q257 220 282 500 L607 700 L583 1090H-80Z','#020912c9')
   p('M-50 364L433 451L406 498L-50 414Z',ink)
   l('M-30 362L433 451L400 460M-30 414L400 494','#a5834d',3)
   for(let i=0;i<12;i++)l(`M${31+i*27} 440v260`,'#61473669',3)
 }
 back()
 e(m?352:1250,170,560,560,glow(m?352:1250,170,560,'#fff2a152'))
 if(m)piano()
 grit(id)
}
function background(id,make){
 if(last!==id||!cache){
   release()
   cache=typeof OffscreenCanvas==='function'?new OffscreenCanvas(1600,1000):document.createElement('canvas')
   cache.width=1600;cache.height=id===12||id===15?1400:1000
   let live=g;g=cache.getContext('2d');g.lineJoin=g.lineCap='round';make(id)
   if(cache.height>1000){
     g.clearRect(0,1000,1600,400)
     go(300,1190,0,1.5);drawFiddle();back()
   }
   g=live;last=id
 }
 g.drawImage(cache,0,0,1600,1000,0,0,1600,1000)
}
export function release(){cache=focus=null;last=null}

function braid(t,k,sw){
 let r=seed(14)
 go(-141,60,.28+sw,1.08)
 for(let i=0;i<11;i++){
   let a=i%2?1:-1,w=1-i*.044
   go(0,0,0,a*w,1)
   p('M-28 -19 Q-55 3 -28 34 Q-3 54 23 51 L39 25 Q1 19 -28 -19Z',grad(-36,12,32,21,ink,'#18323a',ink),ink,5)
   for(let j=0;j<6;j++){
     let v=r()*18
     l(`M${-25-v/2} ${-14+v} Q${-35+v} ${24+v*.3} 26 ${49-v}`,j===0&&a===1?gold:'#4765736a',r()*2+.5)
   }
   back()
   g.translate(0,31);g.rotate(.056*S(4*t-i*.35)*k-.027-.1*sw)
 }
 go(0,9,.21*S(8*t))
 p('M-19 -8Q-32 61 -3 96Q-9 56 7 54L9 83Q30 42 18 -8Z',ink)
 l('M-16 2Q-22 48 -14 65M10 6Q25 40 14 79',cold,3)
 for(let j of [-1,1]){
   go(0,0,j*.25*C(t*5),j,1)
   p('M-4 -3Q30 -48 67 -38Q82 -12 56 -11L11 0Q52 9 73 48L54 41L46 62Q31 24 0 6Z',j<0?'#bd231c':red)
   p('M4 -3L56 -31 Q28 -11 4 -3M8 4L40 20L57 43Z','#841615')
   l('M4 -8 Q43 -47 64 -37',sun,2);back()
 }
 e(0,0,18,14,red);back();back()
}
function eye(x,y,scale,op,gl,brow,smile){
 go(x,y,0,scale,1)
 p(`M-54 -11Q-25 ${-30-brow} 24 ${-13-brow}L42 9Q9 -5 -24 6Z`,'#62252445')
 p(`M-55 ${-22-brow*.5}Q-28 ${-49-brow} 39 ${-24-brow}L41 ${-17-brow}Q-19 ${-35-brow} -55 ${-22-brow*.5}`, '#321c1d')
 l(`M-44 ${-30-brow*.6}Q-29 ${-50-brow} 21 ${-32-brow}`,'#4d2421',1.6)
 let h=op*21,base=-smile*7
 let k=p(`M-40 1Q-14 ${base-h*1.38} 31 1Q-7 ${base+h} -40 1`,op>.09?'#e2ccae':null)
 if(op>.09){
   clip(k);e(-5+gl,-3,14,17,'#251f1e');e(-5+gl,3,10,10,'#724637');e(-5+gl,-3,8,12,ink)
   e(1+gl,-7,4,3,cream);e(-9+gl,4,1.8,1.8,sun);back()
 }
 p(`M-52 -7Q-43 2 -32 -5Q-10 ${base-h*1.54-5} 32 2Q-4 ${base-h*1.27} -31 4Z`,ink)
 l(`M-46 -12L-31 1M-34 10Q-12 ${20-12*smile} 7 11`,'#692f25',2)
 l(`M-27 15L-6 14`, '#ffe4ab94',2)
 if(smile>.55)l('M-43 4l-16 3M-45 9l-10 7','#733424',1.6)
 back()
}
function nell(t,laugh,k,sm,op,gl,brow,sw){
 let r=seed(46),jaw=laugh?30*k:3
 p('M-134 117 C-241 24 -211 -174 -79 -211C56 -252 184 -153 170 -22L122 69Z',ink)
 braid(t,k,sw)
 let face=p(`M-119 -56 Q-101 -177 14 -160 Q138 -161 149 -59Q145 -17 151 2C168 62 132 ${109+jaw} 80 ${140+jaw} Q52 ${158+jaw} 15 ${145+jaw} Q-37 ${130+jaw} -81 80L-120 60Z`,grad(-111,60,136,-18,'#462928','#9d5440','#da8760','#ffc881'),ink,3)
 clip(face)
 p(`M-118 -96L150 -106L161 -64L131 -76L116 -49L99 -56L65 -41L42 -54L5 -45L-10 -63L-29 -45L-69 -28L-57 27L-75 47Q-44 ${110+jaw} 53 ${153+jaw} L-146 159Z`,'#401c2377')
 p(`M142 -86L148 9L123 35L140 46L115 87L75 ${134+jaw}L121 ${111+jaw}L170 66L172 -130Z`,'#ffe1a0')
 e(-12,35,83,68,glow(-12,35,83,'#f54f2a82'));e(120,37,43,32,glow(120,37,43,'#f5633754'))
 p('M-31 9L24 13L47 32L11 27L-12 33Z','#ffc28366')
 for(let i=0;i<55;i++){
   let x=-100+r()*76,y=r()*87+5
   l(`M${x} ${y}l${r()*15+5} 20`,'#36172938',1+r())
 }
 for(let i=0;i<35;i++)e((i%3===0?101:-20)+r()*45,r()*19+23,r()*1.6+.4,r()+.5,'#6c2a209b')
 back()
 go(-112,25,-.19)
 p('M25 -23C-26 -65 -51 -15 -14 25C6 51 19 43 24 32',grad(0,-15,-10,32,'#cc754d','#873932'))
 p('M-16 2Q-24 -37 10 -17L11 15L-2 22L1 5Q-15 -19 -16 2','#672a27')
 l('M-24 -15 Q-18 -35 0 -26',gold,2);back()
 eye(-2,1,1,op,gl,brow,sm)
 eye(116,-4,-.76,op,-gl*.67,brow*.44,sm)
 p('M60 -12L74 15L88 36Q82 46 66 47L47 38L61 35Z','#772e23aa')
 p('M67 -13L79 22L88 33L70 36L56 32L68 26Z','#ffcc89')
 p('M46 37Q50 32 60 40L55 41M74 42L84 38L78 43Z','#5d211d')
 l('M69 32L80 31',cream,3)
 let j=sm,top=72-12*j,d=8+38*j,bt=top+(laugh?jaw+21:2)+6*j, f=laugh?0:ramp(3.58,4.88,t)
 go(60,0,-.038)
 go();tint(1-f)
 p(`M${-d-12} ${top+6-12*j}Q-17 ${top-10} 0 ${top-5} Q12 ${top-11} ${d+6} ${top+6-12*j} Q0 ${bt+26} ${-d-12} ${top+6-12*j}`, '#ad4130')
 let mouth=p(`M${-d-12} ${top+5-10*j} Q-12 ${top-3+8*j} ${d+7} ${top+5-10*j} C${d-6} ${top+4} 24 ${bt+9} -4 ${bt+6} Q-28 ${bt+6} ${-d-12} ${top+5-10*j}`, '#351218')
 if(laugh||j>.35){
   clip(mouth)
   if(laugh)e(-15,bt+5,36,16,'#bd4537',-.17)
   for(let i=-3;i<3;i++){
     let x=i*17,dy=top+18-A(i+.5)*3
     p(`M${x+1} ${top-6}v${dy-top+2}q1 5 15 3l1 -23Z`,i===0||i===-1?cream:'#e6caa2')
   }
   box(-1,top,3,21,'#451913');back()
 }
 l(`M-15 ${bt+11}Q1 ${bt+16} 14 ${bt+10}`,'#ffaf72',3)
 back()
 if(f>0){go();tint(f)
   p('M-33 85Q-3 57 27 80L30 83Q5 78 -7 81Z','#ae4436')
   l('M-32 85Q-8 67 30 83','#501c1c',3)
   l('M-15 87Q-6 84 8 85','#ffc998',3);back()}
 if(j>.5)l(`M${-d-12} ${top-11}q-5 3 -6 10`,'#89312a',2)
 back()
 p(`M-147 56C-199 4 -201 -91 -163 -148C-117 -222 -18 -241 62 -207Q166 -188 167 -73L171 -57L150 -72L156 -53L129 -69L128 -59L104 -62L91 -91L93 -61L43 -62L33 -83L32 -61L-22 -64L-13 -97L-35 -56L-60 -62L-57 -80Q-72 -48 -73 17Q-94 10 -105 -4Q-138 -18 -147 56Z`,grad(-94,-190,6,-39,'#112b35',ink,'#171318'))
 p('M-172 -95Q-132 -217 3 -210L-77 -179L-48 -182L-152 -99L-121 -115L-166 -36Z','#27404a')
 p('M-64 -198Q62 -244 135 -157L94 -179L143 -120L82 -168L98 -141L29 -189L50 -179Z','#85432b')
 l('M-73 -200Q42 -244 121 -174Q173 -143 168 -60',sun,5)
 for(let i=0;i<64;i++){
   let x=r()*297-140,y=-59-r()*13+(x<-60?64:0),a=-207+r()*28
   l(`M${x*.28-24} ${a}Q${x+8+S(i)*24} ${-203+x*x*.002} ${x+2*S(t*4+i)} ${y}`,x>94?'#ffbb5d66':i%3?'#32627447':'#050610ad',.5+r()*1.9)
 }
 l(`M-154 102Q-257 -124 -64 -207M-189 -11C-217 -107 -120 -214 -6 -221M-107 0Q-83 31 ${-96+sw*14} 62`,ink,2)
 l('M-25 -219 Q81 -252 153 -145M48 -206Q179 -147 181 -39',gold,1.5)
}
const bout='M-189 0 C-195 -104 -96 -138 -31 -93 L-14 -94 C-28 -63 46 -53 59 -80L70 -76C137 -102 173 -47 172 0 C177 66 108 98 64 78 L53 83 C45 59 -15 50 -19 95 L-35 92 C-117 140 -199 95 -189 0Z'
function fiddle(){g.drawImage(cache,0,1001,1080,397, -200,-126,720,397/1.5)}
function drawFiddle(){
 let r=seed(409)
 p('M-12 -26L378 -16L454 -26L471 17L392 24L67 37Z',grad(250,-25,250,31,sun,'#823626','#3a1215'))
 p('M373 -20L474 -32L477 9L375 12Z','#541e19')
 for(let i=0;i<4;i++){
   go(389+i*21,-4,-.12,1,i%2?-1:1)
   p('M4 0L6 26Q21 35 9 47L-7 48Q-21 35 -6 26L-5 0Z',ink)
   l('M3 29L8 35L5 44','#946b4d',2);back()
 }
 e(487,-10,31,28,'#aa4521')
 l('M453 -25C522 -71 537 28 482 15C454 7 478 -37 497 -12Q502 -2 490 -2','#3f1715',7)
 l('M453 -33Q502 -55 514 -14M473 -1Q478 -25 492 -17',sun,3)
 go(0,17);p(bout,grad(-160,0,172,0,'#391313','#922918','#471417','#401113'),ink,6);back()
 let body=p(bout,grad(-90,-116,56,103,'#ffbe58','#bd4921','#67201a','#c25224','#491719'),ink,5)
 clip(body)
 for(let i=0;i<96;i++)box(-206,-114+226*r(),410,.6+r()*1.6,i%2?'#42131236':'#ffbf642a')
 p('M-168 -52Q-109 -127 -40 -81L-77 -85L-33 -65L-88 -74L-124 -45Z M76 -64Q135 -82 159 -22L124 -38Z','#ffc261a6')
 e(-33,71,95,67,glow(-33,71,95,'#e655295a'))
 back()
 go(0,0,0,.961,.928);l(bout,'#321010',2.5);back()
 l('M-188 0C-195 -98 -104 -135 -31 -94L-15 -94M62 -79Q151 -105 172 -18',sun,4)
 for(let v of [-1,1]){
   go(-15,0,0,1,v)
   p('M-34 62C-54 42 -15 42 2 40C32 39 46 29 35 24Q61 42 12 46L12 51L5 46C-29 44 -48 57 -34 62Z',ink)
   e(-33,59,6,6,ink);e(34,26,5,5,ink);back()
 }
 p('M-193 -7Q-118 -11 -70 -23L-70 23Q-127 10 -193 9Z',ink)
 p('M52 -21L383 -17L386 12L52 20Z',grad(0,-19,0,20,cold,ink,'#110d14'))
 p('M-22 -28L-5 -26L-7 25L-20 27Z','#ffcf80')
 for(let i=0;i<4;i++)l(`M-76 ${i*10-15}L-12 ${i*12-18}L391 ${i*6-11}L${391+i*20} -10`,i>1?'#eccf9a':'#fff7d5',1.25)
 p('M-193 18Q-188 92 -120 107Q-60 98 -83 67Q-156 -2 -193 18Z',grad(-99,30,-192,70,'#37201c',ink))
 l('M-186 25Q-156 8 -92 62','#764634',3)
}
function bow(){
 p('M-23 -15L-25 9L33 9L45 -13L758 -11Q783 -10 786 3L804 -15Q202 -29 -23 -15Z',grad(0,-22,0,4,'#c3662f','#401b1a',ink))
 l('M0 -15Q280 -25 802 -15',gold,2);l('M29 5L786 2','#efdfb4',4.4)
 box(-26,-14,10,24,ink);box(11,-13,8,22,cream);box(44,-15,39,8,ink)
 e(0,-4,4,4,sun)
}
function dress(y,t){
 go(0,y)
 p('M-93 -245L77 -245L70 -117Q67 -79 159 -60Q242 -36 228 34L182 109H-194L-269 39Q-262 -49 -147 -60Q-88 -71 -92 -148Z',grad(-250,14,239,-88,'#533537','#be6446','#762f29','#f0a762','#ffd28a'),ink,3)
 p('M-95 -200L80 -166L63 -102L-28 -34L8 -78L-44 -77Z','#401e25ae')
 p('M-201 -35L-185 -49Q-165 -6 -145 52L-160 66ZM124 -73L143 -65L178 77L161 70Z',red)
 p('M-185 -48L-155 -57L-129 13Q-1 86 145 6L109 -79L126 -74Q225 18 189 103Q237 177 200 276L252 469H-254Q-187 279 -206 131L-189 66Z',grad(-173,63,190,-17,'#133743','#507376','#bcbb98',cream),ink,2)
 for(let j=0;j<25;j++){
   let x=-142+j*12,b=43-x*x*.0016+5*S(j*7)
   p(`M${x} ${b}l${5+7*S(j)} ${-12*S(j)} Q${x+11*C(j)} 82 ${x*1.38+10*S(j+t)} ${195+123*S(j)}Z`,j%3?'#14374377':'#fff8d795')
   l(`M${x-9} ${b-3}q9 -7 15 1`,'#f2eacd',3)
 }
 l('M-263 13Q-244 -46 -166 -50M171 -58Q245 -38 248 55',sun,4)
 back()
}
function rightHand(){
 p('M-64 28Q-37 -44 -16 -57Q-5 -68 7 -57L42 -18Q56 0 32 12Q38 21 25 31Q-12 63 -54 67',grad(-35,-32,-8,56,'#ffbf7c','#cf704b','#6b2d29'),ink,3)
 p('M-41 -11Q-13 -52 0 -38L26 -8L18 0L-5 -22L-23 -8Z','#ef905b')
 l('M-30 -17Q-8 -51 4 -38L31 -9M-30 1Q-8 -29 3 -16L31 9M-32 23Q-7 -9 3 0L22 18M-34 42L-7 14L11 23','#76342a',2.5)
 l('M-24 -46Q-6 -73 7 -58L37 -25',sun,3)
}
function daughter(t,laugh){
 let k=laugh?.29+.65*beat(t,1.28,.83)+.64*beat(t,4.26,1.13)+.54*beat(t,6.6,.62):0
 let wob=S(16*t+.8*S(3*t)),b=k*(.3+.7*wob),a=k*(.4+.6*S(16*t-.55)),lean=k*S(2.1*t)
 let raise=ramp(.72,2.15,t)-.44*ramp(4.25,5.7,t)
 let smile=laugh?1:.06+.74*ramp(1.81,2.91,t)-.79*ramp(3.35,4.9,t)
 let eyes=laugh?.26*(1-k):.74-.53*beat(t,1.32,.09)-.73*beat(t,3.9,.12)+raise*.09
 let hx=laugh?754+54*lean:740+7*S(t*2),hy=laugh?362-39*k+18*b:361+12*S(t*1.52)-16*raise
 let tilt=laugh?-.09-.38*k+.16*lean+.04*b:.15+.046*S(t)-.139*raise
 let vx=laugh?930+25*S(t*2)+b*9:856+6*S(t),vy=laugh?813-35*a:606+8*S(1.5*t),vr=laugh?-1.46+.09*S(t*2.16):.154-.08*raise
 go(800,475,0,laugh?1.13:1.57);g.translate(-800,-475)
 go(754,600)
 dress(-37*a+7*S(t*1.5),t)
 back()
 go(vx,vy,vr)
 p('M226 0 Q226 -54 247 -39L265 1Z','#92412d')
 if(!laugh)p('M-57 114Q-67 171 59 329L98 261L37 87Z','#86432f')
 if(!laugh)fiddle()
 back()
 go(hx,hy,tilt)
 nell(t,laugh,.24+.75*k+.28*b,smile,eyes,4+7*ramp(.34,.58,t)-14*ramp(3.6,4.1,t),laugh?8:17*raise-10*ramp(3.6,5.3,t),laugh?.19+.26*lean+.18*C(3.56*t):-.21+.05*C(t))
 back()
 let fx=vx+C(vr)*252-S(vr)*33,fy=vy+S(vr)*252+C(vr)*33
 p(`M${fx-32} ${fy+9} Q${fx-50} ${fy+66} ${laugh?1007:940} 856 Q1058 950 1081 884Q1115 851 ${fx+32} ${fy+5}Z`,grad(951,541,1089,610,'#9c4b35','#f6ae69','#7a3027'),ink,3)
 go(vx,vy,vr);if(laugh)fiddle()
 p('M198 46Q208 7 222 -14Q234 -31 247 -18L248 -3Q256 -37 274 -22L276 -7Q301 -29 301 7Q302 60 278 65Q256 98 198 46Z',grad(250,-17,231,59,sun,'#de8353','#8d422e'),ink,2)
 l('M248 -17L239 26M275 -8L264 32M219 -5L211 20','#6d2b24',3);back()
 let cover=laugh?ramp(1.02,2.19,t)-ramp(3.1,3.86,t)+ramp(4.6,5.21,t)-ramp(6.17,7.22,t):0
 let x=laugh?649+cover*(hx-547)+25*lean:599+22*raise+65*S(5*t)*(1-raise),
     y=laugh?661-231*cover-21*a-34*k:914-215*raise-95*S(5*t)*(1-raise)
 let elbowX=487+60*cover,elbowY=810-162*cover-26*b
 p(`M566 ${550-31*a}Q493 ${535-35*a} 468 617Q${elbowX-53} ${elbowY-50} ${elbowX-42} ${elbowY} Q${elbowX-19} ${elbowY+77} ${elbowX+40} ${elbowY+35}Q${x-99} ${y+56} ${x+13} ${y+42}L${x-38} ${y-35}Q${x-107} ${y-21} ${elbowX+45} ${elbowY-97}Q613 599 566 ${550-31*a}Z`,grad(elbowX-43,elbowY-82,x+15,y+60,'#452632','#8b3e32','#dc8456','#fbc07b'),ink,3)
 l(`M${elbowX+51} ${elbowY-96}Q${x-110} ${y-30} ${x-38} ${y-35}`,sun,4)
 go(x,y,laugh?-1.99-cover*.35+.1*S(t*3):-1.1-.28*raise+.12*S(t))
 bow();back()
 go(x,y,laugh?.55-.25*cover:.42);rightHand();back()
 back()
}
function piano(){
 let r=seed(8)
 p('M937 -60L930 550L713 578L597 1090H1700V-60Z',grad(951,135,1370,123,ink,'#19303a',ink,'#172431'))
 for(let i=0;i<260;i++){
   let x=947+r()*695
   box(x,0,r()*7,780,r()>.5?'#11617414':'#eaa35e09')
 }
 p('M936 202L1035 -30H1330L935 385Z','#69dfd414')
 l('M939 -40L931 551L792 560M975 -30L969 522L1639 564',gold,3)
 l('M987 -10L985 510L1650 542','#4e7169',3)
 p('M953 461L1603 482L1604 509L937 479Z',ink)
 l('M945 464L1600 483',sun,3)
 for(let j=0;j<2;j++){
   go(1017+j*235,455,j===0?.052:-.035,1+j*.35,1+j*.22)
   let page=p('M0 0L88 -325Q180 -348 307 -338L231 3Q101 -2 0 0',grad(26,-219,268,-144,'#327376','#afa97a','#fff4c8','#8b8560'),ink,2)
   clip(page)
   g.transform(1,0,-.237,1,0,0)
   for(let i=0;i<10;i++){
     let y=-300+i*29
     for(let m=0;m<5;m++)box(19,y+m*3,203,1,'#07152798')
     for(let h=0;h<23;h++){
       let x=22+h*8.5,a=y+r()*15
       e(x,a,2.4,1.65,blue,-.3);box(x+2,a,1,-10,blue)
       if(h%5===0)box(x,y,1,14,blue)
     }
   }
   back();back()
 }
 p('M935 523L1700 587L1670 645L790 552Z',ink)
 p('M745 563L1630 812L1660 1067L701 734Z',grad(1250,685,1170,921,'#281914',ink,blue,ink))
 l('M747 650L1630 937M752 655L1630 948','#c6843a',3)
}
function keys(t,pulse){
 let key=i=>((1.115**i)-1)*83
 for(let i=0;i<25;i++){
   let x=key(i),z=key(i+1),a=x*.29,b=z*.29,d=.37*x+165,f=.37*z+165
   let h=ramp(.67,.999,C(i*1.86+10*t+.4*S(5*t)))*9
   go(738,572+h)
   p(`M${x} ${a}L${z} ${b}v${27+.04*z}L${x} ${a+27+.04*x}Z`,grad(x,a,x+a*.014,a+34+x*.049,'#98a796','#324b50','#101c27'),ink,2)
   p(`M${x} ${a}L${x+d} ${a*.43-34}L${z+f} ${b*.43-34}L${z} ${b}Z`,grad(x,a,x+33,a-34-.1*x,cream,'#eec182','#798474'),ink,1.6)
   back()
 }
 for(let i=25;i>=0;i--){
   if(i%7===3||i%7===0)continue
   let x=key(i),a=x*.29,d=.37*x+165,w=(key(i+1)-x)*.55,h=12+x*.024
   go(738+x,571+a+5*pulse*C(i+5*t))
   p(`M${d*.39} ${-h}v${-h}l${d*.61} ${-a*.38-22}h${w}v${h}l${-d*.61} ${a*.38+22}Z`,grad(d*.4,-h*2,d*.4,-h,ink,'#101825',ink))
   l(`M${d*.39} ${-h*2}l${d*.61} ${-a*.38-22}M${d*.39} ${-h*2}h${w}`,i%2?teal:'#aa7134',1.9)
   back()
 }
}
function faceMother(t,n){
 let r=seed(612)
 p('M-149 44Q-54 101 -122 168L4 185L31 86Z',grad(-111,99,9,160,'#512527','#b36543','#632728'))
 p('M-77 56L23 73L10 147L-69 118L-38 122Z','#361824')
 p('M-151 -62Q-81 -184 39 -135Q136 -121 118 -32L112 -12Q113 7 152 31Q158 42 125 47L127 57Q133 62 123 67Q129 75 117 81Q112 87 115 96Q118 117 97 121C42 122 -19 96 -45 71Q-133 76 -151 -62Z',grad(-107,43,129,-12,'#52202a','#a65336','#e99059','#ffdf9b'),ink,3)
 p('M-97 -71Q-24 -121 94 -84L110 -25L73 -38L78 -27L34 -47L32 -7L5 21L17 39L-23 68L14 100L-40 78Z','#64262982')
 p('M109 -21Q116 11 152 31L112 29L105 37L115 11Z',cream)
 p('M102 40L118 36L134 42L122 47L112 43Z','#803222')
 p('M119 58L127 59Q135 68 112 66L84 67Q102 57 119 58M93 68L123 67L119 77L107 77Z','#993225')
 l('M87 65Q106 69 127 65',ink,2)
 l('M109 72L118 71','#ffd292',2)
 let blink=1-beat(t,2,.105)-beat(t,6.62,.1)-beat(t,10.4,.13)
 go(0,n*2)
 p('M49 -23Q79 -44 104 -24L105 -21Q80 -31 49 -15Z',ink)
 p('M58 -11L99 -18L89 1L65 4Z','#833a2d')
 p(`M59 -3Q74 ${-10*blink} 97 4L98 ${3+11*blink}Q74 9 59 -3`,'#f6c08e')
 e(90,5,6,7*blink+.1,ink)
 p(`M56 -6Q70 ${-4-10*blink} 97 1L110 0Q104 9 91 6Q68 ${-1-6*blink} 56 -6`,ink)
 l('M102 4L112 4M63 6L77 13',ink,1.4)
 back()
 p('M6 19L69 12L87 24L56 30L37 56L20 72Z','#dd723e77')
 for(let j=0;j<40;j++){let x=r()*61-29,y=30+r()*42;l(`M${x} ${y}l${18*r()+4} 12`,'#61202b55',1.5)}
 p('M-56 119C-143 150 -209 75 -189 18C-235 -111 -74 -224 12 -184C63 -201 148 -141 123 -84Q110 -71 89 -73Q14 -112 -21 -9L-21 29L-65 6Q-42 85 -56 119Z',grad(-152,-93,10,25,'#284047',ink,'#19121a'))
 p('M-147 8C-183 -25 -278 21 -241 105C-238 138 -136 174 -102 94Q-74 41 -147 8',grad(-233,3,-168,122,'#354949',ink,'#0b1e28'))
 p('M-187 -42C-170 -125 -74 -204 9 -185C-48 -180 -82 -145 -96 -112L-79 -144L-144 -63L-137 -91Z','#33505a')
 l('M-242 82Q-261 23 -198 10M-175 -71Q-106 -203 -13 -181Q75 -208 121 -119',sun,4)
 for(let i=0;i<54;i++){
   let x=r(),a=r()
   l(`M${118-x*67} ${-89-x*92} C${-22-a*54} ${-139-x*99} ${-56-x*116} ${55-x*211} ${-164-x*30} ${67-x*26}`,i%5===0?'#c48b4a55':'#57848136',.5+r()*2)
   if(i%3===0)l(`M-158 14Q${-254-x*40} ${9+x*40} -204 ${115+x*13}Q-116 159 -114 ${58+a*31}`,'#71928447',1.8)
 }
 l(`M87 -102C24 -65 11 -114 -24 -22Q-36 25 ${-3+n*4} 41M42 -147Q14 -54 -91 -14M-190 10Q-298 61 -210 140`,ink,2)
 p('M-23 7C-56 -43 -101 5 -62 44Q-23 87 -21 35',grad(-70,15,-30,41,'#cb744d','#89372d'))
 l('M-61 17Q-63 -12 -42 12L-49 21L-37 37','#703026',5)
 go(-39,51,.28*S(t*5.7-.3)+n*.21)
 e(0,0,7,8,sun);l('M0 4L0 20',sun,3)
 p('M0 14C38 49 1 71 -12 47Q-20 36 0 14M0 24Q-17 49 1 49Q16 47 0 24',gold)
 l('M2 14Q23 42 7 52M-5 27L-10 41',cream,3)
 sparkle(8,47,.11+.13*(.5+.5*S(t*6)));back()
}
function hand(x,y,t,scale){
 go(x,y,-.048*S(t*7),scale)
 for(let j=0;j<4;j++){
   let reach=[95,109,106,87][j],a=j*10,f=11*(1+C(t*10+j*1.75))
   p(`M18 -31Q53 -44 ${reach} ${-34+a*.46}Q${reach+31} ${-33+a} ${reach+36} ${32-f+a*.37}Q${reach+22} ${45-f+a*.37} ${reach+19} ${30-f+a*.37}L${reach-5} ${-17+a*.67}L46 16L0 16Z`,grad(68,-37,77,33,j===0?cream:'#f3aa66','#b65c3d','#773029'),'#431d21',2)
 }
 p('M-38 -15Q-5 -22 27 -34Q51 -42 86 -24L76 1L49 13L21 27L-35 24Z',grad(6,-34,20,27,'#ffcb7f','#cb6943','#7a322c'))
 l('M-37 -17Q24 -37 43 -36L70 -30',sun,3)
 for(let i=0;i<6;i++)l(`M${3+i*6} -7l32 -10`,'#642f2a66')
 back()
}
function music(t,pulse){
 let r=seed(18),grow=ramp(0,10,t)
 for(let j=0;j<36;j++){
   let z=(t*.25+r())%1,x=862+r()*233-160*z+r()*257*z,y=605-z*(190+r()*485),s=(.5+r())*(.75+pulse*.3)
   go(Math.max(913-z*12,x+42*S(t*1.8+j)),y,.36*S(j+t)+r()*1.17-.6,s)
   tint((.08+.89*grow)*S(z*PI)**.64)
   let a=(t+j)%3
   if(j%3===0){
     let path=`M-53 104C-21 50 78 48 28 -3C-6 -38 -55 17 -18 25C3 35 8 1 -5 7Q-16 8 -9 16`
     g.setLineDash([197,320]);g.lineDashOffset=69-a*83
     l(path,j%2?cream:sun,2);l('M-42 105C-3 28 59 67 45 -42',sun,1)
     g.setLineDash([])
   }else if(j%3===1){
     p('M0 0Q-29 -2 -15 -27Q-4 -18 0 0Q-6 -30 9 -49Q21 -20 0 0Q20 -29 33 -26Q26 -4 0 0',j%2?sun:'#fff2bf')
   }else sparkle(0,0,.14+r()*.21,1.6)
   back()
 }
}
function mother(t,pulse){
 keys(t,pulse)
 let n=.54*S(t*2.26)+.27*S(t*4.2)+pulse*.37,a=21*n,b=14*C(t*1.85),r=seed(73)
 p(`M589 478L757 ${568+b}L864 ${542+b}L871 580L719 640L590 621Z`,grad(618,490,639,627,cream,'#623634',ink))
 hand(847,548+b,t+.25,.76)
 go(a,5*n)
 go(733,306+18*n,.189+.112*n,1.1)
 faceMother(t,n)
 back()
 p('M622 341Q672 439 751 474L815 600Q852 670 756 798L740 936L304 987Q386 819 347 612Q340 471 502 415Z',grad(375,567,739,721,cream,'#b2b49c','#42636a','#0f2c39',ink),ink,4)
 p('M539 386L596 335Q638 405 733 451L769 546L702 511L704 538L581 424Z',grad(579,375,713,505,cream,'#ccd0ae','#6b8780'),ink,2)
 p('M622 395L712 467L724 500L600 411M747 512L805 630L769 604L763 715L717 566Z','#16313d')
 l('M335 649Q337 474 492 422L571 364',cream,6)
 p('M317 884Q592 904 742 813L784 1100H179Z',ink)
 p('M429 528Q478 407 582 486Q619 512 594 597L525 753L409 741Q396 609 429 528Z',grad(428,512,605,565,'#fbe8ba','#9ca894','#506c6b','#1d3946'))
 p('M418 566L392 714L440 607L449 713L513 553L508 643L584 508L563 616L595 581L548 740L477 788L403 764L382 686Z','#173847ba')
 for(let j=0;j<49;j++){let x=r()*156+404;l(`M${x} ${566+r()*120}l${r()*26} ${-r()*106}`,'#f9ecb646',.9+r()*2)}
 back()
 let x=867+47*S(t*2.17)+9*C(t*6),y=589+12*S(t*4)+pulse*12
 p(`M${422+a} 721Q453 830 572 785L${x-31} ${y+25}L${x+6} ${y+17}L${x-20} ${y-15}Q${x-48} ${y-17} 666 637L543 668Z`,grad(696,627,755,716,'#ffcc7d','#d17149','#752c27','#2d1923'),ink,3)
 l(`M546 668Q680 631 ${x-24} ${y-15}`,sun,4)
 go(a,0)
 p('M401 646Q483 699 570 638L589 690Q550 729 411 735L400 712Z',grad(415,663,547,731,cream,'#87a19b','#203a40'),ink,2)
 l('M417 667Q459 692 560 661',cream,3);e(430,701,8,8,blue);back()
 hand(x,y,t,1)
 music(t,pulse)
}
function pool(){
 const r=seed(1988)
 box(0,0,1600,1000,grad(425,934,815,64,'#064451','#07818d','#32c5c3','#98e5ca','#fff5b7'))
 go(-10,1,-.074)
 box(0,0,1690,194,grad(0,0,0,194,'#fef8c8','#ffda89',cream))
 box(0,184,1690,14,blue);box(0,195,1690,5,teal)
 for(let i=0;i<31;i++){
   let x=i*55,y=r()*121
   box(x,-20,9,137,blue)
   if(i%4===1){
     go(x,59+r()*62,0,1,.75)
     box(-3,0,6,96,'#7d623b')
     p('M-93 30L-57 -19L-5 -49L63 -26L104 21L37 28L-27 23Z',i%3?cream:red)
     p('M-5 -49L-43 -9L-27 23L-93 30ZM-5 -49L37 28L104 21Z','#25596894')
     back()
   }
   if(i%2===0)l(`M${x} 204v53q6 21 14 2v-43`,'#fdf6d6',3)
   box(x,166,51,3,'#1d4145')
 }
 box(0,65,1700,9,blue)
 for(let i=0;i<12;i++){
   let x=163*i+71
   l(`M${x} 206L${x*1.67-1291} 1300`,'#065c7366',12)
 }
 back()
 for(let i=0;i<5100;i++){
   let x=r()*1640-20,y=212+r()*895-x*.074,w=3+r()**3*(5+y/15)
   p(`M${x} ${y}l${w} ${-w*.11}l${r()*w} ${r()*5+1}l${-w} 2Z`,i%3?'#fdfff738':'#0455684d')
 }
 for(let i=0;i<1300;i++){
   let x=860+(r()-.5)*(100+r()*1100),y=r()*885+126,h=r()*7
   e(x,y,h*3,h*.4,cream+'ad',-.09)
 }
 e(856,278,541,541,glow(856,278,541,'#fff7be9a'))
 grit(604)
}
function kid(x,y,i,t,v,walk,action,bend){
 let light=i%2?'#b15632':'#834337',skin=i%2?'#462425':'#15303a'
 go(x,y,action,.98+S(i)*.095)
 for(let j of [-1,1]){
   go(6*j,0,-j*(walk*.35+v*.13)-bend*.35)
   p('M-10 -6Q-13 10 -4 39Q-7 61 -2 82L15 82Q23 80 7 75L5 56L7 35L13 1Z',skin)
   l('M9 5L6 35L4 52L8 73L16 79',j>0?light:ink,2.6)
   back()
 }
 go(0,0,.06*S(2*t+i)+bend*.6)
 p('M-13 -62Q-25 -58 -20 -39L-14 -24L-20 6L19 7L15 -27Q29 -68 7 -62L5 -73L-8 -74Z',skin)
 p('M-19 -14L17 -13L21 6L0 4L-18 10Z',i%3===0?red:'#09202b')
 if(i%3===2)p('M-13 -62L-20 -40L-12 -31L-17 -6L20 -7L14 -28L21 -49L11 -60L6 -33L-4 -32L-8 -62Z','#f6c26b')
 l('M17 -15L15 -31L20 -52L16 -59L7 -62',gold,2)
 go(-1,-78,.1*S(2*t+i))
 p('M-10 9Q-24 1 -16 -17Q-5 -30 10 -20Q18 -12 16 -5L21 0L16 2L13 13L2 13Z',skin)
 p('M-14 8Q-29 -10 -13 -21Q5 -32 16 -16L15 -10L4 -8L-2 1L-6 -4Z',i%3===2?red:ink)
 l('M-15 -17Q0 -31 15 -14L16 -5L21 0',sun,2)
 back()
 for(let j of [-1,1]){
   go(j*12,-54,(.18+.2*S(i+t*1.8)+walk*.45)*j-v*2.9-bend*.64)
   p('M-7 0Q-7 -8 4 -6Q10 -2 6 27L12 58L7 64L3 56L-6 28Z',skin)
   l('M4 -6Q8 1 6 27L12 58',j>0?gold:light,2)
   back()
 }
 back();back()
}
function splash(t){
 let r=seed(68)
 go(993,654)
 for(let i=0;i<115;i++){
   let u=t-r()*.29
   if(u<0)continue
   let x=(r()-.5)*387*u,h=u*(370*u-396*r()-122),z=r()*4+1
   if(h<6)e(x,h,z,z*(1+2*(1-cut(u*2))),i%4?cream:'#5fdad3',x*.006)
 }
 for(let i=0;i<9;i++){
   let a=t-i*.082
   if(a<=0)continue
   go(0,0,-.1);tint(1-a*.5)
   let b=new Path2D();b.ellipse(0,0,120*a+9,41*a,0,i,i+4)
   l(b,i%2?'#168e97':cream,6-A(i-4));back()
 }
 back()
}
function playPool(t){
 let r=seed(501),period=4.18
 for(let i=0;i<600;i++){
   let x=837+(r()-.5)*(382+1220*r()),y=r()*873+171-.05*x,f=C(3*t+i+S(i*24+t*2))
   if(f>.13)e(x+13*S(i+2*t),y+f*4,(3+r()*23)*f,1+r()*3*f,'#ffffe6',-.087)
   if(f>.86&&i%9===0)sparkle(x,y,.25*f)
 }
 for(let j=0;j<4;j++){
   go(1261+j*141-37*t,174+j*158+3*S(j+t*3),-.11)
   e(31,4,53,14,'#11697799')
   for(let i=0;i<29;i++)e(174*r(),22*S(t+i),3+r()*11,2,'#fffad5b5')
   e(0,-2,12,11,blue);e(2,-7,11,7,j%2?red:cream)
   go(27,3,-1.6*S(5*t+j))
   p('M0 0Q2 -7 28 -8L46 2L42 6L26 -1L0 6Z','#9a5e40');back();back()
 }
 p('M-28 402L364 388L470 462L396 520L227 649L191 1030H-10Z',grad(16,560,354,640,ink,blue,'#0e4a56'))
 p('M-25 397L472 432L481 488L-13 457Z','#062132')
 l('M-12 394L471 429L485 461',cream,6)
 for(let i=0;i<15;i++)l(`M${i*15} 450L${i*15-73} 1020`,'#41979a5c',2)
 for(let x of [277,344]){
   l(`M${x} 414v-97Q${x} 294 ${x+24} 295L${x+296} 312Q${x+308} 313 ${x+308} 335v102`,blue,10)
   l(`M${x} 414v-97Q${x} 291 ${x+24} 292L${x+294} 310`,cream,3)
 }
 let u=(t+.2)%period,deflect=7*beat(u,1.53,.19)-8*S((u-1.6)*28)*beat(u,1.89,.32),y=445+deflect
 p(`M369 394L854 ${y-17}L825 ${y}v15L353 430Z`,grad(483,405,483,445,'#fffbd4','#c1c391','#12505a'))
 p(`M354 416L825 ${y}v17L353 435Z`,blue)
 l(`M354 414L826 ${y-2}`,cream,3)
 for(let j=0;j<7;j++){
   let a=t+.2-period*j,bend=beat(a,1.54,.19),v=ramp(1.55,1.92,a),d=cut((a-1.71)/1.19)
   if(a>2.79&&a<5.56)splash(a-2.79)
   if(a>3.08)continue
   let x=774-125*j+44*ramp(.25,1,a)+175*d,walk=beat(a,.61,.4)*S(t*10)
   for(let h=0;h<j;h++){let q=t+.2-h*period-j*.041;x+=125*ramp(2.4,4.05,q);walk+=S(q*10+j*1.84)*beat(q,3.3,.66)}
   let z=348+(x-539)*.05+deflect*cut((x-565)/225)+3*walk+971*Math.max(a-2.9,0)
   go();let m=new Path2D();m.rect(0,0,1600,660);clip(m)
   kid(x,z-364*d+679*d*d,j,t,v,walk,2.99*ramp(.01,.86,d),bend)
   back();back()
 }
 l('M-16 264L537 307Q561 309 561 330V438M372 313V428M173 287V417',blue,13)
 l('M-16 257L539 301M567 329V431',sun,3)
 sparkle(539,302,.6)
}
function outside(t){
 let f=ramp(6.03,8.61,t),s=ramp(2.48,7.6,t)
 if(f>0){
   if(!focus){
     focus=typeof OffscreenCanvas==='function'?new OffscreenCanvas(960,600):document.createElement('canvas')
     focus.width=960;focus.height=600
   }
   let live=g,m=.6-f*.446
   g=focus.getContext('2d');go(0,0,0,m)
   g.lineJoin=g.lineCap='round'
   g.drawImage(cache,0,0);playPool(t);back();g=live
   go();g.imageSmoothingEnabled=true;g.imageSmoothingQuality='medium'
   g.drawImage(focus,0,0,1600*m,1000*m,0,0,1600,1000)
   tint(.25*f);g.drawImage(focus,0,0,1600*m,1000*m,-7,-2,1616,1004)
   back()
 }else playPool(t)
 go(1433-435*s+8*C(t),-47,.064)
 box(-28,0,241,1220,grad(-28,0,184,0,'#ffdc8c',cold,blue,ink))
 for(let j of [0,18,64,91,152,182]){
   box(j,0,16,1211,ink);box(j-3,0,3,1211,j<27?cream:teal)
 }
 l('M0 460Q-115 446 -101 571V712',ink,25)
 l('M0 451Q-123 448 -110 576V700',sun,3)
 back()
 let x=1496-712*s+86*S(3.4*t),y=553-164*S(t*3.4)
 go(x,y,-1.23+.09*S(t*2),2.56)
 g.translate(-356,0)
 box(0,-2,803,6,'#58321d')
 bow()
 box(0,-16,766,6,'#0e0d17d5')
 back()
 e(872,263,352,352,glow(872,263,352,'#ffdc7a54'))
 dust(t,45)
}
export function paint(c,id,t,pulse=0){
 g=c;go();g.lineJoin=g.lineCap='round'
 if(id!==14||t<=6.03||last!==14)background(id,id===14?pool:room)
 if(id===12||id===15)daughter(t,id===12)
 if(id===13)mother(t,pulse)
 if(id===14)outside(t)
 else dust(t)
 back()
}
