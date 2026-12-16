import * as THREE from 'three';

export function build(memory = false) {
  const group = new THREE.Group();
  const pos = [], colors = [];
  const { sin, cos, PI } = Math;
  const vec = (x, y, z) => new THREE.Vector3(x, y, z);
  const ring = (n, f) => Array.from({length:n}, (_, i) => f(i * 2 * PI / n, i));
  const at = (a, r, y, t = 0) => vec(sin(a)*r + cos(a)*t, y, cos(a)*r - sin(a)*t);
  const mix = (p,q,t) => p.clone().lerp(q,t);
  let seed = 27051999;
  const rand = () => (seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 4294967296;
  const vary = (d = .1) => 1 + (rand()*2 - 1)*d;
  const limestone = memory ? 0xcfc3a4 : 0x929489;
  const edge = memory ? 0xe3d6b7 : 0xb2b3a4;
  const shadow = memory ? 0x938570 : 0x5e675f;
  const silt = 0x695f51, fissure = 0x342f2a;
  const bronze = memory ? 0x6a5b3e : 0x43645c;
  const patina = memory ? 0x988253 : 0x628477;
  const dark = memory ? 0x493e2e : 0x2b4543;
  const water = 0x5e9c96, foam = 0xc7e5cf;
  const tint = new THREE.Color();
  function face(c,k,a,b,d,e) {
    tint.set(c).multiplyScalar(k);
    for (const p of e ? [a,b,d,a,d,e] : [a,b,d]) {
      pos.push(p.x,p.y,p.z);
      colors.push(tint.r,tint.g,tint.b);
    }
  }
  function fan(loop,p,c,k=1) {
    loop.forEach((q,i) => face(c,k*vary(.07),q,loop[(i+1)%loop.length],p));
  }
  function link(lo,hi,c,k=1) {
    lo.forEach((p,i) => {
      const j = (i+1)%lo.length;
      face(c,k*vary(memory ? .04 : .1),p,lo[j],hi[j],hi[i]);
    });
  }
  function turn(n,profile,offset=0) {
    let prev;
    for (const [r,y,c,k] of profile) {
      const loop = ring(n,a => at(a+offset,r,y));
      if (prev) link(prev,loop,c,k);
      prev = loop;
    }
  }
  function sweep(path,c,n=6,normal=vec(0,0,1)) {
    let last;
    path.forEach(([p,r,w=r,k=1],i) => {
      const axis = path[Math.min(i+1,path.length-1)][0].clone().sub(path[Math.max(i-1,0)][0]).normalize();
      const side = axis.clone().cross(normal).normalize();
      const up = side.clone().cross(axis);
      if (!r) { fan(last,p,c,k); return; }
      const row = ring(n,a => p.clone().addScaledVector(side,cos(a)*r).addScaledVector(up,sin(a)*w));
      if (last) link(last,row,c,k);
      else fan(row,p,c,.84);
      last = row;
    });
  }
  function blade(a,b,left,right,peak,c,k=1) {
    fan([a,left,b,right],peak,c,k);
  }
  const phase = PI/8, oct = cos(phase);
  const sideProfile = [
    [2.51,-.03],[2.51,.079,shadow,.72],[2.478,.115,limestone,.77],[2.39,.125,limestone,.9],
    [2.39,.159,shadow,.8],[2.337,.19,limestone],[2.337,.202,shadow,.55],
    [2.31,.215,shadow],[2.31,.565,limestone,.84],[2.34,.588,shadow,.65],
    [2.34,.618,limestone,.75],[2.407,.632,shadow,.8],[2.436,.666,limestone],
    [2.436,.747,limestone],[2.4,.779,edge],[2.099,.779,edge,.92],
    [2.069,.746,limestone],[2.069,.674,shadow],[2.11,.636,shadow,.64],[2.11,.117,shadow,.78]
  ];
  ring(8,(a,i) => {
    const point = (x,y,d=0) => at(a,2.31*oct+d,y,x);
    const line = sideProfile.map(([r,y],j) => {
      const joint = (j<11 ? .185 : -.475) + .012*sin(8*i);
      const u = r*sin(phase);
      const lift = !memory && j>=12 ? .005*sin(i*13) : 0;
      return [-u,joint-.007,joint+.007,u].map(t=>at(a,r*oct,y+lift,t));
    });
    for(let j=1;j<line.length;j++){
      const [,,c,k=1] = sideProfile[j];
      for(let b=0;b<3;b++) {
        face(b===1 ? shadow : c,b===1?.47:k*vary(memory?.03:.1),line[j-1][b],line[j-1][b+1],line[j][b+1],line[j][b]);
      }
    }
    const center = point(0,.39,.025);
    const disc = (r,d) => ring(16,t=>point(r*sin(t),.39+r*cos(t),d));
    link(disc(.169,.002),disc(.151,.025),edge);
    fan(disc(.151,.025),center,shadow,.68);
    ring(8,(t,j) => {
      const weather = !memory && (j+i)%5===1 ? .63 : 1;
      const petal = (r,x,d) => point(r*sin(t)+x*cos(t),.39+r*cos(t)-x*sin(t),d);
      blade(petal(.018,0,.027),petal(.144*weather,0,.029),petal(.099*weather,-.037,.027),
        petal(.099*weather,.037,.027),petal(.091*weather,0,.052*weather),limestone);
    });
    fan(ring(8,t=>point(.037*sin(t),.39+.037*cos(t),.047)),point(0,.39,.065),edge);
    for(const sign of [-1,1]) {
      const rim = (inset,d) => [[.2+inset,0],[.31+inset,-.124+inset],[.766-inset,-.124+inset],
        [.826-inset,0],[.766-inset,.124-inset],[.31+inset,.124-inset]].map(([x,y])=>point(x*sign,y+.39,d));
      link(rim(0,.002),rim(.019,.021),limestone);
      link(rim(.019,.021),rim(.034,.003),shadow);
      for (const s of [-1,1]){
        const q=(x,y,d)=>point(sign*x,.39+s*y,d);
        blade(q(.29,0,.005),q(.728,.065,.005),q(.555,.012,.005),q(.443,.061,.005),q(.526,.041,.038),limestone,.93);
      }
    }
    if (!memory) {
      for (let j=0;j<13;j++){
        const x=(rand()-.5)*1.68,w=.012+rand()**3*.128;
        face(rand()<.4 ? 0x636852 : 0x74796a,vary(),point(x-w,.564,.002),point(x+w,.564,.002),
          point(x+w*.45,.559-rand()**2*.325,.002),point(x-w*.4,.543,.002));
      }
      for(let j=0;j<10;j++) {
        const x=(rand()-.5)*1.535, w=.011+rand()**3*.112;
        const stain = (t,y) => at(a,2.11*oct-.003,y,t);
        const chip = (t,z) => at(a,2.4*oct-z,.78+.005*sin(i*13),t);
        const col = rand()<.35 ? 0x757854 : 0x828372;
        face(col,vary(),chip(x-w,0),chip(x+w,0),chip(x+w*.75,.018+rand()**3*.104),chip(x-w*.6,.024));
        face(col,.42,stain(x-w,.634),stain(x+w,.634),stain(x+w*.31,.566-rand()*.33),stain(x-w*.57,.61-rand()*.15));
        const base = (t,y) => at(a,2.51*oct+.003,y,t);
        face(col,.41,base(x-w*1.5,.002),base(x+w*1.5,.002),base(x+w*.53,.021+rand()*.057),base(x-w,.032));
      }
    }
  });
  if (!memory) {
    const fault = [[2.11,.367,.29],[2.11,.636,.378],[2.069,.674,.36],[2.069,.746,.345],[2.099,.779,.354],
      [2.237,.779,.402],[2.271,.779,.381],[2.339,.779,.42],[2.4,.779,.403],[2.436,.747,.426],
      [2.436,.666,.48],[2.407,.632,.464],[2.34,.618,.462],[2.34,.588,.464],[2.31,.565,.461],
      [2.31,.451,.38],[2.31,.397,.397],[2.31,.348,.346],[2.31,.29,.351],[2.31,.215,.261],
      [2.337,.202,.257],[2.337,.19,.265],[2.39,.159,.24],[2.39,.125,.25]];
    let last;
    fault.forEach(([r,y,x],i)=>{
      const w = .003+.017*sin(PI*i/fault.length)*vary(.62);
      const z = r*oct+(i<4?-.004:i<8?0:i>=15&&i<=18?.043:.005);
      const row=[-1,1,1.59].map(t=>vec(x+w*t,y+(i>=3&&i<=9?.004:0),z));
      if(last) for(let j=0;j<2;j++) face(j?edge:fissure,1,last[j],last[j+1],row[j+1],row[j]);
      last=row;
    });
  }
  turn(16,[
    [.68,.12],[.68,.289,shadow],[.625,.341,limestone],[.538,.357,edge],
    [.538,.419,shadow],[.481,.48,limestone],[.408,.493,edge],[.408,.528,shadow],
    [.354,.552,limestone],[.38,.628,limestone],[.359,.662,edge],[.33,.686,shadow],
    [.347,.76,shadow],[.403,.858,limestone,.84],[.401,.909,limestone],[.342,.994,limestone],
    [.261,1.091,limestone],[.235,1.181,limestone],[.232,1.254,shadow],
    [.28,1.275,shadow],[.292,1.306,limestone],[.28,1.34,edge],[.27,1.36,shadow],
    [.27,1.408,limestone],[.398,1.471,shadow],[.431,1.513,limestone],[.424,1.55,shadow]
  ]);
  ring(16,a=>{
    blade(at(a,.347,.739),at(a,.238,1.16),at(a-.17,.41,.898),at(a+.17,.41,.898),at(a,.441,.92),edge,.87);
  });
  turn(24,[
    [.39,1.514],[.657,1.586,shadow],[.845,1.684,limestone,.8],[.931,1.764,limestone],
    [.931,1.8,shadow],[.96,1.828,limestone],[.976,1.893,limestone],[.994,1.901,shadow],
    [1.021,1.932,limestone],[1.021,1.964,limestone],[.998,1.981,edge],[.886,1.981,edge],
    [.866,1.951,limestone],[.852,1.823,shadow],[.722,1.772,shadow],[.24,1.772,shadow]
  ],PI/24);
  ring(24,a=>{
    const rib = (r,y,w) => [at(a-w,r,y),at(a,r+.013,y-.026),at(a+w,r,y)];
    const layers = [rib(.42,1.519,.025),rib(.65,1.58,.108),rib(.839,1.676,.122),rib(.926,1.776,.046)];
    for(let j=1;j<layers.length;j++)for(let h=0;h<2;h++)face(limestone,h?.89:1.03,layers[j-1][h],layers[j-1][h+1],layers[j][h+1],layers[j][h]);
  });
  ring(4,a=>{
    const p = (x,y,z) => at(a,z,y,x);
    const oval = (r,z) => ring(12,t=>p(sin(t)*r,1.862+cos(t)*r*.882,z));
    link(oval(.134,.943),oval(.114,1.003),dark);
    fan(oval(.114,1.003),p(0,1.862,1.049),bronze);
    link(oval(.069,1.013),oval(.046,1.126),bronze);
    link(oval(.046,1.126),oval(.054,1.153),patina);
    fan(oval(.054,1.153),p(0,1.862,1.14),dark,.39);
  });
  turn(12,[
    [.282,1.739],[.282,1.945,shadow],[.253,1.982,edge],[.205,1.982,limestone],
    [.205,2.03,dark],[.162,2.106,bronze],[.098,2.18,bronze],[.074,2.36,dark],[.027,2.466,bronze]
  ]);
  const bird = (x,y,z=0) => at(1.156,x,y,z);
  const wingAxis = bird(0,0,1);
  function cast(points,c,n=8) {
    sweep(points.map(([x,y,r,w,z,k])=>[bird(x,y,z),r,w,k]),c,n,wingAxis);
  }
  ring(9,(a,i)=>{
    const h = 2.34 + .11*sin(14*i);
    const leaf = (r,y,w=0) => at(a+.9*(y-2),r,y,w);
    blade(leaf(.152,2.06),leaf(.184+.074*sin(i*5),h),leaf(.137,2.241,-.063),leaf(.137,2.241,.063),leaf(.181,2.247),patina,.9);
  });
  for (const side of [-1,1]) {
    cast([[-.021,2.165,.056,.038,side*.063],[-.068,2.306,.046,.039,side*.072],
      [-.163,2.423,.038,.039,side*.087],[.007,2.581,.074,.048,side*.079]],bronze,6);
  }
  cast([[-.535,2.371,.032,.098],[-.334,2.479,.083,.119],[-.143,2.566,.144,.153],
    [.032,2.629,.173,.164],[.166,2.689,.166,.138],[.237,2.758,.104,.1],
    [.221,2.824,.078,.081],[.142,2.917,.062,.067],[.132,2.992,.059,.061],
    [.159,3.064,.059,.064],[.24,3.125,.063,.066],[.295,3.15,.089,.078],
    [.365,3.16,.102,.085],[.45,3.164,.061,.062],[.486,3.167,0]],bronze,10);
  cast([[.409,3.164,.052,.053],[.502,3.18,.034,.033],[.772,3.27,0]],patina,6);
  for (const side of [-1,1]){
    cast([[.33,3.19,.041,.04,side*.032],[.226,3.211,.024,.026,side*.054],[.056,3.151,0,0,side*.092]],dark,5);
    const eye = bird(.393,3.188,side*.079);
    fan(ring(8,t=>bird(.393+sin(t)*.022,3.188+cos(t)*.017,side*.075)),eye,0x211e17);
    const section = [
      [.05,.14,-.31,2.66],[.214,.143,-.36,2.786],[.364,.094,-.356,2.99],
      [.509,-.008,-.344,3.176],[.676,-.101,-.37,3.29],[.872,-.267,-.372,3.361]
    ];
    const wing = (s,f,d=0) => {
      const j = Math.max(0,Math.min(4,Math.floor(s)));
      const [span,lead,back,y] = section[j].map((x,h)=>x+(section[j+1][h]-x)*(s-j));
      return bird(lead+(back-lead)*f + .046*side*span,
        y - .13*f + d + side*span*.112, side*(span-d*.7));
    };
    const rows = section.map((_,j)=>[wing(j,0),wing(j,.36,.062),wing(j,1),wing(j,.36,-.052)]);
    for(let j=1;j<rows.length;j++)link(rows[j-1],rows[j],bronze);
    fan(rows[5],wing(5,.4),bronze);
    for(let j=0;j<13;j++) {
      const s=.25+j*.36, flight=Math.max(0,(j-6)/6);
      const root=wing(s,.32);
      const tip = wing(s,1).add(bird(-.12-.216*flight, -.071+.215*flight,side*(.065+.185*flight)));
      const left = mix(wing(s-.361,.87),tip,.41), right=mix(wing(s+.361,.87),tip,.41);
      for(const layer of [-1,1]){
        const keel = mix(wing(s,.8,layer*.052),tip,.21);
        const offset=left.clone().sub(right).multiplyScalar(.092);
        const end1=mix(tip,left,.19).add(offset),end2=mix(tip,right,.19).sub(offset);
        fan([root,left,end1,tip,end2,right],keel,j%3===1?bronze:dark,1.14);
        blade(wing(s,.12),mix(wing(s,1,layer*.029),tip,.29),wing(s-.225,.633,layer*.026),
          wing(s+.226,.633,layer*.026),wing(s,.579,layer*.074),j%3===1?patina:bronze,.96);
      }
    }
  }
  if (memory) {
    for(const [n,r,h] of [[8,2.082,.659],[24,.881,1.925]]) {
      fan(ring(n,a=>at(a+PI/n,r,h)),vec(0,h,0),water);
      for(let j=0;j<n*3;j++) {
        const a=rand()*2*PI, radius=r*(.38+.49*rand());
        const p=(x,z)=>at(a,radius+z,h+.003,x);
        face(j%2 ? 0x94c5ac : 0x478985,vary(),p(-rand()*.17,0),p(.041,-.016),p(rand()*.2,0),p(.023,.012));
      }
    }
    ring(4,a=>{
      const jet = [];
      for(let j=0;j<=12;j++) {
        const t=j/12;
        jet.push([at(a,1.142+.475*t,1.861+.087*t-1.302*t*t),.035-.018*t]);
      }
      sweep(jet,0x9bd8ce,6,at(a+PI/2,1,0));
      const ripple=(rad,h) => ring(20,t=>at(a,1.612+rad*sin(t),h,rad*cos(t)));
      for(let j=0;j<3;j++){
        const r=.07+j*.085;
        link(ripple(r,.665),ripple(r+.027-j*.007,.663),j?0x90c4b6:foam);
      }
      ring(11,t=>{
        const x=sin(t),z=cos(t),r=.055+.055*rand();
        face(foam,vary(),at(a,1.611+.021*x,.664,.021*z),at(a,1.611+x*r,.664,z*r),at(a,1.611+x*r,.69+.078*rand(),z*r));
      });
    });
  } else {
    fan(ring(8,a=>at(a+phase,2.116,.207)),vec(0,.207,0),fissure);
    const sites = [];
    for(let i=0;i<114;i++){
      const a=rand()*PI*2, limit=2.105*oct/cos((a+phase)%(2*phase)-phase);
      sites.push(at(a,Math.sqrt(.3+rand()*(limit*limit-.3)),.214));
    }
    for(const p of sites){
      let polygon = ring(8,a=>at(a+phase,2.12,.214));
      for(const q of sites){
        if(p===q)continue;
        const norm = q.clone().sub(p), cut = mix(q,p,.5).dot(norm);
        const clipped = [];
        polygon.forEach((u,i)=>{
          const v=polygon[(i+1)%polygon.length], d=u.dot(norm)-cut,e=v.dot(norm)-cut;
          if(d<0)clipped.push(u);
          if((d<0)!==(e<0))clipped.push(mix(u,v,d/(d-e)));
        });
        polygon = clipped;
      }
      if (!polygon.length) continue;
      const shrink=.011+rand()*.068;
      fan(polygon.map(v=>mix(v,p,shrink)),vec(p.x,.218+rand()*.014,p.z),silt,vary(.23));
    }
    for(let i=0;i<51;i++){
      const a = rand()*PI*2,r=1.02+.78*rand(),w=.022+.087*rand()**2;
      fan(ring(5,t=>at(a,r+w*.6*cos(t),.208,w*sin(t))),at(a,r,.218+w*.66),i%3?shadow:limestone,vary(.39));
    }
    for(let i=0;i<10;i++){
      const a=rand()*PI*2;
      sweep([[-.27,.216],[-.078,.246],[.115,.237],[.318,.216]].map(([x,y],j)=>[at(a,1.53+.126*rand(),y,x),.017-.004*j]),0x4e4134,4,at(a,1,0));
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos,3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors,3));
  geo.computeVertexNormals();
  group.add(new THREE.Mesh(geo,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide})));
  return group;
}
