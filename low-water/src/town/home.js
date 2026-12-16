import * as THREE from 'three';

export function build(memory = false) {
  const group = new THREE.Group();
  const pos = [], rgb = [];
  let seed = 1799, side = 0;
  const rand = () => ((seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296);
  const color = (old, then) => memory ? then : old;
  const timber = color(0x514641, 0x85543a), end = color(0x372f2d, 0x553a2e);
  const trim = color(0x847463, 0xc38c59), sill = color(0x918c7f, 0xdac6a1);
  const lime = color(0xaaa491, 0xeed7ad), inside = color(0x999482, 0xf3dfbe);
  const sea = color(0x466563, 0x39746d), dark = color(0x283a3a, 0x244941);
  const edge = color(0x758782, 0x6d9a86), iron = color(0x4c3730, 0x3a3430);
  const black = 0x191c1c, signs = [-1, 1];
  const shades = new Map();
  function point([x,y,z,k = 1], c, f) {
    if (side === 0) pos.push(x,y,z);
    if (side === 1) pos.push(z,y,-x);
    if (side === 2) pos.push(-x,y,-z);
    if (side === 3) pos.push(-z,y,x);
    if (!shades.has(c)) shades.set(c, new THREE.Color(c));
    const col = shades.get(c);
    rgb.push(col.r*k*f, col.g*k*f, col.b*k*f);
  }
  function tri(c,a,b,d,f = 1) {
    point(a,c,f); point(b,c,f); point(d,c,f);
  }
  function quad(c,a,b,d,e,f = 1) {
    tri(c,a,b,d,f); tri(c,a,d,e,f);
  }
  function face(c,x,y,z,w,h,f = 1,top = f) {
    quad(c,[x-w/2,y-h/2,z,f],[x+w/2,y-h/2,z,f],[x+w/2,y+h/2,z,top],[x-w/2,y+h/2,z,top]);
  }
  function plank(c,a,b,w,d,f = 1,caps = true) {
    const dx = b[0]-a[0], dy = b[1]-a[1], r = w/2/Math.hypot(dx,dy);
    const p = (v,s,t) => [v[0]-dy*r*s, v[1]+dx*r*s, v[2]+d/2*t];
    const A=p(a,-1,1), B=p(b,-1,1), C=p(b,1,1), D=p(a,1,1);
    const E=p(a,-1,-1), F=p(b,-1,-1), G=p(b,1,-1), H=p(a,1,-1);
    quad(c,A,B,C,D,f); quad(c,H,G,F,E,f*.85);
    if(caps) { quad(c,B,F,G,C,f*.75); quad(c,E,A,D,H,f*.75); }
    quad(c,D,C,G,H,f*1.1); quad(c,E,F,B,A,f*.65);
  }
  const bar = (c,x,y,z,w,h,d,f) => {
    if(h>1 && w<.35) plank(c,[x,y-h/2,z],[x,y+h/2,z],w,d,f,false);
    else plank(c,[x-w/2,y,z],[x+w/2,y,z],h,d,f,w<8 && !(c===sea && w>1 && h<.1));
  };
  function scar(c,x,y,z,X,Y,w,f = 1) {
    const k = w/2/Math.hypot(Y-y,X-x), a=(Y-y)*k, b=(x-X)*k;
    quad(c,[x-a,y-b,z],[x+a,y+b,z],[X+a,Y+b,z],[X-a,Y-b,z],f);
  }
  function stain(x,y,z,w,h,c,f) {
    const points = Array.from({length: 8}, (_,i) => {
      const a = Math.PI*2*i/8, r=.33+.67*rand();
      return [x+w*r*Math.cos(a), y+h*r*Math.sin(a), z, .7+.3*rand()];
    });
    points.forEach((p,i) => tri(c,[x,y,z],p,points[(i+1)%8],f));
  }

  const floor = color(0x73665b, 0xab754f);
  for (const [y,c] of [[.012,floor],[3.62,timber]]) {
    const n = y<1?35:27, step = 9/n;
    const under = y<1?y-.004:y+.004;
    quad(black,[-4.5,under,-4.5],[-4.5,under,4.5],[4.5,under,4.5],[4.5,under,-4.5]);
    for (let i=0; i<n; i++) {
      const x=-4.5+i*step, X=x+step-.004;
      const cut = -2.9+rand()*5.8;
      const ends = [-4.5, -3.6, cut, 3.6, 4.5];
      let f=(.73+.44*rand())*(i===0||i===n-1 ? .52 : 1);
      if(y>1) quad(c,[x,y,-4.5],[x,y,4.5],[X,y,4.5],[X,y,-4.5],f*.72);
      else for(let j=0;j<4;j++) {
        if(j===2) f*=.82+.34*rand();
        const a=ends[j], b=ends[j+1]-(j===1?.006:0);
        const p=j===0?.32:1, q=j===3?.32:1;
        quad(c,[x,y,a,p],[x,y,b,q],[X,y,b,q*.92],[X,y,a,p*.92],f);
      }
      if (y<1) for(let j=0; j<(memory?2:3); j++) {
        const u=x+.025+rand()*.18, v=-4.35+rand()*7;
        tri(floor,[u,.013,v],[u+.006+rand()*.014,.013,v+.07],[u+.01,.013,v+.14+rand()*1.2], rand()<.7?.45:1.65);
      }
    }
  }
  for(let i=-4;i<=4;i++) {
    bar(timber,0,3.538,i*1.03,9,.176,.185,.81+rand()*.23);
    bar(end,0,3.512,i*1.03,9,.045,.196);
  }
  function windowBay(x) {
    bar(sill,x,.958,4.656,1.915,.118,.598);
    bar(timber,x,2.799,4.617,1.92,.145,.408);
    bar(trim,x,2.875,4.766,2,.055,.18);
    for(const s of signs) {
      bar(timber,x+.83*s,1.86,4.608,.094,1.74,.38);
      bar(sea,x+.785*s,1.855,4.744,.092,1.7,.135);
      bar(trim,x+.837*s,1.855,4.424,.092,1.735,.076);
      face(edge,x+.782*s,1.855,4.815,.027,1.696);
      bar(end,x+.721*s,.824,4.799,.152,.154,.146);
      if (!memory) {
        for(let i=0;i<6;i++) {
          const u=x+.76*s+rand()*.28-.14;
          tri(0x6c6350,[u,.91,4.753],[u+.02+rand()*.09,.91,4.753],[u,.9-rand()*.6,4.753],.68);
        }
      }
    }
    bar(sea,x,2.244,4.741,1.535,.066,.106);
    bar(sea,x,2.678,4.741,1.52,.094,.116);
    const broken=!memory&&rand()<.52;
    const low=broken?1.77+rand()*.38:1.01;
    bar(sea,x,(low+2.64)/2,4.74,.066,2.64-low,.111);
    if(broken) tri(trim,[x-.032,low,4.795],[x+.032,low,4.795],[x-.022,low-.14,4.792]);
    for(const s of signs) {
      const a=x+.034*s, b=x+.738*s;
      if(memory || rand()<.28) {
        quad(0x354c54,[a,2.277,4.728,.53],[b,2.277,4.728,.61],[b,2.634,4.728],[a,2.634,4.728,1.47]);
      } else {
        tri(0x36484d,[b,2.63,4.731],[b-s*.48,2.63,4.731],[b,2.34,4.731]);
        tri(0x657979,[b,2.34,4.731],[b-.27*s,2.516,4.731],[b,2.36,4.731]);
      }
    }
    if(memory || !broken) bar(sea,x,1.589,4.737,1.51,.033,.055);
  }

  function door(front) {
    bar(sill,0,-.047,4.692,2.42,.118,.591);
    bar(timber,0,2.726,4.612,2.65,.224,.432);
    bar(trim,0,2.864,4.708,2.77,.1,.415);
    bar(end,0,2.643,4.829,2.51,.054,.045);
    for(const s of signs) {
      bar(timber,s*1.231,1.313,4.608,.152,2.624,.413);
      bar(trim,s*1.243,1.313,4.416,.181,2.624,.069);
      bar(trim,s*1.194,1.314,4.827,.087,2.624,.043);
      bar(trim,s*1.162,1.309,4.626,.024,2.618,.286);
      if(!front || (s===1 && !memory)) continue;
      const x=s*1.757;
      bar(dark,x,1.311,4.897,1.072,2.519,.085);
      for(let j=0;j<6;j++) face(sea,x-.4375+j*.175,1.311,4.941,.171,2.48,.55+rand()*.27,1.05);
      for(const t of signs) bar(sea,x+t*.477,1.311,4.959,.118,2.522,.036);
      for(const [y,h] of [[.154,.196],[1.003,.125],[2.507,.132]]) bar(sea,x,y,4.959,.84,h,.036);
      for (const [y,h] of [[.6,.636],[1.753,1.338]]) {
        for(const t of signs) {
          face(edge,x+.389*t,y,4.951,.023,h);
          face(edge,x,y+t*h/2,4.951,.803,.028);
        }
      }
      for(const y of [.395,2.226]) {
        face(iron,x-.339*s,y,4.98,.361,.06);
        tri(iron,[x-.16*s,y-.055,4.98],[x-.16*s,y+.055,4.98],[x-.055*s,y,4.98]);
      }
      face(iron,x+.48*s,1.034,4.979,.078,.249);
      bar(0xb1935a,x+.423*s,1.07,4.987,.158,.037,.024);
      if (!memory) for(let j=0;j<53;j++) {
        const u=x-.5+rand(), v=.074+rand()**2*2.39;
        tri(j%2?trim:dark,[u,v,4.982],[u+.004+rand()*.037,v+.011,4.982],[u,v+rand()*.18,4.982]);
      }
    }
    if(front) {
      for(let j=0;j<31;j++) {
        const y=.07+rand()*2.23,z=4.49+rand()*.269;
        tri(trim,[1.148,y,z],[1.148,y+.027,z+.004],[1.148,y+rand()*.27,z+.001],.51+.84*rand());
      }
      for (const [i,y] of [.738,.846,.923,1.01,1.067,1.139,1.184,1.267,1.344,1.387].entries()) {
        const c=i%3===0?0x6f3431:0x403730;
        const a=4.498+rand()*.055, b=a+.07+rand()*.09;
        quad(c,[1.144,y,a],[1.144,y+.008,a],[1.144,y+.012,b],[1.144,y+.006,b]);
        for(let j=0;j<2+i%3;j++) {
          const z=b+.021+j*.015;
          quad(c,[1.144,y,z],[1.144,y+.022,z+.008],[1.144,y+.022,z+.013],[1.144,y,z+.005]);
        }
        scar(c,1.155,y,4.85,1.195+rand()*.032,y+.009,.009);
      }
    }
  }
  function wall(a,b,lo,hi) {
    const x=(a+b)/2, w=b-a;
    for(const ins of [false,true]) {
      const z=ins?4.45:4.75, f=ins?.76:1;
      const c=ins?inside:lime;
      const ys=[lo,...[.48,2.91].filter(v=>v>lo&&v<hi),hi];
      const shade=y=>y===0?.3:y===.48?(memory?.94:.7):y>3?.42:1;
      ys.slice(1).forEach((y,i)=>face(c,x,(ys[i]+y)/2,z,w,y-ys[i],f*shade(ys[i]),f*shade(y)));
      if(!memory && hi-lo>.65 && rand()>.29) {
        const u=a+w*(.27+.46*rand()), v=lo+(hi-lo)*(.23+.51*rand());
        const k=ins?-1:1;
        stain(u,v,z+k*.002,Math.min(.39,w*.25)*(.42+rand()*.58),Math.min(.87,(hi-lo)*.22),0x938c77,f*.84);
        if(rand()<.56) {
          let p=x;
          for(let j=0;j<6;j++) {
            const q=p+(rand()-.5)*.17;
            scar(end,p,hi-.13*j,z+k*.005,q,hi-.13*(j+1),.009+rand()*.017);
            if(j===2) scar(timber,q,hi-.39,z+k*.006,q+.14,hi-.49,.011);
            p=q;
          }
        }
      }
    }
    if(lo===0) {
      face(end,x,.103,4.4,w,.19);
      face(trim,x,.202,4.399,w,.025);
      quad(trim,[a,.215,4.399],[a,.215,4.45],[b,.215,4.45],[b,.215,4.399]);
      face(0x645f57,x,.17,4.781,w,.36);
      quad(sill,[a,.35,4.747],[a,.35,4.781],[b,.35,4.781],[b,.35,4.747]);
      const n=Math.ceil(w/.52);
      for(let j=0;j<n;j++) face(sill,a+w*(j+.5)/n,.168,4.783,w/n-.015,.317,.29+rand()*.22,.57+rand()*.31);
    }
  }
  function gable() {
    const peak=6.67;
    for(let i=-16;i<=16;i++) {
      const x=i*.28, a=x-.14,b=x+.14;
      const broken=!memory&&((i>6&&i<13)||(i< -5&&i> -10));
      const bottom=3.57+(broken?rand()*.6:0);
      const top=u=>peak-Math.abs(u)*.595-(broken?rand()*.63:0);
      let l=top(a),r=top(b);
      if(broken && (i===7 || i===8 || i===-7)) continue;
      if(Math.abs(i)<=3) {
        face(timber,x,3.975,4.775,.28,.81,.55,.93);
        if(!memory&&Math.abs(i)===3) continue;
      }
      const base=Math.abs(i)<=3?5.625:bottom;
      quad(timber,[a,base,4.775],[b,base+.019,4.775],[b,r,4.775,.43],[a,l,4.775,.43],.69+rand()*.55);
      face(end,a,(base+l)/2,4.779,.021,l-base);
      if(i%3===0 && Math.abs(i)>3) bar(timber,x,(base+l)/2,4.81,.053,l-base,.082);
    }
    bar(end,0,3.654,4.805,9.52,.31,.21);
    bar(trim,0,3.49,4.828,9.51,.065,.224);
    for (const s of signs) {
      bar(timber,s*.985,5.12,4.821,.146,2.021,.161);
      plank(trim,[s*1.08,4.348,4.833],[s*2.798,4.836,4.833],.104,.12,.72);
      bar(sea,s*.921,4.982,4.825,.089,1.226,.111);
      if(memory || s<0) {
        face(0x253137,s*.444,4.974,4.727,.915,1.261,.54,1.36);
        bar(sea,s*.444,5.029,4.823,.889,.05,.082);
        bar(sea,s*.444,4.98,4.806,.046,1.212,.072);
      }
    }
    bar(sea,0,4.98,4.826,.09,1.21,.099);
    bar(trim,0,4.337,4.832,2.36,.115,.299);
    bar(timber,0,5.642,4.832,2.18,.143,.212);
    bar(timber,0,6.07,4.838,.154,.864,.171);
    for(const s of signs) {
      plank(timber,[0,6.595,4.888],[s*4.9,3.674,4.888],.207,.172);
      plank(trim,[0,6.571,4.98],[s*4.9,3.65,4.98],.038,.03);
    }
  }
  for(side=0;side<4;side++) {
    const entry=side%2===0, span=4.75;
    let a=-span;
    for(const x of entry?[-3.21,0,3.21]:[-2.917,0,2.917]) {
      const portal=entry && !x, w=portal?1.15:.856;
      wall(a,x-w,0,3.61);
      wall(x-w,x+w,portal?2.614:2.735,3.61);
      if(portal) door(!side);
      else {
        wall(x-w,x+w,0,.98);
        windowBay(x);
      }
      a=x+w;
    }
    wall(a,span,0,3.61);
    bar(end,0,3.473,4.423,8.914,.292,.19);
    for(const s of signs) {
      const x=s*(entry?1.68:1.464);
      bar(timber,x,1.708,4.407,.163,3.416,.203);
      plank(timber,[x,2.792,4.329],[x+s*.647,3.369,4.329],.104,.111);
      bar(timber,s*4.395,1.708,4.404,.141,3.416,.152);
      bar(timber,s*4.648,1.755,4.772,.158,3.535,.105);
    }
    if(entry) gable();
    else {
      bar(end,0,3.683,4.746,9.749,.273,.23);
      for(let i=-5;i<=5;i++) bar(timber,i*.887,3.672,4.758,.123,.172,.464);
    }
  }
  side=0;
  if(!memory) for(side=0;side<4;side++) {
    for(const s of signs) {
      for(let j=0;j<24;j++) {
        const y=.026+rand()**2*2.616,x=s*4.647+.132*(rand()-.5);
        tri(j%3?trim:end,[x,y,4.826],[x+.007+rand()*.016,y+.04,4.826],[x,y+.06+rand()*.63,4.826],.73);
      }
      const x=s*(side%2===0?1.68:1.464);
      for(let j=0;j<17;j++) {
        const y=.08+rand()*2.69,u=x+rand()*.13-.065;
        tri(j%3?end:trim,[u,y,4.304],[u+.012,y+.017,4.304],[u+.002,y+.09+rand()*.54,4.304],.69);
      }
      for(const i of [0,1,2]) {
        const u=s*(side%2===0?3.03+i*.27:2.59+i*.29);
        stain(u,.44+rand()*.06,4.754,.17+rand()*.22,.14+rand()*.23,0x766657,.91);
        face(i%2?0x867762:0x655d53,u,.396+rand()*.05,4.758,.19+rand()*.063,.087,.68,1.05);
      }
    }
  }
  side=0;
  const tin=color(0x665651,0x904f3f), seam=color(0x463831,0x683629);
  for(const s of signs) {
    const sheet = (x,z,h=0) => [s*x,6.739-x*.595+h,z];
    for(let i=0;i<20;i++) {
      const z=-4.97+i*.497;
      const gap=!memory && (s===1 ? i>11&&i<19 : i>2&&i<8);
      const a=gap?.32+rand()*2.14:4.987;
      const b=gap?a+(rand()-.51)*.33:a;
      const f=.71+.44*rand();
      quad(tin,sheet(0,z),sheet(a,z),sheet(b,z+.497),sheet(0,z+.497),f);
      if(gap && rand()>.37) {
        const c=3.4+rand();
        quad(tin,sheet(c,z,-.29),sheet(4.98,z),sheet(4.98,z+.497),sheet(c+.19,z+.497,-.26),f);
      }
      quad(seam,sheet(0,z),sheet(a,z),sheet(a,z,.049),sheet(0,z,.049));
      quad(tin,sheet(0,z,.049),sheet(a,z,.049),sheet(a,z+.029,.049),sheet(0,z+.029,.049),1.31);
      if(!gap) quad(seam,sheet(a,z),sheet(b,z+.497),sheet(b,z+.497,-.057),sheet(a,z,-.057));
      if(!memory) for(let j=0;j<3;j++) {
        const x=rand()*a*.62,u=z+.053+rand()*.345;
        tri(j%2?0x8c4f38:0x52453c,sheet(x,u,.005),sheet(x+.04,u+.073,.005),sheet(x+a*.29,u+.047,.005));
      }
    }
    for(let i=-5;i<=5;i++) {
      if(!memory && i===3 && s===1) continue;
      plank(timber,[0,6.607,i*.889],[4.9*s,3.688,i*.889],.173,.113);
    }
    for(let j=1;j<=6;j++) bar(end,s*j*.707,6.696-j*.421,0,.094,.065,9.53);
  }
  bar(seam,0,6.747,0,.198,.125,9.989);
  const brick=color(0x805f4f,0x97543b);
  const chimneyZ=2.968;
  bar(0x514941,-1.829,6.298,chimneyZ,.731,2.52,.724);
  for(let j=0;j<12;j++) {
    const y=5.951+j*.142;
    for(const s of signs) for(const t of signs) {
      const w=j%2?.423:.328;
      const f=.59+.61*rand();
      face(brick,-1.829+t*(t<0?w:.756-w)*.5,y,chimneyZ+s*.366,t<0?.748-w:w,.13,f);
      const x=-1.829+t*.369,z=chimneyZ+s*.181;
      quad(brick,[x,y-.065,z-.177],[x,y+.065,z-.177],[x,y+.065,z+.177],[x,y-.065,z+.177],f);
    }
  }
  bar(end,-1.829,7.569,chimneyZ,.84,.149,.851);
  bar(sill,-1.829,7.672,chimneyZ,.952,.096,.935,.8);
  bar(black,-1.829,7.722,chimneyZ,.581,.008,.561);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));
  geo.computeVertexNormals();
  group.add(new THREE.Mesh(geo,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide})));
  return group;
}
