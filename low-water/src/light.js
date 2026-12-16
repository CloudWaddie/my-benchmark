import * as T from 'three'

const shadowCode=`
uniform sampler2D shadeMap;
uniform mat4 sunSpace;
uniform float tap;
float sunlit(vec3 pos){
  vec3 p=(sunSpace*vec4(pos,1.)).xyz*.5+.5;
  if(any(greaterThan(abs(p.xy-.5),vec2(.499))))return 1.;
  float z=p.z-.00078;
  vec2 o=vec2(tap,0.);
  float light=step(z,texture2D(shadeMap,p.xy+o.xy).x);
  light+=step(z,texture2D(shadeMap,p.xy-o.xy).x);
  light+=step(z,texture2D(shadeMap,p.xy+o.yx).x);
  light+=step(z,texture2D(shadeMap,p.xy-o.yx).x);
  return light*.25;
}`
const vertexShader=`
  varying vec3 world,paint;
  void main(){
    paint=color;
    world=(modelMatrix*vec4(position,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  }`
const fragmentShader=`
  varying vec3 world,paint;
  uniform float past,end,thickness;
  uniform vec3 haze;
  uniform sampler2D dirt;
  ${shadowCode}
  void main(){
    vec3 sun=normalize(vec3(-.29,.33,-.921));
    vec3 norm=normalize(cross(dFdx(world),dFdy(world)));
    vec3 view=world-cameraPosition;
    float dist=length(view);
    vec3 ray=view/dist;
    float light=sunlit(world+norm*.048);
    float angle=clamp(dot(norm,sun),0.,1.);
    vec2 uv=world.xz+world.yy*vec2(.32,.87);
    vec3 n=texture2D(dirt,uv*.068).rgb;
    vec3 fine=texture2D(dirt,uv*.48).rgb;
    float wet=1.-past;
    float rise=world.y+.15*(n.x-.5)+.04*(fine.x-.5);
    vec3 base=paint*paint;
    float y=dot(base,vec3(.27,.65,.08));
    base=mix(base,vec3(y),wet*.14);
    base*=.74+n.x*.31+fine.x*.24;
    float crust=smoothstep(2.57,2.82,rise)*(1.-smoothstep(2.83,2.89,rise));
    base=mix(base,vec3(.52,.49,.39),wet*crust*(.27+.68*fine.y));
    float silt=1.-smoothstep(-.3,1.+2.*n.r,rise);
    base=mix(base,vec3(.165,.137,.092)*(.58+fine.r),wet*silt*.56);
    float up=norm.y*.5+.5;
    vec3 cool=mix(vec3(.29,.26,.25),vec3(.69,.86,1.04),up);
    vec3 warm=mix(vec3(.54,.405,.31),vec3(.84,.94,1.13),up);
    vec3 sky=mix(cool,warm,past);
    vec3 color=base*(sky*(.68+.32*light)+vec3(1.7,1.18,.76)*angle*light*(.68+.68*past));
    color*=.55+.45*smoothstep(-.18,.98,world.y);
    float rim=pow(1.-max(.0,dot(-ray,norm)),4.);
    color+=vec3(.17,.2,.225)*rim*(.2+.8*light)*(.23+.77*up);
    float highland=smoothstep(95.,116.,length(world.xz));
    float mist=mix(1.-exp(-thickness*thickness*dist*dist),.48+.41*smoothstep(120.,340.,dist),highland);
    float shaft=pow(max(0.,dot(ray,sun)),6.);
    vec3 air=haze+vec3(.295,.18,.087)*shaft;
    float low=exp(-max(world.y,0.)*.53);
    mist+=low*(1.-mist)*min(.27,dist*.005)*(1.-past);
    color=mix(color,air,mist);
    color*=mix(vec3(1.),vec3(.18,.25,.32),end);
    gl_FragColor=vec4(color,1.);
    #include <colorspace_fragment>
  }`

export function daylight(renderer,terrain,scene){
  const lamp=new T.OrthographicCamera(-96,96,54,-54,.1,360)
  lamp.position.set(-.29,.33,-.921).multiplyScalar(165)
  lamp.lookAt(0,0,0)
  lamp.updateMatrixWorld()
  const depth=new T.MeshBasicMaterial({side:T.DoubleSide,colorWrite:false})
  const size=Math.min(renderer.capabilities.maxTextureSize,matchMedia('(any-pointer:coarse)').matches?1024:2048)
  const shared={tap:{value:1/size},shadeMap:{value:null},sunSpace:{value:new T.Matrix4().multiplyMatrices(lamp.projectionMatrix,lamp.matrixWorldInverse)}}
  const land=terrain.mesh.material
  Object.assign(land.uniforms,shared)
  land.fragmentShader=shadowCode+land.fragmentShader.replace('#include <tonemapping_fragment>',`
    gl_FragColor.rgb*=mix(vec3(.47,.57,.66),vec3(1.11,1.055,1.01),sunlit(world));
    #include <tonemapping_fragment>
  `)
  const uniforms={...shared,dirt:land.uniforms.earth,past:{value:0},end:{value:0},thickness:{value:0},haze:{value:scene.fog.color}}
  const material=new T.ShaderMaterial({vertexColors:true,uniforms,vertexShader,fragmentShader,side:T.DoubleSide})
  const maps=[]
  function bake(group,index){
    const target=new T.WebGLRenderTarget(size,size,{format:T.RedFormat,depthTexture:new T.DepthTexture(size,size)})
    const lights=new T.Scene()
    lights.add(group)
    lights.overrideMaterial=depth
    renderer.setRenderTarget(target)
    renderer.render(lights,lamp)
    renderer.setRenderTarget(null)
    maps[index]=target
    scene.add(group)
  }
  const fog=[new T.Color(0x9ca8aa),new T.Color(0xf3d6a2)]
  function set(era,ending){
    scene.fog.color.copy(fog[era])
    scene.fog.density=era?.012:.0172
    shared.shadeMap.value=maps[era].depthTexture
    uniforms.thickness.value=scene.fog.density
    uniforms.past.value=era
    uniforms.end.value=ending
  }
  return {material,bake,set}
}

export function sculpt(material,objects){
  const cells=new Map()
  for(const group of objects){
    group.updateMatrixWorld(true)
    const key=group.name==='hills'?'hills':Math.floor(group.position.x/18)+':'+Math.floor(group.position.z/18)
    if(!cells.has(key))cells.set(key,[])
    group.traverse(o=>{if(o.isMesh)cells.get(key).push(o)})
  }
  const result=new T.Group(),v=new T.Vector3()
  for(const cell of cells.values()){
    const count=cell.reduce((n,m)=>n+(m.geometry.index||m.geometry.attributes.position).count,0)
    const xyz=new Float32Array(count*3),rgb=new Uint8Array(count*3)
    let offset=0
    for(const obj of cell){
      const {attributes:{position,color},index}=obj.geometry
      const paint=obj.material.color
      const length=(index||position).count
      for(let i=0;i<length;i++){
        const j=index?index.getX(i):i
        v.fromBufferAttribute(position,j).applyMatrix4(obj.matrixWorld).toArray(xyz,offset)
        rgb[offset++]=Math.min(255,255*Math.sqrt(paint.r*(color?color.getX(j):1)))
        rgb[offset++]=Math.min(255,255*Math.sqrt(paint.g*(color?color.getY(j):1)))
        rgb[offset++]=Math.min(255,255*Math.sqrt(paint.b*(color?color.getZ(j):1)))
      }
    }
    const geometry=new T.BufferGeometry()
    geometry.setAttribute('position',new T.BufferAttribute(xyz,3))
    geometry.setAttribute('color',new T.BufferAttribute(rgb,3,true))
    geometry.computeBoundingSphere()
    result.add(new T.Mesh(geometry,material))
  }
  return result
}
