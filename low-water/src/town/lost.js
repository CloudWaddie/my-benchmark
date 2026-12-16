import * as THREE from 'three';

export function build(memory = false) {
  const root = new THREE.Group();
  const positions = [], colors = [];
  const V = THREE.Vector3, pi = Math.PI;
  const dye = (old, fresh) => new THREE.Color(memory ? fresh : old);
  const tone = (c, f) => c.clone().multiplyScalar(f);
  let state = 2631, transform = new THREE.Matrix4();
  function rand() {
    state = Math.imul(state, 1664525) + 1013904223 >>> 0;
    return state / 4294967296;
  }
  function at(x, y, z, rx, ry, rz, draw) {
    const prev = transform;
    transform = prev.clone().multiply(new THREE.Matrix4()
      .makeRotationFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')).setPosition(x, y, z));
    draw();
    transform = prev;
  }
  function tri(c, ...points) {
    for (const p of points) {
      const v = new V(...p).applyMatrix4(transform);
      positions.push(v.x, v.y, v.z);
      colors.push(c.r, c.g, c.b);
    }
  }
  function quad(c, a, b, d, e) {
    tri(c, a, b, d);
    tri(c, a, d, e);
  }
  const cube = new THREE.BoxGeometry().toNonIndexed();
  const forms = new Map();
  function form(geo, c, x, y, z, w, h, d, mottling = 0) {
    const p = geo.attributes.position;
    const point = i => [x + w * p.getX(i), y + h * p.getY(i), z + d * p.getZ(i)];
    for (let i = 0; i < p.count; i += 3) {
      const f = (p.getY(i) + p.getY(i + 1) + p.getY(i + 2)) / 3;
      tri(tone(c, .92 + .18 * f + mottling * (rand() - .5)), point(i), point(i+1), point(i+2));
    }
  }
  const box = (c, x,y,z, w,h,d) => form(cube, c,x,y,z,w,h,d);
  function soft(c, x,y,z, w,h,d, n=8, rows=5) {
    const key = `${n}:${rows}`;
    if (!forms.has(key)) forms.set(key, new THREE.SphereGeometry(1, n, rows).toNonIndexed());
    form(forms.get(key), c,x,y,z,w,h,d, memory ? .06 : .16);
  }
  function rod(c, a,b,r, n=6) {
    if (!forms.has(n)) forms.set(n, new THREE.CylinderGeometry(1,1,1,n).toNonIndexed());
    const v = new V(...b).sub(new V(...a)), m = new V(...a).addScaledVector(v,.5);
    const prev = transform;
    const rotation = new THREE.Quaternion().setFromUnitVectors(new V(0,1,0), v.clone().normalize());
    transform = prev.clone().multiply(new THREE.Matrix4().makeRotationFromQuaternion(rotation).setPosition(m));
    form(forms.get(n), c, 0,0,0,r,v.length(),r);
    transform = prev;
  }
  function rect(c,x,y,z,w,h) {
    quad(c, [x-w/2,y-h/2,z], [x+w/2,y-h/2,z], [x+w/2,y+h/2,z], [x-w/2,y+h/2,z]);
  }
  function round(c,x,y,z,w,h,d,r) {
    const p = [];
    for (let i=0; i<4; ++i) {
      const u = x + (i===0 || i===3 ? 1 : -1) * (w/2-r);
      const v = y + (i<2 ? 1 : -1) * (h/2-r);
      for (let j=0; j<3; ++j) {
        const a = pi*(i/2+j/4);
        p.push([u+r*Math.cos(a), v+r*Math.sin(a)]);
      }
    }
    for (let i=0; i<p.length; ++i) {
      const a=p[i], b=p[(i+1)%p.length], hi=z+d/2, lo=z-d/2;
      tri(c, [x,y,hi],[...a,hi],[...b,hi]);
      if (!d) continue;
      tri(tone(c,.85), [x,y,lo],[...b,lo],[...a,lo]);
      quad(tone(c, .87+.18*Math.sin(pi*i/6)), [...a,lo],[...b,lo],[...b,hi],[...a,hi]);
    }
  }

  const black = dye(0x242a29,0x271f19), paper = dye(0xb9b09b,0xffe8b7);
  const ink = dye(0x38413e,0x36312a), red = dye(0x915141,0xc33c21);
  const metal = dye(0x939891,0xe1d5ac), rust = dye(0x844835,0xba733b);
  const tape = dye(0x968672,0xc88f4a), dirt = dye(0x484b41,0x68513b);
  const twine = dye(0xac9f84,0xe1bd84);
  function wear(w,h,c) {
    if (memory) return;
    let prev = .04;
    for (let j=0; j<13; j++) {
      const a = w*(j/13-.5), b = w*((j+1)/13-.5);
      const next = h*(.035+.17*rand()**3);
      quad(tone(c,.64+.18*rand()),[a,0,.001],[b,0,.001],[b,next,.001],[a,prev,.001]);
      prev=next;
      const x = w*(rand()-.5)*.94, y = rand()*h*.87, s = .002+rand()*.016;
      tri(tone(c,rand()>.5?.57:1.32), [x,y,.0016],[x+s,y+.003,.0016],[x+s*.4,y+s,.0016]);
    }
  }
  function arrows(x,y) {
    for (const u of [x-.018,x+.018]) {
      rect(ink,u,y,.003,.009,.046);
      tri(ink,[u-.014,y+.017,.003],[u+.014,y+.017,.003],[u,y+.036,.003]);
    }
    rect(ink,x,y-.03,.003,.068,.005);
  }
  function label(x,y,tilt) {
    at(x,y,.003,0,0,tilt,()=>{
      rect(paper,0,0,0,.146,.08);
      rect(red,-.046,.021,.0006,.044,.008);
      for (let i=0;i<3;i++) rect(dirt,-.017,-i*.01,.0006,.078-i*.014,.003);
      for (let i=0;i<8;i++) rect(ink,.033+i*.004,-.006,.0006,.001+i%3*.0005,.034);
      if (!memory) tri(dirt,[-.073,-.04,.001],[-.044,-.04,.001],[-.073,-.016,.001]);
    });
  }
  function sides(w,d,draw) {
    for (let i=0; i<4; i++) {
      const az = i*pi/2;
      const l = (i%2 ? w : d)/2;
      at(l*Math.sin(az),0,l*Math.cos(az),0,az,0,()=>draw(i%2 ? d : w, i));
    }
  }
  function carton(w,h,d,c, bound=false) {
    box(c,0,h/2,0,w,h,d);
    for (const s of [-1,1]) box(tone(c,s===1?1.04:.95),0,h+.002,s*d*.251,w,.005,d*.494);
    box(tape,0,h+.005,0,w+.002,.002,.055);
    sides(w,d,(l,i)=>{
      wear(l,h,c);
      if (i%2) {
        rect(tape,0,h-.046,.002,.056,.092);
        round(tone(c,1.3),0,h-.13,.002,.119,.035,0,.015);
        round(black,0,h-.127,.0026,.114,.03,0,.014);
        arrows(l*.32,h*.32);
      } else {
        label(bound?-.076:-l*.22,h*(bound?.44:.58),bound?.09:-.055);
        arrows(l*.34,h*.28);
        if (!memory) {
          const x = l*(bound?-.27:.28), y = h-(bound?.042:.083);
          tri(dirt,[x,h,.001],[x+.069,h,.001],[x+.05,y,.001]);
          tri(tone(c,1.18),[x,h,.002],[x+.05,y,.002],[x+.009,y+.016,.02]);
          for (let j=0;j<7;j++) {
            const a=x+.011*j;
            tri(dirt,[a,h,.0014],[a+.006,h,.0014],[a+.008,h-rand()*.022,.0014]);
          }
        }
      }
    });
    if (!bound) return;
    for (const x of [-w*.32,w*.32]) {
      box(twine,x,h/2,0,.005,h+.016,d+.014);
      for (const s of [-1,1]) rect(dirt,x+.003,h*.5,s*(d/2+.004),.006,h);
    }
    box(twine,0,h*.54,0,w+.014,.006,d+.019);
    for (const s of [-1,1]) rod(twine,[w*.32,h*.54,d/2+.01],[w*.32+s*.028,h*.54-.061,d/2+.036],.003,4);
  }
  const wood = dye(0x6b6457,0xb28355);
  at(-.36,0,-.05,0,-.05,0,()=>{
    box(tone(wood,.48),0,.201,0,.69,.4,.522);
    sides(.728,.56,(w,i)=>{
      for (let j=0;j<4;j++) {
        const c = tone(wood,.87+rand()*.21);
        const y = j*.105;
        if (!memory && j===2 && i===0) {
          box(c,-w*.275,y+.047,-.009,w*.45,.094,.018);
          box(c,w*.31,y+.047,-.009,w*.38,.094,.018);
          for (let k=0;k<5;k++) tri(c,[-.037,y+.018*k,.001],[-.037,y+.018*(k+1),.001],[.055*rand(),y+.019*k,.004]);
        } else box(c,0,y+.047,-.009,w-(i%2?.039:.002),.094,.018);
        for (let k=0;k<6;k++) {
          const x=w*(rand()-.5)*.73, v=y+.012+rand()*.066;
          tri(tone(c,k%2?.6:1.27),[x-.058,v,.001],[x+.062,v+.002,.001],[x,v+.005,.001]);
        }
      }
      for (const s of [-1,1]) {
        const x=s*(w/2-.056);
        box(tone(wood,.78),x,.205,.009,.066,.409,.018);
        for (let j=0;j<4;j++) rect(black,x,.047+.105*j,.019,.01,.01);
      }
    });
    box(wood,0,.415,0,.721,.012,.559);
  });
  at(-.32,.422,-.03,0,.095,0,()=>carton(.66,.37,.514,dye(0x837561,0xb48253),true));
  at(-.325,.802,-.017,0,-.13,0,()=>carton(.577,.314,.44,dye(0x928571,0xc99b67)));
  at(.378,0,-.025,0,-.125,0,()=>{
    const c=dye(0x766e5f,0xb98957);
    box(tone(c,.55),0,.171,0,.608,.342,.485);
    sides(.628,.505,(l,i)=>{
      const broken = !memory && (i===0 || i===1);
      let last = .418;
      for (let j=0; j<14; j++) {
        const a=l*(j/14-.5), b=l*((j+1)/14-.5);
        const next = broken && j>5 && j<13 ? .353+rand()*.065 : .418;
        quad(c,[a,0,0],[b,0,0],[b,next,0],[a,last,0]);
        quad(tone(c,1.26),[a,last,0],[b,next,0],[b,next,-.009],[a,last,-.009]);
        if (broken && j>5 && j<13)
          tri(tone(c,1.1),[a,last,0],[b,next,0],[a,next-.057,.025+rand()*.021]);
        last=next;
      }
      wear(l,.4,c);
      if (i===1 || i===2) label(-.085,.218,.04);
      if (i===0) arrows(-.22,.103);
    });
    for (let k=0;k<4;k++) soft(tone(dye(0x66726d,0x617d83),.76+k*.07),.194,.351,-.174+.11*k,.114,.041,.072);
    box(tone(c,.86),-.097,.411,0,.422,.012,.494);
    at(.105,.183,.255,0,0,.06,()=>{
      function crayon(a,b,t,color=red) {
        const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);
        at((a[0]+b[0])/2,(a[1]+b[1])/2,.0003*t,0,0,Math.atan2(dy,dx),()=>{
          rect(color,0,0,0,l+.006,.006);
          tri(color,[-l/2,.002,.0001],[l/2,.002,.0001],[l*.39,.005,.0001]);
        });
      }
      const outline=[[-.091,.009],[-.012,.075],[.089,.003],[.066,.019],[.069,-.056],[-.072,-.052],[-.073,.024]];
      for (let j=1;j<outline.length;j++) crayon(outline[j-1],outline[j],j);
      crayon([.034,.044],[.032,.075],7);
      crayon([-.045,-.049],[-.048,-.011],8,ink);
      crayon([-.048,-.011],[-.016,-.011],9,ink);
      crayon([-.016,-.011],[-.014,-.051],10,ink);
      crayon([.014,-.008],[.048,-.011],11,ink);
      crayon([.029,.007],[.031,-.026],12,ink);
    });
    at(.314,.418,0,0,0,memory?.28:-.56,()=>{
      box(c,.085,0,0,.17,.008,.475);
      box(tape,.127,.005,0,.083,.002,.05);
    });
    if (!memory) {
      at(-.14,.417,.253,.47,0,0,()=>box(c,0,-.078,0,.331,.155,.006));
    }
  });
  at(-.297,1.123,-.014,0,.072,0,()=>{
    const shell = dye(0x3e5452,0x22625d), grille = dye(0x565e57,0xa29473);
    const dial = dye(0x203335,0x212821);
    for (const s of [-1,1]) box(black,s*.147,.01,0,.062,.02,.108);
    round(black,0,.14,0,.442,.249,.134,.026);
    round(shell,0,.14,.004,.446,.25,.12,.026);
    round(metal,0,.14,.065,.433,.234,.009,.021);
    round(shell,0,.14,.07,.423,.225,.007,.018);
    round(black,-.091,.14,.074,.209,.188,.006,.012);
    for (let i=0;i<19;i++) {
      const x = -.091, y=.057+i*.0092, w=i===0||i===18?.187:.198;
      if (!memory && i>=3 && i<=5) {
        box(grille,x-.065,y,.078,.068,.004,.005);
        box(grille,x+.05,y,.078,.098,.004,.005);
        continue;
      }
      box(grille,x,y,.078,w,.004,.005);
    }
    rect(red,-.148,.196,.081,.055,.014);
    rect(paper,-.15,.196,.082,.037,.003);
    box(grille,.111,.198,.077,.169,.07,.006);
    rect(dial,.111,.198,.081,.162,.062);
    for (let j=0;j<2;j++) {
      const y=.182+j*.025;
      rect(metal,.111,y,.0815,.15,.001);
      for (let i=0;i<29;i++) rect(paper,.041+i*.005,y+.005,.082,.0013,i%4?.005:.012);
    }
    rect(red,.086,.198,.083,.0026,.057);
    for (const x of [.071,.156]) {
      rod(black,[x,.103,.074],[x,.103,.087],.038,16);
      rod(metal,[x,.103,.087],[x,.103,.104],.032,16);
      rod(grille,[x,.103,.104],[x,.103,.105],.026,16);
      at(x,.103,.106,0,0,x<.1?.83:-.52,()=>rect(black,0,.019,0,.003,.017));
    }
    for (let i=0;i<6;i++) box(i===0?red:paper,.039+i*.027,.267,.039,.023,i===3?.012:.021,.032);
    for (const s of [-1,1]) {
      const x=s*.229;
      rod(grille,[s*.221,.215,0],[s*.242,.215,0],.018,10);
      at(x,.215,0,memory?-.11:-.55,0,0,()=>{
        box(metal,0,.076,0,.011,.153,.023);
        if(s===1) {
          box(metal,-x,.155,0,.467,.012,.023);
          box(black,-x,.155,0,.31,.026,.033);
        }
      });
      for (const y of [.055,.221]) rect(grille,s*.195,y,-.068,.009,.009);
    }
    round(black,0,.087,-.069,.264,.083,.006,.008);
    rect(shell,0,.087,-.073,.255,.075);
    for(let i=0;i<7;i++) rect(grille,0,.155+i*.009,-.068,.321,.003);
    rod(grille,[-.182,.264,-.041],[-.182,.283,-.041],.011);
    const tip=memory?[-.374,.556,-.052]:[-.387,.349,-.042];
    rod(metal,[-.182,.28,-.041],tip,.0035);
    soft(black,...tip,.006,.006,.006,6,3);
    if (!memory) {
      for (let i=0;i<24;i++) {
        const x=rand()*.37-.185, y=.031+rand()*.014;
        tri(i%2?rust:grille,[x,y,.074],[x+.011,y,.074],[x,y+rand()*.022,.074]);
      }
      tri(metal,[.123,.223,.084],[.145,.193,.084],[.144,.198,.084]);
      tri(metal,[.145,.193,.084],[.162,.202,.084],[.15,.194,.084]);
    }
  });

  const fur=dye(0xb2ab95,0xf5dba4), lining=dye(0x926d61,0xe9a485);
  const wool=dye(0x80463b,0xb83523);
  at(.289,.421,.115,0,-.16,0,()=>{
    soft(tone(fur,.86),.01,.087,-.097,.062,.059,.058);
    soft(fur,0,.122,0,.11,.149,.097,11,8);
    soft(paper,0,.116,.045,.084,.113,.07);
    for (const s of [-1,1]) {
      at(.073*s,.038,.117,.36,.21*s,0,()=>{
        soft(fur,0,0,0,.056,.058,.112);
        soft(fur,0,-.039,.092,.057,.083,.056);
        soft(lining,0,-.039,.132,.039,.057,.018);
      });
      at(.113*s,.142,.058,-.51,0,.45*s,()=>{
        soft(fur,0,0,0,.05,.108,.052);
        soft(lining,0,-.078,.022,.031,.034,.027);
      });
    }
    soft(wool,0,.222,.004,.118,.042,.104,12,5);
    at(-.046,.206,.11,.02,0,-.23,()=>{
      box(wool,0,-.065,0,.053,.13,.016);
      for (const y of [-.1,-.111]) rect(paper,0,y,.009,.053,.005);
      for (let i=0;i<5;i++) box(wool,-.021+i*.01,-.134,0,.006,.018,.01);
    });
    at(-.014,.336,.037,memory?.13:.43,.18,memory?.26:.48,()=>{
      for(const s of [-1,1]) {
        at(s*.094,.101,.002,0,-.27*s,.61*s,()=>{
          soft(fur,s*.015,-.036,0,.061,.101,.041);
          at(s*.058,-.145,.019,-.24,0,-.48*s,()=>{
            soft(fur,0,0,0,.054,.159,.04);
            soft(lining,0,0,.021,.032,.133,.024);
          });
        });
      }
      soft(fur,0,0,0,.135,.125,.112,14,9);
      for(const s of [-1,1]) {
        const x=s*.058;
        if (memory || s===1) {
          soft(black,x,.021,.1,.014,.015,.011);
          soft(metal,x-.003,.026,.11,.003,.003,.003,5,3);
        } else {
          for (const t of [-1,1]) rod(dirt,[x-.01,.021+t*.01,.097],[x+.01,.021-t*.01,.106],.0025,4);
        }
        soft(paper,s*.023,-.03,.094,.046,.037,.039);
      }
      soft(tone(lining,.63),0,-.012,.13,.018,.012,.01);
      rod(dirt,[0,-.018,.13],[0,-.039,.129],.002,4);
      if(!memory) {
        soft(dirt,.072,.084,.048,.029,.018,.018);
        for(let i=0;i<3;i++) soft(paper,.061+.012*i,.095,.046,.013,.015+rand()*.011,.013,5,4);
      }
    });
  });

  at(.081,memory?.1235:.098,.46,.3,.52,-.16,()=>{
    const ico=new THREE.IcosahedronGeometry(1), p=ico.attributes.position;
    const pentagons = new Map();
    function patch(points,c) {
      const center = points.reduce((m,v)=>m.add(v),new V()).normalize();
      const coords = (v,r) => [v.x*r,v.y*r*(memory?1:.77),v.z*r];
      for(let j=0;j<points.length;j++) {
        const a=points[j], b=points[(j+1)%points.length];
        const u=coords(a.clone().lerp(center,.035),.121), v=coords(b.clone().lerp(center,.035),.121);
        tri(c,coords(center,.125),u,v);
        quad(tone(c,.49),u,coords(a,.119),coords(b,.119),v);
      }
    }
    for(let i=0;i<p.count;i+=3) {
      const corners=[0,1,2].map(j=>new V().fromBufferAttribute(p,i+j));
      const loop=[];
      for(let j=0;j<3;j++) {
        const a=corners[j],b=corners[(j+1)%3];
        const key=a.toArray().join(',');
        if(!pentagons.has(key)) pentagons.set(key,{axis:a,ring:[]});
        const v=a.clone().lerp(b,1/3).normalize();
        pentagons.get(key).ring.push(v);
        loop.push(v,b.clone().lerp(a,1/3).normalize());
      }
      patch(loop,tone(paper,.76+rand()*.24));
    }
    for(const {axis,ring} of pentagons.values()) {
      const x=ring[0].clone().sub(axis),y=axis.clone().cross(x);
      const angle=v=>Math.atan2(v.dot(y),v.dot(x));
      patch(ring.sort((a,b)=>angle(a)-angle(b)),tone(red,.54+.25*rand()));
    }
    ico.dispose();
  });
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geometry.computeVertexNormals();
  root.add(new THREE.Mesh(geometry,new THREE.MeshLambertMaterial({vertexColors:true, side:THREE.DoubleSide})));
  cube.dispose();
  for(const geo of forms.values()) geo.dispose();
  return root;
}
