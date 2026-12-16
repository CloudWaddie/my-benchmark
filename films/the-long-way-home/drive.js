const tau = Math.PI * 2
const {sin, cos, exp, abs, floor} = Math
const random = seed => () => ((seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 4294967296)
const box = (c, color, ...r) => {
  c.fillStyle = color
  c.fillRect(...r)
}
function oval(c, color, x, y, a, b = a) {
  c.beginPath()
  c.ellipse(x,y,a,b,0,0,tau)
  c.fillStyle = color
  c.fill()
}
function path(c, color, d, width) {
  const p = typeof d === 'string' ? new Path2D(d) : d
  if (width) {
    c.lineWidth = width
    c.strokeStyle = color
    c.stroke(p)
  } else {
    c.fillStyle = color
    c.fill(p)
  }
}
function line(c, color, width, x, y, a, b) {
  c.beginPath()
  c.moveTo(x,y)
  c.lineTo(a,b)
  c.strokeStyle = color
  c.lineWidth = width
  c.stroke()
}
function wash(c,y,h,...colors) {
  const g = c.createLinearGradient(0,y,0,y+h)
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v))
  return g
}
function light(c,x,y,r,color) {
  const g = c.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,color)
  g.addColorStop(1,color.slice(0,7)+'00')
  box(c,g,x-r,y-r,r*2,r*2)
}
function sky(c,W,m) {
  const r = random(56)
  box(c,wash(c,0,430,'#806286','#c47786','#f68a79','#ff9b72','#ffcd88'),0,0,W,430)
  light(c,m,274,525,'#ffb6669c')
  light(c,m,260,168,'#ffdb988c')
  oval(c,'#fff5cf',m,258,85)
  oval(c,'#fffae0',m,257,83)
  for(let i=0;i<75;i++) {
    const x = r()*(W+500)-250, y = r()*415, size = r()**2*305+30
    const f = (1-y/550)
    if(abs(x-m)<size+90 && y>150 && y<310) continue
    c.save()
    c.translate(x,y)
    c.transform(1,-.035,0,1,0,0)
    const tint = r()>.38?'#ffbc8b':'#914e76'
    c.globalAlpha = r()*.32+.08
    for(let j=0;j<55;j++) {
      const u = r()*2-1, h = (1-u*u)*size*f*.1
      oval(c,tint,u*size,-h*r(),size*(.02+r()*.17),.7+h*r()*.48)
    }
    for(let j=0;j<20;j++) {
      oval(c,'#ffc988',(r()*2-1)*size,r()*6-2,size*r()*.42,.3+r()*1.4)
    }
    c.restore()
  }
  for(let i=0;i<120;i++) {
    const x = W*r(), y = r()*415
    oval(c,'#ffe0a068',x,y,r()**3*143+4,.3+r()*1.35)
  }
  const water = wash(c,424,275,'#fc9a72','#cc7974','#6d6380','#35557a','#1b4868','#143656')
  box(c,water,0,424,W,284)
  light(c,m,430,400,'#ffab55ac')
  oval(c,'#fffce2bc',m,258,84)
  for(let i=0;i<W*6;i++) {
    const x = W*r(), v=r(), y = 424+v*267
    const highlight = exp(-((x-m)**2)/(2*(40+v*120)**2))
    let col = r()<highlight ? (r()<.5?'#ffd58d':'#fff2be') :
      r()<.51 ? '#ff956d' : '#182e56'
    c.globalAlpha = r()*.45+.04
    oval(c,col,x,y,(3+v*38)*r()+1,r()*(.62+v*1.8)+.24)
  }
  c.globalAlpha = 1
  box(c,'#ffe28c',0,424,W,1.3)
}
function pine(c,r,x,y,h,col) {
  const lean=(r()-.45)*h*.7
  line(c,col,h*.076,x,y,x+lean,y-h*.82)
  for(let j=0;j<7;j++) {
    const v=.28+r()*.63
    const a=x+lean*v,b=y-v*h,e=a+h*(r()-.5)*(.98-v*.55)
    line(c,col,h*.047,a,b+h*.1,e,b)
    for(let k=0;k<4;k++) oval(c,col,e+(r()-.5)*h*.25,b-h*r()*.12,h*(r()*.11+.09),h*.078)
  }
}
function cape(c,W,m,n,delta) {
  const r = random(808+n)
  const color = ['#946581','#68567b','#3d537a','#24496a','#143451'][n]
  const edge = m+[68,181,287,440,594][n]
  const height = [257,213,197,165,130][n]
  const base = [428,437,455,486,529][n]
  const X = W+delta
  const slope = x => {
    const u=x-edge
    return base-Math.min(1,(u/585)**.73)*
      (height+31*sin(u*.013+n*1.4)+13*cos(u*.037)+7*sin(u*.055)+4*cos(u*.107)+1.4*cos(u*.52))
  }
  const mass = new Path2D()
  mass.moveTo(edge,base)
  for(let x=edge;x<=X+2;x++) {
    const y=slope(x)-r()*(n+1)*1.25
    mass.lineTo(x,y)
    if(n>1 && x>edge+9 && r()<.35) {
      const h=Math.min(x-edge,3+r()**3*n*4)
      oval(c,color,x,y,h*.6,h*.55)
      if(n===4 && r()<.25) pine(c,r,x,y+4,h*2,color)
    }
  }
  mass.lineTo(X+2,base)
  mass.closePath()
  path(c,wash(c,base-height,height,color,color,['#bd7881','#995e78','#60577a','#3f5273','#18405e'][n]),mass)
  c.save()
  c.clip(mass)
  for(let i=0;i<(X-edge)*2.5;i++) {
    const x=edge+r()*(X-edge),y=slope(x)+r()*height
    line(c,r()<.7?'#121c3a20':'#e5c08a15',.5+r()*2,x,y,x+r()*32,y-r()*25)
  }
  if(n>=3) {
    for(let i=0;i<310;i++) {
      const x=edge+r()*(X-edge), y=base-6-floor(r()**2*13)*7+r()*3
      const a=r()*12+5
      box(c,r()<.5?'#425477':'#5c5873',x,y,a,5)
      line(c,'#182f51',2.3,x-2,y,x+a+2,y)
      if(r()<.56) box(c,'#ffb172',x+2,y+2,1+r()*3,1.5)
    }
  }
  c.restore()
  if(n===4 && edge+185<X) {
    const x=edge+148,y=slope(x)
    c.save()
    c.translate(x,y)
    path(c,'#f4a980','M-12 8L-6 -52H6L11 8Z')
    path(c,'#736078','M-1 -52H6L11 8H-2Z')
    box(c,color,-10,-55,20,4)
    box(c,color,-7,-68,14,13)
    box(c,'#ffe69e',-5,-65,8,8)
    path(c,color,'M-11 -67L0 -75L11 -67Z')
    line(c,color,1.4,0,-73,0,-83)
    for(let i=0;i<3;i++) box(c,color,-4,-42+i*14,2.4,5)
    light(c,-2,-61,21,'#ffcf8766')
    c.restore()
    for(let i=0;i<16;i++) pine(c,r,x+r()*74-35,y+11,9+r()*16,color)
  }
  for(let i=0;i<530;i++) {
    const x=edge+r()*(X-edge),d=r()**2*(6+n*6)
    box(c,color+'63',x-27*r(),base+d,r()*62,2*r())
  }
}
function poles(c) {
  const ink='#171e3a'
  c.translate(80,0)
  path(c,ink,'M-7 23H7L11 705H-11Z')
  path(c,'#ad6261','M-7 24H-5L-7 680H-11Z')
  for(const y of [49,125,203]) {
    box(c,ink,-49,y,98,6)
    line(c,ink,2,-41,y+6,0,y+34)
    line(c,ink,2,41,y+6,0,y+34)
    for(const x of [-40,-17,24,41]) {
      box(c,ink,x-2,y-16,4,19)
      for(let i=0;i<3;i++) box(c,ink,x-4,y-14+i*4,8,2.5)
    }
  }
  for(let i=0;i<14;i++) box(c,'#101933',-11,32+i*24,23,4)
  for(let i=0;i<8;i++) line(c,ink,3,0,355+i*27,(i%2?1:-1)*21,355+i*27)
  box(c,ink,12,152,30,44)
  box(c,'#783f53',13,154,2,38)
  box(c,ink,9,151,36,4)
  box(c,ink,-32,222,21,35)
  path(c,ink,'M-25 218C-60 157 40 164 28 132M33 188Q41 235 -8 224M-18 246C-32 353 40 325 9 248',2)
  for(let i=0;i<3;i++) box(c,'#fb9a68',-9,513+i*11,8,5)
}
function verge(c,W) {
  const r=random(788)
  for(let i=0;i<2300;i++) {
    const x=W*r(),h=15+r()**2*75
    const y=900-18*sin(x*tau/600)-18*cos(x*tau/400)
    const shade = r()<.5?'#121a33':'#19223b'
    const a=x+65*r()-26
    line(c,shade,1+r()*3,x,910,a,y-h)
    if(r()<.12) line(c,r()<.55?'#442c43':shade,2,a,y-h,a+13,y-h-17)
    oval(c,shade,x,y-h*.52,r()*25,r()*12)
  }
  for(let j=0;j<12;j++) {
    const x=45+1070*r(),h=r()*63+70
    for(let i=0;i<9;i++){
      const a=x+100*r()-35,y=896-h*r()
      line(c,'#181e38',2,x,901,a,y)
      const shade=r()<.66?'#28203b':'#603248'
      for(let k=0;k<9;k++) oval(c,shade,a+k*1.8,y-2*k,4*r()+1,3)
    }
  }
}
function street(c,W) {
  const r=random(641)
  for(let x=0;x<W;x+=125) {
    box(c,'#182544',x,614,10,72)
    box(c,'#c96d58',x,615,2,55)
    box(c,'#f6ac7d',x+2,624,3,6)
  }
  for(const y of [612,650]) {
    box(c,'#1e2e49',0,y,W,9)
    box(c,'#ed926c',0,y,W,2)
    box(c,'#904961',0,y+2,W,1)
  }
  box(c,'#252942',0,677,W,33)
  box(c,'#995566',0,677,W,5)
  box(c,'#eb8e65',0,677,W,1.8)
  for(let i=0;i<W;i+=200) box(c,'#161d33',i,680,2,24)
  box(c,wash(c,705,195,'#663d54','#413451','#1b243f'),0,705,W,195)
  box(c,'#da816b',0,713,W,4)
  for(let i=0;i<W;i+=500) box(c,'#c1756c',i,799,298,7)
  for(let i=0;i<2600;i++) box(c,r()<.45?'#ec907329':'#060c261f',W*r(),681+215*r(),r()**3*75,1.3*r())
}
function car(c) {
  const ink='#151b33'
  c.lineJoin='round'
  const body='M-155 -10L-157 -47Q-157 -56 -147 -58L-93 -67L-46 -112Q-41 -117 -31 -117L102 -117Q114 -117 118 -109L148 -60L151 -9L125 -6H-148Z'
  path(c,ink,body,6)
  path(c,wash(c,-119,110,'#ff8658','#e6342a','#ff452b','#b01a2c','#87172f'),body)
  path(c,'#ff9259','M-153 -55L-93 -68L-45 -113L-37 -117L112 -117L117 -112L-35 -112L-82 -65Z')
  path(c,ink,'M-85 -64L-43 -108Q-39 -111 -30 -111H104Q109 -111 112 -105L134 -64Z')
  const glass='M-74 -68L-38 -106H14L12 -68ZM22 -106H75L81 -68H22ZM81 -106H104L126 -68H88Z'
  path(c,wash(c,-107,42,'#654864','#c97c75','#ffb36d'),glass)
  c.save()
  c.clip(new Path2D(glass))
  path(c,ink,'M-45 -60L-37 -73L-8 -74L-7 -84Q-13 -83 -14 -88L-17 -89L-14 -94Q-19 -106 0 -105Q12 -104 4 -87L1 -83L9 -73L15 -59ZM40 -65L47 -88Q52 -103 65 -96Q74 -88 66 -82L59 -73L69 -61ZM91 -65L97 -86H109L114 -65Z')
  path(c,'#f7cd99','M-33 -73L-16 -75L-5 -83L6 -78L10 -64H-14Z')
  path(c,'#ffb13f','M26 -65L42 -80L54 -75L59 -65Z')
  path(c,'#161931','M-42 -80L-38 -82L-31 -77L-16 -75L-18 -70L-36 -73ZM44 -80L48 -94Q55 -101 65 -95L69 -86L65 -80L59 -76L57 -72L51 -75Z')
  path(c,'#fff3d3','M-18 -78L-5 -83L0 -76L-5 -69L-21 -72Z')
  path(c,'#f5945b','M-14 -95L-8 -98L-7 -90L-11 -87L-14 -89L-17 -90ZM48 -87L55 -85L52 -79L48 -81L46 -84Z')
  line(c,'#502f46',1.7,-14,-94,-12,-94)
  line(c,ink,3,-40,-81,-29,-64)
  path(c,'#fff5bc33','M-32 -112L-68 -61H-46L-15 -112ZM36 -108L16 -70H21L43 -108ZM95 -110L69 -57H78L105 -110Z')
  c.restore()
  path(c,'#7d1e32','M-52 -66V-20H19V-64M19 -20H60L81 -49L79 -64',1.5)
  path(c,'#ffb170','M-145 -57L-80 -63L138 -63L143 -60L-80 -60Z')
  box(c,ink,-152,-33,298,5)
  box(c,'#ee7751',-148,-34,284,1.6)
  for(const x of [-102,98]) {
    oval(c,ink,x,-11,30,30)
    oval(c,'#781f30',x,-11,28,28)
    oval(c,ink,x,-9,27,28)
  }
  box(c,ink,-161,-24,29,15)
  box(c,ink,131,-24,26,14)
  box(c,'#a1a0a2',-162,-24,26,4)
  box(c,'#efc398',132,-24,25,3)
  box(c,'#fff4bb',-157,-49,16,13)
  box(c,'#ffab43',-141,-49,7,13)
  box(c,'#771629',134,-54,16,26)
  box(c,'#ff572b',136,-52,15,12)
  box(c,'#ffb548',138,-36,12,5)
  for(const x of [0,59]) {
    box(c,ink,x,-55,14,4)
    box(c,'#eda082',x,-55,14,1)
  }
  box(c,ink,-62,-76,11,13)
  oval(c,ink,-59,-76,9,6)
  line(c,ink,1.5,91,-116,119,-146)
  light(c,-155,-42,40,'#ffbd6777')
  light(c,150,-45,25,'#ff3d2055')
}
let cache
export function releaseDrive() { cache = null }
function build(w,h) {
  const s=h/900,W=w/s,m=W*.31
  function layer(width,y,height,paint) {
    const a = typeof OffscreenCanvas !== 'undefined' ? new OffscreenCanvas(1,1) : document.createElement('canvas')
    a.width=Math.ceil(width*s)
    a.height=Math.ceil(height*s)
    const c=a.getContext('2d')
    c.scale(s,s)
    c.translate(0,-y)
    paint(c,width)
    return (ctx,x=0,dy=0)=>ctx.drawImage(a,x,y+dy,a.width/s,a.height/s)
  }
  const backdrop=layer(W,0,710,c=>sky(c,W,m))
  const hills=[3,6,10,17,28].map((v,n)=>{
    const y=90+n*40
    const draw=layer(W+v*9,y,575-y,c=>cape(c,W,m,n,v*9))
    return (c,t)=>draw(c,(t-9)*v)
  })
  const post=layer(160,0,678,poles)
  const road=layer(1000,605,295,street)
  const grass=layer(1200,733,167,verge)
  const hatch=layer(420,-150,186,c=>{c.translate(210,0);car(c)})
  const paper=layer(W,0,900,c=>{
    const iw=c.canvas.width,ih=c.canvas.height
    const data=c.createImageData(iw,ih)
    const r=random(1856)
    for(let i=0;i<data.data.length;i+=4) {
      const v=r()
      data.data[i]=data.data[i+1]=data.data[i+2]=v>.5?255:0
      data.data[i+3]=abs(v-.5)*29
    }
    c.putImageData(data,0,0)
  })
  return {w,h,W,m,s,backdrop,hills,post,road,grass,hatch,paper}
}
function wheels(c,t) {
  for(const x of [-102,98]) {
    oval(c,'#0c1123',x,0,24)
    oval(c,'#827282',x,0,15.4)
    oval(c,'#23233a',x,0,13)
    oval(c,'#c79b89',x,0,10.5)
    for(let j=0;j<6;j++) {
      const a=j*tau/6-19*t
      oval(c,'#433041',x+8*cos(a),8*sin(a),1.8)
    }
    oval(c,'#ffe2b2',x,0,3.5)
  }
}
function trawler(c,x,t) {
  c.save()
  c.translate(x,466+1.2*sin(t*2))
  const ink='#392946'
  oval(c,'#ffd7959e',-43,0,86,.85)
  for(let i=0;i<11;i++) oval(c,'#49345361',14*sin(i+t*1.4),i*1.7,22-i*1.6,.85)
  c.rotate(.017*sin(t*1.8))
  path(c,ink,'M-38 -10L9 -9L39 -15L30 0H-34Z')
  path(c,'#f8b27c','M-16 -9L-14 -21H1L5 -9Z')
  box(c,ink,-14,-19,12,5)
  box(c,ink,-18,-22,21,2)
  line(c,ink,1.6,-11,-20,-14,-40)
  line(c,ink,1,-14,-35,25,-11)
  line(c,ink,1,-14,-37,-33,-8)
  line(c,ink,2,-22,-10,-33,-27)
  box(c,ink,-19,-31,11,1.8)
  oval(c,'#ffefaf',-14,-40,1.5)
  c.restore()
}
export function drive(ctx,w,h,t) {
  if(!cache||cache.w!==w||cache.h!==h) cache=build(w,h)
  const {s,W,m,backdrop,hills,post,road,grass,hatch,paper}=cache
  const c=ctx
  c.save()
  box(c,'#29233e',0,0,w,h)
  c.scale(s,s)
  backdrop(c)
  const r=random(77)
  for(let i=0;i<410;i++) {
    const d=r(),v=.5+.5*sin(t*(3+r()*3)+r()*tau)
    const x=m+(r()+r()+r()-1.5)*(67+d*104)+10*sin(i+t*1.5)
    const y=426+d**1.7*251
    c.globalAlpha=v*.9
    oval(c,i%3?'#ffe08d':'#fffad5',x,y,v*(3+r()*24),.5+d*1.4)
  }
  c.globalAlpha=1
  for(const draw of hills)draw(c,t)
  trawler(c,W*.075+23*t,t)
  for(let i=0;i<7;i++) {
    const x=W*.395-24*t+i*29,y=263+sin(i*6.8)*34+13*sin(i*9.8)+7*sin(t+i)
    const a=sin(i*30+t*4)*5
    line(c,'#502e48',1.7,x-8,y+a,x,y+2)
    line(c,'#502e48',1.7,x,y+2,x+7,y+a)
  }
  for(let x=(409*t+240)%960-960;x<W+80;x+=960) {
    for(const [y,d,k] of [[30,119,1.9],[39,104,1.4],[110,86,2.6],[114,102,1.2],[147,68,3],[154,81,1.1]]) {
      const p=new Path2D()
      p.moveTo(x,y)
      p.quadraticCurveTo(x+486,y+d,x+960,y)
      path(c,'#242039',p,k)
    }
    post(c,x-80)
  }
  for(let x=(458*t)%1000-1000;x<W;x+=1000)road(c,x)
  c.save()
  c.translate(W*.52+28*sin(t*.83)-6*t,747)
  const scale=Math.min(1,W/860)
  c.scale(scale,scale)
  oval(c,'#101327a6',0,22,174,9)
  const beam=c.createLinearGradient(-386,0,-152,0)
  beam.addColorStop(0,'#ffb64700')
  beam.addColorStop(1,'#ffbf6759')
  path(c,beam,'M-156 -49L-385 -48L-375 15L-156 -36Z')
  hatch(c,-210,1.1*sin(t*14)+.5*sin(t*35))
  wheels(c,t)
  c.restore()
  for(let x=(811*t)%1200-1200;x<W;x+=1200)grass(c,x)
  paper(c)
  c.restore()
}
