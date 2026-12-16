import * as THREE from 'three';

export function build(memory = false) {
  let seed = 4191999;
  const rand = () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296;
  const noise = n => (rand() * 2 - 1) * n;
  const { sin, cos, PI } = Math;
  const v = (x, y, z) => new THREE.Vector3(x, y, z);
  const polar = (a, r, y = 0) => v(sin(a) * r, y, cos(a) * r);
  const shift = (p, x, y, z) => p.clone().add(v(x,y,z));
  const mix = (a,b,t) => a.clone().lerp(b,t);
  const color = hex => new THREE.Color(hex);
  const shade = (c,s) => c.clone().multiplyScalar(s);
  const wood = color(memory ? 0x6a543e : 0x584f47);
  const sap = color(memory ? 0xc8884e : 0xb69876);
  const shadow = color(0x211d1b);
  const positions = [], colors = [];
  function tri(a,b,c,col,bcol = col,ccol = col) {
    positions.push(a.x,a.y,a.z,b.x,b.y,b.z,c.x,c.y,c.z);
    colors.push(col.r,col.g,col.b,bcol.r,bcol.g,bcol.b,ccol.r,ccol.g,ccol.b);
  }
  function quad(a,b,c,d,col,end = col) {
    tri(a,b,c,col,col,end);
    tri(a,c,d,col,end,end);
  }
  function tube(path, radii, sides, paint = wood, variation = 0.29) {
    let axis = v(0,0,1), ring;
    const grain = Array.from({length:sides}, () => 1 + noise(variation));
    path.forEach((p,i) => {
      const tangent = path[Math.min(path.length-1,i+1)].clone().sub(path[Math.max(0,i-1)]).normalize();
      if (Math.abs(axis.dot(tangent)) > 0.98) axis = v(1,0,0);
      const normal = tangent.clone().cross(axis).normalize();
      axis = normal.clone().cross(tangent).normalize();
      const next = grain.map((_,j) => {
        const a = 2*PI*j/sides + i*.09;
        const r = radii[i]*(1 + noise(.09));
        return p.clone().addScaledVector(axis,cos(a)*r).addScaledVector(normal,sin(a)*r);
      });
      if (i) {
        for (let j=0; j<sides; j++) {
          const k = (j+1)%sides;
          const tint = shade(paint,grain[j]*(1+noise(.09)));
          quad(ring[j],ring[k],next[k],next[j],shade(tint,i===1?.63:.94),tint);
        }
      }
      ring = next;
    });
    if (radii.at(-1) > .05) {
      for (let j=2; j<sides; j++) tri(ring[0],ring[j-1],ring[j],sap);
    }
  }

  const trunk = [
    [0,-.28,0,1.18,.63,-.26],[-.02,.18,0,1.03,.69,-.26],
    [-.04,.58,.02,.95,.72,-.32],[-.08,1.04,.01,.9,.69,-.35],
    [-.1,1.63,0,.88,.44,-.3],[-.03,1.94,-.02,.84,.24,-.18],
    [.04,2.22,-.04,.86,0,-.15],[.1,2.49,-.09,.91,0,-.12],
    [.15,2.95,-.16,.72,0,-.06],[.17,3.29,-.16,.27,0,-.06]
  ];
  const count = 24;
  const ridges = Array.from({length:count},(_,j) => (j%2 ? -.055 : .065)+noise(.065));
  const rings = trunk.map(([x,y,z,r,gap,angle],i) =>
    Array.from({length:count+1},(_,j) => {
      const a = angle+gap+(2*PI-2*gap)*j/count;
      const d = ridges[j%count]*(i < 3 ? 1.55 : 1);
      return polar(a,r+d+noise(.018),y).add(v(x,0,z));
    })
  );
  for (let i=6; i<rings.length; i++) rings[i][count] = rings[i][0];
  for (let j=0; j<count; j++) {
    const grain = shade(wood,1+noise(.31));
    const dark = mix(grain,color(memory ? 0x53522f : 0x383633),.55);
    for (let i=1; i<rings.length; i++) {
      const p = rings[i-1], q = rings[i];
      const tones = [.27,.54,.78,.95,1.07,1,.91,.81,.65,.48];
      const coat = i < 3 ? dark : grain;
      quad(p[j],p[j+1],q[j+1],q[j],shade(coat,tones[i-1]),shade(coat,tones[i]));
      const point = (u,t) => {
        const r = t<u ? mix(p[j],mix(p[j+1],q[j+1],t/u),u) : mix(p[j],mix(q[j],q[j+1],u/t),t);
        const center = v(trunk[i][0],r.y,trunk[i][2]);
        return r.addScaledVector(r.clone().sub(center),.009);
      };
      if (i>1 && i<8) {
        const u = .13+rand()*.62;
        tri(point(u,.02),point(u+.04,.51),point(u+.15,.89),shade(grain,.3+noise(.14)));
        tri(point(.83,.32),point(.92,.21),point(.95,.98),shade(coat,1.45));
      }
      if (j===1 && i===4) {
        for (const x of [.18,.57]) {
          const cut = (u,t) => shift(point(u,t),.003,0,.012);
          const heel = cut(x-.06,.17), tip = cut(x+.12,.79);
          const left = cut(x-.074,.42), right = cut(x+.12,.48);
          tri(heel,left,tip,shadow);
          tri(heel,right,tip,shade(sap,1.45));
          tri(left,tip,cut(x-.016,.63),sap);
        }
      }
    }
  }
  const mouth = rings.slice(0,7).map(r => r[0]).concat(rings.slice(0,6).reverse().map(r => r[count]));
  const layers = [mouth,...[.84,.63,.41].map((s,k) => mouth.map(p =>
    v(p.x*s-.04*k,p.y*(1-.11*k),p.z*s-[.02,.37,.62][k]+noise(.045))
  ))];
  layers.slice(1).forEach((row,k) => {
    const prev = layers[k];
    for (let j=1; j<row.length; j++) {
      const col = shade(k===0 ? wood : shadow,1+noise(.33));
      quad(prev[j-1],prev[j],row[j],row[j-1],col,shade(shadow,k===0 ? 1.1 : .29));
      if(k===2) tri(row[j-1],row[j],v(-.16,.59,-.47),shade(shadow,.23));
    }
  });
  tri(layers[3][0],layers[3].at(-1),v(-.16,.59,-.47),shade(shadow,.23));
  for (let j=1; j<12; j++) {
    const a = (.2+(j-1)*.134)*PI+noise(.1), bend = noise(.22), reach = 1.76+rand()*.95;
    const path = [polar(a,.71,.93+noise(.16)),polar(a,.95,.53),polar(a+bend,1.24,.21),
      polar(a+bend*.72,reach*.81,.065),polar(a+bend*1.32,reach,-.11)];
    tube(path,[.118,.3,.21,.112,.035],5,shade(wood,.73));
    tube([path[2],polar(a-.29,1.66,.065),polar(a-.45,2+noise(.24),-.065)],[.11,.07,.013],3,shade(wood,.65));
  }

  const frames = [
    [[.1,2.2,0],[-.62,3.05,.2],[-1.14,3.53,.45],[-1.55,4.62,.38],[-2.36,5.14,.6],[-2.82,6.18,.28],[-3.23,6.66,.36]],
    [[.12,2.42,-.05],[.53,3.27,-.28],[.52,4.46,-.44],[1.06,5.52,-.71],[.85,6.31,-.79],[1.2,7.15,-.65],[1.15,8.12,-.71]],
    [[.19,2.14,0],[.88,2.91,.4],[1.12,3.57,1.1],[1.94,4.11,1.27],[2.91,4.27,1.94],[3.3,5.05,2.13],[3.87,5.45,2.02]],
    [[-.12,2.36,-.12],[-.36,3.11,-.76],[-.92,3.85,-1.37],[-.77,4.83,-2.1],[-1.12,5.26,-2.83],[-1.12,6.03,-3.41],[-.96,6.35,-3.98]]
  ].map(arm => arm.map(p => v(...p)));
  const tips = [
    [[3,-3.96,5.58,3.26],[4,-5.14,6.17,.94],[5,-4.47,7.37,-1.89],[6,-2.81,8.42,1.91]],
    [[2,4.7,6.68,-1.29],[4,2.86,8.03,-3.43],[5,3.77,8.78,1.17],[6,1.85,10.08,-.36],[5,-1.73,9.6,-1.13]],
    [[2,-.71,5.42,5.02],[3,1.78,6.67,4.21],[5,3.47,6.09,3.88],[6,5.13,6.09,1.45]],
    [[3,-3.89,6.72,-3.52],[5,-1.61,7.24,-4.96],[6,1.52,7.62,-4.64]]
  ];
  const sprays = [];
  for (const [f,arm] of frames.entries()) {
    tube(arm,[.54,.485,.391,.32,.245,.181,.11],8);
    for (const [n,x,y,z] of tips[f]) {
      const from = arm[n], end = v(x,y,z);
      const out = end.clone().sub(from);
      out.y = 0;
      out.normalize();
      const side = v(out.z,0,-out.x);
      const path = [from];
      for (let j=1; j<5; j++) {
        const t = j/5;
        path.push(mix(from,end,t).addScaledVector(side,noise(.27))
          .addScaledVector(out,noise(.16)).add(v(0,t*t*.48+noise(.19),0)));
      }
      path.push(end);
      const r = n<5 ? .19 : .134;
      tube(path,[r,r*.84,r*.57,r*.39,r*.22,.018],5);
      sprays.push([end,out,side]);
      for (let j=0; j<2; j++) {
        const base = path[2+j], sign = j ? 1 : -1;
        const direction = side.clone().multiplyScalar(sign).addScaledVector(out,noise(.5)).normalize();
        const b = base.clone().addScaledVector(direction,1.37+noise(.33));
        b.y = Math.min(10.34,base.y+.83+noise(.69));
        const fork = [base,shift(mix(base,b,.36),noise(.14),noise(.32),noise(.17)),
          shift(mix(base,b,.74),noise(.13),.31,noise(.11)),b];
        tube(fork,[.074,.053,.034,.011],4);
        sprays.push([b,direction,out]);
      }
    }
  }

  const red = color(memory ? 0xe43f1e : 0xb0341e);
  if(memory){
    const cuff=color(0xff633c)
    const thread=color(0x9e2115)
    tube([v(.12,.38,.52),v(.13,.47,.51),v(.07,.78,.48),v(.045,.92,.45),v(.015,1.02,.38)],[.105,.166,.136,.11,.043],10,red)
    tube([v(.04,.94,.52),v(.08,.82,.66),v(.135,.61,.72),v(.17,.68,.77),v(.24,.83,.78)],[.09,.068,.069,.071,.046],10,cuff)
    tube([v(.24,.808,.78),v(.25,.854,.78)],[.049,.049],10,thread)
    for(let j=0;j<4;j++){
      const x=.216+.016*j
      tube([v(x,.84,.782),v(x+.028,.866,.806),v(x+.091,.868-.012*j,.803)],[.014,.012,.006],6,color(0xdb946c))
    }
    for(let i=0;i<6;i++)tube([v(.058+i*.014,.91,.602),v(.084+i*.013,.764,.71)],[.003,.004],4,thread)
  }
  const tie = mix(frames[2][4],frames[2][5],.68);
  const wrap = frames[2][5].clone().sub(frames[2][4]).normalize();
  tube([tie.clone().addScaledVector(wrap,-.078),tie.clone().addScaledVector(wrap,.078)],[.247,.24],9,red);
  for (const s of [-1,1]) {
    let a,b;
    for (let i=0; i<=8; i++) {
      const t = i/8;
      const p = shift(tie,-t*.44+t*s*.27+sin(t*7)*.095,-t*(s<0 ? 1.29 : .73),.216+sin(t*8)*.06+t*.15);
      const w = polar(i*.53,.057-t*.017,.015);
      const l = p.clone().sub(w), r = p.clone().add(w);
      if (i) quad(a,b,r,l,shade(red,1+noise(.33)));
      a=l; b=r;
    }
    tri(a,b,shift(b,-.1,-.16,.01),red);
  }

  for (const [top,out,side] of sprays) {
    const length = Math.min(top.y-.93,2.5+rand()*3.31);
    const green = mix(color(0x455631),color(0xa0a54a),rand());
    for(let j=0; j<4; j++) {
      const edge = top.clone().addScaledVector(out,rand()*.69).addScaledVector(side,(j-1.5)*.48);
      const stretch = length*(.55+.45*rand());
      const tint = memory ? shade(green,1+noise(.26)) : shade(wood,1+noise(.24));
      const points = [top,shift(edge,0,.16+noise(.33),0)];
      for (const t of [.14,.39,.72,1]) {
        const p = edge.clone().addScaledVector(out,.26+noise(.15));
        points.push(shift(p,-t*.42+noise(.09),-stretch*t,noise(.09)));
      }
      const angle = rand()*PI;
      let left, right;
      for (let k=0; k<points.length; k++) {
        const p = points[k];
        const w = (memory ? [.054,.148,.111,.069,.029,.002] : [.025,.023,.015,.012,.009,.002])[k];
        const width = polar(angle+noise(.52),w,.15*w);
        const a = p.clone().sub(width), b = p.clone().add(width);
        if(k) {
          const shades = memory ? [.44,1.29,.98,.71,.94,1.44] : [1,1,1,1,1,1];
          quad(left,right,b,a,shade(tint,shades[k-1]),shade(tint,shades[k]));
          const leaves = memory ? (k===1 ? 2 : 3) : 1;
          for(let m=0; m<leaves; m++) {
            const base = mix(points[k-1],p,(m+.25+rand()*.48)/leaves);
            const s = (m+k)%2===0 ? 1 : -1;
            const vec = polar(angle+noise(.59),s*(w+rand()*.27),-.21-rand()*.42);
            const wing = polar(angle,s*(memory ? .115 : .019),.01);
            const blade = shade(tint,1.3+noise(.51));
            if (j!==0 || k!==1 || !memory) tri(base,base.clone().add(wing),base.clone().add(vec),blade);
          }
        }
        left=a; right=b;
      }
    }
  }
  for(let i=0; i<positions.length; i+=3) {
    const radius = Math.hypot(positions[i],positions[i+2]);
    if(radius>3.5) {
      const scale = (3.5 + 2.48*Math.tanh((radius-3.5)/2.48))/radius;
      positions[i]*=scale;
      positions[i+2]*=scale;
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geometry.computeVertexNormals();
  const group = new THREE.Group();
  group.add(new THREE.Mesh(geometry,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide})));
  return group;
}
