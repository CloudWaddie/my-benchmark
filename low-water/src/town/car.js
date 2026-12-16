import * as THREE from 'three';

export function build(memory = false) {
  const group = new THREE.Group(), positions = [], colors = [];
  let seed = 9831;
  const random = () => (seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 4294967296;
  const mix = (a,b,t) => a.map((v,i) => v+(b[i]-v)*t);
  const color = new THREE.Color();
  function triangle(a,b,d) {
    if (a.every((v,i)=>v===b[i]) || b.every((v,i)=>v===d[i]) || d.every((v,i)=>v===a[i])) return;
    for (const p of [a,b,d]) {
      positions.push(...p);
      colors.push(color.r,color.g,color.b);
    }
  }
  function face(c,a,b,d,e) {
    color.set(c);
    triangle(a,b,d);
    if(e) triangle(a,d,e);
  }
  function block(c,x,y,z,l,h,w,tilt=0) {
    const p = [];
    for(let i=0;i<8;i++) {
      const u=(i&1?1:-1)*l/2,v=(i&2?1:-1)*h/2;
      p.push([x+u*Math.cos(tilt)-v*Math.sin(tilt),y+v*Math.cos(tilt)+u*Math.sin(tilt),z+(i&4?1:-1)*w/2]);
    }
    for(const f of [[0,2,3,1],[4,5,7,6],[0,1,5,4],[2,6,7,3],[0,4,6,2],[1,3,7,5]]) face(c,...f.map(i=>p[i]));
  }
  function rod(c,a,b,r,n=5,caps=true) {
    const axis = new THREE.Vector3(...b).sub(new THREE.Vector3(...a)).normalize();
    const u = new THREE.Vector3(...(Math.abs(axis.y)>.9?[1,0,0]:[0,1,0])).cross(axis).normalize();
    const v = axis.clone().cross(u);
    function at(p,i) {
      const angle = i*Math.PI*2/n;
      return new THREE.Vector3(...p).addScaledVector(u,r*Math.cos(angle)).addScaledVector(v,r*Math.sin(angle)).toArray();
    }
    for(let i=0;i<n;i++) {
      const p=at(a,i),q=at(a,i+1),s=at(b,i+1),t=at(b,i);
      face(c,p,q,s,t);
      if(caps) {face(c,a,q,p); face(c,b,t,s);}
    }
  }
  const sides=[-1,1], paint=memory?0x83b6c6:0x637f84, bright=memory?0xaad2d9:0x819494;
  const shade=memory?0x618d9d:0x45585b, dark=memory?0x222a2e:0x282e2d, trim=memory?0x404747:0x393c37;
  const metal=memory?0xb2b7b3:0x827e6d, ink=0x171d1e, rust=0x84482e, scab=0x543932, gilt=0xa36840;
  const glass=memory?0x293e4b:0x243237, glint=memory?0x455e68:0x44585b;
  const fabric=memory?0x756850:0x47423a;
  const rear=-2.14, nose=2.145;
  block(ink,0,.38,0,4.2,.28,1.15);
  block(dark,-.48,.667,0,3.32,.154,1.52);
  block(trim,-1.57,.76,0,.91,.046,1.48);

  function patina(map,x,y,w,h) {
    if(memory) return;
    const points=[];
    for(let i=0;i<9;i++) {
      const a=i*Math.PI*2/9,r=.4+.7*random();
      points.push([w*r*Math.cos(a),h*r*Math.sin(a)]);
    }
    for(let i=0;i<9;i++) {
      const point=(j,r)=>map(x+points[j%9][0]*r,y+points[j%9][1]*r);
      face(random()<.65?rust:gilt,point(i,1),point(i+1,1),point(i+1,.71),point(i,.71));
      face(random()<.85?scab:0x673d2c,map(x,y),point(i,.71),point(i+1,.71));
    }
  }
  function pane(a,b,c,d,broken) {
    const corners=[a,b,c,d];
    if(memory || !broken) {
      face(glass,a,b,mix(b,c,.6),mix(a,d,.43));
      face(glint,mix(a,d,.43),mix(b,c,.6),c,d);
      return;
    }
    const hole=mix(mix(a,b,.45),mix(d,c,.47),.53);
    for(let i=0;i<4;i++) {
      const p=corners[i],q=corners[(i+1)%4];
      let prev=mix(p,hole,.31);
      const n=i%2?6:11;
      for(let j=1;j<=n;j++) {
        const from=mix(p,q,(j-1)/n),to=mix(p,q,j/n);
        const next=mix(to,hole,j===n?.31:random()**2*(i===2?.29:.54)+.01);
        face(i<2?glass:glint,from,to,next,prev);
        face(0x92a5a0,prev,next,mix(next,to,.09));
        prev=next;
      }
    }
  }
  for(const s of sides) {
    const side=(x,y,z=.808)=>[x,y,s*z];
    const line=(x1,y1,x2,y2,z,w,c)=>rod(c,side(x1,y1,z),side(x2,y2,z),w,4,false);
    const panel=(a,b,y1,y2)=>{
      for(const [top,z,low,zz,c] of [[.889,.781,.84,.806,bright],[.84,.806,.683,.815,paint],[.683,.815,.62,.808,paint],[.62,.808,.363,.793,shade],[.363,.793,.263,.751,shade]]) {
        if(y1>=top && y2>=top) continue;
        const at=(x,y)=>side(x,y,z+(zz-z)*(top-y)/(top-low));
        face(c,at(a,top),at(a,Math.max(low,y1)),at(b,Math.max(low,y2)),at(b,top));
      }
    };
    let start=rear;
    for(const x of [-1.36,1.325]) {
      panel(start,x-.383,.263,.263);
      const arch=[[.383,.263],[.383,.363],[.366,.43],[.306,.544],[.23,.62],[.129,.662],[0,.678]];
      const rim=[...arch.map(([a,y])=>[-a,y]),...arch.slice(0,-1).reverse()];
      for(let i=1;i<rim.length;i++) {
        const [a,y]=rim[i-1],[b,v]=rim[i];
        panel(x+a,x+b,y,v);
        const p=side(x+a,y,.822),q=side(x+b,v,.822);
        face(ink,p,q,side(x+b,v,.55),side(x+a,y,.55));
        face(trim,p,q,side(x+b*1.04,v+.013,.824),side(x+a*1.04,y+.013,.824));
        face(ink,side(x,.32,.572),side(x+a,y,.572),side(x+b,v,.572));
      }
      start=x+.383;
      const tyre=[[.31,.59],[.31,.747,dark],[.29,.775,trim],[.21,.784,dark],[.186,.778,ink],[.147,.796,memory?metal:0x716558],[.103,.791,memory?0x747571:scab],[.093,.811,memory?metal:0x8e795e],[.045,.815,memory?metal:0x8e795e]];
      const polar=([r,z],i)=>side(x+r*Math.cos(i*Math.PI/9),.312+r*Math.sin(i*Math.PI/9),z);
      for(let i=0;i<18;i++) {
        for(let j=1;j<tyre.length;j++) {
          const a=tyre[j-1],b=tyre[j];
          face(b[2],polar(a,i),polar(a,i+1),polar(b,i+1),polar(b,i));
        }
        face(trim,side(x,.312,.818),polar(tyre[8],i),polar(tyre[8],i+1));
      }
      for(let i=0;i<10;i++) {
        const a=i*Math.PI/5;
        const slot=(r,v)=>side(x+r*Math.cos(a+v),.312+r*Math.sin(a+v),.798);
        face(ink,slot(.112,-.14),slot(.141,-.14),slot(.141,.14),slot(.112,.14));
      }
      block(dark,x-.366,.235,s*.7,.035,.185,.185,-.15);
    }
    panel(start,nose,.263,.263);
    block(trim,0,.712,s*.82,4.26,.046,.02);
    block(metal,0,.724,s*.832,4.24,.008,.006);
    block(dark,-.015,.286,s*.761,1.89,.047,.037);
    for(const [x,y] of [[-.926,.54],[-.084,.29],[.914,.29]]) {
      line(x,.872,x,.708,.814,.005,trim);
      line(x,.7,x,.62,.815,.005,trim);
      line(x,.62,x,y,.807,.005,trim);
      if(x<-.9) line(x,y,-1.064,.585,.806,.005,trim);
      if(x<.9) {
        block(dark,x+.166,.804,s*.817,.18,.046,.019);
        block(metal,x+.166,.818,s*.833,.16,.017,.024);
      }
    }
    block(trim,-.506,.89,s*.785,3.18,.034,.026);
    block(metal,-.505,.906,s*.798,3.18,.009,.013);
    block(memory?0xd6842e:0x905128,1.86,.793,s*.814,.111,.049,.013);
    const cab=(x,y,off=0)=>side(x,y,.781-(y-.889)*.236+off);
    const frames=[[-2.14,-1.935,paint],[-2.001,-1.849,null],[-1.071,-1.01,paint],[-.95,-.912,null],[-.113,-.113,trim],[-.018,-.018,null],[.995,.462,paint],[1.111,.542]];
    for(let j=0;j<frames.length-1;j++) {
      const [x,u,c]=frames[j],[y,v]=frames[j+1];
      const a=cab(x,.889),b=cab(y,.889),d=cab(u,1.398),e=cab(v,1.398);
      if(c) face(c,a,b,e,d);
      else {
        pane(a,b,e,d,(j===1?s===1:j===3?s===-1:true));
        for(const [p,q] of [[a,d],[d,e],[e,b],[a,b]]) rod(dark,p,q,.019,5,false);
        if(j===3) rod(trim,cab(-.752,.89),cab(-.725,1.398),.013,5,false);
      }
    }
    if(memory||s<0) {
      rod(dark,cab(.861,.946),side(.821,.963,.874),.028);
      block(trim,.807,.99,s*.856,.102,.105,.132,-.09);
      block(metal,.754,.994,s*.856,.008,.076,.109,-.09);
    } else block(trim,.854,.933,.778,.089,.055,.025);
    for(let i=0;i<13&&!memory;i++) {
      const x=rear+.135+random()*3.97;
      patina((u,v)=>side(u,v,.818+i*.0002),x,.767+random()*.045,.014+.095*random(),.008+.021*random());
      face(scab,side(x,.784,.817),side(x+.015,.784,.817),side(x+.008,.47+random()*.22,.812));
    }
    if(!memory) {
      for(const [x,len] of [[-2.14,.39],[-.965,1.89],[1.715,.42]]) {
        for(let i=0;i<30;i++) {
          const a=x+i*len/30,b=a+len/30;
          face(random()>.6?0x635643:0x574d3e,side(a,.272,.759),side(b,.272,.759),side(b,.36+.09*random(),.802),side(a,.36+.06*random(),.802));
        }
      }
    }
    block(fabric,.02,.804,s*.364,.505,.128,.533);
    block(fabric,-.166,.934,s*.364,.145,.521,.526,.196);
    block(trim,-.224,1.21,s*.364,.049,.105,.21);
    block(fabric,-.234,1.267,s*.364,.111,.137,.288,.137);
    block(shade,-.708,1.005,s*.702,.022,.222,.03);
    block(dark,-.804,.846,s*.695,.032,.32,.065);
    block(shade,-.704,1.403,s*.677,2.534,.027,.024);
    rod(metal,side(-1.97,1.416,.678),side(.562,1.416,.678),.009,6);
  }
  block(fabric,-.994,.911,0,.144,.442,1.335,.177);
  block(dark,.804,.84,0,.431,.141,1.48);
  block(trim,.674,.934,-.346,.207,.104,.44);
  rod(ink,[.434,.945,-.363],[.72,.814,-.363],.034);
  const steering=a=>[.441+.099*Math.cos(a),.941+.131*Math.cos(a),-.363+.163*Math.sin(a)];
  for(let i=0;i<14;i++) rod(dark,steering(i*Math.PI/7),steering((i+1)*Math.PI/7),.014,4,false);
  block(dark,.441,.941,-.363,.046,.043,.314);
  block(dark,-.704,1.401,0,2.407,.025,1.32);
  for(const s of sides) {
    const x=s===1?1.111:rear, u=s===1?.542:-1.935;
    const wind=(h,z)=>[x+(u-x)*h,.889+.509*h,z*(.781-.12*h)];
    pane(wind(0,-1),wind(0,1),wind(1,1),wind(1,-1),s<0);
    rod(shade,wind(0,-1),wind(0,1),.021,5,false);
    rod(trim,wind(1,-1),wind(1,1),.02,5,false);
    for(const i of sides) {
      rod(trim,wind(0,i),wind(1,i),.022,6);
      if(i===1||s>0) {
        const z=i===1?.06:-.83;
        const wiper=(t,v)=>[wind(t,v)[0]+s*.019,wind(t,v)[1]+.01,wind(t,v)[2]];
        rod(ink,wiper(.004,z),wiper(.14,z+.415),.01,5);
        rod(dark,wiper(.11,z+.11),wiper(.17,z+.69),.012,5);
      }
    }
  }
  const roof=[[-1.962,1.398,.67],[-1.864,1.466,.614],[.434,1.466,.614],[.562,1.398,.67]];
  for(let i=1;i<roof.length;i++) {
    const [a,y,z]=roof[i-1],[b,v,w]=roof[i];
    face(bright,[a,y,z],[b,v,w],[b,v,-w],[a,y,-z]);
    for(const s of sides) face(paint,[a,y,s*z],[b,v,s*w],[b,1.398,.678*s],[a,1.398,.678*s]);
  }
  const hood=(x,z,h=0)=>[x,.891-(x-1.111)*.062+h,z];
  face(paint,hood(1.111,.65),hood(nose,.65),hood(nose,-.65),hood(1.111,-.65));
  for(const s of sides) {
    face(bright,hood(1.111,.65*s),hood(nose,.65*s),[nose,.889,.781*s],[1.111,.889,.781*s]);
    rod(shade,hood(1.111,.635*s),hood(nose,.635*s),.007,4);
    for(let i=0;i<11;i++) {
      const z=s*(.1+i*.034);
      rod(trim,hood(1.149,z),hood(1.219,z),.008,4,false);
    }
  }
  for(let i=0;!memory&&i<23;i++) {
    const x=1.371+random()*.625,z=(random()-.5)*.996;
    patina((u,v)=>hood(u,v,.002+.0002*i),x,z,.035+random()*.099,.021+random()*.104);
    if(i<10) patina((u,v)=>[u,1.468+i*.0002,v],x-2.785,z,.113,.082);
  }
  for(const s of sides) {
    const x=s>0?nose:rear;
    const end=(c,y,z,l,h,w,t)=>block(c,x+s*t,y,z,l,h,w);
    end(shade,.365,0,.064,.202,1.504,-.037);
    end(paint,.651,0,.028,s>0?.354:.476,1.56,-.013);
    for(const k of sides) {
      face(paint,[x,.889,.781*k],[x,.827,.65*k],[x,.804,.65*k],[x,.804,.801*k]);
      face(shade,[x,.262,.751*k],[x,.364,.793*k],[x,.805,.812*k],[x,.805,.743*k]);
    }
    end(dark,.408,0,.145,.165,1.661,.051);
    end(trim,.463,0,.155,.034,1.67,.05);
    end(metal,.462,0,.01,.012,1.589,.131);
    for(const k of sides) block(dark,x-s*.112,.41,.799*k,.316,.153,.061);
    const y=s>0?.403:.636;
    end(ink,y,0,.03,.12,.498,s>0?.121:.018);
    end(memory?0xe8dfba:0x948976,y,0,.01,.101,.471,s>0?.14:.036);
    for(let i=0;i<8;i++) {
      const z=-.191+.051*i;
      end(trim,y,z,.005,.051,.019,s>0?.148:.044);
    }
  }
  block(ink,2.16,.668,0,.048,.284,1.552);
  for(let i=0;i<6;i++) block(trim,2.19,.554+i*.041,0,.026,.015,.782);
  block(metal,2.204,.661,0,.016,.089,.071);
  block(trim,2.215,.661,0,.009,.057,.041);
  block(shade,-2.164,.826,0,.036,.045,1.518);
  block(trim,-2.17,.741,0,.044,.046,.193);
  for(const s of sides) {
    block(metal,2.188,.672,s*.553,.031,.223,.301);
    block(memory?0xe3d9b9:0x908970,2.208,.672,s*.553,.02,.195,.269);
    block(memory?0xe9a247:0x844628,2.184,.671,s*.748,.047,.197,.077);
    for(let i=0;i<7;i++) block(memory?0xc9c4ac:0x7e7d70,2.22,.672,s*(.437+.038*i),.006,.172,.008);
    block(trim,-2.168,.656,s*.621,.052,.262,.318);
    for(let j=0;j<3;j++) {
      const c=j===2?(memory?0xf19a34:0xa3562a):(memory?0xaf2e22:0x632822);
      block(c,-2.197,.575+j*.084,s*.632,.028,.075,.281);
      block(j===1?metal:c,-2.216,.575+j*.084,s*.562,.013,.056,.109);
    }
    block(trim,-.708,1.57,s*.566,2.154,.041,.048);
    block(metal,-.708,1.584,s*.566,2.166,.021,.047);
    for(const x of [-1.621,-.705,.21]) {
      block(trim,x,1.502,s*.565,.098,.105,.056);
      block(metal,x,1.534,s*.274,.047,.031,.552);
    }
  }
  if(memory) {
    for(const [x,l,h,w,c] of [[-1.356,.592,.422,.68,0xaf8657],[-.688,.716,.513,.692,0xba915f],[.004,.592,.361,.631,0x9c7549]]) {
      const y=1.554+h*.5;
      block(c,x,y,-.156,l,h,w);
      block(0xd7b57d,x,y,-.156,.071,h+.008,w+.008);
      block(0x715432,x,y+h*.5+.002,-.156,l,.004,.009);
      for(const s of sides) {
        block(0x47392a,x+.126,y+.071,-.156+s*w*.5,.111,.033,.013);
        block(0xd8c6a4,x-.14,y-.052,-.156+s*w*.5,.124,.092,.011);
      }
    }
    const rug=(x,t,r,c)=>rod(c,[x,1.723,.369],[t,1.723,.369],r,16);
    rug(-1.721,.317,.161,0x994434);
    for(const a of [-1.682,.152]) {
      rug(a,a+.03,.164,0xd89457);
      rug(a+.044,a+.088,.164,0x432f33);
      rug(a+.106,a+.114,.164,0xe6c69b);
    }
    for(const s of sides) {
      const x=s>0?.319:-1.723;
      const spiral=t=>[x,1.723+.006*t*Math.sin(t),.369+.006*t*Math.cos(t)];
      for(let i=0;i<51;i++) rod(0xe3b590,spiral(i*.5),spiral((i+1)*.5),.005,3,false);
    }
    for(const [x,h] of [[-1.48,1.986],[.115,1.925]]) {
      const path=[[1.55,-.593],[h,-.503],[h,.186],[1.89,.431],[1.802,.54],[1.55,.592]];
      for(let i=1;i<path.length;i++) {
        const a=path[i-1],b=path[i];
        face(0x343833,[x,...a],[x+.043,...a],[x+.043,...b],[x,...b]);
      }
      block(metal,x+.022,1.64,.573,.064,.072,.031);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions,3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors,3));
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo,new THREE.MeshStandardMaterial({vertexColors:true,side:THREE.DoubleSide,flatShading:true}));
  if(memory) mesh.position.y=-.007;
  else {
    mesh.position.y=-.168;
    mesh.position.x=-.015;
    mesh.rotation.z=-.022;
  }
  group.add(mesh);
  return group;
}
