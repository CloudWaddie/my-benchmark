import * as THREE from 'three'

export function build(memory = false) {
  const group = new THREE.Group()
  const vertices = [], colors = []
  let seed = 1799
  const rand = () => ((seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296)
  const vary = width => (rand() - .5) * width
  const pick = list => list[Math.floor(rand() * list.length)]
  const v = (x, y, z) => new THREE.Vector3(x, y, z)
  const mix = (a, b, t) => a.clone().lerp(b, t)
  const col = (c, shade = 1) => new THREE.Color(c).multiplyScalar(shade)
  function tri(a, b, c, tint) {
    const {r,g,b:blue} = col(tint)
    for (const p of [a,b,c]) {
      vertices.push(p.x,p.y,p.z)
      colors.push(r,g,blue)
    }
  }
  function quad(a,b,c,d,tint) {
    tri(a,b,c,tint)
    tri(a,c,d,tint)
  }
  function bar(a,b,width,tint,depth = width, capped = false) {
    const dir = b.clone().sub(a).normalize()
    const x = dir.clone().cross(Math.abs(dir.z) > .98 ? v(0,1,0) : v(0,0,1)).normalize()
    const y = dir.clone().cross(x).multiplyScalar(depth / 2)
    x.multiplyScalar(width / 2)
    const base = [x.clone().add(y), y.clone().sub(x), x.clone().add(y).negate(), x.clone().sub(y)]
    const p = base.map(i => a.clone().add(i)), q = base.map(i => b.clone().add(i))
    for (let i=0; i<4; i++) {
      const j=(i+1)%4
      quad(p[i],p[j],q[j],q[i],col(tint,[1,.82,.68,.93][i]))
    }
    if (capped) {
      quad(...q,tint)
      quad(...p.reverse(),tint)
    }
  }
  function box(x,y,z,w,h,d,tint) {
    bar(v(x,y-h/2,z),v(x,y+h/2,z),w,tint,d,true)
  }
  function rod(a,b,width,tint) {
    const axis=b.clone().sub(a).normalize()
    const dx=axis.clone().cross(Math.abs(axis.z)>.98?v(1,0,0):v(0,0,1)).normalize().multiplyScalar(width/2)
    const dy=axis.cross(dx)
    for (const n of [dx.clone().add(dy),dx.sub(dy)]) quad(a.clone().sub(n),b.clone().sub(n),b.clone().add(n),a.clone().add(n),tint)
  }
  const sides=[-1,1], pi=Math.PI
  const iron = memory ? 0x23554f : 0x493a33
  const rust = () => memory ? pick([0x32655e,0x356660,0x477168]) : pick([0x775241,0x593d34,0x89624b,0x513e36,0x463d38])
  const rim = memory ? 0xa68a54 : 0x865a42
  const limestone = memory ? 0xc3b597 : 0x887f72
  const glazing = memory ? [0x66878a,0x7d9d9d,0x6c9399,0x56767a] : [0x304752,0x466575,0x344d5b,0x55717a]
  function pane(a,b,c,d,chance) {
    const glass=pick(glazing)
    const kind=rand()
    if (kind<chance) {
      if (rand()<.5) {
        const e=mix(c,d,.12), f=mix(b,c,.3)
        tri(a,b,f,glass)
        tri(a,f,e,glass)
        tri(a,e,d,glass)
        tri(e,f,c,col(glass,1.22))
      } else quad(a,b,c,d,glass)
    } else if (!memory && kind<chance+.43) {
      const e=mix(a,d,.12+rand()*.68),f=mix(a,b,.25+rand()*.75)
      const g=mix(mix(e,f,.5),a,.45)
      tri(a,e,g,glass)
      tri(a,g,f,col(glass,.87))
      if(rand()<.65) tri(c,mix(c,b,.11+rand()*.35),mix(c,d,.5),col(glass,1.14))
      tri(e,g,g.clone().addScaledVector(c.clone().sub(a).cross(b.clone().sub(a)).normalize(),.012),0x9ab3b2)
    }
  }

  const wall=3.5, end=4.4
  box(0,.012,0,7.05,.14,8.8,memory?0x94846c:0x514e46)
  for (const side of sides) {
    for (const front of [true,false]) {
      const half=front?wall:end
      const block=(offset,y,w,h,d,color)=>{
        if(front) box(offset,y,side*end,w,h,d,color)
        else box(side*wall,y,offset,d,h,w,color)
      }
      const first=front&&side===1 ? .96 : 0
      for(const sign of sides) {
        const length=half-first
        block(sign*(first+length/2),.28,length,.63,.214,0x565349)
        block(sign*(first+length/2),.615,length,.102,.315,limestone)
        const n=Math.ceil(length/.84)
        for(let i=0;i<n;i++) {
          const l=length/n
          block(sign*(first+l*(i+.5)),.31,l-.012,.465,.26+vary(.025),col(limestone,.57+rand()*.3))
        }
      }
    }
  }
  box(0,.048,4.63,2.32,.15,.62,limestone)
  box(0,.13,4.43,2.08,.09,.34,col(limestone,.78))

  const profile=[[wall,.65],[wall,1.59],[wall,2.48],[3.23,3.17],[2.63,3.77],[1.75,4.18],[.92,4.44],[.92,4.88],[0,5.2]]
  for (const s of sides) {
    const rib=(i,z)=>v(s*profile[i][0],profile[i][1],z)
    for(let i=1;i<profile.length;i++) {
      if(i!==8 || s===1) bar(rib(i,-4.48),rib(i,4.48),i===2?.112:.061,iron,.069,true)
      for(let j=0;j<=8;j++) {
        const z=-end+j*1.1
        if(j<8) pane(rib(i-1,z),rib(i-1,z+1.1),rib(i,z+1.1),rib(i,z),
          memory ? (i<3 ? .13 : 1) : (i<3 ? .105 : .21))
        const major=j%2===0
        if(!memory && !major && i>=3 && rand()<.3) continue
        bar(rib(i-1,z),rib(i,z),major?.099:.046,rust(),major?.085:.042)
        if(major && i===2) {
          box(s*wall,.74,z,.169,.17,.152,iron)
          box(s*wall,2.43,z,.16,.14,.16,rim)
        }
        if(major && i===5) {
          const a=rib(1,z), b=rib(5,z), c=rib(3,z)
          const mid=v(s*2.91,2.85,z)
          bar(a,mid,.05,iron)
          bar(mid,b,.05,iron)
          rod(mid,c,.046,rust())
        }
      }
    }
    for(let k=0;k<8;k++) {
      if(!memory && k===5) continue
      const z=-end+k*1.1
      rod(rib(6,z),rib(7,z+1.1),.038,rust())
    }
    for (const t of sides) {
      const z=t*end
      for(const h of [1.59,2.48]) bar(v(s*.92,h,z),v(s*wall,h,z),.069,iron)
      for(const i of [4,5,6]) {
        const x=rib(i,z).x, X=i===4?s*wall:rib(i-1,z).x
        bar(v(x,.64,z),rib(i,z),i===6?.123:.059,rust(),i===6?.13:.061)
        for(const [low,high] of [[.65,1.59],[1.59,2.48],[2.48,3.17]]) {
          if(high>2.48 && i===4) continue
          pane(v(x,low,z),v(X,low,z),v(X,high,z),v(x,high,z),memory ? .21 : .066)
        }
        if(i!==4) pane(v(x,3.17,z),v(X,3.17,z),rib(i-1,z),rib(i,z),memory?.87:.19)
      }
      bar(v(s*.92,3.17,z),rib(3,z),.059,iron)
      rod(v(s*.92,2.48,z),rib(4,z),.057,rust())
      rod(v(s*.92,3.17,z),rib(5,z),.041,iron)
      rod(v(s*.92,4.44,z),rib(8,z),.057,iron)
      bar(v(0,2.48,z),v(s*.92,2.48,z),.145,iron,.17)
      bar(v(0,4.44,z),rib(6,z),.085,rust())
      if(t===1) {
        const x=.439*s
        box(x,.482,z,.873,.641,.094,iron)
        box(x,.485,z+.054,.693,.46,.044,rust())
        box(x,.49,z+.081,.594,.364,.028,iron)
        box(s*.042,1.62,z,.082,1.672,.11,rust())
        box(x,1.59,z,.865,.064,.086,rust())
        box(x,.82,z,.882,.076,.11,rim)
        box(s*.132,1.095,z+.081,.054,.233,.07,rim)
        rod(v(x,.82,z),v(x,2.43,z),.043,iron)
        for(let i=0;i<2;i++) for(const [b,h] of [[.82,1.59],[1.59,2.42]]) {
          const left=i*x,right=(i+1)*x
          pane(v(left,b,z),v(right,b,z),v(right,h,z),v(left,h,z),memory?.07:.11)
        }
      } else {
        bar(v(0,.64,z),v(0,2.48,z),.064,iron)
        rod(v(0,.66,z),v(s*.92,2.48,z),.052,rust())
      }
    }
  }
  for(const t of sides) {
    const rose=(i,r)=>v(r*Math.cos(i*pi/8),3.46+r*Math.sin(i*pi/8),t*4.412)
    for(let i=0;i<16;i++) {
      const a=rose(i,.87), b=rose(i+1,.87)
      bar(a,b,.073,rust())
      const inner=rose(i,.218)
      rod(inner,rose(i+1,.218),.053,rim)
      if(i%2===0 || memory || rand()>.43) rod(a,inner,.048,iron)
      if(memory || rand()<.23) quad(inner,a,b,rose(i+1,.218),pick(glazing))
      if(i%4===2) rod(a,rose(i,1.295),.06,iron)
    }
    for(let i=0;i<4;i++) {
      const x=i*.46-.92
      pane(v(x,4.44,t*end),v(x+.46,4.44,t*end),v(x+.46,4.88,t*end),v(x,4.88,t*end),memory?.96:.36)
    }
  }
  for (let k=-4;k<=4;k++) {
    if(!memory&&[-2,1,2].includes(k)) continue
    const z=k*1.1
    const h=Math.abs(k)===4?.65:.26
    bar(v(0,5.18,z),v(0,5.2+h*.72,z),.049,iron)
    for(const s of sides) {
      const a=v(.082*s,5.2+h*.64,z)
      tri(a,v(0,5.2+h,z),v(0,5.2+h*.32,z),rim)
      tri(v(0,5.2+h*.64,z+.08*s),v(0,5.2+h,z),v(0,5.2+h*.32,z),rim)
    }
  }

  const timber=memory?0x956449:0x57483c
  function bed(x,z,width,depth,h) {
    box(x,h-.14,z,width,.255,depth,timber)
    box(x,h-.293,z,width+.042,.075,depth+.042,col(timber,.58))
    box(x,h-.004,z,width-.09,.042,depth-.09,0x382f29)
    for(const s of sides) {
      box(x+s*width*.493,h,z,.077,.086,depth+.05,col(timber,1.33))
      for(const t of sides) box(x+s*(width*.5-.106),h*.41,z+t*(depth*.5-.154),.092,h*.73,.095,iron)
    }
  }
  for(const x of [-2.65,0,2.65]) {
    const h=x===0?.54:.76
    const length=x===0?5.9:7.75
    bed(x,0,1.19,length,h)
    for(let i=0;i<18;i++) {
      const base=v(x+vary(.82),h,(i-8.5)*length/19)
      const bloom=base.clone().add(v(vary(.4),.29+rand()*.54,vary(.39)))
      const mid=mix(base,bloom,.63).add(v(vary(.34),0,vary(.39)))
      rod(base,mid,.027,memory?0x455138:0x72634b)
      rod(mid,bloom,.019,memory?0x545f3c:0x765f48)
      if(memory) {
        for(let k=0;k<8;k++) {
          const a=k*pi/4
          const side=v(Math.cos(a),0,Math.sin(a))
          const tip=mid.clone().addScaledVector(side,.29+rand()*.24).add(v(0,vary(.47),0))
          const wing=mid.clone().addScaledVector(side,.23).add(v(-side.z*.155,.14,side.x*.155))
          tri(base,wing,tip,pick([0x384b30,0x405935,0x4b5a33]))
          tri(tip,wing,mid,pick([0x55723d,0x688550,0x486a38,0x758844]))
        }
        for (let j=0;j<3;j++) {
          const center=bloom.clone().add(v(vary(.45),vary(.21),vary(.41)))
          const red=(i%7)<4
          const size=.12+rand()*.087
          const petal=n=>center.clone().add(v(size*Math.cos(n*2*pi/5),size*(n%2?.74:.33),size*Math.sin(n*2*pi/5)))
          const top=center.clone().add(v(0,size*1.18,0))
          for(let k=0;k<5;k++) {
            tri(petal(k),petal(k+1),top,red?pick([0xc93f32,0xe34a3c,0x9c2924]):pick([0xeedfc8,0xffffe8,0xc3be9e]))
          }
        }
      } else {
        const fork=mid.clone().add(v(vary(.53),.11+vary(.29),vary(.55)))
        rod(mid,fork,.019,0x664f39)
        tri(fork,fork.clone().add(v(.054,-.06,.02)),fork.clone().add(v(.018,-.17,-.032)),0x766650)
      }
    }
  }
  if(!memory) {
    for(const s of sides) {
      for(let i=0;i<11;i++) {
        const front=i<5, z=front?4.5:vary(8)
        const x=front?s*(1+rand()*2.16):s*3.57
        const start=v(x,.28,z)
        const height=1.35+rand()*1.6
        let prev=start
        for(let k=1;k<=10;k++) {
          const next=start.clone().add(v(vary(front?.43:.14),height*k/10,vary(front?.14:.43)))
          if(k>7) next.x-=s*(k-7)*.08
          rod(prev,next,.055-k*.003,0x514133)
          if(rand()<.65) {
            const twig=prev.clone().add(v(vary(.58),vary(.54),vary(.56)))
            rod(prev,twig,.021,0x654d38)
            tri(twig,twig.clone().add(v(.036,-.036,.033)),twig.clone().add(v(.02,-.17,-.044)),0x887554)
          }
          prev=next
        }
      }
    }
  }
  for (const s of sides) for(const t of sides) {
    const z=t*3.95,x=s*1.89,y=s===1?1.69:1.92
    const p=(i,r,h)=>v(x+r*Math.cos(i*pi/4),y+h,z+r*Math.sin(i*pi/4))
    const hook=v(x,3.16,z)
    bar(hook,v(x,3.16,t*4.4),.044,iron)
    rod(hook,v(x,3.61,t*4.4),.034,iron)
    for(let i=0;i<8;i++) {
      const lip=p(i,.35,0)
      quad(p(i,.22,-.23),p(i+1,.22,-.23),p(i+1,.35,0),lip,col(timber,1.24))
      rod(lip,p(i+1,.35,0),.042,iron)
      if(i%2===0) rod(lip,hook,.014,iron)
      const base=p(i,.36,-.09-rand()*.34)
      rod(lip,base,.014,memory?0x567042:0x514133)
      if(memory) {
        const leaf=p(i,.46,.14+vary(.29))
        tri(leaf,p(i-1,.37,.07),p(i,.04,0),0x496331)
        tri(base,p(i-1,.41,-.05),leaf,0x61813c)
        for(let j=0;j<2;j++) {
          const bud=p(i+j*.4,j?.17:.35,.17+rand()*.18)
          const ring=k=>bud.clone().add(v(.119*Math.cos(k*pi/2),-.112,.119*Math.sin(k*pi/2)))
          for(let k=0;k<4;k++) tri(bud,ring(k),ring(k+1),col(i%3?0xd03324:0xffefcf,.76+.17*k))
        }
      } else {
        const tip=p(i,.37,-.57-rand()*.31)
        rod(base,tip,.012,0x615344)
        tri(base,tip,p(i+.27,.41,-.46),0x766553)
      }
    }
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3))
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3))
  geo.computeVertexNormals()
  group.add(new THREE.Mesh(geo,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide})))
  return group
}
