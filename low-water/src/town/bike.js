import * as THREE from 'three';

export function build(memory = false) {
  const group = new THREE.Group();
  const pos = [], colors = [];
  const V = (x,y,z=0) => new THREE.Vector3(x,y,z);
  const C = (bright,drowned) => new THREE.Color(memory ? bright : drowned);
  const red=C(0xc02a20,0x804335), cream=C(0xffedbe,0xb6a887), steel=C(0xc2cbce,0x73685c),
    iron=C(0x555856,0x473931), black=C(0x28272a,0x333332), rubber=C(0x423936,0x51443c),
    hide=C(0x73392b,0x4e4038), blue=C(0x258ddd,0x648d9e), amber=C(0xff991e,0x936137),
    ruby=C(0xea2811,0x85362a), oxide=new THREE.Color(0x87472a), mud=new THREE.Color(0x958672);
  const tau = Math.PI*2;
  let seed = 1999;
  const rnd = () => ((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  function tri(a,b,c,material) {
    const p = a.clone().add(b).add(c).multiplyScalar(1/3);
    const color = material.clone();
    const n = b.clone().sub(a).cross(c.clone().sub(a)).normalize();
    if (!memory) {
      const crust = Math.sin(p.x*108 + p.y*37) + Math.cos(p.y*83 - p.z*106) + rnd()*1.6;
      if (material===red || material===steel || material===cream || material===iron) {
        if (crust>1.92) color.lerp(oxide,0.82);
        if (crust<-.97) color.lerp(iron,0.73);
      }
      color.lerp(mud,Math.max(0,.66-p.y*4)+.09*rnd());
    }
    color.multiplyScalar((1 + n.y*.12) * (memory ? .93+.1*rnd() : .74+.39*rnd()));
    for (const v of [a,b,c]) {
      pos.push(v.x,v.y,v.z);
      colors.push(color.r,color.g,color.b);
    }
  }
  function quad(a,b,c,d,col) {
    tri(a,b,c,col);tri(c,d,a,col);
  }
  function join(a,b,col,loop=true) {
    for(let i=0;i<a.length-(loop?0:1);i++){
      const j=(i+1)%a.length;
      quad(a[i],a[j],b[j],b[i],Array.isArray(col)?col[i]:col);
    }
  }
  function cap(r,col,flip=false) {
    for(let i=2;i<r.length;i++) tri(r[0],r[flip?i:i-1],r[flip?i-1:i],col);
  }
  function tube(path,r,col,sides=6,closed=false) {
    const pts=path.map(a=>V(...a));
    let prev, ax;
    pts.forEach((p,i)=>{
      const dir=(pts[i+1]||p).clone().sub(pts[i-1]||p).normalize();
      if (!ax) ax=Math.abs(dir.z)<.9?V(0,0,1):V(1,0);
      const ay=dir.clone().cross(ax).normalize();
      ax=ay.clone().cross(dir);
      const rad=Array.isArray(r)?r[i]:r;
      const ring=Array.from({length:sides},(_,j)=>{
        const t=j*tau/sides;
        return p.clone().addScaledVector(ax,Math.cos(t)*rad).addScaledVector(ay,Math.sin(t)*rad);
      });
      if(prev) {
        const finish=Array.isArray(col)?col[i-1]:col;
        join(prev,ring,finish);
        if(!memory && (finish===red || finish===cream || finish===steel) && rad>.008){
          const span=pts[i-1].distanceTo(p);
          for(let j=0;j<span*105;j++){
            const k=Math.floor(rnd()*ring.length), next=(k+1)%ring.length;
            const t=.12+.76*rnd(), u=.2+.6*rnd();
            const point=(t,u)=>prev[k].clone().lerp(ring[k],t).lerp(prev[next].clone().lerp(ring[next],t),u);
            const base=point(t,u);
            const out=base.clone().sub(pts[i-1].clone().lerp(p,t)).normalize().multiplyScalar(.0007);
            const scale=Math.min(.115,(.001+.005*rnd())/span);
            const shift=.05+rnd()*.15;
            quad(point(t-scale,u).add(out),point(t,u-shift).add(out),point(t+scale*1.32,u).add(out),point(t,u+shift).add(out),rnd()<.28?mud:iron);
          }
        }
      }
      if(closed && (!i || i===pts.length-1)) cap(ring,Array.isArray(col)?col[i?i-1:0]:col,!i);
      prev=ring;
    });
  }
  const rod=(a,b,r,col,sides=5,ends=false)=>tube([a,b],r,col,sides,ends);
  function box(x,y,z,w,h,d,col) {
    const r=[z-d/2,z+d/2].map(t=>[V(x-w/2,y-h/2,t),V(x+w/2,y-h/2,t),V(x+w/2,y+h/2,t),V(x-w/2,y+h/2,t)]);
    join(...r,col);cap(r[0],col,true);cap(r[1],col);
  }
  const wheelY=memory?.256:.246;
  for(const s of [-1,1]){
    const x=s*.484;
    const point=(a,r,z)=>[x+Math.cos(a)*r,wheelY+Math.sin(a)*r,z];
    const profile=[[.201,-.011],[.213,-.013],[.218,-.018],[.232,-.022],[.248,-.018],[.256,-.009],[.256,.009],[.248,.018],[.232,.022],[.218,.018],[.213,.013],[.201,.011]];
    let last;
    for(let i=0;i<=36;i++){
      const angle=i*tau/36;
      const slice=profile.map(([r,z])=>{
        const v=V(...point(angle,r,z));
        if (!memory) {
          v.z+=.003*Math.sin(angle*5+s);
          if(v.y<.02) {v.z*=1.27; v.y=Math.max(.001,v.y);}
        }
        return v;
      });
      if(last)join(slice,last,[steel,iron,cream,rubber,black,black,black,rubber,cream,iron,steel,iron]);
      last=slice;
    }
    rod([x,wheelY,-.041],[x,wheelY,.041],.019,steel,9,true);
    for(let i=0;i<24;i++){
      const a=i*tau/24;
      const side=i%2?1:-1;
      const start=point(a+(i%4<2?.86:-.86),.016,side*.029);
      if(!memory && (s<0?i===4:i===7)) rod(start,[x+.065,.133,-.023],.0013,iron,3);
      else rod(start,point(a,.204,side*.005),.00145,steel,3);
      if(i===4+(s+1)*6){
        const [u,v]=point(a,.15,0);
        rod(point(a,.119,0),point(a,.18,0),.012,amber,5,true);
        rod([u,v,-.013],[u,v,.013],.004,cream,5,true);
      }
    }
    let edge;
    const start=s>0?.86:.4, end=s>0?3.41:2.73;
    for(let i=0;i<=16;i++){
      const a=start+(end-start)*i/16;
      const bend=memory?0:Math.max(i-13,0)*(s<0?.001:.005);
      const slice=[[-.031,.258],[-.024,.271],[0,.275],[.024,.271],[.031,.258]].map(([z,r])=>V(...point(a,r+bend,z+bend)));
      if(edge)join(slice,edge,[red,cream,cream,red],false);
      edge=slice;
    }
    for(const z of [-1,1]){
      const hub=[x,wheelY,z*.042];
      rod(hub,point(end-.19,.266,z*.029),.0032,steel,4);
      rod(hub,[x,wheelY,z*.061],.012,iron,6,true);
      if(s>0)tube([hub,[.445,.288,z*.042],[.406,.402,z*.039],[.363,.54,z*.029],[.36,.55,0]],[.009,.011,.013,.015,.016],[steel,red,red,cream]);
      else {
        rod(hub,[-.214,.58,z*.013],.009,red);
        rod(hub,[-.105,.238,z*.028],.012,red);
      }
    }
  }

  tube([[-.105,.238],[-.152,.389],[-.159,.41],[-.175,.463],[-.214,.583],[-.222,.61]],.018,[red,steel,cream,red,cream],8,true);
  tube([[-.105,.238],[.012,.27],[.103,.304],[.157,.334],[.199,.367],[.286,.456],[.299,.47],[.309,.48],[.362,.546]],
    [.024,.024,.024,.024,.023,.022,.022,.022,.022],[red,red,red,red,red,cream,red,cream],8);
  tube([[-.166,.434],[-.043,.408],[.057,.404],[.132,.42],[.19,.453],[.338,.624]],.012,red);
  tube([[.368,.514],[.361,.538],[.35,.58],[.331,.65],[.32,.694],[.317,.705]],.025,[steel,red,cream,red,steel],9,true);
  rod([.348,.615,0],[.369,.62,0],.014,amber,6,true);
  rod([-.105,.238,-.049],[-.105,.238,.049],.03,iron,9,true);
  rod([-.485,wheelY-.03,.047],[-.105,.166,.047],.005,iron,4);
  tube([[-.484,wheelY,.048],[-.484,wheelY,.062]],.038,iron,10,true);
  tube([[-.105,.238,.037],[-.105,.238,.058],[-.105,.238,.062],[-.105,.238,.063]],
    [.078,.078,.061,.048],[iron,red,cream],16,true);
  const cover=[[-.52,.241],[-.493,.274],[-.123,.323],[-.074,.319],[-.035,.292],[-.016,.236],[-.041,.225],[-.082,.27],[-.48,.237]];
  const panel=[.032,.067].map(z=>cover.map(([x,y])=>V(x,y,z)).reverse());
  join(...panel,red);
  for(const t of THREE.ShapeUtils.triangulateShape(panel[1],[]))tri(...t.map(i=>panel[1][i]),red);
  rod([-.478,.257,.067],[-.115,.302,.067],.005,cream,4);
  for(const s of [-1,1]){
    const x=-.105+s*.105,y=.238-s*.064;
    rod([-.105,.238,0],[-.105,.238,s*.086],.016,steel,6,true);
    rod([-.105,.238,s*.078],[x,y,s*.078],.011,steel,6,true);
    rod([x,y,s*.071],[x,y,s*.17],.009,iron);
    for(const u of [-.025,.025]){
      box(x+u,y,s*.128,.018,.02,.083,black);
      box(x+u*1.36,y,s*.128,.003,.011,.053,amber);
    }
    box(x,y,s*.163,.06,.013,.009,steel);
  }
  tube([[-.168,.25,.03],[-.157,.215,.053],[-.272,.034,.206]],.009,iron,6);
  rod([-.272,.034,.205],[-.284,.037,.237],.011,black,6,true);

  const rackY=memory?.573:.559;
  for(const s of [-1,1]){
    const z=s*.064;
    tube([[-.484,wheelY,z*.85],[-.664,rackY,z],[-.324,.571,z],[-.484,wheelY,z*.85]],.005,steel,4);
    tube([[-.703,rackY,z],[-.321,.572,z],[-.292,.58,z*.74],[-.27,.61,0],[-.218,.608,0]],.0065,steel,5);
    tube([[-.62,rackY,z*.52],[-.608,rackY+.013,z*.52],[-.352,.584,z*.52],[-.322,.572,z*.52]],.0045,iron,4);
  }
  for(const x of [-.702,-.62,-.452,-.322]) {
    const y=rackY+(.572-rackY)*(x+.702)/.38;
    rod([x,y,-.064],[x,y,.064],.006,steel,5);
  }
  box(-.696,rackY-.02,0,.023,.043,.08,iron);
  box(-.711,rackY-.02,0,.012,.031,.067,ruby);
  rod([-.222,.603],[-.249,.686],.012,steel,8);
  for(const s of [-1,1]) {
    tube([[-.313,.679,s*.049],[-.298,.65,s*.034],[-.25,.655,0],[-.164,.685,s*.019]],.006,iron,4);
  }
  const saddle=[[-.101,.689,.025],[-.123,.683,.038],[-.196,.68,.041],[-.261,.682,.078],[-.31,.689,.085],[-.342,.698,.062],[-.351,.701,0]];
  const outline=[...saddle,...saddle.slice(0,-1).reverse().map(([x,y,z])=>[x,y,-z])].reverse();
  let seat;
  for(const [shrink,dy,col] of [[.94,-.014,iron],[1,.002,iron],[1,.007,cream],[.94,.023,hide],[.65,.032,hide]]){
    const loop=outline.map(([x,y,z])=>V(-.233+(x+.233)*shrink,y+dy,z*shrink));
    if(seat) join(seat,loop,col);
    else cap(loop,iron,true);
    seat=loop;
  }
  cap(seat,hide);
  if(!memory)tube([[-.325,.722,.024],[-.3,.728,.017],[-.288,.717,.036],[-.265,.714,.033],[-.247,.713,.036]],.004,black,3);

  tube([[.317,.7],[.292,.787],[.358,.81]],.013,steel,7);
  rod([.358,.81,-.024],[.358,.81,.024],.02,iron,7,true);
  for(const s of [-1,1]){
    tube([[.358,.81,0],[.361,.81,s*.066],[.346,.829,s*.105],[.311,.888,s*.152],[.276,.904,s*.18],[.181,.904,s*.233]],.011,steel,7);
    tube([[.284,.904,s*.176],[.273,.904,s*.183],[.185,.904,s*.231],[.172,.904,s*.238]],[.021,.017,.018,.021],[cream,hide,cream],8,true);
    tube([[.293,.895,s*.17],[.293,.866,s*.185],[.228,.855,s*.233]],.006,steel,5,true);
    tube([[.293,.883,s*.17],[.397,.848,s*.136],[.415,.773,s*.105],[.387,.677,s*.069],[.35,.53,s*.03]],.003,black,4);
  }
  tube([[.302,.9,.158],[.302,.924,.158],[.302,.94,.158],[.302,.949,.158]],[.011,.033,.029,.014],[iron,steel,steel],9,true);
  rod([.318,.93,.149],[.339,.93,.149],.008,iron,6,true);
  const tails=[[.172,.904,.239],[.15,.9,.259],[.125,.851,.251],[.112,.8,.238],[.101,.749,.259],[.081,.68,.269],[.087,.643,.259],[.067,.608,.253]];
  let ribbon;
  tails.forEach(([x,y,z],i)=>{
    const w=i===0?.006:.016;
    const u=Math.sin(i*.92)*w,v=Math.cos(i*.92)*w;
    if(memory) {x-=i*.013;y+=i*.005;}
    const loop=[V(x-u,y,z-v),V(x+.003,y+.006,z+.003),V(x+u,y,z+v)];
    if(ribbon)join(ribbon,loop,[blue,blue],false);
    ribbon=loop;
  });
  if(!memory)for(const p of ribbon)tri(p,p.clone().add(V(.004,0,.005)),p.clone().add(V(-.009,-.032*rnd(),.002)),blue);

  for(const s of [-1,1]){
    tube([[.484,wheelY,s*.054],[.508,.592,s*.068],[.609,.592,s*.068]],.0055,steel,5);
    rod([.35,.644,s*.017],[.456,.671,s*.075],.006,iron,5);
  }
  rod([.581,.599],[.607,.563],.007,steel);
  tube([[.58,.563],[.61,.563],[.639,.563],[.649,.563]],[.017,.037,.038,.031],[iron,steel,cream],10,true);
  const basket=(u,v,h)=>[.531+u*(.099+h*.029),.599+h*.193-(memory?0:Math.max(0,u+v-.6)*h*.032),v*(.105+h*.055)];
  const border=[[-1,-.8],[-.8,-1],[.8,-1],[1,-.8],[1,.8],[.8,1],[-.8,1],[-1,.8],[-1,-.8]];
  for(const h of [0,.13,.34,.55,.76,.95,1]){
    const rim= h===0 || h===1;
    tube(border.map(([u,v])=>basket(u,v,h)),rim?.0055:.0025,rim?cream:steel,rim?5:3);
  }
  for(const s of [-1,1]){
    for(let i=0;i<8;i++){
      const u=.8*(2*i/7-1);
      rod(basket(u,s,0),basket(u,s,1),.0026,steel,3);
      rod(basket(s,u,0),basket(s,u,1),.0026,steel,3);
      if(s===1)rod(basket(-1,u,0),basket(1,u,0),.003,iron,3);
    }
    rod(basket(0,s,.95),basket(0,s,1),.009,cream,5,true);
  }
  function daisy(center,normal,right,r){
    const p=V(...center), n=V(...normal).normalize(), u=V(...right), v=n.clone().cross(u);
    const petal=(a,b)=>p.clone().addScaledVector(u,r*Math.cos(a)*b).addScaledVector(v,r*Math.sin(a)*b);
    for(let i=0;i<6;i++){
      if(!memory && i===4)continue;
      const a=i*tau/6;
      const tip=petal(a,1.07);
      const l=petal(a-.34,.86),rgt=petal(a+.34,.86);
      quad(p,l,tip,rgt,cream);
    }
    rod(p.toArray(),p.clone().addScaledVector(n,.002).toArray(),r*.33,amber,7,true);
  }
  daisy([-.087,.296,.068],[0,0,1],[1,0,0],.018);
  daisy([-.055,.281,.068],[0,0,1],[1,0,0],.011);
  rod([.643,.6922,0],[.651,.691,0],.038,red,12,true);
  daisy([.652,.691,0],[1,-.15,0],[0,0,-1],.028);

  if(!memory){
    const reed = new THREE.Color(0x827350), kelp = new THREE.Color(0x57523c);
    for(let i=0;i<17;i++){
      const x=.45+.156*rnd(),z=.06+.046*rnd(),y=.61+rnd()*.048;
      tube([[x-.027,y+.018,z-.039],[x,y,z],[x+.026,.601,z+.009],[x+.037,.578-rnd()*.038,z+.02]],.002, i%3?kelp:reed,3);
    }
    for(let i=0;i<12;i++){
      const x=-.49+rnd()*.04,y=.21+rnd()*.048;
      tube([[x-.02,y+.029,.032],[x,y,.05],[x-.019,y-.021,.056],[x-.049,y-.039-rnd()*.066,.043]],.0018, i%3?kelp:reed,3);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geo.rotateX(.113);
  geo.computeBoundingBox();
  geo.translate(0,-geo.boundingBox.min.y,0);
  geo.computeVertexNormals();
  group.add(new THREE.Mesh(geo,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide})));
  return group;
}
