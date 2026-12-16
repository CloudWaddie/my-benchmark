const K='#101112', P='#ede9da', O='#ff4b16', G='#a5a39b', D='#525351', L='#d3d0c4'
const {sin,cos,PI,abs,floor,sqrt}=Math
const rnd=i=>{const a=sin(i*132.253+12.03)*43827.335;return a-floor(a)}
const clamp=x=>Math.max(0,Math.min(x,1))
const ease=(x,a,b)=>{const q=clamp((x-a)/(b-a));return q*q*(3-2*q)}
const mix=(a,b,f)=>a+(b-a)*f
let c
const plates=new Map()
export function release(){plates.clear()}
function image(id,draw){
  if(!plates.has(id)){
    const plate=typeof OffscreenCanvas!=='undefined'?new OffscreenCanvas(1920,1200):document.createElement('canvas')
    plate.width=1920;plate.height=1200
    const target=c
    c=plate.getContext('2d',{alpha:id===22})
    c.scale(1.2,1.2);c.translate(800,500)
    draw()
    c=target;plates.set(id,plate)
  }
  return plates.get(id)
}
function at(x=0,y=0,r=0,s=1,v=s){c.save();c.translate(x,y);if(r)c.rotate(r);c.scale(s,v)}
function end(){c.restore()}
function rect(x,y,w,h,col=K){c.fillStyle=col;c.fillRect(x,y,w,h)}
function draw(f,s,w=1){
  if(f){c.fillStyle=f;c.fill()}
  if(s){c.lineWidth=w;c.strokeStyle=s;c.stroke()}
}
function path(a,f=K,s,w){
  c.beginPath();c.moveTo(a[0],a[1])
  for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  if(f)c.closePath()
  draw(f,s,w)
}
function line(a,s=K,w=1){path(a,null,s,w)}
function oval(x,y,rx,ry=rx,f=K,s,w,r=0){
  c.beginPath();c.ellipse(x,y,rx,ry,r,0,PI*2);draw(f,s,w)
}
function ink(d,f=K,s,w){
  const a=new Path2D(d)
  if(f){c.fillStyle=f;c.fill(a)}
  if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke(a)}
  return a
}
function pen(d,s=K,w=1.6){ink(d,null,s,w)}
function hatch(x,y,w,h,spacing=5,weight=1,col=K,slope=.5){
  c.beginPath()
  for(let i=0;i<w+abs(slope)*h;i+=spacing){
    const u=x+i-Math.max(0,slope*h)
    c.moveTo(u,y);c.lineTo(u+slope*h,y+h)
  }
  draw(null,col,weight)
}
function etch(d,x,y,w,h,gap=5,wt=1,col=K,sl=.5,f){
  c.save();c.clip(ink(d,f||null));hatch(x,y,w,h,gap,wt,col,sl);end()
}
function bars(x,y,w,h,col=K,u=1){
  for(let i=0,j=0;i<w;j++){
    const k=(1+floor(3.6*rnd(j)))*u
    rect(x+i,y,k,h*(j%12===0?1.07:1),col)
    i+=k+u*(1+floor(rnd(47-j)*3))
  }
}
function stub(t,p){
  rect(-800,-500,1600,1000,K)
  const f=ease(t,0,11.8),a=1-f,b=1-ease(t,6,12.8)
  const x=145*sin(1.04*t+.32)*b+7*a,y=-520*a**1.35-19*b*sin(t*2.21)-12
  at(x,y)
  const halo=c.createRadialGradient(0,0,1,0,0,130)
  halo.addColorStop(0,'#ede9da20');halo.addColorStop(.5,'#ede9da06');halo.addColorStop(1,'#ede9da00')
  c.globalAlpha=.82+p*.18;rect(-130,-130,260,260,halo);c.globalAlpha=1
  const theta=2.16*t+.09
  const phi=2*PI*2*ease(t,0,12.5)
  c.rotate(-.14+1.05*b*sin(t*1.23)+phi+.03*sin(t))
  const scale=.69+.31*f
  c.scale(scale,scale)
  const h=24*(.035+.965*abs(cos(5*PI*(1-(1-clamp(t/12))**1.6))))
  const bend=10*sin(theta)*b+2
  const point=(u,v)=>[u*53+v*7*b*sin(theta),v*h+bend*(u*u-.44)+v*3*u*b]
  const a1=[],a2=[]
  for(let i=0;i<=26;i++){a1.push(...point(i/13-1,-1));a2.push(...point(1-i/13,1))}
  for(let i=1;i<=22;i++)a1.push(...point(1-i%2*.023,i/11-1))
  for(let i=1;i<=22;i++)a2.push(...point(-1+i%2*.023,1-i/11))
  path([...a1,...a2],P,P,1)
  path([...point(.78,-1),...point(1,-1),...point(1,1),...point(.78,1)],O)
  for(let i=-.84;i<.52;){
    const w=.009+rnd(floor((i+1)*100))**3*.055
    path([...point(i,-.45),...point(i+w,-.45),...point(i+w,.43),...point(i,.43)],K)
    i+=w+.024
  }
  for(let j=-4;j<5;j++)line([...point(.65,j*.21),...point(.65,j*.21+.09)],K,.7)
  end()
}
function aisle(depth,produce){
  rect(-800,-500,1600,1000,P)
  const y0=depth
  at(0,y0)
  const beam=(s,xx,yy,ww,hh,col)=>path([s*xx,s*yy,(s+hh)*xx,(s+hh)*yy,(s+hh)*(xx+ww),(s+hh)*yy,s*(xx+ww),s*yy],col)
  for(let side of [-1,1]){
    at(0,0,0,side,1)
    path([0,0,0,-720,900,-720,900,-405],K)
    for(let i=0;i<57;i++){
      const x=i*17
      line([0,0,x,-575],i%6?D:G,i%6?1.3:3.5)
    }
    for(let s=.006;s<1.92;s*=1.43){
      rect(0,-390*s,840*s,21*s,D)
      rect(0,-373*s,840*s,5*s,G)
      rect(0,-365*s,840*s,10*s,K)
      for(let i=0;i<4;i++){
        const x=(38+i*212)*s
        rect(x,-391*s,5*s,30*s,L)
      }
      for(const x of [138,408,681]){
        beam(s,x,-338,65,s*.303,K)
        beam(s,x+4,-343,56,s*.279,P)
        beam(s,x+27,-343,5,s*.279,K)
        rect(x*s,-343*s,65*s,5*s,G)
      }
    }
    path([0,0,900,407,900,660,0,660],L)
    for(let i=0;i<18;i++)line([0,0,i*98,575],i%3?G:D,i%3?1:2)
    for(let s=.006;s<1.5;s*=1.245){
      rect(0,446*s,950*s,1.7*s,D)
      for(let i=0;i<30;i++){
        const x=rnd(i+37*s)*700*s
        rect(x,(462+rnd(i-s)*74)*s,(1+rnd(i+3)*51)*s,1.1*s,P)
      }
      beam(s,188,451,37,s*.19,P)
    }
    if(!produce){
      path([0,0,900,-546,900,406],K)
      for(let s=.005;s<1.32;s*=1.19){
        const x=s*748
        for(let i=0;i<6;i++){
          const y=-355+i*115
          const n=i%3===1?4:3
          for(let j=0;j<n;j++){
            const k=side*11+i*237+j*8+floor(31*s),f=rnd(k),z=s*(1+j*.19/n)
            const xa=z*748,xb=xa+117*s/n,yy=y-57-f*42
            const box=(a,b,col)=>path([xa,xa*a/748,xb,xb*a/748,xb,xb*b/748,xa,xa*b/748],col)
            box(yy,y-4,f>.53?G:P)
            if(f>.75)box(yy+4,y-14,D)
            box(yy+15,yy+25,rnd(k+6)>.945?O:K)
            box(y-17,y-11,K)
            if(j===1)rect(xa+5*z,(yy+29)*z,8*z,26*z,K)
          }
          path([x,s*y,x*1.19,s*1.19*y,x*1.19,s*1.19*(y+9),x,s*(y+9)],P)
          rect(x+6*s,s*1.023*y,22*s,16*s,P)
        }
        rect(x,-425*s,5*s,754*s,K)
      }
    }
    end()
  }
  rect(-4,-3,8,6,P)
  end()
}
function exterior(t){
  const shop=image(20,()=>aisle(-27,false))
  const setup=ease(t,.12,3.85),light=ease(t,.3,4.5),open=ease(t,6.3,10.9),push=ease(t,3,14)
  const zoom=1+.19*ease(t,0,6)+2.78*push**2.1
  const buzz=t<.83||t>5.5?1:([2,6,7,17,22,25,40,41,56,71,72,87].includes(floor(t*18))?.16:1)
  rect(-800,-500,1600,1000,K)
  at(0,-12)
  const w=53+590*ease(t,0,2.1)
  rect(-w,-24,2*w,48,P)
  rect(.79*w,-24,.21*w,48,O)
  end()
  if(setup===0)return
  at(0,-12,0,zoom)
  const s=.45+.154*push
  if(open*251*zoom>=801){
    c.drawImage(shop,-800*s,-500*s,1600*s,1000*s)
    end()
    return
  }
  if(setup<1){
    c.beginPath()
    for(let i=-54;i<54;i++){
      const r=setup+(rnd(i)-.5)*.44*sin(PI*setup)
      c.rect(i*15,-540*r,15.2,1110*r)
    }
    c.clip()
  }
  rect(-820,-520,1640,1050,L)
  for(let i=0;i<16;i++){
    rect(-800,-511+14*i,1600,2,K)
    for(let j=-21;j<22;j++)rect(j*41+(i%2)*20,-510+14*i,1.8,15,K)
  }
  rect(-800,-339,1600,89,K)
  for(let i=-92;i<93;i++)rect(i*9,-335,2.3,73,D)
  rect(-800,-290,1600,35,O)
  rect(-800,-253,1600,44,K)
  for(let i=-3;i<3;i++){
    rect(i*274+13,-243,248,9,P)
    rect(i*274+15,-232,245,3,P)
  }
  rect(-800,-208,1600,454,K)
  at()
  c.beginPath();c.rect(-784,-197,1568,421);c.clip()
  c.drawImage(shop,-800*s,-500*s,1600*s,1000*s)
  for(const side of [-1,1]){
    at(0,0,0,side,1)
    for(let i=0;i<3;i++){
      const x=i===0?open*251:248*i
      if(x*zoom>801)continue
      at(x,0)
      c.beginPath();c.rect(0,-198,248,420);c.clip()
      c.globalAlpha=i===0?.46:.78
      rect(0,-198,248,420,G)
      c.globalAlpha=.68
      at(-i*248+open*26,-32)
      path([0,-155,820,-365,820,114,0,37],D)
      c.save()
      c.beginPath();c.rect(0,-300,860,336);c.clip()
      c.globalAlpha=.37
      for(let j=0;j<65;j++){
        const y=-197+j*5
        line([0,y,880,y+y*.7],K,1)
      }
      end()
      for(let j=0;j<10;j++){
        const u=j*82+9
        rect(u,-91-j*9,47,77,P)
        rect(u+4,-88-j*9,41,30,K)
        rect(u+4,-54-j*9,41,34,K)
        rect(u+22,-89-j*9,2,71,P)
      }
      end()
      c.globalAlpha=.42
      path([38,-197,117,-197,9,220,-68,220],P)
      path([137,-197,144,-197,34,220,27,220],P)
      c.globalAlpha=1
      for(let j=0;j<7;j++)oval(j*34+24,17,5,5,P)
      rect(0,27,248,5,O)
      rect(0,-197,10,420,K);rect(10,-197,3,420,P)
      rect(232,-197,16,420,K);rect(232,-197,5,420,L)
      rect(0,179,248,44,K);rect(13,185,219,3,G)
      rect(13,190,219,26,D)
      end()
    }
    end()
  }
  end()
  rect(-800,222,1600,313,L)
  for(let j=0;j<7;j++)rect(-800,227+j*39+j*j*4,1600,2,K)
  for(let j=-12;j<13;j++)line([j*79,227,j*176,548],K,1.6)
  rect(-272,222,544,9,K)
  path([-230,242,230,242,294,312,-294,312],K)
  for(let j=0;j<14;j++)rect(-215-j*4.3,246+j*4.6,430+j*8.6,1.1,G)
  rect(-23,-218,46,17,K);rect(-3,-212,6,3,O)
  if(buzz<1||light<1){
    c.globalAlpha=1-buzz*(.4+.6*light)
    rect(-820,-535,1640,1090,K)
  }
  end()
}
function counter(){
  aisle(-12,true)
  for(const side of [-1,1]){
    at(0,-12,0,side,1)
    path([0,0,890,-400,890,-122],D)
    for(let i=0;i<36;i++)line([0,0,890,-400+8*i],i%4===0?L:K,i%4===0?2.5:1)
    path([0,0,890,-129,890,593],K)
    for(let s=.044;s<1.38;s*=1.34){
      const x=s*660
      rect(x,-281*s,28*s,462*s,D)
      rect(x,-281*s,8*s,462*s,P)
      for(let i=0;i<4;i++){
        const y=i*55-202
        path([x,s*y,x*1.34,s*1.34*y,x*1.34,s*1.34*(y+10),x,s*(y+10)],K)
        path([x,s*y,x*1.34,s*1.34*y,x*1.34,s*1.34*(y+4),x,s*(y+4)],P)
      }
      for(let i=0;i<2;i++){
        const y=i*203-86
        path([x,s*y,x*1.34,s*1.34*y,x*1.34,s*1.34*(y+142),x,s*(y+142)],G)
        for(let j=0;j<45;j++){
          const k=s*19+j*12.3+i+side
          const u=x*(1+.335*rnd(k)),v=(y+109-45*floor(j/15)+rnd(k+1)*25)*u/660
          const r=(21+rnd(k+2)*19)*s
          const col=rnd(k+3)>.54?P:rnd(k+2)>.45?D:G
          if((i+(side+1)/2+floor(3.5*Math.log(s)))%3===0){
            at(u,v,rnd(k)*1.6-.8,r/30)
            ink('M0 39 Q-27 19 -29 -15 L-23 -22 -24 -38 -8 -33 Q-2 -69 11 -42 L25 -43 22 -16 Q29 -32 32 -14 Q31 9 0 39',col,K,2.5)
            pen('M0 35 L0 -38 M0 8 L18 -17 M0 -1 L-18 -23',K,2)
            end()
          }else{
            oval(u,v,r,r*.94,col,K,2*s)
            at(u,v,rnd(k)*.7-.4,r/30)
            ink('M-28 -1 Q-5 33 26 3 Q23 23 3 28 Q-24 30 -28 -1')
            pen('M-7 -20 Q1 -14 9 -19 M-1 -17 L4 -30',K,2)
            pen('M-22 -6 Q-21 -15 -15 -17',P,3)
            end()
          }
        }
        const v=y+105
        path([x,s*v,x*1.34,s*1.34*v,x*1.34,s*1.34*(v+57),x,s*(v+57)],K)
        line([x,s*v,x*1.34,s*1.34*v],P,4*s)
        for(let n=0;n<8;n++){
          const f=1+n*.042
          rect(x*f,(v+12)*f*s,7*s,34*f*s,D)
        }
        at(x*1.08,(v+7)*1.08*s,0,s)
        c.transform(1,v/660,0,1,0,0)
        rect(-7,-4,75,49,P);bars(0,8,49,19,K,1)
        end()
      }
    }
    end()
  }
}
function carrots(wave){
  ink('M-24 21 L-6 -19 -3 -69 6 -22 24 28 8 13 -2 32 -5 8Z')
  for(let i=0;i<9;i+=2){
    const r=rnd(i)
    at(0,0,(i-4)*.1+wave*(.06+r*.07),.7+r*.4)
    pen('M0 14 Q-6 -57 0 -98',K,3.5)
    at(0,-94,r-.5)
    for(let j=0;j<4;j++){
      const y=j*12-24
      path([0,y+14,-19+j,y-4,-9,y-1,-16,y-14,0,y,6,y-15,7,y-4,18,y-9,11,y+1,20,y,0,y+14],i%3===1?D:K)
      line([-8,y,1,y+9],P,.8)
    }
    end();end()
  }
  for(const i of [-1,1,0]){
    at(i*16,20+i*4,-i*.18-wave*.1,.94+i*.03,1-i*.14)
    const d='M-1 -4 C-23 -5 -22 13 -17 40 Q-13 57 -12 76 L-5 116 4 153 6 144 Q11 123 10 87 L16 43 C20 15 22 -3 -1 -4Z'
    ink(d,O,K,2)
    etch('M-18 6 Q-12 -4 -10 6 Q-19 19 -4 81 L4 147 -10 89Z',-23,-8,33,164,4,1.5,K,.85)
    pen('M-17 15 L-3 17 M-18 20 L-10 21 M14 33 L5 35 M15 37 L8 38 M-13 55 L-1 56 M-12 67 L-4 68 M10 92 L1 94 M9 113 L5 114',K,1.25)
    pen('M6 3 Q11 6 10 22 M10 42 L7 70',P,2)
    end()
  }
  at(0,-14)
  rect(-10,-4,20,8,P);rect(-10,-1,20,2,K)
  end()
}
function face(u,smile,blink){
  const turn=1-u
  ink('M-63 -12 Q-90 -21 -81 -53 Q-95 -83 -66 -91 Q-60 -114 -36 -111 Q-15 -127 10 -115 Q38 -124 51 -104 Q86 -102 85 -68 Q101 -43 85 -23 Q90 4 73 19 Q74 43 44 44Z',K,K,6)
  const m=(a,b)=>mix(a,b,u)
  const head=`M-59 -53 Q${m(-78,-63)} -37 ${m(-67,-61)} -14 L${m(-70,-62)} 2 Q${m(-89,-60)} 22 ${m(-84,-52)} 25 L${m(-69,-50)} 30 L${m(-70,-49)} 38 Q${m(-75,-47)} 44 ${m(-66,-46)} 49 L${m(-68,-44)} 54 L${m(-60,-39)} 62 Q${m(-61,-27)} 81 ${m(-49,-12)} 84 C${m(-29,12)} 91 ${m(9,46)} 77 57 33 L67 -46 Q30 -111 -59 -53Z`
  ink(head,P,K,4)
  at(-turn*36,0)
  const shadow=`M${-62+turn*32} -52 L-23 -42 Q-35 -26 -24 -20 L-12 -19 -14 -7 -25 -2 -29 8 -8 15 -25 19 -27 31 -12 41 -24 44 -9 55 -7 63 15 65 -2 83 -49 79 -66 13Z`
  end()
  c.save();c.clip(new Path2D(head))
  at(-turn*36,0)
  etch(shadow,-72,-59,103,150,3.1,1.4,K,.72)
  etch('M46 -32 L62 -21 59 30 Q43 68 6 79 L-10 76 Q35 48 33 18Z',-15,-40,84,128,4,1,K,-.5)
  pen('M-35 -41 Q-22 -45 9 -41 L25 -44 M-31 -36 Q-9 -39 5 -35 L17 -37',K,1.1)
  end();end()
  at(-turn*41,0,0,1-.25*turn,1)
  for(const side of [-1,1]){
    if(side<0&&u<.18)continue
    at(side>0?16:-30,-7,0,side,1)
    if(side<0)c.globalAlpha=ease(u,.18,.63)
    at(0,-smile*2)
    ink('M-15 -5 Q-9 -15 10 -13 L19 -6 Q8 -10 2 -7 L-13 -3Z')
    pen('M-11 -8 L-5 -12 12 -10',P,1)
    at(0,3,0,1,1-.81*blink-.19*smile)
    ink('M-12 0 Q-5 -7 8 -3 L14 0 Q7 1 -5 2Z')
    oval(-3,0,3.5,4,K)
    oval(-4,-1.4,1.25,1.25,P)
    end()
    pen('M-9 7 Q-1 12 8 6 M-4 12 Q5 14 14 6 M13 4 L22 7 M14 2 L22 -1',K,1.25)
    end();end()
  }
  at(-9*turn,0)
  ink('M-12 -8 Q-10 4 -21 18 Q-20 25 -10 23 L-6 27 4 23 Q8 18 2 15 L-2 20 Q-9 19 -10 21 L-16 18 Q-8 2 -12 -8Z')
  pen('M-18 27 Q-30 35 -27 48 M7 22 Q18 31 23 44 M12 23 L23 33',K,1.5)
  const j=smile
  at(-6,0,0,.96+.07*j,1)
  const mouth=`M-21 ${44-9*j} Q-12 42 -6 41 Q-2 40 2 42 Q10 43 24 ${41-j*11} Q4 ${48+10*j} -21 ${44-9*j}`
  ink(mouth,K)
  if(j>.35)pen(`M-12 43 Q0 ${42+j*7} 11 42`,P,2*j)
  pen(`M-11 ${51+j} Q-2 ${56+4*j} 9 ${50+2*j} M22 ${36-8*j} L27 ${42-6*j} M-18 62 Q-3 58 5 61`,K,1.3)
  end();end();end()
  at(61-turn*25,9)
  ink('M-7 -14 Q10 -35 17 -17 Q21 -5 12 12 Q7 26 -7 21 L-11 15',P,K,3)
  pen('M-4 -8 Q10 -24 10 -10 L4 4 -3 5 0 12',K,2)
  end()
  at(-turn*6,0,0,1-.11*turn,1)
  ink('M-67 -23 Q-83 -28 -74 -44 Q-93 -51 -77 -72 Q-78 -86 -58 -87 C-60 -102 -44 -110 -30 -106 Q-6 -124 12 -110 C32 -118 50 -105 52 -98 C72 -99 83 -83 78 -65 Q94 -51 78 -31 L82 -18 Q65 -23 58 -10 L52 9 44 7 Q51 -20 38 -34 Q27 -41 35 -62 Q7 -50 -10 -69 Q-33 -54 -49 -61 Q-60 -62 -61 -42Z',P,K,3.5)
  ink('M-75 -41 Q-59 -46 -63 -70 Q-57 -60 -48 -66 Q-35 -62 -11 -79 Q-4 -61 20 -62 Q10 -59 -10 -69 Q-36 -51 -49 -61 L-65 -36Z')
  pen('M-69 -63 C-57 -97 -33 -64 -9 -96 Q-18 -78 -39 -77 M-53 -94 Q-39 -102 -22 -101 M-18 -101 Q3 -116 26 -98 M-2 -85 C12 -59 47 -72 52 -89 M32 -94 Q50 -86 36 -76 M58 -84 Q80 -64 57 -56 M41 -64 Q31 -41 49 -34 L52 -12 M68 -53 Q61 -41 69 -31 M-72 -53 L-66 -68',K,1.9)
  pen('M41 -53 Q42 -46 55 -42 L58 -21 M46 -56 Q47 -52 59 -48 M-70 -75 L-53 -84',K,1.05)
  end()
}
function tom(t,p){
  const scene=image(21,()=>counter())
  const f=ease(t,0,15),u=ease(t,3.3,6.18),v=ease(t,4.2,6.9),lift=ease(t,5.7,8.15)-.43*ease(t,12.15,14.8)
  const wave=(ease(t,7.18,8.3)-ease(t,11.12,12.45))*sin((t-7.47)*4.02)
  const smile=ease(t,5.3,8.05)-.2*ease(t,11.8,15)
  const appear=ease(t,.54,3.84)
  const scale=1+.16*f
  c.drawImage(scene,-800*scale,-500*scale,1600*scale,1000*scale)
  if(!appear)return
  at(22+v*28,-128+8*sin(t*1.65)-19*u,0,.66+.37*f)
  if(appear<1){
    c.beginPath()
    for(let i=-170;i<1090;i+=5){
      const q=(i+170)/1260
      if(appear>q+(rnd(i)-.5)*.2)c.rect(-470,i,850,3.6+1.5*ease(appear-q,0,.1))
    }
    c.clip()
  }
  const lean=-.115*(1-v)+.015*sin(t*1.73)
  at(0,295,lean);c.translate(0,-295)
  at(0,480,-lean*.75)
  ink('M-131 -30 Q-141 22 -141 81 L-135 194 -147 273 -155 510 -32 510 -11 294 -19 249 5 100 33 275 36 512 169 502 148 302 157 291 147 232 153 51 145 -21Z')
  pen('M-104 57 L-91 119 -105 258 -92 239 M97 52 L114 263 92 300 M-29 98 L-32 171 M35 49 L8 61 26 103 M-30 48 L-2 67',D,3.7)
  etch('M-116 38 L-71 45 -97 85 -104 184Z M26 45 L94 37 56 59 38 100Z',-123,30,237,163,4,1.4,G,.38)
  end()
  ink('M-68 86 Q-87 100 -135 117 Q-175 127 -186 183 L-211 306 Q-222 355 -198 380 L-139 383 L-150 496 Q-74 531 35 513 L144 508 L159 453 Q216 438 207 335 L195 197 Q188 139 148 123 L73 90Z',P,K,6)
  etch('M96 120 Q156 127 179 181 L169 231 199 336 201 412 159 448 152 498 91 506 119 446 93 420 128 409 138 262 115 279 128 182Z',88,117,123,399,4.5,2,K,-.56)
  ink('M145 226 Q133 275 137 351 L117 374 81 387 136 382 Q155 421 141 450 L177 411 150 370 159 349 144 348Z')
  etch('M-135 147 L-113 239 -102 381 -137 429 -98 452 -140 499 -167 397 -207 378 -205 280Z',-220,130,140,390,4,2)
  pen('M-130 146 Q-113 190 -123 228 L-131 292 M129 152 Q145 196 138 227 M164 335 Q188 307 188 289 M102 402 L67 394 M-144 477 Q-19 501 133 482 M-141 483 Q-8 509 132 488',K,2)
  at(-42*(1-v),0)
  ink('M-60 38 L-77 101 10 207 80 93 46 25Z')
  ink('M-58 64 L-95 90 -77 197 -35 158 -4 201 -52 89 M61 61 L100 102 71 198 49 152 1 205 35 105Z',L,K,3)
  pen('M-84 99 L-72 181 -37 151 M89 104 L69 182 50 147 M5 205 L-1 487 M-4 200 L-10 490 M21 208 L16 488',K,1.55)
  for(let j=0;j<5;j++){oval(10,225+j*57,6,6,K);oval(9,224+j*57,1.6,1.6,P)}
  line([39,255,112,249,111,267,41,272,39,255],K,2.6)
  ink('M-62 58 Q-32 91 47 68 L63 57 52 96 20 129 30 184 11 221 -13 183 -7 135 -44 118Z',O,K,3)
  pen('M-54 84 Q-16 106 40 82 L-5 109 20 117 -8 134 M3 131 L17 174 12 196',K,2.5)
  end()
  at(-7-13*(1-u),-13+14*(1-u),-.18*(1-u)+.062*smile+.025*sin(3*t))
  const blink=Math.max(...[4.4,7.23,11.15,13.74].map(x=>clamp(1-abs(t-x)*9)))
  face(u,smile,blink)
  end()
  const hx=-249+41*lift+29*wave,hy=318-lift*211+7*sin(t*2.5)+wave*4
  const arm=`M-149 126 Q-177 138 -187 199 L-199 248 L${hx+34} ${hy-1} L${hx-36} ${hy+8} Q${hx-54} ${hy+68} -221 340 Q-198 405 -143 348 Q-104 307 -118 241`
  ink(arm,P,K,5)
  etch(`M${hx-36} ${hy+14} Q${hx-54} ${hy+68} -221 340 Q-198 405 -143 348 L-129 310 -186 329 -193 309 -213 261 -223 312Z`,-350,86,239,320,4,1.65)
  pen(`M-136 211 L-158 289 -154 268 M-141 288 Q-158 328 -190 332 M-159 304 L-176 317 M${hx+13} ${hy+49} Q${hx+15} ${hy+58} ${hx+32} ${hy+65}`,K,2)
  at(hx,hy,.17+.24*wave-.49*(1-lift))
  rect(-34,7,73,37,P);line([-34,45,-34,4,39,2,39,42,-34,45],K,3)
  oval(25,27,5)
  ink('M-28 8 Q-47 -21 -24 -40 L19 -54 Q39 -57 39 -41 L30 -21 43 -4 34 18 -19 19Z',K)
  at(-15,-42,.16*wave,.9)
  carrots(wave)
  end()
  ink('M12 10 Q28 3 33 -15 L38 -36 Q32 -44 25 -33 L18 -26 Q18 -44 6 -44 L-40 -39 Q-54 -32 -43 -23 Q-51 -15 -42 -10 Q-46 -4 -36 1 Q-34 11 -23 10Z',P,K,3)
  pen('M-43 -23 L-16 -28 -1 -25 M-43 -10 L-16 -15 -6 -13 M-35 0 L-16 -5 -11 -4 M18 -26 L12 -8 0 1 M-21 -36 L-24 -29 M-25 -23 L-28 -16',K,2)
  end();end();end()
}
export function paint(ctx,id,t,pulse=0){
  c=ctx
  c.save()
  c.translate(800,500)
  rect(-800,-500,1600,1000,P)
  if(id===19)stub(t,pulse)
  if(id===20)exterior(t)
  if(id===21)tom(t,pulse)
  if(id===22)basket(t,pulse)
  c.restore()
  c=null
}
function citrus(x,y,r,rot){
  at(x,y,rot,r/70)
  ink('M-65 -28 Q-56 -62 -22 -66 C-9 -69 -4 -66 10 -68 Q46 -68 63 -34 C83 12 51 63 15 69 Q-29 75 -55 42 Q-80 12 -65 -28',O,K,3.6)
  ink('M-68 -3 Q-63 42 -17 59 Q20 73 57 36 Q19 89 -38 59 Q-64 44 -68 -3')
  for(let i=0;i<210;i++){
    const q=rnd(i+13)*6.28,r1=sqrt(rnd(i-3))*65
    const v=sin(q)*r1,h=cos(q)*r1
    const sz=clamp((v+60-h*.62)/137)
    rect(h,v,.8+sz*2,.9+sz*1.8,sz<.31?P:K)
  }
  pen('M-55 -19 Q-54 -34 -40 -44 M-49 -18 L-46 -28 M-35 -47 L-26 -51',P,3)
  at(20,-38,-.54,.87,.69)
  ink('M-23 4 L-7 -5 -11 -16 1 -10 13 -14 9 -5 21 1 7 2 -3 13 -7 4Z')
  pen('M0 2 Q4 -7 -4 -18',K,5)
  pen('M-15 7 Q-5 17 0 13 M14 6 L24 5',K,1.7)
  end();end()
}
function grocer(){
  const angle=-.245
  at(-258,-30,angle)
  const loaf='M-83 -181 Q-36 -231 43 -218 Q93 -210 112 -174 Q139 -104 126 2 L116 101 Q97 182 59 197 Q23 229 -47 200 Q-118 185 -121 88 C-131 5 -127 -116 -83 -181Z'
  at(6,15)
  ink(loaf,K)
  end()
  ink(loaf,K,P,2)
  etch(loaf,-136,-232,298,478,4.2,1.65,P,.57)
  ink('M-79 -110 Q-30 -205 33 -204 Q90 -189 104 -148 C83 -120 -4 -154 -79 -110 M-110 -19 Q-35 -128 108 -102 Q100 -67 57 -64 Q-64 -56 -110 -19 M-107 87 Q3 -36 102 -17 Q92 13 65 18 Q-53 38 -107 87 M-66 162 Q-13 94 85 62 Q86 100 23 139 Q-21 160 -66 162',P)
  pen('M-72 -119 Q4 -186 92 -156 M-71 -112 Q22 -157 80 -140 M-96 -33 Q-28 -95 84 -89 M-57 -49 Q-28 -73 42 -72 M-83 66 Q-20 15 76 1 M-53 147 Q-14 114 28 102',K,2.4)
  for(let i=0;i<240;i++){
    const x=rnd(713+i)*210-102,y=rnd(i*.54)*347-178
    rect(x,y,1.2,4,rnd(34+i)>.43?P:K)
  }
  end()
  at(-41,-102,.11,.92)
  ink('M-46 -195 L54 -197 67 -74 101 -27 101 210 -78 213 -88 -5 -45 -68Z')
  ink('M-45 -183 L-49 -94 Q-50 -77 -71 -49 Q-83 -35 -83 -8 L-83 172 Q-84 192 -62 194 L67 194 Q86 191 86 170 L86 -8 Q85 -30 67 -55 Q49 -82 49 -94 L45 -183Z',P,K,6)
  ink('M-39 -177 L36 -177 36 -99 Q39 -84 55 -57 L-56 -57 Q-42 -76 -39 -97Z',L)
  etch('M13 -181 L47 -181 47 -90 83 -26 81 188 14 188 49 172 51 -24 27 -82Z',10,-185,88,385,3.6,1.65,K,-.14)
  rect(-52,-185,104,21,K)
  ink('M-53 -180 L-48 -195 -31 -202 30 -201 46 -196 52 -178Z',P,K,4)
  for(let i=-46;i<49;i+=5)rect(i,-190,2,20,P)
  rect(-48,-161,95,8,K);rect(-44,-93,87,6,K)
  rect(-81,12,165,121,K)
  rect(-66,26,118,93,P)
  bars(-52,43,87,46,K,1.25)
  for(let i=0;i<3;i++)rect(-52,96+4*i,77,2,K)
  pen('M-74 144 L-74 176 Q-73 184 -61 185 L67 185 M-32 -149 L-32 -114 M-69 -22 Q-74 -2 -73 9',K,2.7)
  pen('M-69 9 L-69 139 M-39 -148 L-37 -103',P,3)
  end()
  citrus(212,-162,83,-.6)
  citrus(358,-133,75,1.41)
  citrus(318,13,91,-1.09)
}
function wire(){
  at(0,-65)
  const outline=(x,y,w,col)=>{
    c.beginPath();c.roundRect(-x,-y,2*x,2*y,46);draw(null,col,w)
  }
  c.globalAlpha=.22
  at(12,41)
  outline(493,318,14,K)
  for(let i=-441;i<=442;i+=21)rect(i,-316,4,630)
  for(let j=-294;j<=294;j+=42)rect(-478,j,960,4)
  end()
  c.globalAlpha=1
  c.beginPath();c.roundRect(-491,-321,982,642,46);draw(P,K,9)
  for(let j=-294;j<=294;j+=42){
    const u=abs(j)/294,y=j*.87
    line([-491+14*u**9,j,-433+11*u**9,y,433-11*u**9,y,491-14*u**9,j],K,5)
    line([-483+14*u**9,j,-433+11*u**9,y,433-11*u**9,y,483-14*u**9,j],G,1.7)
  }
  for(let i=-441;i<=441;i+=21){
    const u=i*.95
    line([i,-313,u,-239,u,239,i,313],K,4)
  }
  outline(432,255,9,K);outline(432,255,2,P)
  outline(461,289,7,K)
  grocer()
  outline(493,321,16,K);outline(493,321,3,L)
  for(let s of [-1,1]){
    at(0,0,0,1,s)
    const d='M-486 14 L-533 16 L-533 271 Q-534 350 -463 350 L462 350 Q533 349 533 287 L533 16 486 15'
    pen(d,K,14);pen(d,P,3)
    rect(-141,329,282,43)
    rect(-124,336,248,6,L)
    for(let i=-25;i<26;i++)rect(i*5,348,1.5,21,G)
    oval(490,14,18,18,K);oval(490,14,7,7,P)
    oval(-490,14,18,18,K);oval(-490,14,7,7,P)
    end()
  }
  end()
}
function shopper(a){
  const q=a*23
  at(0,0,-.1)
  ink('M94 209 Q163 174 221 93 L303 172 322 178 397 230 454 236 927 544 611 930 181 276Z',K,P,4)
  etch('M231 134 L331 235 270 200 340 294 196 201Z M116 214 L184 192 154 217 275 302 230 295Z',114,118,240,201,5,1.3,P)
  pen('M249 147 L354 241 M210 269 L269 314 M147 236 L251 322 M431 284 L408 287 395 310',G,2)
  oval(287,218,11,11,K,G,2)
  oval(313,240,11,11,K,G,2)
  ink('M124 164 L192 86 240 132 Q214 192 150 222 L106 203Z',P,K,5)
  pen('M124 200 Q192 155 218 114 M142 205 Q201 170 229 123',K,2)
  const hand=`M182 92 Q164 76 145 39 C122 -10 126 -20 98 -38 L53 -73 Q42 -81 23 -81 L${-14-q} ${-75-q} Q${-37-q} ${-70-q} ${-27-q} ${-54-q} L${-19-q} ${-51-q} L${-47-q} ${-45-q} Q${-63-q} ${-38-q} ${-54-q} ${-24-q} L${-44-q} ${-20-q} Q${-59-q} ${-12-q} ${-49-q} ${-1-q} L${-38-q} ${4-q} Q${-45-q} ${17-q} ${-35-q} ${25-q} Q-7 34 18 22 Q45 39 41 48 L14 ${60+q} Q-7 ${70+q} -8 ${92+q} Q-9 ${108+q} 10 ${104+q} L51 ${88+q} Q66 ${90+q} 76 121 Q77 139 118 191 Q178 152 196 106Z`
  ink(hand,P,K,4)
  etch('M123 11 L141 77 174 118 132 168 104 154 123 122 97 85 110 66Z',86,11,97,175,3.9,1.25,K,-.63)
  pen(`M${-36-q} ${5-q} L5 -3 Q18 -5 36 6 M${-44-q} ${-20-q} L11 -25 Q18 -27 46 -11 M${-21-q} ${-51-q} L21 -57 Q31 -57 49 -40 M15 21 Q39 13 52 38 Q51 45 40 51 M50 88 Q65 77 83 71 M-3 ${91+q} Q10 ${81+q} 16 ${91+q} L7 ${98+q} M35 25 L48 26 M22 -9 L32 -5 M24 -34 L34 -28 M31 -65 L39 -61 M84 125 L109 131 M87 131 L106 138 M60 -30 Q75 1 86 5 L98 32 M66 -4 Q82 7 87 30 L104 53`,K,2.2)
  at(-16-q*.32,-12-q*.32,-.16)
  rect(-5,-10,11,23,K);rect(0,-8,4,15,P)
  end()
  for(let i=0;i<48;i++)oval(37+rnd(i)*71,-26+rnd(i+7)*68,.7+rnd(i+91)*1.5,.65,D)
  end()
}
function basket(t,p){
  const base=image(22,()=>wire())
  const swing=.94*sin(t*1.69+.55)+.1*sin(4*t)
  const enter=ease(t,.3,5.5),drop=ease(t,3.3,6.25),off=ease(t,6.6,8.1),exit=ease(t,7.29,10.51)
  const z=.99+.17*ease(t,0,15)+.01*sin(t*2.1)
  at(0,0,.14)
  const step=(t*79)%270
  for(let i=-5;i<6;i++){
    rect(i*297,-850,2,1700,G)
    rect(-1100,i*270+step,2200,2,G)
  }
  end()
  at(13*swing,-8*sin(t*3),-.117+.069*swing,z)
  c.drawImage(base,264,48,1392,984,-580,-460,1160,820)
  c.translate(0,-65)
  const roll=120+272*sin(1.46*t-.18)+115*ease(t,5.7,6.7)*sin((t-6.7)*2.3)*Math.exp(-Math.max(0,t-6.7)*.65)
  const ox=118+228*Math.tanh((roll-120)/165)
  oval(ox+7,181,80,66,'#10111275')
  citrus(ox,169,77,ox/77)
  at(117+(1-enter)*442,-22+(1-enter)*988+10*sin(PI*enter),1.29-.86*(1-enter),2.18-.63*drop)
  carrots((1-drop)*swing*.8)
  end()
  if(exit<1){
    at(118+(1-enter)*442+exit*510,-29+(1-enter)*988+exit*746,drop*.3-.24*exit,1.61-.32*drop+.36*exit)
    shopper(off)
    end()
  }
  end()
}
