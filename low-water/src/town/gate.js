import * as THREE from 'three';

export function build(memory = false) {
  const group = new THREE.Group(), xyz = [], rgb = [];
  let seed = 9399;
  const rand = () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296;
  const range = (a,b) => a+(b-a)*rand();
  const {sin, cos, PI} = Math;
  const tint = (c,k) => new THREE.Color(c).multiplyScalar(k);
  const pick = a => a[Math.floor(rand()*a.length)];
  const identity = (x,y,z) => [x,y,z];
  let place = identity;
  function tri(a,b,c,col) {
    xyz.push(...place(...a), ...place(...b), ...place(...c));
    const {r,g,b:blue} = new THREE.Color(col);
    rgb.push(r,g,blue,r,g,blue,r,g,blue);
  }
  function quad(a,b,c,d,col) {
    tri(a,b,d,col);
    tri(b,c,d,col);
  }
  function loft(points, top, color) {
    const n=points.length;
    for(let i=0;i<n;i++) {
      const j=(i+1)%n;
      quad(points[i],top[i],top[j],points[j],tint(color,i%2?.89:1));
    }
    for(let i=2;i<n;i++) {
      tri(points[0],points[i-1],points[i],tint(color,.53));
      tri(top[0],top[i],top[i-1],tint(color,1.15));
    }
  }
  function block(x,y,z,w,h,d,c,taper=1,chip=0) {
    const a=w/2,b=d/2;
    const outline=[[-a,-b],[a,-b],[a,b-chip],[-a,b]];
    if(chip) outline.splice(3,0,[a-chip*range(.55,1.4),b]);
    const ring=(height,t)=>outline.map(([u,v])=>[x+t*u,height+range(-.16,.16)*chip,z+t*v]);
    loft(ring(y-h/2,1),ring(y+h/2,taper),c);
  }
  function bar(a,b,r,c,n=4,end=r) {
    const axis=new THREE.Vector3().fromArray(b).sub(new THREE.Vector3(...a)).normalize();
    const u=axis.clone().cross(Math.abs(axis.y)>.94?new THREE.Vector3(1,0,0):new THREE.Vector3(0,1,0)).normalize();
    const v=u.clone().cross(axis);
    const radial=(p,radius)=>Array.from({length:n},(_,i)=>{
      const angle=2*PI*(i+.5)/n;
      return new THREE.Vector3(...p).addScaledVector(u,cos(angle)*radius).addScaledVector(v,sin(angle)*radius).toArray();
    });
    loft(radial(a,r),radial(b,end),c);
  }
  const brick = memory ? [0x965441,0xad6d4f,0x8d4c3e,0xac6447] : [0x71594f,0x68564e,0x786860,0x856555,0x645955];
  const stone = memory ? [0xb5a996,0xc3b69e,0xa89e8b] : [0x85827a,0x797871,0x6e706b,0x98948a];
  const cap = memory?0xbfb49d:0x89877b, mortar=memory?0x907f6c:0x565653;
  const metal = memory?0x263b39:0x35383a;
  const iron = () => tint(memory?metal:pick([metal,0x493a33,0x3c3935,0x573e33,0x2e3231]),range(.76,1.19));
  const brass=memory?0xeabb6c:0xc49b5a;
  for(const side of [-1,1]) {
    const x=1.35*side;
    block(x,.95,0,.265,1.9,.342,mortar);
    for(let row=0;row<15;row++){
      const y=.063+row*.126;
      for(const j of [-1,1]){
        const long=row%2;
        const chipped=!memory&&rand()<.1;
        const w=(long?.3:.145)-range(0,.006), d=(long?.185:.38)-range(0,memory?.006:.016);
        const c=chipped?pick(stone):pick(brick);
        block(x+(long?0:.077*j),y,long?.097*j:0,w,.116,d,
          tint(c,range(.83,1.16)*Math.min(1,.52+y*.63)),1,memory?.006:range(.006,chipped?.084:.028));
        if(!memory && (long ? j===1 : true)) {
          const left=x+(long?0:.077*j), z=(long?.097:0)+d*.5+.001;
          for(let i=0;i<3;i++) {
            const a=left+range(-.46,.27)*w, b=a+range(.012,.19*w), top=y+range(.04,.056);
            const k=pick([0x716559,0x8c8170,0x534a40,0x928477]);
            quad([a,top,z],[b,top,z],[b-.003,top-range(.009,.03),z+.001],[a+.006,top-range(.01,.091),z+.001],k);
          }
        }
      }
    }
    for(const [y,w,h,k,t] of [[.089,.36,.178,.7,.96],[.2,.35,.055,.9,.87],
      [1.787,.34,.045,.72,1],[1.86,.32,.105,.83,1.26],[1.935,.424,.055,1,1],
      [2.012,.401,.102,.94,.44],[2.082,.162,.04,.78,1]]) {
      block(x,y,0,w,h,w+.06,tint(cap,k),t,.014);
    }
    bar([x,2.1,0],[x,2.178,0],.068,tint(cap,.88),8,.106);
    bar([x,2.178,0],[x,2.316,0],.106,cap,8,.014);
    block(2.49*side,.268,0,1.98,.537,.257,mortar);
    for(let row=0;row<4;row++){
      let start=1.49;
      while(start<3.499){
        let end=start+range(.35,.62);
        if(3.5-end<.24) end=3.5;
        const broken=!memory&&rand()<.27;
        block(side*(start+end)/2,.073+row*.143,range(-.007,.007),end-start-.008,
          broken?.114:.136,range(.294,.326),tint(pick(stone),.67+row*.095),.99,
          memory?.012:range(.016,broken?.112:.05));
        start=end;
      }
    }
    for(let i=0;i<5;i++) {
      const broken=!memory&&i===3&&side<0;
      block(side*(1.7+i*.4),broken?.58:.623,0,.39,broken?.056:.111,.364,
        tint(cap,range(.8,1.08)),.955,broken?.117:.023);
    }
    if(!memory) {
      for(let i=0;i<28;i++){
        const p=side*range(1.56,3.445), y=pick([.674,.665,.55,.424,.281,.137]);
        const z=(y>.56?.178:.16)*pick([-1,1]);
        for(let j=0;j<3;j++) {
          const col=pick([0x6a694e,0x605f52,0x908969,0x474b3f]);
          const w=range(.004,.021), a=p+range(-.033,.033),h=range(.011,.066);
          quad([a-w,y,z],[a+w,y+.003,z],[a+w*.4,y-h,z*1.023],[a-w,y-h*.56,z*1.029],col);
        }
      }
    }
  }

  function curl(cx,cy,z,w,h,start,turns,n,c) {
    let last;
    for(let i=0;i<=n;i++){
      const t=i/n, angle=start+turns*2*PI*t, k=1-.83*t, thick=.011-t*.005;
      const point=(s,d)=>[cx+(w*k+s*thick)*cos(angle),cy+(h*k+s*thick)*sin(angle),z+d];
      const next=[point(-1,.009),point(1,.009),point(1,-.009)];
      if(last) {
        quad(last[0],last[1],next[1],next[0],c);
        quad(last[1],last[2],next[2],next[1],tint(c,.78));
      }
      last=next;
    }
  }
  function spear(x,y,z,high) {
    const c=iron(), w=high?.045:.033;
    block(x,y,z,.05,.032,.05,c,1.17);
    const h=high?.156:.116;
    const ring=[[x-w,y+.054,z],[x,y+.054,z-.026],[x+w,y+.054,z],[x,y+.054,z+.026]];
    for(let i=0;i<4;i++) {
      const a=ring[i],b=ring[(i+1)%4];
      tri(a,[x,y+h,z],b,tint(c,i%2?1.37:.88));
      tri(b,[x,y,z],a,c);
    }
  }
  for(const side of [-1,1]) {
    for(const y of [.798,1.344,1.544]) block(side*2.491,y,0,2.015,.039,.048,iron());
    for(let i=0;i<9;i++){
      const x=side*(1.61+i*.223);
      const broken=!memory && ((side===1&&i===6)||(side===-1&&i===2));
      const top=broken?1.07:1.638+(i%2?.016:0);
      const dx=memory?0:range(-.019,.019);
      bar([x,.567,0],[x+dx,top,0],.021,iron());
      if(!broken) spear(x+dx,top,0,i%2);
      if(i<8) {
        const cx=x+side*.1115;
        if(memory||!broken) curl(cx,1.445,0,.107,.101,-PI/2,1.25,14,iron());
      }
    }
  }

  place=(x,y,z)=>[-1.248+z-.029*x,y-(memory?0:.039*x),-.241-x];
  const length=2.325;
  const crest=x=>1.486+.317*sin(PI*x/length)**2;
  for(const x of [0,length]) {
    block(x,.878,0,.063,1.518,.065,metal);
    spear(x,1.635,0,true);
    for(const y of [.167,.425,1.306,1.475]) block(x,y,0,.08,.058,.08,iron());
  }
  for(const y of [.174,.42,1.306]) block(length/2,y,0,length,.044,.056,iron());
  for(const y of [.425,1.306]) {
    block(-.021,y,-.055,.108,.085,.144,iron());
    bar([0,y-.106,0],[0,y+.106,0],.048,iron(),6);
  }
  block(2.267,1.018,0,.138,.21,.075,metal);
  for(const s of [-1,1]){
    bar([2.265,1.064,0],[2.265,1.064,s*.082],.023,brass);
    bar([2.265,1.064,s*.08],[2.13,1.046,s*.08],.023,iron());
  }
  for(let i=0;i<12;i++){
    const x=i*length/12,nx=(i+1)*length/12;
    bar([x,crest(x),0],[nx,crest(nx),0],.035,iron());
    curl((x+nx)/2,.294,0,.093,.108,PI/2,i%2?1.24:-1.24,12,iron());
    if(i===0) continue;
    const h=crest(x)+.117;
    const bent=!memory&&i===3;
    if(i!==5&&i!==7) {
      bar([x,.171,0],[x,bent?1.31:h,0],.022,iron());
      if(bent) bar([x,1.31,0],[x+.047,h,.112],.02,iron());
      spear(x+(bent?.047:0),h,bent?.112:0,i%2===0);
    } else {
      bar([x,1.292,0],[x,h,0],.022,iron());
      spear(x,h,0,false);
    }
    if(i!==5&&i!==7) block(x,.862,0,.046,.093,.047,iron(),1.14);
  }
  for(const side of [-1,1]) {
    const x=length/2;
    for(const dy of [-1,1]){
      const p=[x,.863+dy*.443,.004], q=[x+side*.38,.863,.004];
      bar(p,q,.02,iron());
      curl(x+side*.18,.863+dy*.163,.004,.172,.189,side>0?PI:0,1.28*side*dy,19,iron());
    }
    for(let i=0;i<3;i++) {
      const xx=length/2+side*(i+.5)*length/6;
      const r=(crest(xx)-1.31)/2;
      curl(xx,1.31+r,0,.191,r,-PI/2,1.24*side,20,iron());
    }
  }
  place=identity;

  const slant=memory?-.018:.128;
  place=(x,y,z)=>[1.35+x*cos(slant)-y*sin(slant),1.434+x*sin(slant)+y*cos(slant),.201+z];
  for(const s of [-1,1]) bar([0,.293,.009],[s*.081,.118,.018],.006,iron());
  bar([0,.293,-.023],[0,.293,.029],.014,brass,6);
  function oval(w,h,z,d,c) {
    const ring=v=>Array.from({length:20},(_,i)=>[w*cos(-PI*i/10),h*sin(-PI*i/10),v]);
    loft(ring(z),ring(z+d),c);
  }
  oval(.135,.179,-.005,.027,iron());
  oval(.131,.175,.0225,.014,brass);
  oval(.118,.161,.037,.003,memory?0x9a2620:0x712b22);
  oval(.099,.14,.041,.002,0x272926);
  if(!memory) for(let i=0;i<25;i++){
    const a=range(-PI,PI), k=range(.75,1.15);
    tri([.106*cos(a),.143*sin(a),.044],[.117*cos(a+.09),.157*sin(a+.09),.044],
      [.106*cos(a+.21),.15*sin(a+.21),.044],tint(i%2?0xbf3922:0x584337,k));
  }
  const nine=[[.046,.034],[.035,.074],[.011,.09],[-.02,.088],[-.046,.066],[-.051,.027],[-.032,-.002],[-.004,-.01],[.027,.003],[.046,.034],[.04,-.016],[.026,-.058],[.001,-.084],[-.027,-.091],[-.045,-.077]];
  for(let i=1;i<nine.length;i++) {
    const [x,y]=nine[i], [u,v]=nine[i-1], a=Math.atan2(y-v,x-u);
    const edge=(s,t,d,k)=>[s+d*.011*sin(a)+.004*k*cos(a),t-d*.011*cos(a)+.004*k*sin(a),.053+i*.00008];
    const l=edge(u,v,-1,-1), r=edge(u,v,1,-1), p=edge(x,y,1,1), q=edge(x,y,-1,1);
    const inset=([x,y])=>[x,y,.042];
    quad(l,r,p,q,tint(brass,1+cos(a)*.115));
    quad(l,q,inset(q),inset(l),tint(brass,.61));
    quad(r,p,inset(p),inset(r),tint(brass,.47));
  }
  for(const y of [-.123,.123]) bar([0,y,.042],[0,y,.056],.009,brass,6);
  place=identity;

  function flower(x,y,z,size) {
    const palette=memory?[0xd8423a,0xb3242a,0xe66558,0x98212e]:[0x674030,0x876047,0x663631,0x745040];
    const petals=memory?11:5;
    for(let i=0;i<petals;i++) {
      const a=i*2.4, radius=size*(1-i/petals*.66);
      const tip=(b,k,h)=>[x+radius*k*cos(b),y+h*size+(memory?.45:.12)*radius*sin(b),z+radius*k*sin(b)];
      const color=pick(palette);
      const base=[x,y,z], left=tip(a-.74,1,memory?.73:-.74),right=tip(a+.74,1,memory?.84:-.78);
      const rim=tip(a,1.09,memory?1.14:-1.17);
      tri(base,left,rim,color);
      tri(base,rim,right,tint(color,.79));
      tri(left,rim,right,tint(color,1.2));
    }
  }
  function rose(path,bloom=true) {
    for(let i=1;i<path.length;i++){
      const a=path[i-1], b=path[i];
      const r=.014-.006*i/path.length;
      const c=memory?0x4c5231:0x4c3a2d;
      bar(a,b,r,c,3,r*.83);
      const count=memory?3:2;
      for(let j=0;j<count;j++){
        const t=range(.06,.99), [x,y,z]=a.map((p,k)=>p+(b[k]-p)*t);
        const u=range(-.09,.09), v=memory?range(-.052,.09):range(-.11,-.038);
        const w=range(-.082,.082), h=memory?.034:.013;
        const tip=[x+u,y+v,z+w], m=[x+.6*u,y+.6*v+.012,z+.6*w];
        const k=memory?pick([0x415835,0x596937,0x637346,0x33492b]):pick([0x78644c,0x8a7456,0x534c3a]);
        for(const s of [-1,1]) {
          const side=[m[0]-s*h*Math.sign(w),m[1]-.01,m[2]+s*h*Math.sign(u)];
          tri([x,y,z],m,side,k);
          tri(m,tip,side,tint(k,.85));
        }
      }
    }
    if(bloom) flower(...path.at(-1),range(.045,.076));
  }
  for(const s of [-1,1]){
    const vine=(path,bloom)=>rose(path.map(([x,y,z])=>[s*x,y,z]),bloom);
    vine([[1.65,0,.24],[1.57,.32,.23],[1.66,.58,.24],[1.56,.84,.12],[1.68,1.18,-.08],[1.76,1.46,.07],[1.68,1.69,.13],[1.57,1.755,.204]]);
    vine([[1.66,.58,.24],[1.94,.77,.205],[2.103,.998,.076],[2.44,1.145,.028],[2.68,1.295,-.086],[2.78,1.52,.054],[3.01,1.58,.091],[3.18,1.43,.129]],s>0);
    vine([[1.56,.84,.12],[1.47,1.06,.236],[1.354,1.16,.252],[1.26,1.105,.266]]);
    vine([[1.76,1.46,.07],[1.924,1.58,.077],[2.134,1.506,.148],[2.076,1.39,.209]]);
    if(s<0) continue;
    vine([[1.76,1.46,.07],[1.851,1.695,.005],[1.91,1.83,-.088],[2.135,1.91,.053],[2.29,1.79,.107]]);
    vine([[2.103,.998,.076],[2.242,1.175,.162],[2.453,1.395,.208],[2.428,1.54,.237]]);
    vine([[2.68,1.295,-.086],[2.87,1.06,-.12],[3.16,.855,.039],[3.27,.957,.163]]);
    vine([[1.57,.32,.23],[1.379,.575,.264],[1.336,.866,.319],[1.421,.932,.352]]);
  }
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(xyz,3));
  geometry.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));
  geometry.computeVertexNormals();
  group.add(new THREE.Mesh(geometry,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide})));
  return group;
}
