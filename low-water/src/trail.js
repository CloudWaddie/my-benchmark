import * as T from 'three'

export function trail(){
  const ink=new T.ShaderMaterial({
    transparent:true,depthWrite:false,side:T.DoubleSide,
    uniforms:{clock:{value:0},strength:{value:0},motion:{value:1}},
    vertexShader:`
      varying vec2 sole;
      varying float distanceAlong;
      void main(){
        sole=uv-.5;
        vec4 pos=instanceMatrix*vec4(position,1.);
        distanceAlong=distance(cameraPosition.xz,pos.xz);
        gl_Position=projectionMatrix*viewMatrix*pos;
      }`,
    fragmentShader:`
      uniform float clock,strength,motion;
      varying vec2 sole;
      varying float distanceAlong;
      void main(){
        vec2 p=sole*vec2(4.9,3.36);
        float toe=length((p-vec2(.026,.105))*vec2(3.9,2.6));
        float heel=length((p-vec2(-.045,-.32))*vec2(4.6,5.5));
        float edge=min(toe,heel);
        float aa=min(.53,.065+fwidth(edge)*.64);
        float shape=1.-smoothstep(.84-aa,.84+aa,edge);
        float grooves=smoothstep(.23,.36,abs(fract(p.y*8.+abs(p.x)*2.)-.5));
        float glow=exp(-4.*dot(p,p));
        float wave=mod(clock*3.6-distanceAlong+18.,18.);
        float stepLight=mix(.58,exp(-.53*wave),motion);
        float ink=shape*(.58+.36*grooves)+glow*(.26+stepLight*.67);
        float fade=smoothstep(.94,2.45,distanceAlong)*(1.-smoothstep(8.,14.,distanceAlong));
        gl_FragColor=vec4(1.,.65+.21*stepLight,.31+.2*stepLight,ink*fade*strength*(.52+.48*stepLight));
        #include <colorspace_fragment>
      }`
  })
  const mesh=new T.InstancedMesh(new T.PlaneGeometry(.74,.97),ink,32)
  mesh.frustumCulled=false
  mesh.visible=false
  const step=new T.Object3D()
  step.rotation.order='YXZ'
  step.rotation.x=-Math.PI/2
  function update(view,path,time,strength,reduced){
    mesh.visible=!!path&&strength>.001
    if(!mesh.visible)return
    ink.uniforms.clock.value=time
    ink.uniforms.strength.value=strength
    ink.uniforms.motion.value=+!reduced
    let x=view.x,z=view.z,count=0,distance=0
    for(const [a,b] of path){
      distance+=Math.hypot(a-x,b-z)
      x=a;z=b
    }
    x=view.x;z=view.z
    for(const [a,b] of path){
      const length=Math.hypot(a-x,b-z)
      if(length<.001)continue
      const u=(a-x)/length,v=(b-z)/length
      for(let k=Math.floor(distance/.63);k>0;k--){
        const d=distance-k*.63
        if(d>=length)break
        if(count>=32)break
        const side=k%2?1:-1
        const offset=.097*side+.044*Math.sin(1.8*k)
        const px=x+d*u-v*offset,pz=z+d*v+u*offset
        step.position.set(px,pz< -63?.172:.052,pz)
        step.rotation.y=Math.atan2(-u,-v)-side*.14
        step.scale.x=side
        step.updateMatrix()
        mesh.setMatrixAt(count++,step.matrix)
      }
      distance-=length
      x=a;z=b
      if(count>=32)break
    }
    mesh.count=count
    mesh.instanceMatrix.needsUpdate=true
  }
  return {mesh,update}
}
