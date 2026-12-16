import * as THREE from 'three';

export function build(memory = false) {
  const group = new THREE.Group();
  const xyz = [], rgb = [];
  let seed = 40632, side = 0;
  const r = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const C = (a, b) => new THREE.Color(memory ? b : a);
  const shade = (color, k) => color.clone().multiplyScalar(k);
  const vary = (color, amount = .18) => shade(color, 1 + (r() * 2 - 1) * amount);
  const pine = C(0x77776a, 0xd6bc8b), trim = C(0xaca88e, 0xf1deb0);
  const green = C(0x36514b, 0x236058), edge = C(0x526660, 0x408274);
  const ink = C(0x1b2629, 0x273734), soot = C(0x342f29, 0x593f2a);
  const metal = C(0x4f5d60, 0x627578), rust = C(0x865037, 0x876c43);
  const stone = C(0x666760, 0x918979), ochre = C(0xa88454, 0xcfa250);
  const red = C(0xa7513c, 0xd14424), light = C(0x273538, 0xffcf77);
  const glass = C(0x203036, 0x466463), tar = shade(metal, .49);
  const add = (a,b) => a.map((v,i) => v+b[i]);
  const mul = (a,t) => a.map(v => v*t);
  const mix = (a,b,t) => add(mul(a,1-t),mul(b,t));
  const cross = ([x,y,z],[u,v,w]) => [y*w-z*v,z*u-x*w,x*v-y*u];
  function point([x,y,z], color) {
    if (side === 1) [x,z] = [z,-x];
    if (side === 2) [x,z] = [-x,-z];
    if (side === 3) [x,z] = [-z,x];
    xyz.push(x,y,z-.42);
    rgb.push(color.r,color.g,color.b);
  }
  function tri(a,b,c,color) {
    point(a,color); point(b,color); point(c,color);
  }
  function quad(a,b,c,d,color) {
    tri(a,b,c,color); tri(c,d,a,color);
  }
  function prism(a,b,u,v,c,caps = true) {
    const p = [add(u,v),add(v,mul(u,-1)),mul(add(u,v),-1),add(u,mul(v,-1))];
    const lo = p.map(q => add(a,q)), hi = p.map(q => add(b,q));
    for(let i=0;i<4;i++) {
      const j = (i+1)%4;
      quad(lo[i],lo[j],hi[j],hi[i],i===2 ? shade(c,.74) : c);
    }
    if(caps) {
      quad(lo[3],lo[2],lo[1],lo[0],c);
      quad(...hi,c);
    }
  }
  function box(x,y,z,w,h,d,c,caps = true) {
    prism([x,y,z-d/2],[x,y,z+d/2],[w/2,0,0],[0,h/2,0],c,caps);
  }
  function beam(a,b,w,c,d=w,caps=true) {
    const v = add(b,mul(a,-1)), t = mul(v,1/Math.hypot(...v));
    const raw = cross(Math.abs(t[2])>.99 ? [1,0,0] : [0,0,1],t);
    const n = mul(raw,1/Math.hypot(...raw));
    prism(a,b,mul(n,w/2),mul(cross(t,n),d/2),c,caps);
  }
  function tile(x,y,z,w,h,c) {
    quad([x-w/2,y-h/2,z],[x+w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y+h/2,z],c);
  }
  const tau = Math.PI*2;
  const polar = (x,y,z,r,a) => [x+r*Math.cos(a),y+r*Math.sin(a),z];
  function disc(x,y,z,radius,depth,c,n=24) {
    for(let i=0;i<n;i++) {
      const a = polar(x,y,z,radius,i*tau/n), b = polar(x,y,z,radius,(i+1)*tau/n);
      tri([x,y,z],a,b,c);
      quad(b,a,add(a,[0,0,-depth]),add(b,[0,0,-depth]),shade(c,.72));
    }
  }
  function frame(x,y,z,w,h,s,d,c) {
    for(const t of [-1,1]) {
      box(x+t*(w+s)/2,y,z,s,h,d,c);
      box(x,y+t*(h+s)/2,z,w+s*2,s,d,c);
    }
  }
  box(0,.145,0,5.22,.35,3.18,shade(stone,.47));
  box(0,1.58,0,5.16,2.52,3.12,soot);
  for(side=0;side<4;side++) {
    const w=side%2 ? 3.18 : 5.22, z=side%2 ? 2.61 : 1.59;
    const count = Math.round(w/.184), step=w/count;
    for(let i=0;i<count;i++) {
      const x=-w/2+i*step, d=z+r()*.013, y=.335+r()*.025;
      const col=vary(pine,memory ? .085 : .24);
      const a=x+.005,b=x+step-.005;
      quad([a,y,d],[b,y,d],[b,2.8,d],[a,2.8,d],col);
      quad([a,y,d],[a,2.8,d],[a,2.8,z-.032],[a,y,z-.032],shade(col,.56));
      quad([b,y,d],[b,y,z-.032],[b,2.8,z-.032],[b,2.8,d],shade(col,.64));
      if(!memory) {
        const dirt = vary(stone,.3);
        const h=.48+r()*.16;
        quad([a,y,d+.003],[b,y,d+.003],[b,h,d+.003],[a,h+.08*r(),d+.003],dirt);
        for(let j=0;j<5;j++) {
          const u=a+r()*(step-.055), v=j<2 ? h-.025 : .68+r()*1.96;
          const depth=d+.005+.001*j;
          tri([u,v,depth],[u+.005+r()*.036,v,depth],[u+.006,v+(j<2 ? .47 : -.43)*r(),depth],j<2 ? dirt : shade(col,r()>.45 ? .59 : 1.49));
        }
      }
    }
    const stones=Math.round(w/.46);
    for(let i=0;i<stones;i++) {
      const u=(i+.5)*w/stones-w/2;
      const d=.115+r()*.047;
      box(u,.12+r()*.02,z-.01,w/stones-.014,.318+r()*.04,d,vary(stone,.35));
      if(!memory) {
        const h=.086+r()*.12;
        const v=z+d*.5-.005;
        const start=u-.16+.28*r();
        tri([start,.325,v],[start+.042,.325,v],[start+.017,h,v],shade(stone,.45));
        tri([start+.017,h,v],[start+.042,h+.042,v],[start-.063,.022,v],shade(stone,.45));
        for(let j=0;j<5;j++) {
          const x=u-.21+r()*.343;
          const depth=v+.002+j*.0012;
          tri([x,.03,depth],[x+.072,.058,depth],[x+r()*.092,r()*.164,depth],vary(pine,.32));
        }
      }
    }
    box(0,.35,z,w,.127,.134,shade(green,.78));
    box(0,2.681,z,w,.205,.14,green);
    box(0,2.58,z+.044,w,.037,.103,edge);
    for(const t of [-1,1]) {
      box(t*(w/2-.052),1.54,z+.024,.16,2.5,.114,green);
      box(t*(w/2-.159),1.54,z+.028,.035,2.5,.055,edge);
      if(!memory) for(let i=0;i<21;i++) {
        const x=t*(w/2-.124+r()*.112),y=.32+r()*2.22;
        tri([x,y,z+.084],[x+t*.022,y-.022,z+.084],[x+.003,y+r()*.216,z+.084],i%3 ? shade(edge,.91) : shade(pine,.78));
      }
    }
    for(let i=0;i<=4;i++) {
      const x = (i-2)*(w-.28)/4;
      box(x,2.721,z+.178,.085,.13,.418,shade(pine,.61));
    }
  }
  side=0;
  const hatch=-.39;
  box(hatch,1.691,1.64,1.68,1.17,.078,ink);
  frame(hatch,1.691,1.67,1.68,1.17,.106,.127,green);
  box(hatch,2.385,1.712,1.992,.053,.147,trim);
  for(const t of [-1,1]) {
    const x=hatch+t*(memory ? 1.339 : .417);
    const z=memory ? 1.689 : 1.71;
    box(x,1.694,z,.8,1.117,.046,shade(green,.37));
    frame(x,1.694,z+.036,.676,1.006,.07,.091,edge);
    for(let i=0;i<12;i++) {
      const y=1.218+i*.086;
      if(!memory && t===1 && (i===2 || i===3)) {
        tri([x-.346,y,z+.075],[x+.092,y-.004,z+.1],[x-.346,y+.067,z+.045],green);
        continue;
      }
      quad([x-.34,y,z+.099],[x+.34,y,z+.099],[x+.34,y+.072,z+.039],[x-.34,y+.072,z+.039],vary(green));
      quad([x-.34,y,z+.099],[x-.34,y-.015,z+.099],[x+.34,y-.015,z+.099],[x+.34,y,z+.099],edge);
    }
    for(const y of [1.264,2.09]) box(x+t*(memory ? -.31 : .31),y,z+.116,.185,.048,.027,tar);
    beam([hatch+t*.757,.751,1.654],[hatch+t*.757,1.048,1.964],.074,green);
  }
  if(memory) {
    tile(hatch,1.69,1.693,1.68,1.165,light);
    for(const t of [-1,1]) {
      tile(hatch+t*.668,1.521,1.697,.334,.852,C(0,0xb37b45));
      for(let j=0;j<4;j++) {
        tile(hatch+t*.673,1.43+j*.136,1.701,.264,.107,C(0,0x805639));
        tile(hatch+t*.673,1.43+j*.136,1.705,.113,.028,trim);
      }
    }
    tri([hatch-.47,1.422,1.701],[hatch+.416,1.924,1.701],[hatch-.47,1.691,1.701],C(0,0xffe09b));
    box(hatch,1.345,1.721,.95,.031,.049,ochre);
    box(hatch,1.249,1.708,.931,.162,.017,C(0,0x885535));
    for(let j=0;j<4;j++) tile(hatch-.63+j*.42,2.116,1.704,.387,.274,C(0,0xffe3a2));
    box(hatch,1.947,1.706,1.68,.046,.055,soot);
    for(const t of [-1,1]) box(hatch+t*.49,1.696,1.71,.034,1.156,.058,soot);
    box(hatch+.596,1.237,1.79,.32,.22,.186,green);
    box(hatch+.596,1.367,1.78,.306,.065,.12,edge);
    for(let i=0;i<3;i++) box(hatch-.47,1.14+i*.022,1.868,.23,.02,.135,i===1 ? ochre : trim);
  } else {
    box(hatch,1.607,1.843,.329,.064,.041,tar);
    box(hatch+.074,1.577,1.879,.053,.084,.045,rust);
    box(hatch+.076,1.522,1.903,.087,.09,.045,ochre);
  }
  box(hatch,1.061,1.822,2.11,.115,.46,shade(green,.79));
  box(hatch,1.123,1.838,2.15,.044,.485,pine);
  box(hatch+.2,1.149,1.961,.156,.006,.07,trim);
  box(hatch+.248,1.153,1.961,.024,.004,.071,red);

  function timetable(x,z) {
    box(x,1.69,z,.657,.936,.065,green);
    tile(x,1.69,z+.036,.583,.857,trim);
    tile(x,1.99,z+.04,.508,.085,shade(green,1.33));
    for(let i=0;i<9;i++) {
      const y=1.881-i*.066;
      tile(x-.091,y,z+.043,.251-r()*.085,.014,stone);
      tile(x+.152,y,z+.043,.101,.014,i===7 ? red : stone);
    }
    if(!memory) {
      tri([x-.299,1.224,z+.05],[x-.191,1.781,z+.05],[x+.112,1.224,z+.05],shade(green,1.33));
      tri([x-.191,1.781,z+.051],[x-.167,1.397,z+.117],[x-.069,1.519,z+.051],pine);
    }
  }
  timetable(-2.015,1.654);
  const rx=1.899,ry=1.59;
  box(rx,1.994,1.683,.15,.146,.186,soot);
  for(let i=0;i<32;i++) {
    const a=i*tau/32,b=(i+1)*tau/32;
    const col=(i+1)%8<2 ? trim : vary(red,.12);
    const rope = angle => polar(rx,ry,1.755,.45+.046*Math.sin(angle*2)**2,angle-.1);
    beam(rope(a),rope(b),.018,pine,.018,false);
    for(let j=0;j<6;j++) {
      const tube = (u,v) => polar(rx,ry,1.764+.082*Math.sin(v*tau/6),.325+.092*Math.cos(v*tau/6),u-.1);
      quad(tube(a,j),tube(b,j),tube(b,j+1),tube(a,j+1),col);
    }
  }
  for(let i=0;i<4;i++) beam(polar(rx,ry,1.767,.39,i*tau/4-.1),polar(rx,ry,1.767,.464,i*tau/4-.1),.038,trim);

  for(const t of [-1,1]) {
    const x=hatch+t*1.11;
    beam([x,2.607,1.657],[x,2.304,2.701],.067,tar);
    beam([x,1.967,1.686],[x,2.35,2.466],.043,tar);
  }
  const span=2.818, start=hatch-span/2;
  for(let i=0;i<15;i++) {
    const x=start+span*i/15,b=x+span/15;
    const col = vary(i%2 ? green : trim,memory ? .052 : .217);
    const tip = !memory && i===12;
    const z=tip ? 2.58 : 2.767;
    const y=tip ? 2.392 : 2.342+r()*.008;
    quad([x,y,z],[b,y,z],[b,2.663,1.644],[x,2.663,1.644],col);
    if(!memory) for(let j=0;j<5;j++) {
      const u=x+.126*r();
      const v=.035+r()*.225;
      const onCanvas=(k,t)=>[k,y+(2.663-y)*t+.003,z+(1.644-z)*t];
      tri(onCanvas(u,v),onCanvas(u+.048,v+.026),onCanvas(u+.031,v+r()*.64),shade(col,.61));
    }
    if(!tip) {
      const h=!memory && [2,3,11].includes(i) ? .034 : .115;
      quad([x,y,z],[x,y-h,z+.015],[b,y-h,z+.015],[b,y,z],shade(col,.87));
      tri([x,y-h,z+.015],[(x+b)/2,y-h-.035,z+.019],[b,y-h,z+.015],shade(col,.87));
    }
  }
  box(hatch,2.318,2.731,span,.046,.044,tar);
  const cord = i => [hatch-1.353+i*.246,2.293-.178*Math.sin(Math.PI*i/11),2.709];
  for(let i=0;i<11;i++) {
    if(!memory && i>1 && i<10) continue;
    const a=cord(i), b=cord(i+1);
    if(!memory && i===1) b[1]-=.229;
    beam(a,b,.008,soot,.008,false);
    if(memory || i===10) tri(a,add(mix(a,b,.5),[.041,memory ? -.24 : -.128,.045]),b,[red,ochre,edge,trim][i%4]);
  }

  function window(x,y,z,w,h,count) {
    box(x,y,z,w,h,.075,ink);
    frame(x,y,z+.03,w,h,.09,.108,green);
    const step = w/count;
    for(let i=0;i<count;i++) {
      const u=x-w/2+step*(i+.5);
      if(i) box(u-step/2,y,z+.072,.042,h,.05,pine);
      for(const t of [-1,1]) {
        const v = y+t*h/4;
        const c = vary(glass,.36);
        if(!memory && i===1 && t===-1) {
          tri([u-step/2,y,z+.048],[u+step/2,y,z+.048],[u+.114,y-.217,z+.048],c);
          tri([u-step/2,y,z+.048],[u-.058,y-h/2,z+.048],[u-step/2,y-h/2,z+.048],glass);
        } else {
          tile(u,v,z+.048,step,h/2,c);
          tri([u-step*.42,v-h*.19,z+.051],[u+step*.454,v+h*.11,z+.051],[u+step*.455,v+h*.197,z+.051],shade(c,1.43));
        }
      }
    }
    box(x,y,z+.069,w,.045,.053,pine);
    box(x,y-h/2-.084,z+.072,w+.273,.069,.221,edge);
    box(x,y+h/2+.107,z+.068,w+.262,.066,.172,edge);
  }
  side=1;
  window(0,1.697,2.653,1.456,1.05,4);
  for(const t of [-1,1]) {
    const x=t*1.072;
    box(x,1.69,2.653,.447,1.183,.078,green);
    for(let i=0;i<9;i++) {
      const y=1.201+i*.115;
      quad([x-.179,y,2.742],[x+.179,y,2.742],[x+.179,y+.102,2.694],[x-.179,y+.102,2.694],vary(edge));
    }
  }
  side=2;
  window(-.836,1.838,1.633,1.803,.694,4);
  box(1.327,1.95,1.648,.808,.635,.105,green);
  for(let i=0;i<7;i++) box(1.327,1.705+i*.079,1.714,.703,.044,.08,edge);
  beam([2.17,.235,1.772],[2.17,2.659,1.772],.093,memory ? metal : rust);
  beam([2.17,.251,1.772],[2.17,.148,1.958],.093,tar);
  for(const y of [.58,1.347,2.285]) box(2.17,y,1.724,.143,.058,.248,metal);
  side=3;
  const door=-.394;
  box(door,1.362,2.661,1.082,2.127,.117,shade(green,.76));
  frame(door,1.362,2.72,1.08,2.126,.102,.111,edge);
  window(door,1.874,2.74,.757,.72,2);
  frame(door,.86,2.732,.752,.708,.061,.038,green);
  box(door+.406,1.237,2.763,.072,.217,.062,rust);
  box(door+.326,1.27,2.824,.176,.034,.056,ochre);
  box(door,.055,2.891,1.497,.181,.669,stone);
  box(door,.203,2.893,1.365,.157,.406,vary(stone));
  timetable(.783,2.676);
  side=0;

  const eave=2.832, peak=4.076;
  for(side=0;side<4;side++) {
    const end=side%2===1, w=end ? 1.984 : 3.111, z=end ? 3.111 : 1.984;
    const mid=end ? 1.346 : 0;
    const roof=(x,t,h=0) => [x,peak+(eave-peak)*t+h,mid+(z-mid)*t];
    const a=roof(-w,1),b=roof(w,1);
    box(0,2.773,z-.055,w*2,.126,.106,shade(green,.7));
    box(0,2.837,z-.014,w*2+.016,.054,.057,edge);
    quad([w,2.76,z],[-w,2.76,z],[-w+.464,2.76,z-.464],[w-.464,2.76,z-.464],soot);
    const n=end ? 10 : 16;
    const top = x => end ? Math.abs(x)/w : Math.max(0,(Math.abs(x)-1.346)/(w-1.346));
    for(let i=0;i<n;i++) {
      const x=(2*i/n-1)*w,u=x+2*w/n;
      const c=vary(metal,.203);
      const panel = (x1,x2,t1,t2,k) => quad(roof(x1,t2),roof(x2,t2),roof(x2,t1),roof(x1,t1),k);
      const broken = !memory && side===2 && [6,7].includes(i);
      if(broken) {
        panel(x,u,0,.294,c);
        panel(x,u,.808,1,rust);
        quad(roof(x,.82,-.086),roof(u,.82,-.086),roof(u,.272,-.086),roof(x,.272,-.086),ink);
        for(let j=0;j<4;j++) {
          const t=.364+j*.119;
          beam(roof(x,t,-.039),roof(u,t,-.039),.052,vary(soot));
        }
        tri(roof(x,.294),roof(u,.294),roof(x+.04,.523,.126),tar);
      } else {
        const hi=roof(x,top(x)),lo=roof(u,top(u));
        if(i!==n-1) tri(roof(x,1),roof(u,1),lo,c);
        if(i!==0) tri(roof(x,1),lo,hi,c);
        if(!end && Math.abs(x)<1.346 !== (Math.abs(u)<1.346)) {
          tri(hi,lo,roof(Math.sign(x)*1.346,0),c);
        }
        if(!memory) for(let j=0;j<4;j++) {
          const v=x+.045+r()*.25, t=1-r()*.084;
          if(top(v)+.105<t) tri(roof(v,t,.006),roof(v+.015+r()*.052,t,.006),roof(v-.007,Math.max(top(v),t-r()*.391),.006),r()<.35 ? rust : vary(tar));
        }
      }
      if(i>0) beam(roof(x,top(x),.012),roof(x,1,.012),.027,shade(c,.74),.032,false);
    }
    beam(roof(end ? 0 : -1.346,0,.021),a,.073,edge);
  }
  side=0;
  beam([-1.39,peak+.017,0],[1.39,peak+.017,0],.095,tar);
  const cx=hatch;
  const gable=(x,z) => [cx+x,4.008-Math.abs(x)*1.144,z];
  tri(gable(-1.009,1.966),gable(1.009,1.966),gable(0,1.966),pine);
  for(let i=-6;i<=6;i++) {
    const x=i*.14;
    beam([cx+x,2.879,1.974],gable(x,1.974),.019,shade(pine,.66),.014,false);
  }
  box(cx,2.886,1.998,2.066,.101,.156,trim);
  for(const t of [-1,1]) {
    quad(gable(0,.079),gable(0,2.124),gable(t*1.033,2.124),gable(t*1.033,1.944),tar);
    beam(gable(0,2.116),gable(t*1.075,2.116),.097,green,.126);
    beam(gable(0,2.182),gable(t*1.078,2.182),.029,trim,.028);
  }
  const cy=3.292;
  disc(cx,cy,2.106,.339,.143,green,32);
  disc(cx,cy,2.126,.306,.027,ochre,32);
  disc(cx,cy,2.138,.277,.018,trim,32);
  for(let i=0;i<12;i++) {
    const at=(d)=>polar(cx,cy,2.143,d,i*tau/12);
    beam(at(i%3 ? .223 : .194),at(.251),i%3 ? .012 : .022,ink,.008,false);
  }
  beam([cx,cy,2.153],polar(cx,cy,2.153,.158,-.64),.026,ink,.013);
  beam([cx,cy,2.166],polar(cx,cy,2.166,.232,-2.2),.018,ink,.013);
  disc(cx,cy,2.184,.027,.033,rust,8);
  box(1.373,3.982,-.866,.172,1.107,.172,tar);
  box(1.373,4.469,-.866,.205,.059,.205,memory ? metal : rust);
  box(1.373,4.565,-.866,.316,.042,.316,metal);

  const geom=new THREE.BufferGeometry();
  geom.setAttribute('position',new THREE.Float32BufferAttribute(xyz,3));
  geom.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));
  geom.computeVertexNormals();
  group.add(new THREE.Mesh(geom,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide})));
  return group;
}
