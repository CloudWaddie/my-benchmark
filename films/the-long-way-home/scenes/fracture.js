import {Surface} from '../surface.js'
const k='#03060a', b='#0b111a', n='#233341', s='#536774', a='#99aab2', p='#eaf3f3', r='#9c252b', v='#ed4538', o='#ab914e'
const {sin,cos,PI,sqrt,pow,abs,floor}=Math, tau=PI*2
let c, seed, image, last
paint.release=()=>{image=last=null}
const ran=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
function put(x=0,y=0,angle=0,sx=1,sy=sx){c.save();c.translate(x,y);if(angle)c.rotate(angle);c.scale(sx,sy)}
const pop=()=>c.restore()
function pen(f,w){c.strokeStyle=f;c.lineWidth=w;c.stroke()}
function fill(f){c.fillStyle=f;c.fill()}
function box(f,x,y,w,h){c.fillStyle=f;c.fillRect(x,y,w,h)}
function path(f,d,w){let h=new Path2D(d);if(w){c.strokeStyle=f;c.lineWidth=w;c.stroke(h)}else{c.fillStyle=f;c.fill(h)}}
function poly(f,m,w){c.beginPath();c.moveTo(m[0],m[1]);for(let j=2;j<m.length;j+=2)c.lineTo(m[j],m[j+1]);if(w)pen(f,w);else fill(f)}
function dot(f,x,y,w,h=w){c.beginPath();c.ellipse(x,y,w,h,0,0,tau);fill(f)}
function grad(x,y,X,Y,...fs){let g=c.createLinearGradient(x,y,X,Y);fs.forEach((f,i)=>g.addColorStop(i/(fs.length-1),f));return g}
function plate(id,w,h,fn){
  if(id!==last){
    image=new Surface(w,h)
    let old=c, num=seed;c=image.getContext('2d');seed=id
    fn();c=old;seed=num;last=id
  }
  return image
}
function car(t) {
  path(k,'M-54 8L-52-18 -31-24 -11-42Q-8-46 4-46L42-44 53-24 55 2 49 10 47 16Q35 25 28 13L-21 12Q-26 27-41 18L-45 11Z')
  path(r,'M-52 3L-49-16 -29-21 -8-42 40-41 51-21 52 4 44 5Q37-10 26 7L-20 8Q-32-9-44 5Z')
  path(v,'M-50-16L-29-21 -8-42 39-41 30-38 -7-39 -26-17 46-21 -20-13Z')
  path(k,'M-23-18L-5-37 39-38 46-21Z')
  path(s,'M-20-19L-4-36 9-36 5-23ZM13-36L31-36 19-30 11-23Z')
  poly(a,[-19,-19,-4,-36,0,-36])
  poly(k,[9,-36,11,-17,13,-36])
  poly('#600f19',[-50,-7,52,-12,52,3,41,4,35,-1,27,5,-20,7,-30,-3,-45,6,-50,5])
  poly(k,[-51,-5,51,-10],2)
  box(p,-51,-13,7,5);box(v,46,-15,6,7);box(p,46,-14,5,2)
  box(p,14,-14,7,1.5)
  for(let x of [-33,35]){
    dot(k,x,10,11,12);dot(s,x,10,6,7);dot(b,x,10,4,4)
    dot(a,x+cos(t*16)*4,10+sin(t*16)*4,1.4)
  }
}
function house(x,y){
  put(x,y)
  poly(k,[-64,0,20,42,122,3,48,-35])
  poly(k,[-49,1,-49,-62,0,-88,50,-59,50,1,0,26])
  poly(a,[-46,-47,-1,-26,-1,21,-46,0])
  poly(s,[2,-22,47,-46,47,-1,2,22])
  poly(n,[-46,-47,-1,-26,-1,-10,-46,-37])
  for(let j=0;j<2;j++){
    put(0,0,0,j?-1:1,1)
    c.transform(1,.5,0,1,0,0)
    box(k,-39,-34,33,15);box(k,-42,-13,39,32)
    for(let i=0;i<5;i++){
      box(j?s:p,-37+6*i,-31,4,10)
      box(j?n:a,-39+7*i,-9,5,11)
      box(j?n:s,-39+7*i,4,5,12)
    }
    box(k,-49,-17,49,3)
    box(a,-44,-18,43,1)
    pop()
  }
  path(k,'M-62-54Q-39-54-30-100L28-71 61-51 55-43 1-18Z')
  poly(n,[-59,-53,-5,-82,56,-52,0,-23])
  path(k,'M-37-97L26-66 61-49 47-46 25-58 1-22-61-52Z')
  path(s,'M-60-53Q-43-65-35-94L24-65Q19-39 0-23Z')
  for(let i=0;i<13;i++){
    let X=i*4.7
    c.beginPath();c.moveTo(-35+X,-95+X*.5);c.quadraticCurveTo(-44+X,-66+X*.5,-60+X,-53+X*.5);pen(k,2.6)
    c.lineTo(-60+X,-51+X*.5);pen(i%4===0?p:a,.65)
  }
  poly(k,[-40,-99,28,-65],5);poly(p,[-39,-101,29,-67],1.7)
  poly(a,[1,-25,26,-64,56,-48],1.7)
  poly(n,[12,-39,26,-59,46,-47])
  if(ran()<.39){
    poly(k,[-17,-74,-17,-123,-17,-113,-31,-121,-4,-107],1.6)
    for(let i=0;i<5;i++)poly(k,[-33+5*i,-118+2.5*i,-26+5*i,-125+2.5*i],1)
  }
  pop()
}
function neighborhood(){
  box('#334958',0,0,960,480)
  for(let i=0;i<4100;i++){
    let x=ran()*960,y=ran()*480
    poly(i%7?n:s,[x,y,x+12*ran(),y+6],.65)
  }
  for(let j=-4;j<5;j++)for(let l=0;l<2;l++){
    put(j*480,j*240,0,l?-1:1,1)
    for(let i=-36;i<=36;i++){
      let x=i*50
      poly(s,[x,x*.5-3,x+26,x*.5+10],1.8)
      for(let z of [-1,1]){
        let y=x*.5+z*62
        poly(a,[x,y,x+50,y+25],2)
        for(let m=0;m<8;m++){
          let q=ran()*50
          poly(k,[x+q,y+q*.5,x+q-7*z,y+q*.5-8*z],.8)
        }
      }
    }
    pop()
  }
  for(let j=-2;j<=4;j++)for(let i=-3;i<=4;i++){
    let x=480*(i-j),y=240*(i+j)
    if(x<-120||x>1080||y>520||y<-550)continue
    poly(k,[x,y+56,x+365,y+239,x,y+422,x-365,y+239])
    poly(a,[x,y+48,x+364,y+230,x,y+412,x-364,y+230])
    for(let j=0;j<270;j++){
      let v=ran()*304,u=ran()*304,X=x-v+u,Y=y+(.5*v+.5*u)+72
      poly(s,[X,Y,X+17,Y-9],1)
    }
    for(let d=0;d<=4;d++)for(let m=0;m<3;m++){
      let h=d-m
      if(h>=0&&h<3)house(x+(m-h)*118,y+d*59+153)
    }
  }
}
function bridge(x,y,flip){
  put(x,y,0,flip,1)
  path(k,'M-90-730L-90-124Q-90-39 12 13L960 487 960 670 -26 162Q-178 99-178-124L-178-730Z')
  for(let i=0;i<11;i++){
    put(i*93,i*46)
    poly(n,[0,131,0,84,7,99,80,136,87,176],2)
    poly(s,[0,65,0,149,6,154,6,68])
    pop()
  }
  path(s,'M-91-760L-91-126Q-91-44 26 14L1130 566 1130 647 -49 57Q-200-16-200-126L-200-760Z')
  path(b,'M-99-760L-99-130Q-99-43 19 17L1130 572 1130 637 -48 49Q-191-20-191-130L-191-760Z')
  path(a,'M-200-760L-200-130Q-200-14-49 57L1130 647',3)
  c.setLineDash([24,23]);path(p,'M-146-760L-146-130Q-146-30-32 21L1130 602',2);c.setLineDash([])
  for(let i=0;i<120;i++){
    let x=ran()*1000
    poly(n,[x,72+x*.5,x+ran()*17,58+x*.5],1)
  }
  for(let i=0;i<6;i++){put(-40-i*66,-261-i*33,-PI/2);house(0,0);pop()}
  pop()
}
function maze(t){
  let tile=plate(25,960,480,neighborhood)
  let d=(t*123+70)%960
  box(k,0,0,1500,1000)
  put(750,457,-.165+.17*sin(t*.74),1.08)
  c.transform(1,0,.21*sin(t*1.1),1,0,0)
  for(let x=-2;x<=1;x++)for(let y=-2;y<=2;y++)c.drawImage(tile,960*x+d,480*y+d*.5,961,481)
  let phase=(t*123+390)%960
  let sh=35*sin(t*1.56)
  bridge(phase-1470,phase*.5-963+sh,1)
  bridge(phase-510,phase*.5-483+sh,1)
  bridge(phase+450,phase*.5-3+sh,1)
  put(39*cos(1.7*t),19.5*cos(1.7*t)+sin(t*25),.464,.85)
  dot(k,0,12,66,13)
  poly(grad(-210,0,-40,0,'#eaf3f300','#eaf3f3b8'),[-216,-33,-49,-13,-49,-4,-216,33])
  car(t)
  pop()
  put(0,0,PI)
  bridge(-phase-560,-phase*.5-555-sh,1)
  bridge(-phase+400,-phase*.5-75-sh,1)
  bridge(-phase+1360,-phase*.5+405-sh,1)
  pop()
  put(phase-390,phase*.5-147)
  for(let j of [-1,1]){
    put(302*j,151*j)
    poly(k,[0,0,0,-235],9)
    poly(a,[-4,0,-4,-234],1.5)
    for(let i=0;i<3;i++){
      let y=-228+i*19
      poly(k,[-33,y+15,33,y-15],5)
      for(let z of [-25,25]){
        let Y=y-z*.5
        box(k,z-3,Y-10,6,11)
        c.beginPath();c.moveTo(z,Y-9);c.quadraticCurveTo(z-302*j,Y+93-151*j,z-604*j,Y-9-302*j);pen(k,1.9)
      }
    }
    pop()
  }
  pop()
  pop()
}
function midnight(){
  box(grad(0,0,0,765,k,s,p,p),0,0,2000,1500)
  put(1000,750)
  for(let i=0;i<180;i++){
    let x=ran()*1800-900,y=-150-ran()*670
    poly(ran()<.6?n:a,[x,y,x+ran()*360,y-59,x+100,y-12])
  }
  for(let z of [-1,1]){
    put(0,0,0,z,1)
    for(let i=0;i<40;i++){
      let x=ran()*900
      box(s,x,-90*ran()-x*.21,15+ran()*45,500)
    }
    for(let i=1;i<17;i++){
      let x=i*i*4+20,y=-x*(.4+ran()*1.7)-25
      let w=x*.52
      put(x,x*.29)
      c.transform(1,0,-.3-ran()*.45,1,0,0)
      poly(k,[0,0,0,y,w,y*1.14,w*1.32,y*1.1,w*1.32,0])
      poly(i%3?n:s,[0,0,0,y,w,y*1.14,w,0])
      poly(a,[0,0,0,y,w,y*1.14],2)
      for(let j=1;j<19;j++){
        let Y=j*y/20
        poly(k,[0,Y,w,Y*1.14,w,Y*1.14+y*.035,0,Y+y*.027])
        for(let q=0;q<7;q++){
          let X=w*(q+.2)/7
          poly(ran()<.09?p:n,[X,Y*(1+q*.02),X,(Y+y*.036)*(1+q*.02)],.047*w)
        }
      }
      for(let j=0;j<6;j++)box(k,w*ran(),y*1.27,1+ran()*3,-y*.3)
      pop()
    }
    pop()
  }
  pop()
}
function mirror(scale,t,j){
  put(0,0,sin(t*1.57+j)*.49,scale,scale*(.87+.18*sin(j*.7+t*2)))
  c.transform(1,0,.21*cos(2*t+j),1,0,0)
  path(k,'M-13-40L-15-79 18-79 11-41Z')
  const rim='M-151-36 Q-149-60-110-57L132-56Q154-52 152-20L147 35Q147 53 112 53L-127 52Q-151 52-151 34Z'
  path(p,rim,5);path(k,rim)
  path(grad(-70,-39,35,36,p,s,b),'M-140-36Q-138-45-106-44H127L139-31 135 33 124 40 -134 37Z')
  path(k,'M-130 35L-124 7-101 4-72 10-70 37ZM82 38L81 8 95 0 121 4 126 39Z')
  put(sin(t*2+j)*29,4)
  path('#b49a58','M-51 34 Q-39 10-24 6L5 1 26 14 55 34Z')
  path(k,'M-37 16L-40-9Q-37-49-5-48Q32-46 34-14L36 22 18 19 8 11-22 20Z')
  path(p,'M-25-14L-13-17-9-25-6-15 16-14 21 0 10 13-8 16-22 6Z')
  path(k,'M-22-6Q-13-2-7-6M3-6Q12-2 16-6',2)
  pop()
  path(p,'M-133-38L-67 32 -85 33ZM72-41L36-8 56-11 40 33 44-4 24-2Z')
  poly(r,[-45,-52,-7,-21,-20,-5,18,51],3)
  pop()
}
function speed(t){
  let sky=plate(26,2000,1500,midnight)
  box(k,0,0,1500,1000)
  let drift=sin(t*2.1)
  put(750+58*drift,392+37*cos(t*1.6),.18*sin(t*1.91)+.063*cos(t*5))
  c.drawImage(sky,-1000,-750)
  let bend=135*cos(t*2.5)-80*drift
  function mid(y){return bend*sin(y*.006)*Math.min(1,y*.009)-drift*y*.25}
  function edge(f,L,R,Y,D){
    let points=[]
    for(let i=0;i<=12;i++){let y=Y+(D-Y)*i/12;points.push(mid(y)+y*L,y)}
    for(let i=12;i>=0;i--){let y=Y+(D-Y)*i/12;points.push(mid(y)+y*R,y)}
    poly(f,points)
  }
  edge(k,-9,9,0,940);edge(grad(0,0,0,620,p,s,n,b),-2.6,2.6,0,940)
  for(let j=0;j<145;j++){
    let u=ran()*5-2.5,y=ran()*700
    poly(j%4?n:a,[mid(y)+u*y,y,mid(.63*y)+u*.63*y,.63*y,mid(y)+u*y+1.75,y])
  }
  for(let z of [-1,1]){
    edge(p,z*2.49,z*2.38,0,940)
    edge(a,z*3.11,z*3.34,0,940)
    for(let i=0;i<11;i++){
      let q=(i+t*4.9)%11
      let y=7*pow(1.56,q)
      edge(p,z*.8,z*.852,y,y*1.28)
    }
    for(let i=0;i<6;i++){
      let q=(i+t*2.92+(z>0?.37:0))%6, u=20*pow(1.85,q),h=u*4.1
      let x=mid(u)+u*z*2.85,lean=(.19+.29*sin(i+t*3))*z
      if(abs(x)>1460)continue
      put(x,u)
      c.transform(1,0,-lean,1,0,0)
      poly(k,[-u*.07,0,-u*.045,-h,u*.045,-h,u*.082,0])
      poly(p,[-u*.07,0,-u*.045,-h],2)
      for(let l=0;l<3;l++){
        let Y=-h+u*.16*(l+1)
        box(k,-u*.37,Y,u*.74,.042*u)
        for(let m of [-1,1]){
          box(k,m*u*.34,Y-.08*u,u*.045,.113*u)
          c.beginPath();c.moveTo(m*u*.34,Y-.06*u)
          c.quadraticCurveTo(-x*.45-lean*u,Y*.34+u*.1,-x-lean*u,-u)
          pen(k,.7+u*.005)
        }
      }
      pop()
    }
  }
  for(let i=0;i<8;i++){
    let tick=t*1.64+i
    let z=i%2?-1:1, y=23*pow(1.79,tick%8)
    let ang=(i%3)*.42+.23+.27*sin(t*1.4+i)
    put(z*y*cos(ang),-y*sin(ang))
    mirror(y*.0036,t,i)
    pop()
  }
  let y=216+sin(t*3.8)*19
  put(mid(y)*.46-16*drift,y+sin(20*t)*3,-.065*sin(t*4),1.14+.11*cos(4*t))
  dot(k,0,12,98,17)
  path(k,'M-72 14L-74-50 -59-92Q0-100 58-92L74-53 74 14 54 21 47 13 -45 13 -49 23 -70 23Z')
  path(r,'M-68 3L-69-53 -57-89Q-8-93 56-89L69-53 70 3Z')
  path(v,'M-68-49L-55-88Q-1-94 56-88L57-85 -51-83Z')
  path(k,'M-62-44L-52-83 51-83 62-44Z')
  path(s,'M-59-48L-50-81 48-81 52-69 14-62 3-64 -2-58Z')
  path(b,'M-36-45Q-45-69-28-68Q-13-70-18-45ZM17-45Q9-75 28-74Q43-74 36-45Z')
  box(k,-68,-32,137,27);box(a,-13,-25,27,13)
  for(let z of [-1,1]){
    put(0,0,0,z,1)
    box(k,64,-66,20,10);box(v,38,-30,29,17);box(p,41,-27,24,5)
    poly(grad(0,-15,0,170,'#ed453897','#ed453800'),[36,-18,65,-18,148,170,104,166]);pop()
  }
  pop();pop()
}
function eye(z,t){
  put(z*126,0,.03*z*sin(4*t),z,1)
  path(n,'M-98 32Q-116-18-97-42Q-80-51-50-65C-4-87 46-107 100-72L149-25 94-45Q146-1 93 40L67 75 9 45 -45 47 -81 78Z')
  path(k,'M-91-52Q-44-69-14-70L-82-41 -90-7 -75-36Q12-94 84-38L130-16 116-54 65-86 16-82Q-55-73-88-59Z')
  path(a,'M-95 75Q-112 22-89-10Q-32-62 39-44Q105-32 82 25L43 73-13 83 -57 50Z')
  path(s,'M-92 4Q-7-59 88 4L56 48Q44 65 25 67L73 38 -8 53 -69 36 -91 39Z')
  for(let i=0;i<27;i++){
    let x=ran()*163-73,y=34+9*cos(x*.036)
    poly(s,[x,y,x-15,y+ran()*30,x+2,y])
  }
  let blink=1-.94*pow(Math.max(0,cos(t*2.8+1.9+.043*z)),115)
  let fear=.08*sin(t*5)+.05*cos(t*7.2)
  put(0,13,0,1,(blink+fear*.6))
  path(k,'M-91 15Q-88-6-72-21Q-30-63 26-49C66-45 78-11 112-20L94-7 118-11 85 8Q14 54-62 27L-82 35Z')
  let slit='M-83 16C-52-47 21-64 82-3Q20 52-83 16Z'
  path(grad(0,-48,0,35,n,p,p,a),slit)
  put()
  c.clip(new Path2D(slit))
  let glance=Math.tanh(sin(t*3.4)*8)*14+sin(t*10)*2
  let xx=glance*z-14,yy=-8+6*sin(3*t)+1.3*cos(12*t)
  put(xx,yy)
  dot(k,0,0,32,35);dot(n,0,0,30,32)
  for(let i=0;i<48;i++){
    c.rotate(tau/48)
    poly(i%4?s:k,[0,17,1,21+9*ran(),3,23])
  }
  dot(k,0,-2,23,25)
  path(k,'M-133-66L133-70 103-25Q-34-7-119-21Z')
  dot(p,11*z,-13,6,5);dot(p,19*z,-10,2)
  path(v,'M-19 10L-16 6 -8 8 -6 13 -8 15 -19 14Z')
  dot(p,-10,10,2)
  pop();pop()
  path(k,'M-94 13C-30-78 49-49 84-15Q-7-101-94 13ZM29-45Q75-24 119-32L81-17 111-23 87-8ZM4 35Q41 32 78 8L58 28Z')
  for(let i=0;i<17;i++){
    let x=14+ran()*66,y=-39+(x-13)*.43
    poly(k,[x,y,x+10+ran()*25,y-8-ran()*14,x+7,y+5])
  }
  path(p,'M-61 25Q-33 37-4 30Q-27 42-61 25Z')
  pop()
  put(0,-82+11*cos(t*4+z))
  path(k,'M-88-21Q-82-24-52-17C-7-12 33-34 69-14L147 38Q76-3 37-2L-67 4Q-86 3-88-21Z')
  for(let i=0;i<29;i++){
    let x=ran()*135-80
    poly(k,[x,0,x-13,-18-10*ran(),x+13,-7])
  }
  pop()
  let d=45+105*pow((t*.81+(z>0?.7:.1))%1,2)
  c.beginPath();c.moveTo(35,37);c.quadraticCurveTo(45,50,37,d);pen(a,6);pen(p,1.8)
  dot(p,37,d,3,7)
  pop()
}
function rip(z,t,amt){
  let points=[]
  for(let i=0;i<=160;i++){
    let x=i*10-800
    let y=z*(amt+17*sin(.021*x+t*4+z)+14*cos(x*.007-t*5)+ran()*16+ran()**8*35)
    points.push(x,y)
  }
  return points
}
function fracture(t){
  box(k,0,0,1500,1000)
  put(750,433+20*sin(3*t),-.114+.086*cos(2*t))
  for(let z of [-1,1]){
    put(0,0,0,1,z)
    for(let i=0;i<23;i++){
      let w=i*2.36, y=185+ran()*610, q=255*sin(w+2.9*t),Y=300*cos(w+t*3.1)
      c.beginPath();c.moveTo(-1100,y+Y)
      c.bezierCurveTo(-520,y+q*2,-230,y-Y*1.5,176,y+q)
      c.quadraticCurveTo(498,y+Y*2,1100,y-q)
      if(i%7===1){
        pen(a,81);pen(b,75)
        c.setLineDash([35,46]);c.lineDashOffset=t*244*z;pen(p,3);c.setLineDash([])
      }else pen([a,n,s,p,k,k,k,r,n][i%9],1+ran()*6)
    }
    pop()
  }
  for(let z of [-1,1]){
    put(275*z,128+24*cos(t*4+z),-.42*z+.16*sin(t*4),z,1)
    path('#534222','M-136 104L-86-70 10-117Q77-49 97 36L128 167Q104 178 105 210L260 636 -15 646 -143 182Z')
    path(o,'M-60 122L-88-31 5-121Q104 149 52 162L27 106 59 206Q33 331 187 512L-40 542Q18 406-67 235L0 184Q-82 245-99 161L-13 100Z')
    for(let i=0;i<30;i++){
      let x=ran()*140-94
      poly(k,[x,ran()*87,x+29,168+ran()*76,x+12,117])
    }
    pop()
  }
  for(let z of [-1,1]){
    let m=rip(z,t,146)
    poly(n,[...m,937,0,-937,0])
    poly(p,m,4)
    put(0,z*5)
    poly(a,m,1)
    pop()
  }
  let up=rip(-1,t,129+22*sin(3*t)),dn=rip(1,t,114+25*cos(3.6*t))
  put()
  c.beginPath();for(let i=0;i<up.length;i+=2)c.lineTo(up[i],up[i+1])
  for(let i=dn.length-2;i>=0;i-=2)c.lineTo(dn[i],dn[i+1])
  c.closePath();c.clip()
  box(k,-810,-245,1620,490)
  put(6*cos(5*t),8*sin(6*t),.057*sin(t*3),1.12)
  box(grad(-286,0,286,0,b,s,p,a,b),-272,-234,544,468)
  path(s,'M-69-183Q-51-46-7-29L-3 68Q-4 87-37 118L12 142 -75 140Q-33 27-61-56L-183-213Z')
  path(n,'M43-121Q-3 20 61 147Q17 55 7 133C32 34 5-17 0-54Z')
  for(let i=0;i<37;i++){
    let y=ran()*141-40
    poly(s,[-6,y,-35-ran()*10,y+21],1.3)
  }
  for(let z of [-1,1])eye(z,t)
  for(let z of [-1,1]){
    put(0,0,0,z,1)
    for(let i=0;i<31;i++){
      let x=ran()*130+182, q=41*sin(t*4+x*.02)
      poly(i%4?k:n,[x-74,-255,x+24+q,111+ran()*159,x+ran()*30,-177])
    }
    pop()
  }
  pop();pop()
  poly(p,up,3);poly(a,dn,3)
  for(let z of [-1,1]){
    put(0,0,0,1,z)
    for(let i=0;i<7;i++){
      let w=i*7.1+t*3, y=174+ran()*190
      c.beginPath();c.moveTo(-1080,y+210*sin(w));c.bezierCurveTo(-260,y+240*sin(w),230,y+214*cos(w),1090,y-441*sin(w))
      pen(i%5?k:a,i%5===1?16:1+ran()*5)
    }
    pop()
  }
  pop()
}
function curl(radius,ang,len,width,f,rough=0){
  let pts=[],tail=[]
  let seg=7+floor(21*len)
  for(let i=0;i<=seg;i++){
    let d=i/seg,u=ang+d*len,r=radius*Math.exp(-d*len*.465)
    let w=width*pow(sin(PI*d),.72)*(1-d*.4)
    let h=w*(1+rough*ran())
    pts.push((r+h)*cos(u),(r+h)*sin(u))
    tail.unshift((r-w)*cos(u),(r-w)*sin(u))
  }
  poly(f,pts.concat(tail))
}
function whorl(){
  box(k,0,0,2400,2400)
  put(1200,1200)
  for(let j=0;j<19;j++){
    let u=j*2.38,h=1600*pow(.91,j)
    curl(h,u,3,h*.148,[n,k,s,b,a,k][j%6],.14)
    for(let i=0;i<110;i++){
      let start=ran()*2.5,r=h*Math.exp(-start*.465)+(ran()-.53)*h*.22
      curl(r,u+start,.08+ran()*1.15,r*(.0009+ran()**5*.026),[k,k,p,a,k,s,k,b][i%8],.43)
    }
    for(let i=0;i<480;i++){
      let q=2.4*ran(),r=h*(Math.exp(-q*.465)+.28*ran()-.14)
      let x=r*cos(u+q),y=r*sin(u+q)
      dot(i%3?k:p,x,y,.7+h*ran()**4*.008)
    }
  }
  for(let j=0;j<5;j++){
    let u=j*2.46
    curl(1600,u,5.3,82,a,.06)
    curl(1600,u,5.3,76,k)
    for(let i=0;i<71;i++){
      let d=i*.073
      curl(1600*Math.exp(-d*.465),u+d,.046,4,p)
    }
    for(let i=0;i<100;i++){
      let d=2+ran()*3.9
      curl(1600*Math.exp(-d*.465),u+d,.06+ran()*.8,3+ran()*19,i%3?k:n,.25)
    }
  }
  let wash=c.createRadialGradient(0,0,69,0,0,228)
  wash.addColorStop(0,k);wash.addColorStop(1,'#03060a00')
  dot(wash,0,0,230)
  pop()
}
function plunge(t){
  let disk=plate(28,2400,2400,whorl)
  box(k,0,0,1500,1000)
  put(750+12*sin(t*1.8),452+23*cos(t*1.78),-.32+.14*cos(t),1.06,.85)
  put(0,0,-.55*t-.3*sin(t*1.3),1+.039*sin(5*t))
  c.drawImage(disk,-1200,-1200)
  pop()
  for(let i=0;i<13;i++) {
    const depth=(i/13+t*.16)%1
    const radius=86+depth*depth*870
    const angle=i*2.4-t*1.16
    put(radius*cos(angle),radius*sin(angle),angle+t*.27)
    if(i%3===0)mirror(.16+depth*.85,t,i)
    else {
      c.scale(depth+.13,depth+.13)
      dot(k,0,0,44);dot(p,0,0,38);dot(k,0,0,29)
      path(p,'M-9 32L-13 177 4 199 17 178 8 166 18 145 9 138 16 123 11 111 17 96 13 31Z')
      box(b,-6,42,6,128)
    }
    pop()
  }
  for(let i=0;i<56;i++){
    let d=(ran()*4+t*.73)%4,u=i*1.53+d*2.1-.71*t,h=1310*Math.exp(-d*.74)
    curl(h,u,.4+ran()*1.66,h*(.002+.029*ran()**4),[a,k,k,n,p,k][i%6],.46)
    if(i%13===0){
      put(h*cos(u),h*sin(u),u+t,h*.001)
      house(0,0)
      pop()
    }
  }
  for(let i=0;i<172;i++){
    let d=(ran()*3+t)%3,u=i*72+d*3.5-1.7*t,h=1200*Math.exp(-1.36*d)
    let x=h*cos(u),y=h*sin(u)
    poly(i%12===0?r:i%3?k:p,[x,y,x+sin(u)*h*.05,y-cos(u)*h*.05,x+2+ran()*6,y+5])
  }
  let theta=t*1.6-.9,h=175*Math.exp(-t*.148)
  put(h*cos(theta),h*sin(theta),t*2.56+.55*sin(t*2),.22+h*.0059)
  let pitch=cos(t*3.45)
  dot(k,0,0,63,34)
  path(r,'M-57 19L-58-23Q-51-33-20-33L47-29 55-18 55 21 31 24 -29 23Z')
  if(pitch<0){
    path(b,'M-44 12L-44-28 44-26 45 16Z')
    for(let z of [-1,1]){
      box(k,-46,z*19-6,22,12);box(k,24,z*19-6,22,12)
      box(s,-35,z*16,70,2)
    }
  }else{
    poly(k,[-33,-24,-17,-27,-16,18,-34,14])
    poly(a,[-31,-20,-23,-24,-28,8])
    poly(b,[33,-25,46,-19,45,10,36,16])
    poly(v,[-56,-23,-19,-33,47,-30,-25,-27,-46,-18])
    box(p,-55,-16,4,9)
  }
  put(0,19,0,1,.2+abs(sin(t*3.45))*.8)
  car(t)
  pop();pop();pop()
}
export function paint(ctx,id,t){
  c=ctx;seed=78625
  if(id===25)maze(t)
  if(id===26)speed(t)
  if(id===27)fracture(t)
  if(id===28)plunge(t)
}
