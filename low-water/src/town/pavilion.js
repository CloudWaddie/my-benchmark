import * as THREE from 'three';

export function build(memory = false) {
  const group = new THREE.Group();
  const positions = [], colors = [];
  const { sin, cos, PI } = Math;
  const step = PI / 4, c = cos(step / 2), s = sin(step / 2);
  let seed = 7413;
  function random() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const pick = (then, now) => memory ? then : now;
  const iron = pick(0x244443, 0x393e3b), edge = pick(0x477065, 0x525950);
  const seam = pick(0x719380, 0x69736b), gold = pick(0xc59854, 0x866549);
  const wood = pick(0x995031, 0x635347), dark = pick(0x182e2e, 0x292c2c);
  const stone = pick(0xbab29b, 0x868579), rust = 0x694736;
  const patina = () => !memory && random() < .26 ? rust : iron;
  const shade = (t, n) => new THREE.Color(t).multiplyScalar(n);
  const vary = (t, n = .2) => shade(t, 1 + n * (2 * random() - 1));
  const mix = (a,b,t) => a.map((v,i) => v + (b[i]-v)*t);
  const add = (a,b) => a.map((v,i) => v+b[i]);
  const radial = (r,y,a) => [sin(a)*r,y,cos(a)*r];
  let X = 0, Y = 0, Z = 0, C = 1, S = 0;
  function frame(a = 0, [x,y,z] = [0,0,0]) {
    X=x; Y=y; Z=z; C=cos(a); S=sin(a);
  }
  const ink = new THREE.Color();
  function tri(t,a,b,d) {
    ink.set(t);
    for (const [x,y,z] of [a,b,d]) {
      positions.push(X+x*C+z*S,Y+y,Z+z*C-x*S);
      colors.push(ink.r,ink.g,ink.b);
    }
  }
  function quad(t,a,b,d,e) {
    tri(t,a,b,d); tri(t,a,d,e);
  }
  function bar(t,a,b,width,depth = width,cap = false) {
    const axis = new THREE.Vector3(...b).sub(new THREE.Vector3(...a)).normalize();
    const n = Math.abs(axis.z) > .99 ? new THREE.Vector3(0,1,0) : new THREE.Vector3(0,0,1);
    const u = axis.clone().cross(n).normalize().multiplyScalar(width/2);
    const v = u.clone().cross(axis).normalize().multiplyScalar(depth/2);
    const corners = p => [[1,1],[-1,1],[-1,-1],[1,-1]].map(([i,j]) =>
      new THREE.Vector3(...p).addScaledVector(u,i).addScaledVector(v,j).toArray());
    const l = corners(a), r = corners(b);
    for (let i=0; i<4; i++) {
      const j = (i+1)%4;
      quad(i===2 ? shade(t,.75) : t,l[i],r[i],r[j],l[j]);
    }
    if (cap) {
      quad(t,...r); quad(t,...l.reverse());
    }
  }
  function box(t,x,y,z,w,h,d) {
    bar(t,[x-w/2,y,z],[x+w/2,y,z],h,d,true);
  }
  function profile(n,levels) {
    for (let i=0;i<n;i++) {
      const a=(i-.5)*2*PI/n, b=(i+.5)*2*PI/n;
      for (let j=1;j<levels.length;j++) {
        const [r,y]=levels[j-1], [R,Y,t]=levels[j];
        if (R===0) tri(t,radial(r,y,a),radial(r,y,b),[0,Y,0]);
        else quad(t,radial(r,y,a),radial(r,y,b),radial(R,Y,b),radial(R,Y,a));
      }
    }
  }
  function strip(t,points,w) {
    let l,r;
    points.forEach(([x,y,z],i) => {
      const a=points[Math.max(0,i-1)], b=points[Math.min(i+1,points.length-1)];
      const theta=Math.atan2(b[1]-a[1],b[0]-a[0]);
      const u=sin(theta)*w/2, v=cos(theta)*w/2;
      const L=[x-u,y+v,z], R=[x+u,y-v,z];
      if (i) quad(t,l,r,R,L);
      l=L; r=R;
    });
  }

  profile(8,[[2.89,-.06],[2.89,.61,shade(stone,.37)],[2.99,.61,dark],
    [2.99,.699,stone],[2.95,.73,shade(stone,1.15)],[0,.73,dark]]);
  for(let i=0;i<8;i++) {
    frame(i*step);
    for(let row=0;row<3;row++) {
      const half=2.91*s, y=row*.207-.024;
      let x=-half;
      const count = row===1 ? 5 : 4;
      for(let j=0;j<count;j++) {
        const end=j===count-1 ? half : (j+1-(row===1 ? .5 : 0))*half/2-half+random()*.12-.06;
        const z=2.91*c+random()*.019;
        const t=shade(vary(stone,.29),[.56,.8,.93][row]);
        const a=[x+.006,y,z], b=[end-.005,y,z], h=y+.196-random()*.007;
        const k=[x+.006,h,z], l=[end-.005,h,z];
        quad(t,a,b,l,k);
        for (const [p,q] of [[k,l],[k,a],[b,l]])
          quad(shade(t,.73),p,q,add(q,[0,0,-.05]),add(p,[0,0,-.05]));
        if(!memory && random()<.68) {
          const f=random()*.6+.12;
          tri(shade(t,.54),[x,h,z+.002],[x+(end-x)*f,h,z+.002],
            [x+(end-x)*f*.35,h-random()*.18,z+.002]);
        }
        x=end;
      }
    }
  }
  frame();
  const extent = z => Math.min(2.84*c,2.84*c*Math.SQRT2-Math.abs(z));
  for(let i=0;i<30;i++) {
    const z=(i-15)*2.84*c/15, Z=z+.171;
    const y=.745+random()*.003;
    const t=vary(pick(0x976b46,0x736858),.27);
    quad(t,[-extent(z),y,z],[-extent(Z),y,Z],[extent(Z),y,Z],[extent(z),y,z]);
  }
  for(let i=0;i<4;i++) {
    const y=.181*(i+1), w=2.18-i*.09, z=3.83-i*.317;
    box(shade(stone,.64),0,y/2-.035,z,w,y-.02,.38);
    box(vary(stone),0,y-.028,z+.025,w+.056,.061,.399);
    if(!memory) for(let j=0;j<3;j++) {
      const x=(random()-.5)*(w-.22);
      const t=shade(stone,.27), k=x+.16*(random()-.5);
      strip(t,[[x,y+.006,z+.225],[k,y-.02,z+.227],[k+.028*sin(j-i),y-.051,z+.227]],.009);
      tri(t,[x-.008,y+.006,z+.224],[x+.005,y+.006,z+.224],[k,y+.006,z+.12]);
      tri(t,[k-.007,y+.006,z+.13],[k+.004,y+.006,z+.13],[k+.082,y+.006,z-.049]);
    }
  }

  const post=2.74, half=post*s;
  for(let i=0;i<8;i++) {
    const angle=(i+.5)*step;
    frame(angle,radial(post,0,angle));
    profile(6,[[.151,.718],[.151,.84,dark],[.103,.89,edge],[.095,1.36,iron],
      [.068,1.426,gold],[.052,1.45,edge],
      ...(memory ? [] : [[.052,1.97+.39*cos(i*5.2),iron]]),
      [.052,2.84,patina()],
      [.077,2.88,gold],[.065,3.26,iron],[.146,3.41,edge],[.145,3.49,gold]]);
    frame(i*step,radial(post*c,0,i*step));
    if(i!==0) {
      const lost=!memory && (i===1 || i===5);
      const bent=!memory && i===3;
      bar(patina(),[-half,.929,0],[half,.929,0],.052,.06);
      const y=x=>1.654-(bent ? .28 : lost ? .13 : 0)*(1-Math.abs(x)/half);
      for(const dir of [-1,1]) {
        const e=lost ? dir*(dir>0 ? .55 : .16) : 0;
        bar(edge,[dir*half,1.654,0],[e,y(e),0],.066,.086,lost);
        bar(dark,[dir*half,1.583,0],[e,y(e)-.071,0],.023,.034);
      }
      for(let j=0;j<5;j++) {
        const x=(j-2)*.383;
        if(lost && (j===2 || j===3)) continue;
        const top=y(x)-.076;
        bar(patina(),[x,.93,0],[x,top,0],.021);
        strip(edge,[[x,.95,.013],[x-.163,1.23,.013],[x,top,.013],[x+.163,1.23,.013],[x,.95,.013]],.027);
        const p=.045;
        quad(gold,[x-p,1.23,.019],[x,1.29,.019],[x+p,1.23,.019],[x,1.17,.019]);
      }
    }
    for(const dir of [-1,1]) {
      const points=[[0,2.68],[.09,2.85],[.2,3.015],[.33,3.156],[.49,3.26],[.71,3.329],[1.08,3.363]];
      const at=([x,y],z=0)=>[dir*(half-x),y,z];
      for(let j=1;j<points.length;j++)
        bar(iron,at(points[j-1]),at(points[j]),.047,.062);
      const spiral=[];
      for(let j=0;j<=16;j++) {
        const a=j*.39-.63, r=.21-j*.0098;
        spiral.push(at([.23+cos(a)*r,3.202+sin(a)*r],.013));
      }
      strip(patina(),spiral,.036);
      strip(edge,points.map(p=>at([p[0],p[1]-.064],.006)),.016);
      bar(iron,at([.695,3.33]),at([.695,3.51]),.032);
    }
    bar(dark,[-half,3.438,0],[half,3.438,0],.127,.155);
    bar(gold,[-half,3.384,.08],[half,3.384,.08],.019,.012);
    profile(5,[[.052,3.373],[.066,3.296,edge],[0,3.165,gold]]);
    if(memory) {
      const flags=[0xba5941,0xe6c89a,0x508388,0xd9a15a];
      const line=t=>[(2*t-1)*half,3.163-sin(t*PI)*.357,.033+.057*sin(5*t)];
      for(let j=0;j<9;j++) {
        strip(wood,[line(j/9),line((j+1)/9)],.01);
        const a=line((j+.5)/9);
        tri(flags[(j+3*i)%4],line((j+.1)/9),line((j+.9)/9),
          add(a,[.032,-.216+random()*.06,random()*.11]));
      }
    }
  }

  frame();
  profile(8,[[2.53,3.56],[3.31,3.483,shade(wood,.62)],[3.31,3.562,iron],
    [3.364,3.58,gold],[3.364,3.657,edge]]);
  const curve=[[3.384,3.662],[2.62,3.807],[1.78,4.19],[1.075,4.707],[.58,4.953]];
  for(let i=0;i<8;i++) {
    frame(i*step);
    const tile=(j,k,h=0) => [curve[k][0]*s*(j/2-1),curve[k][1]+h,curve[k][0]*c];
    for(let j=0;j<4;j++) {
      const tint=vary(pick(0x497167,0x526360),.27);
      for(let k=0;k<4;k++) {
        const a=tile(j,k),b=tile(j+1,k),d=tile(j+1,k+1),e=tile(j,k+1);
        const hole=!memory && ((i===1 && (j===1 || j===2) && k<3) ||
          (i===0 && j===0 && k===1) || (i===5 && j===2 && k>0) ||
          (i===4 && j===0 && k===0));
        if(hole) {
          if(k!==1) {
            tri(edge,a,add(mix(a,d,.59),[.05,-.12,0]),e);
            if(k===0) {
              const torn=add(mix(a,b,.72),[-.025,j===1 ? -.496 : -.239,.013]);
              const lip=add(mix(a,b,.27),[.059,-.17,.008]);
              tri(edge,a,lip,b);
              tri(iron,lip,torn,b);
              tri(rust,lip,add(torn,[-.105,.081,.054]),torn);
            }
          }
          continue;
        }
        quad(vary(tint,.13),a,b,d,e);
        const under=p=>add(p,[0,-.039,0]);
        quad(vary(shade(wood,.57)),under(b),under(a),under(e),under(d));
        quad(seam,a,e,tile(j+.037,k+1,.025),tile(j+.037,k,.025));
        if(!memory && random()<.72) {
          const f=.15+random()*.59;
          const p=add(mix(a,b,f),[0,.004,0]);
          tri(shade(tint,random()<.5?.62:1.55),p,add(mix(a,b,f+.11),[0,.004,0]),
            add(mix(p,mix(e,d,f),random()*.78+.11),[0,.004,0]));
        }
      }
    }
    for (let k=0;k<4;k++)
      bar(edge,tile(0,k,-.044),tile(0,k+1,-.044),.081,.092);
    bar(dark,tile(0,1,-.2),[0,4.08,0],.085);
    for(let j=0;j<10;j++) {
      if (!memory && random()<.19) continue;
      const x=3.31*s*((j+.5)/5-1), z=3.31*c+.006;
      quad(edge,[x-.117,3.496,z],[x+.117,3.496,z],[x+.074,3.419,z],[x-.074,3.419,z]);
      tri(edge,[x-.074,3.419,z],[x+.074,3.419,z],[x,3.356,z]);
    }
  }
  frame();
  profile(8,[[0.001,4.89],[.648,4.89,dark],[.648,4.976,edge],[.468,5.007,gold],
    [.468,5.307,dark],[.708,5.307,wood],[.708,5.372,edge],[.421,5.456,seam],
    [.196,5.691,edge],[.086,5.898,iron],[.142,5.992,gold],[.07,6.089,gold],[0,6.534,iron]]);
  for(let i=0;i<8;i++) {
    frame(i*step);
    for(let j=0;j<3;j++)
      bar(edge,[-.19,5.04+j*.095,.449],[.19,5.04+j*.095,.449],.039,.036);
    bar(gold,[-.185,4.983,.449],[-.185,5.32,.449],.048);
    bar(seam,[-.71*s,5.378,.71*c],[-.421*s,5.465,.421*c],.021);
  }
  frame();
  profile(6,[[.018,4.16],[.018,3.483,iron],[.182,3.414,edge],[.135,3.386,gold],
    [.079,3.148,pick(0xf6c784,0x4f5650)],[0,3.052,dark]]);

  frame(-step,radial(2.026,.75,PI-step));
  for(const x of [-.695,.695]) {
    bar(iron,[x,0,.201],[x,.427,.152],.048);
    bar(iron,[x,0,-.184],[x,.428,-.184],.048);
    bar(edge,[x,.405,.232],[x,.405,-.232],.051);
    bar(iron,[x,.407,-.211],[x,.916,-.324],.055,.041,true);
  }
  for(let j=0;j<4;j++) {
    box(vary(wood),0,.454,j*.115-.172,1.705,.044,.103);
    if(j!==3 && (memory || j!==1))
      box(vary(wood),0,.607+j*.118,-.223-j*.025,1.705,.102,.041);
  }
  frame(.59,[.45,.75,.657]);
  for(const x of [-.203,.203]) {
    bar(patina(),[x,0,.224],[x,.84,-.283],.027);
    bar(edge,[x,0,-.202],[x,.449,.208],.027);
  }
  const seat=pick(0xa33d2d,0x844735);
  for(let j=0;j<4;j++)
    box(vary(seat),0,.449,.168-j*.108,.416,.026,.097);
  box(seat,0,.785,-.242,.438,.146,.027);
  bar(iron,[-.212,.086,-.135],[.212,.086,-.135],.021);
  if(memory) {
    for(const [a,x,z] of [[.55,.873,1.281],[-.44,-.846,1.054],[1.317,1.469,-.468]]) {
      frame(a,[x,.75,z]);
      bar(dark,[0,.097,0],[0,1.06,0],.025);
      for(let i=0;i<3;i++) bar(iron,[0,.16,0],radial(.26,0,i*2*PI/3),.019);
      for(let i=-2;i<=2;i++)
        bar(iron,[0,.939,0],[i*.126,1.257,.174],.021);
      box(dark,0,.939,0,.527,.031,.101);
      box(iron,0,1.253,.174,.527,.022,.018);
    }
  } else {
    for(let i=0;i<8;i++) {
      frame(i*step,radial(post*c,0,i*step));
      const x0= i%2===0 ? -.966 : .767;
      const y0= i%2===0 ? 2.88 : 1.667;
      for(let q=0;q<8;q++) {
        const x=x0+random()*.13, y=y0+(i%2===0 ? (x+1)*1.48 : .019);
        const z=.043+random()*.021, len=.063+random()**2*.49;
        const dx=(random()-.56)*.084;
        const t=vary(q%3===0 ? 0x847448 : 0x514a34,.37);
        quad(t,[x,y,-.009],[x+.032,y,-.009],[x+.047,y-.013,z],[x,y,z]);
        quad(t,[x,y,z],[x+.047,y-.013,z],[x+dx+.026,y-len*.41,z+.02],[x+dx,y-len*.4,z+.014]);
        tri(t,[x+dx,y-len*.4,z+.014],[x+dx+.026,y-len*.41,z+.02],[x+dx*.4,y-len,z+.013]);
      }
      frame(i*step);
      for(let j=0;j<9;j++) {
        const x=(random()-.5)*1.936,z=2.73+random()*.18;
        if(i===0) continue;
        const h=.048+random()*.14;
        for(let k=0;k<4;k++) {
          const u=x+random()*.13;
          tri(vary(0x83785c,.44),[u,-.006,z],[u+.026,-.006,z+.02],
            [u+random()*.158-.082,h*(1+random()),z+random()*.105]);
        }
      }
      for(let j=0;j<8;j++) {
        const x=(random()-.5)*1.97, z=1.67+random()*.81;
        const t=vary(0x8a795b,.48);
        const a=[x,.752,z], b=[x+.148,.753,z+.027], d=[x+.073,.754,z+.075];
        const p=[x+.056,.772+random()*.034,z+.029];
        tri(t,a,b,p); tri(shade(t,.64),b,d,p); tri(t,d,a,p);
      }
    }
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geo.computeVertexNormals();
  group.add(new THREE.Mesh(geo,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide})));
  return group;
}
