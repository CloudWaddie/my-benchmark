import * as THREE from 'three';

export function build(memory = false) {
  const group = new THREE.Group();
  const positions = [], colors = [];
  let seed = 990823;
  const rand = () => (seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 4294967296;
  const { sin, cos, PI, hypot } = Math;
  const milk = 0xfff7de, lemon = 0xffe570, peach = 0xff9466, rose = 0xff7890;
  const sky = 0x83d6ff, mint = 0x9af1b1, violet = 0xd29cff;
  const ash = new THREE.Color(0x9ca7a1);
  let grid = true, layer = 0;

  function stroke(hex, width, points) {
    const tone = new THREE.Color(hex);
    if (!memory) tone.lerp(ash, grid ? .79 : .9);
    const level = .02055 + (++layer * 7 % 13) * .00008;
    const path = [];
    for (let i = 0; i < points.length - 2; i += 2) {
      const dx = points[i + 2] - points[i], dy = points[i + 3] - points[i + 1];
      const n = Math.max(1, Math.round(hypot(dx, dy) / (grid ? .031 : .042)));
      for (let j = 0; j < n; j++) path.push([points[i] + dx*j/n, points[i+1] + dy*j/n]);
    }
    path.push(points.slice(-2));
    function vertex(p, light) {
      positions.push(p[0], level, -p[1]);
      colors.push(tone.r * light, tone.g * light, tone.b * light);
    }
    let last;
    path.forEach(([x, y], i) => {
      const a = path[i-1] || path[i], b = path[i+1] || path[i];
      const dx = b[0] - a[0], dy = b[1] - a[1], size = hypot(dx, dy) || 1;
      const nx = -dy / size, ny = dx / size;
      const wobble = .005 * sin(21*x + 17*y) + .004 * cos(9*x - 13*y) + .007 * (rand() - .5);
      const at = d => [x + nx * (wobble + width*d), y + ny * (wobble + width*d)];
      const tide = .18*sin(x*12 + y*7) + .15*cos(y*14 - x*4) + .11*sin(47*y + x*37);
      const pressure = memory ? 1 : Math.max(.16, (grid ? .81 : .48) + tide);
      const w = (.34 + rand()*.28) * pressure;
      const left = at(w), right = at(-w);
      const light = (.6 + .38*rand()) * (memory ? 1 : Math.min(1, pressure * (grid ? .89 : .61)));
      if (last) {
        const skip = rand(), scuff = rand(), dust = rand();
        if (skip < pressure + (grid ? .09 : memory ? -.036 : -.09)) {
          vertex(last.right, last.light); vertex(right, light*.68); vertex(left, light);
          if (scuff < pressure + .16) {
            vertex(last.right, last.light*.78); vertex(left, light*.83); vertex(last.left, last.light);
          }
        }
        if (dust > .47 && (memory || skip < pressure + .15)) {
          const side = scuff > .5 ? -1 : 1;
          vertex(at(side*(w+.05)), light*.38);
          vertex(at(side*(w+.14+dust*.18)), light*.87);
          vertex(side > 0 ? last.left : last.right, last.light*.53);
        }
      }
      last = { left, right, light };
    });
  }
  function local(hex, width, x, y, scale, coords) {
    stroke(hex, width, coords.map((n, i) => n*scale + (i%2 ? y : x)));
  }
  function oval(hex, width, x, y, rx, ry, count = 16) {
    const p = [];
    for (let i = 0; i <= count; i++) {
      const t = i * 2*PI/count;
      p.push(x + rx*cos(t), y + ry*sin(t));
    }
    stroke(hex, width, p);
  }

  const rows = [-1.94, -1.39, -.83, -.29, .28, .81, 1.38];
  const drift = [.015, -.006, -.023, -.012, .024, .01, -.013];
  rows.forEach((y, i) => {
    const x = drift[i], r = i === 0 ? .32 : .596;
    stroke(milk, .043, [x-r, y-.016, x+.08, y+.01, x+r, y-.004]);
    if (!i) return;
    const k = i%2 ? .292 : .564;
    for (const v of i%2 ? [-k,k] : [-k,0,k]) {
      stroke(milk, .042, [drift[i-1]+v, rows[i-1]-.021, x+v, y+.019]);
    }
  });
  stroke(milk,.044,[-.58,1.38,-.55,1.57,-.48,1.72,-.32,1.87,-.07,1.95,.11,1.94,.31,1.86,.46,1.74,.55,1.56,.56,1.37]);
  stroke(lemon,.017,[-.49,1.56,-.4,1.73,-.23,1.84,-.04,1.89,.17,1.86,.35,1.76,.45,1.62]);
  const digits = [
    [-.48,.38,.12,.98,.04,-1],
    [-.7,.49,-.47,.85,-.11,.99,.33,.91,.56,.63,.45,.24,-.67,-.89,.06,-.94,.79,-.82],
    [-.64,.84,-.09,1,.39,.87,.49,.59,.29,.21,-.26,.04,.21,-.01,.55,-.21,.53,-.63,.19,-.93,-.39,-.98,-.7,-.78],
    [-.27,1,-.79,-.29,.77,-.19],
    [.6,.92,-.48,.99,-.57,.09,-.11,.23,.38,.08,.61,-.28,.49,-.72,.19,-.98,-.27,-.97,-.58,-.77],
    [.5,.93,.03,.93,-.38,.56,-.63,-.13,-.56,-.65,-.19,-.96,.25,-.91,.53,-.56,.45,-.13,.03,.1,-.55,-.13],
    [-.66,.9,.68,.98,.11,.01,-.22,-1],
    [.1,.01,-.43,.3,-.48,.64,-.23,.97,.18,.95,.52,.68,.42,.33,-.44,-.23,-.61,-.56,-.34,-.91,.17,-1,.58,-.71,.54,-.36,.02,.04],
    [.45,.63,.04,.98,-.36,.89,-.58,.54,-.53,.16,-.23,-.04,.19,.01,.47,.33,.48,.72,.37,-.4,.18,-.8,-.28,-1],
  ];
  const inks = [lemon,sky,rose,mint,peach,violet,lemon,rose,sky];
  const cells = [[0,0],[-.32,1],[.25,1],[-.024,2],[-.28,3],[.30,3],[.026,4],[-.29,5],[.28,5]];
  cells.forEach(([x,row], i) => {
    const draw = p => local(inks[i],.041,x,rows[row]+.28,.163,p);
    draw(digits[i]);
    if (i === 3) draw([.31,.49,.25,-1.02]);
    if (i === 6) draw([-.43,-.07,.58,.02]);
  });
  local(lemon,.036,-.129,1.615,.136,digits[0]);
  oval(lemon,.036,.1,1.61,.09,.142);

  grid = false;
  stroke(sky,.032,[-3.85,.57,-3.47,1.03,-3.21,.77,-2.62,1.63,-2.03,.88,-1.72,1.27,-1.06,.55]);
  stroke(milk,.025,[-2.9,1.23,-2.75,1.17,-2.61,1.31,-2.48,1.16,-2.31,1.22]);
  stroke(milk,.025,[-1.88,1.06,-1.77,1.02,-1.67,1.1,-1.49,1.02]);
  oval(lemon,.036,-3.52,1.52,.217,.204);
  for (let i = 0; i < 13; i++) {
    const t = i*2*PI/13, end = .36+.08*rand();
    stroke(i%3 ? lemon : peach,.029,[-3.52+.266*cos(t),1.52+.26*sin(t),-3.52+end*cos(t+.07),1.52+end*sin(t+.07)]);
  }
  stroke(peach,.024,[-3.52,1.51,-3.47,1.54,-3.46,1.47,-3.52,1.44,-3.62,1.5,-3.6,1.61,-3.52,1.65,-3.41,1.61,-3.37,1.5]);

  function house(x,y,s,tower) {
    const draw = (c,p) => local(c,.028,x,y,s,p);
    draw(milk,[-.51,.75,-.48,-.02,.48,.02,.45,.76]);
    draw(rose,[-.62,.72,.02,1.25,.62,.71,-.65,.73]);
    draw(lemon,[-.15,0,-.16,.39,.13,.41,.16,.01]);
    if (tower) {
      draw(milk,[.49,.01,.85,.02,.82,1.32,.4,1.35,.42,.88]);
      draw(rose,[.31,1.34,.63,2.25,.97,1.34,.32,1.32]);
      oval(lemon,.022,x+.649*s,y+1.05*s,.081*s,.086*s,9);
    } else draw(peach,[-.41,.9,-.43,1.23,-.24,1.23,-.23,1.04]);
  }
  house(-3.39,-.16,.48,false);
  house(-2.49,-.023,.44,true);
  house(-1.43,-.39,.56,false);
  function pine(x,y,s) {
    local(mint,.029,x,y,s,[0,.28,-.35,.26,-.19,.55,-.29,.53,-.11,.81,-.21,.79,0,1.2,.23,.78,.12,.8,.32,.55,.18,.56,.36,.28,0,.28]);
    local(peach,.024,x,y,s,[0,.28,.01,0]);
  }
  pine(-3.82,-.39,.36);
  pine(-1.86,.06,.51);
  pine(-.96,-.22,.43);
  stroke(sky,.044,[-2.99,.53,-3.03,.26,-2.97,-.09,-2.79,-.32,-2.74,-.51,-2.88,-.73,-3.23,-.95,-3.32,-1.2,-3.36,-1.51,-3.63,-1.86]);
  stroke(sky,.03,[-2.99,.43,-2.9,.1,-2.72,-.12,-2.55,-.37,-2.56,-.65,-2.85,-.9,-3.06,-1.11,-3.17,-1.56,-3.38,-1.93]);
  for (let i = 0; i < 5; i++) {
    const y = -.42 - i*.049;
    stroke(peach,.035,[-2.89,y,-2.43,y+.052]);
  }
  function trail(points) {
    for (let i = 0; i < points.length-2; i+=2) {
      const x = points[i], y = points[i+1], dx = points[i+2]-x, dy = points[i+3]-y;
      const n = Math.max(1,Math.round(hypot(dx,dy)/.16));
      for (let j = 0; j < n; j++) stroke(lemon,.03,[x+j*dx/n,y+j*dy/n,x+(j+.57)*dx/n,y+(j+.57)*dy/n]);
    }
  }
  trail([-3.42,-.25,-3.33,-.5,-3.09,-.61,-2.93,-.56]);
  trail([-2.38,-.5,-2.18,-.53,-2,-.72,-1.89,-1.04,-1.64,-1.25,-1.23,-1.29,-.92,-1.16,-.71,-.91]);
  trail([.75,-.91,1.06,-1.1,1.49,-1.17,1.87,-1.12,2.08,-.89,2.1,-.56,1.94,-.25,2.02,.06,2.3,.29,2.76,.3]);
  stroke(rose,.053,[2.83,.47,3.14,.13]);
  stroke(rose,.05,[2.82,.11,3.14,.51]);

  stroke(peach,.039,[3.18,.28,3.34,.45,3.39,.98,3.22,1.19,3.16,1.42]);
  stroke(peach,.036,[3.43,1.1,3.61,1.44]);
  stroke(peach,.039,[3.84,.22,3.6,.44,3.52,.93,3.54,1.17]);
  stroke(peach,.034,[3.36,.79,2.6,.91]);
  stroke(peach,.024,[3.14,.85,2.93,1.08]);
  stroke(mint,.045,[3.46,1.12,3.26,1.02,3.07,1.12,2.92,1.11,2.8,1.26,2.87,1.45,3.04,1.5,3.05,1.73,3.21,1.84,3.47,1.78,3.65,1.88,3.83,1.81,3.84,1.59,3.94,1.43,3.88,1.22,3.72,1.24,3.6,1.07,3.46,1.12]);
  stroke(milk,.022,[2.68,.9,2.65,.54,2.93,.52,2.95,.87]);
  stroke(rose,.036,[2.58,.55,2.99,.53]);
  function flower(x,y,r,ink) {
    local(mint,.027,x,y,r,[-.53,-3.24,-.08,-2.1,0,-.42]);
    local(mint,.027,x,y,r,[-.11,-2.21,.42,-1.62,1.12,-1.54,.72,-2.06,-.14,-2.23]);
    const p = [];
    for (let i = 0; i <= 30; i++) {
      const t = 2*PI*i/30, d = r*(.74-.28*cos(5*t));
      p.push(x+d*cos(t),y+d*sin(t));
    }
    stroke(ink,.032,p);
    oval(lemon,.03,x,y,r*.29,r*.29,10);
  }
  flower(3.3,-.53,.32,rose);
  flower(2.65,-.81,.238,violet);
  flower(1.14,-.24,.23,peach);
  flower(-2.43,-1.19,.179,rose);
  function star(x,y,s,ink) {
    local(ink,.024,x,y,s,[-.93,.28,.92,.34,-.61,-.84,.05,1,.52,-.79,-.93,.28]);
  }
  star(1.43,1.32,.29,lemon);
  star(2.13,1.62,.176,rose);
  star(1.86,.84,.119,milk);
  star(.95,.59,.15,violet);
  star(-1.01,1.51,.163,lemon);
  star(-1.28,-1.71,.128,violet);
  star(1.72,-1.57,.155,sky);
  for (const [x,y,r] of [[.91,1.63,.092],[1.35,.69,.079],[2.32,1.15,.135],[1.14,1.85,.052],[-1.35,1.21,.081],[-1.95,1.69,.12],[.87,-1.55,.078],[1.26,-1.7,.099]]) {
    stroke(milk,.02,[x-r,y,x+r,y]);
    stroke(milk,.022,[x,y-r*1.38,x,y+r*1.4]);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geometry.computeVertexNormals();
  group.add(new THREE.Mesh(geometry,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide})));

  const pebble = new THREE.IcosahedronGeometry(1,1);
  const v = pebble.attributes.position;
  const chips = [];
  for (let i=0; i<v.count; i++) {
    const x = v.getX(i), y = v.getY(i), z = v.getZ(i);
    const r = 1 + .09*sin(8*x+4*y-6*z);
    v.setXYZ(i,.466+.061*r*x+.017*z,.026+.024*y*r,.135+.041*r*z);
    const vein = Math.abs(z + .34*x - .21*y) < .19;
    const color = new THREE.Color(vein ? 0xd2c6ad : 0x685651);
    color.multiplyScalar(.73+.25*y+.19*rand());
    chips.push(color.r,color.g,color.b);
  }
  pebble.setAttribute('color',new THREE.Float32BufferAttribute(chips,3));
  pebble.computeVertexNormals();
  group.add(new THREE.Mesh(pebble,new THREE.MeshLambertMaterial({vertexColors:true})));
  return group;
}
