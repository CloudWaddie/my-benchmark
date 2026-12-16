import {obstacles} from './valley.js'

const width=320,size=width*width
const blocked=new Uint8Array(size).fill(1)
const links=new Int32Array(size)
const queue=new Int32Array(size)
const index=(x,z)=>Math.round(x*2)+160+(Math.round(z*2)+160)*width
const px=i=>((i%width)-160)*.5
const pz=i=>(Math.floor(i/width)-160)*.5
const offsets=[1,-1,width,-width,width+1,width-1,-width+1,-width-1]
let target,previous,path=[]
function grid(){
  for(let i=0;i<size;i++){
    const x=Math.abs(px(i)),z=pz(i)
    blocked[i]=+(z>67.5||x>68.5||z< -75.5||z< -63&&x>.6)
  }
  for(const [l,r,a,b] of obstacles){
    for(let z=Math.ceil((a-.53)*2);z<=(b+.53)*2;z++){
      for(let x=Math.ceil((l-.53)*2);x<=(r+.53)*2;x++){
        if(Math.abs(x)<156&&Math.abs(z)<156)blocked[index(x/2,z/2)]=1
      }
    }
  }
}
function fill(p){
  if(!target)grid()
  target=p
  const [,x,z,radius]=p
  links.fill(-1)
  let tail=0
  for(let i=0;i<size;i++){
    if(!blocked[i]&&Math.hypot(px(i)-x,pz(i)-z)<radius-.58){
      links[i]=i
      queue[tail++]=i
    }
  }
  for(let head=0;head<tail;head++){
    const i=queue[head]
    for(const d of offsets){
      const j=i+d
      if(blocked[j]||links[j]!==-1)continue
      if(Math.abs(d)>1&&Math.abs(d)!==width){
        const row=Math.sign(d)*width
        if(blocked[i+row]||blocked[j-row])continue
      }
      links[j]=i;queue[tail++]=j
    }
  }
}
function visible(a,b){
  const x=px(a),z=pz(a),u=px(b)-x,v=pz(b)-z
  const n=Math.ceil(Math.hypot(u,v)*6)
  for(let i=1;i<n;i++){
    if(blocked[index(x+i*u/n,z+i*v/n)])return false
  }
  return true
}
export function guide(view,p){
  const start=index(view.x,view.z)
  if(p===target&&start===previous)return path
  if(p!==target)fill(p)
  previous=start
  let a=start
  if(links[a]<0){
    let best=Infinity
    for(let i=-3;i<=3;i++)for(let k=-3;k<=3;k++){
      const j=start+i+k*width
      if(links[j]<0)continue
      const cost=Math.hypot(px(j)-view.x,pz(j)-view.z)
      if(cost<best){best=cost;a=j}
    }
  }
  path=[]
  while(links[a]>=0&&links[a]!==a){
    let b=links[a]
    while(links[b]!==b&&visible(a,links[b]))b=links[b]
    path.push([px(b),pz(b)])
    a=b
  }
  path.push([p[1],p[2]])
  return path
}
