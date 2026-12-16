import * as THREE from 'three';

export function build(memory = false) {
  const group = new THREE.Group();
  const positions = [], colors = [];
  let seed = 9713;
  const random = () => ((seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296);
  const pick = a => a[Math.floor(random() * a.length)];
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const add = (p, x, y, z) => V(p.x + x, p.y + y, p.z + z);
  const mix = (a, b, t) => a.clone().lerp(b, t);
  const avg = points => points.reduce((a, b) => a.add(b), V(0, 0, 0)).divideScalar(points.length);
  const X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1);
  const tint = (color, k) => new THREE.Color(color).multiplyScalar(k);
  function face(points, color, inside) {
    const [a, b, c] = points;
    const reverse = inside && b.clone().sub(a).cross(c.clone().sub(a)).dot(a.clone().sub(inside)) < 0;
    const rgb = new THREE.Color(color);
    for (let i = 2; i < points.length; i++) {
      const j = reverse ? i : i - 1;
      for (const p of [a, points[j], points[2 * i - 1 - j]]) {
        positions.push(p.x, p.y, p.z);
        colors.push(rgb.r, rgb.g, rgb.b);
      }
    }
  }
  function loft(rings, color, caps = true, shades = []) {
    for (let i = 1; i < rings.length; i++) {
      const a = rings[i - 1], b = rings[i], center = avg([...a, ...b]);
      for (let j = 0; j < a.length; j++) {
        const k = (j + 1) % a.length;
        face([a[j], a[k], b[k], b[j]], tint(color, shades[j] ?? 1), center);
      }
    }
    if (caps) {
      face(rings[0], tint(color, .73), avg(rings[1]));
      face(rings.at(-1), tint(color, .85), avg(rings.at(-2)));
    }
  }
  function tube(path, r, color, n = 6, up = Y) {
    let last = up;
    const rings = path.map((p, i) => {
      const d = path[Math.min(i + 1, path.length - 1)].clone().sub(path[Math.max(0, i - 1)]).normalize();
      const u = d.clone().cross(Math.abs(d.dot(last)) > .98 ? X : last).normalize();
      const v = last = u.clone().cross(d);
      const radius = Array.isArray(r) ? r[i] : r;
      return Array.from({ length: n }, (_, j) => {
        const t = j * Math.PI * 2 / n;
        return p.clone().addScaledVector(u, radius * Math.cos(t)).addScaledVector(v, radius * Math.sin(t));
      });
    });
    loft(rings, color);
  }
  const rect = (x, y, z, h, w) => [V(x, y-h/2, z-w/2), V(x, y-h/2, z+w/2),
    V(x, y+h/2, z+w/2), V(x, y+h/2, z-w/2)];
  function box(x, y, z, l, h, w, col) {
    loft([rect(x-l/2,y,z,h,w),rect(x+l/2,y,z,h,w)], col, true, [.57, .87, 1, .88]);
  }
  const wood = memory ? [0x995735,0xaa693f,0xb07a49,0x915638] : [0x66574a,0x7a6b59,0x70655a,0x60564b];
  const bone = memory ? 0xe4cda0 : 0xa29a7e;
  const oak = memory ? 0x7a4528 : 0x48403b;
  const tar = memory ? 0x342929 : 0x2c2c28;
  const red = memory ? 0xb53823 : 0x844537;
  const metal = memory ? 0xafa891 : 0x885334;
  const cord = memory ? 0xd5b77a : 0x958461;
  const hull = memory ? [0x302e2a,0x412f27,0x6c2b1d,0x972b18,0xb3331e,0xbd3b23,0xb0321d]
                      : [0x313432,0x454542,0x53433b,0x674538,0x784236,0x874637,0x804033];
  const stations = [
    [-1.91,.432],[-1.72,.498],[-1.43,.573],[-1.12,.631],[-.79,.676],[-.45,.699],
    [-.10,.703],[.25,.688],[.58,.644],[.91,.571],[1.21,.465],[1.48,.328],[1.70,.185],[1.92,.016]
  ];
  const flare = [.022,.353,.596,.762,.869,.932,.975,1];
  const rise = [0,.042,.124,.25,.411,.599,.798,1];
  function hullPoint(i, j, s, dz = 0, dy = 0) {
    const [x,w] = stations[i];
    const t = x / 1.92;
    const bottom = .071 + (t < 0 ? .135 : .205) * t ** 4;
    const top = .681 + (t < 0 ? .101 : .204) * t * t;
    return V(x - t ** 5 * (t < 0 ? .148 : .347) * (1 - rise[j]),
      bottom + (top - bottom) * rise[j] + dy, s * (flare[j] * w + dz));
  }
  const ribs = [1,2,3,5,7,9,10,11];
  for (const s of [-1,1]) {
    for (let j = 0; j < 7; j++) {
      const section = i => {
        const p = hullPoint(i,j,s,.011,-.006);
        const q = hullPoint(i,j+1,s);
        const inset = -.024 * s * Math.min(1, (j+1)/3, i===13 ? .5 : 1);
        const dy = .022 * Math.max(.18, 1-j/5);
        return [p,q,add(q,0,dy,inset),add(p,0,dy,inset)];
      };
      const broken = i => !memory && ((s === 1 && (j === 5 && i === 4 || j === 4 && (i === 4 || i === 5)))
        || (s === -1 && i === 9 && j === 6));
      for (let i = 0; i < stations.length-1; i++) {
        if (broken(i)) continue;
        const a = section(i), b = section(i+1);
        const cut = (end,other) => {
          const t = random()*.45-.26, u = random()*.48-.29;
          for (let k = 0; k < 4; k++) end[k].lerp(other[k], k===0 || k===3 ? t : u);
          face(end, pick(wood),avg(other));
          const p = mix(end[0],end[1],.5);
          face([end[0],mix(p,avg(other),-.28),p],bone);
        };
        if (broken(i-1)) cut(a,b);
        if (broken(i+1)) cut(b,a);
        const center = avg([...a,...b]);
        const col = !memory && random() < .075 ? pick(wood) : hull[j];
        face([a[0],b[0],b[1],a[1]], tint(col,.83 + random()*.3), center);
        face([a[1],b[1],b[2],a[2]],oak,center);
        face([a[2],b[2],b[3],a[3]],tint(pick(wood), .44+j*.066), center);
        face([a[3],b[3],b[0],a[0]],tar,center);
        const surf = (t,u) => add(mix(mix(a[0],b[0],t),mix(a[1],b[1],t),u),0,-.0014,s*.0021);
        if (j===6) face([surf(0,.53),surf(1,.53),surf(1,.713),surf(0,.713)],tint(bone,.83+random()*.17),center);
        if (j>0) {
          const n = memory ? 1 : 6;
          for (let k = 0; k < n; k++) {
            const t = random()*.62, u = random()*.83+.05;
            const h = random()*(memory?.034:.105), l = .08 + random()*.29;
            const p = (x,y) => add(surf(x,y),0,0,.001*s);
            face([p(t,u),p(t+l,u+h*.3),p(t+l*.46,u+h)], memory ? tint(col,1.23) : pick([tar,...wood,bone]),center);
          }
          if (!memory && j >= 2) {
            const peeled = pick([0x6c6154,0x65594d,0x8d775e,0x9c8a73]);
            const chip = (x,y) => add(surf(x,y),0,-.0005,.0017*s);
            let x = 0, h = .03;
            for(let k=1;k<=5;k++) {
              const next = k*.2;
              const height = k===5 ? .03 : .038 + random()**3*.32;
              face([chip(x,.01),chip(next,.01),chip(next,height),chip(x,h)],peeled,center);
              x = next;
              h = height;
            }
            const inner = (t,u) => add(mix(mix(a[3],b[3],t),mix(a[2],b[2],t),u),0,.001,-s*.002);
            for(let k=0;k<3;k++) {
              const t = .08 + random()*.44, u = .1 + random()*.75;
              face([inner(t,u),inner(t+.36,u+.012),inner(t+.16,u+random()*.049)],pick([oak,tar,...wood]),center);
            }
          }
          if (ribs.includes(i)) {
            const p = surf(.012,.34);
            face([add(p,-.008,-.005,0),add(p,.009,-.005,0),add(p,0,.011,0)],tar,center);
          }
        }
      }
    }
    for (const i of ribs) {
      const rings = [];
      for (let j=1; j<=7; j++) {
        const p = hullPoint(i,j,s,-.023,.016 - j*.002);
        const q = add(p,0,.035*Math.max(0,1-j/6),-s*.038*Math.min(1,j/3));
        rings.push([add(p,-.023,0,0),add(p,.023,0,0),add(q,.023,0,0),add(q,-.023,0,0)]);
      }
      loft(rings,tint(pick(wood),.78),true,[.5,.78,1,.78]);
    }
    const rail = stations.map((_,i) => {
      const p = hullPoint(i,7,s,-.01,.018);
      return rect(p.x,p.y,p.z,.052,.071);
    });
    if (!memory && s<0) {
      loft(rail.slice(0,10),oak);
      loft(rail.slice(10),oak);
    } else loft(rail,oak,true,[.65,.83,1.23,.86]);
    for (let i=0;i<13;i++) {
      if (!memory && s<0 && i===9) continue;
      const a = rail[i], b = rail[i+1];
      const p = (t,u) => add(mix(mix(a[2],a[3],u),mix(b[2],b[3],u),t),0,.001,0);
      face([p(.03,.4),p(.83,.27),p(.53,.48)],pick(wood));
    }
  }
  for (let j=0;j<7;j++) {
    const ring = k => {
      const a=hullPoint(0,k,-1), b=hullPoint(0,k,1);
      return [a,b,add(b,.039,0,0),add(a,.039,0,0)];
    };
    loft([ring(j),ring(j+1)],tint(j===6 ? red : pick(wood),.82),true,[1,.9,.82,.8]);
  }
  box(-1.895,.796,0,.079,.06,.905,oak);
  const keel = stations.map((_,i) => {
    const p = hullPoint(i,0,1);
    return rect(p.x,p.y-.027,0,.086,.073);
  });
  loft(keel,tar);
  const stem = rise.map((_,j) => {
    const p = hullPoint(13,j,1);
    return [V(p.x-.048,p.y,-.044),V(p.x+.044,p.y,-.032),V(p.x+.044,p.y,.032),V(p.x-.048,p.y,.044)];
  });
  stem.push(stem.at(-1).map(p=>add(p,.023,.082,0)));
  loft(stem,oak,true,[1,.65,1,.75]);
  function marks(x,y,z,l,w,n) {
    for(let i=0;i<n;i++) {
      const a=x+l*(random()*.59-.47), b=z+w*(random()-.5)*.89;
      const c=memory?oak:pick([bone,tar,oak]);
      face([V(a,y,b),V(a+l*(.07+.24*random()),y,b),V(a+l*.05,y,b+.001+.008*random())],c);
    }
  }
  for (let k=-3;k<=3;k++) {
    const half = 1.535 - .048*k*k, z=k*.103;
    const y = .222 + .003*random();
    box(-.07,y,z,2*half,.029,.098,tint(pick(wood),.58));
    marks(-.07,y+.016,z,2*half,.095,6);
  }
  for (const [x,w,y] of [[-1.28,1.073,.571],[-.20,1.285,.543],[.86,1.044,.577]]) {
    for (const s of [-1,1]) {
      box(x,y-.043,s*(w/2-.048),.334,.061,.088,oak);
      const p = V(x,y,s*(w/2-.061));
      tube([add(p,0,.017,0),add(p,0,.024,0)],.012,metal,5);
    }
    box(x,y,0,.276,.041,w,pick(wood));
    for(let i=0;i<10;i++) {
      const a=x+(random()-.5)*.246, b=(random()-.62)*w*.7;
      face([V(a,y+.021,b),V(a+.006,y+.021,b+.04),V(a,y+.021,b+w*.23)],memory?oak:pick([oak,bone]));
    }
  }
  for (let i=0;i<5;i++) {
    const section = t => {
      const width=.359*(1-t)+.012*t;
      return rect(1.35+t*.53,.811+t*.092,0,.033,width*2);
    };
    loft([section(i*.2),section(i*.2+.193)],pick(wood));
  }
  box(1.61,.89,0,.05,.072,.052,metal);
  box(1.61,.934,0,.195,.027,.041,metal);
  for (const s of [-1,1]) {
    const z=s*.662;
    box(.41,.737,z,.125,.027,.071,metal);
    tube([V(.41,.739,z),V(.41,.802,z)],.014,metal);
    tube([V(.355,.853,z),V(.359,.807,z),V(.41,.787,z),V(.46,.807,z),V(.465,.853,z)],.011,metal,5);
  }
  function oar(a,b,broken) {
    const d=b.clone().sub(a).normalize(), w=d.clone().cross(Y).normalize();
    const p=(t,z=0,y=0)=>mix(a,b,t).addScaledVector(w,z).addScaledVector(Y,y);
    tube([a,p(.065),p(.087),p(.63),p(broken?.753:.93)],[.019,.019,.028,.026,.014],pick(wood),8);
    tube([p(.316),p(.391)],.03,tar,7);
    tube([p(.312),p(.324)],.034,metal,7);
    if (broken) {
      face([p(.749,-.015),p(.749,.016),p(.808,.009)],bone);
      return;
    }
    const blade=(t,l,h)=>[p(t,-l),p(t,-l*.91,h*.49),p(t,0,h),p(t,l*.91,h*.49),p(t,l),p(t,0,-h*.6)];
    loft([blade(.692,.033,.024),blade(.81,.082,.019),blade(.953,.091,.013)],pick(wood));
    loft([blade(.953,.091,.013),blade(.986,.088,.013),blade(1,.065,.012)],red,false);
    face(blade(1,.065,.012),oak);
    face([p(.819,.022,.021),p(.945,.055,.014),p(.84,.033,.022)],bone);
  }
  oar(V(-1.58,.614,-.281),V(1.232,.604,-.345),false);
  oar(V(1.312,.621,.272),V(-1.65,.597,.351),!memory);
  const rope = [V(1.68,.921,0),V(1.62,.922,.048),V(1.55,.906,0),V(1.61,.914,-.043),
    V(1.66,.923,0),V(1.58,.917,.089),V(1.445,.894,.282),V(1.432,.84,.386),
    V(1.415,.59,.456), V(1.387,.405,.469)];
  if(memory) rope.push(V(1.336,.183,.439),V(1.21,.037,.433),V(.91,.02,.514),V(.65,.02,.599));
  tube(rope,.017,cord,6);
  if(!memory) for (let i=0;i<6;i++) {
    const p = rope.at(-1);
    tube([add(p,random()*.02-.01,.022,0),add(p,random()*.07-.047,-random()*.13,.04*random())],.004,cord,3);
  }
  const coil=[];
  for (let i=0;i<=50;i++) {
    const t=i*.53;
    coil.push(V(-1.61+(.109+.012*Math.sin(t*1.2))*Math.cos(t),.313+.0018*i+.01*Math.sin(t*1.17),.19*Math.sin(t)));
  }
  tube(coil,.016,cord,5);
  box(-1.605,.273,0,.321,.047,.677,oak);
  const tin = memory ? 0x3e5a51 : 0x3b4941;
  box(-.737,.314,.132,.384,.153,.211,tin);
  box(-.737,.399,.132,.4,.042,.227,tint(tin,1.35));
  box(-.737,.387,.251,.057,.064,.01,metal);
  tube([V(-.82,.419,.132),V(-.81,.46,.132),V(-.66,.46,.132),V(-.65,.419,.132)],.012,oak,5);
  const line=[V(-.876,.423,.128),V(-.932,.419,.201),V(-.971,.313,.247),V(-.95,.245,.33),
    V(-.815,.245,.317),V(-.608,.244,.35),V(-.47,.246,.239),V(-.423,.243,.11)];
  tube(line,.004,cord,3);
  for(let i=3;i<7;i++) {
    const p = t=>mix(line[i],line[i+1],t);
    tube([p(.21),p(.33),p(.52),p(.65)],[.011,.023,.023,.011],i%2?red:bone,5);
  }
  if (memory) {
    const ring=(y,r)=>Array.from({length:14},(_,i)=>V(.359+r*Math.cos(i*Math.PI/7),y,-.077+r*Math.sin(i*Math.PI/7)));
    loft([ring(.239,.101),ring(.477,.135)],0x789496,false);
    loft([ring(.477,.135),ring(.477,.127),ring(.25,.095)],0x405256,false);
    face(ring(.25,.095),0x28373a);
    loft([ring(.466,.139),ring(.482,.139)],bone,false);
    tube(Array.from({length:11},(_,i)=>V(.359+.138*Math.cos(i*Math.PI/10),.448+.11*Math.sin(i*Math.PI/10),-.077+.101*Math.sin(i*Math.PI/10))),.005,metal,4);
    const yellow=0xffba29;
    const vestPoint=(x,y,z)=>V(-.2+x,y+.569,z+.032);
    for (const side of [-1,1]) {
      const panel=(z,width,y,offset=.097) => {
        const x=side*offset;
        return [[-width,0],[-width,.037],[-width*.74,.059],[0,.071],[width*.79,.059],[width,.037],[width,0]]
          .map(([a,b])=>vestPoint(x+a,y+b,z));
      };
      loft([panel(-.248,.052,.027,.128),panel(-.169,.079,.016,.11),panel(-.084,.085,.008),
        panel(.177,.088,.003),panel(.237,.075,-.004)],yellow,true,[.8,1,1.1,1.03,.91,.78,.6]);
      box(-.2+.097*side,.643,-.021,.06,.009,.068,0xffedbb);
    }
    tube([vestPoint(-.146,.062,-.18),vestPoint(-.097,.072,-.261),vestPoint(0,.077,-.285),
      vestPoint(.097,.072,-.261),vestPoint(.146,.062,-.18)],.047,0xf2a61f,7);
    for(const z of [.035,.156]) {
      const belt = x=>[vestPoint(x,.077,z),vestPoint(x,.077,z+.032),vestPoint(x,.068,z+.032),vestPoint(x,.068,z)];
      loft([belt(-.183),belt(.183)],tar);
      box(-.194,.651,z+.048,.048,.014,.044,0x493e31);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geo.rotateX(memory?.024:.246);
  geo.rotateZ(memory?0:-.033);
  geo.rotateY(memory?0:.057);
  geo.computeBoundingBox();
  const center = geo.boundingBox.getCenter(new THREE.Vector3());
  geo.translate(-center.x,-geo.boundingBox.min.y-.008,-center.z);
  geo.computeVertexNormals();
  group.add(new THREE.Mesh(geo,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide})));
  return group;
}
