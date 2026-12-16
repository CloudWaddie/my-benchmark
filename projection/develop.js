const vertex=`attribute vec2 position;
varying vec2 uv;
void main(){
  uv=.5+position*vec2(.5,-.5);
  gl_Position=vec4(position,0.,1.);
}`
const common=`precision highp float;
varying vec2 uv;
uniform sampler2D outgoing, incoming;
uniform vec4 cropA, cropB;
uniform vec2 size,hand;
uniform float time,amount,transition,motion,press;
uniform vec3 oldShot,newShot,sound;
vec2 px,scale;
float l,beat,paper,grain;
mat2 turn(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float rand(vec2 p){
  vec3 p3=fract(p.xyx*.1031);
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
float noise(vec2 p){
  vec2 i=floor(p),a=fract(p);
  a=a*a*(3.-2.*a);
  return mix(mix(rand(i),rand(i+vec2(1,0)),a.x),mix(rand(i+vec2(0,1)),rand(i+1.),a.x),a.y);
}
float cloud(vec2 p){
  return .53*noise(p)+.27*noise(p*2.02+14.)+.14*noise(p*4.04)+.06*noise(p*9.);
}
vec3 readFrame(sampler2D tex,vec4 frame,vec2 p){
  vec2 q=frame.xy+(p-.5)*frame.zw;
  return texture2D(tex,1.-abs(mod(q,2.)-1.)).rgb;
}
float lum(vec3 color){return dot(color,vec3(.26,.63,.11));}
`
const composite=`
void main(){
  scale=vec2(size.x/size.y,1.);
  px=(uv-.5)*scale;
  l=length(px);
  beat=motion*sound.x;
  grain=rand(gl_FragCoord.xy+floor(mod(time,40.)*16.)*5.);
  paper=rand(floor(gl_FragCoord.xy*.5));
  vec2 a=uv,b=uv;
  float k=amount;
  vec3 bright=vec3(0.);
  if(motion>0. && amount>0. && amount<1.) splice(a,b,k,bright);
  vec3 color=vec3(0.);
  if(k<1.) color=grade(outgoing,cropA,a,oldShot);
  if(k>0.) color=mix(color,grade(incoming,cropB,b,newShot),k);
  gl_FragColor=vec4(finishPrint(color+bright),1.);
}`
function pipeline(canvas,film){
  const gl=canvas.getContext('webgl',{alpha:false,antialias:false,depth:false,powerPreference:'low-power'})
  if(!gl)return null
  const program=gl.createProgram()
  for(const [type,src] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,common+film+composite]]){
    const s=gl.createShader(type)
    gl.shaderSource(s,src)
    gl.compileShader(s)
    if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s))
    gl.attachShader(program,s)
    gl.deleteShader(s)
  }
  gl.linkProgram(program)
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
  gl.useProgram(program)
  const pos=gl.getAttribLocation(program,'position')
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
  gl.enableVertexAttribArray(pos)
  gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0)
  const u={}
  for(let i=0;i<gl.getProgramParameter(program,gl.ACTIVE_UNIFORMS);i++){
    const {name}=gl.getActiveUniform(program,i)
    u[name]=gl.getUniformLocation(program,name)
  }
  const textures=new Map()
  function bind(image,slot){
    gl.activeTexture(gl.TEXTURE0+slot)
    if(!textures.has(image)){
      const texture=gl.createTexture()
      textures.set(image,{texture,serial:-1})
      gl.bindTexture(gl.TEXTURE_2D,texture)
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)
    }
    const cached=textures.get(image)
    gl.bindTexture(gl.TEXTURE_2D,cached.texture)
    if(image.serial!==cached.serial){
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image)
      cached.serial=image.serial
    }
  }
  gl.uniform1i(u.outgoing,0)
  gl.uniform1i(u.incoming,1)
  return (a,b,data)=>{
    gl.viewport(0,0,canvas.width,canvas.height)
    bind(a.image,0)
    bind(b.image,1)
    gl.uniform4fv(u.cropA,a.crop)
    gl.uniform4fv(u.cropB,b.crop)
    gl.uniform3fv(u.oldShot,a.shot)
    gl.uniform3fv(u.newShot,b.shot)
    gl.uniform2f(u.size,canvas.width,canvas.height)
    for(const name in data) {
      if(!u[name])continue
      const input=data[name]
      if(typeof input==='number')gl.uniform1f(u[name],input)
      else if(input.length===2)gl.uniform2fv(u[name],input)
      else gl.uniform3fv(u[name],input)
    }
    gl.drawArrays(gl.TRIANGLES,0,3)
  }
}

export function projector(shader){
  const gpu=document.querySelector('#film')
  const flat=document.createElement('canvas')
  const c=flat.getContext('2d',{alpha:false})
  gpu.after(flat)
  let draw
  function setup(){
    try{draw=pipeline(gpu,shader)}
    catch(e){console.warn('Using canvas fallback',e)}
    gpu.hidden=!draw
    flat.hidden=!!draw
  }
  setup()
  gpu.addEventListener('webglcontextlost',e=>{e.preventDefault();draw=null;flat.hidden=false;gpu.hidden=true})
  gpu.addEventListener('webglcontextrestored',setup)
  function paint({image,crop:[x,y,w,h]}){
    c.drawImage(image,(x-w/2)*image.width,(y-h/2)*image.height,w*image.width,h*image.height,0,0,flat.width,flat.height)
  }
  return {
    size(w,h) {
      for (const canvas of [gpu,flat]) {canvas.width=w;canvas.height=h}
    },
    expose(a,b,data){
      if(draw)return draw(a,b,data)
      c.save()
      if(data.amount<1){
        paint(a)
        if(data.motion){
          const r=Math.hypot(flat.width,flat.height)*.54*data.amount
          c.beginPath();c.arc(flat.width/2,flat.height/2,r,0,Math.PI*2);c.clip()
        }else c.globalAlpha=data.amount
      }
      paint(b)
      c.restore()
    }
  }
}
