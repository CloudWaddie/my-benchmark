import * as THREE from 'three';

export function build(memory = false) {
  const group = new THREE.Group();
  const positions = [], colors = [];
  const v = (x,y,z) => new THREE.Vector3(x,y,z);
  let seed = 19990723;
  const rand = (a=0,b=1) => {
    seed = (Math.imul(seed,1664525) + 1013904223) >>> 0;
    return a + (b-a)*seed/4294967296;
  };
  const tau = 2*Math.PI, { sin, cos } = Math;
  const tone = (color,f=1) => new THREE.Color(color).multiplyScalar(f);
  function tri(a,b,c,t) {
    const color = t.isColor ? t : tone(t);
    for (const p of [a,b,c]) {
      positions.push(p.x,p.y,p.z);
      colors.push(color.r,color.g,color.b);
    }
  }
  function quad(a,b,c,d,t) {
    tri(a,b,c,t);
    tri(a,c,d,t);
  }
  function beam(a,b,w,d,t) {
    const u = b.clone().sub(a).normalize();
    const s = v(0,0,1).cross(u);
    if (s.lengthSq()<0.01) s.set(1,0,0).cross(u);
    s.normalize();
    const h = u.clone().cross(s).multiplyScalar(d/2);
    s.multiplyScalar(w/2);
    const corners = p => [1,1,-1,-1].map((f,i)=>p.clone().addScaledVector(s,f).addScaledVector(h,i===0||i===3 ? -1 : 1));
    const l=corners(a), r=corners(b);
    for (let i=0;i<4;i++) {
      let j=(i+1)%4;
      quad(l[i],l[j],r[j],r[i],tone(t,[.8,1,.88,.95][i]));
    }
    quad(...r,tone(t,.68));
    quad(...l.reverse(),tone(t,.66));
  }
  function cord(points,radius,t,n=5) {
    let last, ax;
    const closed=points[0].distanceToSquared(points.at(-1))<1e-8;
    for (let i=0;i<points.length;i++) {
      const dir=(closed && (i===0||i===points.length-1)) ?
        points[1].clone().sub(points.at(-2)).normalize() :
        points[Math.min(points.length-1,i+1)].clone().sub(points[Math.max(i-1,0)]).normalize();
      if (!ax) ax=Math.abs(dir.z)<.9 ? v(0,0,1) : v(1,0,0);
      const by=dir.clone().cross(ax).normalize();
      ax=by.clone().cross(dir);
      const ring=[];
      for(let j=0;j<n;j++) {
        const a=tau*j/n;
        ring.push(points[i].clone().addScaledVector(ax,radius*cos(a)).addScaledVector(by,radius*sin(a)));
      }
      if(!closed && (i===0||i===points.length-1)) {
        for(let j=1;j<n-1;j++) tri(ring[0],ring[j],ring[j+1],tone(t,.64));
      }
      if(last) for(let j=0;j<n;j++) {
        const k=(j+1)%n;
        quad(last[j],last[k],ring[k],ring[j],tone(typeof t==='function'? t(i-1) : t,rand(.82,1.12)));
      }
      last=ring;
    }
  }
  const path = (n,fn) => Array.from({length:n+1},(_,i)=>fn(i/n));
  const iron=memory ? 0x535c5b : 0x423836;
  const rust=memory ? 0x777971 : 0x864e35;
  const wood=memory ? 0x875e40 : 0x534c44;
  const rope=memory ? 0xd3b78b : 0x948573;
  const deck=memory ? [0xb18b62,0xab825d,0xb3906b,0xa67c52] : [0x746f66,0x6f6a60,0x63625e,0x807970,0x69645e,0x696a62];
  const count=54;
  const pileZ=i=>6.68-i*2.672;
  for (const x of [-1.12,0,1.12]) beam(v(x,-.104,-6.98),v(x,-.104,6.98),.212,.154,tone(wood,.68));
  for (let i=0;i<6;i++) {
    const z=pileZ(i);
    beam(v(-1.67,-.335,z),v(1.67,-.335,z),.26,.21,tone(wood,.58));
    for(const side of [-1,1]) beam(v(1.54*side,-.98,z),v(.56*side,-.35,z),.126,.115,tone(wood,.73));
  }
  for(let i=0;i<count;i++) {
    const z=14*((i+.5)/count-.5);
    const w=7/count-rand(.004,memory?.006:.014);
    const y=.1+rand(-1,1)*(memory?.002:.009);
    const pitch=rand(-1,1)*(memory?.0015:.009);
    const p=(x,d,h=0)=>v(x,y+x*pitch+h,z+d);
    const base=tone(deck[Math.floor(rand(0,deck.length))],rand(.9,1.08));
    const ends=[-1,1].map(s=>{
      const damaged=!memory&&((s===1&&[12,13,14,47].includes(i))||(s===-1&&[3,4,24,25,26,42].includes(i)));
      const x=s*(damaged ? rand(.84,1.18) : rand(memory?1.402:1.32,1.427));
      const split=!memory&&(damaged || rand()<.45);
      const cut=split ? rand(.07,damaged?.31:.20)*s : 0;
      const dz=rand(-.05,.05);
      const width=damaged ? .043 : .014;
      const edge=[[x,-w],[x,-w+.012]];
      if(split) edge.push([x,dz-width],[x-cut,dz],[x+rand(-.04,.04),dz+width]);
      edge.push([x,w-.012],[x,w]);
      const top=edge.map(([xx,d])=>p(xx,d,Math.abs(d)===w?-.012:0));
      const bot=edge.map(([xx,d])=>p(xx,d,-.101));
      for(let j=1;j<top.length;j++) quad(top[j-1],top[j],bot[j],bot[j-1],tone(base,rand(.32,.6)));
      return {x,top,bot,limit:x-cut};
    });
    const [l,r]=ends;
    function face(a,b,f) {
      const edge=e=>f===1?e.slice(1,-1):[e[0],...e.slice(2,-2),e.at(-1)];
      const vs=[...edge(a),...edge(b).reverse()];
      const faces=THREE.ShapeUtils.triangulateShape(vs.map(p=>new THREE.Vector2(p.x,p.z)),[]);
      for(const [i,j,k] of faces) tri(vs[i],vs[j],vs[k],tone(base,f));
    }
    face(l.top,r.top,1);
    face(l.bot,r.bot,.38);
    for(const j of [0,-1]) {
      const k=j===0?1:-2;
      quad(l.top.at(j),r.top.at(j),r.top.at(k),l.top.at(k),tone(base,j===0?1.19:.76));
      quad(l.top.at(j),r.top.at(j),r.bot.at(j),l.bot.at(j),tone(base,.39));
    }
    for (let a=0;a<(memory?4:7);a++) {
      const x=rand(l.limit,r.limit-.2), x2=Math.min(x+rand(.13,1.25),r.limit);
      const d=rand(-w+.026,w-.026), taper=rand(.002,.013);
      tri(p(x,d,.001),p(x2,d+rand(-.008,.008),.001),p(x+.05,d+taper,.001),tone(base,rand()<.56?rand(.39,.78):rand(1.17,1.55)));
    }
    for(const s of [-1,1]) {
      const x=s*rand(1.108,1.145);
      if(x<l.limit||x>r.limit) continue;
      const d=rand(-.04,.04);
      const pin=(u,k)=>p(x+u,d+k,.003);
      quad(pin(-.013,0),pin(0,.014),pin(.013,0),pin(0,-.014),iron);
      if(!memory) {
        tri(p(x+s*.031,d,.002),p(x,d-.019,.002),p(x-s*rand(.08,.37),d+.012,.002),rand()<.4?rust:tone(base,.34));
      }
    }
    const next=seed;
    if(rand()<(memory?.24:.48)) {
      const x=rand(-.78,.77), d=rand(-.052,.052);
      const knot=(a,r,h)=>p(x+cos(a)*r*2.26,d+sin(a)*r,h);
      const size=rand(.012,.028);
      for(let j=0;j<6;j++) {
        const a=j*tau/6,b=(j+1)*tau/6;
        tri(p(x,d,.0024),knot(a,size,.0024),knot(b,size,.0024),tone(base,rand(.26,.52)));
        const rr=sin(a)>0?size*1.5:size*1.23;
        tri(knot(a,rr,.002),knot(b,rr,.002),p(x+(cos(a+.53)>0?1:-1)*.18,d+sin(a+.53)*size,.002),tone(base,rand(.57,1.3)));
      }
    }
    if(!memory) for(const e of ends) {
      const s=Math.sign(e.x);
      for(let j=0;j<3;j++) {
        const d=rand(-.073,.073), dx=rand(.066,.54);
        const t=tone(base,j===1 ? rand(.16,.33) : rand(.5,.79));
        const q=(u,f)=>p(e.limit-s*u*dx,d+f,.0014+j*.0002);
        tri(q(0,-.011),q(0,.012),q(1,.005),t);
        if(j===1) {
          tri(q(.44,.003),q(.72,.004),q(.78,.017),t);
          tri(q(.78,.017),q(.66,.011),q(2,.029),t);
        }
      }
    }
    seed=next;
  }

  for(const side of [-1,1]) {
    const anchors=[];
    for(let i=0;i<6;i++) {
      const z=pileZ(i), x=side*1.556;
      const broken=!memory&&(side===-1?i===2||i===5:i===3);
      const dx=memory ? 0 : rand(-.059,.059);
      const dz=memory ? 0 : rand(-.12,.12);
      const height=broken?rand(.21,.48):rand(1.065,memory?1.11:1.23);
      const center=y=>v(x+y*dx,y,z+y*dz);
      const radial=(y,a,r)=>center(y).add(v(cos(a)*r,0,sin(a)*r));
      const r=rand(.121,.135), n=9;
      const ring=(y,radius)=>Array.from({length:n},(_,j)=>radial(y,tau*j/n,radius));
      const bottom=ring(-1.79,r*.98), foot=ring(.16,r*1.02), cap=ring(height,r);
      const stripe=ring(height-.166,r*1.05), rim=ring(height-.087,r*1.05);
      const core=ring(height+.004,r*.69);
      for(let j=0;j<n;j++) {
        cap[j].y+=memory ? 0 : broken?rand(-.09,.15):rand(-.014,.016);
        core[j].y=cap[j].y+.003;
      }
      for(let j=0;j<n;j++) {
        const k=(j+1)%n;
        const panel=(a,b,t)=>quad(a[j],a[k],b[k],b[j],t);
        const tint=tone(wood,rand(.7,1.22));
        panel(bottom,foot,tone(tint,.49));
        panel(foot,cap,tint);
        if(!broken) panel(stripe,rim,rand()<.23?rust:iron);
        panel(cap,core,tone(tint,1.28));
        tri(core[j],core[k],center(height+.003),tone(wood,.8));
        if(!memory && j%2===0) {
          const a=cap[j].clone().lerp(cap[k],.4);
          const b=foot[j].clone().lerp(foot[k],.38);
          const f=height>.5 ? .56 : .88;
          const point=(d,q)=>a.clone().lerp(b,d).addScaledVector(cap[k].clone().sub(cap[j]),q).add(v(cos((j+.5)*tau/n)*.002,0,sin((j+.5)*tau/n)*.002));
          tri(point(.01,-.08),point(rand(.23,f),0),point(.015,.14),tone(tint,.41));
        }
        if(!memory&&!broken) {
          const next=seed;
          seed=(seed+Math.imul(j+1,0x9e3779b9))>>>0;
          const flake=(u,h)=>foot[j].clone().lerp(foot[k],u).lerp(cap[j].clone().lerp(cap[k],u),h)
            .add(v(cos((j+.5)*tau/n)*.0014,0,sin((j+.5)*tau/n)*.0014));
          const moss=rand(.02,.14);
          quad(flake(.02,.002),flake(1,.002),flake(.98,moss),flake(.03,rand(.015,.127)),tone(0x74715a,rand(.38,.72)));
          tri(flake(.57,.924),flake(.21,.924),flake(.43,rand(.48,.82)),tone(0x7c412a,rand(.44,.85)));
          tri(flake(.78,.97),flake(.91,.972),flake(.89,.64),tone(tint,1.54));
          seed=next;
        }
      }
      anchors.push(broken?null:center(height-.235));
    }
    for(let i=0;i<5;i++) {
      const a=anchors[i], b=anchors[i+1];
      if(a&&b) {
        const sag=memory?rand(.16,.24):rand(.27,.44);
        cord(path(9,t=>a.clone().lerp(b,t).add(v(side*.053*sin(Math.PI*t),-sag*4*t*(1-t),0))),.026,rope);
      } else {
        const p=a||b;
        if (!p||(!a&&i===2)) continue;
        const sign=a?-1:1;
        const length=rand(.44,.65);
        const points=path(6,t=>p.clone().add(v(-side*.055*t,-length*t**1.7,sign*(.21*(1-(1-t)**4)+.056*t))));
        cord(points,.026,rope);
        const end=points.at(-1);
        for(let j=0;j<6;j++) tri(end.clone().add(v(-.02,0,-.012)),end.clone().add(v(.019,0,.016)),end.clone().add(v(rand(-.052,.052),-rand(.04,.153),rand(-.042,.037))),tone(rope,rand(.56,1)));
      }
    }
    for(const i of [0,1,3,5]) {
      const p=anchors[i];
      if(!p) continue;
      const next=seed;
      cord(path(17,t=>p.clone().add(v(.142*cos(t*tau*1.74),.029-.078*t,.142*sin(t*tau*1.74)))),.023,rope,4);
      seed=next;
    }
  }

  const coil=(x,z,turns,size)=>{
    const points=path(turns*13,t=>{
      const a=t*turns*tau;
      const radius=size*.36+.041*turns*t;
      return v(x+radius*cos(a)+.014*sin(3*a),.122+.005*sin(a),z+radius*1.24*sin(a));
    });
    points.push(v(x+size*.97,.145,z+.29),v(x+.08,.163,z+.33),v(x-.105,.179,z+.043),v(x-.19,.15,z-.23),v(x-.37,.142,z-.33));
    cord(points,.022,tone(rope,.83),5);
  };
  coil(-1.047,-1.91,4,.24);
  for(const side of [-1,1]) {
    const x=side*1.105,z=side*5.91;
    beam(v(x,.122,z-.145),v(x,.122,z+.145),.033,.139,iron);
    for(const s of [-1,1]) {
      beam(v(x,.13,z+s*.055),v(x,.222,z+s*.086),.057,.071,iron);
      beam(v(x,.211,z),v(x,.245,z+s*.217),.058,.066,tone(iron,1.26));
    }
  }

  const X=1.228,Z=-4.99,Y=1.211;
  const at=(x,y,z=0)=>v(X+x,Y+y,Z+z);
  const bracket=(x,y,z,xx,yy,zz,w,d,color=iron)=>beam(at(x,y,z),at(xx,yy,zz),w,d,color);
  bracket(0,-1.32,0,0,.492,0,.135,.105,wood);
  bracket(0,.48,0,0,.512,0,.149,.12,rust);
  for(const side of [-1,1]) {
    bracket(side*.083,-1.101,0,side*.083,-.86,0,.034,.15,iron);
    bracket(side*.291,-.278,.085,side*.291,-.278,.294,.038,.044,rust);
    bracket(side*.291,-.278,.281,side*.291,-.17,.301,.04,.031,iron);
    bracket(0,-.048,.068,side*.307,-.278,.068,.048,.037,iron);
    bracket(side*.291,-.278,.086,side*.291,-.189,.071,.042,.046,rust);
  }
  bracket(-.34,-.272,.076,.34,-.272,.076,.051,.046,rust);
  bracket(0,.293,.059,0,.293,.263,.042,.044,iron);
  bracket(0,.29,.249,0,.371,.257,.043,.03,rust);
  if(memory) {
    const circumference=(a,r,z=.177)=>at(sin(a)*r,cos(a)*r,z);
    cord(path(40,t=>circumference(t*tau,.361)),.085,j=>(j+1)%10<2?0xf6e7c6:0xd73d24,8);
    for(let i=0;i<4;i++) {
      cord(path(9,t=>circumference((i+t)*tau/4,.425+.087*sin(t*Math.PI))),.013,0xeee1bf);
    }
  } else {
    cord([at(0,.31,.132),at(-.059,.193,.149),at(-.044,-.059,.145),at(-.096,-.175,.181),at(-.115,-.346,.171),at(-.089,-.531,.18)],.009,0x847363,4);
  }

  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geometry.computeVertexNormals();
  group.add(new THREE.Mesh(geometry,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide})));
  return group;
}
