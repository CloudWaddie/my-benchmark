import * as THREE from 'three';

export function build(memory = false) {
  const group = new THREE.Group();
  const positions = [], colors = [];
  let seed = 99431, direction = 0;
  const rand = () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296;
  const pick = (past, now) => new THREE.Color(memory ? past : now);
  const shade = (c, m) => c.clone().multiplyScalar(m);
  const wall = pick(0xdcbe92, 0x8e9084), trim = pick(0xffe2ad, 0xada999);
  const mint = pick(0x67a398, 0x557873), sea = pick(0x24615f, 0x334f4d);
  const ink = pick(0x20282e, 0x192425), glass = pick(0x345463, 0x273b42);
  const gold = pick(0xe0a653, 0x977051), brass = pick(0xffd67b, 0xb49566);
  const red = pick(0x9a2826, 0x713e37), wine = pick(0x60171a, 0x452e2c);
  const glow = pick(0xfff7ba, 0xb5a375), rust = pick(0x785031, 0x79472f);
  const roof = pick(0x52666a, 0x455254), stone = pick(0x907766, 0x575b56);
  const stain = pick(0xb19076, 0x656958);
  function vertex([x,y,z], c) {
    if (direction === 1) positions.push(z,y,-x);
    else if (direction === -1) positions.push(-z,y,x);
    else if (direction === 2) positions.push(-x,y,-z);
    else positions.push(x,y,z);
    colors.push(c.r,c.g,c.b);
  }
  function face(c,...p) {
    for(let i=1; i<p.length-1; i++){
      vertex(p[0],c); vertex(p[i],c); vertex(p[i+1],c);
    }
  }
  function panel(c,x,y,z,w,h) {
    face(c,[x-w/2,y-h/2,z],[x+w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y+h/2,z]);
  }
  function slab(c,x,y,z,w,h,d) {
    const a=x-w/2,b=x+w/2,l=y-h/2,t=y+h/2,n=z-d/2,f=z+d/2;
    panel(c,x,y,f,w,h);
    face(c,[a,l,n],[a,t,n],[b,t,n],[b,l,n]);
    face(shade(c,0.87),[a,l,n],[a,l,f],[a,t,f],[a,t,n]);
    face(shade(c,0.93),[b,l,f],[b,l,n],[b,t,n],[b,t,f]);
    face(c,[a,t,f],[b,t,f],[b,t,n],[a,t,n]);
    face(shade(c,0.55),[a,l,n],[b,l,n],[b,l,f],[a,l,f]);
  }
  function strip(c,z,x,y,u,v,w) {
    const n=w*0.5/Math.hypot(u-x,v-y), dx=(v-y)*n, dy=(x-u)*n;
    face(c,[x+dx,y+dy,z],[u+dx,v+dy,z],[u-dx,v-dy,z],[x-dx,y-dy,z]);
  }
  function beam(c, a, b, w) {
    const p = new THREE.Vector3(...a), q = new THREE.Vector3(...b);
    const axis = q.clone().sub(p).normalize();
    const side = new THREE.Vector3(Math.abs(axis.y)>0.9?1:0,Math.abs(axis.y)>0.9?0:1,0);
    const u = side.cross(axis).normalize().multiplyScalar(w/2);
    const v = axis.clone().cross(u);
    const ends = [p,q].map(pt=>[-1,1].flatMap(i=>[-1,1].map(j=>pt.clone().addScaledVector(u,i).addScaledVector(v,j).toArray())));
    const [s,t] = ends;
    for (const [i,j] of [[0,1],[1,3],[3,2],[2,0]]) face(c,s[i],s[j],t[j],t[i]);
    face(c,s[0],s[2],s[3],s[1]); face(c,t[0],t[1],t[3],t[2]);
  }
  function disc(c,x,y,z,r,inner=0,n=20) {
    const pt=(i,d)=>[x+d*Math.cos(i*2*Math.PI/n),y+d*Math.sin(i*2*Math.PI/n),z];
    for(let i=0;i<n;i++) {
      if(inner) face(c,pt(i,r),pt(i+1,r),pt(i+1,inner),pt(i,inner));
      else face(c,[x,y,z],pt(i,r),pt(i+1,r));
    }
  }
  function star(c,x,y,z,r) {
    const p=i=>{
      const a=i*Math.PI/5, d=i%2?r*0.432:r;
      return [x-Math.sin(a)*d,y+Math.cos(a)*d,z];
    };
    for(let i=0;i<10;i++) face(i%2?c:shade(c,0.68),[x,y,z+0.055],p(i),p(i+1));
  }
  function drips(x,y,z,w,h,n,c) {
    if(memory) return;
    for(let i=0;i<n;i++){
      const a=x+w*(rand()-0.5), d=(0.025+rand()**2*0.21)*w/4;
      const b=y-h*(0.05+rand()**2*0.95);
      const l=a+d*rand(), depth=z+0.003*rand();
      face(shade(c,0.84+rand()*0.37),[a,y,depth],[l,b,depth],[a+d*0.92,b+(y-b)*0.21,depth],[a+d,y,depth]);
    }
  }
  function fracture(x,y,z,length) {
    if(memory) return;
    let a=x,b=y;
    for(let i=0;i<8;i++) {
      const u=a+(rand()-0.45)*length*0.32,v=b-length*rand()*0.23;
      strip(stone,z,a,b,u,v,0.023-i*0.002);
      if(i===3) strip(stone,z,u,v,u+0.23,v-0.11,0.012);
      a=u;b=v;
    }
  }
  const sides = [-1,1];
  slab(wall,0,3.29,-0.07,13.32,6.72,11.14);
  slab(stone,0,0.33,-0.07,13.5,0.88,11.3);
  slab(sea,0,6.46,-0.15,13.64,0.23,11.5);
  slab(mint,0,6.61,-0.15,13.78,0.14,11.56);
  const arch=x=>6.68+1.25*(1-(x/6.8)**2);
  for(let i=0;i<14;i++){
    const x=6.8*(i/7-1),u=6.8*((i+1)/7-1);
    const a=arch(x),b=arch(u);
    face(stone,[x,a,-5.81],[u,b,-5.81],[u,6.66,-5.81],[x,6.66,-5.81]);
    for(let j=0;j<5;j++){
      const z=-5.91+j*2.2;
      const broken=!memory && ((i===4 && j===3) || (i===9 && j===1) || (i===10 && j===1));
      face(broken?ink:shade(roof,0.83+rand()*0.26),[x,a,z+2.2],[u,b,z+2.2],[u,b,z],[x,a,z]);
      if(broken) face(roof,[x,a,z+2.2],[u,b-0.22,z+1.6],[u,b+0.23,z+1.3],[x,a,z]);
    }
    beam(mint,[x,a+0.04,-5.94],[u,b+0.04,-5.94],0.1);
    if(i%2===0) slab(sea,x,a+0.016,-0.45,0.045,0.048,10.96);
  }
  function exit(x,z) {
    slab(stone,x,1.28,z+0.05,1.98,2.62,0.14);
    panel(ink,x,1.22,z+0.13,1.8,2.44);
    for(const s of sides){
      panel(shade(sea,1.23),x+s*0.427,1.2,z+0.14,0.825,2.32);
      panel(sea,x+s*0.427,1.22,z+0.15,0.66,2.1);
      slab(rust,x+s*0.12,1.13,z+0.18,0.065,0.49,0.065);
      drips(x+s*0.42,2.22,z+0.16,0.68,1,8,rust);
    }
    slab(mint,x,2.65,z+0.17,2.22,0.12,0.34);
    drips(x,2.59,z+0.02,2.1,1.1,16,stain);
  }
  for(const dir of [-1,1,2]) {
    direction=dir;
    const z=dir===2?5.64:6.66;
    const span=dir===2?12.8:10.4;
    for(let i=0;i<5;i++){
      const x=(i-2)*span/4;
      slab(shade(wall,0.94),x,3.51,z+0.07,0.36,5.89,0.17);
      slab(mint,x,6.14,z+0.115,0.52,0.19,0.21);
      slab(stone,x,0.65,z+0.115,0.5,1.36,0.23);
      if(i===4) continue;
      const mid=x+span/8;
      panel(shade(wall,0.9),mid,5.84,z+0.01,span/4-0.34,1.01);
      drips(mid,5.38,z+0.018,span/4,2.7,23,stain);
      drips(mid,2.04,z+0.012,span/4,-0.65,16,shade(wall,0.85));
      fracture(mid-0.3,4.42,z+0.023,1.98);
      if(dir===2 || i===1 || i===2){
        slab(sea,mid,5.57,z+0.047,1.48,1.05,0.1);
        panel(ink,mid,5.57,z+0.102,1.33,0.94);
        for(let j=0;j<6;j++) panel(shade(mint,0.71),mid,5.21+j*0.144,z+0.11,1.28,0.066);
        slab(trim,mid,5.01,z+0.092,1.68,0.09,0.18);
      }
    }
    exit(-span*0.375,z);
    if(dir===2) exit(4.8,z);
    const pipe=span*0.25+0.34;
    slab(rust,pipe,3.27,z+0.105,0.12,6.3,0.135);
    for(let j=0;j<4;j++) slab(sea,pipe,0.45+j*1.85,z+0.113,0.18,0.09,0.19);
  }
  direction=0;
  slab(wall,0,4.33,5.05,13.62,6.56,0.96);
  slab(sea,0,1.59,5.44,13.68,3.25,0.31);
  slab(stone,0,0.08,5.88,13.8,0.19,1.23);
  slab(shade(stone,1.23),0,0.22,5.72,13.56,0.135,1.07);
  for(const s of sides) {
    slab(mint,s*4.62,7.57,5.05,4.66,0.25,1.26);
    slab(trim,s*4.58,7.76,5.05,4.84,0.14,1.36);
    drips(s*4.5,7.43,5.543,4.21,1.03,42,stain);
    fracture(s*5.7,7.37,5.551,1.39);
    for(const x of [6.47,3.74]) {
      slab(wall,s*x,x>5?3.86:2.46,5.65,0.54,x>5?7.16:4.36,0.56);
      slab(mint,s*x,1.48,5.92,0.32,2.41,0.13);
      slab(stone,s*x,0.61,5.74,0.68,0.68,0.52);
      drips(s*x,x>5?7.39:4.64,5.939,0.49,2.36,13,stain);
    }
    const cx=s*4.44;
    slab(sea,cx,5.67,5.645,3.5,1.88,0.25);
    panel(ink,cx,5.67,5.781,3.28,1.67);
    for(let j=0;j<6;j++){
      const x=cx+(j-2.5)*0.536;
      const hue=memory?pick(0xefbc74,0):shade(glass,0.65+rand()*0.78);
      if(memory || rand()>0.38) panel(hue,x,5.67,5.79,0.48,1.56);
      else {
        face(glass,[x-0.24,6.45,5.79],[x-0.24,5.78,5.79],[x+0.24,6.45,5.79]);
        face(glass,[x-0.24,4.89,5.79],[x+0.24,4.89,5.79],[x+0.24,5.28,5.79]);
      }
      slab(mint,x-0.264,5.67,5.8,0.049,1.64,0.07);
    }
    slab(mint,cx,6.07,5.823,3.3,0.055,0.07);
    slab(mint,cx,4.76,5.76,3.68,0.13,0.38);
    for(let i=0;i<3;i++) slab(i===0?sea:mint,cx+s*i*0.1,6.63+0.16*i,5.71,3.79+0.2*i,0.087,0.5-i*0.1);
    drips(cx,4.69,5.552,3.6,0.54,31,stain);
    slab(ink,2.32*s,1.76,5.65,2.27,2.99,0.18);
    for(const j of sides){
      const x=s*2.32+j*0.535;
      slab(red,x,1.58,5.753,1.03,2.55,0.115);
      panel(wine,x,0.81,5.82,0.79,0.74);
      panel(shade(red,0.86),x,0.81,5.83,0.69,0.65);
      panel(gold,x,2.025,5.824,0.795,1.345);
      panel(ink,x,2.025,5.83,0.73,1.28);
      if(memory||x<2.5) panel(glass,x,2.025,5.84,0.675,1.22);
      else face(glass,[x-0.34,2.64,5.84],[x-0.34,1.46,5.84],[x+0.34,2.64,5.84]);
      for(let k=-1;k<=1;k++) panel(gold,x+k*0.165,2.025,5.855,0.022,1.28);
      slab(brass,x-j*0.39,1.43,5.918,0.046,0.59,0.065);
      for(const k of sides) slab(gold,x-j*0.39,1.43+k*0.28,5.873,0.071,0.064,0.14);
      drips(x,1.24,5.858,0.89,0.78,25,wine);
      panel(gold,x,0.384,5.842,0.94,0.1);
    }
    panel(mint,2.32*s,3,5.754,2.15,0.21);
    for(let j=0;j<5;j++) panel(memory?glow:glass,2.32*s+(j-2)*0.41,3,5.76,0.36,0.14);
    const x=s*5.09;
    slab(ink,x,1.8,5.68,1.77,2.42,0.29);
    panel(gold,x,1.8,5.834,1.64,2.29);
    panel(stone,x,1.8,5.843,1.55,2.19);
    const paper=memory?trim:shade(wall,0.83);
    const top=2.84,low=memory?0.76:(s>0?1.91:1.26);
    face(paper,[x-0.725,low,5.85],[x+0.73,low-0.08,5.85],[x+0.73,top,5.85],[x-0.725,top,5.85]);
    disc(s>0?mint:red,x+s*0.17,2.21,5.861,0.392);
    if(memory || s<0){
      face(sea,[x-0.72,low,5.873],[x+0.6,low,5.873],[x-0.3,2.33,5.873]);
      face(ink,[x-0.48,low,5.88],[x+0.73,low,5.88],[x+0.38,1.98,5.88]);
      for(let i=0;i<4;i++) panel(i===0?red:trim,x,low+0.43-i*0.085,5.893,0.43+rand()*0.6,i?0.024:0.1);
    }
    if(!memory) {
      for(let i=0;i<11;i++) {
        const a=x-0.72+i*0.13;
        face(stone,[a,low-0.1,5.90],[a+0.19,low-0.1,5.9],[a+0.16,low+rand()*0.47,5.90]);
      }
      fracture(x,2.87,5.913,1.69);
    }
    slab(mint,x,2.98,5.8,1.89,0.105,0.34);
    slab(sea,s*1.81,6.34,5.38,1.27,4.98,0.91);
    slab(mint,s*1.7,6.65,5.47,1.02,5.24,0.95);
    slab(trim,s*1.45,6.82,5.55,0.89,5.77,0.92);
    for(let i=0;i<4;i++){
      const h=5.43-i*0.43;
      slab(i%2===0?sea:gold,s*(1.19+i*0.283),4.09+h/2,6.026-i*0.062,0.126,h,0.15);
    }
  }
  slab(mint,0,7.08,5.58,2.49,6,0.96);
  slab(trim,0,10.07,5.58,2.59,0.17,1.04);
  slab(mint,0,1.75,5.88,1.75,2.93,0.85);
  panel(ink,0,2.03,6.32,1.55,1.61);
  panel(glass,0,2.07,6.33,1.41,1.39);
  for(let i=-2;i<=2;i++) slab(gold,i*0.245,2.07,6.35,0.032,1.4,0.042);
  for(let j=0;j<(memory?2:15);j++) panel(shade(sea,0.89+rand()*0.35),0,2.77-j*0.089,6.383,1.51,0.078);
  slab(stone,0,1.25,6.15,1.98,0.13,0.79);
  slab(gold,0,1.377,6.396,0.45,0.132,0.05);
  panel(ink,0,1.36,6.431,0.36,0.047);
  disc(gold,0,2.086,6.396,0.17);
  disc(sea,0,2.086,6.407,0.141);
  for(let k=-2;k<=2;k++) panel(ink,0,2.086+k*0.042,6.412,0.235-k*k*0.019,0.02);
  if(memory) {
    slab(red,-0.33,1.329,6.449,0.22,0.025,0.148);
    slab(trim,-0.33,1.345,6.449,0.22,0.008,0.148);
  } else {
    drips(0,2.775,6.39,1.43,1.25,44,shade(sea,0.65));
    for(const s of sides) drips(2.24*s,0.31,5.864,2.16,-0.23,47,stone);
  }
  for(let i=-5;i<=5;i++) slab(sea,i*0.144,0.756,6.32,0.058,0.84,0.06);
  disc(gold,0,0.806,6.37,0.306,0.269);
  star(brass,0,0.806,6.382,0.234);
  const end=memory?4.92:1.34;
  const left=-4.92, length=end-left, center=(left+end)/2;
  slab(ink,center,3.39,6.914,length,0.21,2.88);
  slab(roof,center,4.047,6.917,length,0.126,2.87);
  slab(sea,center,3.765,8.291,length,0.77,0.238);
  panel(memory?trim:wall,center,3.782,8.419,length-0.2,0.525);
  for(let i=-1;i<=1;i++) panel(stone,center,3.782+i*0.169,8.43,length-0.16,0.015);
  for(const s of sides) {
    slab(gold,center,3.765+s*0.377,8.36,length+0.09,0.086,0.262);
    slab(mint,center,3.765+s*0.477,8.226,length+0.14,0.124,0.479);
    if(!memory && s>0) continue;
    slab(mint,s*4.88,3.765,6.94,0.15,0.915,2.88);
    for(let i=-1;i<=1;i++) slab(i===0?trim:gold,s*4.95,3.765+i*0.271,6.94,0.08,i===0?0.43:0.053,2.89);
  }
  drips(center,4.09,8.444,length-0.24,0.51,50,shade(stain,1.13));
  const title={
    S:[8,6,3,5,2,0],O:[0,6,8,2,0],M:[0,6,4,8,2],E:[8,6,0,2,0,3,5],
    R:[0,6,8,5,3,4,2],1:[3,7,1],9:[0,2,8,6,3,5]
  };
  [...'SOMMER 1999'].forEach((letter,i)=>{
    if(!title[letter]||(!memory&&![0,2,5,7].includes(i))) return;
    const x=(i-5)*0.413;
    const path=title[letter].map(k=>[x+(k%3-1)*0.105,3.78+(Math.floor(k/3)-1)*0.172]);
    for(let j=1;j<path.length;j++) strip(memory?wine:stone,8.453,...path[j-1],...path[j],0.047);
  });
  for(let x=left+0.22;x<end;x+=0.432) {
    for(const y of [3.28,4.233]) disc(memory||rand()>0.44?glow:ink,x,y,8.478,0.045,0,7);
    if(memory||rand()>0.26) {
      const a=[x-0.067,3.273,7.91],b=[x,3.273,7.842],c=[x+0.067,3.273,7.91],d=[x,3.273,7.98],e=[x,3.18,7.91];
      face(glow,b,a,e);face(glow,c,b,e);face(glow,d,c,e);face(glow,a,d,e);
    }
  }
  for(let i=0;i<6;i++) slab(sea,center,3.28,6.02+i*0.35,length,0.056,0.059);
  for(const s of sides) {
    for(const x of [2.45,4.55]) beam(rust,[s*x,4.73,5.74],[s*x,memory||s<0?4.09:3.71,memory||s<0?8.19:7.24],0.056);
  }
  if(!memory) {
    for(let i=0;i<5;i++){
      const x=1.39+i*0.86;
      const y=3.41-rand()*0.67,z=7.32+rand();
      beam(rust,[x,3.42,5.55],[x,y,z],0.088);
      if(i<3) face(shade(roof,0.83+rand()*0.25),[x,3.56,5.56],[x,y+0.03,z],[x+0.85,y-0.13,z-0.43],[x+0.85,3.56,5.56]);
    }
    beam(sea,[1.34,4.18,8.28],[3.19,3.2,8.07],0.137);
    beam(rust,[1.34,3.35,8.27],[2.7,2.69,8.19],0.066);
    face(stain,[1.335,4.08,8.36],[1.335,3.44,8.36],[2.18,3.09,8.23],[2.67,3.46,8.17]);
    beam(rust,[1.41,3.31,7.89],[1.76,2.28,7.67],0.024);
    beam(rust,[1.76,2.28,7.67],[2.12,2.11,7.64],0.024);
    beam(rust,[2.12,2.11,7.64],[2.37,2.85,7.72],0.024);
  }
  for(const y of [5.14,7.88,9.69]) slab(rust,0,y,6.39,1.36,0.116,0.98);
  slab(wine,0,7.474,7.011,1.846,5.962,0.509);
  slab(red,0,7.474,7.258,1.746,5.87,0.129);
  for(const s of sides){
    slab(gold,s*0.854,7.46,7.34,0.066,5.89,0.084);
    slab(brass,s*0.735,7.34,7.347,0.021,5.53,0.057);
    slab(gold,0,7.474+s*2.943,7.078,1.9,0.063,0.648);
    for(let j=0;j<17;j++) disc(memory||rand()>0.46?glow:ink,s*0.793,4.73+j*0.329,7.39,0.031,0,6);
  }
  drips(0,10.374,7.33,1.59,1.8,36,wine);
  drips(0,7.087,7.331,1.53,2.46,25,wine);
  const letters=[
    [[-1,1,-1,-1],[-1,-0.21,1,1],[-0.3,0.19,1,-1]],
    [[0,1,0,-1],[-0.5,1,0.5,1],[-0.5,-1,0.5,-1]],
    [[-1,-1,-1,1],[-1,1,1,-1],[1,-1,1,1]],
    [[-1,-0.6,-1,0.6],[-1,0.6,-0.58,1],[-0.58,1,0.58,1],[0.58,1,1,0.6],[1,0.6,1,-0.6],[1,-0.6,0.58,-1],[0.58,-1,-0.58,-1],[-0.58,-1,-1,-0.6]]
  ];
  for(let i=0;i<4;i++){
    const y=8.114-i*0.945;
    for(const [x,v,u,t] of letters[i]){
      strip(wine,7.352,x*0.322+0.037,y+v*0.359-0.052,u*0.322+0.037,y+t*0.359-0.052,0.131);
      strip(memory?glow:trim,7.36,x*0.322,y+v*0.359,u*0.322,y+t*0.359,0.098);
    }
  }
  disc(sea,0,9.894,7.413,1.023,0,32);
  disc(gold,0,9.894,7.428,1.047,0.938,32);
  disc(brass,0,9.894,7.434,0.845,0.815,32);
  star(memory?glow:brass,0,9.894,7.454,0.764);
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geo.computeVertexNormals();
  group.add(new THREE.Mesh(geo,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide})));
  return group;
}
