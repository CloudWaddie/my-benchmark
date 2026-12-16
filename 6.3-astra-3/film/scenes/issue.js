const B='#101112', P='#ede9da', O='#ff4b16', tau=Math.PI*2
const {sin,cos,abs,floor,min,max,sqrt}=Math
const sat=x=>max(0,min(1,x))
function ease(a,b,t){let u=sat((t-a)/(b-a));return u*u*(3-2*u)}
function rnd(i){let v=Math.imul((i|0)^1295663,0x45d9f3b);v=Math.imul(v^v>>>16,0x45d9f3b);return ((v^v>>>16)>>>0)/4294967296}
let g,stamp,cache
const atlases=[]
export function release(){stamp=null;cache=null;atlases.length=0}
function atlas(w,h,scale,build){
 const image=typeof OffscreenCanvas==='function'?new OffscreenCanvas(w*scale,h*scale):document.createElement('canvas')
 image.width=w*scale;image.height=h*scale
 const prev=g
 g=image.getContext('2d')
 g.scale(scale,scale)
 build()
 g=prev
 cache=image
}
function fill(k){g.fillStyle=k;g.fill()}
function stroke(k=B,w=1){g.strokeStyle=k;g.lineWidth=w;g.stroke()}
function rect(x,y,w,h,k=B){g.fillStyle=k;g.fillRect(x,y,w,h)}
function path(a){g.beginPath();g.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)g.lineTo(a[i],a[i+1])}
function line(a,k=B,w=1){path(a);stroke(k,w)}
function poly(a,k,s,w){path(a);g.closePath();if(k)fill(k);if(s)stroke(s,w)}
function disk(x,y,r,k,s,w,ry=r){g.beginPath();g.ellipse(x,y,r,ry,0,0,tau);if(k)fill(k);if(s)stroke(s,w)}
function grad(x,y,X,Y,...keys){const h=g.createLinearGradient(x,y,X,Y);for(let i=0;i<keys.length;i+=2)h.addColorStop(keys[i],keys[i+1]);return h}
function plus(x,y,d=6,k=B){rect(x-d,y,d*2,1,k);rect(x,y-d,1,d*2,k)}
function broken(y,width,seed,amount=1,step=2){
 const a=[]
 for(let i=0;i<=width;i+=step){
  const v=rnd(i+seed)
  a.push(i-width/2,y+amount*(sin(i*.09)*3+sin(i*.023+seed)*6+v*6+(v>.9?rnd(i*5)*14:0)))
 }
 return a
}
function split(t,p){
 rect(-5,-5,1610,1010,B)
 const rip=ease(.1,3.3,t), drop=ease(1.8,9,t),h=371-258*ease(3.2,12.6,t)
 const span=630*rip, breath=sin(t*1.7)*3
 g.save()
 g.translate(800,h);g.rotate(-.043+.061*drop)
 const open=16+breath+58*drop
 for(let i=0;i<5;i++){
  const d=i/5, r=span*(1-.26*d)
  if(!r)continue
  g.save();g.scale(r/500,1)
  const a=broken(-8-d*d*open*.45,1000,6+i%4,.5+i*.13,5)
  for(let j=0;j<a.length;j+=2)a[j+1]*=1-(a[j]/500)**2
  line(a,i%2?'#88867b':'#54534d',.85)
  g.restore()
 }
 if(span){
  g.save();g.scale(span/500,1)
  const a=broken(-11,1000,42,.66,4)
  for(let j=0;j<a.length;j+=2)a[j+1]*=1-(a[j]/500)**2
  const b=[...a,0,3,-500,0]
  poly(b,grad(-500,0,500,0,0,B,.19,O,.41,P,.65,P,.83,O,1,B))
  line(a,P,.88)
  g.restore()
 }
 const len=601*(1-Math.exp(-max(0,t-1.94)*.44))+26*sin(.7*t)*drop+19*ease(11,14,t)
 if(len>0){
  const width=142+18*drop
  function xy(u,y){
   const v=y/600, a=1.36*t-4.2*v, phi=v*(1.04*sin(a)+.21)+.08*sin(1.5*t)
   return [v*(78*sin(a+.8)+17*cos(a*2))+width*u*cos(phi), y+u*v*(23*sin(a+.5)-14)+u*u*13*sin(a)*v]
  }
  function band(left,right,y,Y,k,steps=12){
   const a=[]
   for(let i=0;i<=steps;i++)a.push(...xy(left,y+(Y-y)*i/steps))
   for(let i=steps;i>=0;i--)a.push(...xy(right,y+(Y-y)*i/steps))
   poly(a,k)
  }
  const a=[]
  for(let i=0;i<=60;i++)a.push(...xy(-1,len*i/60))
  for(let i=0;i<=200;i++){
   let y=len-59*(i/200)+4*cos(i*.25)+10*sin(i*.06)+rnd(i)*7
   a.push(...xy(i*.01-1,max(0,y)))
  }
  for(let i=60;i>=0;i--)a.push(...xy(1,max(0,len-62)*i/60))
  g.save()
  path(a);g.clip()
  rect(-360,-1,720,800,grad(0,0,0,690,0,'#6b695e',.017,'#d4cfbf',.08,P,.5,'#fcf9ef',1,P))
  for(let i=0;i<16;i++){
   let u=i/8-1
   band(u,u+.126,0,680,`rgba(44,40,30,${.035*(1+cos(6*u+t*1.4))+.009*rnd(i)})`,14)
  }
  g.beginPath()
  for(let i=0;i<118;i++){
   let y=i*5.6
   const x=-1+.21*(.5+.5*sin(t-y*.01))**4
   g.moveTo(...xy(-1,y));g.lineTo(...xy(x,y+3))
  }
  stroke('#10111242',.8)
  for(let j=0;j<2;j++){
   let y=len-159-j*367
   for(let i=0,x=-.83;x<.79;i++){
    let w=.008*(1+floor(rnd(i+18)*5))
    band(x,x+w,y,y+48+7*(i%4===0),B,4)
    x+=w+.009*(1+floor(rnd(i+5)*3))
   }
   band(-.83,.83,y-11,y-9,B,8)
   band(-.83,-.51,y-65,y-49,O,4)
   for(let i=-15;i<=15;i++)band(i*.062,i*.062+.027,y-157,y-155,B,1)
  }
  g.restore()
  line(a,'#fffcf0',1.1+p*.7)
 }
 for(let i=0;i<74;i++){
  const u=t-.7-rnd(i)*4
  if(u<0)continue
  const x=(rnd(i+80)*2-1)*span+41*sin(2*u+i), y=(27+33*rnd(i*7))*u+6*u*u
  const f=(1-sat(u/6))*rnd(i*3)*7
  if(f>0)line([x,y,x+f*cos(u*3+i),y+f*sin(u*2+i)],i%9===0?O:P,.45+f*.19)
 }
 g.restore()
}
function teeth(x,y,r,a,k,n=42){
 const pts=[]
 for(let i=0;i<n*4;i++){
  let d=r-(i%4<2?0:5),u=a+tau*i/(n*4)
  pts.push(x+cos(u)*d*.55,y+sin(u)*d)
 }
 poly(pts,k)
}
function cog(x,y,r,a,toothed,hot){
 if(cache&&r>22){
  const j=[94,53,31,62,38,55,78].indexOf(r)
  if(j>=0){
   g.save()
   g.translate(x,y)
   g.scale(.55,1)
   g.rotate(a)
   g.drawImage(cache,400*j,0,400,400,-100,-100,200,200)
   g.restore()
   return
  }
 }
 if(toothed){
  teeth(x-6,y,r,a,B)
  teeth(x,y,r,a,B)
 }else disk(x,y,r*.55,B,B,1,r)
 for(let [d,k,w] of [[.9,P,1],[.85,P,2],[.74,P,1],[.5,P,1],[.43,P,4],[.25,hot?O:P,2]]){
  disk(x,y,r*.55*d,null,k,w,r*d)
 }
 for(let i=0;i<8;i++){
  const u=a+tau*i/8
  disk(x+.34*r*cos(u),y+.625*r*sin(u),2.1,i===0&&hot?O:P,null,0,4.2)
 }
}
function roller(x,y,w,r,a){
 if(cache){
  const row=[11,17,29,55,78].indexOf(r)
  g.drawImage(cache,0,2*(200+165*row),1010,4*r, x-r*.54,y-r,w+r*.54,2*r)
  if(r>=50)rect(x,y+sin(a)*r,w,1.4,'#ede9da77')
  cog(x+w,y,r,a,false,false)
  return
 }
 const shade=grad(0,y-r,0,y+r,0,B,.09,'#464743',.26,'#c6c3b6',.31,P,.48,'#51524f',.68,B,.95,B,1,'#565654')
 disk(x,y,r*.55,B,B,1,r)
 rect(x,y-r,w,2*r,shade)
 for(let i=0;i<95;i++){
  const u=tau*i/95+a
  if(cos(u)>0)line([x,y+r*sin(u),x+w,y+r*sin(u)],'#10111290',.75)
 }
 for(let i=0;i<8;i++)rect(x+1+floor(i/2)*w*.303+4*(i%2),y-r,1.4,2*r,B)
 cog(x+w,y,r,a,false,false)
}
function serrated(w,y,Y){
 const a=[]
 for(let i=y;i<Y;i+=10)a.push(-w,i,-w+3,i+5)
 for(let i=Y;i>y;i-=10)a.push(w,i,w-3,i-5)
 poly(a,P,B,1.1)
}
function ticket(y,seed){
 rect(-131,y,262,2)
 g.fillStyle=B;g.font='900 28px monospace';g.textBaseline='top'
 g.fillText('PLACE',-133,y+11)
 g.fillText('/',-23,y+11)
 g.fillText('DATE',12,y+11)
 rect(112,y+14,18,18,O)
 for(let i=0,x=-131;x<129;i++){
  const w=1+floor(rnd(i+seed)*5)
  rect(x,y+48,w,64+(i%6===0?7:0))
  x+=w+1.1+floor(rnd(i*3+seed)*3)
 }
 for(let x=-151;x<151;x+=12)rect(x,y+149,7,1.1)
}
function rollers(){
 atlas(1400,1028,2,()=>{
  ;[94,53,31,62,38,55,78].forEach((r,j)=>{
   g.save();g.translate(200*j+100,100);g.scale(1/.55,1)
   cog(0,0,r,0,j===0||j===3,j===0||j===2||j===4)
   g.restore()
  })
  ;[11,17,29,55,78].forEach((r,j)=>roller(r*.55,200+165*j+r,510-r*.55,r,0))
  g.save();g.translate(810,420)
  disk(-157,0,87,P,B,2,159)
  rect(-157,-159,320,318,P)
  line([-157,-159,163,-159],B,2)
  for(let j=0;j<53;j++)rect(-158,-159+j**1.12,322,.28+j*.016)
  disk(163,0,87,P,B,2,159)
  for(let i=18;i<158;i+=3.3)disk(163,0,i*.547,null,i%7>5?B:'#99968d',.8,i)
  g.restore()
  for(let j=0;j<4;j++){
   g.save();g.translate(1240,j*180+209)
   ticket(0,j*17)
   g.restore()
  }
 })
}
function press(t,p){
 if(!cache)rollers()
 const expand=ease(.3,4.9,t)-.5*ease(8.8,13,t),zoom=.83+.19*ease(0,5,t)+.57*ease(8,14,t)
 const feed=t*62+239*ease(2,8,t)+337*ease(9,14,t)+9*sin(t*5)
 const x=feed/62, tick=sin(2.5*t)**18
 g.save();g.translate(796,466-266*ease(8,14,t));g.scale(zoom,zoom);g.rotate(.144*(1-ease(0,2.6,t)))
 g.setLineDash([9,6,1,6])
 for(let y of [0,-165-42*expand,-326-67*expand])line([-1100,y,1100,y],B,.75)
 for(let i of [-1,1])line([i*330,-800,i*330,800],B,.6)
 g.setLineDash([])
 for(let i of [-1,1]){
  for(let j=0;j<4;j++)plus(i*(300+90*j),93+52*j)
  line([i*381,57,i*490,166,i*850,166],B,.9)
  disk(i*381,57,4,B)
 }
 const yr=-326-67*expand
 roller(-270,yr,490,29,x)
 g.drawImage(cache,1122,510,1010,660,-249,yr-165,505,330)
 cog(163,yr,38,x*.4,false,true)
 roller(165,yr,118+96*expand,17,x)
 const y=-165-42*expand
 poly([-157,yr+60,126,yr+60,153,-7,-155,-7],P,B,1.1)
 for(let j=0;j<5;j++)rect(-148+j*1.9,yr+68,.65,-75-yr)
 roller(-257,y,496,55,-x)
 for(let i of [-1,1]){
  const h=i*(326+expand*129)
  cog(h,y,62,-x,true,false)
  roller(i<0?h-76:242,y,76+abs(h)-252,11,-x)
  g.save();g.translate(i*(239+65*expand),-88);g.scale(i,1)
  poly([-24,-193,46,-169,75,79,48,175,-2,152,-24,86],B)
  for(let j=0;j<7;j++)line([-22+j*6,-182+j*2,-22+j*6,81,0+j*6,144],P,1)
  disk(22,90,22,B,P,1,36)
  line([17,69,26,112],P,3)
  g.restore()
 }
 roller(-287,0,537,78,x)
 for(let i of [-1,1]){
  const h=310+expand*91
  roller(i<0?-h-183:248,0,h-140,17,x)
  cog(i*h,0,94,x,true,true)
  cog(i*(h+60+46*expand),0,53,x,false,false)
  cog(i*(h+103+56*expand),0,31,x,false,true)
  const l=i*(h+208+expand*47)
  line([l,-163,l,133],B,.8)
  for(let j=-15;j<=15;j++)rect(l,j*8,i*(j%5?7:18),1)
 }
 g.save();g.beginPath();g.rect(-175,-7,350,1250);g.clip()
 const offset=feed%10
 serrated(156,-20+offset,1260+offset)
 for(let j=floor(feed/180);j>=floor(feed/180)-7;j--)g.drawImage(cache,2168,416+360*(j&3),624,330,-156,feed-180*j-29,312,165)
 rect(-154,-10,308,115,grad(0,-10,0,105,0,'#101112b8',1,'#10111200'))
 g.restore()
 const d=-29-46*expand+tick*21
 poly([-207,d,-183,d-43,170,d-43,207,d,207,d+24,-207,d+24],B)
 for(let i=-173;i<171;i+=5)rect(i,d-38,1,29,P)
 rect(-202,d,404,1.5,P)
 rect(-163,d+24,326,7+p*8+tick*5,O)
 for(let i of [-1,1]){
  disk(190*i,d+12,6,P)
  rect(190*i-4,d+11,8,2)
 }
 g.restore()
}
function town(t,p){
 const run=ease(0,14,t),cam=-512+816*run
 const end=-756+1440*(1-Math.exp(-t*.4))+600*run
 const r=122-69*run, ang=.515, dx=cos(ang),dy=sin(ang)
 g.save()
 g.translate(800,488+97*ease(.4,7,t)+14*sin(.66*t)+35*ease(10,14,t))
 const z=.82+.16*cos(t*.39)+.26*ease(7.8,14,t)
 g.scale(z,z)
 function xy(a,b,h=0){return [(a-cam+b)*dx,(b-a+cam)*dy-h]}
 function plane(a,b,w,h,k,s,sw){poly([...xy(a,b),...xy(a+w,b),...xy(a+w,b+h),...xy(a,b+h)],k,s,sw)}
 plane(-2350,-239,end+2350,478,'#f6f2e6',B,1.2)
 for(let b of [-223,223,-66,70])line([...xy(-2350,b),...xy(end,b)],B,1.15)
 for(let j=-14;j<=15;j++){
  const a=j*114
  if(a>end-90||abs(a-cam)>1300)continue
  for(let i=0;i<3;i++)plane(a+38*i,0,16,2,B)
  for(let b of [-233,226])for(let i=0;i<7;i++)plane(a+i*16,b,rnd(i+j)*10+1,6,B)
  if(j%4===0)for(let i=-4;i<=4;i++)plane(a+13,i*12-4,30,6,B)
  if(j%5===1)for(let i=0;i<55;i+=6)plane(a-72+i,-212,1+rnd(i)*4,125,B)
 }
 const edge=xy(end,-239)
 if(edge[0]*z<820){
 g.save()
 g.translate(...edge)
 g.transform(dx,-dy,dx,dy,0,0)
 const curl=[]
 for(let j=0;j<84;j++){
  const phi=j/83*tau*.825
  curl.push([r*sin(phi)+r*(1-cos(phi))/(2*dy),-r*(1-cos(phi))/(2*dy)])
 }
 for(let j=0;j<83;j++){
  const [a,b]=curl[j],[A,C]=curl[j+1]
  const k=j<23?P:j<49?B:P
  poly([a,b,A,C,A,C+478,a,b+478],k,k,.65)
  if(j%2===0||j>74)line([a,b,a,b+478],k===B?P:B,.48)
 }
 const rim=curl.flatMap(([a,b])=>[a,b+478])
 poly(rim,P,B,1.1)
 for(let i=0;i<9;i++){
  const n=.16+.09*i
  line(curl.flatMap(([a,b])=>[n*a+(1-n)*r/(2*dy),478+n*b-(1-n)*r/(2*dy)]),B,.86)
 }
 g.restore()
 }
 function block(a,b,w,d,H,index,hot,slot){
  const hUp=cache?ease(.36,2,t-(a+795)/164-.73*rnd(index+1)):1
  if(!hUp||cache&&a+w>end-r*.72)return
  const [x,y]=cache?xy(a,b):[0,0],cx=slot%8*324,cy=floor(slot/8)*360
  if(hUp===1&&cache){
   const h=H+181
   g.drawImage(cache,cx+9,cy+360-h,229,h,x-7,y+71-h,229,h)
   return
  }
  if(!cache){
   g.save()
   g.translate(cx+16-x,cy+289-y)
  }
  const beta=Math.PI*.5*hUp, lift=sin(beta),lean=-.81*cos(beta)
  const roof=hot||rnd(index+7)<.66, height=roof?d*.33:5
  const m=rnd(index+15)>.73&&!hot
  const pt=(u,v,z)=>[x+(u+v+z*lean)*dx,y+(v-u-z*lean)*dy-z*lift]
  const L=(u,v,h)=>pt(u,v,h)
  function side(front,u,v,W,Y,k){
   const f=front?(x,y)=>L(x,d,y):(x,y)=>L(0,x,y)
   poly([...f(u,v),...f(u+W,v),...f(u+W,v+Y),...f(u,v+Y)],k)
  }
  const sh=H*lift*.52
  poly([...pt(0,0,0),...pt(w,0,0),...pt(w+sh,-19*lift,0),...pt(sh,d-19*lift,0),...pt(0,d,0)],'#1011122e')
  poly([...pt(0,d,0),...pt(w,d,0),...pt(w,d,H),...pt(0,d,H)],m?B:P,B,1.45)
  poly([...pt(0,0,0),...pt(0,d,0),...pt(0,d,H),...pt(0,d/2,H+height),...pt(0,0,H)],m?P:B,B,1.2)
  const rows=max(1,floor(H/29)),cols=max(2,floor(w/19)),step=w/cols,U=H/rows
  for(let j=0;j<rows;j++){
   for(let i=0;i<cols;i++){
    const x=step*i+step*.29, y=U*j+U*.27
    const door=j===0&&i===1
    side(true,x,door?0:y,step*.42,U*(door?.77:.51),m?P:B)
    if(!door){
     side(true,x,y+U*.32,step*.42,1,m?B:P)
     if(rnd(index+i+j*7)>.53)side(true,x+step*.11,y,1.3,U*.46,m?B:P)
    }
   }
   if(!m)side(true,0,j*U+.9,w,1.4,B)
   for(let i=0;i<3;i++)side(false,d*(.15+i*.27),j*U+U*.3,6,U*.45,m?B:P)
  }
  if(!m)for(let i=1;i<d;i+=4)side(false,i,0,.52,H,P)
  const k=hot?O:m?P:B
  poly([...pt(-4,d/2,H+height),...pt(w+4,d/2,H+height),...pt(w+4,d+5,H),...pt(-4,d+5,H)],k,B,1.4)
  for(let i=0;i<w;i+=5.5)line([...pt(i,d/2,H+height),...pt(i,d+5,H)],hot?'#10111277':m?B:P,.63)
  if(rnd(index+28)>.24){
   const h=H+height+16+14*rnd(index*4)
   poly([...pt(15,d*.71,H+height/2),...pt(25,d*.71,H+height/2),...pt(25,d*.71,h),...pt(15,d*.71,h)],P,B,1.6)
   line([...pt(14,d*.71,h),...pt(27,d*.71,h)],B,5)
  }
  if(index%4===1){
   line([...pt(w-13,d/2,H+height),...pt(w-13,d/2,H+height+53)],B,1.15)
   for(let i=0;i<3;i++)line([...pt(w-28,d/2,H+height+41+i*5),...pt(w+3,d/2,H+height+41+i*5)],B,.95)
  }
  if(!cache)g.restore()
 }
 function tree(a,b,i){
  const f=ease(.39,1.53,t-(a+805)/164)
  if(f===0||a>end-90)return
  const [x,y]=xy(a,b),v=sin(t*1.5+i)*f*2
  line([x,y,x+v,y-52*f],B,2.3)
  g.beginPath()
  for(let j=0;j<39;j++){
   const u=rnd(j+i)*tau,h=sqrt(rnd(j*8+i))
   const X=x+v+12*f*h*cos(u),Y=y-f*(54+h*24*sin(u)),r=f*(1+2*rnd(j*11))
   g.moveTo(X+r,Y);g.arc(X,Y,r,0,tau)
  }
  fill(B)
 }
 function buildings(){
 for(let j=10;j>=-11;j--){
  const a=j*114
  if(cache&&abs(a-cam)>1210)continue
  const w=102-rnd(100+j)*22,hot=j===4
  const H=hot?135:56+floor(5*rnd(j+81))*28
  if(j%5!==1)block(a,-201,w,112,H,60+j,hot,11+j)
  else if(cache)tree(a+45,-108,j)
  if(cache&&j%3===0)tree(a+91,-71,85+j)
 }
 for(let j=10;j>=-11;j--){
  const a=j*114
  if(cache&&abs(a-cam)>1210)continue
  if(j%4!==0&&j!==1)block(a,92,98,111,62+floor(4*rnd(j+91))*24,40+j,false,35+j)
  else if(cache)tree(a+31,146,j+151)
  if(cache&&j%2===0)tree(a+102,71,85+j)
 }
 }
 if(!cache)atlas(2592,2160,1,buildings)
 buildings()
 g.restore()
}
function die(){
 const ink=new Path2D(`
 M-114 66 L-112 54 Q-119 54 -120 42 L-121 36 L-119 34
 C-123 10 -111 0 -92 0 C-73 -1 -61 11 -64 29
 L-61 35 L-58 42 L-63 44 Q-63 58 -72 58 L-72 67
 L-61 71 L-58 77 Q-27 87 -27 97 L-23 118 L-19 142 L-17 153
 Q-12 159 -12 168 L-4 199 L-2 207 L-4 214
 L-1 219 L6 229 L-4 238 L-13 235 L-18 224 L-18 219
 L-23 218 L-38 187 L-43 179 L-48 154 L-51 180 L-49 194
 L-43 222 L-43 244 L-41 259 Q-45 262 -53 262
 L-57 305 L-58 336 L-54 377 L-58 382
 Q-47 396 -53 402 Q-63 408 -83 404 L-85 398 L-81 381
 L-86 379 L-91 343 L-94 318 L-98 283 L-110 338 L-123 379
 L-128 383 L-127 399 L-131 414 Q-147 419 -153 409
 L-150 394 L-151 387 L-145 373 L-147 367 L-136 320
 L-134 296 L-140 258 L-145 256 L-143 227
 L-137 180 L-139 162 L-143 189 L-151 220 L-156 220
 L-157 236 L-165 244 L-173 241 L-175 229 L-171 217 L-174 212
 L-170 185 L-169 166 L-166 160 L-167 150 L-161 109
 Q-159 88 -146 85 L-124 76 L-124 72 Z
 M61 94 L62 82 L56 77 L54 71 L51 63 L54 56 L52 49
 Q52 36 63 36 Q67 27 78 30 Q86 23 94 29
 Q107 26 111 34 Q126 35 124 46 Q132 51 128 62
 L125 73 Q130 80 120 85 L116 95 L121 100
 Q149 106 158 123 L164 151 L170 178 L171 190
 L176 222 L170 227 Q175 234 169 246 L165 253 L154 250 L151 237
 L153 228 L149 224 L140 194 L141 224 L143 241 L136 245
 L134 268 L128 306 L135 342 L145 377 L141 384
 L144 404 Q141 413 123 412 L117 406 L114 391 L108 388
 L94 355 L83 314 L78 296 L74 325 L69 362 L65 390 L63 394
 L66 406 L61 411 L37 414 L32 407 L36 393 L32 390 L30 377
 L32 315 L37 294 L34 273 L34 244 L28 236 L33 216
 L34 186 L28 201 L18 220 L13 220 L10 232 L0 239 L-8 235
 L-7 227 L-4 223 L-2 212 L-4 210 L5 186 L10 163 L14 153
 L22 123 Q23 108 45 103 Z`)
 const pale=new Path2D(`
 M-117 29 Q-110 -6 -83 4 Q-66 7 -67 28 L-81 23 Q-98 21 -110 35 Z
 M-116 37 L-111 37 Q-88 30 -77 35 L-72 32 L-74 50 L-83 55 L-101 57 L-111 52 Z
 M58 51 Q71 28 92 33 Q120 31 124 61 L119 72 L116 77 L108 75 L100 83 L93 80 L84 85 L74 82 L64 75 L60 68 Z
 M53 104 L70 120 L89 113 L112 119 L123 106
 Q151 113 151 129 L141 163 L138 170 L135 149 L127 204 L133 213 L117 211 L132 224 L135 234
 Q87 246 41 234 L38 227 L55 215 L39 216 L44 204 L40 139 L34 163 L28 169
 L35 181 L27 180 L14 210 L5 207 L15 178 L22 157 L29 122 Z
 M153 147 L162 175 L158 184 L164 183 L168 211 L156 216 L145 184 Z`)
 const light=new Path2D(`
 M-152 139 L-148 99 L-120 84 L-144 105 Z
 M-122 79 L-106 70 L-72 68 L-102 74 Z
 M-74 76 L-54 81 L-60 90 Z
 M-130 129 L-121 170 L-124 185 Z
 M-44 106 L-32 157 L-39 150 Z
 M-114 212 L-104 184 L-93 174 Z
 M-84 173 L-65 165 L-48 164 L-59 171 Z
 M-134 240 L-120 197 L-128 247 Z
 M-105 259 L-96 214 L-98 258 Z
 M-55 254 L-51 217 L-48 252 Z
 M-132 272 L-118 267 L-129 312 Z
 M-80 273 L-74 332 L-76 365 L-81 324 Z
 M-128 320 L-127 333 L-143 371 Z
 M-150 397 L-132 385 L-133 403 L-145 407 Z
 M40 252 L72 251 L51 259 L40 292 Z
 M43 312 L56 280 L43 368 Z
 M105 256 L128 247 L118 269 L124 256 Z
 M107 283 L112 330 L126 373 L105 342 Z
 M119 395 L139 388 L141 404 L121 405 Z
 M58 136 L121 137 L110 141 L82 140 Z
 M70 192 L114 183 L94 191 Z
 M73 226 L87 217 L126 221 L90 222 Z
 M-164 164 L-150 155 L-158 166 L-167 185 Z`)
 const scarf=new Path2D('M59 85 Q83 96 116 89 L119 99 L87 106 L65 99 L52 136 L42 127 L55 95Z')
 const rows=[]
 g.save()
 const inside=(path,x,y)=>g.isPointInPath(path,(x+190)*3,(y+5)*3)
 for(let i=0;i<113;i++){
  const y=3.75*i,black=new Path2D(),orange=new Path2D(), shadow=new Path2D(),loose=[]
  for(let j=-47;j<=47;j++){
   const x=3.75*(j+(i%2)*.5)
   if(!inside(ink,x,y)&&!inside(scarf,x,y))continue
   const hot=inside(scarf,x,y)
   const r=inside(light,x,y)?.42:inside(pale,x,y)&&!hot?1.03:1.83
   const k=hot?orange:black
   const X=x-ease(283,401,y)*(x<-105?-26:x<0?9:x<80?-10:25)
   const Y=y-ease(350,414,y)*(x<-105||x>=80?18:0)
   k.moveTo(X+r,Y);k.arc(X,Y,r,0,tau)
   shadow.moveTo(X+r,Y+1.05);shadow.arc(X,Y+1.05,r,0,tau)
   if(rnd(i*100+j)>.927)loose.push([x,y,r,i*100+j])
  }
  g.fillStyle='#fffef7';g.fill(shadow)
  g.fillStyle=B;g.fill(black)
  g.fillStyle=O;g.fill(orange)
  rows.push(loose)
 }
 g.restore()
 return rows
}
function punch(t,p){
 const push=ease(.4,3.23,t),cut=ease(3.2,10.54,t),out=ease(9.8,13.94,t)
 const scan=sat((t-3.23)/7.18)
 const head=304-135*push-368*out
 const y=536-324*push+18*sin(8*t)*push*(1-push)+29*cut-12*out
 const zoom=.97+.21*ease(0,6,t)-.11*out
 g.save()
 g.translate(800+7*sin(t*.77),460)
 g.scale(zoom,zoom)
 g.rotate(-.038+.038*push+.043*out)
 g.translate(0,-460)
 if(head>-237)rect(-1100,head-6,2200,215,grad(0,head-6,0,head+209,0,'#a7a397',1,P))
 rect(-1200,head-22,2400,41)
 rect(-343,head-51,686,87)
 for(let i of [-1,1]){
  g.save()
  g.scale(i,1)
  for(let j=0;j<146;j++)rect(373+j*5,head+26,1.25,j%8===0?38:15)
  line([394,head+227,458,head+168,820,head+168],B,1)
  plus(394,head+227,12)
  for(let j=0;j<6;j++)disk(304,head+123+j*21,4,B)
  disk(519,head+108,19,null,B,1)
  disk(519,head+108,13,B)
  line([510,head+113,528,head+103],P,3)
  g.restore()
 }
 g.save()
 g.translate(0,y)
 const top=-81-80*push+103*out
 rect(216,top+11,34,995,grad(216,0,250,0,0,'#10111257',1,'#10111200'))
 serrated(225,top,1100+top)
 for(let i=-1;i<=1;i+=2){
  rect(201*i,-32,1.4,483)
  for(let j=0;j<48;j++)rect(209*i,-26+j*10,i*(j%4===0?9:4),1.1)
  for(let y of [-31,451])plus(i*182,y)
 }
 for(let j=0,x=-174;x<170;j++){
  const w=1+floor(6*rnd(j))
  rect(x,493,w,54)
  x+=w+1+floor(5*rnd(39+j))
 }
 rect(-174,480,348,2)
 if(!stamp)atlas(380,432,3,()=>{
  g.translate(190,5)
  stamp=die()
 })
 const n=floor(scan*115)
 const vh=min(432,n*3.75+5)
 g.drawImage(cache,0,0,1140,vh*3,-190,-5,380,vh)
 for(let i=max(0,n-22);i<min(n,stamp.length);i++){
  for(const [x,y,r,j] of stamp[i]){
   const dt=(n-i)/22
   g.save()
   g.translate(x+(rnd(j+4)-.5)*175*dt,y+223*dt*dt-71*dt*rnd(j+21))
   g.rotate(dt*12+j)
   disk(0,1,r*1.42,'#10111269',null,0,.6)
   disk(0,0,r*1.42,P,B,.45,.35+r*abs(sin(j+12*dt)))
   g.restore()
  }
 }
 if(t>3&&t<10.65){
  let v=n*3.75
  g.globalAlpha=1-ease(10.4,10.65,t)
  rect(-194,v,389,2,O)
  for(let i of [-1,1])poly([i*183,v,i*201,v-6,i*201,v+6],O)
  g.globalAlpha=1
 }
 g.restore()
 rect(-1200,head-1100,2400,1100,P)
 rect(-1200,head-55,2400,55,B)
 for(let i=-45;i<=45;i++){
  const x=i*7.5
  rect(x-2.25,head-90,4.5,88+3*sin(i+t*31)+p*4,'#45453f')
  rect(x-1.8,head-90,1,79,P)
 }
 rect(-1200,head-94,2400,7,B)
 rect(-326,head-6,652,3+3*p,O)
 for(let i of [-1,1]){
  disk(i*398,head-28,15,P)
  line([i*398-9,head-37,i*398+9,head-19],B,3)
 }
 g.restore()
}
export function paint(c,id,t,pulse=0){
 cache=atlases[id]
 g=c
 c.save()
 rect(0,0,1600,1000,P)
 if(id===1)split(t,pulse)
 if(id===2)press(t,pulse)
 if(id===3)town(t,pulse)
 if(id===4)punch(t,pulse)
 c.restore()
 atlases[id]=cache
 g=null
}
