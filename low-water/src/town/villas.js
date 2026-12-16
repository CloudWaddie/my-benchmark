import * as THREE from 'three'

export function build(memory = false, variant = 0) {
  const group = new THREE.Group()
  const pos = [], rgb = []
  let seed = 17311 + variant * 2011
  const random = () => ((seed = Math.imul(seed, 1664525) + 1013904223 | 0) >>> 0) / 4294967296
  const tint = (c, f) => new THREE.Color(c).multiplyScalar(f)
  const age = (now, then) => memory ? then : now
  const lodge = variant === 0, pension = variant === 1, farm = variant === 2
  const X = [4.28, 3.43, 4.46][variant], Z = [3.35, 3.53, 3.66][variant]
  const H = [5.54, 8.67, 5.02][variant], pitch = [.62, .65, .81][variant]
  const apex = H + pitch * (farm ? Z : X)
  const plaster = age([0x8c8b7f, 0x827d73, 0x9c9b8d][variant], [0xe3d7b8, 0xd7a885, 0xe4dfc7][variant])
  const stone = age(0x5c615d, 0x91877b), pale = age(0xaca99b, 0xf1e4c8)
  const timber = age(0x484641, 0x764831), shadow = age(0x272b2b, 0x482e21)
  const trim = age(0x727068, 0xb1784d), ink = age(0x101a1e, 0x263135)
  const metal = age(0x4f3831, 0x28383a), paint = age(farm ? 0x3f5552 : 0x484642, farm ? 0x31695e : 0x903f2c)
  const tile = age([0x474e52, 0x384447, 0x644c45][variant], [0x5d6364, 0x475355, 0xad5739][variant])
  let pt
  function plane(x, y, z, dx = 1, dz = 0, rise = 1, run = 0) {
    pt = (u, v, w = 0) => {
      const d = w * rise - v * run
      return [x + u * dx - d * dz, y + v * rise + w * run, z + u * dz + d * dx]
    }
  }
  function face(c, a, b, d, e) {
    const {r, g, b: blue} = new THREE.Color(c)
    for (const v of e ? [a,b,d,a,d,e] : [a,b,d]) {
      pos.push(...pt(...v))
      rgb.push(r, g, blue)
    }
  }
  function panel(c,x,y,w,h,z) {
    face(c,[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z])
  }
  function block(c,x,y,w,h,z,d,back = false) {
    const l = x-w/2, r = x+w/2, t = y+h, f = z+d
    panel(c,x,y,w,h,f)
    if (back) panel(c,x,y,-w,h,z)
    for (const [u,v] of [[l,z],[r,f]]) {
      const k = v === z ? f : z
      face(tint(c,.8),[u,y,v],[u,y,k],[u,t,k],[u,t,v])
    }
    face(tint(c,.55),[l,y,z],[r,y,z],[r,y,f],[l,y,f])
    face(tint(c,1.14),[l,t,f],[r,t,f],[r,t,z],[l,t,z])
  }
  function stroke(c,x,y,u,v,w,z) {
    const k = .5*w/Math.hypot(u-x,v-y), a = (v-y)*k, b = (x-u)*k
    face(c,[x+a,y+b,z],[u+a,v+b,z],[u-a,v-b,z],[x-a,y-b,z])
  }
  function windowBay(x,y,main,balcony = false,shutters = false) {
    const w = pension ? 1.06 : .99, h = balcony ? 2.02 : pension ? 1.62 : 1.32
    const frame = lodge && y > 3 ? trim : pale
    const glass = age(0x29363a, random() < .35 ? 0xeab876 : 0x50636b)
    const broken = !memory && random() < .7
    block(frame,x,y-.09,w+.24,h+.2,-.01,.068)
    panel(shadow,x,y,w,h,.062)
    panel(broken ? ink : glass,x,y+.052,w-.115,h-.115,.066)
    if (broken) {
      for (let s of [-1,1]) {
        if (random()<.31) continue
        const u = x+s*(w/2-.06)
        face(tint(glass,1.4),[u,y+h-.063,.069],[u,y+h*(.19+random()*.72),.069],[x+s*random()*.31,y+h-.063,.069])
      }
    } else {
      panel(tint(glass,.53),x,y+.06,w-.13,h*.55,.07)
    }
    if (!broken || random() > .36) panel(trim,x,y+h*.655,w,.049,.078)
    if (!broken || random() > .27) panel(trim,x,y,.052,h,.081)
    if (main) block(stone,x,y-.115,w+.38,.112,.006,.19)
    else if (pension) panel(stone,x,y-.115,w+.38,.112,.095)
    if (pension && main) {
      block(pale,x,y+h+.1,w+.42,.105,0,.15)
      panel(stone,x,y+h+.071,w+.29,.03,.082)
    }
    if (shutters) for (let s of [-1,1]) {
      if (!memory && random() < .21) continue
      const u = x+s*(w*.75+.096), v = y+age(-random()*.16,0)
      block(paint,u,v,w*.47,h,.008,.086)
      panel(tint(paint,.7),u,v+.1,w*.33,h-.2,.098)
      for (let j of [.14,.8]) panel(metal,u,v+h*j,w*.46,.053,.103)
    }
    if (!memory && (!lodge || y<2.9)) {
      const a = x+(random()-.5)*w
      for (let i=0;i<3;i++) {
        const b = a+i*.078, d = y-.23-random()*.5
        face(tint(plaster,.42+i*.1),[b-.072,y-.09,.011],[b-.022,d,.011],[b+.014,d+.045,.011],[b+.02,y-.09,.011])
      }
      if (broken && y<2.5 && main) {
        const h1 = lodge ? .28 : pension ? .83 : .51
        stroke(timber,x-.632,y+h1,x+.628,y+.63,.145,.115)
        stroke(shadow,x-.632,y+h1-.072,x+.628,y+.558,.024,.117)
        if (farm) stroke(trim,x-.65,y+.106,x+.61,y+.87,.124,.121)
      }
    }
  }
  function entrance(x) {
    block(stone,x,.12,1.56,2.34,0,.135)
    panel(ink,x,.14,1.27,2.21,.14)
    panel(paint,x,.15,1.12,2.07,.15)
    for (const s of [-.25,.25]) {
      panel(shadow,x+s,.35,.397,.6,.155)
      panel(tint(paint,.86),x+s,.39,.326,.52,.16)
      panel(ink,x+s,1.09,.395,.99,.156)
      panel(trim,x+s,1.72,.4,.052,.168)
    }
    block(trim,x+.42,.95,.13,.047,.157,.084)
    block(pale,x,2.46,1.74,.134,0,.22)
    block(stone,x,-.04,1.86,.15,0,.64)
    block(tint(stone,.81),x,.11,1.6,.10,0,.39)
    block(age(0x674439,0xa3311d),x+1.018,1.14,.37,.36,0,.144)
    panel(ink,x+1.018,1.397,.275,.036,.15)
    panel(pale,x+1.018,1.26,.138,.052,.15)
  }
  function balcony(y,w,d) {
    const rail = pension ? metal : timber
    block(shadow,0,y-.19,w,.19,0,d)
    block(pension ? stone : trim,0,y-.135,w+.05,.13,d-.034,.06)
    block(rail,0,y+.87,w,.075,d-.066,.075,true)
    block(rail,0,y+.09,w,.07,d-.069,.066,true)
    for (const s of [-1,1]) {
      block(rail,s*(w/2-.047),y,.09,.89,d-.088,.09,true)
      block(rail,s*(w/2-.047),y+.87,.073,.075,0,d-.066)
      for (const k of [.24,.49,.74]) block(rail,s*(w/2-.047),y,.043,.87,d*k,.042,true)
      for (const k of [.18,.42]) {
        const u = s*w*k
        face(rail,[u,y-.19,.013],[u,y-.73,.013],[u,y-.19,d*.86])
      }
    }
    const n = Math.floor(w/(pension ? .265 : .194))
    for (let j = 1; j < n; j++) {
      const x = (j/n-.5)*w
      if (!memory && (j === 3 || random() < .14)) continue
      if (pension) {
        panel(rail,x,y+.13,.035,.76,d-.04)
        for (let s of [-1,1]) stroke(rail,x,y+.48,x+s*w/n*.5,y+.74,.027,d-.03)
      } else {
        const c = tint(timber,.65+random()*.65)
        panel(c,x,y+.02,.145,.59,d-.021)
        panel(c,x,y+.61,.074,.28,d-.021)
        panel(c,x,y+.75,.144,.13,d-.018)
      }
    }
    if (memory) {
      block(paint,-1.15,y+.62,1.24,.21,d-.16,.235,true)
      for (let j = 0; j < 12; j++) {
        const x = -1.67+j*.095
        panel(0x414e2e,x,y+.83,.118,.08+random()*.13,d+.044)
        panel(0xc54330,x,y+.86+random()*.08,.069,.067,d+.05+j*.0005)
      }
    }
  }
  function barnDoor(x,y,w,h) {
    block(shadow,x,y,w+.25,h+.13,0,.118)
    for (let j=0; j<12; j++) {
      const a = x-w/2+(j+.5)*w/12, b = age(random()*.135,0)
      if (!memory && j===9) continue
      panel(tint(timber,.7+random()*.48),a,y+b,w/12-.014,h-b,.127)
    }
    for (let s of [-1,1]) {
      stroke(trim,x+s*.07,y+.17,x+s*w*.46,y+h-.19,.109,.135)
      for (let v of [y+.12,y+h-.22]) panel(timber,x+s*w*.25,v,w*.49,.137,.14)
    }
    block(trim,x,y+h+.13,w+.44,.133,0,.24)
  }
  for (let side=0; side<4; side++) {
    const end = side%2, front = !side
    const w = end ? Z : X, gable = farm ? end : !end && lodge
    plane([0,X,0,-X][side],0,[Z,0,-Z,0][side],[1,0,-1,0][side],[0,-1,0,1][side])
    panel(plaster,0,-.09,2*w,H+.09,0)
    if (gable) face(lodge ? shadow : plaster,[-w,H,0],[w,H,0],[0,apex,0])
    if (lodge) {
      panel(shadow,0,2.88,2*w,H-2.88,.004)
      const n = Math.ceil(w*6.5)
      for (let j=0; j<n; j++) {
        const l = w*(2*j/n-1), r = l+2*w/n-.015
        const top = u => gable ? apex-Math.abs(u)*pitch : H
        const b = 2.92+age(random()*.12,0)
        face(tint(timber,.75+random()*.42),[l,b,.014],[r,b,.014],[r,top(r),.014],[l,top(l),.014])
      }
      block(timber,0,2.82,2*w+.04,.17,0,.12)
    }
    block(stone,0,-.08,w*2,.63,0,.04)
    block(tint(stone,1.32),0,.55,w*2,.072,0,.064)
    if (!memory) {
      for (let j=0; j<18; j++) {
        const a = w*(j/9-1), b = a+w/9
        const c = tint(stone,.72+random()*.49)
        const y = random()*.28+.64, d = .08+random()*.42
        face(c,[a,.62,.003],[b,.62,.003],[b,y,.003],[a,y+d*.25,.003])
        face(c,[a,y+d*.25,.003],[b,y,.003],[a+w*.035,y+d,.003])
        const z = .044+random()*.002
        face(tint(stone,.61+random()*.71),[a,.26,z],[b-.012,.26,z],[b-.021,.534,z],[a,.51,z])
        const t = lodge ? 2.82 : H
        face(tint(plaster,.58+random()*.25),[a,t,.005],[b,t,.005],[b,t-.125,.005],[a,t-.05-d,.005])
      }
      for (let j=0; j<4; j++) {
        const x = (random()-.5)*(2*w-.54), y = .69+random()*1.44
        stroke(stone,x,y,x+.115,y+.273,.022,.008)
        stroke(stone,x+.115,y+.273,x-.039,y+.46,.017,.008)
      }
    }
    if (pension) {
      for (const y of [2.93,5.8,8.55]) block(pale,0,y,2*w+.126,.135,0,.078)
      for (const s of [-1,1]) {
        panel(tint(pale,.93),s*(w-.19),.63,.37,H-.63,.016)
        for (let j=0; j<7; j++) panel(stone,s*(w-.186),.79+j*1.16,.366,.04,.019)
      }
    }
    if (front) {
      entrance(farm ? -1.26 : 0)
      if (farm) {
        barnDoor(2.09,.04,3.47,3.53)
        windowBay(-3.25,.97,true,false,true)
        for (const x of [-3.18,-.77]) windowBay(x,3.02,true,false,true)
      } else {
        const space = pension ? 2.08 : 2.68
        for (const x of [-space,space]) windowBay(x,.94,true,false,lodge)
        for (const y of pension ? [3.12,6.01] : [3.07]) {
          for (const x of [-space,0,space]) windowBay(x,y+(x ? .55 : 0),true,!x)
          balcony(y-.017,pension ? 3.09 : 7.26,pension ? .87 : 1.03)
        }
      }
    } else {
      for (let floor=0;floor<(pension?3:2);floor++) {
        const spacing = w*.51
        for (const x of [-spacing,spacing]) windowBay(x,.95+floor*(pension?2.82:farm?2.12:2.62),false,false,farm && floor===0)
      }
    }
    if (gable) {
      if (farm && side === 1) barnDoor(0,H+.13,1.66,1.62)
      else {
        for (const s of [-1,1]) {
          panel(ink,s*.46,H+.26,.48,.88,.028)
          panel(trim,s*.46,H+.24,.59,.064,.032)
        }
      }
    }
    if (side===0 || side===2) {
      const lo = age(.72+random()*1.22,.15)
      block(metal,w-.192,lo,.096,H-lo-.27,.095,.106,true)
      for (const y of [2.17,H-1.14]) block(stone,w-.192,y,.132,.055,.01,.21)
    }
  }
  function roof(side,span,depth,hip) {
    const len = Math.hypot(1,pitch), size = depth*len
    const h = apex-depth*pitch, u = [1,0,-1,0][side], v = [0,-1,0,1][side]
    const r = [Z,X,Z,X][side]+(pension ? .35 : farm ? .52 : .63)
    plane(-v*r,h,u*r,u,v,pitch/len,1/len)
    const edge = y => span-(hip ? y/len : 0)
    const sheet = (c,a,b,z) => face(c,[-edge(a),a,z],[edge(a),a,z],[edge(b),b,z],edge(b)>.001 ? [-edge(b),b,z] : null)
    sheet(shadow,0,size,0)
    const rows = Math.floor(size/.415)
    const hole = !memory && !hip && (side===1 || side===0)
    for (let j=0;j<rows;j++) {
      const a=j*size/rows,b=(j+1)*size/rows
      const c = tint(tile,.84+random()*.26)
      if (hole && j>=3 && j<=7) {
        const x = -.92-random()*.67, k = .02+random()*.64
        face(c,[-span,a,.08],[x,a,.08],[x,b,.08],[-span,b,.08])
        face(c,[k,a,.08],[span,a,.08],[span,b,.08],[k,b,.08])
      } else sheet(c,a,b,.08)
      for (let i=0;i<3;i++) {
        const x = (random()-.5)*(2*edge(b)-.46)
        if ((hole && x>-1.84 && x<.91 && j>=3 && j<=7) || edge(b)<.25) continue
        panel(tint(tile,.58+random()*.82),x,a,.213,b-a,.086+i*.002)
      }
    }
    if (hole) for (let x of [-1.14,-.6,-.06,.48]) block(timber,x,1,.081,2.58,.008,.049)
    block(timber,0,-.047,2*span,.15,-.119,.204,true)
    if (hip) {
      for (const s of [-1,1]) stroke(tile,s*span,0,s*edge(size),size,.156,.094)
    } else {
      for (let s of [-1,1]) block(trim,s*span,0,.119,size,-.165,.26,true)
      for (let j=-4;j<5;j++) block(shadow,j*span/4.57,.108,.121,.84,-.176,.194,true)
    }
  }
  if (pension) {
    for (let i=0;i<4;i++) roof(i,i%2 ? Z+.35 : X+.35,X+.35,true)
  } else if (farm) {
    for (let i of [0,2]) roof(i,X+.395,Z+.52,false)
  } else {
    for (let i of [1,3]) roof(i,Z+.94,X+.63,false)
  }
  plane(0,0,0)
  if (!pension) block(tile,0,apex-.014,farm ? 9.78 : .246,.134,farm ? -.119 : -4.31,farm ? .238 : 8.62,true)
  else block(tile,0,apex-.056,.186,.179,-.18,.36,true)
  if (farm) {
    const cx = 2.25, z = 2.71, base = apex-pitch*z, eave = base+1.22
    plane(cx,base,z)
    panel(timber,0,0,1.72,1.22,.01)
    face(timber,[-.86,1.22,.01],[.86,1.22,.01],[0,1.89,.01])
    for (const s of [-1,1]) {
      face(shadow,[s*.86,0,0],[s*.86,1.22,0],[s*.86,1.22,-1.58])
      panel(ink,s*.28,.217,.505,.846,.019)
      panel(age(0x283438,0x657173),s*.28,.79,.49,.26,.024)
      panel(trim,s*.28,.742,.536,.04,.027)
    }
    block(trim,0,.143,1.27,.071,0,.154)
    for (const s of [-1,1]) {
      plane(cx+s,eave-.109,z-.99,0,-s,.615,.788)
      block(tile,0,0,2.55,1.27,-.05,.13,true)
      block(trim,-s*1.26,-.023,.087,1.31,-.096,.18,true)
    }
    plane(0,0,0)
  }
  const x = lodge ? -2.58 : pension ? 1.41 : 2.52, z = farm ? -1.44 : -.93
  const top = apex+(pension ? .42 : farm ? .47 : .798)
  block(stone,x,H-.24,.69,top-H+.24,z,.61,true)
  block(tint(stone,.68),x,top-.21,.784,.086,z-.05,.71,true)
  block(pale,x,top,.846,.13,z-.097,.804,true)
  for (const s of [-1,1]) block(metal,x+s*.172,top+.13,.23,.36,z+.145,.26,true)
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(pos,3))
  geometry.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3))
  geometry.computeVertexNormals()
  group.add(new THREE.Mesh(geometry,new THREE.MeshLambertMaterial({ vertexColors:true, side:THREE.DoubleSide })))
  return group
}
