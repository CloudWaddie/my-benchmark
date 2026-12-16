import * as THREE from 'three';

export function build(memory = false) {
  const group = new THREE.Group();
  let seed = 19771;
  const rand = () => ((seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296);
  const range = (a,b) => a + (b-a)*rand();
  const hue = (old,fresh) => new THREE.Color(memory ? fresh : old);
  const shade = (c,f) => c.clone().multiplyScalar(f);
  const timber = hue(0x61594d,0x855737), cut = hue(0x837565,0xb58356);
  const stain = hue(0x3d403a,0x503524), crack = hue(0x242923,0x312721);
  const paint = hue(0x455652,0x285854), light = hue(0x798980,0x558579);
  const iron = hue(0x473934,0x454849), rust = hue(0x874a32,0x655345);
  const brass = hue(0xac8858,0xe1b264), patina = hue(0x73816b,0x96703d);
  const stone = hue(0x75756a,0xa09b89), moss = hue(0x777344,0x707046);
  const slate = hue(0x444644,0x6d5749), zinc = hue(0x4d5d5e,0x607578);
  const glass = hue(0x293d46,0x314752), glint = hue(0x798d8e,0x9eafab);
  const red = hue(0x984332,0xc53721), white = hue(0xc5b99c,0xfff4cf);
  const ink = hue(0x636259,0x494c4b);
  const pos = [], colors = [];
  function tri(c,a,b,d) {
    pos.push(...a,...b,...d);
    for(let i=0;i<3;i++) colors.push(c.r,c.g,c.b);
  }
  function quad(c,a,b,d,e) {
    tri(c,a,b,d);
    tri(c,a,d,e);
  }
  function plate(c,points) {
    for(let i=1;i<points.length-1;i++) tri(c,points[0],points[i],points[i+1]);
  }
  function extrusion(c,a,b) {
    plate(c,a);
    plate(c,[...b].reverse());
    for(let i=0;i<a.length;i++){
      const j=(i+1)%a.length;
      quad(shade(c,0.85),a[i],b[i],b[j],a[j]);
    }
  }
  function box(c,x,y,z,w,h,d,angle=0) {
    const u=Math.cos(angle),v=Math.sin(angle);
    const corners = s => [[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>
      [x+(a*w*u-b*h*v)*.5,y+(a*w*v+b*h*u)*.5,z+s*d*.5]);
    extrusion(c,corners(1),corners(-1));
  }
  function dot(c,x,y,z,r,n=6) {
    plate(c,Array.from({length:n},(_,i)=>[x+r*Math.cos(i*2*Math.PI/n),y+r*Math.sin(i*2*Math.PI/n),z]));
  }
  function nail(x,y,z,r=.013,back=1) {
    dot(crack,x,y-.002,z,r*1.25);
    dot(iron,x,y,z+back*.002,r);
    dot(patina,x-r*.2,y+r*.4,z+back*.003,r*.46,5);
  }
  function stroke(c,a,b,w) {
    const dx=b[0]-a[0],dy=b[1]-a[1],s=w*.5/Math.hypot(dx,dy);
    const side=(p,q)=>[p[0]-dy*s*q,p[1]+dx*s*q,p[2]];
    quad(c,side(a,-1),side(b,-1),side(b,1),side(a,1));
  }
  function marks(x,y,z,w,h,vertical,count) {
    for(let i=0;i<count;i++){
      const u=x+range(-.46,.46)*w,v=y+range(-.46,.46)*h;
      const dx=vertical ? .002 : range(.04,.23)*w;
      const dy=vertical ? range(.04,.23)*h : .002;
      const c=shade(rand()<.62 ? stain : cut,range(.67,1.06));
      tri(c,[u,v,z],[Math.min(x+w*.5,u+dx),Math.min(y+h*.5,v+dy),z],
        [u+(vertical ? .005 : .008),v+(vertical ? .025 : -.004),z]);
    }
  }

  box(crack,0,1.448,-.028,2.08,1.19,.045);
  for(let i=0;i<18;i++){
    const x=(i-8.5)*.113;
    box(shade(stain,range(.82,1.43)),x,1.45,-.034,.111,1.19,.074);
    marks(x,1.45,-.072,.111,1.17,true,7);
    marks(x,1.45,.004,.111,1.17,true,5);
  }
  for(const y of [.904,1.988]){
    box(timber,0,y,-.094,2.21,.102,.055);
    marks(0,y,-.123,2.21,.102,false,12);
    for(const x of [-1.05,-.89,0,.89,1.05]) nail(x,y,-.125,.013,-1);
    box(paint,0,y,.049,2.06,.103,.092);
    box(light,0,y+.038,.095,2.04,.011,.008);
    box(shade(paint,.58),0,y-.039,.095,2.04,.015,.009);
  }
  for(const s of [-1,1]){
    const x=s*1.075;
    box(stone,x,.108,0,.232,.216,.248);
    box(shade(stone,.73),x,.225,0,.201,.033,.224);
    for(const side of [-1,1]){
      for(let j=0;j<22;j++){
        const u=x+range(-.102,.102),v=range(.015,.194),z=side*.1245;
        tri(shade(stone,range(.5,1.55)),[u,v,z],[u+.01,v+.008,z],[u-.007,v+.012,z]);
      }
    }
    box(timber,x,1.16,0,.15,1.928,.155);
    for(const side of [-1,1]){
      marks(x,1.19,.079*side,.145,1.83,true,28);
      box(shade(cut,.79),x+side*.069,1.22,0,.01,1.8,.16);
      for(const y of [.312,.882,1.995]) {
        nail(x,y,side*.091,.017,side);
        if(!memory) tri(rust,[x-.011,y,side*.088],[x+.011,y,side*.088],[x-.003,y-.084,side*.088]);
      }
    }
    for(const y of [.305,1.995]) box(iron,x,y,0,.16,.053,.171);
    box(timber,x-s*.164,.704,-.008,.094,.46,.106,s*.807);
    box(stain,x-s*.257,.795,-.012,.146,.064,.113);
    nail(x-s*.224,.8,.048);
    box(shade(paint,.62),s*.973,1.45,.042,.052,1.05,.08);
    box(light,s*.952,1.45,.08,.012,1.04,.015);
    for(const z of [-.16,.16]) {
      const q=Math.sign(z);
      const profile=[[.066,1.874],[.109,1.881],[.129,1.948],[.184,2.001],[.26,2.02],[.27,2.084],[.066,2.084]];
      extrusion(timber,...[-1,1].map(t=>profile.map(([u,v])=>[x+t*.05,v,u*q])));
      box(stain,x,2.087,z,.128,.087,.35);
    }
    if(!memory){
      for(let j=0;j<32;j++){
        const u=x+range(-.071,.065),v=range(.241,.52),z=.0805;
        tri(shade(stain,range(.6,1.4)),[u,.242,z],[u+.01,.242,z],[u+.006,v,z]);
      }
    }
  }
  box(stain,0,2.086,0,2.312,.101,.213);
  for(const s of [-1,1]){
    box(shade(timber,.76),0,2.072,s*.306,2.526,.073,.051);
    box(cut,0,2.046,s*.326,2.541,.012,.019);
    marks(0,2.073,s*.333,2.48,.056,false,22);
    const roof=(x,d,a)=>[x,2.345-.752*d+a,s*d];
    const panel=(lo,hi,a,b,lift,t,c)=>{
      const face=q=>[roof(lo,a,q),roof(hi,a,q),roof(hi,b,q),roof(lo,b,q)];
      extrusion(c,face(lift),face(lift-t));
    };
    panel(-1.26,1.26,.001,.334,0,.036,stain);
    for(const k of [-1,1]) panel(k*1.258,k*1.293,.002,.36,.019,.078,timber);
    for(let row=0;row<4;row++){
      const n=18+row%2,span=2.62/n;
      for(let j=0;j<n;j++){
        const gap=!memory && rand()<.09;
        const x=-1.31+j*span;
        const d=.379-row*.089+range(-.008,.008)-(gap ? range(.04,.09) : 0);
        const h=.029+row*.018+range(-.003,.003);
        const color=shade(slate,range(.64,1.41));
        panel(x,x+span-.003,Math.max(0,d-.158),d,h,.021,color);
        const u=x+range(.012,span-.014);
        tri(shade(color,.59),roof(u,d,h+.001),roof(u+.007,d,h+.001),roof(u+.002,d-.06,h+.001));
        if(!memory && rand()<.18){
          const v=x+range(.015,span-.035);
          tri(moss,roof(v,d,h+.0015),roof(v+.023,d,h+.0015),roof(v+.01,d+.007,h-range(.03,.105)));
        }
      }
    }
    panel(-1.322,1.322,-.002,.061,.105,.013,zinc);
    for(let i=-3;i<=3;i++) panel(.38*i-.012,.38*i+.012,-.004,.064,.11,.011,shade(zinc,.76));
  }
  box(shade(paint,.73),0,.848,.052,2.379,.046,.249);
  box(timber,0,.816,.056,2.317,.029,.213);
  marks(0,.846,.178,2.35,.038,false,15);
  box(paint,.258,1.449,.047,.049,.993,.088);
  box(light,.243,1.448,.091,.008,.974,.008);
  for(const y of [1.138,1.757]){
    box(iron,-.977,y,.088,.12,.048,.028);
    box(zinc,-.953,y,.104,.022,.071,.019);
    nail(-.994,y,.105,.008);
  }
  box(iron,.255,1.413,.102,.038,.112,.022);
  box(brass,.255,1.439,.12,.018,.021,.029);
  box(patina,.255,1.405,.139,.019,.082,.017);
  dot(crack,.255,1.379,.149,.005);

  const paper=[hue(0x9f977e,0xebdbae),hue(0x717b74,0xadc4b3),hue(0x918574,0xc79e7d),hue(0xbcb39a,0xf6edce)];
  function sheet(x,y,w,h,z,angle,col,style='news',loss=.22) {
    const cs=Math.cos(angle),sn=Math.sin(angle);
    const p=(u,v,t=0)=>[x+u*w*cs-v*h*sn,y+u*w*sn+v*h*cs,z+t*.00032];
    const line=(c,u,v,a,b,width,t=2)=>stroke(c,p(u,v,t),p(a,b,t),width);
    const edge=memory ? -.485 : -.48+loss;
    const jagged=(memory ? .018 : .138);
    const c=paper[col];
    const rim=[p(.5,.49),p(-.493,.5),p(-.5,.22),p(-.478,.15),p(-.495,.10)];
    for(let i=0;i<=20;i++){
      const u=(i===0 || i===20 ? i : i+range(-.45,.45))/20-.5;
      const sag=memory ? .5 : .56+.37*Math.sin(u*10+angle*39);
      rim.push(p(u,edge-jagged*(sag+range(-.17,.17)),i%2 ? 0 : 1));
    }
    rim.push(p(.5,.19),p(.464,.22),p(.5,.23));
    for(let i=0;i<rim.length;i++) tri(shade(c,range(.94,1.04)),p(0,(edge+.5)*.5),rim[i],rim[(i+1)%rim.length]);
    const pin=p(range(-.15,.15),.44,8);
    dot(crack,...pin,.009);
    dot(style==='drawing' ? red : patina,pin[0],pin[1]+.002,pin[2]+.0004,.007);
    if(style==='drawing'){
      const ochre=hue(0xaea075,0xf1ac25), sky=hue(0x758180,0x568eb3);
      const crayon=hue(0x896556,0xc54c33), grass=hue(0x838469,0x7a9a51);
      const drag=(color,points,width,t=3)=>{
        for(let i=1;i<points.length;i++) line(color,...points[i-1],...points[i],width*range(.8,1.25),t+i*.11);
      };
      dot(ochre,...p(.306,.259,3),.036,10);
      for(let i=0;i<10;i++){
        const a=i*.628;
        line(ochre,.306+.09*Math.cos(a),.259+.115*Math.sin(a),.306+.13*Math.cos(a),.259+.17*Math.sin(a),.006);
      }
      drag(sky,[[-.45,.10],[-.298,.36],[-.174,.19],[-.1,.305],[.067,.102],[.14,.19],[.29,.082]],.01);
      drag(crayon,[[-.331,.019],[-.154,.207],[.002,.017],[-.322,.041]],.016,6);
      for(let j=0;j<5;j++) line(crayon,-.307+.025*j,.05+j*.029,-.012-.027*j,.037+j*.03,.014,5);
      if(memory){
        drag(ink,[[-.3,.019],[-.29,-.22],[-.032,-.2],[-.03,.012]],.009);
        drag(crayon,[[-.167,-.204],[-.168,-.051],[-.098,-.054],[-.092,-.201]],.011);
        drag(sky,[[-.245,-.06],[-.21,-.059],[-.214,-.106],[-.245,-.114],[-.245,-.067]],.009);
        drag(grass,[[-.45,-.24],[-.23,-.22],[-.11,-.26],[.09,-.24],[.33,-.27],[.46,-.25]],.018);
        for(let i=0;i<2;i++){
          const u=.126+i*.164,v=i ? -.012 : .031,shirt=i ? crayon : sky;
          dot(ochre,...p(u,v,3),.026,8);
          for(const k of [-1,1]){
            dot(ink,...p(u+.016*k,v+.006,5),.003,4);
            line(ink,u,-.141,u+.049*k,-.231,.008,3);
            line(shirt,u,-.069,u+.09*k,-.09+i*.026,.012,5);
          }
          line(shirt,u,v-.05,u,-.155,.027,4);
        }
        drag(ochre,[[-.401,-.327],[-.304,-.324],[-.245,-.353],[-.05,-.318],[.201,-.349],[.426,-.334]],.013);
      }
    } else {
      const type=style==='alert' ? red : ink;
      line(type,-.407,.32,style==='alert' ? .415 : .225,.32,h*.056);
      line(type,-.415,.247,.401,.247,h*.012);
      for(let r=0;r<10;r++){
        const v=.167-r*.059;
        if(v<edge+.02) break;
        line(ink,-.397,v,range(-.18,.014),v,h*.012);
        line(ink,.055,v,range(.21,.407),v,h*.011);
      }
      if(style==='alert' && edge<-.23){
        const stamp=p(.245,-.163,4);
        dot(red,...stamp,.023,9);
        dot(c,stamp[0],stamp[1],stamp[2]+.0002,.016,9);
      }
    }
    if(!memory) for(let i=0;i<28;i++){
      const u=range(-.45,.41);
      const v=i<14 ? edge : range(edge+.04,.429);
      tri(shade(c,range(.57,.88)),p(u,v,9),p(u+range(.01,.055),v-.008,9),p(u+.016,v+range(.009,i<14 ? .153 : .05),9));
    }
  }
  sheet(-.73,1.534,.355,.558,.008,.025,1,'news',.41);
  sheet(-.112,1.661,.454,.479,.009,-.036,2,'news',.53);
  sheet(-.498,1.345,.397,.471,.013,-.117,0,'news',.33);
  sheet(-.729,1.205,.321,.365,.017,.07,2,'news',.24);
  sheet(-.074,1.195,.451,.314,.02,-.061,1,'news',.37);
  sheet(-.733,1.647,.313,.445,.024,-.026,3,'alert',.11);
  sheet(-.273,1.554,.552,.433,.029,.083,3,'drawing',.48);
  sheet(.098,1.708,.181,.323,.034,-.052,0,'news',.33);
  sheet(-.427,1.155,.227,.295,.035,.036,0,'news',.48);
  sheet(.599,1.799,.444,.22,.013,-.015,3,'alert',.23);

  for(let row=0;row<2;row++){
    const y=1.566-row*.303;
    box(shade(timber,.74),.612,y,.019,.616,.087,.036);
    box(cut,.612,y+.036,.038,.615,.009,.008);
    for(const x of [.323,.9]) nail(x,y,.039,.008);
    for(let i=0;i<6;i++){
      const x=.366+i*.097;
      dot(rust,x,y,.04,.017);
      box(patina,x,y,.061,.009,.01,.052);
      box(brass,x,y+.006,.084,.009,.02,.009);
      if((row ? [0,3] : [4]).includes(i)) continue;
      const angle=range(-.25,.25),h=range(.096,.136);
      const k=(u,v,z)=>[x+u*Math.cos(angle)+v*Math.sin(angle),y+u*Math.sin(angle)-v*Math.cos(angle),z];
      const ring=(v,r,w,z,c)=>{
        for(let j=0;j<10;j++){
          const polar=(a,d)=>k(Math.sin(.62832*a)*d,v+Math.cos(.62832*a)*d,z);
          quad(shade(c,.85+.35*Math.sin(j*.62832)),polar(j,r),polar(j+1,r),polar(j+1,r-w),polar(j,r-w));
        }
      };
      ring(.021,.026,.004,.075,patina);
      if((i+row)%3!==1){
        const a=range(.14,.39);
        const tag=(u,v)=>k(u-v*a,.039+v+u*a,.067);
        plate(shade(i===3 ? red : paper[0],.86),[tag(-.019,.014),tag(0,0),tag(.02,.014),tag(.02,.078),tag(-.019,.078)]);
        stroke(ink,tag(-.011,.04),tag(.011,.04),.004);
      }
      const c=i%2 ? brass : patina;
      ring(.056,.021,.007,.079,c);
      stroke(c,k(0,.072,.079),k(0,h+.037,.079),.012);
      stroke(shade(c,1.6),k(-.004,.073,.08),k(-.004,h+.037,.08),.003);
      for(let j=0;j<3;j++) stroke(c,k(.004,h+j*.014,.079),k(range(.013,.026),h+j*.014,.079),.008);
    }
  }
  const shard=(points)=>{
    const coords=points.map(([x,y])=>[x,y,.067]);
    plate(glass,coords);
    stroke(glint,coords[0],coords[1],.003);
  };
  if(!memory){
    shard([[-.804,1.941],[-.95,1.696],[-.95,1.941]]);
    shard([[-.95,1.246],[-.869,.951],[-.95,.951]]);
    shard([[-.832,1.068],[-.651,.95],[-.912,.95]]);
    shard([[.23,1.171],[.074,.952],[.23,.952]]);
    shard([[.23,1.818],[.182,1.94],[.23,1.94]]);
  } else {
    shard([[-.767,1.938],[-.948,1.742],[-.948,1.938]]);
    shard([[.231,1.117],[.059,.956],[.231,.956]]);
    for(const x of [-.918,-.894,.047]) stroke(glint,[x,x<0 ? 1.647 : .988,.069],[x+.145,x<0 ? 1.806 : 1.147,.069],.003);
  }

  const angle=memory ? 0 : -.091;
  const sign=(u,v,t=0)=>[-.481+u*Math.cos(angle)-v*Math.sin(angle),.827+v*Math.cos(angle)+u*Math.sin(angle),.204+t*.001];
  const panel=(x,y,t)=>[[-x+.016,-y],[x-.016,-y],[x,-y+.016],[x,y-.016],[x-.016,y],[-x+.016,y],[-x,y-.016],[-x,-y+.016]].map(([u,v])=>sign(u,v,t));
  extrusion(iron,panel(.472,.129,0),panel(.472,.129,-.023));
  plate(red,panel(.467,.124,1));
  plate(white,panel(.452,.11,2));
  plate(red,panel(.446,.104,3));
  quad(white,sign(-.361,-.028,4),sign(.201,-.028,4),sign(.201,.028,4),sign(-.361,.028,4));
  tri(white,sign(.2,-.085,4),sign(.365,0,4),sign(.2,.085,4));
  for(const x of [-.412,.412]) {
    const [u,v]=sign(x,0);
    box(iron,u,v,.158,.037,.157,.05);
    nail(...sign(x,0,6),.014);
  }
  if(!memory){
    for(let i=0;i<76;i++){
      const x=range(-.44,.436),y=rand()<.5 ? range(-.12,.119) : range(-.121,-.092);
      tri(i%3 ? rust : iron,sign(x,y,5),sign(x+range(.002,.024),y,5),sign(x+.004,y+range(.003,.019),5));
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geometry.computeVertexNormals();
  group.add(new THREE.Mesh(geometry,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide})));
  return group;
}
