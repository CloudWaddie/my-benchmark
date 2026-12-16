import {Box3,Vector3} from 'three'
import {sculpt} from './light.js'
const kit=import.meta.glob('./town/*.js',{eager:true})
const half=Math.PI/2
const lots=[
  ['bus',5.1,46,-1],['gazette',-5.5,40,1],['lost',-4.6,42.4,1],
  ['school',-16,24],['rail',-9.5,30.5],['schoolyard',-7,26],['bike',-5.7,31.2,-.15],
  ['shop',10.4,24,-1],['baker',10.3,11,-1],['cinema',-12.9,10,1],
  ['square',0,0],['phone',5.1,5.5,-.45],['chapel',13,-12],['play',-23,-5.6],
  ['gate',-12,-12.7],['home',-12,-21],['interior',-12,-21],['garden',-18,-27],
  ['van',-21,-12.8,.04],['car',22,-4.5,.03],['car',-30,16,1.08],
  ['greenhouse',11.7,-24.8],['pavilion',21,18],['willow',-6.6,-54],
  ['cabin',9.7,-55],['wreck',6,-61,.28],['wreck',-21,-59,.72],['jetty',0,-70],
  ['hills',0,0],
]
const houses=[
  [-24,-21,0,0],[-12,-44,0,1],[-24,-44,0,2],[11,-43,0,2],[24,-43,0,0],
  [-24,10,0,2],[23,24,0,1],[24,-24,-1,0],[-10,46,2,0],[12,45,2,2],
  [-24,45,2,1],[24,45,2,0],[-44,44,2,0],[-45,23,1,2],[-45,10,1,1],
  [-45,-10,1,0],[-45,-23,1,2],[-45,-44,1,0],[45,-43,-1,1],[45,-24,-1,0],
  [45,-11,-1,1],[45,10,-1,2],[45,24,-1,0],[45,46,-1,1],
  [-60,-12,2,1],[-59,22,0,0],[60,11,0,1],[59,-21,0,0],
  [12,64,2,1],[-4,64,2,0],[-21,64,2,2]
]
for(const h of houses)lots.push(['villas',...h])
for(const [x,z,rot] of [[-4,49,1],[4.1,36,-1],[-4,19,1],[5,4,-1],[-4,-12,1],[4,-29,-1],[-4,-42,1],[4,-56,-1],[-24,4,2],[24,4,2],[-29,38,2],[31,-29,1],[-30,-29,1],[30,27,-1],[-30,25,1]])lots.push(['bins',x,z,rot,0])
for(const [x,z,a] of [[-5.7,-4,.65],[5.7,-4,-.65],[12,4,2],[-16,3,2],[-3.8,-50,-.53],[20,-58,2],[-29,-4,.7]])lots.push(['bins',x,z,a,1])
for(const [x,z,a] of [[-5.8,7,1],[4.5,26,-1],[28,-4,-1]])lots.push(['bins',x,z,a,2])
for(const x of [-24,-14,9,20])lots.push(['bins',x,-29,2,3])
let seed=71391
const random=()=>((seed=Math.imul(seed,48271)>>>0)/4294967296)
for(const [x,z] of [[-4.7,36.8],[4.2,14],[-4.9,4.7],[6.7,-7.3],[-7,-7],[-26.4,29],[4.9,-38],[-5.8,-30],[-16.5,-14.3],[16,29],[18,-21],[22,-12],[-19,18],[4.6,-18.8],[-18.6,-49],[-18,37],[26,-52]]){
  lots.push(['wild',x,z,random()*4,0,.9+random()*.25])
}
for(let i=0;i<110;i++){
  const x=i<40?random()*148-74:(i%2?1:-1)*(51+random()*45)
  const z=i<40?69+random()*21:random()*122-59
  if(houses.some(([a,b])=>Math.abs(a-x)<6&&Math.abs(b-z)<6))continue
  lots.push(['wild',x,z,random()*4,i%8===0?0:1,.71+random()*1.01])
}
for(let i=0;i<62;i++){
  const x=(3+random()*61)*(i%2?1:-1)
  lots.push(['wild',x,-63+random()*3.1,random()*4,i%5?3:2,.6+random()*.7])
}
for(const [x,z] of [[-12.7,32.5],[3.9,22.4],[2,38],[-28,3.5],[-22,-30],[4,-13],[7,-18],[-4,-26],[5,-45],[-10,-58],[18,-7],[-22,18]]){
  lots.push(['wild',x,z,random()*4,3,.8])
}

export const obstacles=[]
export function town(material,era){
  const models=new Map(),objects=[]
  for(const [name,x,z,turn=0,version=0,s=1] of lots){
    const model=kit[`./town/${name}.js`]
    if(!model)throw Error(`Missing scenery: ${name}`)
    const key=name+version
    if(!models.has(key))models.set(key,model.build(!!era,version))
    const group=models.get(key).clone()
    group.position.x+=x;group.position.z+=z
    group.name=name
    group.rotation.y+=turn*half
    group.scale.multiplyScalar(s)
    objects.push(group)
    if(era||name==='hills'||name==='schoolyard'||name==='jetty')continue
    const rect=(a,b,c,d)=>{
      const sin=Math.sin(turn*half),cos=Math.cos(turn*half)
      const extent=new Box3()
      for(const u of [a,b])for(const v of [c,d])extent.expandByPoint(new Vector3(x+s*(u*cos+v*sin),0,z+s*(-u*sin+v*cos)))
      obstacles.push([extent.min.x,extent.max.x,extent.min.z,extent.max.z,name])
    }
    const box=(w,d)=>rect(-w,w,-d,d)
    switch(name){
      case 'school':box(7.55,3.8);rect(-1.65,1.65,3.8,4.2);break
      case 'baker':rect(-4.56,4.56,-4.05,4.85);break
      case 'cinema':rect(-6.9,6.9,-6,6.5);break
      case 'chapel':rect(-4.57,4.57,-5.5,4.1);rect(-1.95,1.95,4,7.9);rect(-2.62,2.62,-7.94,-5.4);break
      case 'greenhouse':box(3.66,4.56);break
      case 'shop':rect(-4.85,4.85,-4,4.15);rect(3.3,4.45,4,4.95);rect(-4.35,-1.85,4,5.48);break
      case 'home':
        for(const wall of [-1,1]){
          rect(4.3*wall,4.95*wall,-5,5)
          rect(1.15,4.4,4.3*wall,5*wall)
          rect(-4.4,-1.15,4.3*wall,5*wall)
        }
        break
      case 'interior':rect(-4.65,-2.1,-1.7,2.27);rect(3.48,4.48,-2.41,2.5);rect(2.38,3.48,-1.72,.88);break
      case 'gate':rect(-3.5,-1.2,-.2,.2);rect(1.2,3.5,-.2,.2);rect(-1.4,-1.2,-2.61,-.2);break
      case 'rail':box(4.5,.22);break
      case 'bike':rect(-.74,.74,-.15,.37);break
      case 'square':box(2.32,1.25);box(1.25,2.32);box(1.82,1.82);break
      case 'villas':box([4.28,3.43,4.46][version],[3.35,3.53,3.66][version]);break
      case 'play':rect(-6.35,-1.66,-2.31,.67);rect(-.95,.52,.95,1.73);rect(2.5,5.33,-2.8,2.92);break
      case 'willow':box(1.08,1.1);break
      case 'wild':if(version!==3)box([.3,.25,.45][version],[.3,.25,.45][version]);break
      case 'bins':box([.2,1,.31,.27][version],[.2,.4,.31,.19][version]);break
      case 'garden':rect(-3.6,-3,-.24,.24);rect(3,3.6,-.24,.24);rect(-3.21,-2.33,-.01,.57);break
      case 'pavilion':box(2.99,1.58);box(1.58,2.99);box(2.36,2.36);rect(-1.12,1.12,2.65,4.06);break
      case 'car':box(2.28,.84);break
      case 'van':box(3.3,1.12);break
      case 'cabin':rect(-2.7,2.7,-2.12,1.32);rect(-1.47,.69,1.32,1.67);rect(-3.23,-2.7,-1.57,-.06);break
      case 'bus':rect(-2.36,1.24,-.87,.08);rect(-2.37,-2.23,-.86,.86);rect(1.11,1.25,-.86,.86);rect(1.8,2.38,.38,.7);break
      case 'phone':box(.69,.7);break
      case 'gazette':rect(-1.2,1.2,-.15,.22);break
      case 'wreck':box(1.9,.65);break
      case 'lost':rect(-.75,.72,-.36,.32);break
      default:box(.69,.47)
    }
  }
  return sculpt(material,objects)
}
export function canStand(x,z){
  if(Math.abs(x)>69||z>68||z< -75.78||z< -63.55&&Math.abs(x)>1.1||z< -74.4&&x>.43)return false
  for(const [a,b,c,d] of obstacles){
    if(x>a-.27&&x<b+.27&&z>c-.27&&z<d+.27)return false
  }
  return true
}
