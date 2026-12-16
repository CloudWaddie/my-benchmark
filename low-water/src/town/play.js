import * as THREE from 'three';

export function build(memory = false) {
  const group = new THREE.Group();
  let seed = 101;
  const rand = () => (seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 4294967296;
  const V = (x,y,z) => new THREE.Vector3(x,y,z);
  const mix = (a,b,t) => a.clone().lerp(b,t);
  const sides = [-1,1], up = V(0,1,0), tau = Math.PI * 2;
  const red = memory ? 0xce4431 : 0x984835, yellow = memory ? 0xf4bd48 : 0xb08c55;
  const teal = memory ? 0x347879 : 0x416465, metal = memory ? 0xa2aaa2 : 0x6a716b;
  const iron = memory ? 0x475354 : 0x413d38, black = memory ? 0x333333 : 0x2c302e;
  const rust = () => [0x754530,0x59382e,0xa05431,0x483730,0xb96d40,0x746150][Math.floor(rand()*6)];
  const colors = new Map();
  const color = c => {
    if (c.isColor) return c;
    if (!colors.has(c)) colors.set(c,new THREE.Color(c));
    return colors.get(c);
  };
  const shade = (c,f) => color(c).clone().multiplyScalar(f);
  const positions = [], rgb = [];
  function finish(name,x,z,rot) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
    geo.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}));
    mesh.name = name;
    mesh.position.set(x,0,z);
    mesh.rotation.y = rot;
    group.add(mesh);
    positions.length = rgb.length = 0;
  }
  function tri(a,b,c,col) {
    const t = color(col);
    positions.push(a.x,a.y,a.z,b.x,b.y,b.z,c.x,c.y,c.z);
    for (let i=0;i<3;i++) rgb.push(t.r,t.g,t.b);
  }
  function quad(a,b,c,d,col) {
    tri(a,b,c,col);
    tri(a,c,d,col);
  }
  function flake(a,b,c,d,col,n=1) {
    const normal = V().crossVectors(b.clone().sub(a),d.clone().sub(a)).normalize();
    for (let i=0;i<n;i++) {
      const w = .06+rand()*.38, h = .08+rand()*.8;
      const u = rand()*(1-w), v = rand()*(1-h);
      const pt = (x,y) => mix(mix(a,b,u+w*x),mix(d,c,u+w*x),v+h*y).addScaledVector(normal,.0015+i*.0004);
      quad(pt(0,rand()*.4),pt(.85,0),pt(1,rand()*.65+.35),pt(.3,1),col || rust());
    }
  }
  function pipe(path,r,c,n=7,wear=0,cap=true) {
    let last, axis;
    path.forEach((p,k) => {
      const tangent = (path[k+1]||p).clone().sub(path[k-1]||p).normalize();
      if (!axis) axis = Math.abs(tangent.y)>.9 ? V(1,0,0) : up;
      const ortho = V().crossVectors(tangent,axis).normalize();
      axis = V().crossVectors(ortho,tangent);
      const ring = Array.from({length:n},(_,i) => p.clone().addScaledVector(axis,r*Math.cos(i*tau/n)).addScaledVector(ortho,r*Math.sin(i*tau/n)));
      for (let i=0;i<n;i++) {
        const j=(i+1)%n;
        if (last) {
          const worn = memory ? 0 : wear;
          const tint = rand()<worn*.22 ? rust() : c;
          quad(last[i],last[j],ring[j],ring[i],shade(tint,.84+.25*rand()));
          if (rand()<worn) flake(last[i],last[j],ring[j],ring[i]);
        }
        if (cap && i>0 && i<n-1) {
          if (!k) tri(ring[0],ring[i+1],ring[i],c);
          if (k===path.length-1) tri(ring[0],ring[i],ring[i+1],c);
        }
      }
      last=ring;
    });
  }
  const rod = (a,b,...args) => pipe([a,b],...args);
  function foot(x,z,w=.17) {
    const h = .065+rand()*.05;
    rod(V(x,-.09,z),V(x,h,z),w,memory?0xafa393:0x767166,7,.28);
    rod(V(x,h-.035,z),V(x,h+.045,z),w*.54,iron,6);
    if (memory) return;
    for (let i=0;i<14;i++) {
      const t=rand()*tau, p=V(x+Math.cos(t)*w*.89,h*.35,z+Math.sin(t)*w*.89);
      const q=p.clone().add(V(.02,0,rand()*.035-.02));
      tri(p,q,p.clone().add(V(-rand()*.18,.045+rand()*.22,rand()*.07)),rand()>.5?0x897a51:0x544e37);
    }
  }
  function linkChain(a,b) {
    const count=Math.round(a.distanceTo(b)/.064);
    const axis = V().crossVectors(b.clone().sub(a),V(0,0,1)).normalize();
    for(let i=0;i<count;i++) {
      const center = mix(a,b,(i+.5)/count), tip = b.clone().sub(a).multiplyScalar(.615/count);
      const width = axis.clone().multiplyScalar(.0215).applyAxisAngle(b.clone().sub(a).normalize(),(i%2?-.87:.7)+.24*Math.sin(i*.42));
      const ring = s => [tip,width,tip.clone().negate(),width.clone().negate()].map(v=>center.clone().addScaledVector(v,s));
      const outer=ring(1),inner=ring(.49);
      const tint=memory?metal:(rand()<.26?rust():iron);
      for(let j=0;j<4;j++) quad(outer[j],outer[(j+1)%4],inner[(j+1)%4],inner[j],shade(tint,j<2?1.2:.8));
    }
  }
  const beam = x=>V(x,2.94,0);
  rod(beam(-2.04),beam(2.04),.078,yellow,10,.93);
  for (const s of sides) {
    const top = beam(s*1.81);
    for (const d of sides) {
      const bot=V(s*2.1,0,d*1.17);
      foot(bot.x,bot.z);
      const at=t=>mix(bot,top,t);
      pipe([bot,at(.09),at(.33),at(.74),top],.064,teal,8,.75,false);
      rod(at(.88),top,.078,red,7,.7,false);
      rod(at(.29),at(.321),.072,iron,7,.27,false);
    }
    rod(beam(s*1.69),beam(s*1.94),.108,red,8,.48);
    rod(beam(s*2.034),beam(s*2.07),.088,iron);
    rod(V(s*2.012,.9,-.84),V(s*2.012,.9,.84),.039,yellow,6,.74);
    for (const d of sides) {
      const x=s*1.87+d*.041;
      tri(V(x,2.925,0),V(x,2.47,-.189),V(x,2.47,.189),shade(red,.78));
      rod(V(x,2.60,0),V(x+d*.02,2.60,0),.034,iron,6);
    }
  }
  function plank(f,x,y,z,w,h,depth,c) {
    const pt=(i,j,k)=>f(x+i*w/2,y+j*h/2,z+k*depth/2);
    for(const s of sides) {
      quad(pt(s,-1,-s),pt(s,1,-s),pt(s,1,s),pt(s,-1,s),shade(c,.72));
      quad(pt(-s,s,-1),pt(-s,s,1),pt(s,s,1),pt(s,s,-1),shade(c,s>0?1:.56));
      quad(pt(-s,-1,s),pt(s,-1,s),pt(s,1,s),pt(-s,1,s),shade(c,.87));
    }
  }
  for (const s of sides) {
    const x=s*.785, lost=!memory&&s===1;
    const angle=memory?0:-1.134;
    const local = (u,v,w) => V(x+(memory?0:-.205)+u*Math.cos(angle)-v*Math.sin(angle), (memory?.585:.306)+v*Math.cos(angle)+u*Math.sin(angle),w);
    for(const d of sides) {
      const pivot=x+d*.325;
      rod(beam(pivot-.047),beam(pivot+.047),.096,iron,8,.65);
      rod(V(pivot-.064,2.806,0),V(pivot+.064,2.806,0),.041,metal,6);
      plank(V,pivot,2.84,0,.058,.123,.073,iron);
      const start = V(pivot,2.797,0);
      if (lost) linkChain(start,V(pivot,d<0?1.78:2.49,0));
      else {
        const end = memory?local(d*.29,.265,0):V(pivot,.838,0);
        if(!memory && d>0) {
          linkChain(start,V(pivot,1.956,0));
          linkChain(local(d*.295,.01,0),V(x+.201,.017,.24));
        } else {
          linkChain(start,end);
          for(const j of sides) rod(end,local(d*.285,0,j*.095),.013,iron,5);
        }
        plank(local,d*.279,-.033,0,.064,.035,.277,iron);
        for(const j of sides) rod(local(d*.28,.015,j*.092),local(d*.28,.037,j*.092),.018,metal,6);
      }
    }
    if (!lost) {
      for(let i=-1;i<2;i++){
        const z=.094*i,w=memory?.648:.613+rand()*.065;
        plank(local,0,0,z,w,.049,.088,memory?0xa75a32:0x685445);
        if(!memory) flake(local(-w/2,.0245,z-.04),local(-w/2,.0245,z+.04),local(w/2,.0245,z+.04),local(w/2,.0245,z-.04),0x92796a,6);
      }
    }
  }
  finish('Swings',-4.01,-.82,-.075);

  const bed = [[0,2.49],[.32,2.49],[.54,2.46],[.76,2.38],[1.02,2.22],[1.47,1.88],[2.15,1.36],[2.84,.83],[3.19,.575],[3.43,.452],[3.67,.382],[3.91,.353],[4.39,.345],[4.465,.318],[4.49,.267]];
  const lip = i => [.26,.264,.255,.234,.217,.212,.21,.201,.187,.175,.166,.154,.126,.094,.054][i];
  const at = (x,i,dy=0) => V(x,bed[i][1]+dy,bed[i][0]);
  const steel = memory?0xc0c6bd:0x8a8981;
  const ribs=[-.4,-.368,-.27,-.245,-.095,.059,.23,.301,.374,.4];
  for(let i=1;i<bed.length;i++){
    for(let j=1;j<ribs.length;j++) {
      const a=ribs[j-1], b=ribs[j], tint=[0,.55,.88,1.05,.96,1.04,.99,1.11,.84,.6][j];
      const pts=[at(a,i-1),at(a,i),at(b,i),at(b,i-1)];
      quad(...pts,shade(steel,tint*(.92+rand()*.12)));
      if (!memory && (rand()<.39 || j===1||j===9)) flake(...pts,j===1||j===9?rust():shade(steel,.52+.75*rand()),2);
    }
    quad(at(-.4,i-1,-.041),at(.4,i-1,-.041),at(.4,i,-.041),at(-.4,i,-.041),shade(metal,.56));
  }
  for(const i of [0,bed.length-1]) quad(at(-.4,i),at(.4,i),at(.4,i,-.041),at(-.4,i,-.041),iron);
  for (const s of sides) {
    const edge = (i,inner,top) => at(s*(inner?.395:.45),i,top?lip(i):-.065);
    for(let i=1;i<bed.length;i++){
      for (const inner of [true,false]) {
        const face = [edge(i-1,inner,false),edge(i-1,inner,true),edge(i,inner,true),edge(i,inner,false)];
        if (inner===(s===1)) face.reverse();
        quad(...face,shade(red,(inner?.83:1)*(.86+.21*rand())));
        if (!memory) {
          flake(...face,null,4);
          flake(...face,0xc27759);
        }
      }
      for(const top of [true,false]) quad(edge(i-1,false,top),edge(i-1,true,top),edge(i,true,top),edge(i,false,top),shade(red,top?1.18:.6));
    }
    for(const i of [0,bed.length-1]) quad(edge(i,false,false),edge(i,false,true),edge(i,true,true),edge(i,true,false),red);
    pipe(bed.map((_,i)=>at(s*.426,i,lip(i))),.026,red,6,.53);
    for(const i of [0,3,6,9,12]) rod(at(.446*s,i,.04),at(.465*s,i,.04),.022,iron,6);
    const ladder = y=>V(s*.417,y,.035+(y-2.49)*.44);
    const post = V(s*.417,0,.63);
    foot(post.x,post.z);
    foot(ladder(0).x,ladder(0).z);
    pipe([post,V(post.x,1.23,.63),V(post.x,2.46,.63)],.047,teal,7,.71);
    pipe([ladder(0),ladder(1.13),ladder(2.49),V(post.x,3.105,.15),V(post.x,3.218,.208),V(post.x,3.27,.305),V(post.x,3.27,.515),V(post.x,3.23,.6),V(post.x,3.13,.661),V(post.x,2.4,.741)],.041,yellow,7,.62);
    rod(ladder(.31),V(post.x,1.66,.63),.022,teal,6,.52);
    rod(V(post.x,2.88,.108),V(post.x,2.88,.69),.021,yellow,6,.49);
    rod(V(post.x,1.03,.63),at(post.x,6,-.045),.036,teal,6,.63);
    rod(V(post.x,.04,3.8),V(post.x,.326,3.8),.04,teal,6,.51);
    foot(post.x,3.8,.136);
    for (const z of [.629,.023]) plank(V,post.x,2.436,z,.128,.109,.136,iron);
  }
  for (let i=1;i<=8;i++) {
    const y=i*.31,z=.035+(y-2.49)*.44;
    if(!memory&&i===3) {
      rod(V(-.43,y,z),V(-.248,y-.069,z),.029,iron,7);
      continue;
    }
    rod(V(-.436,y,z),V(.436,y,z),.03,metal,7,.88);
    plank(V,0,y+.018,z,.726,.03,.091,memory?0x646963:0x50473e);
  }
  rod(V(-.417,1.024,.63),V(.417,1.024,.63),.034,teal,6,.45);
  for (const i of [2,6,11]) rod(at(-.427,i,-.071),at(.427,i,-.071),.036,iron,7);
  finish('Slide',3.425,-1.49,.334);

  const cream=memory?0xe8d7a6:0xb6a183;
  foot(0,0,.237);
  rod(V(0,.094,0),V(0,.148,0),.185,iron,10);
  const coil=Array.from({length:63},(_,i)=>{
    const a=i*tau/12;
    return V(.109*Math.cos(a),.139+i*.0067,.109*Math.sin(a));
  });
  pipe(coil,.024,teal,5,.18);
  rod(V(0,.559,0),V(0,.607,0),.143,iron,9);
  function panel(coords,z,depth,c,wear=0) {
    const polygon=coords.map(([x,y])=>new THREE.Vector2(x,y));
    const pt=(i,s)=>V(...coords[i],z+s*depth*.5);
    for(const ids of THREE.ShapeUtils.triangulateShape(polygon,[])) {
      for(const s of sides) tri(...ids.map(i=>pt(i,s)),shade(c,.966+rand()*.064));
    }
    for(let i=0;i<coords.length;i++) {
      const j=(i+1)%coords.length;
      const face=[pt(i,-1),pt(j,-1),pt(j,1),pt(i,1)];
      quad(...face,shade(c,.64+rand()*.35));
      if(!memory&&rand()<wear) flake(...face);
    }
  }
  const pony = [[-.45,.93],[-.38,.971],[-.24,.94],[-.106,.879],[.093,.87],[.199,.918],[.265,1.096],[.392,1.222],[.473,1.242],[.495,1.335],[.538,1.301],[.553,1.203],[.621,1.16],[.764,1.002],[.747,.931],[.674,.91],[.535,.979],[.467,.974],[.425,.823],[.567,.801],[.68,.639],[.589,.586],[.49,.71],[.385,.701],[.25,.62],[.14,.588],[-.22,.584],[-.398,.654],[-.516,.556],[-.693,.549],[-.684,.645],[-.561,.653],[-.466,.792],[-.49,.868]];
  panel(pony,0,.153,yellow,.86);
  panel([[-.42,.942],[-.512,.966],[-.604,.925],[-.713,.768],[-.766,.747],[-.682,.706],[-.599,.722],[-.538,.81],[-.455,.834]],0,.125,red,.65);
  plank(V,-.056,.917,0,.492,.07,.318,red);
  for(const s of sides) {
    const sidePanel=(coords,c)=>panel(coords,s*.082,.014,c);
    sidePanel([[.204,.944],[.196,1.059],[.224,1.043],[.225,1.15],[.258,1.136],[.279,1.21],[.308,1.19],[.372,1.26],[.473,1.24],[.349,1.132],[.308,1.034],[.318,.974]],red);
    sidePanel([[.444,1.224],[.472,1.24],[.581,.962],[.545,.971]],teal);
    sidePanel([[.694,1.084],[.719,1.052],[.647,.918],[.616,.936]],red);
    sidePanel([[-.248,.91],[.161,.908],[.121,.757],[.051,.694],[-.098,.69],[-.193,.744]],teal);
    sidePanel([[.616,.729],[.684,.639],[.589,.584],[.536,.65]],iron);
    sidePanel([[-.62,.553],[-.695,.546],[-.687,.65],[-.602,.651]],iron);
    const disk = (x,y,r,c,z=.076)=>rod(V(x,y,s*z),V(x,y,s*(z+.009)),r,c,7);
    disk(.557,1.128,.026,black);
    disk(.715,.998,.012,iron);
    disk(.535,1.01,.026,cream,.089);
    disk(-.033,.804,.057,cream,.089);
    disk(-.033,.804,.021,iron,.098);
    disk(-.38,.78,.024,iron);
    if (!memory) for(const [x,y,w,h] of [[-.429,.798,.15,.12],[-.211,.635,.319,.19],[.215,.7,.154,.222],[.367,1.028,.149,.127]]) {
      const p = (u,v)=>V(x+u*w,y+v*h,s*.091);
      flake(p(0,0),p(0,1),p(1,1),p(1,0),0x80684b,5);
    }
  }
  for (const [x,y] of [[.347,1.078],[.259,.624]]) {
    rod(V(x,y,-.272),V(x,y,.272),.022,iron,7);
    for(const s of sides) rod(V(x,y,s*.153),V(x,y,s*.277),.034,black,7);
  }
  finish('Pony',-.218,1.318,-.405);
  return group;
}
