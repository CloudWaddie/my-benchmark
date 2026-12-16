import * as THREE from 'three'

export function build(memory = false) {
  const group = new THREE.Group(), points = [], colors = []
  let seed = 396
  function rand() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
  const m = memory, pi = Math.PI, {cos, sin} = Math
  const plaster = m ? 0xe4cca1 : 0xa09986, lime = m ? 0xf1dba9 : 0xb3a995
  const stone = m ? 0xaea18a : 0x76756a, timber = m ? 0x653c2b : 0x433c36
  const dark = m ? 0x422d24 : 0x302f2d, pine = m ? 0x976146 : 0x625449
  const shutter = m ? 0x44635a : 0x495753, iron = m ? 0x363337 : 0x493a30
  const rust = m ? 0x765032 : 0x865037, brass = m ? 0xf6ba56 : 0xa56f42
  const glass = m ? 0x384b50 : 0x223138, ink = 0x161c1f
  const wine = m ? 0x973137 : 0x683839, canvas = m ? 0xf0d9ae : 0x9d8b76
  const tint = (c, k) => new THREE.Color(c).multiplyScalar(k)
  let X = 0, Z = 0, C = 1, S = 0
  function face(x=0,z=0,a=0) { X=x; Z=z; C=cos(a); S=sin(a) }
  function tri(c, ...v) {
    const {r,g,b} = typeof c === 'number' ? new THREE.Color(c) : c
    for (let [x,y,z] of v) {
      points.push(X+x*C+z*S,y,Z+z*C-x*S)
      colors.push(r,g,b)
    }
  }
  function q(c,a,b,d,e) { tri(c,a,b,d); tri(c,a,d,e) }
  function panel(c,x,y,z,w,h) {
    q(c,[x-w/2,y-h/2,z],[x+w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y+h/2,z])
  }
  function box(c,x,y,z,w,h,d,closed=false) {
    let a=x-w/2,b=x+w/2,i=y-h/2,j=y+h/2,u=z-d/2,v=z+d/2
    panel(c,x,y,v,w,h)
    q(tint(c,.88),[a,i,u],[a,i,v],[a,j,v],[a,j,u])
    q(c,[b,i,v],[b,i,u],[b,j,u],[b,j,v])
    q(tint(c,1.08),[a,j,v],[b,j,v],[b,j,u],[a,j,u])
    q(tint(c,.65),[a,i,u],[b,i,u],[b,i,v],[a,i,v])
    if(closed) q(c,[a,i,u],[a,j,u],[b,j,u],[b,i,u])
  }
  function rod(c,r,a,b,n=4) {
    const axis = new THREE.Vector3(...b).sub(new THREE.Vector3(...a)).normalize()
    const u = new THREE.Vector3(0,1,0)
    if(Math.abs(axis.y)>.96) u.set(1,0,0)
    u.cross(axis).normalize().multiplyScalar(r)
    const v = new THREE.Vector3().crossVectors(axis,u)
    const p = (o,i) => o.map((x,j)=>x+u.getComponent(j)*cos(i*2*pi/n)+v.getComponent(j)*sin(i*2*pi/n))
    for(let i=0;i<n;i++) q(c,p(a,i),p(a,i+1),p(b,i+1),p(b,i))
  }
  function path(c,r,v,n=4) {
    for(let i=1;i<v.length;i++) rod(c,r,v[i-1],v[i],n)
  }
  function oval(c,x,y,z,w,h,d,n=8) {
    const p = i=>[x+w*cos(i*2*pi/n),y+h*sin(i*2*pi/n),z]
    for(let i=0;i<n;i++) {
      tri(c,p(i),p(i+1),[x,y,z+d])
      if(d) tri(tint(c,.82),p(i+1),p(i),[x,y,z-d])
    }
  }
  function scar(c,x,y,z,w,h) {
    const p=[x,y,z], a=[x-w*.36,y+h*.09,z], b=[x+w*.65,y+h*.03,z]
    tri(c,a,[x-w*.21,y-h*.79,z],p)
    tri(c,a,p,b)
    tri(c,b,p,[x+w*.19,y-h,z])
  }

  box(plaster,0,3.15,.33,8.88,6.3,8.34,true)
  for(let s of [-1,1]) {
    const z=s===1?4.5:-3.84
    tri(plaster,[-s*4.44,6.3,z],[s*4.44,6.3,z],[0,9.62,z])
    const tile = m?0xb3573c:0x734b40
    const p = (t,z,lift=0)=>[s*t,9.68-.747*t+lift,z]
    q(dark,p(0,-4.44),p(4.98,-4.44),p(4.98,5.06),p(0,5.06))
    for(let i=0;i<16;i++) {
      const a=i*.31, b=a+.309
      for(let j=0;j<9;j++) {
        const z=-4.44+j*1.055
        if(!m && ((j-5)**2+(i-9)**2*.38<3.5 || rand()<.055)) continue
        q(tint(tile,.71+rand()*.5),p(a,z,.06),p(b,z,.102),p(b,z+1.052,.102),p(a,z+1.052,.06))
      }
      q(tint(tile,.56),p(b,-4.44,.102),p(b,-4.44,.04),p(b,5.055,.04),p(b,5.055,.102))
    }
    for(let i=0;i<14;i++) {
      const z=-4.29+i*.7
      rod(timber,.122,p(4.32,z,-.15),p(4.88,z,-.15))
      if(!m && i>5 && i<11) rod(pine,.053,p(1.3,z,.027),p(4.3,z,.027))
    }
    box(timber,s*4.91,5.893,.30,.16,.24,9.5,true)
    rod(iron,.085,[s*4.91,6.02,-4.45],[s*4.91,6.02,5.07],7)
  }
  rod(m?0xa64e36:0x674739,.16,[0,9.72,-4.43],[0,9.72,5.08],8)
  box(stone,2.36,8.88,-1.92,.84,2.78,.88,true)
  box(dark,2.36,10.23,-1.92,1.02,.15,1.06,true)
  box(timber,2.36,10.36,-1.92,.72,.13,.76,true)
  for(let i=0;i<12;i++) {
    const x=2.03+rand()*.66,y=8.5+rand()*1.6
    panel(rust,x,y,-1.477,.13,.072)
  }

  function pane(x,y,w,h,z,broken) {
    panel(glass,x,y,z,w,h)
    q(m?0x586765:0x2f4247,[x-w/2,y+h*.12,z+.004],[x+w/2,y-h*.17,z+.004],[x+w/2,y+h*.5,z+.004],[x-w/2,y+h*.5,z+.004])
    if(broken) {
      const scale=.5+rand()*.5, sx=rand()>.5?1:-1, sy=rand()>.5?1:-1
      const dx=(rand()-.5)*(1-scale),dy=(rand()-.5)*(1-scale)
      const p=(a,b)=>[x+(dx+sx*a*scale)*w,y+(dy+sy*b*scale)*h,z+.009]
      const center=p(-.06,.07), v=[p(-.48,.12+rand()*.29),p(-.15-rand()*.21,.04),p(-.32,-.1-rand()*.25),p(.15,-.21-rand()*.23),p(.1+rand()*.15,-.01+rand()*.08),p(.42,.17),p(.06,.15+rand()*.12),p(-.14,.45)]
      for(let i=0;i<v.length;i++) tri(ink,center,v[i],v[(i+1)%v.length])
      for(let k of [0,3,5,7]) {
        const a=v[k],b=v[(k+1)%8]
        tri(0x61716d,a,b,[b[0]+.019,b[1]-.009,b[2]])
        const ray=[x+w*sx*(k===0||k===7?-.5:.5),y+h*sy*(k===3?-.5:.5),a[2]]
        const bend=[a[0]*.46+ray[0]*.54+(rand()-.5)*.11,a[1]*.53+ray[1]*.47,a[2]]
        tri(0x778984,a,[a[0]+.013,a[1],a[2]],bend)
        tri(0x778984,bend,[bend[0]+.009,bend[1],bend[2]],ray)
      }
    }
  }
  function windowAt(x,y,shutters) {
    box(lime,x,y,.026,1.44,1.73,.07)
    panel(dark,x,y,.065,1.27,1.59)
    pane(x,y,1.1,1.45,.07,!m&&rand()<.54)
    box(timber,x,y,.112,.068,1.53,.085)
    box(timber,x,y+.14,.114,1.15,.062,.079)
    box(stone,x,y-.87,.112,1.55,.13,.31)
    if(shutters) for(const s of [-1,1]) {
      if(!m&&rand()<.13) continue
      const dx=x+s*.982
      box(shutter,dx,y,.123,.61,1.58,.105)
      for(let j=0;j<7;j++) panel(tint(shutter,.52+rand()*.45),dx,y-.59+j*.19,.18,.513,.132)
      for(let j of [-1,1]) panel(iron,dx-s*.13,y+j*.57,.186,.33,.048)
      if(!m) for(let j=0;j<5;j++) {
        const t=dx-.234+rand()*.46, a=y-.79+rand()*.42
        tri(tint(pine,.63+rand()*.47),[t,a,.185],[t+.063,a-.026,.185],[t+.017,a+rand()*.58,.185])
      }
    }
    if(m) {
      for(let s of [-1,1]) tri(canvas,[x+s*.53,y-.69,.08],[x+s*.53,y+.71,.08],[x+s*.2,y+.71,.08])
    }
  }
  for(let f=0;f<4;f++) {
    const gable=f%2===0, side=f===1?1:-1
    if(gable) face(0,f===0?4.5:-3.84,f*pi/2)
    else face(side*4.44,.33,side*pi/2)
    const w=gable?8.88:8.34
    box(stone,0,.39,.035,w+.03,.78,.083)
    box(timber,0,3.37,.092,w+.21,.2,.19)
    box(dark,0,3.22,.065,w+.13,.077,.14)
    box(timber,0,6.13,.08,w+.09,.23,.19)
    for(let i=0;i<3;i++) {
      for(let j=0;j<12;j++) {
        const x=(j-5.5)*w/12
        panel(tint(stone,.76+rand()*.58),x,.131+i*.26,.084,w/12-.019,.246)
        if(!m&&i===0) {
          const left=x-w/24, right=x+w/24
          q(tint(stone,.6),[left,0,.087],[right,0,.087],[right,.045+rand()*.095,.087],[left,.02+rand()*.125,.087])
          tri(tint(stone,.69),[left,.011,.089],[right,.03,.089],[x+.17,.075+rand()*.21,.089])
        }
      }
    }
    for(let s of [-1,1]) {
      for(let i=0;i<10;i++) box(tint(stone,1+rand()*.39),s*(w/2-.126),.16+i*.318,.053,i%2?.47:.33,.3,.112)
      box(timber,s*(w/2-.053),4.75,.077,.195,2.82,.175)
      if(gable) {
        rod(timber,.148,[0,9.53,.1],[s*4.41,6.23,.1])
        rod(pine,.151,[0,9.66,.49],[s*4.9,6.01,.49])
        rod(timber,.105,[s*1.61,6.21,.075],[s*1.61,8.36,.075])
        rod(timber,.088,[s*1.6,6.2,.074],[s*2.77,7.48,.074])
        rod(timber,.092,[s*1.49,6.18,.08],[s*1.49,3.38,.08])
        for(let z of [1.66,3.0]) box(dark,s*z,9.52-.747*z,.316,.17,.21,.53)
      } else {
        rod(timber,.102,[s*4,3.45,.084],[s*2.5,6.12,.084])
        path(iron,.07,[[.42,6,.476],[.42,5.62,.15],[.42,.48,.15],[.45,.25,.33]],6)
        for(let i=1;i<6;i+=2) box(rust,.42,i,.103,.2,.059,.284)
      }
    }
    if(gable) {
      box(timber,0,7.86,.066,.16,3.34,.156)
      box(timber,0,7.98,.078,4.24,.132,.184)
      box(timber,0,7.12,.107,1.46,1.56,.18)
      panel(ink,0,7.12,.201,1.23,1.36)
      for(let i=-2;i<=2;i++) if(m||i!==1) panel(tint(pine,.8+rand()*.5),i*.244,7.12,.207,.23,1.32)
      box(dark,0,6.44,.17,1.63,.115,.33)
      for(let y of [6.69,7.55]) panel(timber,0,y,.216,1.225,.093)
    }
    for(let i of gable?[-2.9,0,2.9]:[-1.65,1.8]) windowAt(i,4.73,true)
    if(f!==0) {
      for(let i of [-2.32,2.32]) windowAt(i,1.91,false)
      if(f===2) {
        box(timber,0,1.31,.055,1.7,2.62,.136)
        for(let i=-3;i<=3;i++) panel(tint(pine,.73+rand()*.45),i*.21,1.27,.129,.2,2.52)
        for(let i of [.35,2.15]) box(dark,0,i,.146,1.57,.1,.067)
        rod(timber,.075,[-.69,.38,.152],[.69,2.12,.152])
      }
    }
    if(!m) for(let j=0;j<36;j++) {
      const x=(rand()-.5)*(w-.5),y=rand()*5.1+.88
      scar(tint(plaster,.52+rand()*.42),x,y,.006+j*.00024,.12+rand()*.63,Math.min(rand()*.95+.1,y-.34))
    }
  }

  face(0,4.5)
  for(let s of [-1,1]) {
    const planter=s*2.9
    box(m?rust:timber,planter,3.977,.269,1.18,.19,.244)
    box(m?pine:dark,planter,4.07,.269,1.24,.049,.279)
    for(let i=0;i<13;i++){
      const a=planter+rand()*1.1-.55, b=a+(rand()-.5)*.21, c=4.15+rand()*.219
      const z=.226+rand()*.13
      tri(m?0x5c723c:0x857355,[a,4.071,z],[a+.028,4.071,z],[b,c,z])
      tri(m?0x47532e:0x62543c,[a,4.071,z],[a-.023,4.071,z],[a+(rand()-.5)*.28,4.15+rand()*.13,z+.06])
      if(m) oval(i%3?0xb14333:0xdd6348,b,c,z,.071,.055,.041,5)
    }
    let x=s*2.36
    box(dark,x,1.68,.093,2.94,2.94,.184)
    box(timber,x,1.65,.175,2.85,2.77,.075)
    panel(ink,x,1.605,.217,2.67,1.982)
    for(let i=-1;i<=1;i++) {
      const a=x+i*.875
      pane(a,1.585,.821,1.797,.221,!m&&(i!==s||rand()<.4))
      panel(tint(pine,.78),a,.411,.217,.778,.237)
      panel(dark,a,.411,.221,.679,.16)
      if(!m) {
        for(let k=0;k<6;k++) scar(0x505854,a-.373+.147*k,2.463,.242,.04+rand()*.12,.03+rand()*.37)
        for(let k=0;k<6;k++) {
          const t=a-.4+rand()*.76
          tri(0x667675,[t,.706,.25],[t+.108,.709,.25],[t+.064,.71+rand()*.13,.26])
        }
      } else {
        for(let j=0;j<2;j++) for(let k=-1;k<=1;k++) {
          if(rand()<.13) continue
          const b=a+k*.257+(rand()-.5)*.019, h=.805+j*.4
          oval(tint(0xc47530,.67+rand()*.53),b,h,.265,.106+rand()*.019,.073+rand()*.032,.057)
          for(let d of [-1,0,1]) tri(0xffcc75,[b+d*.053-.016,h+.012,.324],[b+d*.053+.012,h+.057,.324],[b+d*.053+.003,h+.009,.324])
        }
      }
    }
    for(let j of [-1,1]) box(timber,x+j*.438,1.565,.231,.053,1.92,.124)
    for(let j of [.692,1.101]) box(m?pine:0x474239,x,j,.252,2.68,.057,.176)
    box(stone,x,.608,.215,3.05,.116,.419)
    box(pine,x,2.531,.214,2.88,.136,.191)
    for(let i of [.872,3.804]) {
      box(timber,s*i,1.53,.175,.168,2.86,.229)
      for(let j of [.309,2.51]) box(pine,s*i,j,.2,.244,.174,.272)
      if(!m) for(let j=0;j<22;j++){
        const a=s*i+rand()*.129-.067, b=.46+rand()*1.83
        tri(tint(pine,.51+rand()*.7),[a,b,.294],[a+.015,b+.04,.294],[a+.013,b+rand()*.301,.294])
      }
    }
    const a=s*.378
    box(timber,a,1.307,.042,.754,2.335,.138)
    panel(dark,a,1.59,.115,.625,1.485)
    pane(a,1.593,.526,1.382,.12,false)
    box(pine,a,1.989,.125,.58,.045,.065)
    box(pine,a,.51,.124,.594,.531,.042)
    panel(timber,a,.51,.15,.501,.419)
    if(!m) for(let i=0;i<70;i++) {
      let u=a+(rand()-.5)*.49, y=.918+rand()*1.326
      const c=tint(0x667267,.32+rand()*.48)
      tri(c,[u,y,.132],[u+.007+rand()*.008,y,.132],[u+.001,Math.max(.907,y-rand()*.235),.132])
      if(i<24){
        const h=.26+rand()*.38
        tri(tint(pine,.45+rand()*.71),[u,h,.151],[u+.019,h,.151],[u+.013,h+.073,.151])
      }
    }
    const t=s*.118, metal=m?0xf9ca7b:0xada28b
    panel(iron,t,1.165,.13,.109,.495)
    path(metal,.027,[[t,.938,.136],[t,.965,.227],[t+s*.025,1.097,.252],[t,1.242,.241],[t,1.302,.159]],7)
    oval(metal,t,1.337,.181,.057,.092,.038,10)
    oval(m?0xbb813d:0x756957,t,1.345,.211,.041,.064,.009,10)
    oval(metal,t,.952,.213,.035,.049,.024)
  }
  box(dark,0,1.33,.029,1.615,2.66,.013)
  box(stone,0,.078,.313,1.968,.156,.67)
  box(timber,0,2.514,.171,1.8,.132,.244)
  box(dark,0,2.991,.188,7.84,.478,.186)
  for(let j of [2.78,3.185]) box(pine,0,j,.26,7.88,.048,.127)
  const letters = [
    [[0,0],[0,1],[.6,1],[.9,.8],[.7,.54],[0,.54],[.7,.54],[1,.25],[.73,0],[0,0]],
    [[0,0],[.5,1],[1,0],[.83,.35],[.17,.35]],
    [[1,.82],[.78,1],[.22,1],[0,.75],[0,.23],[.23,0],[.77,0],[1,.18]],
    [[0,0],[0,1],[0,.38],[1,1],[.31,.57],[1,0]],
    [[1,1],[0,1],[0,.51],[.77,.51],[0,.51],[0,0],[1,0]],
    [[0,0],[0,1],[.75,1],[1,.8],[.78,.5],[0,.5],[.56,.5],[1,0]],
    null, [[.15,1],[.85,1],[.5,1],[.5,0],[.15,0],[.85,0]]
  ]
  for(let i=0;i<8;i++) {
    const x=(i-3.5)*.393-.097
    let a
    for(let [u,v] of letters[i]||letters[4]) {
      const b=[x+u*.194,2.846+v*.269,.291]
      if(a) {
        const l=Math.hypot(b[0]-a[0],b[1]-a[1]), dx=.014*(a[1]-b[1])/l,dy=.014*(b[0]-a[0])/l
        const p=([x,y,z],s)=>[x+dx*s,y+dy*s,z]
        q(m?brass:canvas,p(a,-1),p(b,-1),p(b,1),p(a,1))
      }
      a=b
    }
    if(i===1) for(let t of [.042,.148]) panel(canvas,x+t,3.14,.292,.032,.031)
  }
  for(let s of [-1,1]) {
    const edge=s*3.83
    const grain=(x,y)=>[s*(1.84+x),2.962+y,.285]
    const gold=m?brass:0x94836a
    q(gold,grain(0,-.018),grain(.92,.054),grain(.92,.063),grain(0,.002))
    for(let i=0;i<7;i++) {
      const x=.255+i*.091, y=x*.081-.008
      for(let t of [-1,1]) {
        q(gold,grain(x,y),grain(x+.056,y+t*.012),grain(x+.139,y+t*.086),grain(x+.044,y+t*.052))
      }
    }
    path(iron,.033,[[edge,1.9,.24],[edge,2.236,1.657],[edge,2.65,.235]])
    rod(iron,.034,[edge,2.234,1.664],[s*.712,2.234,1.664])
    for(let i=0;i<11;i++) {
      const x=.673+i*.293, c=i%2?canvas:wine
      const ripped=!m&&(s===1?[0,1,4,8]:[4,5,6,9]).includes(i)
      const droop=u=>m?0:.069*sin((i+u)*1.28)*sin((i+u)*.286)
      const p=(u,v,h=0)=>[s*(x+.293*u),2.692-.454*v-.079*sin(v*pi)+h+droop(u)*v,.239+1.434*v]
      const end=ripped?.13+rand()*.52:1
      q(tint(c,.94),p(0,0),p(1,0),p(1,end*.5),p(0,end*.5))
      if(ripped) {
        tri(c,p(0,end*.5),p(1,end*.5),p(.17,end,-.28))
        tri(c,p(.62,end*.5),p(1,end*.5),p(.87,end+.09,-.16))
      } else {
        q(c,p(0,.5),p(1,.5),p(1,1),p(0,1))
        q(tint(c,.86),p(0,1),p(1,1),p(1,1,-.121),p(0,1,-.121))
        q(c,p(0,1,-.121),p(1,1,-.121),p(.753,1,-.175),p(.224,1,-.175))
      }
    }
  }
  box(iron,-4.119,3.591,.132,.151,1.013,.165)
  path(iron,.055,[[-4.12,3.94,.142],[-4.12,3.94,1.67],[-4.12,4.013,1.73]])
  path(iron,.039,[[-4.12,3.389,.18],[-4.12,3.46,.463],[-4.12,3.65,.772],[-4.12,3.94,.952]])
  face(-4.12,5.597,.974)
  for(let s of [-1,1]) rod(iron,.023,[s*.307,3.947,-s*.207],[s*.307,3.547,0])
  const knot = [[-.27,-.292],[-.097,-.074],[.19,.204],[.319,.252],[.434,.207],[.489,.101],[.472,-.034],[.357,-.174],[.177,-.265],[0,-.294],[-.177,-.265],[-.357,-.174],[-.472,-.034],[-.489,.101],[-.434,.207],[-.319,.252],[-.19,.204],[.097,-.074],[.27,-.292]]
  path(m?0xe6a546:rust,.069,knot.map(([x,y],i)=>[x,3.298+y,i<3?.063:i>15?-.057:0]),7)
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(points,3))
  geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3))
  geometry.computeVertexNormals()
  group.add(new THREE.Mesh(geometry,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide,flatShading:true})))
  return group
}
