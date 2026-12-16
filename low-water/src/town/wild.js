import * as THREE from 'three';

export function build(memory = false, variant = 0) {
  let seed = 32771 + variant;
  const rnd = () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296;
  const v = (x,y,z) => new THREE.Vector3(x,y,z);
  const radial = (p,a,r,h=0,s=0) => v(p.x + Math.cos(a)*r - Math.sin(a)*s, p.y+h, p.z + Math.sin(a)*r + Math.cos(a)*s);
  const pos = [], rgb = [], tint = new THREE.Color(), tau = 2*Math.PI;
  const bark = memory ? 0x554438 : 0x524f49;
  const wood = memory ? 0xb58757 : 0x978674;
  const twig = memory ? 0x48352a : 0x484544;
  function tri(a,b,c,color,i=1,j=i,k=i) {
    tint.setHex(color);
    pos.push(a.x,a.y,a.z,b.x,b.y,b.z,c.x,c.y,c.z);
    const {r,g,b:blue} = tint;
    rgb.push(r*i,g*i,blue*i,r*j,g*j,blue*j,r*k,g*k,blue*k);
  }
  function band(a,b,color,lo,hi) {
    for (let j=0;j<a.length;j++) {
      const k=(j+1)%a.length, f=0.7+0.52*rnd();
      tri(a[j],b[j],a[k],color,f*lo,f*hi,f*lo);
      tri(a[k],b[j],b[k],color,f*lo,f*hi,f*hi);
    }
  }
  function stem(nodes,n=3,color=bark,breakTop=false) {
    const pts=nodes.map(p=>v(...p));
    let ring, last, axis;
    for (let i=0;i<pts.length;i++) {
      const p=pts[i], radius=nodes[i][3];
      if (!radius) {
        ring.forEach((q,j)=>tri(q,p,ring[(j+1)%n],color,0.76+0.35*rnd()));
        break;
      }
      const dir=pts[Math.min(i+1,pts.length-1)].clone().sub(pts[Math.max(i-1,0)]).normalize();
      if (!axis) axis=Math.abs(dir.x)<0.85?v(1,0,0):v(0,0,1);
      const y=axis.clone().cross(dir).normalize();
      axis=dir.clone().cross(y);
      const next=Array.from({length:n},(_,j)=>{
        const a=tau*j/n, r=radius*(0.91+rnd()*0.18);
        const q=p.clone().addScaledVector(axis,r*Math.cos(a)).addScaledVector(y,r*Math.sin(a));
        if (breakTop && i===pts.length-1) q.y+=radius*2*rnd();
        return q;
      });
      if (ring) band(ring,next,color,last,0.96);
      ring=next;
      last=0.85;
    }
    if (breakTop) ring.forEach((q,j)=>tri(q,pts.at(-1),ring[(j+1)%n],wood));
    return pts;
  }
  const node=(p,r)=>[p.x,p.y,p.z,r];
  function roots(size,n) {
    const o=v(0,0,0);
    for (let j=0;j<n;j++) {
      const a=(j+0.4*rnd())*tau/n;
      const l=size*(1.75+1.8*rnd()), t=size*(rnd()-0.5);
      const p=radial(o,a,size*0.65,size*(1+rnd()*0.75)), q=radial(o,a,l*0.65,size*0.36,t);
      const b=radial(o,a,size*0.56,-0.05,size*0.57), c=radial(o,a,size*0.56,-0.05,-size*0.57);
      const d=radial(o,a,l*0.67,-0.05,t+0.25*size), e=radial(o,a,l*0.67,-0.05,t-0.25*size);
      const tip=radial(o,a,l,-0.018,t*1.8);
      tri(b,p,d,bark,0.39,1,0.52); tri(d,p,q,bark,0.6,1,0.87); tri(d,q,tip,bark,0.6);
      tri(c,e,p,bark,0.38,0.48,0.84); tri(e,q,p,bark,0.5,0.7,0.83); tri(e,tip,q,bark,0.53);
    }
  }
  function orchard() {
    roots(0.26,6);
    const trunk=stem([[0,-0.09,0,0.32],[0,0.32,0,0.222],[-0.11,1.14,0.12,0.176],
      [0.05,1.82,0.07,0.198],[0.28,2.21,0,0.167],[0.15,3,-0.19,0.134],
      [0.28,3.42,-0.17,0.11],[0.18,4.07,-0.12,0.089]],6,bark,true);
    const sprays=[];
    for (const [i,a,l,h,w] of [[3,2.88,2.08,2.27,0.31],[4,0.32,1.81,1.81,-0.36],
      [4,-1.13,1.65,2.67,0.5],[5,1.77,1.4,2.03,-0.4],[6,3.85,1.66,2.04,0.26],[7,0.65,0.84,1.38,0.26]]) {
      const p=trunk[i], r=i<5?0.103:0.068;
      const b=radial(p,a,l*0.37,h*0.24,w), c=radial(p,a,l*0.61,h*0.63,w*0.7);
      const d=radial(p,a,l*0.91,h*0.77), e=radial(p,a,l,h,w*0.4);
      stem([node(p,r*1.22),node(b,r),node(c,r*0.68),node(d,0.031),node(e)],i>4?3:4);
      sprays.push([e,d,a]);
      for (const [j,base] of [b,c].entries()) {
        const t=a+(j?1:-1)*(0.77+rnd()*0.85);
        const elbow=radial(base,t,0.34+rnd()*0.27,0.24+rnd()*0.32);
        const tip=radial(elbow,t,0.16+rnd()*0.33,0.41+rnd()*0.38,0.17);
        stem([node(base,0.048),node(elbow,0.027),node(tip)]);
        sprays.push([tip,elbow,t]);
      }
    }
    for (const [p,q,a] of sprays) {
      if (!memory) {
        const t=a+(rnd()>0.5?1:-1)*(0.73+rnd()*1.02);
        const b=radial(q,t,0.22+rnd()*0.21,rnd()*0.54-0.06,-0.06);
        const c=radial(b,t-0.53,0.09+rnd()*0.24,0.1+rnd()*0.34);
        stem([node(q,0.021),node(b,0.016),node(c)],3,twig);
        for (const [o,t] of [[b,a+2],[q.clone().lerp(p,0.4+rnd()*0.36),a-0.86]]) {
          const end=radial(o,t,0.22,0.14+rnd()*0.32);
          tri(radial(o,t,0,0,0.015),radial(o,t,0,0,-0.015),end,twig);
          tri(radial(o,t,0,0.014),radial(o,t,0,-0.014),end,twig);
        }
        continue;
      }
      const top=radial(p,a,0.17,0.21+rnd()*0.12,0.17), base=radial(q,a,0.1,-0.15);
      const mid=p.clone().lerp(q,0.35);
      const rim=Array.from({length:6},(_,k)=>radial(mid,a+k*tau/6,0.6+rnd()*0.57,rnd()*0.56-0.26));
      const color=rnd()>0.47?0x708944:0x607943;
      rim.forEach((s,k)=>{
        const next=rim[(k+1)%6];
        tri(s,top,next,color,0.68+rnd()*0.51,1.48,0.95);
        tri(s,next,base,color,0.7,0.85,0.26);
        if (k<5) {
          const t=a+(k+0.5)*tau/6;
          const flap=radial(mid,t,0.95+rnd()*0.34,0.12-rnd()*0.46);
          tri(rnd()>0.5?top:base,next,flap,color,0.58,0.87,1.12);
        }
      });
      const apple=radial(base,a,0,-0.066), foot=radial(apple,0,0,-0.076);
      for (let j=0;j<3;j++) {
        const b=radial(apple,j*tau/3,0.085), c=radial(apple,(j+1)*tau/3,0.085);
        tri(base,c,b,0xce4125,1.3,1,1); tri(foot,b,c,0xac3020,0.47,1,1);
      }
    }
    if (!memory) {
      const leader=v(-0.085,4.78,-0.09);
      stem([node(trunk[7],0.094),[0.091,4.46,-0.04,0.097],node(leader,0.082)],6,bark,true);
      for (let i=0;i<6;i++) {
        const t=tau*i/6, p=radial(leader,t,0.074,-0.024);
        const tip=radial(p,t,0.03,0.15+0.23*rnd());
        const b=radial(p,t,0,0,0.042), c=radial(p,t,0,0,-0.042);
        tri(b,c,tip,wood,0.79,0.87,1.2);
        tri(b,tip,leader,wood,0.74,1.25,0.59);
      }
      for (const [i,t] of [[3,-1.68],[5,0.13],[6,2.14],[7,4.95]]) {
        const p=trunk[i], q=radial(p,t,0.28+rnd()*0.31,0.29*rnd()), end=radial(q,t,0.21,0.22,-0.059);
        stem([node(p,0.067),node(q,0.043),node(end,0.028)],4,bark,true);
        stem([node(q,0.025),node(radial(q,t-0.16,0.18,0.31),0.014),node(radial(q,t-0.68,0.32,0.46))]);
      }
    }
  }
  function fir() {
    roots(0.25,5);
    const center=y=>v(-0.037*y+0.14*Math.sin(y*0.82),y,0.022*y);
    stem([-0.05,0.3,1.8,3.2,4.8,6.4,7.4,8.3,9.12].map((h,j)=>node(center(h),[0.31,0.212,0.176,0.153,0.119,0.086,0.055,0.031,0][j])),6);
    for (let i=0;i<55;i++) {
      seed=(i+731)*141321;
      const h=1.53+i*0.133+0.16*rnd(), a=i*2.398+rnd()*0.52;
      const l=(0.59+0.41*rnd())*(0.18+(9-h)*0.225);
      const p=center(h), skew=(rnd()-0.5)*0.46*l;
      const down=l*(0.28+0.27*rnd())-0.13;
      const b=radial(p,a,l*0.61,-down*0.86,skew), end=radial(p,a,l,-down+0.038+rnd()*0.13,skew*0.74);
      const alive=memory||[3,16,23,31,32,37,42,44,45,48,51,53,54].includes(i);
      if (!memory) {
        if (!alive) {
          stem([node(p,0.013+l*0.023),node(b,0.017),node(end)],3,twig);
          for (const s of [-1,1]) {
            const base=s<0?b:p.clone().lerp(b,0.63);
            tri(radial(base,a,0,0.024),radial(base,a,0,-0.024),radial(base,a,l*0.24,-0.12,s*l*0.19),twig);
          }
          continue;
        }
      }
      const leaf=memory?(i%2?0x254434:0x35543e):(i%3?0x354340:0x54473b);
      const width=l*0.41+0.07;
      const ridge=radial(p,a,l*0.37,0.22-down*0.37,skew*0.75);
      const peak=radial(p,a,0,0.43);
      for (const s of [-1,1]) {
        const back=radial(p,a,0.06,-0.12,s*width*0.53);
        const edge=radial(b,a,-l*0.22,-width*0.48,s*width);
        const fork=radial(b,a,l*0.18,-width*0.64,s*width*0.76);
        const neck=radial(b,a,0,-0.06,s*width*0.43);
        tri(peak,ridge,back,leaf,1,1.15,0.32);
        tri(back,ridge,edge,leaf,0.39,0.86,0.67);
        tri(ridge,edge,neck,leaf,1,0.82,0.66);
        tri(ridge,neck,b,leaf,1.13,0.83,1.26);
        tri(neck,b,fork,leaf,0.63,1.14,0.73);
        tri(b,neck,end,leaf,1.42,0.78,1.27);
      }
    }
  }
  function stump() {
    roots(0.39,10);
    const n=17, o=v(0,0,0), tip=v(-0.12,0.88,0.066);
    const knots=Array.from({length:n},(_,i)=>[tau*i/n,0.92+rnd()*0.16,rnd()*0.14+(i%2?0.19*rnd():0)]);
    const loop=(origin,r,h=0,jag=0)=>knots.map(([a,m,t])=>radial(origin,a,m*r,h+t*jag));
    const rings=[loop(o,0.5,-0.08),loop(o,0.34,0.21),loop(v(-0.075,0.52,0.02),0.282),loop(tip,0.29,0,1),
      loop(tip,0.235,0,0.95),loop(tip,0.18,-0.06,0.68),loop(tip,0.16,-0.1,0.55),loop(tip,0.11,-0.12,0.42),loop(tip,0.08,-0.31)];
    const colors=[bark,bark,bark,wood,wood,memory?0x956334:0x76685a,wood,0x433529];
    colors.forEach((c,i)=>band(rings[i],rings[i+1],c,i===0?0.28:0.85,i===7?0.23:1));
    const inner=radial(tip,0,0,-0.57);
    rings[8].forEach((p,i)=>tri(p,inner,rings[8][(i+1)%n],0x201f1d));
    for (const [a,r,t] of knots) {
      const p=radial(tip,a,0.266*r,t*0.86);
      const b=radial(p,a,0,0,0.033), c=radial(p,a,0,0,-0.029);
      const d=radial(p,a,0.045,0.035+0.17*rnd());
      tri(b,c,d,wood); tri(d,c,radial(p,a,0.042,-0.11),bark);
      tri(b,d,radial(p,a,0.042,-0.11),bark);
    }
    stem([[-0.07,0.46,0.05,0.12],[0.26,0.59,0.22,0.094],[0.38,0.72,0.23,0.081]],7,bark,true);
    for (let j=0;j<8;j++) {
      const a=tau*j/8+0.4*rnd(), l=0.47+0.23*rnd();
      const p=radial(o,a,0.17,0.36), b=radial(o,a,l,0.064,0.145);
      const c=radial(o,a,l+0.18,0.077,0.23);
      const end=radial(o,a,l+0.48,-0.04,0.11);
      stem([node(p,0.127),node(b,0.065),node(c,0.046),node(end)],5);
      stem([node(c,0.042),node(radial(c,a,0.064,0.001,0.15),0.03),node(radial(c,a,0.32,-0.09,0.33))],3);
    }
    for (let j=0;j<5;j++) {
      const h=0.41+j*0.066, a=1.58+0.37*Math.sin(j*4.41);
      const p=radial(v(-0.08,h,0.03),a,0.225);
      const r=0.092+rnd()*0.073;
      const fan=Array.from({length:7},(_,i)=>radial(p,a-1.05+0.35*i,r,r*(0.16*Math.cos(i)-0.23)));
      const color=memory?0xba8c54:0x857765;
      for (let i=0;i<6;i++) {
        tri(p,fan[i],fan[i+1],color,0.37,1.26,1.29);
        tri(radial(p,0,0,-0.054),fan[i+1],fan[i],wood,0.48,1,1);
      }
    }
  }
  function reeds() {
    const o=v(0,0,0);
    for (let j=0;j<5;j++) {
      const p=radial(o,j*2.4,j===0?0:0.21,-0.018);
      for (let i=0;i<6;i++) {
        const a=i*2.4+rnd(), l=0.08+rnd()*0.15, h=0.18+rnd()*0.3;
        const b=radial(p,a,0.064,h*0.82), c=radial(p,a,l,h*(0.46+0.8*rnd()),0.063);
        const left=radial(b,a,0,0,0.012), right=radial(b,a,0,0,-0.012);
        const color=memory?(i%2?0x818d41:0x576b3a):(i%2?0x9f895c:0xb2a580);
        tri(radial(p,a,0,0,0.021),left,right,color,0.27,1,1);
        tri(radial(p,a,0,0,0.021),right,radial(p,a,0,0,-0.021),color,0.27,1,0.27);
        tri(left,c,right,color,0.97,1.36,0.79);
      }
      const a=j*2.4+0.3, b=radial(p,a,0.08,0.45+0.29*rnd());
      for (const t of [a,a+1.57]) {
        const stalk=memory?0x66723a:0x97805b;
        tri(radial(p,t,0.008),radial(b,t,0.004),radial(p,t,-0.008),stalk);
        tri(radial(b,t,0.004),radial(b,t,-0.004),radial(p,t,-0.008),stalk);
        if(j<3) {
          const top=radial(b,a,0.062,0.19);
          const m=radial(b,a,0.026,0.067);
          const l=radial(m,t,-0.023), r=radial(m,t,0.023);
          tri(l,r,b,0x8f764f); tri(l,top,r,memory?0xb49062:0xcebe97);
        }
      }
      if(j>=3) {
        for (let i=0;i<6;i++) {
          const t=i*tau/6, color=memory?0xffdf9a:0xddd2b2;
          tri(b,radial(b,t,0.042,0.01,0.024),radial(b,t,0.046,0.021,-0.018),color,0.43,1.2,1);
        }
      }
    }
  }
  [orchard,fir,stump,reeds][variant]();
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));
  geo.computeVertexNormals();
  const group=new THREE.Group();
  group.add(new THREE.Mesh(geo,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide})));
  return group;
}
