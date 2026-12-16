const vertex = `
attribute vec2 position;
varying vec2 uv;
void main() {
  gl_Position = vec4(position, 0., 1.);
  uv = .5 + position * vec2(.5,-.5);
}`

const fragment = `
precision highp float;
varying vec2 uv;
uniform sampler2D before, after;
uniform vec4 frameA, frameB;
uniform float time, amount, style, ratio, motion, level;
uniform vec2 touch, sceneA, sceneB;

float hash(vec2 p) {
  vec3 p3 = fract(p.xyx * .1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float noise(vec2 p) {
  vec2 i = floor(p), a = fract(p);
  a = a*a*(3.-2.*a);
  return mix(mix(hash(i),hash(i+vec2(1,0)),a.x),
             mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),a.x),a.y);
}
float wash(vec2 p) {
  return noise(p)*.5 + noise(p*2.13)*.26 + noise(p*5.45)*.15 + noise(p*13.8)*.09;
}
mat2 rotate(float theta) {
  float s=sin(theta), c=cos(theta);
  return mat2(c,-s,s,c);
}
vec3 printAt(sampler2D img, vec4 frame, vec2 coord) {
  return texture2D(img,frame.xy+(coord-.5)*frame.zw).rgb;
}
vec2 p, scale;
float len, grain, cell, beat;
vec3 develop(sampler2D img, vec4 frame, vec2 b, vec2 scene) {
  float shot=scene.x, start=scene.y;
  bool storm=start>=244. && start<275.;
  if (motion>0.) {
    if (shot==5. || shot==33.) {
      float haze = sin(uv.y*32.+time)*.5+.5;
      b.x+=.022*sin(uv.y*6.-time*1.4)*haze*smoothstep(.07,.32,abs(p.y));
    }
    if (shot>=21. && shot<=24.) {
      vec2 bleed = vec2(noise(p*9.+time*.4),noise(p*12.-time*.31))-.5;
      b+=bleed*(.048+beat*.04)*smoothstep(.09,.6,len);
      float drip=noise(vec2(floor(p.x*94.),9.));
      b.y-=pow(drip,9.)*smoothstep(.1,.64,len)*(.22+.15*sin(3.*time+11.*p.x));
    }
    if (storm && shot!=23.) {
      float panic = smoothstep(244.,274.,time);
      float local=time-start;
      vec2 q=(b-.5)*scale;
      float swirl = .09*sin(time*3.+len*11.) * (panic+.3);
      if (shot==28.) swirl += local*local*(.022+.089*smoothstep(.03,.9,len));
      q = rotate(swirl)*q;
      q *= 1.-(.5+.5*sin(23.*len-time*(4.+panic*4.)))*(.04+.17*panic);
      q.x += (noise(vec2(floor(uv.y*90.),floor(time*11.)))-.5)*.03*panic;
      b = .5+q/scale;
      if(shot==28.) b = 1.-abs(mod(b,2.)-1.);
    }
    vec2 d=(uv-touch)*scale;
    b+=d/scale*exp(-dot(d,d)*12.)*(.055+.033*sin(26.*length(d)-time*3.));
    float boil=noise(floor(time*10.)*.37+p*123.);
    b+=(boil-.5)*vec2(.002,.0015);
  }
  vec3 color = printAt(img,frame,b);
  if (motion>0.) {
    if(shot==2.||shot==4.||shot==5.||shot==14.||shot==16.||shot==19.||shot==20.) {
      float ray = fract(time*(shot==14.?.4:.214)) * 2.8 - .8;
      float light = exp(-pow(abs((uv.x+.38*uv.y-ray)*6.),2.));
      color *= .87+light*.38;
      color += light * vec3(.068,.096,.14);
    }
    if(shot==6. || shot==10. || shot==39. || shot==40.) {
      float warmth = .5+.5*sin(time*2.1);
      color += vec3(.11,.13,.15)*warmth*exp(-len*5.);
    }
    if (storm) {
      float smear = smoothstep(244.,274.,time)*.04;
      color.r = mix(color.r,printAt(img,frame,b+p*smear).r,.56);
      color.b = mix(color.b,printAt(img,frame,b-p*smear).b,.56);
    }
  }
  float grey=dot(color,vec3(.29,.59,.12));
  float pigment=clamp((color.r-color.b)*2.,0.,1.);
  vec3 silver=vec3(.78,.929,1.04)*grey;
  silver+=vec3(.21,.075,-.035)*grey*grey;
  float preserve=step(.14,color.r-color.g)*.57;
  if(shot==24. || shot==9. || shot==10. || shot==39.) preserve=.62*pigment;
  preserve*=1.-.71*smoothstep(29.6,29.9,time)*(1.-smoothstep(39.,39.3,time));
  color=mix(silver,color,.07+preserve);
  if (motion>0.) {
    float paper=noise(p*219.+floor(time*8.)*.46);
    float f=sin((p.y*.95+p.x*.32)*890.+11.*paper+sin(p.x*50.+time)*3.);
    float shade=smoothstep(.12,.92,grey)*(1.-smoothstep(.65,.98,grey));
    color+=shade*(f*.09+.18*(cell-.5));
    float phase=smoothstep(110.,123.,time)*(1.-smoothstep(148.,161.,time));
    if(phase>0.){
      vec2 grid=rotate(.38)*p*70.;
      float dist=length(fract(grid)-.5);
      float fleck=smoothstep(dist-.045,dist+.045,sqrt(grey)*.62);
      color=mix(color,vec3(fleck)*vec3(.74,.87,1.),phase*(.4+beat*.35));
    }
    if ((start<118. || start>=279.) && shot>0.) {
      float current=wash(p*3.3+vec2(time*.12,-time*.15));
      float sweep=sin(p.x*3.1+uv.y*1.75+time*1.12+current*4.2);
      float veil=smoothstep(.13,.93,sweep+beat*.32);
      float depth=smoothstep(.08,.37,len);
      float strength=.31+.58*depth;
      if(shot==1.||shot==4.||shot==8.||shot==9.||shot==32.||shot==35.||shot==38.){
        float relief=grey+.19*(paper-.5);
        float stripe=sin(27.*relief+current*7.+time*1.4);
        float ridges=smoothstep(.25,.9,stripe)*smoothstep(.035,.29,relief);
        vec3 scratched=mix(vec3(.009,.023,.039),vec3(.77,.88,.96),ridges);
        color=mix(color,scratched,veil*strength*.63);
      } else if(shot==3.||shot==6.||shot==12.||shot==29.||shot==31.||shot==36.||shot==37.) {
        float etch=grey+grain*.23-.1;
        float rows=sin(p.y*642.+p.x*180.+current*19.);
        float frost=smoothstep(.16,.43,etch+.088*rows);
        vec3 block=mix(vec3(.006,.012,.02),vec3(.72,.88,.98),frost);
        color=mix(color,block,veil*strength*.84);
      } else if(shot!=40.) {
        float tideLine=sin(p.x*9.+p.y*4.-time*.84+current*8.);
        float dots=step(.55-.34*grey,length(fract(rotate(.74)*p*133.)-.5));
        vec3 flecks=vec3(.64,.80,.95)*dots*sqrt(grey);
        float matte=.45+.55*smoothstep(-.8,.9,tideLine);
        color=mix(color,flecks,matte*strength*veil);
      }
    }
    if(start>160. && start<244.){
      float washout=sin(uv.x*3.5+uv.y*.5+time*.81+noise(p*4.)*.8);
      float threshold=smoothstep(.88,.99,washout);
      float bleached=smoothstep(.16,.45,grey+(cell-.5)*.22);
      float strength=smoothstep(176.,219.,time)*(.2+.8*smoothstep(.15,.38,len));
      color=mix(color,vec3(.61,.76,.82)*(1.-bleached),threshold*.83*strength);
    }
    if(storm) {
      float cut=smoothstep(.17,.32,grey+.25*(grain-.5));
      float gouge=step(.72,noise(vec2(p.y*140.,time*4.)));
      vec3 screenInk=mix(vec3(.015),vec3(.77,.83,.86),cut);
      screenInk=mix(screenInk,vec3(.81,.055,.047),min(1.,pigment+gouge*.22));
      color=mix(color,screenInk,.54);
    }
  }
  return color;
}
void main() {
  scale = vec2(ratio,1.);
  p = (uv-.5)*scale;
  len = length(p);
  grain = hash(floor(gl_FragCoord.xy)+floor(mod(time,20.)*12.)*7.);
  cell = hash(floor(gl_FragCoord.xy/2.));
  beat = level*motion;
  float m = amount;
  float tide = 4.*m*(1.-m);
  vec2 a=uv, b=uv;
  float edge = 0.;
  if (motion>0.) {
    if (amount>0. && amount<1.) {
      if (style==1. || style==3.) {
        float pigment = wash(p*4. + sceneB.y*.09);
        float front = len/max(1.,ratio)*.81 + pigment*.73 + (cell-.5)*.081;
        float v = mix(-.14,1.48,m)-front;
        m = smoothstep(-.045,.045,v);
        vec2 spread = (vec2(pigment,noise(p*18.+time))-.5)*tide;
        a += spread*.31;
        b -= spread*.23;
        edge = (1.-smoothstep(.002,.093,abs(v)))*tide;
        if (style==3.) {
          a=.5+rotate(-tide*.29)*(a-.5)*(1.-.30*tide);
          b=.5+rotate(tide*.24)*(b-.5)*(1.-.24*tide);
        }
      } else if (style==2.) {
        float point = amount*1.9-.35-uv.x-uv.y*.21;
        point+=.12*tide*(noise(vec2(uv.y*98.,time))-.5);
        m = smoothstep(-.09,.09,point);
        edge = (1.-smoothstep(0.,.08,abs(point)))*tide;
        a.x-=amount*.62;
        b.x+=(1.-amount)*.57;
      } else if(style==4.) {
        float gaps=abs(uv.x-.5);
        float v=amount*.63-.05-gaps+.021*noise(vec2(uv.y*124.,time));
        m=smoothstep(-.015,.015,v);
        a.x-=sign(p.x)*amount*.48;
        b=.5+(b-.5)*(.6+.4*amount);
        edge=(1.-smoothstep(.0,.024,abs(v)))*tide;
      } else if(style==5.) {
        float v=amount*1.27-.13-len/max(1.,ratio)-.075*noise(p*12.);
        m=smoothstep(-.048,.048,v);
        edge=(1.-smoothstep(.0,.071,abs(v)))*tide;
        a=.5+(a-.5)*(1.-.96*amount);
        b=.5+rotate(.18*tide)*(b-.5)*(1.+(1.-amount)*2.3);
      } else if(style==6.) {
        float lid=(abs(p.y)+p.x*p.x*.12/ratio);
        m=step(.5,amount);
        float band=abs(2.*amount-1.)*.87-lid;
        a.y+=.06*tide;
        b.y-=.06*tide;
        edge=1.-smoothstep(0.,.07,band);
      } else {
        a = .5 + (a-.5)*(1.-tide*.03);
        b = .5 + (b-.5)*(1.-tide*.03);
      }
    }
  }
  vec3 color;
  if (m<=0.) color = develop(before,frameA,a,sceneA);
  else {
    color = develop(after,frameB,b,sceneB);
    if (m<1.) color = mix(develop(before,frameA,a,sceneA),color,m);
  }
  if(style==6.) color*=1.-edge;
  else if(style==1.) color*=1.-.85*edge;
  else color+=edge*vec3(.28,.37,.47);
  if (motion>0.) {
    float grey=dot(color,vec3(.29,.59,.12));
    if(style!=6. && style!=4.){
      vec3 ash=vec3(1.-smoothstep(.12,.53,grey+grain*.14));
      color=mix(color,ash,edge*(style==3.?.88:.45));
    }
    color+=color*(.15*beat);
  }
  color *= 1.-.47*smoothstep(.29,1.1,len);
  color += (grain-.5)*.089;
  gl_FragColor=vec4(color,1.);
}`

export function lens(canvas) {
  const gl = canvas.getContext('webgl',{alpha:false,antialias:false,depth:false,powerPreference:'low-power'})
  if (!gl) return
  const program = gl.createProgram()
  for (const [kind,source] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]) {
    const shader = gl.createShader(kind)
    gl.shaderSource(shader,source)
    gl.compileShader(shader)
    if (!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader))
    gl.attachShader(program,shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program))
  gl.useProgram(program)
  const position = gl.getAttribLocation(program,'position')
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
  gl.enableVertexAttribArray(position)
  gl.vertexAttribPointer(position,2,gl.FLOAT,false,0,0)
  const uniforms = {}
  for (let i=0;i<gl.getProgramParameter(program,gl.ACTIVE_UNIFORMS);i++) {
    const {name} = gl.getActiveUniform(program,i)
    uniforms[name] = gl.getUniformLocation(program,name)
  }
  const cache = new Map()
  function bind(unit,image) {
    gl.activeTexture(gl.TEXTURE0+unit)
    const old = cache.get(image)
    const texture = old?.texture || gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D,texture)
    if (old && old.frame===image.frame) return
    if(!old) {
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)
    }
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image)
    cache.set(image,{texture,frame:image.frame})
  }
  gl.uniform1i(uniforms.before,0)
  gl.uniform1i(uniforms.after,1)
  return (a,b,values,touch) => {
    for(const [image,{texture}] of cache) {
      if (image!==a.image && image!==b.image) {
        gl.deleteTexture(texture)
        cache.delete(image)
      }
    }
    gl.viewport(0,0,canvas.width,canvas.height)
    bind(0,a.image)
    bind(1,b.image)
    gl.uniform4fv(uniforms.frameA,a.frame)
    gl.uniform4fv(uniforms.frameB,b.frame)
    gl.uniform2f(uniforms.sceneA,a.shot,a.start)
    gl.uniform2f(uniforms.sceneB,b.shot,b.start)
    gl.uniform2fv(uniforms.touch,touch)
    for (const key in values) gl.uniform1f(uniforms[key],values[key])
    gl.drawArrays(gl.TRIANGLES,0,3)
  }
}
