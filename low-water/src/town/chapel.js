import * as THREE from 'three';

export function build(memory = false) {
  const group = new THREE.Group();
  const positions = [], colors = [];
  let seed = 199909;
  const rand = () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296;
  const {sin, cos, PI, abs, sqrt} = Math;
  const tint = (c, f) => new THREE.Color(c).multiplyScalar(f);
  const wall = memory ? 0xd7c9ad : 0x878b84;
  const stone = memory ? 0xc8b799 : 0x767a74;
  const trim = memory ? 0xe3d7bc : 0xa5a49a;
  const damp = memory ? 0x928776 : 0x484f4d;
  const slate = memory ? 0x565760 : 0x363f45;
  const copper = memory ? 0x477872 : 0x395955;
  const iron = 0x232829, voidColor = 0x121a20;
  const brass = memory ? 0xe9b968 : 0xb79a65;
  const oak = memory ? 0x894929 : 0x53433a;
  let ox, oz, nx, nz;
  function face(x = 0, z = 0, a = 0, b = 1) {
    ox = x; oz = z; nx = a; nz = b;
  }
  function tri(c, a, b, d) {
    const color = c.isColor ? c : new THREE.Color(c);
    for (const [x, y, z] of [a,b,d]) {
      positions.push(ox + x*nz + z*nx, y, oz + z*nz - x*nx);
      colors.push(color.r,color.g,color.b);
    }
  }
  function quad(c, a,b,d,e) {
    tri(c,a,b,d); tri(c,d,e,a);
  }
  function panel(c,x,y,z,w,h) {
    quad(c,[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]);
  }
  function strip(c,x,y,u,v,w,z) {
    const r = w/2/Math.hypot(u-x,v-y), a = (y-v)*r, b = (u-x)*r;
    quad(c,[x+a,y+b,z],[x-a,y-b,z],[u-a,v-b,z],[u+a,v+b,z]);
  }
  function loft(c, low, high, vary = 0) {
    for (let i = 1; i < low.length; i++) {
      quad(vary ? tint(c,1+vary*(rand()-.5)) : c,low[i-1],low[i],high[i],high[i-1]);
    }
  }
  function block(c,x,y,z,w,h,d,cut=0,closed=false) {
    function ring(r,t) {
      const a=w/2-r, b=d/2-r;
      return [[x-a,t,z+b],[x+a,t,z+b],[x+a,t,z-b],[x-a,t,z-b],[x-a,t,z+b]];
    }
    const top=ring(cut,y+h), bottom=ring(0,y);
    if(closed) {
      loft(c,bottom,top);
      quad(tint(c,.64),...bottom.reverse());
    } else {
      for(const i of [0,1,3]) quad(c,bottom[i],bottom[i+1],top[i+1],top[i]);
    }
    quad(c,...top);
  }
  function arc(x,y,z,r,h=r,point=0,n=12) {
    const a=[];
    for(let i=0;i<=n;i++){
      const t=PI*i/n, v=cos(t);
      a.push([x+r*v,y+h*sin(t)*(1-point*abs(v)),z]);
    }
    return a;
  }
  function arch(c,x,y,z,r,h,w,p=0,depth=0,n=12) {
    const inner=arc(x,y,z,r,h,p,n), outer=arc(x,y,z,r+w,h+w,p,n);
    loft(c,inner,outer,depth?.34:0);
    if(depth) {
      loft(tint(c,.56),inner,arc(x,y,z-depth,r,h,p,n));
      loft(tint(c,.84),outer,arc(x,y,z-depth,r+w,h+w,p,n));
    }
  }
  function fan(c,x,y,z,r,h,p=0,n=12) {
    const a=arc(x,y,z,r,h,p,n);
    for(let i=1;i<a.length;i++) tri(c,[x,y,z],a[i-1],a[i]);
  }
  function circle(c,x,y,z,r,w=0,n=16) {
    const ring=s=>Array.from({length:n+1},(_,i)=>{
      const a=2*PI*i/n;
      return [x+s*sin(a),y+s*cos(a),z];
    });
    const a=ring(r);
    if(w) loft(c,a,ring(r-w));
    else for(let i=1;i<=n;i++) tri(c,[x,y,z],a[i],a[i-1]);
  }
  function scars(w,y,h,n,z=.012) {
    if(memory) return;
    for(let i=0;i<n;i++) {
      const x=(rand()-.5)*(w-.5), t=y+h*rand(), s=.045+rand()*.22;
      const c=tint(wall,.54+rand()*.39);
      const q=z+i*.00035;
      quad(c,[x-s,t,q],[x-s*rand(),t-s*rand(),q],[x+s,t+s*(rand()-.5),q],[x+s*(rand()-.5),t+s*rand(),q]);
      tri(c,[x-s*.3,t,q],[x+s*.33,t,q],[x,t-s*(1+rand()*6),q]);
    }
  }
  function waterDamage(w,door=false) {
    panel(damp,0,-.08,.027,w,1.06);
    for(let i=0;i<12;i++){
      const x=w*(i/12-.5), u=x+w/12;
      if(!memory) quad(tint(stone,.72+rand()*.25),[x,.94,.023],[u,.94,.023],[u,1+rand()*.83,.023],[x,1+rand()*.57,.023]);
      for(let j=0;j<3;j++){
        const t=.05+j*.31;
        if(rand()<.48) panel(tint(damp,.8+rand()*.52),x+w/24,t,.032,w/12-.018,.29);
      }
    }
    if(!door) block(stone,0,.87,.05,w,.15,.16,.035);
    scars(w,1.2,5.05,17);
  }
  function lancet(x) {
    const y=4.34, sill=1.82, r=.77;
    panel(voidColor,x,sill,.04,2*r,y-sill);
    fan(voidColor,x,y,.04,r,1.46,.42);
    arch(stone,x,y,.19,r,1.46,.18,.42,.16,10);
    arch(trim,x,y,.215,r+.17,1.63,.06,.42,0,10);
    for(const s of [-1,1]) {
      block(stone,x+s*.86,sill,.102,.18,y-sill,.17);
      const m=x+s*.354;
      const glass=memory ? 0x53687b : 0x263c47;
      panel(glass,m,sill,.06,.635,y-sill);
      fan(glass,m,y,.06,.317,.67,.4,8);
      arch(trim,m,y,.129,.317,.67,.066,.4,0,8);
      for(let j=0;j<5;j++) {
        const a=sill+j*.5;
        if(!memory && rand()<.38) {
          quad(voidColor,[m-.31,a,.078],[m+.31,a,.078],[m+.31,a+rand()*.5,.078],[m-.31*rand(),a+rand()*.5,.078]);
        } else {
          const c=memory?[0xb37b49,0x8e4441,0x78919a][j%3]:0x425460;
          quad(c,[m-.14,a+.25,.075],[m,a+.03,.075],[m+.14,a+.25,.075],[m,a+.47,.075]);
        }
        panel(iron,m,a,.083,.66,.03);
      }
    }
    block(stone,x,sill,.102,.081,y-sill,.1);
    circle(trim,x,y+.82,.124,.24,.066,12);
    circle(memory?0xb16045:0x354e56,x,y+.82,.08,.181,0,12);
    block(trim,x,1.68,.104,2,.18,.36,.04);
    panel(damp,x,1.57,.04,1.91,.105);
  }
  function buttress(x) {
    block(damp,x,-.1,.37,.88,1.01,.85);
    block(stone,x,.91,.37,.88,.28,.85,.101);
    block(stone,x,1.19,.37,.668,2.02,.642);
    if (!memory && x===1.5) {
      block(stone,x,3.21,.22,.56,.21,.51,.077);
      block(damp,x-.14,3.42,.13,.23,.25,.32,.052);
      return;
    }
    block(trim,x,3.21,.37,.73,.3,.7,.117);
    block(stone,x,3.51,.27,.5,1.98,.56);
    block(trim,x,5.49,.27,.56,.43,.64,.17);
    for(let i=0;i<5;i++) panel(tint(stone,.67+rand()*.49),x,1.21+i*.4,.695,.64,.38);
  }
  face();
  block(wall,0,-.14,-.7,7.56,6.69,9.4,0,true);
  block(damp,0,6.27,-.7,7.83,.28,9.63,0,true);
  block(stone,0,6.41,-.7,8.05,.14,9.87,0,true);
  for(const s of [-1,1]) {
    face(s*3.78,-.7,s,0);
    waterDamage(9.4);
    for(const x of [-3,0,3]) lancet(x);
    for(const x of [-4.4,-1.5,1.5,4.4]) buttress(x);
    for(let i=-6;i<=6;i++) block(damp,i*.709,6.06,.135,.163,.26,.24);
    face(0,s>0?4:-5.4,0,s);
    tri(wall,[-3.78,6.55,0],[3.78,6.55,0],[0,9.85,0]);
    waterDamage(7.56);
    if(s>0) {
      for(const k of [-1,1]) lancet(k*2.76);
    } else {
      circle(damp,0,7.76,.18,1.16);
      circle(trim,0,7.76,.19,1.14,.15);
      circle(voidColor,0,7.76,.199,.94);
      for(let i=0;i<8;i++) {
        const t=i*PI/4;
        circle(trim,.61*sin(t),7.76+.61*cos(t),.22,.245,.058,10);
      }
      circle(trim,0,7.76,.23,.355,.062,12);
    }
  }
  function roof(s) {
    face();
    const pt=(u,z,dy=0)=>[s*u,9.95-u*.858+dy,z];
    const a=-5.75, b=4.35;
    quad(iron,pt(0,a,-.13),pt(4.19,a,-.13),pt(4.19,b,-.13),pt(0,b,-.13));
    for (const z of [a,b]) quad(slate,pt(0,z),pt(4.19,z),pt(4.19,z,-.16),pt(0,z,-.16));
    quad(iron,pt(4.19,a),pt(4.19,b),pt(4.19,b,-.16),pt(4.19,a,-.16));
    for(let i=0;i<12;i++) {
      const x=i*.35;
      for(let j=0;j<8;j++){
        const z=a+j*(b-a)/8, v=a+(j+1)*(b-a)/8;
        const hole=Math.hypot((i-6)*.53,j-(s>0?2:5));
        if(!memory && (hole<1.4+rand()*1.2 || rand()<.044)) continue;
        const c=tint(slate,.77+rand()*.43);
        quad(c,pt(x,z),pt(x,v),pt(x+.36,v,.049),pt(x+.36,z,.049));
      }
    }
    if(!memory) for(let j=0;j<12;j++){
      const z=a+j*(b-a)/12;
      quad(0x58483b,pt(0,z,-.055),pt(4.17,z,-.055),pt(4.17,z+.13,-.055),pt(0,z+.13,-.055));
    }
  }
  roof(1); roof(-1);
  block(slate,0,9.86,-.7,.25,.16,10.2,.055,true);
  const apse=(r,y)=>Array.from({length:6},(_,i)=>[r*cos(i*PI/5),y,-5.35-r*sin(i*PI/5)]);
  loft(stone,apse(2.51,-.1),apse(2.51,4.52),.22);
  loft(damp,apse(2.62,-.1),apse(2.62,1));
  loft(trim,apse(2.62,1),apse(2.51,1.18));
  loft(damp,apse(2.51,4.36),apse(2.72,4.52));
  loft(slate,apse(2.72,4.52),apse(.05,5.94),.4);
  for (let i=0;i<5;i++) {
    const t=(i+.5)*PI/5;
    face(2.39*cos(t),-5.35-2.39*sin(t),cos(t),-sin(t));
    panel(voidColor,0,2,0,.54,1.56);
    fan(voidColor,0,3.56,0,.27,.27,0,8);
    arch(trim,0,3.56,.08,.27,.27,.11,0,0,8);
    for(const s of [-1,1]) panel(trim,s*.325,2,.03,.11,1.56);
    block(trim,0,1.94,.02,.93,.11,.23);
  }
  face();
  const towerZ=5.08;
  function tier(c,y,l,h,r=0) {
    block(c,0,y,towerZ,l,h,l,r,true);
  }
  tier(wall,-.18,3.68,11.94);
  tier(damp,8.12,3.82,.095);
  tier(trim,8.21,3.97,.19,.065);
  tier(stone,11.53,4,.24,.082);
  tier(damp,11.42,3.8,.11);
  for(const x of [-1,1]) for (const z of [-1,1]) {
    block(stone,x*1.37,11.74,towerZ+z*1.37,.94,2.88,.94,0,true);
    block(trim,x*1.37,13.33,towerZ+z*1.37,1.06,.15,1.06,0,true);
  }
  function clock() {
    const y=9.92;
    circle(damp,0,y,.038,1.32,0,32);
    circle(trim,0,y,.051,1.28,.103,32);
    circle(memory?0x314656:0x243137,0,y,.06,1.17,0,32);
    circle(brass,0,y,.071,.825,.023,24);
    for(let i=0;i<12;i++) {
      const t=PI*i/6, u=sin(t),v=cos(t);
      strip(brass,u*.898,y+v*.898,u*1.085,y+v*1.085,i%3?.05:.107,.081);
    }
    for(const [t,l] of [[-.936,.69],[1.885,.97]]) {
      const u=sin(t),v=cos(t);
      quad(trim,[-u*.17,y-v*.17,.097],[v*.073+u*.4,y-u*.073+v*.4,.097],[u*l,y+v*l,.097],[-v*.073+u*.4,y+u*.073+v*.4,.097]);
    }
    circle(brass,0,y,.11,.103,0,10);
  }
  for(const [x,z] of [[0,1],[1,0],[-1,0],[0,-1]]) {
    face(1.84*x,towerZ+1.84*z,x,z);
    if(z>=0) waterDamage(3.68,z===1);
    for(const s of [-1,1]) {
      for(let j=0;j<11;j++){
        const w=j%2?.26:.45;
        panel(tint(stone,.8+rand()*.35),s*(1.84-w/2),.1+j*.731,.037,w,.71);
      }
      block(stone,s*1.68,-.08,.02,.32,8.2,.13);
    }
    scars(3.68,6,5.35,12);
    if(z>=0) clock();
    const inner=arc(0,13.45,0,.9,.9);
    const rear=arc(0,13.45,-.94,.9,.9);
    for(let i=0;i<12;i++){
      const a=inner[i], b=inner[i+1];
      quad(wall,a,[a[0],14.65,0],[b[0],14.65,0],b);
    }
    loft(damp,inner,rear);
    arch(trim,0,13.45,.132,.9,.9,.206,0,.144);
    for(const s of [-1,1]){
      block(trim,s*1.03,11.77,.06,.166,1.56,.135);
      block(trim,s*1.03,11.77,.07,.32,.214,.212);
    }
  }
  face();
  tier(stone,14.58,3.96,.17);
  tier(iron,14.75,4.18,.13);
  const ring=(r,y,n=12)=>Array.from({length:n+1},(_,i)=>[r*sin(2*PI*i/n),y,towerZ+r*cos(2*PI*i/n)]);
  function lathe(c,profile,n) {
    let prev;
    for(const [r,y] of profile) {
      const next=ring(r,y,n);
      if(prev) loft(c,prev,next,.19);
      prev=next;
    }
  }
  face(0,.95);
  block(oak,0,13.82,towerZ,2.91,.24,.35,0,true);
  lathe(memory?0xb48b4f:0x89734d,[[.68,12.52],[.7,12.61],[.53,12.83],[.405,13.46],[.36,13.54],[.105,13.64],[.105,13.89]],12);
  lathe(iron,[[.05,12.65],[.14,12.4],[.05,12.27]],8);
  face();
  const crown=(r,y,k)=>Array.from({length:9},(_,i)=>{
    const t=PI*i/4,d=i%2?r*k:r;
    return [d*sin(t),y,towerZ+d*cos(t)];
  });
  const stages=[[2.18,14.87,1.414],[1.71,15.34,1.35],[1.55,15.75,1.055],[1.44,16.05,1],[.12,20.47,1]];
  for(let i=1;i<stages.length;i++){
    const a=crown(...stages[i-1]), b=crown(...stages[i]);
    loft(copper,a,b,.39);
    for(let j=0;j<8;j++) {
      const rib=([x,y,z])=>[x*1.014+.035*cos(j*PI/4),y,(z-towerZ)*1.014+towerZ-.035*sin(j*PI/4)];
      quad(0x57766c,a[j],rib(a[j]),rib(b[j]),b[j]);
    }
  }
  lathe(brass,[[.09,20.4],[.185,20.55],[.148,20.72],[.042,20.8]],8);
  block(iron,0,20.7,towerZ,.077,1.3,.077,0,true);
  block(iron,0,21.51,towerZ,.86,.066,.072,0,true);
  for(const s of [-1,1]) block(iron,s*.391,21.45,towerZ,.036,.19,.08);
  circle(iron,0,21.545,towerZ,.222,.031);
  face(0,6.92);
  for(let j=0;j<3;j++) block(tint(stone,.81+j*.087),0,.155*j-.02,.485-.137*j,3.35-j*.21,.178,.99-.27*j,.023);
  panel(voidColor,0,.46,.051,2.05,2.1);
  fan(voidColor,0,2.56,.051,1.025,1.025);
  for(let j=0;j<14;j++) {
    const x=(j-6.5)*.138;
    panel(tint(oak,.7+rand()*.54),x,.478,.063,.129,2.03+sqrt(.94-x*x));
  }
  for(const s of [-1,1]) {
    for(let j=0;j<5;j++){
      block(tint(stone,.82+rand()*.36),s*1.225,.45+j*.419,.157,.41,.406,.322,.012);
    }
    block(trim,s*1.22,.45,.19,.594,.315,.41,.037);
    block(trim,s*1.22,2.415,.163,.562,.164,.387);
    block(trim,s*1.066,.78,.325,.082,1.63,.08);
    for(const y of [1,2.23]) {
      panel(iron,s*.655,y,.081,.66,.078);
      for(const k of [-1,1]) strip(iron,s*.55,y+.038,s*.32,y+.038+k*.116,.034,.084);
      for(let k=0;k<3;k++) circle(0x927159,s*(.46+k*.196),y+.04,.091,.021,0,6);
    }
    circle(iron,s*.15,1.54,.09,.096);
    circle(brass,s*.15,1.474,.115,.082,.021,12);
  }
  arch(stone,0,2.56,.3,1.02,1.02,.408,0,.253,18);
  arch(trim,0,2.56,.365,1.023,1.023,.081,0,.085,18);
  arch(trim,0,2.56,.345,1.38,1.38,.084,0,.335,18);
  block(trim,0,3.587,.3,.225,.487,.238,-.043);
  panel(iron,0,.46,.072,.033,3.05);
  circle(damp,0,5.96,.073,.963,0,24);
  circle(trim,0,5.96,.086,.915,.124,24);
  circle(voidColor,0,5.96,.097,.751,0,24);
  for(let j=0;j<6;j++){
    const x=.482*sin(j*PI/3),y=5.96+.482*cos(j*PI/3);
    circle(memory?0xb6724b:0x344a54,x,y,.106,.19,0,10);
    circle(stone,x,y,.119,.24,.054,10);
  }
  circle(trim,0,5.96,.139,.261,.065,12);
  if (!memory) {
    for(const s of [-1,1]) {
      face(0,6.92);
      for(let i=0;i<10;i++) {
        const x=s*(.1+rand()*.83), y=.5+rand()*.35;
        tri(0x393330,[x,.474,.066],[x+.035*s,.474,.066],[x,y,.066]);
      }
      face(1.84*s,towerZ,s,0);
      for(let j=0;j<7;j++) {
        const y=1.46+j*.24;
        const x=s*.39+sin(j*1.5)*.2;
        const w=.14+.48*sin(j*.51);
        quad(tint(damp,.93+rand()*.32),[x-w,y,.034],[x+w,y,.034],[x+w*.8,y+.24,.034],[x-w*1.1,y+.24,.034]);
        for(let k=-1;k<=1;k++) {
          panel(tint(stone,.52+rand()*.31),x+k*.602*w,y+.012,.041,.56*w,.216);
        }
      }
      face(3.78*s,-.7,s,0);
      for(let i=0;i<12;i++) {
        const x=1.5+(rand()-.5)*2.68, z=.45+rand()*.5;
        const r=.07+rand()*.18;
        const base=[[x-r,-.03,z],[x,-.03,z-r],[x+r,-.03,z],[x+r*.7,-.03,z+r],[x-r,-.03,z]];
        const tip=[x+.33*r,r*1.37,z];
        for(let j=0;j<4;j++) tri(tint(stone,.52+rand()*.56),base[j],base[j+1],tip);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geometry.computeVertexNormals();
  group.add(new THREE.Mesh(geometry,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide})));
  return group;
}
