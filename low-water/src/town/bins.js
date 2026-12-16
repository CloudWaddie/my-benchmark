import * as THREE from 'three'

export function build(memory = false, variant = 0) {
  const group = new THREE.Group()
  const vertices = [], colors = []
  let seed = 1789 + variant
  const random = () => (seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 4294967296
  const ink = memory ? 0x212d31 : 0x252c2b
  const iron = memory ? 0x395057 : 0x414944
  const edge = memory ? 0x617478 : 0x686964
  const rust = 0x774633
  const brass = memory ? 0xc79957 : 0x837257
  const dark = 0x161c1e
  const pi = Math.PI
  const color = new THREE.Color()
  function face(tint, a, b, c, d) {
    color.setHex(tint).multiplyScalar(0.9 + random() * 0.17)
    vertices.push(...a, ...b, ...c)
    if (d) vertices.push(...a, ...c, ...d)
    for (let i = 0; i < (d ? 6 : 3); ++i) colors.push(color.r, color.g, color.b)
  }
  function strip(a, b, tint, skip) {
    for (let i = 0; i < a.length; i++) {
      if (skip?.(i)) continue
      const j = (i + 1) % a.length
      face(tint, a[i], b[i], b[j], a[j])
    }
  }
  function ring(y, r, count, z = 0) {
    return Array.from({ length: count }, (_, i) => {
      const angle = (i * 2 + 1) * pi / count
      return [Math.sin(angle) * r, y, z + Math.cos(angle) * r]
    })
  }
  function turn(count, profile, z = 0) {
    let prev
    for (const [y, r, tint, skip] of profile) {
      const next = ring(y, r, count, z)
      if (prev) strip(next, prev, tint, skip)
      prev = next
    }
  }
  function rail(x, width, path, tint, sides = 4) {
    let prev
    path.forEach(([y, z, radius], k) => {
      const a = path[k - 1] || path[k], b = path[k + 1] || path[k]
      const tilt = Math.atan2(b[1] - a[1], b[0] - a[0])
      const section = Array.from({ length: sides }, (_, j) => {
        const angle = (2 * j + 1) * pi / sides
        const offset = Math.sin(angle) * (radius || width) / Math.cos(pi / sides)
        return [x + width * Math.cos(angle) / Math.cos(pi / sides), y - Math.sin(tilt) * offset, z + Math.cos(tilt) * offset]
      })
      if (prev) strip(prev, section, tint)
      prev = section
    })
  }
  function block(x, y, z, w, h, depth, tint, tilt = 0) {
    const s = Math.sin(tilt), c = Math.cos(tilt)
    function side(t) {
      return [[-1,-1],[-1,1],[1,1],[1,-1]].map(([u, v]) =>
        [x + u*w/2, y + v*h*c/2 + t*depth*s/2, z - v*h*s/2 + t*depth*c/2])
    }
    const a = side(-1), b = side(1)
    strip(a, b, tint)
    face(tint, ...a)
    face(tint, ...b.reverse())
  }

  function lamp() {
    const grey = memory ? 0x556772 : 0x515956
    const patina = memory ? 0x32494e : 0x37504d
    turn(8, [
      [-.04,.196],[.064,.196,iron],[.084,.179,edge],[.123,.176,grey],
      [.19,.128,iron],[.59,.109,grey],[.67,.074,grey],[.69,.095,ink],
      [.723,.09,edge],[.76,.062,iron],[3.91,.042,grey],
      [3.927,.065,ink],[3.968,.064,brass],[3.99,.043,iron],[4.52,.039,grey]
    ])
    rail(0,.031,[[4.46,0],[4.67,.024],[4.82,.103],[4.92,.237],[4.97,.43],
      [4.961,.68],[4.917,.915],[4.841,1.164],[4.765,1.268],[4.687,1.287],[4.58,1.287]],grey,6)
    rail(0,.016,[[3.95,.025],[4.22,.081],[4.45,.197],[4.62,.376],
      [4.75,.597],[4.813,.808],[4.795,1.022],[4.739,1.103],[4.66,1.065],
      [4.699,1.002]],iron)
    rail(0,.018,[[4.364,.027],[4.577,.125],[4.82,.43],[4.965,.537]],iron)
    rail(0,.014,[[4.8,.858],[4.916,.917]],iron)
    turn(8, [
      [4.23,.04],[4.26,.098,ink],[4.41,.148,memory?0xffe4a4:0x85918c,i=>!memory && (i===1||i===2)],
      [4.437,.295,memory?0xe1caa0:0x958975],[4.46,.293,edge],[4.51,.161,patina],
      [4.568,.109,patina],[4.636,.093,iron],[4.658,.036,brass]
    ],1.287)
    const base = ring(4.23,.04,8,1.287)
    for (let i=1;i<7;i++) face(ink,base[0],base[i],base[i+1])
    for (const x of [-1,1]) {
      rail(.09*x,.009,[[4.25,1.287],[4.421,1.287]],ink)
      rail(.072*x,.012,[[.172,.102],[.596,.08]],iron)
    }
  }

  function bench() {
    for (const x of [-.755,.755]) {
      rail(x,.024,[[-.01,-.26,.045],[.063,-.238],[.235,-.165],[.382,-.202],
        [.463,-.263],[.768,-.34],[.914,-.388,.036],[.925,-.401,.012]],iron)
      rail(x,.024,[[-.01,.262,.044],[.061,.243],[.256,.153],[.36,.174],
        [.395,.235],[.411,.165],[.382,-.187]],iron)
      rail(x,.013,[[.212,.173],[.293,.052],[.309,-.055],[.219,-.164]],ink)
      rail(x,.022,[[.655,-.298],[.677,-.164],[.664,.151],[.631,.217],
        [.579,.209],[.539,.139],[.434,.111]],iron)
      for (const z of [-.255,.255]) block(x,.018,z,.093,.032,.121,memory?ink:rust)
    }
    block(0,.29,0,1.56,.029,.035,ink)
    function board(y,z,angle,h,shade,broken) {
      const s = Math.sin(angle), c = Math.cos(angle)
      const at = (x,u,v) => [x,y+u*c+v*s,z-u*s+v*c]
      function plank(start,end,chip) {
        const outline = [[start,-h],[start,h],[end,h]]
        if (chip) outline.push([end + chip*.15,h*.59],[end-chip*.046,h*.27],
          [end + chip*.051,-h*.56])
        outline.push([end,-h])
        const front = outline.map(([x,u])=>at(x,u,.021))
        const back = outline.map(([x,u])=>at(x,u,-.021))
        strip(back,front,shade)
        const facets = chip ? [[0,1,4],[1,2,4],[2,3,4],[0,4,6],[4,5,6]] : [[0,1,2],[0,2,3]]
        for (const [a,b,c] of facets) {
          face(shade,front[a],front[c],front[b])
          face(shade,back[a],back[b],back[c])
        }
        for (let i=0;i<(memory?3:8);i++) {
          const x = start + (end-start)*random()*.72
          const u = h*(i===0?-.93:random()*1.75-.9)
          const len = (end-start)*(.043+random()*.21)
          face(i%3 ? (memory?0x78422b:0x574738) : (memory?0xcb9261:0x978872),
            at(x,u,.022),at(x+len,u+.002,.022),at(x+len*.23,u+.002+random()*.006,.022))
        }
      }
      if (broken) {
        plank(-1,-.344,1)
        plank(1,.054,-1)
      } else plank(-1,1,0)
      for (const x of [-.755,.755]) {
        face(memory?edge:rust,at(x-.009,0,.023),at(x,-.009,.023),at(x+.009,0,.023),at(x,.009,.023))
      }
    }
    for (let i=0;i<4;i++) board(.429+Math.abs(i-1.2)*.008,-.179+i*.119,
      pi/2 + (i-1.2)*.053,.054,(memory?[0x995831,0xb47747,0xa36439,0x975530]:[0x615644,0x816e5c,0x706552,0x706052])[i],false)
    for (let i=0;i<3;i++) board(.562+i*.139,-.236-i*.038,.263,.059,
      (memory?[0xa86439,0x95552f,0xb07340]:[0x665946,0x5c5042,0x897664])[i],!memory&&i===1)
  }

  function bin() {
    const paint = memory?0x2d5857:0x40504b
    const lip = memory?0x617573:0x82715c
    turn(14, [
      [-.02,.218],[.06,.218,ink],[.13,.189,iron],[.148,.247,edge],[.19,.247,paint],
      [.19,.217,ink],[.697,.236,dark],[.697,.266,iron],[.746,.266,paint],
      [.752,.257,lip],[.898,.257,paint,i=>i<2||i>10||(i>4&&i<9)],
      [.918,.269,ink],[.946,.263,lip],[.988,.183,paint],[1,.095,paint],
      [1,.07,edge],[.98,.068,ink]
    ])
    for (const [y,r,tint] of [[.714,.246,dark],[.977,.069,memory?iron:rust]]) {
      const top = ring(y,r,14)
      for (let i=1;i<13;i++) face(tint,top[0],top[i+1],top[i])
    }
    for (let i=0;i<14;i++) {
      const t = i*2*pi/14, s = Math.sin(t), c = Math.cos(t)
      const p = (u,v,d=0) => {
        const radius = .23+v*.037+d
        return [radius*s+u*c,v,radius*c-u*s]
      }
      if (!memory && i===2) continue
      const tone = !memory && random() < .23 ? 0x584a3d : paint
      face(tone,p(-.045,.186),p(.045,.186),p(.049,.704),p(-.049,.704))
      for (const sign of [-1,1]) face(iron,p(sign*.045,.186),p(sign*.049,.704),
        p(sign*.043,.7,-.026),p(sign*.04,.186,-.026))
      if (!memory) {
        for (let j=0;j<3;j++) {
          const u = random()*.068-.038
          face(j===0?rust:0x655843,p(u,.695,.001),p(u+.013,.695,.001),p(u+.006,.684-random()*.32,.001))
        }
      }
    }
  }

  function letterbox() {
    const red = memory?0xad3426:0x824135
    const trim = memory?0x802522:0x5f3025
    const enamel = memory?0xc33f29:0x924934
    block(0,.59,-.115,.064,1.23,.065,iron)
    block(0,.065,-.115,.1,.15,.093,edge)
    for (const y of [.898,1.149]) block(0,y,-.092,.29,.04,.085,ink)
    block(0,1.058,.039,.416,.446,.204,red)
    block(0,.843,.039,.427,.025,.222,trim)
    block(0,1.022,.143,.376,.311,.009,ink)
    block(0,1.022,.152,.361,.3,.018,enamel)
    const roof = [[-.241,1.257],[-.195,1.296],[-.088,1.335],[0,1.346],[.088,1.335],[.195,1.296],[.241,1.257]]
    for (const z of [-.093,.178]) {
      for (let i=1;i<6;i++) face(trim,[...roof[0],z],[...roof[i],z],[...roof[i+1],z])
    }
    for (let i=0;i<6;i++) {
      const a=roof[i],b=roof[i+1]
      face(red,[...a,-.093],[...a,.18],[...b,.18],[...b,-.093])
      face(enamel,[...a,.18],[a[0],a[1]-.012,.18],[b[0],b[1]-.012,.18],[...b,.18])
    }
    block(0,1.226,.144,.332,.046,.015,dark)
    block(0,1.241,.162,.349,.034,.012,trim,.91)
    if (memory) {
      block(-.03,1.188,.177,.208,.112,.003,0xe9dab5,.427)
      face(0xcdbd98,[-.134,1.215,.167],[.074,1.215,.167],[-.03,1.16,.192])
    }
    block(-.017,.934,.166,.15,.049,.008,brass)
    block(-.017,.934,.172,.137,.036,.005,memory?0xffefc8:0xa1987c)
    block(.135,.948,.166,.027,.041,.012,brass)
    block(.135,.948,.174,.006,.017,.004,ink)
    for (const y of [.908,1.125]) block(-.186,y,.16,.014,.047,.017,iron)
    const loop = (angle,r)=>[.016+r*Math.cos(angle),1.048+r*Math.sin(angle),.164]
    for (let i=0;i<14;i++) {
      const a=i*pi/7,b=(i+1)*pi/7
      face(brass,loop(a,.056),loop(b,.056),loop(b,.04),loop(a,.04))
    }
    face(brass,[-.105,1.104,.166],[-.082,1.035,.166],[-.006,1.099,.166],[.095,1.101,.166])
    block(.095,1.105,.166,.009,.023,.006,brass)
    if (!memory) {
      for (let i=0;i<65;i++) {
        const x=random()*.335-.168, y=i%2?1.17:.875
        const w=random()*.014+.002,h=(.012+random()**3)*(i%2?-.149:.063)
        face(i%3?0x603022:0xaa7551,[x,y,.162],[x+w,y,.162],[x+w*.4,y+h,.162])
      }
    }
  }

  ;[lamp,bench,bin,letterbox][variant]()
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3))
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
  geometry.computeVertexNormals()
  if (!memory) geometry.rotateZ([.012,0,-.059,.037][variant])
  group.add(new THREE.Mesh(geometry, new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide })))
  return group
}
