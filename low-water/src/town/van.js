import * as THREE from 'three';

export function build(memory = false) {
  const group = new THREE.Group();
  const positions = [], colors = [];
  const color = new THREE.Color();
  let seed = 6249;
  const rand = () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296;
  const m = memory;
  const green = m ? 0x526039 : 0x4b5446, panel = m ? 0x667444 : 0x5c6656;
  const dark = m ? 0x394529 : 0x343e37, stripe = m ? 0xe6d2a0 : 0xaba893;
  const gold = m ? 0xc4904c : 0x977656, steel = m ? 0x92988e : 0x6b716b;
  const bright = m ? 0xe0e0cd : 0xa3a598, iron = m ? 0x454b48 : 0x524c43;
  const black = 0x191e20, rubber = m ? 0x27282a : 0x333533;
  const glass = m ? 0x29404a : 0x1f3037, rust = 0x86492f;
  const sides = [-1, 1], pi = Math.PI;

  function face(c, points, shade = 1) {
    color.setHex(c).multiplyScalar(shade);
    for (let i = 2; i < points.length; i++) {
      for (const p of [points[0], points[i-1], points[i]]) {
        positions.push(...p);
        colors.push(color.r, color.g, color.b);
      }
    }
  }
  function box(c,x,y,z,w,h,d) {
    const a=x-w/2,b=x+w/2,l=y-h/2,t=y+h/2,f=z-d/2,r=z+d/2;
    for (const k of sides) {
      const X=k<0?a:b,Z=k<0?f:r;
      face(c,[[a,l,Z],[b,l,Z],[b,t,Z],[a,t,Z]]);
      face(c,[[X,l,f],[X,t,f],[X,t,r],[X,l,r]],.93);
    }
    face(c,[[a,t,f],[a,t,r],[b,t,r],[b,t,f]],1.1);
    face(c,[[a,l,f],[b,l,f],[b,l,r],[a,l,r]],.57);
  }
  function side(c,z,points,shade) {
    face(c,points.map(([x,y])=>[x,y,z]),shade);
  }
  function shell(c,a,b,outline) {
    for(const z of [a,b]) side(c,z,outline);
    outline.forEach(([x,y],i)=>{
      const [u,v]=outline[(i+1)%outline.length];
      face(c,[[x,y,a],[u,v,a],[u,v,b],[x,y,b]]);
    });
  }
  function stroke(c,a,b,width,axis=2) {
    const i=(axis+1)%3, j=(i+1)%3;
    const dx=b[i]-a[i],dy=b[j]-a[j],k=width/2/Math.hypot(dx,dy);
    const step=(p,s)=>{
      const v=p.slice();
      v[i]+=dy*k*s; v[j]-=dx*k*s;
      return v;
    };
    face(c,[step(a,1),step(a,-1),step(b,-1),step(b,1)]);
  }
  function disc(c,x,y,z,r,n=10) {
    side(c,z,Array.from({length:n},(_,i)=>[x+r*Math.cos(i*2*pi/n),y+r*Math.sin(i*2*pi/n)]));
  }
  function scab(x,y,z,w,h,axis=2) {
    const profile=Array.from({length:13},(_,i)=>{
      const t=pi*2*(i+rand()*.48)/13;
      return [Math.cos(t)*(.63+rand()*.57),Math.sin(t)*(t<pi?.09+rand()*.18:.16+rand()*.78)];
    });
    for (const [c,k] of [[0x816753,1],[rust,.86],[0x513d32,.66]]) {
      const p=profile.map(([u,v])=> {
        const a=u*w*k,b=v*h*k*(.84+rand()*.32),d=(1-k)*.008;
        return axis===2?[x+a,y+b,z+Math.sign(z)*d]:[x-d,y+b,z+a];
      });
      for(let i=0;i<p.length;i++) face(c,[[x-(axis===0?(1-k)*.008:0),y,z+(axis===2?Math.sign(z)*(1-k)*.008:0)],p[i],p[(i+1)%p.length]],.72+rand()*.38);
    }
    if(axis===2) for(let i=0;i<7;i++){
      const u=x+(rand()-.5)*w*2.6, v=y-rand()*h*.53, r=.002+rand()*.014;
      side(i%3?0x613f31:0x846044,z,[[u-r,v],[u,v+r*.5],[u+r,v],[u,v-rand()*h]]);
    }
  }

  box(black,0,.715,0,5.91,.27,1.35);
  for(const s of sides) {
    box(iron,.65,.739,s*.72,4.47,.19,.13);
    box(black,-.43,.503,s*.774,.75,.39,.41);
    for (const x of [-.7,-.18]) box(iron,x,.5,s*.985,.062,.38,.02);
    box(iron,2.74,.514,s*.674,.52,.34,.49);
    box(black,2.39,.408,s*.881,.04,.53,.377);
    box(black,-1.679,.371,s*.841,.034,.403,.32);
  }
  for(const x of [-2.22,1.89]) {
    box(black,x,.42,0,.17,.17,1.62);
    for(const s of sides) {
      const rear=x>0, flat=!m&&!rear&&s>0;
      const y=flat?.315:.414, z=rear?.999:.965;
      const point=(r,d,t)=>{
        const h=Math.sin(t)*r;
        const squish=flat && h<-.22 ? (-h-.22)*.21 : 0;
        return [x+(r+squish)*Math.cos(t),Math.max(.007,y+h),s*(z+d+Math.sign(d+.12)*squish)];
      };
      const rings=[[.208,-.255,black],[.375,-.25,black],[.411,-.215,rubber],[.411,-.022,rubber],[.38,.009,rubber],[.29,.019,rubber],[.238,.01,black],[.222,.02,bright],[.201,.007,steel],[.18,-.017,iron],[.12,-.017,steel],[.095,.009,steel],[.065,.017,iron],[.06,.046,steel]];
      for(let i=1;i<rings.length;i++){
        const [a,b]=rings[i-1], [r,d,c]=rings[i];
        for(let j=0;j<20;j++) {
          const t=j*pi/10,u=t+pi/10;
          face(c,[point(a,b,t),point(a,b,u),point(r,d,u),point(r,d,t)],.87+.15*Math.sin(t));
        }
      }
      disc(iron,x,y,s*(z+.046),.06);
      for(let i=0;i<8;i++){
        const t=i*pi/4;
        disc(black,x+Math.cos(t)*.151,y+Math.sin(t)*.151,s*(z-.015),.027,7);
        disc(bright,x+Math.cos(t)*.081,y+Math.sin(t)*.081,s*(z+.014),.012,5);
      }
      if(rear){
        for(let j=0;j<10;j++){
          const t=j*pi/10,u=t+pi/10;
          face(iron,[point(.489,-.32,t),point(.489,-.32,u),point(.489,.047,u),point(.489,.047,t)]);
          face(rubber,[point(.489,.048,t),point(.489,.048,u),point(.449,.048,u),point(.449,.048,t)]);
        }
      }
    }
  }

  shell(green,-.951,.951,[[-3.146,.954],[-3.146,1.353],[-3.067,1.465],[-2.755,1.561],[-1.026,1.561],[-1.026,.954]]);
  shell(green,-.95,.95,[[-3.143,.488],[-3.143,.954],[-2.55,.954],[-2.724,.488]]);
  shell(green,-.95,.95,[[-1.721,.49],[-1.885,.954],[-1.026,.954],[-1.026,.49]]);
  shell(green,-.941,.941,[[-2.772,1.557],[-2.465,2.364],[-2.342,2.425],[-1.112,2.425],[-1.025,2.357],[-1.025,1.557]]);
  box(dark,-1.764,2.419,0,1.506,.036,1.962);
  shell(panel,-.929,.929,[[-2.48,2.436],[-2.303,2.509],[-1.19,2.509],[-1.04,2.436]]);
  for(const s of sides){
    const p=(r,j)=>[-2.22-r*Math.cos(j*pi/10),.479+r*Math.sin(j*pi/10),s*.978];
    for(let i=0;i<10;i++){
      const a=p(.475,i),b=p(.475,i+1);
      face(black,[a,b,[b[0],b[1],s*.62],[a[0],a[1],s*.62]]);
      face(black,[[a[0],a[1],s*.618],[b[0],b[1],s*.618],[-2.22,.479,s*.618]]);
      face(dark,[a,b,p(.539,i+1),p(.539,i)]);
      const corner=i<5?-2.733:-1.704;
      side(green,s*.956,[[a[0],a[1]],[b[0],b[1]],[corner,.955]]);
    }
    side(green,s*.956,[[-2.733,.479],[-2.745,.479],[-2.733,.955]]);
    side(green,s*.956,[[-1.745,.479],[-1.704,.479],[-1.704,.955]]);
    box(iron,-1.41,.477,s*.956,.627,.086,.207);
    box(steel,-1.41,.523,s*.987,.604,.022,.159);
    const window=[[-2.675,1.582],[-2.404,2.315],[-1.353,2.315],[-1.297,2.264],[-1.297,1.582]];
    side(black,s*.947,window);
    side(glass,s*.95,[[-2.616,1.617],[-2.379,2.274],[-1.371,2.274],[-1.34,2.241],[-1.34,1.617]]);
    side(0x40535a,s*.952,[[-2.604,1.637],[-2.379,2.274],[-1.372,2.274],[-1.34,2.24],[-1.34,2.121]],.9);
    box(black,-2.229,1.939,s*.96,.044,.7,.018);
    box(steel,-2.239,1.946,s*.974,.011,.66,.008);
    box(dark,-1.974,1.57,s*.958,1.41,.045,.024);
    const seam=[[-2.72,.514],[-2.72,1.54],[-2.425,2.35],[-1.25,2.35],[-1.21,2.28],[-1.21,.588],[-1.659,.588]];
    seam.slice(1).forEach(([a,b],i)=>stroke(dark,[...seam[i],s*.954],[a,b,s*.954],.014));
    box(dark,-1.474,1.401,s*.96,.287,.096,.018);
    box(steel,-1.474,1.419,s*.981,.229,.029,.042);
    box(black,-1.944,1.081,s*.96,2.183,.105,.041);
    box(iron,-1.943,1.114,s*.983,2.176,.018,.011);
    box(stripe,-1.899,1.221,s*.953,2.027,.057,.003);
    box(gold,-1.902,1.171,s*.953,2.02,.019,.003);
    for(let i=0;i<5;i++) box(dark,-2.995+i*.045,1.345,s*.953,.018,.103,.01);
    for(const y of [1.533,2.119]) box(iron,-2.525,y,s*1.062,.035,.033,.264);
    box(black,-2.526,1.832,s*1.19,.04,.612,.039);
    box(rubber,-2.545,1.902,s*1.168,.117,.361,.211);
    box(steel,-2.482,1.902,s*1.168,.016,.308,.169);
    if(!m) {
      scab(-1.428,.683,s*.956,.181,.079);
      scab(-2.884,1.026,s*.956,.166,.203);
      scab(-1.315,1.353,s*.957,.073,.129);
      scab(-2.03,1.55,s*.958,.199,.115);
      scab(-1.15,2.397,s*.948,.051,.133);
    }
    stroke(dark,[-3.068,1.468,s*.78],[-2.768,1.56,s*.78],.013,1);
    for(let i=0;i<12;i++){
      const z=s*(.118+i*.046);
      stroke(dark,[-2.951,1.505,z],[-2.849,1.536,z],.022,1);
    }
  }
  const screen=(z,y,d=.01)=>[-2.772+(y-1.557)*.38-d,y,z];
  const pane=(c,w,b,t,d)=>face(c,[screen(-w+.052,b,d),screen(-w,b+.053,d),screen(-w,t-.053,d),screen(-w+.052,t,d),screen(w-.052,t,d),screen(w,t-.053,d),screen(w,b+.053,d),screen(w-.052,b,d)]);
  pane(black,.892,1.59,2.32,.012);
  pane(glass,.849,1.634,2.278,.017);
  face(0x354851,[screen(-.848,1.75,.018),screen(-.848,2.206,.018),screen(.835,2.206,.018),screen(.835,2.084,.018)]);
  if(!m){
    for(let i=0;i<7;i++){
      const t=i*pi*2/7, r=.084+rand()*.122;
      stroke(steel,screen(.482,1.966,.022),screen(.482+r*Math.cos(t),1.966+r*Math.sin(t),.022),.004,0);
    }
  }
  for(const s of sides) {
    const z=s*.372;
    stroke(iron,screen(z-.206,1.589,.038),screen(z+.047,1.729,.038),.021,0);
    stroke(black,screen(z-.222,1.678,.044),screen(z+.319,1.784,.044),.03,0);
    box(black,-3.161,.934,s*.737,.05,.343,.407);
    box(bright,-3.192,.967,s*.696,.033,.232,.286);
    box(m?0xe0d9bc:0x858d86,-3.211,.967,s*.697,.016,.191,.254);
    for(let j=0;j<7;j++) box(bright,-3.222,.965,s*(.585+j*.036),.006,.169,.006);
    box(m?0xea912a:0xb36734,-3.157,.968,s*.892,.137,.228,.087);
    box(iron,-3.194,.804,s*.735,.014,.043,.344);
  }
  box(steel,-3.154,.956,0,.037,.58,1.052);
  box(black,-3.188,.956,0,.036,.532,.998);
  for(let i=0;i<8;i++) box(i===7?bright:steel,-3.213,.728+i*.065,0,.031,.023,.985);
  box(iron,-3.224,1.036,0,.028,.132,.219);
  for(let i=0;i<3;i++) box(bright,-3.243,1.005+.032*i,0,.013,.013,.133-i*.022);
  box(black,-3.185,.541,0,.241,.207,2.034);
  box(steel,-3.278,.581,0,.062,.092,2.026);
  box(stripe,-3.314,.543,0,.016,.122,.489);
  for (const s of sides) box(rubber,-3.285,.542,s*.614,.077,.225,.132);
  if(!m) {
    scab(-3.15,1.345,-.42,.326,.089,0);
    scab(-3.313,.623,.813,.154,.068,0);
  }

  box(dark,1.063,.922,0,4.04,.147,2.147);
  box(dark,-.901,2.036,0,.112,2.067,2.115);
  box(green,1.051,3.098,0,4.048,.123,2.189);
  for(let i=0;i<12;i++) box(m?0x816349:0x453f35,1.09,1.009,(i-5.5)*.167,3.856,.033,.163);
  for(let i=0;i<5;i++) box(iron,-.838,2.026,(i-2)*.394,.023,1.928,.054);
  for(let i=0;i<6;i++) box(iron,-.702+i*.681,3.025,0,.049,.074,2.076);
  for (const s of sides) {
    box(panel,1.038,2.027,s*1.044,3.938,2.103,.084);
    box(dark,1.056,2.021,s*.999,3.89,2.012,.009);
    for(let i=0;i<7;i++){
      const x=-.765+i*.607;
      box(iron,x,2.013,s*.975,.063,2.019,.053);
      if(i>0&&i<6) {
        box(green,x,2.02,s*1.088,.018,1.99,.009);
        for (const y of [1.187,1.752,2.258,2.921]) disc(steel,x,y,s*1.095,.015,6);
      }
    }
    for(const y of [1.23,1.798,2.433]) box(m?0xaf855c:0x595142,1.032,y,s*.939,3.734,.096,.025);
    for(const x of [-.913,3.019]) {
      box(steel,x,2.039,s*1.049,.113,2.178,.142);
      box(iron,x+.017,2.024,s*1.121,.022,2.079,.006);
      for (const y of [1.125,1.995,2.895]) disc(bright,x-.022,y,s*1.126,.017,6);
    }
    for(const y of [.987,3.08]){
      box(steel,1.047,y,s*1.096,4.07,.113,.071);
      box(bright,1.046,y+.031,s*1.134,4.045,.014,.009);
      box(dark,1.048,y-.043,s*1.134,4.06,.018,.009);
    }
    box(green,1.044,1.277,s*1.095,3.827,.46,.008);
    box(stripe,1.044,1.529,s*1.099,3.826,.07,.008);
    box(gold,1.044,1.599,s*1.099,3.826,.033,.008);
    for(const x of [-.742,1.082,2.849]) box(gold,x,.973,s*1.143,.104,.049,.024);
    disc(gold,.951,2.329,s*1.096,.318,22);
    side(stripe,s*1.1,[[.134,2.328],[.397,2.318],[.722,2.217],[.618,2.047]]);
    side(stripe,s*1.1,[[.618,2.047],[.722,2.217],[.921,2.346],[1.22,2.346],[1.041,2.235]]);
    side(stripe,s*1.1,[[.921,2.346],[1.558,2.545],[1.22,2.346]]);
    side(stripe,s*1.1,[[1.22,2.346],[1.878,2.287],[1.041,2.235]]);
    if(!m) {
      for(let i=0;i<8;i++){
        const x=-.681+rand()*3.344;
        scab(x,i<4?3.008:1.183+rand()*.338,s*1.104,.048+rand()*.274,.046+rand()*.151);
      }
      for(let i=0;i<36;i++) {
        const x=-.796+rand()*3.58,y=1.14+rand()*1.809;
        side(i%3?green:iron,s*1.107,[[x,y],[x+.022,y+.02],[x+.017,y-.018-rand()*.25]]);
      }
    }
  }
  box(iron,3.036,3.089,0,.109,.14,2.243);
  for(let i=0;i<(m?2:5);i++){
    const d=m?0:i*.018;
    face(i%2?green:dark,[[3.043,3.033-i*.107,-1],[3.043,3.033-i*.107-d,1],[3.043,2.926-i*.107-d-(m?0:.018),1],[3.043,2.926-i*.107,-1]]);
    stroke(steel,[3.054,2.927-i*.107,-1],[3.054,2.927-i*.107-d-.018,1],.02,0);
  }
  box(iron,3.096,.917,0,.128,.172,2.214);
  box(steel,3.186,.683,0,.222,.094,2.191);
  box(black,3.078,.821,0,.12,.177,2.171);
  box(stripe,3.147,.801,0,.027,.115,.508);
  for(const s of sides) {
    box(iron,3.075,1.994,s*.979,.045,1.954,.043);
    box(bright,3.087,2.046,s*1.011,.032,2.054,.018);
    box(iron,3.022,.655,s*.69,.186,.476,.098);
    box(0x85372f,3.159,.81,s*.814,.044,.113,.276);
    box(gold,3.159,.81,s*.971,.044,.113,.086);
    box(0x8d4334,3.099,3.087,s*.994,.04,.062,.128);
    if(!m) stroke(iron,[3.103,2.424,s*.651],[3.12,2.098,s*.62],.04,0);
  }
  if(m) {
    function carton(x,y,z,w,h,d,c) {
      box(c,x,y+h/2,z,w,h,d);
      box(0xc49b69,x,y+h+.003,z,.068,.008,d+.004);
      box(0xa17d51,x+w/2+.002,y+h-.051,z,.006,.1,.071);
      box(0xe4d6b6,x+w/2+.004,y+h*.409,z+d*.18,.009,.091,.139);
      box(0x534336,x+w/2+.006,y+h*.697,z,.012,.037,.114);
    }
    for(let i=0;i<3;i++) for(let j=0;j<3;j++) carton(1.753,1.027+j*.458,(i-1)*.59,.728,.454,.578,i===j?0xb88f60:0x997147);
    for(const s of sides) for(let i=0;i<(s>0?2:3);i++) carton(2.522,1.027+i*.432,s*.545,.693,.427,.611,i%2?0xbc9466:0xa4774d);
    carton(2.635,1.027,0,.604,.38,.426,0xbb935c);
    box(0x753f32,2.49,1.969,.544,.63,.141,.56);
    for(const z of [.356,.393,.662,.699]) box(stripe,2.49,1.973,z,.636,.148,.017);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions,3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors,3));
  geo.computeVertexNormals();
  group.add(new THREE.Mesh(geo,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide})));
  return group;
}
