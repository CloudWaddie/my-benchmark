import * as THREE from 'three';

export function build(memory = false) {
  const group = new THREE.Group(), positions = [], colors = [];
  const col = new THREE.Color();
  let seed = 1999;
  const rand = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  const pick = palette => palette[Math.floor(rand() * palette.length)];
  const enamel = memory ? 0x176063 : 0x3d5755;
  const lip = memory ? 0x348182 : 0x647975;
  const dark = memory ? 0x193c42 : 0x283838;
  const cream = memory ? 0xf6e4b8 : 0xbab49a;
  const ochre = memory ? 0xf1b03b : 0xae8858;
  const rust = [0x734533, 0x573b30, 0x9d5836, 0x814f3a, 0x493c32];
  const bolt = memory ? 0xa4ac99 : 0x866859;
  const wood = memory ? [0xae6736, 0xb77640, 0x975136] : [0x685449, 0x635043, 0x796452, 0x524a42];
  const pi = Math.PI;
  const add = (a,b) => a.map((v,i) => v+b[i]);
  const sub = (a,b) => a.map((v,i) => v-b[i]);
  const mul = (a,s) => a.map(v => v*s);
  const unit = a => mul(a,1/Math.hypot(...a));
  const cross = ([a,b,c],[x,y,z]) => [b*z-c*y,c*x-a*z,a*y-b*x];
  let locate = p => p;
  function tri(c,a,b,d,shade=1) {
    positions.push(...locate(a),...locate(b),...locate(d));
    col.setHex(c).multiplyScalar(shade);
    for (let i=0;i<3;i++) colors.push(col.r,col.g,col.b);
  }
  function quad(c,a,b,d,e,s=1) {
    tri(c,a,b,d,s); tri(c,d,e,a,s);
  }
  function prism(c,lo,hi,caps=true) {
    for (let i=0;i<lo.length;i++) {
      const j=(i+1)%lo.length;
      quad(c,lo[i],lo[j],hi[j],hi[i], i===0 ? .75 : i===3 ? .89 : 1);
    }
    if (caps) for (let i=2;i<lo.length;i++) {
      tri(c,lo[0],lo[i],lo[i-1],.82);
      tri(c,hi[0],hi[i-1],hi[i]);
    }
  }
  function box(c,x,y,z,w,h,d) {
    const face = t => [[x-w/2,y-h/2,t],[x+w/2,y-h/2,t],[x+w/2,y+h/2,t],[x-w/2,y+h/2,t]];
    prism(c,face(z-d/2),face(z+d/2));
  }
  function beam(c,a,b,r,n=6,caps=false) {
    const dir = unit(sub(b,a));
    const u = unit(cross(dir,Math.abs(dir[2])<.95 ? [0,0,1] : [1,0,0]));
    const v = cross(dir,u);
    const ring = Array.from({length:n},(_,i) => {
      const t=(i+.5)*2*pi/n;
      return add(mul(u,r*Math.cos(t)),mul(v,r*Math.sin(t)));
    });
    prism(c,ring.map(p=>add(p,a)),ring.map(p=>add(p,b)),caps);
  }
  function path(c,points,r,n=5) {
    for(let i=1;i<points.length;i++) beam(c,points[i-1],points[i],r,n);
  }
  function face(c,x,y,z,w,h) {
    quad(c,[x-w/2,y-h/2,z],[x+w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y+h/2,z]);
  }
  function chip(c,x,y,z,w,h) {
    const a=[x-w*.5,y+h*(rand()-.5),z], b=[x+w*.43,y+h*(rand()-.5),z];
    tri(c,a,b,[x+w*(rand()-.5),y-h*.51,z]);
    tri(c,b,a,[x+w*(rand()-.5),y+h*.45,z]);
    tri(c,[x-.22*w,y,z],[x+.16*w,y+.1*h,z],[x+w*(rand()-.5),y-h*(.37+rand()*.42),z-.0004]);
  }

  const X=-.56, end=1.74, sides=[-1,1];
  const bays=[X-end,X-end/3,X+end/3,X+end];
  const roof = z => 2.70-.46*z*z;
  const skin = (x,y,z) => [x,roof(z)+y,z];
  for(let j=0;j<14;j++) {
    const z=(j-7)*.15, t=z+.15;
    for(let i=0;i<6;i++){
      const x=X-1.96+i*(3.92/6), b=x+3.92/6;
      const c = (j===0 || j===13) ? enamel : cream;
      const shade=memory ? .98+rand()*.03 : .78+rand()*.25;
      const a=skin(x,0,z), d=skin(b,0,t);
      if(!memory && (i===1 && j===10 || i===4 && j===4)){
        const p=skin(x+.35,0,z),q=skin(b-.09,0,t);
        tri(c,a,p,skin(x,0,t)); tri(c,p,q,skin(x,0,t));
        tri(c,d,skin(b,0,z),skin(b-.16,-.09,z));
        tri(pick(rust),p,skin(x+.42,-.05,z),q);
      } else quad(c,a,skin(x,0,t),d,skin(b,0,z),shade);
      if(!memory && rand()<.55) {
        const s=x+.056+rand()**2*.43;
        const f=(u,v) => [s+u,roof(z)+.003+(roof(t)-roof(z))*v,z+.15*v];
        const a=f(-rand()*.045,rand()),p=f(rand()*.156,rand()),q=f(.008,rand());
        tri(pick(rust),a,p,q);
        tri(pick(rust),p,f(.047,rand()),q);
        for(let k=0;k<4;k++) {
          const r=rand()*.118, v=rand()*.75;
          tri(pick(rust),f(r,v),f(r+rand()*.039,v+.045),f(r,v+.195));
        }
      }
    }
    for (let i=0;i<=6;i++){
      const x=X-1.96+i*3.92/6;
      const edge=i===0 || i===6;
      const h=edge ? .127 : .045, w=edge ? .021 : .008;
      quad(edge?enamel:dark,skin(x,-h,z),skin(x,-h,t),skin(x,.012,t),skin(x,.012,z));
      quad(edge?lip:enamel,skin(x-w,.012,z),skin(x-w,.012,t),skin(x+w,.012,t),skin(x+w,.012,z));
      if(edge) quad(cream,skin(x+Math.sign(x-X)*.003,-.041,z),skin(x+Math.sign(x-X)*.003,-.041,t),
        skin(x+Math.sign(x-X)*.003,-.056,t),skin(x+Math.sign(x-X)*.003,-.056,z));
    }
  }
  box(enamel,X,2.28,.801,3.54,.118,.068);
  for(const s of sides) {
    const z=1.035*s;
    box(enamel,X,2.122,z,3.94,.154,.056);
    box(lip,X,2.196,z,3.964,.026,.082);
    face(cream,X,2.125,z+s*.03,3.93,.077);
    box(dark,X,2.051,z,3.95,.022,.074);
    box(dark,X,2.341,s*.801,3.82,.063,.076);
    for(let i=-6;i<=6;i++) face(bolt,X+i*.308,2.122,z+s*.033,.015,.016);
    if(!memory) {
      for(let k=0;k<47;k++){
        const x=X+(rand()-.5)*3.77;
        chip(pick(rust),x,2.121+(rand()-.5)*.07,z+s*(.034+k*.0001),.011+rand()**2*.151,.012+rand()*.068);
      }
      for(const u of [-1.42,.24,1.01]) {
        const x=X+u;
        tri(dark,[x,2.166,z+s*.04],[x-.041,2.117,z+s*.04],[x-.017,2.127,z+s*.04]);
        tri(dark,[x-.041,2.117,z+s*.04],[x-.015,2.12,z+s*.04],[x-.067,2.078,z+s*.04]);
      }
    }
    for(const f of sides) {
      const x=X+end*s, a=.8*f;
      box(enamel,x,1.178,a,.092,2.356,.092);
      box(lip,x+.037,1.182,a+.043,.018,2.31,.018);
      box(dark,x,.04,a,.205,.08,.205);
      box(memory?enamel:pick(rust),x,.159,a,.116,.195,.116);
      for (const y of [.27,1.044,2.035,2.29]) box(lip,x,y,a,.13,.038,.13);
      beam(enamel,[x,2.26,a],[x,2.177,f*1.037],.038);
      if(f===1) {
        const p = (u,v) => [x-u*s,2.248-v,.802];
        path(enamel,[p(0,.46),p(.055,.271),p(.15,.147),p(.28,.053),p(.46,0)],.029);
        beam(lip,p(.036,.178),p(.176,.037),.019);
      }
      if(!memory) for(let i=0;i<12;i++) chip(pick(rust),x,rand()*1.9+.31,a+f*(.047+i*.00012),rand()*.081,rand()*.265);
    }
  }
  for(let i=1;i<3;i++) box(enamel,bays[i],1.212,-.8,.055,2.268,.071);

  function wall(w,broken) {
    box(enamel,0,.543,0,w,.831,.034);
    for(const y of [.116,.939,1.045,2.102,2.29]) box(dark,0,y,0,w,.05,.058);
    for(const s of sides){
      face(cream,0,.879,s*.019,w-.075,.062);
      face(ochre,0,.819,s*.019,w-.075,.012);
      for(let i=-3;i<=3;i++) box(lip,i*w/8,.473,s*.02,.022,.565,.013);
      if (!memory) for (let j=0;j<26;j++) {
        const x=(rand()-.5)*(w-.17);
        chip(pick(rust),x,.183+Math.pow(rand(),2)*.69,s*(.024+j*.00009),.013+rand()*.106,rand()*.172);
      }
    }
    const gl=memory ? 0x406172 : 0x2c414a, shine=memory ? 0x68838a : 0x597074;
    const u=w/2-.028;
    face(gl,0,2.197,0,w,.172);
    for(let j=-1;j<=1;j++) box(enamel,w*j/4,2.193,0,.021,.18,.039);
    const p=(x,y) => [x*u,1.06+y*1.04,0];
    if(memory || !broken) {
      quad(gl,p(-1,0),p(1,0),p(1,1),p(-1,1));
      for(const s of sides){
        const q=(x,y) => [x*u,1.06+y*1.04,s*.002];
        tri(shine,q(-1,.7),q(-.32,1),q(-.47,1),.67);
        tri(shine,q(1,.14),q(1,1),q(.68,1),.54);
        if(!memory) for(let k=0;k<8;k++){
          const t=k*.79+.17*Math.sin(k*4);
          const len=.48+Math.sin(k*9.3)*.33;
          const a=i=>-.19+Math.cos(t)*len*i,b=i=>.417+Math.sin(t)*len*i*.44;
          const p=q(a(.33)+.057*Math.sin(6.67*k),b(.33));
          const r=q(a(.64),b(.64)+.048*Math.cos(2.3*k));
          tri(shine,q(-.19,.417),p,q(-.20,.427));
          tri(shine,p,r,add(p,[.003,.003,0]));
          tri(shine,r,q(a(1),b(1)),add(r,[.004,-.004,0]));
          tri(shine,p,q(a(.46)+.033,b(.36)),add(p,[.003,.002,0]));
        }
      }
    } else {
      const pts = [[-1,.27+rand()*.55],[-.92,.08],[-.66,rand()*.24],[-.53,.04],[-.24,rand()*.1],[.12,.018],[.63,rand()*.15],[.72,.072],[1,rand()*.52+.11]];
      const f=(x,y)=>p(broken*x,y);
      for(let i=1;i<pts.length;i++) {
        const [x,y]=pts[i-1], [a,b]=pts[i];
        quad(gl,f(x,0),f(a,0),f(a,b),f(x,y));
        quad(shine,f(x,y),f(a,b),f(a,b+.007),f(x,y+.007));
      }
      const h=.69+rand()*.25, x=.02+rand()*.64;
      tri(gl,f(1,1),f(x,1),f(.79,h));
      tri(gl,f(.79,h),f(1,.51),f(1,1));
      tri(shine,f(x,1),f(.79,h),f(.783,h-.012));
      tri(gl,f(-1,1),f(-rand()*.83,1),f(-.78,.78+rand()*.19));
    }
  }
  for (let i=0;i<3;i++) {
    locate=([x,y,z])=>[x+(bays[i]+bays[i+1])/2,y,z-.80];
    wall(end*2/3, [1,0,-1][i]);
  }
  for(const s of sides) {
    locate=([x,y,z])=>[X+s*(end+z),y,x];
    wall(1.60,s);
    for(let j=-3;j<=3;j++){
      const x=j*.19;
      beam(enamel,[x,2.292,0],[x,roof(x)-.035,0],.016);
      if(j!==3) beam(enamel,[x,roof(x)-.035,0],[x+.19,roof(x+.19)-.035,0],.025);
    }
    for(const k of sides) beam(enamel,[k*.57,roof(.57)-.035,0],[k*.78,2.34,0],.025);
  }
  locate=p=>p;
  for (const dx of [-1.15,0,1.15]) {
    const x=X+dx;
    box(dark,x,.412,-.319,.061,.071,.529);
    beam(dark,[x,.39,-.506],[x,.959,-.65],.039);
    for(const s of sides) {
      beam(enamel,[x,.423,-.307+s*.123],[x,.043,-.307+s*.225],.047);
      box(dark,x,.027,-.307+s*.221,.142,.054,.115);
    }
    if(dx) path(enamel,[[x,.398,-.108],[x,.619,-.128],[x,.665,-.192],[x,.682,-.586]],.025);
  }
  for(let i=0;i<8;i++){
    const seat=i<4, y=seat?.466:.58+(i-4)*.115, z=seat?-.48+i*.121:-.493-(i-4)*.031;
    const len=2.94-(memory?0:rand()*.085);
    box(pick(wood),X,y,z,len,seat?.046:.099,seat?.107:.046);
    for (const u of [-1.15,0,1.15]) {
      if(seat) beam(bolt,[X+u,y+.022,z],[X+u,y+.026,z],.011,5,true);
      else face(bolt,X+u,y,z+.024,.015,.015);
    }
    if(!memory) for(let k=0;k<13;k++) {
      const x=X+rand()*2.42-1.21, l=rand()*.217, d=(rand()-.5)*.082;
      const pt=(a,b)=>seat?[x+a,y+.025+k*.0001,z+d+b]:[x+a,y+d+b,z+.025+k*.0001];
      tri(pick([0x94745a,0x3a3631,0x453931]),pt(-l,0),pt(l,.004),pt(-l*.48,.011));
    }
  }

  locate=([x,y,z])=>[2.053+x+(memory?0:y*.045),y,z+.505];
  box(dark,0,.067,0,.254,.134,.254);
  beam(enamel,[0,.12,0],[0,2.612,0],.045,10,true);
  for(let i=0;i<8;i++) beam(i%2===0?cream:memory?enamel:pick(rust),[0,.15+i*.104,0],[0,.25+i*.104,0],.048,10);
  const yellow=memory?0xffcd41:0xc8ad6d, green=memory?0x1a6646:0x425845;
  const ring=(c,r,z,d)=>beam(c,[0,2.317,z],[0,2.317,z+d],r,32,true);
  ring(dark,.309,.045,.035);
  ring(enamel,.288,.036,.008);
  ring(yellow,.298,.081,.005);
  ring(green,.274,.087,.004);
  ring(yellow,.245,.092,.004);
  for(const s of sides) {
    face(green,s*.089,2.317,.098,.063,.319);
    box(bolt,0,2.317+s*.157,.036,.168,.027,.026);
  }
  face(green,0,2.317,.098,.115,.061);
  if(!memory) for(let i=0;i<38;i++){
    const a=rand()*pi*2, r=.291-rand()**2*.26;
    chip(pick(rust),r*Math.sin(a),2.317+r*Math.cos(a),.099+i*.0001,rand()*.046,rand()*.043);
  }
  for(const h of [1.14,1.62]) box(dark,0,h,.041,.251,.045,.045);
  box(dark,0,1.38,.094,.466,.644,.068);
  box(lip,0,1.38,.123,.449,.627,.026);
  face(cream,0,1.38,.138,.39,.566);
  if(memory) box(enamel,0,1.704,.119,.489,.028,.153);
  else {
    const ridge=[[-.244,1.704,.197],[.078,1.704,.197],[.174,1.668,.165],[.247,1.687,.172]];
    for(let i=1;i<ridge.length;i++){
      const a=ridge[i-1],b=ridge[i];
      quad(enamel,a,b,[b[0],1.71,.047],[a[0],1.71,.047]);
      quad(lip,a,b,add(b,[0,-.022,0]),add(a,[0,-.022,0]));
    }
  }
  face(enamel,0,1.612,.14,.358,.07);
  for(let j=0;j<3;j++){
    face(ochre,0,1.552-j*.15,.141,.359,.024);
    for(let k=0;k<6;k++) for(let m=0;m<5;m++){
      if(rand()<.17) continue;
      face(dark,-.15+m*.074,1.527-j*.15-k*.018,.143,.02+rand()*.036,.006);
    }
  }
  if(!memory){
    tri(0x696154,[-.19,1.10,.146],[.087,1.10,.146],[-.19,1.313,.146]);
    tri(0x968870,[-.19,1.313,.146],[.087,1.10,.146],[-.104,1.276,.199]);
    tri(pick(rust),[.11,1.69,.147],[.224,1.689,.147],[.222,1.49,.147]);
    tri(dark,[.11,1.69,.148],[.155,1.692,.148],[.222,1.49,.148]);
    for(let k=0;k<22;k++) chip(pick(rust),rand()*.4-.2,1.109+rand()*.539,.147+k*.0001,.045,rand()*.094);
  }

  locate=([x,y,z])=>[X+.56+x*.974+z*.225-(memory?0:y*.27),y,z*.974-x*.225-.064];
  const leather=memory?0xa83823:0x803e2d, piping=memory?0x643120:0x432e25;
  const brass=memory?0xe2ac55:0xab7443;
  const outline=[[-.194,.02],[.189,.02],[.209,.042],[.197,.253],[.175,.285],[-.166,.299],[-.201,.26],[-.206,.06]];
  prism(leather,outline.map(([x,y])=>[x,y,-.096]),outline.map(([x,y])=>[x,y,.081]));
  const flap=[[-.195,.265,.091],[-.189,.164,.115],[-.157,.133,.121],[.149,.127,.121],[.187,.16,.115],[.19,.261,.091]];
  for(let i=2;i<flap.length;i++) tri(memory?0xc14c29:0x975138,flap[0],flap[i-1],flap[i]);
  path(piping,flap,.006);
  path(piping,[[-.074,.289,0],[-.07,.33,0],[-.049,.344,0],[.042,.344,0],[.071,.322,0],[.071,.286,0]],.012);
  for(const s of sides){
    const x=s*.123;
    box(piping,x,.157,.116,.034,.212,.017);
    box(brass,x,.123,.127,.045,.041,.011);
    face(piping,x,.127,.134,.027,.019);
    path(piping,[[x,.256,-.086],[s*.211,.046,-.141],[s*.249,.017,-.025],[s*.211,.015,.103],[x,.04,.084]],.015);
  }
  box(piping,0,.203,.118,.105,.058,.012);
  face(cream,0,.203,.126,.086,.038);
  for(let i=0;i<6;i++) face(dark,-.028+i*.01,.202,.127,.005,rand()*.014+.003);
  if(!memory) for(let k=0;k<33;k++) {
    chip(pick(rust),rand()*.328-.164,.03+rand()*.077,.085+k*.0001,.04,.023);
    const y=.151+rand()*.105;
    chip(pick(rust),rand()*.334-.167,y,.124-(y-.133)*.21+k*.00003,.052,.022);
  }
  if(memory) {
    locate=([x,y,z])=>[X-.77+x,y+.496,z-.271];
    const base=[.177,.015,.066], knot=[.049,.024,.02];
    for(const s of sides) tri(0xcdb78e,knot,[-.135,.018,s*.034-.029],[-.119,.103,s*.073-.039]);
    for(let i=0;i<9;i++){
      const tip=[-.12-rand()*.128,.036+rand()*.077,rand()*.178-.136];
      beam(0x55753e,base,tip,.004,4);
      const c=pick([0xffdb6e,0xfff2d4,0xdc6144]);
      for(let j=0;j<5;j++){
        const p=t=>add(tip,[Math.sin(t)*.028,.013,Math.cos(t)*.028]);
        tri(c,tip,p(j*pi*.4),p(j*pi*.4+1.03));
      }
      beam(ochre,tip,add(tip,[0,.014,0]),.01,5,true);
    }
    box(leather,.046,.026,.021,.016,.032,.042);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geometry.computeVertexNormals();
  group.add(new THREE.Mesh(geometry,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide})));
  return group;
}
