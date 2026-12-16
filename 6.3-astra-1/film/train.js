const pi = Math.PI, tau = pi*2, {sin, cos, floor, abs, pow} = Math
let cache
export function releaseTrain() { cache = null }
function random(seed) {
  return () => ((seed = Math.imul(1664525,seed)+1013904223 >>> 0) / 4294967296)
}
function layer(w,h,s,paint) {
  const a = Math.ceil(w*s), b = Math.ceil(h*s)
  const canvas = typeof OffscreenCanvas !== 'undefined' ? new OffscreenCanvas(a,b) : document.createElement('canvas')
  canvas.width=a;canvas.height=b
  const c=canvas.getContext('2d')
  c.scale(s,s)
  paint(ink(c),c)
  return canvas
}
function ink(c) {
  function box(x,y,w,h,f) {c.fillStyle=f;c.fillRect(x,y,w,h)}
  function oval(x,y,a,b,f) {
    c.beginPath(); c.ellipse(x,y,a,b,0,0,tau); c.fillStyle=f; c.fill()
  }
  function path(p,f,w=0) {
    c.beginPath()
    c.moveTo(p[0],p[1])
    for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1])
    if(w) {c.lineWidth=w;c.strokeStyle=f;c.stroke()}
    else {c.closePath();c.fillStyle=f;c.fill()}
  }
  function grad(y,u,...colors){
    const g=c.createLinearGradient(0,y,0,u)
    colors.forEach((f,i)=>g.addColorStop(i/(colors.length-1),f))
    return g
  }
  function halo(x,y,r,f) {
    const g=c.createRadialGradient(x,y,0,x,y,r)
    g.addColorStop(0,f);g.addColorStop(1,f.slice(0,7)+'00')
    box(x-r,y-r,r*2,r*2,g)
  }
  function sag(x,y,X,Y,d,f,w) {
    c.beginPath();c.moveTo(x,y);c.quadraticCurveTo((x+X)/2,(y+Y)/2+d,X,Y)
    c.lineWidth=w;c.strokeStyle=f;c.stroke()
  }
  return {box,oval,path,grad,halo,sag}
}

function house(p,r,x,y,s,depth) {
  const {box,path,halo}=p
  const dark=['#214268','#10284c','#071833','#040f24'][depth]
  const tile=['#5187a5','#31557e','#1a365a','#0e223e'][depth]
  const edge=['#88b3c1','#6287a0','#416488','#233f60'][depth]
  const h=s*(.18+r()*.14), a=s*(.18+r()*.24)
  box(x+s*.07,y,s*.85,s*.85,dark)
  box(x+s*.09,y+4,s*.28,s*.68,tile)
  const lit=r()<.37
  for(let i=0;i<4;i++) {
    const X=x+s*(.135+i*.19)
    let color=i===0?dark:tile
    if(lit&&i<2)color=r()<.65?'#f6b463':'#ffd998'
    box(X,y+s*.08,s*.145,s*.113,color)
    box(X+s*.064,y+s*.08,s*.009,s*.13,dark)
    box(X,y+s*.12,s*.15,s*.007,dark)
  }
  if(lit)halo(x+s*.27,y+s*.145,s*.29,'#ffab4433')
  box(x+s*.02,y,s*.95,s*.035,'#040d2199')
  path([x-s*.025,y,x+s*.06,y-h*.21,x+a,y-h,x+s*.8,y-h,x+s*.94,y-h*.17,x+s*1.03,y],tile)
  path([x-s*.025,y,x+s*.06,y-h*.21,x+a,y-h,x+a+s*.18,y],dark)
  path([x,y,x+a,y-h*.85,x+a+s*.15,y],tile)
  path([x+s*.035,y,x+a,y-h*.76,x+a+s*.12,y],dark)
  for(let i=0;i<22;i++){
    const X=x+a+(s*.8-a)*i/22
    path([X,y-h,X+s*.12,y-h*.28,X+s*.19,y],dark,.006*s)
    path([X+s*.01,y-h,X+s*.13,y-h*.28,X+s*.2,y],edge,.0025*s)
  }
  for(let j=1;j<6;j++)box(x+a+j*s*.032,y-h+h*j/6,s*.8-a,h*.033,dark)
  box(x+a-s*.027,y-h-s*.017,s*.86-a,s*.04,dark)
  box(x+a-s*.027,y-h-s*.018,s*.86-a,s*.008,edge)
  path([x-s*.025,y-s*.016,x+s*.2,y,x+s*.86,y,x+s*1.03,y-s*.018],dark,s*.037)
  if(r()<.42){
    const X=x+s*.65
    box(X,y-h-s*.21,s*.009,s*.21,dark)
    path([X-s*.086,y-h-s*.18,X+s*.086,y-h-s*.15],dark,s*.008)
    for(let i=-2;i<=2;i++)box(X+i*s*.033,y-h-s*.196+i*s*.006,s*.006,s*.065,dark)
  }
}

function grove(p,r,x,y,s,shade,tip){
  for(let i=0;i<16;i++) {
    const X=x+s*(r()-.5),Y=y-s*.35*r()+abs(X-x)*.45
    const b=s*(.09+r()*.15)
    p.oval(X,Y,b,b*.82,shade)
    p.box(X-b*.39,Y,b*.78,y-Y+s*.36,shade)
    for(let j=0;j<13;j++){
      const a=pi*r(),d=b*(.67+r()*.33)
      const u=X+cos(a)*d,v=Y-sin(a)*d*.84
      p.oval(u,v,b*.26,b*.17,shade)
      p.path([u-b*.15,v,u,v-b*.21,u+b*.31,v],r()<.56?tip:shade)
    }
  }
}

function night(p,c,W,m) {
  const {box,path,oval,grad,halo}=p,r=random(3942)
  box(0,0,W,900,grad(0,421,'#060e2b','#102856','#174782','#337aa4','#9ac6cc'))
  halo(m,173,388,'#69e1ff56')
  for(let i=0;i<3600;i++){
    const x=r()*W,y=r()*380,w=pow(r(),5)
    if(y>297+r()*70)continue
    c.globalAlpha=r()*(1-y/450)
    oval(x,y,.36+w,.39+w,'#dbfff7')
    if(w>.93)halo(x,y,7,'#b9edff88')
  }
  c.globalAlpha=1
  for(let i=0;i<450;i++){
    const x=r()*W,y=256+r()*154
    box(x,y,5+r()*260,.4+r()*2.25,r()<.4?'#0a396317':'#d4fafa12')
  }
  halo(m,173,170,'#d9fff77e')
  halo(m,173,100,'#fffac996')
  oval(m,173,71,71,grad(102,244,'#fffde2','#ddf3d9'))
  for(let i=0;i<2100;i++){
    const a=r()*tau,d=Math.sqrt(r())*69,x=m+cos(a)*d,y=173+sin(a)*d
    oval(x,y,.3+r()*1.85,.3+r()*1.05,'#549ba21d')
  }
  const edge=389
  for(let j=0;j<4;j++){
    const color=['#4383a2','#29638d','#1b4b76','#13365c'][j]
    const shade=['#36769b','#225580','#113f6c','#0d2b50'][j]
    let ridge=[-3,edge+6],fog=0,limit=[1.1,.55,.4,.246][j]
    for(let x=-3;x<=W+5;x+=2) {
      const u=x/W
      fog=fog*.898+(r()-.5)*(3+j*.6)
      let height= j===0 ? 37+23*cos(u*13)+13*cos(u*42)+7*sin(u*87) :
        (173-32*j+28*sin(16*u+j)+14*cos(48*u+3*j)+6*sin(89*u))*(1-u/limit)
      if(j===0)height*=Math.min(1,abs(u-m/W)*7)
      else height=Math.max(height,(u-1+limit*.46)*(380+j*60))
      ridge.push(x,edge-height+fog)
    }
    path([...ridge,W+5,edge+6],color)
    for(let i=2;i<ridge.length;i+=2){
      const x=ridge[i],y=ridge[i+1]
      if(y>edge)continue
      const h=r()*(j+1)*2
      path([x-3,y+4,x,y-h,x+3,y+4],color)
      if(r()<.5)path([x,y+3,x+5,y+8,x+10+r()*37,y+50,x+3,y+12],shade)
    }
    if(j) for(let i=0;i<W*.5;i++){
      const k=floor(r()*(ridge.length/2-1))*2
      const x=ridge[k],y=ridge[k+1]+13+r()*59
      if(y>edge)continue
      box(x,y,4+r()*7,6+r()*8,shade)
      if(r()<.44)box(x+1.5,y+2,1+r()*2,1.4,r()<.6?'#ffd291':'#80afc3')
    }
  }
  box(0,edge,W,247,grad(edge,540,'#4589a8','#205681','#12345b'))
  for(let i=0;i<5150;i++) {
    const y=r()**1.5*170,x=r()*W,l=r()*(9+y*.27)
    const light=abs(x-m)<(13+y*.47)*(r()+r()+r())
    box(x,edge+y,l,r()*(.7+y*.009),light?r()<.18?'#ecffe6bd':'#93d9dd9f':r()<.65?'#0c356855':'#88d9e443')
  }
  const L=W*.332
  path([-1,350,L-76,379,L-61,386,L+26,390,L+72,400,-1,404],'#102c4e')
  for(let i=0;i<110;i++){
    const x=L*r(),y=380+r()*13
    box(x,y,r()*16,12,'#112747')
    if(r()<.72){
      box(x,y,2,1.6,'#ffcc86')
      for(let k=0;k<5;k++)box(x+r()*6-4,404+r()*20,r()*5,.9,'#ffd4887a')
    }
  }
  path([L-6,392,L-3,355,L+3,355,L+6,392],'#97b7bd')
  path([L-6,392,L-3,355,L,355,L-1,392],'#385878')
  box(L-7,354,14,3,'#0c294d');box(L-4,347,8,7,'#10284c')
  path([L-7,347,L,342,L+7,347],'#142a4b')
  box(L-1,338,1,6,'#10284c')
  box(0,550,W,150,'#0c203e')
  const vegetation=random(846)
  for(let i=0;i<3;i++){
    const s=42+i*23
    for(let x=-s;x<W;x+=s*(.64+r()*.28)) {
      const y=523+42*i-82*pow(abs(2*x/W-1),2)+r()*22+12*cos(x*.018)
      house(p,r,x,y,s*(.9+r()*.45),i)
      if(vegetation()<.22)grove(p,vegetation,x,y+s*.18,s*1.14,i?'#0d213b':'#18385d',i?'#213957':'#2d5672')
    }
  }
}

function carriage(p,c,index) {
  const {box,path,oval,halo,grad}=p,r=random(39+index),dark='#061427'
  c.translate(9,55)
  const W=466
  box(index===2?1:-10,71,W+18-(index===1?0:11),19,dark)
  if(index!==0){
    box(W,22,19,71,dark)
    for(let i=1;i<19;i+=4)box(W+i,22,1.8,71,'#28394a')
  }
  box(7,97,451,9,dark)
  for(let i=0;i<12;i++){
    const x=10+i*37
    box(x,102,30,9+r()*10,dark)
    box(x,104,26,3,'#223754')
  }
  for(const x of [43,364]){
    for(const a of [x,x+56]){
      oval(a,114,12,12,dark);oval(a,114,9,9,'#344256');oval(a,114,7,7,dark)
      oval(a,114,3.5,3.5,'#52616a')
    }
    box(x-10,104,76,10,'#101d32')
    box(x-8,105,71,2,'#4e5863')
    for(let i=0;i<5;i++)box(x+13,104+i*2.5,29,1,'#435368')
  }
  path([0,94,0,14,5,3,14,0,453,0,462,5,466,16,466,94,461,100,6,100],grad(0,100,'#24545e','#327274','#135159','#08313e'))
  box(1,17,W-2,47,grad(17,64,'#ae9270','#ead3a0','#c9b184'))
  box(0,65,W,2,'#ffe099')
  box(0,68,W,3,'#763e31')
  box(3,96,460,1.5,'#48747b')
  box(2,12,462,3,'#041931')
  path([0,12,4,4,14,-1,451,-1,461,3,466,12],grad(-1,12,'#81969f','#35536b','#152e45'))
  box(12,0,440,1.6,'#abc2bf')
  for(const x of [65,112,301,348]) {
    box(x,-8,36,7,'#19324c')
    box(x+3,-10,30,2,'#76909d')
    for(let j=0;j<4;j++)box(x+4,-8+j*2,26,1,'#436076')
  }
  if(index!==1) {
    box(183,-5,81,5,dark)
    path([192,-5,243,-25,213,-47,182,-24,236,-5],dark,2.4)
    path([199,-5,251,-25,217,-47,190,-24,241,-5],dark,1.35)
    box(197,-48,37,2,dark)
    path([190,-51,196,-47,234,-47,240,-51],dark,1.6)
  }
  function pane(x,w,door=false) {
    const h=door?31:35,y=22
    c.beginPath();(c.roundRect||c.rect).call(c,x-2,y-2,w+4,h+4,4);c.fillStyle=dark;c.fill()
    c.save()
    c.beginPath();(c.roundRect||c.rect).call(c,x,y,w,h,2.3);c.clip()
    box(x,y,w,h,grad(y,y+h,'#f69847','#ffe695','#fff3be','#f7b257'))
    box(x,y+2,w,2,'#fff7d0')
    box(x,y+7,w,1,'#ad5f35a6')
    box(x+w*.73,y,2,h,'#9954367d')
    if(!door) {
      box(x,y+h-5,w,6,'#bd6739')
      for(let i=5;i<w;i+=13){
        box(x+i,y+3,.85,7,'#885528a6')
        path([x+i,y+9,x+i-2,y+13,x+i+2,y+13,x+i,y+9],'#885528a6',.8)
      }
      for(let i=8;i<w;i+=16){
        if(r()<.56)continue
        const a=x+i,b=y+18+r()*7,f=r()<.55?'#432b2b':'#72402b'
        oval(a,b,4.6,5.6,f)
        oval(a+2.2,b+1.3,3.3,3.3,f)
        path([a-3,b+3,a+2,b+3,a+3,b+6,a+7,b+9,a+11,59,a-10,59,a-7,b+7,a-3,b+6],f)
      }
      box(x,y+15,w,1.1,'#573729a3')
    }
    path([x+2,y,x+10,y,x+25,y+h,x+17,y+h],'#fffdea33')
    c.restore()
    halo(x+w/2,y+h/2,w*.86,'#ffad382f')
  }
  for(const x of [39,205,371]) {
    box(x-2,16,60,77,'#092a38')
    box(x,17,56,75,'#16505a')
    box(x,17,56,47,'#c8ad81')
    box(x,65,56,2,'#e3c588')
    pane(x+5,18,true);pane(x+33,18,true)
    box(x+27,17,2,75,'#062334')
    box(x+1,93,54,2,'#788991')
  }
  for(const x of [104,270]) {
    pane(x,43);pane(x+50,43)
    box(x,62,94,1,'#96724a')
    box(x,73,94,1,'#347078')
    for(let j=0;j<8;j++)box(x+3+j*5,83,2,6,'#12343f')
  }
  for(const x of [7,435]){
    pane(x,24,true)
    box(x-3,58,30,3,'#765036')
  }
  if(index===0)box(440,7,16,6,'#ffe4ac')
  box(2,17,2,74,'#648989')
  box(462,18,2,75,'#718789')
  if(index===0){
    oval(463,76,4,4,'#fffce2')
    halo(461,76,16,'#fff2a2d9')
    oval(452,42,5,6,dark);box(446,47,12,6,dark);box(448,37,13,2,dark)
  }
  if(index===2){
    oval(3,78,3,3,'#ff4c25')
    halo(6,78,17,'#ff3c1bcf')
  }
}

function foreground(p,c,W) {
  const {box,path,oval,sag,grad}=p, r=random(4664), dark='#040e22'
  box(0,650,W,61,'#081831')
  box(0,650,W,3,'#87a7ad');box(0,655,W,3,'#294566')
  box(0,665,W,34,grad(665,699,'#030c20','#193451'))
  for(let x=-2;x<W;x+=61){
    path([x,700,x+61,664],dark,6)
    path([x+1,700,x+62,664],'#2c4560',1.2)
    box(x,662,6,41,dark);box(x,663,1.3,36,'#41617c')
    for(let j=0;j<4;j++)oval(x+3,668+j*9,1,1,'#39536d')
  }
  box(0,700,W,3,'#35506c')
  box(0,710,W,190,'#153157')
  const trees=random(982)
  for(let x=0;x<W;x+=60)grove(p,trees,x,761,80,'#0f2442','#203b5e')
  for(let x=-82;x<W;x+=105)house(p,r,x,762+r()*36,146,2)
  for(let x=50;x<W;x+=445) {
    box(x,711,73,130,dark);box(x+49,714,24,114,'#193451')
    box(x-12,709,97,15,dark)
  }
  const a=W*.139, b=W*.875
  const supports=[a-720,a,b,b+720]
  for(let j=0;j<3;j++){
    const l=supports[j],u=supports[j+1]
    sag(l,369,u,369,97,dark,2.4)
    sag(l,383,u,383,118,dark,1.1)
    box(l,476,u-l,1.7,dark)
    for(let i=0;i<12;i++){
      const k=i/12
      box(l+(u-l)*k,369+194*k*(1-k),1,108-194*k*(1-k),dark)
    }
  }
  for(const x of [a,b]) {
    box(x-6,344,12,326,dark);box(x+4,345,2,304,'#274666')
    path([x-7,381,x-64,381,x+6,417],dark,4)
    path([x+6,389,x+41,472,x-8,472],dark,3)
    box(x-19,367,42,5,dark)
    for(let j=0;j<5;j++)box(x+16,351+j*3,7,2,dark)
    for(let j=0;j<13;j++)box(x-10,421+j*17,11,2,dark)
  }
  for(let x=-40;x<W;x+=140)house(p,r,x,850+42*sin(x*.011),203,3)
  house(p,r,-117,773,473,3)
  house(p,r,W-367,787,489,3)
  for(const x of [W*.23,W*.67,W*.73])grove(p,trees,x,853,127,'#050f22','#0e2340')
  box(0,886,W,14,dark)
  for(let j=0;j<4;j++)sag(-18,574+j*13,W+18,629+j*17,466+j*14,dark,j===2?5:2)
  for(let i=0;i<1800;i++){
    const x=r()*W,y=905,h=(r()**3*151+10)*(.6+cos(x*.006)**4)
    const bend=r()*67-25
    path([x-3,y,x+bend*.58,y-h*.76,x+bend,y-h,x+bend*.64,y-h*.74,x+3,y],dark)
    if(i%7===0)oval(x+bend,y-h,1.7,8,dark)
  }
}

function setup(W,s) {
  const m=.679*W,r=random(2381)
  const sky=layer(W,900,s,(p,c)=>night(p,c,W,m))
  const front=layer(W,560,s,(p,c)=>{c.translate(0,-340);foreground(p,c,W)})
  const cars=[0,1,2].map(i=>layer(484,183,s,(p,c)=>carriage(p,c,i)))
  const clouds=layer(W+160,360,s,({path,box})=>{
    for(let i=0;i<16;i++){
      const x=r()*(W+400)-125,y=80+r()*252,l=140+r()*395
      const f=i%3?'#86bdda22':'#9fd7e041'
      const a=[x-l*.52,y]
      for(let k=-60;k<=60;k++){
        const q=k/60
        a.push(x+q*l*.5,y-(1-q*q)*(10+6*sin(q*7+i)+3*sin(q*23+i)+r()*2))
      }
      path([...a,x+l*.62,y+1],f)
      for(let j=0;j<8;j++)box(x+r()*l*.9-l*.62,y+r()*8,r()*l*.6,.5+r(),f)
    }
  })
  const grain=layer(300,300,1,(_,c)=>{
    const img=c.createImageData(300,300)
    for(let i=0;i<img.data.length;i+=4) {
      const v=r()
      img.data[i]=img.data[i+1]=img.data[i+2]=v>.53?255:0
      img.data[i+3]=floor(abs(v-.53)*22)
    }
    c.putImageData(img,0,0)
  })
  return {W,s,m,sky,front,clouds,grain,cars}
}

export function train(ctx,w,h,t) {
  if(!w||!h)return
  const W=900*w/h,s=h/900
  if(!cache||cache.W!==W||cache.s!==s)cache=setup(W,s)
  const {m,sky,front,cars,clouds,grain}=cache
  const {box,oval,halo,path}=ink(ctx),r=random(825)
  ctx.save()
  ctx.scale(s,s)
  const draw=(a,x,y)=>ctx.drawImage(a,x,y,a.width/s,a.height/s)
  draw(sky,0,0)
  for(let i=0;i<168;i++) {
    const x=(r()*W+t*1.7)%W,y=r()*293
    if((x-m)**2+(y-173)**2<5500)continue
    ctx.globalAlpha=.52+.45*sin(i+t*(.8+r()*2))
    oval(x,y,1.15,1.15,'#fcfbd8')
    if(i%8===0){
      path([x-5,y,x+5,y,x,y+1],'#d7fcff')
      path([x,y-6,x+1,y,x,y+6],'#d7fcff')
      halo(x,y,11,'#76c5ff99')
    }
  }
  ctx.globalAlpha=1
  draw(clouds,-118+t*10,0)
  const L=W*.332,F=.5+.5*cos(t*2.3)
  halo(L,351,9+23*F**5,'#ffcd78ce')
  box(L-3,349,6,5,'#ffefba')
  for(let i=0;i<177;i++){
    const y=r()*107,x=m+(r()-.5)*(62+y*1.9)+8*sin(t+i)
    ctx.globalAlpha=.4+.39*cos(i+t*(1+r()*4))
    box(x,391+y,2+r()*(6+y*.15),1.24,'#ebffe8')
  }
  ctx.globalAlpha=1
  for(let i=0;i<3;i++){
    const x=W*(.45+.17*i)+t*(i===1?-7:4),y=423+24*sin(i*7.7)+sin(t*2+i)
    ctx.save()
    ctx.translate(x,y)
    ctx.scale(i===1?-1.3:.69+.12*i,i===1?1.3:.69+.12*i)
    ctx.translate(-x,-y)
    path([x-13,y,x+4,y-13,x+11,y],'#163253',.7)
    path([x-16,y,x+14,y-1,x+9,y+4,x-10,y+4],'#0c2a4c')
    box(x-7,y-5,11,6,'#173d5c');box(x-4,y-4,5,3,'#ffe486')
    box(x+4,y-13,1,13,'#183352');halo(x,y-2,11,'#ffbd6599')
    for(let j=0;j<6;j++)box(x+sin(j+3*t)*3-3,y+6+j*2,5,1,'#ffc8748a')
    ctx.restore()
  }
  const nose=-76+(W+3*484+152)*t/7
  const beam=ctx.createLinearGradient(nose,0,nose+230,0)
  beam.addColorStop(0,'#ffdb835e');beam.addColorStop(1,'#ffe4af00')
  path([nose-10,596,nose+230,564,nose+230,650,nose-10,606],beam)
  for(let i=2;i>=0;i--) {
    const x=nose-484*(i+1)
    if(x>W||x+484<0)continue
    draw(cars[i],x,469+.62*sin(16*t-i*3))
    for(let k=0;k<4;k++)halo(x+65+k*115,568,100,'#ffac301c')
  }
  halo(nose-12,600,49,'#ffdf8dc9')
  draw(front,0,340)
  const vignette=ctx.createRadialGradient(W*.5,430,280,W*.5,430,Math.hypot(W/2,470))
  vignette.addColorStop(0,'#03091e00');vignette.addColorStop(1,'#02051b8c')
  box(0,0,W,900,vignette)
  ctx.scale(1/s,1/s)
  box(0,0,w,h,ctx.createPattern(grain,'repeat'))
  ctx.restore()
}
