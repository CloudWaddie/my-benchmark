import * as THREE from 'three';

export function build(memory = false) {
  const room = new THREE.Group();
  const pos = [], col = [];
  let seed = 1999, frame = new THREE.Matrix4();
  const rnd = () => (seed = (1664525 * seed + 1013904223) >>> 0) / 4294967296;
  const pi = Math.PI, { cos, sin } = Math;
  const choose = (then, now) => memory ? then : now;
  const wood = choose(0x9f6035, 0x5d554d), grain = choose(0xcb9153, 0x8b8376);
  const dark = choose(0x583528, 0x393735), ink = choose(0x183b46, 0x27373b);
  const milk = choose(0xf3e8c9, 0xb3b09e), blue = choose(0x396976, 0x43575a);
  const red = choose(0xc02c22, 0x714237), brass = choose(0xc48b42, 0x97644b);
  const tint = (c, f) => new THREE.Color(c).multiplyScalar(f);
  const point = p => new THREE.Vector3(...p).applyMatrix4(frame);
  function at(x,y,z,angle,fn,rx=0,rz=0) {
    const saved = frame;
    frame = saved.clone().multiply(new THREE.Matrix4().makeRotationFromEuler(
      new THREE.Euler(rx,angle,rz,'YXZ')).setPosition(x,y,z));
    fn();
    frame = saved;
  }
  function face(color,...points) {
    const c = new THREE.Color(color);
    const p = points.map(point);
    for (let i=2; i<p.length; i++) {
      for (const v of [p[0],p[i-1],p[i]]) {
        pos.push(v.x,Math.max(0,v.y),v.z);
        col.push(c.r,c.g,c.b);
      }
    }
  }
  function box(c,x,y,z,w,h,d) {
    const p = (a,b) => [[x-a,y+b,z+d/2],[x+a,y+b,z+d/2],
      [x+a,y+b,z-d/2],[x-a,y+b,z-d/2]];
    const lo=p(w/2,-h/2), hi=p(w/2,h/2);
    for(let i=0;i<4;i++) {
      const j=(i+1)%4;
      face(tint(c,i%2?.81:1),lo[i],lo[j],hi[j],hi[i]);
    }
    face(tint(c,1.17),...hi);
    face(tint(c,.6),...lo.reverse());
  }
  function rod(c,a,b,r,s=r) {
    const v = new THREE.Vector3(...b).sub(new THREE.Vector3(...a));
    const h=v.length();
    at(...a,Math.atan2(v.x,v.z),()=>box(c,0,h/2,0,r,h,s),Math.acos(v.y/h));
  }
  function turned(x,y,z,n,profile,colors,start=0,count=n) {
    const ring = i => profile.map(([r,h])=>[x+r*cos(i*2*pi/n),y+h,z+r*sin(i*2*pi/n)]);
    for(let i=start;i<start+count;i++) {
      const a=ring(i), b=ring(i+1);
      for(let j=1;j<a.length;j++) {
        const q=[a[j-1],a[j],b[j],b[j-1]];
        if(!profile[j][0]) q.splice(2,1);
        if(!profile[j-1][0]) q.pop();
        face(colors[j-1],...q);
      }
    }
  }
  function wear(x,y,z,w,d,n) {
    for(let i=0;i<n;i++) {
      const a=x+(rnd()-.5)*w*.81, b=z+(rnd()-.5)*d;
      const h=y+.001+rnd()*.001;
      face(tint(rnd()<.45?dark:grain,.68+rnd()*.53),
        [a-w*.09,h,b],[a+w*.04*rnd(),h,b+.003+rnd()*.012],[a+w*.09*rnd(),h,b-.001]);
    }
  }
  function silt(x,y,z,w,h,n) {
    if(memory) return;
    for(let i=0;i<n;i++) {
      const a=x+w*(rnd()-.5)*.86, b=y+h*.22*rnd(), depth=z+.002+rnd()*.003;
      const color=tint(rnd()<.32?0x575950:0x898371,.68+.46*rnd());
      face(color,[a-w*.053*rnd(),b,depth],[a+w*.045*rnd(),b+.006,depth],
        [a+w*.047*rnd(),b+h*rnd()*.27,depth]);
    }
  }
  function sediment(x,z,w,d) {
    if(memory) return;
    for(let i=0;i<48;i++) {
      const a=x+w*(rnd()-.5), b=z+d*(rnd()-.5);
      const r=.013+.094*rnd()**2;
      const p=[a-r,.006,b], q=[a+r,.006,b-.018], t=[a,.006,b+r], u=[a,.007+r*.31,b+.004];
      const c=tint(0x776f62,.36+rnd());
      face(c,p,t,u);
      face(tint(c,.71),u,t,q);
      face(tint(c,.86),p,u,q);
    }
  }
  function finish(name) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
    geo.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}));
    mesh.name=name;
    room.add(mesh);
    pos.length=col.length=0;
  }
  function chair(x,z,angle,broken=false) {
    at(x,0,z,angle,()=>{
      for(const s of [-1,1]) {
        rod(wood,[s*.202,0,.2],[s*.175,.45,.17],.045);
        rod(wood,[s*.2,0,-.173],[s*.18,.45,-.17],.045);
        rod(grain,[s*.18,.428,-.17],[s*.194,.962,-.25],.047);
        rod(dark,[s*.186,.206,-.17],[s*.186,.206,.18],.026);
        box(wood,s*.175,.39,0,.043,.075,.388);
      }
      for(const k of [-1,0,1]) {
        if(!memory && broken && k===0) continue;
        box(tint(grain,1-.08*k),0,.447,k*.145,.443,.038,.142);
        if(!memory) wear(0,.466,k*.145,.43,.128,7);
        if(!memory && broken && k===1) continue;
        rod(wood,[k*.1,.45,-.17],[k*.1,.816,-.228],.041,.023);
      }
      box(dark,0,.396,.169,.368,.061,.04);
      box(wood,0,.254,-.17,.366,.028,.028);
      at(0,.865,-.23,0,()=>{
        box(wood,0,0,0,.424,.107,.04);
        for(const s of [-1,1]) {
          rod(grain,[0,.076,0],[s*.207,.046,0],.051,.057);
          rod(brass,[0,-.025,-.023],[s*.065,.012,-.023],.012,.009);
          rod(brass,[0,.04,-.023],[s*.065,.012,-.023],.012,.009);
        }
      },-.15);
    });
  }
  function bowl(x,y,z,broken) {
    turned(x,y,z,14,[[0,0],[.057,0],[.107,.047],[.122,.083],[.113,.084],[.092,.048],[.048,.012],[0,.012]],
      [ink,blue,milk,blue,milk,tint(milk,.8),tint(milk,.65)],broken?3:0,broken?9:14);
    if(broken) for(let i=0;i<8;i++) {
      const a=x+(rnd()-.5)*.26,b=z+.076+rnd()*.14;
      face(i%3?milk:blue,[a-.04,y+.004,b],[a+.018,y+.018*rnd(),b+.037],[a+.022,y+.003,b-.023]);
    }
  }
  function mug(x,z,angle,c) {
    at(x,.81,z,angle,()=>{
      turned(0,0,0,12,[[.043,0],[.052,.084],[.053,.099],[.047,.099],[.045,.075],[0,.075]],
        [c,milk,c,milk,0x392419]);
      rod(c,[.047,.08,0],[.083,.076,0],.012);
      rod(c,[.083,.076,0],[.081,.033,0],.013);
      rod(c,[.081,.033,0],[.044,.02,0],.012);
    });
  }
  function table() {
    for(const s of [-1,1]) {
      for(const t of [-1,1]) {
        const x=s*.88,z=t*.385;
        box(wood,x,.391,z,.092,.727,.092);
        box(dark,x,.052,z,.107,.104,.107);
        box(grain,x,.575,z,.113,.032,.113);
        silt(x,.106,z+.046,.089,.2,10);
      }
      box(wood,s*.88,.68,0,.059,.148,.765);
      box(dark,0,.685,s*.39,1.764,.136,.064);
      box(wood,0,.68,s*.432,.682,.108,.031);
      box(brass,0,.682,s*.464,.094,.036,.039);
    }
    for(let i=-2;i<=2;i++) {
      const d=.206, z=i*d;
      const w=1.03-(memory?0:rnd()*.038);
      box(tint(grain,.77+rnd()*.3),0,.778,z,w*2,.064,d-.003);
      wear(0,.81,z,w*2,d,choose(5,18));
      if(!memory) for(const s of [-1,1]) {
        const b=z+(rnd()-.5)*.158;
        face(dark,[s*w,.813,b],[s*w,.813,b+.016],[s*(w-.32*rnd()),.813,b+.019]);
        face(dark,[s*w,.814,b],[s*w,.814,b+.016],[s*(w+.001),.756,b+.003]);
      }
    }
    bowl(-.54,.81,-.085,!memory);
    if(memory) {
      mug(-.165,.305,.39,blue);
      mug(.575,-.162,pi-.69,red);
      at(.26,.816,.22,.42,()=>{
        for(const s of [-1,1]) {
          turned(-.076,0,s*.025,9,[[.024,0],[.024,.009],[.015,.009],[.015,0]],[ink,ink,ink]);
          rod(ink,[-.065,.004,s*.021],[0,.004,0],.012,.007);
          face(0xc7c4b0,[0,.007,-.009],[0,.007,.009],[.118,.007,s*.033]);
        }
        box(brass,0,.012,0,.011,.006,.011);
      });
    } else {
      bowl(.653,.81,.115,true);
      bowl(-.706,.006,.777,true);
    }
  }
  function hutch() {
    const paint=choose(0x577670,0x475455);
    for(let i=-4;i<=4;i++)
      box(tint(paint,.45+rnd()*.3),i*.201,1.453,-.148,.199,1.283,.042);
    box(dark,0,.441,0,1.854,.741,.436);
    box(paint,0,.093,0,1.896,.092,.494);
    box(grain,0,.834,0,1.94,.077,.53);
    for(const s of [-1,1]) {
      box(paint,s*.926,1.464,0,.056,1.26,.337);
      box(paint,s*.49,.46,.241,.816,.635,.048);
      box(tint(paint,.76),s*.49,.46,.272,.671,.49,.025);
      silt(s*.49,.22,.285,.671,.31,30);
      box(brass,s*.173,.588,.306,.05,.05,.059);
      box(paint,s*.89,2.089,0,.135,.121,.382);
    }
    for(const y of [1.29,1.682,2.12]) {
      box(paint,0,y,0,y>2?2.01:1.86,.044,.392);
      box(tint(grain,.8),0,y+.01,.192,1.866,.017,.014);
    }
    box(paint,0,2.17,0,2.053,.054,.442);
    for(let i=0;i<choose(5,3);i++) {
      at(-.68+i*.315,1.458,-.047,0,()=>{
        turned(0,0,0,14,[[.102,-.021],[.148,.012],[.131,.012],[.106,.004],[0,.004]],
          [blue,milk,blue,milk],i===2&&!memory?4:0,i===2&&!memory?10:14);
      },pi/2-.2);
    }
    for(const y of [.873,1.704]) for(let i=0;i<6;i++) {
      if(!memory && (i+(y>1?1:0))%3===0) continue;
      const x=-.731+i*.273, h=.144+rnd()*.155;
      const c=[blue,wood,milk,ink][(i+(y>1?0:1))%4];
      turned(x,y,.028,8,[[.062,0],[.074,h*.72],[.05,h*.85],[.051,h],[0,h]],[c,c,brass,dark]);
      if(i%2) box(tint(milk,.83),x,y+h*.42,.098,.073,.056,.011);
    }
  }
  at(-3.22,0,.62,pi/2,()=>{
    table();
    chair(-1.328,-.039,1.28);
    chair(1.36,.118,-1.84,true);
    chair(.106,.811,pi+.158);
    sediment(-.637,.746,1.347,.733);
    sediment(.725,-.322,1.39,.731);
  });
  at(-4.382,0,-.67,pi/2,hutch);
  finish('Kitchen');

  function crate(x,y,z,w,h,d,angle,open=false) {
    at(x,y,z,angle,()=>{
      const c=tint(choose(0xbb905d,0x70675b),.77+rnd()*.41);
      if(memory) {
        if(!open) {
          box(c,0,h/2,0,w,h,d);
          box(0xd0ad75,0,h,0,w+.005,.006,.08);
          for(const s of [-1,1]) box(0xd0ad75,s*w/2,h-.064,0,.006,.131,.08);
        } else {
          box(dark,0,.023,0,w,.046,d);
          for(const s of [-1,1]) {
            box(c,0,h/2,s*d/2,w,h,.018);
            box(c,s*w/2,h/2,0,.018,h,d);
            at(s*w/2,h,0,0,()=>box(c,0,.129,0,.011,.258,d-.012),0,-s*.55);
            if(s<0) at(0,h,-d/2,0,()=>box(c,0,.117,0,w,.011+.223,.014),-.77);
          }
        }
        box(milk,-w*.248,h*.569,d/2+.012,.178,.108,.009);
        box(ink,-w*.284,h*.596,d/2+.018,.093,.012,.003);
        box(ink,-w*.309,h*.542,d/2+.018,.048,.008,.003);
      } else {
        const k=3;
        for(const s of [-1,1]) {
          box(dark,s*(w/2-.029),h*.5,0,.05,h,d-.04);
          for(let i=0;i<k;i++) {
            if(open&&i===2&&s<0) continue;
            box(tint(c,.72+rnd()*.42),0,(i+.5)*h/k,s*(d/2-.025),w,h/k-.012,.047);
            if(s===1) silt(0,i*h/k+.012,d/2,w,h*(i===0?.246:.134),12);
          }
          for(const t of [-1,1]) box(wood,s*(w/2-.062),h*.5,t*(d/2-.065),.076,h,.075);
          box(tint(grain,.84),s*(w/2-.09),h*.5,d/2,.066,h-.008,.031);
        }
        box(dark,0,.032,0,w-.09,.05,d-.072);
        if(!open) {
          box(c,0,h-.023,0,w-.087,.046,d-.096);
          wear(0,h,0,w-.1,d-.1,9);
          rod(wood,[-w*.401,.042,d/2+.021],[w*.401,h-.04,d/2+.021],.077,.037);
        }
      }
      box(ink,w*.24,h*.74,d/2+.014,.131,.035,.008);
    });
  }
  function lamp() {
    turned(0,0,0,12,[[.143,0],[.138,.037],[.042,.072],[.03,.131],[.017,.14],[.016,.598]],
      [ink,brass,ink,brass,ink]);
    for(let i=0;i<36;i++) {
      if(!memory && [3,4,9,23,25].includes(i)) continue;
      const p=(k,r,h)=>[(r+k%2*.02)*cos(k*pi/18),h,(r+k%2*.02)*sin(k*pi/18)];
      const bottom=k=>.494+choose(0,.028*sin(19*k));
      const a=bottom(i), b=bottom(i+1);
      face(tint(milk,.66+i%2*.34),p(i,.286,a),p(i,.164,.84),p(i+1,.164,.84),p(i+1,.286,b));
      face(red,p(i,.288,a),p(i,.286,a+.016),p(i+1,.286,b+.016),p(i+1,.288,b));
    }
    turned(0,0,0,18,[[.183,.826],[.183,.847]],[brass]);
    rod(brass,[.101,.612,.102],[.101,.367,.102],.005);
    box(brass,.101,.351,.102,.021,.042,.021);
  }
  function horse() {
    const c=choose(0xe1b971,0x938574);
    box(blue,0,.117,0,.629,.045,.169);
    for(const s of [-1,1]) {
      for(const t of [-1,1]) {
        const off=!memory&&t===1&&s===1;
        at(s*.219,off?.025:.091,off?.259:t*.095,0,()=>{
          turned(0,0,0,11,[[0,-.025],[.091,-.025],[.091,.025],[.032,.025],[.026,.033],[0,.033]],
            [red,wood,red,brass,ink]);
        },off?0:t*pi/2);
        rod(c,[s*.184,.146,t*.044],[s*.116,.341,t*.044],.062,.055);
        box(ink,s*.181,.162,t*.044,.07,.045,.059);
      }
    }
    const profile=[[-.201,.308],[-.172,.453],[.025,.43],[.133,.636],[.224,.652],[.326,.536],[.275,.477],[.185,.496],[.164,.313],[-.04,.269]];
    const p=(i,z)=>[...profile[i],z];
    for(let i=0;i<profile.length;i++) {
      const j=(i+1)%profile.length;
      face(i===2?dark:c,p(i,-.069),p(i,.069),p(j,.069),p(j,-.069));
    }
    for(const s of [-1,1]) {
      const z=s*.069;
      for(const section of [[0,1,2,8,9],[2,3,4,7,8],[4,5,6,7]])
        face(c,...(s>0?section.reverse():section).map(i=>p(i,z)));
      rod(dark,[.22,.596,z],[.22,.596,z+s*.009],.023);
      rod(c,[.169,.626,s*.042],[.153,.702,s*.052],.033);
      rod(red,[.278,.571,z],[.226,.488,z],.021,.007);
      box(red,-.045,.419,z,.127,.09,.021);
      box(brass,-.045,.394,z+s*.014,.081,.012,.011);
    }
    for(let i=0;i<5;i++) rod(dark,[.124-i*.021,.61-i*.039,0],[.054-i*.019,.567-i*.038,0],.046,.09);
    rod(dark,[-.166,.408,0],[-.285,.326,0],.048);
    rod(dark,[-.285,.326,0],[-.307,.201,0],.057);
    if(!memory) {
      rod(ink,[.039,.441,.071],[.012,.376,.071],.011,.005);
      rod(ink,[.012,.376,.071],[.045,.34,.071],.009,.005);
      rod(ink,[.045,.34,.071],[.015,.283,.071],.008,.005);
    }
  }
  function cloth() {
    const path=[[.03,-.249],[.063,-.148],[.045,-.059],[.015,.021],[-.064,.036],[-.299,.045],[-.325,.047],[-.35,.046],[-.37,.044],[-.409,.049]];
    function vertex(i,k) {
      const [y,z]=path[k], f=(sin(i*2.27)+.5*cos(i*.932))*.014;
      return [i*.037+.037*sin(y*4),y+f*(k<4?1:.6),z+f];
    }
    for(let i=-6;i<6;i++) for(let k=0;k<path.length-1;k++) {
      if(!memory && (k>5 || (k>3 && i%4===0))) continue;
      const c=k===5||k===7?milk:red;
      face(tint(c,.87+sin(i*1.4)*.153),vertex(i,k),vertex(i,k+1),vertex(i+1,k+1),vertex(i+1,k));
    }
    if(memory) for(const s of [-1,1]) {
      const a=[s*.177,.035,-.117],b=[s*.287,.041,.038],c=[s*.326,-.227,.081];
      rod(red,a,b,.113,.093);
      rod(red,b,c,.117,.081);
      box(tint(red,.69),c[0],-.238,.081,.103,.053,.062);
      box(milk,c[0],-.217,.081,.107,.012,.067);
    }
  }
  at(3.527,0,0,-pi/2,()=>{
    crate(-1.84,0,-.456,1.093,.688,.796,.041);
    crate(-1.836,.688,-.453,.873,.627,.763,-.069);
    crate(-.594,0,-.441,1.202,.618,.754,-.027);
    crate(-.558,.618,-.457,1.09,.554,.763,.038);
    crate(-.502,1.172,-.493,.938,.625,.658,-.071);
    crate(.6,0,-.429,1.096,.731,.826,.036);
    crate(.57,.731,-.45,.91,.518,.652,-.079);
    at(.629,1.249,-.426,0,lamp);
    crate(1.849,0,-.394,1.212,.723,.738,.033);
    crate(1.89,.723,-.414,.904,.587,.688,-.046,true);
    for(let i=0;i<6;i++) at(1.59+i*.091,1.119,-.323,0,()=>{
      const h=[.418,.483,.461,.552,.506,.569][i];
      box([blue,wood,red,ink,milk,wood][i],0,h/2,0,.083,h,.32);
      box(brass,0,h*.76,.161,.076,.02,.008);
    },0,-.071);
    at(-1.1,0,.558,-.075,()=>{
      crate(0,0,0,1.131,.724,.796,0,true);
      for(let i=0;i<3;i++) box([blue,grain,ink][i],0,.443+.093*i,0,.909,.09,.699);
      at(.087,.725,.398,0,cloth);
    });
    crate(.284,0,.611,1.068,.541,.828,.082);
    at(.263,.542,.601,-.212,horse);
    sediment(1.48,.426,1.649,.72);
    sediment(-1.095,1.15,1.493,.292);
    if(!memory) for(let i=0;i<16;i++) {
      at(.887+rnd()*1.041,.025,.276+rnd()*.845,rnd()*pi,()=>box(i%3===0?grain:dark,0,0,0,.085+.31*rnd(),.025,.043));
    }
  });
  finish('Moving day');
  return room;
}
