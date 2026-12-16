import * as THREE from 'three';

export function build(memory = false) {
  const positions = [], colors = [];
  const pi = Math.PI, { sin, cos } = Math;
  let seed = 12437;
  const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const choose = (old, alive) => memory ? alive : old;
  const tint = (c, f) => new THREE.Color(c).multiplyScalar(f);
  const vary = (c, amount = .22) => tint(c, 1 + (rand() - .5) * amount);
  const lime = choose(0x8a8980, 0xf0daac), trim = choose(0xa8a69a, 0xffedc6);
  const stone = choose(0x726f65, 0xb29a7b), dark = choose(0x282d2e, 0x52433b);
  const slate = choose(0x41494c, 0x9e5541), metal = choose(0x54463d, 0x566962);
  const wood = choose(0x4b514a, 0x286061), ochre = choose(0x91704c, 0xe5ac4e);
  const ink = 0x13191c, glass = choose(0x28373c, 0x46616b);
  let I = 1, J = 0, D = 0;
  function face(i = 1, j = 0, d = 0) { I = i; J = j; D = d; }
  function tri(c, a, b, e) {
    const col = c.isColor ? c : new THREE.Color(c);
    for (const [x, y, z] of [a, b, e]) {
      positions.push(I*x + J*(D+z), y, I*(D+z) - J*x);
      colors.push(col.r, col.g, col.b);
    }
  }
  function quad(c, a, b, e, f) { tri(c, a, b, e); tri(c, a, e, f); }
  function panel(c, x, y, z, w, h) {
    quad(c, [x-w/2,y,z], [x+w/2,y,z], [x+w/2,y+h,z], [x-w/2,y+h,z]);
  }
  function bar(c, x, y, u, v, z, width) {
    const k = .5*width/Math.hypot(u-x,v-y), dx = (y-v)*k, dy = (u-x)*k;
    quad(c, [x-dx,y-dy,z], [u-dx,v-dy,z], [u+dx,v+dy,z], [x+dx,y+dy,z]);
  }
  function block(c, x, y, z, w, h, d, back = false) {
    const a = x-w/2, b = x+w/2, t = y+h, f = z+d;
    panel(c, x,y,f,w,h);
    quad(c, [a,t,f],[b,t,f],[b,t,z],[a,t,z]);
    quad(tint(c,.63), [a,y,z],[b,y,z],[b,y,f],[a,y,f]);
    quad(c, [a,y,z],[a,y,f],[a,t,f],[a,t,z]);
    quad(c, [b,y,f],[b,y,z],[b,t,z],[b,t,f]);
    if (back) panel(c,x,y,z,w,h);
  }
  function ring(c, x, y, z, r, R, a, b) {
    const p = (l,t) => [x+l*cos(t),y+l*sin(t),z];
    quad(c, p(r,a), p(R,a), p(R,b), p(r,b));
  }
  function drip(c,x,y,z,w,h) {
    const c1 = x+w*.27, c2 = x-w*.42;
    quad(c, [c2,y-h*.53,z], [c1,y-h,z], [x+w/2,y,z], [x-w/2,y,z]);
    tri(c, [x-w*.3,y-h*1.22,z], [x,y-h*.5,z], [c2,y-h*.53,z]);
    tri(tint(c,.87), [x+w*.21,y-h*1.43,z+.001], [x+w*.37,y,z+.001], [x+w*.17,y,z+.001]);
  }
  function lostPlaster(x,y,z,w,h,c,brick=false) {
    const contour = [];
    for(let i=0;i<15;i++) {
      const a = 2*pi*i/15, r = .56+rand()*.56;
      contour.push([x+cos(a)*r*w,y+sin(a)*r*h,z]);
    }
    for(let i=0;i<15;i++) tri(c,[x,y,z],contour[i],contour[(i+1)%15]);
    if(brick) {
      for(let j=-1;j<=1;j++) {
        for(let n=-1;n<=1;n++) {
          panel(vary(0x7d5947,.63),x+(n+j*.32)*w*.44,y+(j-.5)*h*.35,z+.002,w*.414,h*.314);
        }
      }
    }
  }
  function windowBay(x,y,w,front) {
    const h = 1.91, l = x-w/2, r = x+w/2, t = y+h;
    panel(trim, x,y-.06,.019,w+.21,h+.18);
    panel(dark, x,y,.024,w,h);
    quad(tint(stone,.68),[l,y,.068],[l+.09,y+.08,.03],[l+.09,t-.08,.03],[l,t,.068]);
    quad(stone,[r-.09,y+.08,.03],[r,y,.068],[r,t,.068],[r-.09,t-.08,.03]);
    quad(tint(stone,.4),[l+.09,t-.08,.03],[r-.09,t-.08,.03],[r,t,.068],[l,t,.068]);
    const boarded = !memory && rand()<.12;
    const curtains = memory && rand()<.53;
    const glow = memory && rand()<.19;
    for (let i=0;i<2;i++) {
      for (let j=0;j<3;j++) {
        const a = i ? x+.046 : l+.112, b = i ? r-.112 : x-.046;
        const low = y+.085+j*.59, high = low+.55;
        const c = vary(glow ? 0xe0ae69 : tint(glass,.77+.2*j),.5);
        if (!memory && rand()<.31) {
          panel(ink,(a+b)/2,low,.035,b-a,.55);
          const v = low+.13+rand()*.39;
          const from = rand()<.5 ? a : b, to = a+b-from;
          tri(c,[from,low,.039],[from+rand()*(to-from),low,.039],[from,v,.039]);
          tri(c,[to,v-.08,.039],[to,high,.039],[from,high,.039]);
          if (rand()<.46) tri(c,[from,v,.039],[from,high,.039],[(a+b)/2,v+.032,.039]);
        } else {
          panel(c,(a+b)/2,low,.035,b-a,.55);
        }
      }
      if (curtains) {
        const a = i ? r-.12 : l+.12, d = i ? -1 : 1;
        quad(0xc8b899,[a,y+.085,.04],[a+d*.1,y+.085,.04],[a+d*.28,t-.1,.04],[a,t-.1,.04]);
      }
    }
    panel(wood,x,y+.07,.049,.076,h-.14);
    panel(wood,x,y+1.206,.052,w-.2,.072);
    panel(tint(wood,.82),x,y+.62,.052,w-.2,.039);
    if (boarded) {
      bar(0x605348,l-.06,y+.26,r+.08,t-.43,.094,.17);
      bar(0x4e4941,l-.08,y+.96,r+.03,y+.82,.104,.15);
    }
    if (!memory) {
      drip(vary(0x726f62),x+rand()*.83-.415,y,.011,.09+rand()*.32,.25+rand()*.71);
      drip(vary(0x716e62),x+rand()*1.16-.58,y,.014,.035+rand()*.095,.27+rand()*.66);
    } else if (front && rand()<.58) {
      for (let i=-2;i<=2;i++) {
        const u=x+i*.218, v=y+1.46+i*i*.045;
        tri([0xdc995c,0xb94d3b,0xe6c761,0x538878,0xe7c28b][i+2],[u,v-.18,.059],[u+.091,v+.022*i,.059],[u-.091,v-.022*i,.059]);
      }
    }
    block(stone,x,y-.135,.013,w+.32,.13,.197);
    panel(tint(lime,.51),x,t+.04,.05,w+.25,.08);
    panel(trim,x,t+.12,.077,w+.33,.097);
  }
  function cracks(x,y,n,z) {
    for (let i=0;i<n;i++) {
      const v = y-.06-rand()*.27, u=x+rand()*.33-.165;
      bar(0x524e47,x,y,u,v,z,.011+.018*(1-i/n));
      if (i===2 || i===4) tri(0x534f46,[u,v,z],[u+.021,v+.018,z],[u+.24,v-.13,z]);
      x=u; y=v;
    }
  }
  function masonry(width,front,side) {
    panel(lime,0,-.17,0,width,7.1);
    panel(tint(lime,.68),0,6.47,.003,width,.45);
    panel(tint(stone,.55),0,-.16,.03,width,.94);
    for (let j=0;j<2;j++) {
      for (let l=-width/2;l<width/2-.03;) {
        let r=Math.min(width/2,l+.5+rand()*.82);
        if (width/2-r<.21) r=width/2;
        const y=j*.39-.065, z=.034+rand()*.019;
        quad(vary(stone,.58),[l+.009,y,z],[r-.012,y+.003,z],[r-.018,y+.363,z],[l+.01,y+.374,z]);
        l=r;
      }
    }
    block(stone,0,.714,.001,width+.06,.08,.106);
    block(stone,0,3.42,.004,width+.04,.124,.095);
    panel(tint(lime,.67),0,3.34,.009,width,.08);
    panel(trim,0,3.57,.013,width,.064);
    block(trim,0,6.68,.001,width+.08,.18,.145);
    for (const sign of [-1,1]) {
      for (let j=0;j<13;j++) {
        const w=j%2?.35:.5;
        panel(vary(trim,.29),sign*(width-w)/2,.804+j*.452,.018,w,.433);
      }
    }
    if (!memory) {
      for (let i=0;i<width*1.8;i++) {
        const x=(rand()-.5)*(width-.6);
        drip(vary(0x746e61,.3), x, i%2?6.7:3.41,.005+rand()*.003,.07+rand()*.37,.44+rand()*1.7);
      }
      for (const k of [-1,1]) cracks(k*(width/2-.54),6.64,7,.015);
      for(let i=0;i<(side?3:6);i++) {
        const x=(i+.53)*width/(side?3:6)-width/2;
        lostPlaster(x,i%2?3.904:.84,.016,.26+rand()*.86,.166+rand()*.213,vary(0x635c51),i%3!==0);
        lostPlaster(x+.22,.08+sin(x)*.087,.058,.37+rand()*.47,.091+rand()*.18,vary(0x626152));
      }
    }
    for (let j=0;j<2;j++) {
      const y=1.037+j*3.216;
      for (const x of side ? [-2.18,0,2.18] : [-6.03,-4.21,-2.39,0,2.39,4.21,6.03]) {
        if (!front || x) windowBay(x,y,side?1.36:1.265,front);
      }
    }
    if (side) {
      tri(tint(lime,.91),[-3.7,6.93,0],[3.7,6.93,0],[0,9.65,0]);
      for (const k of [-1,1]) {
        bar(stone,0,9.42,k*3.64,6.85,.03,.15);
        const x=k*.57;
        panel(trim,x,7.11,.04,.76,1.23);
        panel(dark,x,7.18,.05,.58,1.065);
        for(let i=0;i<7;i++) panel(wood,x,7.24+i*.14,.061,.565,.076);
        block(stone,x,7.08,.022,.82,.08,.143);
      }
    } else {
      for (const k of [-1,1]) {
        const x = 6.96*k;
        block(metal,x,memory||k<0?.07:1.54,.129,.092,memory||k<0?6.57:5.1,.095,true);
        for (const y of [2,3.68,6.26]) block(dark,x,y,.079,.15,.056,.16);
      }
    }
  }
  for (const k of [-1,1]) {
    face(k,0,3.7);
    masonry(14.96,k===1,false);
    face(0,k,7.48);
    masonry(7.4,false,true);
  }

  face(1,0,3.986);
  block(trim,0,-.12,-.288,3.26,6.985,.288);
  panel(lime,0,.16,.006,2.901,6.38);
  for (const k of [-1,1]) {
    const x=k*1.46;
    block(stone,x,.02,.009,.36,.684,.143);
    block(trim,x,.704,.009,.27,5.87,.086);
    block(stone,x,6.403,.016,.381,.132,.112);
    block(trim,x,6.532,.018,.424,.153,.163);
  }
  for(let i=0;i<3;i++) block(vary(stone),0,-.062+i*.114,-.013,2.96-i*.172,.117,.51-i*.128);
  const hinge = 2.336;
  panel(ink,0,.278,.024,1.997,hinge-.277);
  for (const k of [-1,1]) {
    const x=k*1.105;
    block(dark,x,.267,.015,.25,2.09,.072);
    for(let i=0;i<5;i++) block(vary(stone),x,.285+i*.403,.021,.254,.386,.127+rand()*.023);
    block(trim,x,hinge-.104,.013,.338,.107,.199);
    const a=k*.47;
    panel(wood,a,.288,.036,.887,2.004);
    for (let i=0;i<2;i++) {
      const y=.411+i*.804, h=i? .926:.662;
      panel(tint(wood,.47),a,y,.048,.681,h);
      panel(tint(wood,1.27),a,y+.032,.052,.631,h-.076);
      if (i) {
        panel(dark,a,y+.077,.061,.572,.719);
        for (const s of [-1,1]) panel(tint(glass,.71),a+s*.133,y+.099,.064,.227,.669);
      }
    }
    for (const y of [.548,2.056]) block(metal,k*.808,y,.061,.271,.051,.026);
    for(let i=0; i<6 && !memory; i++) drip(vary(0x363932),a+rand()*.69-.345,1.085,.059,.055+rand()*.113,.23+rand()*.33);
    block(metal,k*.117,1.014,.043,.079,.249,.03);
    block(ochre,k*.117,1.152,.072,.041,.038,.082);
    block(ochre,k*.184,1.147,.137,.169,.043,.032);
  }
  for (let i=0;i<16;i++) {
    const a=i*pi/16, b=a+pi/16;
    const p=(r,t,z)=>[r*cos(t), hinge+r*sin(t),z];
    tri(vary(glass,.54),[0,hinge,.038],p(.988,a,.038),p(.988,b,.038));
    ring(dark,0,hinge,.057,.924,1.211,a,b);
    ring(vary(stone,.3),0,hinge,.154,.986,1.235,a+.008,b-.008);
    quad(tint(stone,.54),p(.986,a,.154),p(.986,b,.154),p(.986,b,.057),p(.986,a,.057));
    if (!(i%2)) bar(wood,0,hinge,.95*cos(a),hinge+.95*sin(a),.068,.053);
    ring(wood,0,hinge,.071,.347,.392,a,b);
  }
  block(wood,0,hinge-.044,.054,1.962,.099,.073);
  quad(trim,[-.12,3.262,.167],[.12,3.262,.167],[.184,3.662,.167],[-.184,3.662,.167]);
  block(stone,0,3.747,.006,2.681,.136,.15);
  const cy=5.214;
  for (let i=0;i<36;i++) {
    const a=i*pi/18,b=a+pi/18;
    tri(vary(trim,.08),[0,cy,.024],[cos(a),cy+sin(a),.024],[cos(b),cy+sin(b),.024]);
    ring(vary(wood),0,cy,.03,.951,1.074,a,b);
    ring(ochre,0,cy,.033,1.014,1.042,a,b);
    if (!(i%3)) {
      const v=i%9?.724:.655;
      bar(dark,v*cos(a),cy+v*sin(a),.887*cos(a),cy+.887*sin(a),.039,i%9?.058:.095);
    }
  }
  bar(dark,.051,cy+.11,-.296,cy-.736,.046,.053);
  bar(dark,-.113,cy+.081,.456,cy-.369,.052,.083);
  panel(ochre,0,cy-.076,.062,.152,.152);
  if (!memory) {
    cracks(-.544,6.413,6,.067);
    cracks(1.006,4.632,4,.068);
    lostPlaster(-.654,5.864,.071,.108,.166,0x777065);
    lostPlaster(-.514,5.822,.072,.053,.087,0x878070);
    lostPlaster(1.147,4.11,.022,.173,.295,0x635f53);
    lostPlaster(-1.129,3.419,.024,.281,.256,0x635f53,true);
    for(const k of [-1,1]) {
      for(let i=0;i<13;i++) {
        const x=k*(.154+rand()*.746), y=.304+rand()*.116;
        tri(vary(0x343832),[x,y,.068],[x+.027,y,.068],[x+.011,y+rand()*.37,.068]);
      }
      for(let i=0;i<5;i++) drip(vary(0x5e5f4e),k*(.998+rand()*.193),.483+rand()*.317,.186+rand()*.006,.068,.12+rand()*.166);
    }
    for(let i=0;i<13;i++) {
      const x=rand()*1.92-.96;
      drip(vary(0x827b68),x,cy-Math.sqrt(1.105-x*x),.019,.064+rand()*.123,rand()*.36);
    }
  }

  face();
  const pitch=.726, ridge=9.632, eave=4.322;
  for (const k of [-1,1]) {
    face(k,0,0);
    const roof=(x,z,s=0)=>[x,ridge-z*pitch+s,z];
    quad(dark,roof(-7.91,eave),roof(7.91,eave),roof(7.91,0),roof(-7.91,0));
    for (let j=0;j<15;j++) {
      const t=j*eave/15, b=(j+1)*eave/15;
      const tile=(c,l,r,s=0)=>quad(c,roof(l,b,.076+s),roof(r,b,.076+s),roof(r,t,.029+s),roof(l,t,.029+s));
      const cut=!memory && j>5 && j<13;
      const left=3.086+rand()*.54+Math.abs(j-9)*.17, right=5.97-rand()*.55-Math.abs(j-9)*.14;
      tile(vary(slate,.22),-7.897,cut?left:7.897);
      if (cut) tile(vary(slate),right,7.897);
      for (let n=0;n<18;n++) {
        const l= -7.85+rand()*15.32;
        if(!cut || l+.32<left || l>right) tile(vary(slate,.73),l,l+.294,.002+n*.0006);
      }
      const lip=(l,r)=>quad(tint(slate,.47),roof(l,b,.006),roof(r,b,.006),roof(r,b,.076),roof(l,b,.076));
      lip(-7.898,cut?left:7.898);
      if (cut) lip(right,7.898);
    }
    if(!memory) {
      for(let x=3.5;x<6;x+=.51) quad(0x6c5845,roof(x,3.83,.016),roof(x+.084,3.83,.016),roof(x+.084,1.414,.016),roof(x,1.414,.016));
    }
    for (const s of [-1,1]) {
      const x = s*7.918;
      quad(wood,roof(x,eave,-.185),roof(x,0,-.185),roof(x,0,.093),roof(x,eave,.093));
      quad(dark,roof(x,eave,-.185),roof(x,0,-.185),roof(x*.94,0,-.185),roof(x*.94,eave,-.185));
    }
    block(metal,0,6.36,4.236,15.867,.154,.18,true);
    for(let i=-10;i<=10;i++) block(dark,i*.736,6.269,3.704,.115,.166,.473);
  }
  face();
  block(metal,0,9.621,-.139,15.879,.148,.278,true);
  tri(trim,[-1.65,6.795,3.991],[1.65,6.795,3.991],[0,8.094,3.991]);
  tri(lime,[-1.35,6.866,4.003],[1.35,6.866,4.003],[0,7.93,4.003]);
  block(trim,0,6.679,3.976,3.661,.169,.201);
  for (const k of [-1,1]) {
    quad(slate,[0,8.212,4.246],[k*1.963,6.645,4.246],[k*1.963,6.645,1.99],[0,8.212,1.99]);
    quad(wood,[0,8.066,4.25],[k*1.963,6.499,4.25],[k*1.963,6.645,4.25],[0,8.212,4.25]);
    bar(trim,0,7.941,k*1.46,6.78,4.107,.103);
  }
  for(let i=-2;i<=2;i++) panel(dark,i*.126,7.054,4.014,.072,.51-.104*Math.abs(i));

  function lathe(c,n,points) {
    for (let j=1;j<points.length;j++) {
      for(let i=0;i<n;i++) {
        const v=(k,index)=>{
          const a=(2*k+1)*pi/n, [y,r]=points[index];
          return [cos(a)*r,y,sin(a)*r];
        };
        const shade=vary(c,.19);
        tri(shade,v(i+1,j-1),v(i,j-1),v(i,j));
        if (points[j][1]) tri(shade,v(i+1,j-1),v(i,j),v(i+1,j));
      }
    }
  }
  const copper=choose(0x52594f,0x4a7068);
  lathe(wood,8,[[8.815,.98],[9.906,.98],[9.993,1.095]]);
  lathe(copper,8,[[9.988,1.131],[10.081,1.131],[10.254,.847],[10.281,0]]);
  for (let i=0;i<8;i++) {
    const a=(2*i+1)*pi/8;
    block(wood,.783*cos(a),10.157,.783*sin(a)-.066,.132,1.417,.132,true);
  }
  lathe(ochre,12,[[10.518,.457],[10.581,.457],[10.71,.351],[11.079,.271],[11.173,.125],[11.37,.066]]);
  lathe(dark,8,[[10.39,.074],[10.666,.074]]);
  lathe(wood,8,[[11.361,.912],[11.53,.912],[11.617,1.158],[11.618,0]]);
  lathe(copper,8,[[11.602,1.18],[11.711,1.18],[11.911,.756],[12.246,.591],[12.828,.245],[13.372,.042]]);
  lathe(ochre,8,[[13.319,.058],[13.402,.131],[13.486,.131],[13.561,.034],[13.966,0]]);
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geometry.computeVertexNormals();
  const group = new THREE.Group();
  group.add(new THREE.Mesh(geometry, new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide,flatShading:true})));
  return group;
}
