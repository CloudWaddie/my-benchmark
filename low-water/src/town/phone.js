import * as THREE from 'three'

export function build(memory = false) {
  const group = new THREE.Group()
  const points = [], colors = []
  const v = (x, y, z) => new THREE.Vector3(x, y, z)
  const tau = Math.PI * 2
  let seed = 8261
  const rnd = () => (seed = (1664525 * seed + 1013904223) >>> 0) / 4294967296
  const color = new THREE.Color()
  let frame = new THREE.Matrix4()
  function place(x, y, z, ry, rz, buildPart) {
    const saved = frame
    frame = saved.clone().multiply(new THREE.Matrix4().makeRotationFromEuler(
      new THREE.Euler(0, ry, rz, 'YXZ')
    ).setPosition(x, y, z))
    buildPart()
    frame = saved
  }
  function face(c, vertices, value = 1) {
    const { r, g, b } = color.set(c).multiplyScalar(value)
    const transformed = vertices.map(p => v(...p).applyMatrix4(frame))
    for (let i = 2; i < transformed.length; i++) {
      for (const p of [transformed[0], transformed[i - 1], transformed[i]]) {
        points.push(p.x, p.y, p.z)
        colors.push(r, g, b)
      }
    }
  }
  function plate(c, z, outline, value = 1) {
    face(c, outline.map(([x, y]) => [x, y, z]), value)
  }
  function rect(c, x, y, z, w, h, value = 1) {
    const a = w / 2, b = h / 2
    plate(c, z, [[x-a,y-b],[x+a,y-b],[x+a,y+b],[x-a,y+b]], value)
  }
  function ring(a, b, bevel) {
    const d = bevel
    return d ? [[-a+d,-b],[a-d,-b],[a,-b+d],[a,b-d],[a-d,b],[-a+d,b],[-a,b-d],[-a,-b+d]]
      : [[-a,-b],[a,-b],[a,b],[-a,b]]
  }
  function join(c, from, to, shades) {
    for (let i = 0; i < from.length; i++) {
      const n = (i + 1) % from.length
      face(c, [from[i],from[n],to[n],to[i]], shades ? shades[i] : 1)
    }
  }
  function box(c, x, y, z, w, h, d, bevel = 0) {
    const section = dz => ring(w/2,h/2,bevel).map(([a,b]) => [x+a,y+b,z+dz])
    const back = section(-d/2), front = section(d/2)
    join(c, back, front, bevel ? [.52,.65,.83,.96,1,.98,.8,.66] : [.52,.83,1,.8])
    face(c, front)
    face(c, back.reverse(), .85)
  }
  function slab(c, y, h, w, bevel, inset = 0) {
    const section = (a,b) => ring(a,a,bevel).map(([x,z]) => [x,b,-z])
    const low = section(w/2,y), high = section(w/2-inset,y+h)
    join(c, low, high, [1,.94,.87,.8,.9,.94,.97,1])
    face(c, high)
    face(c, low.reverse(), .45)
  }
  function tube(c, path, radius, sides = 7, axis = v(0,0,1)) {
    const p = path.map(a => v(...a))
    let prev
    for (let i = 0; i < p.length; i++) {
      const tangent = p[Math.min(i+1,p.length-1)].clone().sub(p[Math.max(0,i-1)]).normalize()
      const side = tangent.clone().cross(axis).normalize()
      axis = side.clone().cross(tangent).normalize()
      const r = Array.isArray(radius) ? radius[i] : radius
      const next = Array.from({length:sides}, (_,j) => {
        const a = (j+.5) * tau / sides
        return p[i].clone().addScaledVector(axis,r*Math.cos(a)).addScaledVector(side,r*Math.sin(a)).toArray()
      })
      if (prev) join(c,prev,next)
      else face(c,next.slice().reverse(),.76)
      prev = next
    }
    face(c,prev)
  }
  function disk(c, x, y, z, r, depth, sides = 8) {
    tube(c, [[x,y,z-depth],[x,y,z]],r,sides,v(0,1,0))
  }
  const yellow = memory ? 0xf0af32 : 0xb08a45
  const trim = memory ? 0xffce60 : 0xc7a15c
  const ochre = memory ? 0xc68424 : 0x856434
  const metal = memory ? 0xb3bdb7 : 0x818680
  const pale = memory ? 0xf6f2d9 : 0xc3bda1
  const dark = memory ? 0x46535a : 0x414544
  const black = 0x192328, rubber = 0x252d30
  const rust = 0x754736, patina = 0x544439
  const enamel = memory ? 0x408987 : 0x436260
  function scars(x, y, z, w, h, n, limit = .09) {
    if (memory) return
    for (let i = 0; i < n; i++) {
      const a = x + rnd()*w, b = y + rnd()*h
      const dx = Math.min(.04,w*.45)*(.15+rnd()*.85)
      const dy = .004+rnd()**3*limit
      const skew = (rnd()-.5)*dx*.42
      plate(i%4 ? rust : patina,z+i*.000016,[[a-dx*.5,b],[a+skew-dx*.11,b-dy*.22],
        [a+skew,b-dy],[a+skew+dx*.11,b-dy*.21],[a+dx*.5,b+.002],[a+skew,b+.005]])
    }
  }
  slab(memory ? 0xaaa699 : 0x696c63,-.035,.105,1.417,.041)
  slab(dark,.07,.018,1.327,.022)
  slab(memory ? 0x858787 : 0x6b6655,.088,.009,1.265,.012)
  slab(dark,2.122,.031,1.415,.046)
  slab(ochre,2.153,.024,1.441,.044)
  slab(yellow,2.177,.216,1.423,.041)
  slab(patina,2.393,.014,1.427,.046)
  slab(trim,2.407,.029,1.45,.049)
  slab(memory ? yellow : 0x8b7954,2.436,.044,1.427,.056,.098)
  box(0x484c49,0,2.117,0,.866,.021,.261)
  box(memory ? 0xf5ecca : 0x827e68,0,2.101,0,.79,.018,.218)
  for (let i = 0; i < 4; i++) place(0,0,0,i*tau/4,0,() => {
    box(ochre,0,2.282,.712,.432,.193,.009,.021)
    box(dark,0,2.286,.717,.42,.178,.007,.017)
    plate(pale,.721,ring(.203,.082,.014).map(([a,b]) => [a,2.286+b]))
    const sign = [[-.151,-.04],[-.149,.01],[-.107,.04],[-.056,.05],[0,.053],
      [.056,.05],[.107,.04],[.149,.01],[.151,-.04],[.079,-.041],[.069,-.012],
      [.073,.005],[.032,.012],[-.032,.012],[-.073,.005],[-.069,-.012],[-.079,-.041]]
    const shape = sign.map(([x,y]) => [x,2.28+y])
    for (const tri of THREE.ShapeUtils.triangulateShape(shape.map(p => new THREE.Vector2(...p)),[])) {
      plate(black,.7217,tri.map(k => shape[k]))
    }
    for (const s of [-1,1]) rect(dark,s*.182,2.286,.722,.007,.007)
    scars(-.645,2.374,.712,1.29,.018,14)
    scars(-.645,2.191,.712,1.29,.018,7,.009)
    box(yellow,.604,1.111,.604,.097,2.04,.097)
    box(trim,.639,1.127,.641,.036,2.004,.036)
    box(ochre,.58,1.11,.656,.015,2.021,.009)
    box(dark,.604,.157,.604,.128,.133,.128)
    box(memory ? ochre : rust,.604,.231,.604,.112,.019,.112)
    box(ochre,.604,2.078,.604,.112,.094,.112)
    rect(metal,.603,.163,.669,.017,.017)
    scars(.63,.285,.66,.019,1.75,13)
    scars(-.639,.295,.653,.057,1.74,9)
    if (!i) {
      box(metal,0,.104,.605,1.103,.014,.081)
      for (const s of [-1,1]) box(dark,s*.54,1.115,.595,.014,2.024,.032)
      return
    }
    box(ochre,0,.292,.602,1.126,.382,.043)
    box(yellow,0,.314,.604,1.083,.309,.051)
    box(ochre,0,.154,.575,1.114,.065,.022)
    box(dark,0,.423,.579,1.108,.014,.016)
    box(trim,0,.436,.575,1.107,.009,.021)
    place(0,0,0,Math.PI,0,() => {
      scars(-.49,.372,-.578,.98,.04,16)
      scars(-.51,.195,-.578,1.02,.034,23,.028)
      for (const s of [-1,1]) {
        rect(dark,s*.514,.39,-.576,.016,.016)
        rect(metal,s*.514,.391,-.575,.009,.009)
      }
    })
    for (let j = -5; j <= 5; j++) {
      box(ochre,j*.089,.313,.631,.029,.245,.007,.009)
      rect(trim,j*.089+.015,.312,.635,.003,.219)
    }
    scars(-.491,.437,.636,.98,.018,16)
    for (const y of [.477,2.094]) {
      box(yellow,0,y,.604,1.127,.057,.101)
      box(black,0,y+(y<1?.03:-.03),.604,1.119,.015,.067)
    }
    const m = i===2 ? .326 : .019
    for (const s of [-1,1]) {
      if (i===2 || s>0) {
        box(ochre,s*m,1.288,.605,.038,1.575,.069)
        box(trim,s*m,1.288,.642,.02,1.569,.013)
        scars(s*m-.007,.635,.65,.014,1.19,6)
      }
      box(rubber,s*.548,1.279,.604,.022,1.613,.058)
      if (memory) {
        const a = s*(.55+m)*.5, w = .55-m
        box(0x284451,a,1.286,.606,w,1.571,.011)
        for (const z of [.599,.613]) {
          plate(0x345360,z,[[a-w*.49,1.53],[a+w*.49,1.76],[a+w*.49,2.064],[a-w*.49,2.064]])
          plate(0x3f5b65,z,[[a-w*.49,1.44],[a+w*.49,1.67],[a+w*.49,1.699],[a-w*.49,1.469]])
        }
      }
    }
    if (i!==2) {
      box(yellow,0,.979,.603,1.119,.049,.086)
      rect(trim,0,.995,.648,1.11,.008)
      scars(-.507,.991,.649,1.014,.005,8,.029)
    }
  })
  box(dark,0,1.292,-.602,.638,1.61,.055)
  box(memory ? 0xbac2b7 : 0x707b72,0,1.292,-.566,.614,1.596,.028)
  box(dark,-.02,.798,-.543,.037,.61,.02)
  box(metal,-.02,.798,-.53,.025,.61,.009)
  for (const y of [.573,.97]) box(dark,-.019,y,-.53,.067,.015,.024)
  scars(-.256,1.056,-.551,.467,.042,13,.186)
  scars(-.264,.588,-.551,.535,.135,14,.056)
  box(ochre,0,1.285,-.636,.591,1.511,.021)
  place(0,0,0,Math.PI,0,() => {
    for (const y of [.633,1.944]) {
      for (let j = 0; j < 5; j++) {
        rect(patina,0,y+j*.016,.647,.385,.009)
        rect(trim,0,y+j*.016+.005,.648,.385,.003)
      }
    }
    scars(-.26,1.963,.649,.52,.041,15)
    scars(-.26,.588,.649,.52,.121,16)
  })
  box(memory ? 0x788785 : 0x474d47,-.034,1.402,-.552,.523,.72,.017)
  box(dark,-.04,1.418,-.509,.481,.669,.092,.038)
  box(enamel,-.04,1.418,-.412,.472,.653,.179,.038)
  box(black,-.04,1.412,-.324,.456,.606,.016,.03)
  box(enamel,-.04,1.416,-.307,.447,.602,.035,.031)
  box(metal,.048,1.528,-.286,.231,.319,.014,.014)
  box(rubber,.047,1.586,-.275,.201,.083,.014,.008)
  rect(memory ? 0x8da375 : 0x455951,.047,1.59,-.267,.176,.05)
  rect(pale,.038,1.656,-.277,.142,.024)
  for (let i=0;i<4;i++) rect(dark,-.023+i*.025,1.656,-.276,.016,.007)
  box(rubber,.046,1.457,-.274,.147,.169,.015,.009)
  const digits = ['bc','abged','abgcd','fgbc','afgcd','afgecd','abc','abcdefg','abfgcd','ge','abcdef','gf']
  const strokes = [[0,1,1],[1,.5,0],[1,-.5,0],[0,-1,1],[-1,-.5,0],[-1,.5,0],[0,0,1]]
  digits.forEach((glyph,i) => {
    const x = .046 + (i%3-1)*.045, y = 1.515-Math.floor(i/3)*.038
    box(i===9 ? 0xa45139 : i===11 ? enamel : metal,x,y,-.26,.038,.031,.015,.004)
    for (const letter of glyph) {
      const [dx,dy,h] = strokes[letter.charCodeAt(0)-97]
      rect(black,x+dx*.005,y+dy*.009,-.2517,h?.011:.002,h?.002:.01)
    }
  })
  box(black,.055,1.319,-.278,.179,.05,.033,.007)
  box(metal,.055,1.323,-.258,.163,.031,.012,.004)
  rect(black,.055,1.325,-.251,.119,.008)
  rect(ochre,.055,1.309,-.251,.073,.003)
  box(dark,-.037,1.2,-.287,.376,.122,.014,.012)
  box(enamel,-.037,1.2,-.278,.36,.11,.011,.01)
  disk(metal,-.175,1.197,-.264,.021,.015)
  rect(black,-.175,1.197,-.263,.004,.021)
  box(metal,.044,1.205,-.273,.132,.086,.023,.005)
  rect(black,.044,1.204,-.26,.117,.069)
  box(dark,.044,1.213,-.254,.101,.044,.014)
  rect(metal,.044,1.193,-.246,.097,.005)
  rect(dark,-.157,1.475,-.288,.154,.409)
  box(black,-.157,1.479,-.284,.128,.366,.028,.041)
  box(rubber,-.157,1.575,-.25,.116,.044,.069,.012)
  for (const s of [-1,1]) {
    box(metal,-.157+s*.042,1.578,-.213,.019,.048,.081)
    box(dark,-.157+s*.042,1.6,-.181,.02,.041,.029)
    for (const y of [1.144,1.683]) disk(metal,-.041+s*.191,y,-.283,.006,.009)
  }
  for (let j=0;j<5;j++) rect(dark,-.157,1.346+j*.011,-.269,.048,.005)
  scars(-.228,1.692,-.287,.128,.009,7)
  scars(-.148,1.15,-.271,.189,.019,7,.006)
  box(dark,.45,.984,-.555,.04,.302,.034)
  for (const y of [.854,1.078]) {
    box(ochre,.45,y,-.554,.228,.041,.037)
    disk(metal,.449,y,-.527,.009,.01)
  }
  box(dark,.407,1.103,-.446,.28,.048,.41,.014)
  box(metal,.407,1.131,-.446,.285,.014,.409)
  box(ochre,.405,1.111,-.235,.276,.035,.019)
  tube(dark,[[.45,.854,-.545],[.45,1.092,-.295]],.018,6,v(1,0,0))
  if (memory) {
    box(pale,.403,1.165,-.401,.219,.054,.276)
    box(yellow,.403,1.195,-.401,.225,.006,.282)
    box(ochre,.292,1.167,-.401,.009,.062,.283)
    rect(metal,.403,1.164,-.262,.212,.002)
  }
  box(dark,0,1.91,-.55,.435,.23,.019)
  box(metal,0,1.91,-.536,.42,.222,.012)
  rect(pale,0,1.91,-.529,.391,.185)
  rect(enamel,0,1.981,-.528,.371,.026)
  for (let col=0;col<3;col++) for (let i=0;i<9;i++) {
    const w = .053+rnd()*.046
    rect(i===0 ? rust : dark,-.178+col*.126+w/2,1.948-i*.014,-.528,w,i===0?.006:.003)
  }
  scars(-.17,1.985,-.527,.34,.018,6)
  const cable = [[-.205,1.12,-.359],[-.205,1.082,-.359]]
  tube(black,cable,[.022,.013])
  const loops = memory ? 22 : 15
  const origin = memory ? [-.157,1.475,-.153] : [-.269,.588,-.147]
  const angle = memory ? 0 : .139
  for (let j=0;j<=loops*7;j++) {
    const t = j/(loops*7), a = t*loops*tau
    const mid = memory ? [-.205+.048*t,1.065-.346*Math.sin(Math.PI*t)+t*.175,-.359+.206*t]
      : [-.205-.092*t,1.065-.251*t,-.359+.212*t]
    const pitch = memory ? Math.atan2(.175-.346*Math.PI*Math.cos(Math.PI*t),.21) : -.844
    cable.push([mid[0]+.015*Math.cos(a),mid[1]+.015*Math.cos(pitch)*Math.sin(a),mid[2]-.015*Math.sin(pitch)*Math.sin(a)])
  }
  cable.push([origin[0]-.178*Math.sin(angle),origin[1]+(memory?-.178:.178)*Math.cos(angle),origin[2]])
  tube(memory ? black : 0x373733,cable,.0059,5,v(1,0,0))
  place(...origin,0,memory ? 0 : Math.PI+angle,() => place(0,0,0,memory ? 0 : -2.31,0,() => {
    tube(rubber,[[0,-.18,0],[0,-.145,0],[0,-.093,.014],[0,-.055,.02],
      [0,.067,.02],[0,.11,.011],[0,.145,0],[0,.169,0]],[.019,.038,.026,.023,.023,.028,.038,.022],10)
    for (const s of [-1,1]) {
      const y = s*.142
      tube(black,[[0,y,.027],[0,y,.008],[0,y,-.028],[0,y,-.043]], [.028,.046,.05,.046],12,v(0,1,0))
      disk(dark,0,y,-.042,.044,.006,12)
      disk(rubber,0,y,-.047,.04,.005,12)
      for (let j=0;j<7;j++) {
        const a = j*tau/7
        rect(black,.022*Math.sin(a),y+.022*Math.cos(a),-.053,.007,.007)
      }
    }
  }))
  for (let j=0;j<3;j++) box(dark,0,.1115,.585+j*.019,1.044,.001,.005)
  if (!memory) {
    for (let i=0;i<53;i++) {
      const x = (rnd()-.5)*1.081, z = (rnd()-.5)*1.042
      const w = .007+rnd()**2*.069
      const c = [0x504c40,0x726554,0x736e5e,0x524e46,0x898574][i%5]
      const edge = ring(w,w*.47,0).map(([a,b])=>[x+a,.096,z-b])
      const peak = [x+.31*w,.104+w*rnd()*.51,z-w*.126]
      for (let j=0;j<4;j++) face(c,[edge[j],edge[(j+1)%4],peak],.72+.28*rnd())
    }
    for (let i=0;i<3;i++) place(0,0,0,(i+1)*tau/4,0,() => {
      for (let j=0;j<11;j++) {
        const x = j*.1-.55
        face(0x605a49,[[x,.097,.38+rnd()*.14],[x+.12,.097,.31+rnd()*.18],
          [x+.127,.122+rnd()*.087,.58],[x,.16+rnd()*.051,.58]],.63+.42*rnd())
      }
    })
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute(points,3))
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors,3))
  geo.computeVertexNormals()
  const mat = new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide})
  group.add(new THREE.Mesh(geo,mat))
  return group
}
