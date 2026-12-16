import * as THREE from 'three';

export function build(memory = false) {
  const group = new THREE.Group();
  const positions = [], colors = [];
  let seed = 18969;
  const rand = () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296;
  const pick = a => a[Math.floor(rand()*a.length)];
  const tint = (c, f) => (typeof c === 'number' ? new THREE.Color(c) : c.clone()).multiplyScalar(f);
  const m = memory;
  const wall = m ? 0xd5b68b : 0x807d70, stone = m ? 0xb09f8d : 0x706d64;
  const pine = m ? 0x82543a : 0x534b42, trim = m ? 0xe7d5af : 0xa19c88;
  const green = m ? 0x396255 : 0x3d5350, red = m ? 0xb83c2d : 0x803e33;
  const metal = m ? 0x595d5c : 0x544d44, rust = 0x80452d, dark = 0x21292a;
  const pane = m ? 0x535e5c : 0x26363d, slate = m ? 0x71564b : 0x44494a;
  let ux=1, uz=0, depth=0;
  function face(side) {
    ux=[1,0,-1,0][side]; uz=[0,-1,0,1][side];
    depth=ux ? 3.88 : 4.76;
  }
  function tri(a,b,c,col) {
    if(typeof col==='number') col = new THREE.Color(col);
    for (const [x,y,z] of [a,b,c]) {
      positions.push(x*ux-(z+depth)*uz,y,x*uz+(z+depth)*ux);
      let f=m ? .76+.24*Math.min(1,Math.max(y,0)) : .43+.57*Math.min(1,Math.max(y,0)/1.68);
      if(depth===3.88 && ux===1 && z<.29 && y<2.9) f*=1-.43*Math.max(0,(y-.7)/2.2);
      colors.push(col.r*f,col.g*f,col.b*f);
    }
  }
  function quad(a,b,c,d,col) {tri(a,b,c,col);tri(a,c,d,col)}
  function rect(x,y,z,w,h,col) {
    const a=x-w/2,b=x+w/2,l=y-h/2,u=y+h/2;
    quad([a,l,z],[b,l,z],[b,u,z],[a,u,z],col);
  }
  function block(x,y,z,w,h,d,col,closed=true) {
    const a=x-w/2,b=x+w/2,l=y-h/2,u=y+h/2,s=z-d/2,t=z+d/2;
    rect(x,y,t,w,h,col);
    quad([a,l,s],[a,l,t],[a,u,t],[a,u,s],tint(col,.81));
    quad([b,l,t],[b,l,s],[b,u,s],[b,u,t],tint(col,.9));
    quad([a,u,t],[b,u,t],[b,u,s],[a,u,s],tint(col,1.12));
    if(closed) {
      rect(x,y,s,-w,h,col);
      quad([a,l,s],[b,l,s],[b,l,t],[a,l,t],tint(col,.54));
    }
  }
  function bar(a,b,w,col,d=w) {
    const p=new THREE.Vector3(...a),q=new THREE.Vector3(...b);
    const axis=q.clone().sub(p).normalize();
    const r=new THREE.Vector3(0,0,1);
    if(Math.abs(axis.z)>.98) r.set(1,0,0);
    r.cross(axis).normalize();
    const v=axis.clone().cross(r);
    const ends = point => [[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>
      point.clone().addScaledVector(r,w*i/2).addScaledVector(v,d*j/2).toArray());
    const l=ends(p),u=ends(q);
    for(let i=0;i<4;i++) quad(l[i],l[(i+1)%4],u[(i+1)%4],u[i],col);
    quad(...u,col);quad(...l.reverse(),col);
  }
  function casement(x,y,shutters) {
    const glass = m && rand()<.36 ? 0xd5a672 : pane;
    block(x,y,.068,1.24,1.65,.10,pine,false);
    rect(x,y,.125,1.12,1.54,trim);
    rect(x,y,.129,1,1.4,glass);
    if(m) {
      for(const s of [-1,1])
        quad([x+s*.49,y-.69,.132],[x+s*.3,y-.69,.132],[x+s*.045,y+.7,.132],[x+s*.49,y+.7,.132],0xb9ac91);
    } else {
      rect(x,y+.49,.132,.99,.40,0x3d4b50);
      tri([x-.48,y+.26,.134],[x-.44+rand()*.37,y+.26,.134],[x-.48,y+.17-rand()*.78,.134],0x536266);
      if(rand()<.68) tri([x+.47,y-.65,.137],[x+.47,y+.22,.137],[x+.09,y+rand()*.68-.55,.137],dark);
    }
    rect(x,y,.143,.065,1.44,trim);
    rect(x,y+.26,.146,1,.066,trim);
    block(x,y-.85,.12,1.43,.11,.27,stone,false);
    block(x,y+.86,.11,1.4,.09,.19,pine,false);
    if(shutters) for(const s of [-1,1]) {
      const X=x+.94*s;
      if(!m && rand()<.27) {
        rect(X,y,.055,.54,1.57,tint(wall,.6));
        continue;
      }
      const Y=y-(m?0:rand()*.14);
      block(X,Y,.08,.55,1.56,.074,green,false);
      for(const i of [-1,1]) {
        rect(X+.094*i,Y,.12,.012,1.55,dark);
        rect(X,Y+.52*i,.126,.54,.105,tint(green,1.38));
        rect(X-.16*s,Y+.52*i,.13,.25,.034,dark);
      }
      if(!m) for(let i=0;i<6;i++) {
        const a=X+rand()*.48-.24,b=Y+rand()*1.14-.75;
        tri([a,b,.121],[a+.029,b+.09,.121],[a,b+rand()*.37,.121],pine);
      }
    }
  }
  for(let side=0;side<4;side++) {
    face(side);
    const half=ux ? 4.76 : 3.88;
    rect(0,2.84,-.03,half*2,5.84,dark);
    if(ux) tri([-half,5.75,0],[half,5.75,0],[0,8.18,0],pine);
    for(let i=0;i<(ux?41:29);i++) {
      const y=.43+i*.19, end=Math.min(half,(8.25-y)*1.97);
      const top=Math.min(half,(8.055-y)*1.97);
      if(side===0 && i<13) continue;
      const c=tint(wall,(.82+rand()*.26)*(m?1:Math.min(1,.4+.19*y)));
      quad([-end,y,.047],[end,y,.047],[top,y+.194,.008],[-top,y+.194,.008],c);
      quad([-end,y,.047],[-end,y,.004],[end,y,.004],[end,y,.047],tint(c,.39));
      if(!m) for(let j=0;j<3;j++) {
        const a=(rand()*2-1)*(top-.28),b=y+rand()*.13;
        tri([a-.19,b,.048],[a+.27,b+.012,.048],[a,b+rand()*.068,.048],pick([pine,stone,trim]));
      }
    }
    for(let i=0;i<10;i++) block((i-4.5)*half/5,.178,.01,half/5-.012,.53,.16,tint(stone,.65+rand()*.33),false);
    for(const s of [-1,1]) block((half-.07)*s,2.9,.045,.165,5.8,.119,pine,false);
    block(0,2.99,.062,half*2,.155,.19,pine);
    const xs = ux ? [-3.08,0,3.08] : [-1.94,1.94];
    for(const x of xs) casement(x,4.37,true);
    if(side) {
      casement(xs[0],1.67,false);
      casement(xs.at(-1),1.67,false);
      if(side===2) {
        block(0,1.21,.079,1.52,2.48,.136,pine,false);
        rect(0,1.17,.154,1.3,2.34,green);
        for(let i=-3;i<=3;i++) rect(i*.155,1.17,.161,.009,2.34,dark);
        for(const y of [.34,1.95]) rect(0,y,.165,1.29,.135,tint(green,1.5));
        block(.48,1,.19,.18,.05,.09,metal);
      }
    }
    if(ux) {
      rect(0,6.59,.051,.95,.96,pine);
      rect(0,6.59,.052,.8,.8,dark);
      for(let i=0;i<6;i++) rect(0,6.25+i*.13,.059,.8,.079,green);
      for(const x of [-4.65,-2.5,0,2.5,4.65])
        block(x,7.98-Math.abs(x)*.503,.25,.165,.23,.72,pine);
      for(const s of [-1,1]) {
        bar([0,8.28,.55],[s*5.42,5.55,.55],.225,pine,.092);
        bar([0,8.34,.604],[s*5.42,5.61,.604],.063,trim,.032);
      }
    } else {
      block(0,5.53,.61,8.88,.143,.136,metal);
      block(-3.39,2.79,.164,.128,5.52,.131,metal);
      bar([-3.39,5.43,.62],[-3.39,5.12,.164],.13,metal);
      for(const y of [.43,2.81,4.79]) block(-3.39,y,.162,.18,.058,.18,tint(metal,.45));
    }
  }
  depth=0;ux=1;uz=0;
  for(const s of [-1,1]) {
    const roof=(x,z,dy=0)=>[x*s,8.32-x*.503+dy,z];
    quad(roof(0,-4.46),roof(0,4.46),roof(5.421,4.46),roof(5.421,-4.46),dark);
    for(let i=0;i<15;i++) {
      const x=i*.36;
      for(let j=0;j<8;j++) {
        const a=-4.46+j*1.115,b=a+1.115;
        if(!m && ((s===1 && Math.hypot(i-8,j*2-8)<2.6+rand()) || rand()<.045)) continue;
        const f=.107+rand()*(m?.01:.037);
        const c=tint(slate,.68+rand()*.45);
        quad(roof(x,a,.065),roof(x,b,.065),roof(x+.36,b,f),roof(x+.36,a,f),c);
        quad(roof(x+.36,a,.056),roof(x+.36,a,f),roof(x+.36,b,f),roof(x+.36,b,.056),tint(c,.54));
      }
    }
    for(let i=0;i<11;i++) {
      const z=i*.84-4.2;
      bar(roof(4.52,z,-.072),roof(5.34,z,-.072),.13,pine,.106);
    }
    if(!m && s===1) for(let i=0;i<4;i++) {
      const z=i*.6-.958;
      bar(roof(1.6,z,.027),roof(4.27,z,.027),.077,pine);
    }
  }
  block(0,8.39,0,.25,.194,8.99,metal);
  block(-2.29,7.85,-1.68,.74,2.12,.77,stone);
  block(-2.29,8.88,-1.68,.91,.146,.92,pine);
  for(const x of [-2.48,-2.1]) block(x,9.14,-1.68,.234,.448,.234,metal);
  for(let i=0;i<23;i++) {
    const x=-2.5+rand()*.42,y=7.58+rand()*1.18;
    rect(x,y,-1.292,.205,.079,tint(rust,.7+rand()*.7));
  }

  face(0);
  block(0,1.655,.035,9.27,2.513,.081,green,false);
  block(0,2.732,.137,9.37,.328,.22,tint(green,.72));
  block(0,2.878,.207,9.43,.07,.216,trim);
  block(-2.52,.5,.137,4.34,.152,.27,pine);
  block(2.92,.5,.137,3.54,.152,.27,pine);
  for(const x of [-4.54,-.35,1.16,3.22,4.52]) {
    block(x,1.457,.16,.194,2.86,.206,green);
    block(x,2.506,.172,.288,.155,.259,trim);
    block(x,.34,.164,.271,.685,.244,stone);
  }
  for(const x of [-3.47,-1.43,2.19]) {
    const w=1.907;
    rect(x,1.556,.09,w,2.007,trim);
    rect(x,1.558,.106,w-.093,1.905,m ? 0xb88956 : 0x1f2a2e);
    rect(x,2.345,.112,1.806,.328,m ? 0xf3cc8d : 0x405257);
    rect(x,2.156,.14,w,.055,green);
    for(let i=0;i<3;i++) {
      const y=.662+i*.45;
      rect(x,y,.117,1.81,.065,m ? pine : dark);
      if(m) for(let j=0;j<10;j++) {
        const a=x-.769+j*.171, h=.156+rand()*.172;
        rect(a,y+h/2+.03,.122,.127,h,pick([0x754533,0xc0824e,0x9a4732,green,trim]));
        rect(a,y+h*.48,.127,.127,.05,0xe6cfa5);
      }
    }
    if(!m) {
      const edge=(l,y,r)=>[x+l,y,r];
      for(const s of [-1,1]) {
        const corner=.895*s,h=.86+rand()*.93;
        const a=edge(corner,.611,.132),b=edge(corner,h,.132),c=edge(s*.42,h*.72+.21,.132);
        tri(a,b,c,0x34464a);
        tri(a,edge(s*(rand()*.31+.096),.611,.132),c,0x3c4d51);
        tri(edge(s*.42,h*.72+.21,.134),edge(corner*.82,h*.7,.134),edge(corner,.773,.134),0x405054);
        const t=1.794+rand()*.304;
        quad(edge(corner,2.127,.133),edge(s*rand()*.58,2.127,.133),
          edge(s*.63,t,.133),edge(corner,t-.053,.133),0x39494e);
      }
      for(let i=0;i<19;i++) {
        const a=x-.85+rand()*1.7;
        tri([a,.61,.135],[a+.063,.61,.135],[a-.025+rand()*.089,.622+rand()**3*.179,.135],pick([metal,stone,0x54666a]));
      }
    }
    block(x,.57,.2,w+.04,.093,.31,green);
  }
  block(-2.45,1.56,.148,.131,2.04,.186,green);
  block(.406,1.32,.149,1.288,2.501,.116,pine);
  rect(.406,1.32,.212,1.17,2.356,green);
  rect(.406,1.665,.216,.993,1.431,trim);
  rect(.406,1.665,.219,.918,1.356,m ? 0xdca968 : pane);
  rect(.406,.552,.216,.96,.556,tint(green,.67));
  block(.855,1.17,.274,.05,.328,.131,metal);
  block(.41,.051,.444,1.669,.174,.884,stone);
  for(const s of [-1,1]) bar([.412,2.29,.235],[.408+s*.239,1.879+s*(m?0:.078),.235],.011,metal);
  bar([.122,1.724-(m?0:.094),.238],[.694,1.724+(m?0:.094),.238],.274,m ? red : pine,.038);

  const canopy=(i,j)=>{
    const x=-4.505+i*.331;
    const damage=m ? 0 : Math.max(0,1-Math.abs(i-6)/5);
    return [x,2.927-j*(.653+damage*.273)+Math.sin(i*2.32)*j*(m?.006:.039),.294+j*(1.527-.253*damage)];
  };
  for(const i of [0,12,23]) bar([canopy(i,0)[0],2.045,.225],canopy(i,1),.043,metal);
  for(let i=0;i<23;i++) {
    const c=i%2 ? (m ? 0xefe2bd : 0x978d76) : (m ? red : 0x763f35);
    const a=canopy(i,0),b=canopy(i+1,0),p=canopy(i,1),q=canopy(i+1,1);
    if(!m && (i===5 || i===6 || i===17)) {
      tri(a,b,[p[0]+.152,p[1]-.17,p[2]-.81],c);
      continue;
    }
    quad(a,p,q,b,c);
    const l=[p[0],p[1]-.129,p[2]],r=[q[0],q[1]-.129,q[2]];
    quad(p,l,r,q,tint(c,.87));
    tri(l,[(l[0]+r[0])/2,(l[1]+r[1])/2-(m?.08:rand()*.154),l[2]+.014],r,tint(c,.87));
  }
  for(const [a,b] of [[0,6],[6,11],[11,23]]) bar(canopy(a,1),canopy(b,1),.031,metal);
  if(!m) for(let i=0;i<23;i++) {
    if(i===5 || i===6 || i===17) continue;
    const surface=(a,b)=>{
      b=Math.max(.01,b);
      const p=canopy(i,b),q=canopy(i+1,b);
      return [p[0]+.331*a,p[1]+(q[1]-p[1])*a+.013,p[2]+(q[2]-p[2])*a];
    };
    for(let j=0;j<18;j++) {
      const a=rand()*.85,b=1-rand()**2*.775;
      tri(surface(a,b),surface(a+.025+rand()*.11,b-.013),surface(a+.023,b-rand()**2*.29),tint(i%2 ? 0x93876d : 0x784c42,.6+rand()*.59));
    }
  }

  block(3.867,1.006,.62,1.085,2.016,.841,red);
  block(3.867,.122,.626,1.088,.24,.847,dark);
  rect(3.867,1.485,1.044,.974,.925,trim);
  rect(3.867,1.521,1.048,.902,.778,dark);
  for(let i=0;i<3;i++) {
    const y=1.194+.243*i;
    rect(3.867,y,1.051,.902,.031,metal);
    for(let j=0;j<5;j++) {
      if(!m && rand()<.79) continue;
      const x=3.53+j*.165;
      rect(x,y+.111,1.055,.092,.168,pick([red,green,trim]));
      rect(x,y+.132,1.059,.093,.033,trim);
    }
  }
  block(4.17,.792,1.062,.234,.409,.053,metal);
  rect(4.17,.906,1.092,.122,.027,dark);
  rect(4.17,.738,1.092,.073,.055,trim);
  rect(3.862,.421,1.048,.708,.221,dark);
  block(3.862,.528,1.079,.76,.06,.105,metal);
  if(!m) for(let i=0;i<69;i++) {
    const x=3.353+rand(),y=pick([.254,1.024,1.955])-.07+rand()*.079;
    tri([x,y,1.064],[x+.034,y,1.064],[x+.008,y+rand()*.204-.133,1.064],pick([rust,stone,pine]));
  }
  block(3.895,2.725,.375,.12,1.412,.122,metal);
  block(3.895,3.385,.728,.109,.096,.872,metal);
  const disk=(r,z,c)=>{
    for(let i=0;i<28;i++) {
      const p=j=>[3.895+r*Math.cos(j*Math.PI/14),2.803+r*Math.sin(j*Math.PI/14),z];
      tri([3.895,2.803,z],p(i),p(i+1),c);
    }
  };
  disk(.568,1.109,metal);disk(.533,1.118,trim);disk(.497,1.124,red);
  for(let i=0;i<28;i++) {
    const point=(j,z)=>[3.895+.568*Math.cos(j*Math.PI/14),2.803+.568*Math.sin(j*Math.PI/14),z];
    quad(point(i,1.109),point(i,1.04),point(i+1,1.04),point(i+1,1.109),metal);
  }
  disk(.568,1.04,metal);
  const label=(x,y)=>[3.895+x*.9+y*.32,2.803+y*.9-x*.32,1.137];
  const bottle=[[-.405,.121],[-.302,.112],[-.201,.129],[.003,.142],[.171,.067],[.382,.048],[.39,.062],[.427,.062]];
  for(let i=1;i<bottle.length;i++) {
    const [y,w]=bottle[i-1],[Y,W]=bottle[i];
    quad(label(-w,y),label(w,y),label(W,Y),label(-W,Y),trim);
  }
  if(!m) for(let i=0;i<49;i++) {
    const a=rand()*6.28,r=.553-rand()**2*.46;
    const x=3.895+Math.cos(a)*r,y=2.803+Math.sin(a)*r;
    tri([x,y,1.145],[x+.032,y+.028,1.145],[x+.025,y-rand()*.127,1.145],pick([rust,metal,pine]));
  }
  function crate(x,y,z) {
    block(x,y+.046,z,.724,.09,.493,tint(red,.52));
    for(const s of [-1,1]) {
      block(x+s*.336,y+.178,z,.055,.356,.49,red);
      for(let i=0;i<3;i++) block(x,y+.087+i*.114,z+s*.226,.673,.077,.032,tint(red,.79+rand()*.26));
    }
    if(m) for(let i=0;i<15;i++) {
      const a=x-.224+i%5*.112,b=z-.126+Math.floor(i/5)*.126,h=y+.325+rand()*.05;
      for(let j=0;j<5;j++) {
        const v=k=>[a+.065*Math.cos(k*1.257),h,b+.063*Math.sin(k*1.257)];
        const u=k=>[a+.047*Math.cos(k*1.257),h+.04,b+.047*Math.sin(k*1.257)];
        quad(v(j),v(j+1),u(j+1),u(j),tint(0xe7882d,.72+rand()*.42));
        tri(u(j),u(j+1),[a,h+.057,b],0xea9636);
        tri(v(j+1),v(j),[a,h-.095,b],0xb05c24);
      }
    }
  }
  crate(-3.98,0,.649);crate(-3.98,.36,.649);crate(-3.227,0,.697);
  crate(m?-2.47:-2.23,0,m?.697:1.352);
  for(const x of [-3.08,0,3.08]) {
    block(x,3.474,.324,1.34,.218,.235,pine);
    block(x,3.572,.324,1.397,.064,.269,tint(pine,1.22));
    for(const s of [-1,1]) block(x+.502*s,3.452,.314,.055,.286,.308,metal);
    for(let i=0;i<26;i++) {
      const a=x+rand()*1.26-.63,y=3.618+rand()*.215,b=a+.22*rand()-.11;
      const p=[a,3.577,.33],q=[b,y,.408+rand()*.13];
      const c=m?pick([0x49532f,0x61753f,0x364f32]):pick([pine,0x797251,0x665d42]);
      tri(p,[a+.023,3.58,.349],q,c);
      tri(q,[b+.035,y-.045,.518],[b-.049,y-.102,.567],c);
      if(m){
        const flower=pick([0xc43726,0x911e26,0xe26741]);
        quad([b-.058,y,.53],[b,y-.054,.563],[b+.06,y,.535],[b+.021,y+.055,.54],flower);
      } else if(i%2){
        const t=3.1+rand()*.41;
        tri(q,[b+.022,y-.048,.536],[b-.048,t,.534],c);
        tri([b-.02,t+.182,.544],[b-.033,t+.127,.531],[b-.105,t+.047,.553],c);
      }
    }
  }
  if(!m) for(const x of [-4.54,-.35,1.16,3.22,4.52]) {
    for(let i=0;i<34;i++) {
      const a=x+rand()*.142-.084,y=.691+rand()*1.659;
      const c=pick([pine,stone,0x69705c,0x313d39]);
      tri([a,y,.265],[a+.023,y+.024,.265],[a+.013,y+rand()*.42-.14,.265],c);
    }
  }
  if(!m) for(let i=0;i<70;i++) {
    const x=rand()*9-4.5,z=.287+rand()*1.6,r=.025+rand()*.091;
    const a=[x-r,0,z],b=[x+r,0,z-.038],c=[x,0,z+r],d=[x,.48*r,z];
    const col=pick([pine,stone,metal,rust]);
    tri(a,b,d,col);tri(b,c,d,col);tri(c,a,d,col);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geo.computeVertexNormals();
  group.add(new THREE.Mesh(geo,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide})));
  return group;
}
