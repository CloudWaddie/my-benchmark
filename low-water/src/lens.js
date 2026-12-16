import * as T from 'three'

const fragmentShader=`
  uniform sampler2D now,then;
  uniform float time,memory,ending,motion,fade,softLevel;
  uniform vec2 ratio,sun;
  varying vec2 v;
  float hash(vec2 p){
    vec3 a=fract(p.xyx*.1031);
    a+=dot(a,a.yzx+33.33);
    return fract((a.x+a.y)*a.z);
  }
  float ripple(vec2 p){
    vec2 a=p;
    for(int i=1;i<=3;i++){
      float k=float(i);
      a+=sin(a.yx*k+vec2(.46,-.67)*k*time)*(.88/k);
    }
    return 1.-abs(sin(a.x+a.y));
  }
  float motes(vec2 p,float speed){
    p+=vec2(.21*sin(.6*time*speed+p.y),-.19*time*speed);
    vec2 cell=floor(p);
    float seed=hash(cell);
    vec2 center=.5+.27*sin(vec2(38.,91.)*seed+time*vec2(.48,.65));
    float d=length(fract(p)-center);
    float radius=.017+.168*pow(seed,4.);
    float disk=1.-smoothstep(.6*radius,1.12*radius,d);
    return (disk*(1.-.78*seed)+.23*exp(-d*11.))*(.5+.5*sin(41.*seed+time*1.2));
  }
  vec3 summer(vec2 x,vec2 q,float r){
    float swaying=sin(time*.76+q.x*3.+q.y*.8);
    vec2 drift=vec2(sin(q.y*21.+time*.93),cos(q.x*18.-time*.72));
    vec2 old=x+motion*(.0014+.009*r*r)*drift;
    vec2 bleed=q/ratio*(.001+.011*r*r);
    vec3 focus=texture2D(then,old).rgb;
    focus.r=texture2D(then,old+bleed).r;
    focus.b=texture2D(then,old-bleed).b;
    vec3 soft=textureLod(then,old,softLevel-1.45).rgb;
    vec3 halo=textureLod(then,old,softLevel+.5).rgb;
    vec3 air=textureLod(then,old,softLevel+2.1).rgb;
    float rim=smoothstep(.12,.66,r);
    vec3 light=mix(focus,soft,.13+.51*rim);
    float bloom=dot(halo,vec3(.36,.53,.11));
    float sunbeam=pow(.5+.5*sin(q.x*19.-q.y*8.+swaying*2.),4.);
    light*=vec3(1.24,1.064,.89);
    light+=(.48+.17*swaying)*halo*vec3(1.,.87,.67);
    light+=vec3(1.,.62,.29)*(.066+.082*sunbeam+.24*bloom)*(.34+air.r);
    light+=air*vec3(.28,.19,.115);
    light+=vec3(.041,.018,.023)*(.64+rim);
    light+=vec3(1.,.73,.32)*(.61*motes(q*8.,.57)*rim+1.36*motes(q*24.,1.32));
    return light/(1.+.34*light);
  }
  void main(){
    vec2 p=v-.5;
    vec2 q=p*ratio;
    float r=length(q);
    float grain=hash(gl_FragCoord.xy+mod(floor(time*18.),71.)*9.)-.5;
    float rise=memory*(1.-memory)*4.;
    float wave=rise>0.?ripple(q*4.2):0.;
    float front=memory*1.75-r-.11+rise*.15*(wave-.5);
    float mask=smoothstep(-.12,.2,front);
    if(memory<.002||memory>.998)mask=memory;
    float edge=rise*exp(-abs(front)*13.);
    vec2 x=v+motion*rise*(.003+.019*edge)*vec2(sin(q.y*53.+wave),cos(q.x*25.-time));
    vec3 b=memory<1.?texture2D(now,x).rgb:vec3(0.);
    vec3 a=memory>0.?summer(x,q,r):vec3(0.);
    float luminance=dot(b,vec3(.23,.71,.06));
    b=mix(vec3(luminance),b,.84)*vec3(.88,.986,1.065);
    vec3 col=mix(b,a,mask);
    vec2 rays=(sun-v)*.09;
    float mist=0.;
    if(sun.y>-.3&&sun.y<1.4){
      for(int i=1;i<6;i++){
        vec2 pt=x+rays*(float(i)+grain*.37);
        float g=mask>.5?texture2D(then,pt).g:texture2D(now,pt).g;
        mist+=smoothstep(.59,.93,g);
      }
    }
    float disc=exp(-3.8*length((v-sun)*ratio));
    col+=mist*vec3(.047,.035,.019)*disc*(1.-ending)*(1.+mask*1.5);
    col+=vec3(.48,.32,.15)*(edge+rise*.51*pow(wave,9.));
    col=sqrt(max(vec3(.0001),col));
    col=(col-.415)*1.135+.422;
    col+=vec3(.012,.022,.033);
    float corners=smoothstep(.08,.82,r);
    col*=1.-(.27+.14*ending-.22*mask)*corners;
    col+=grain*(.051+mask*.01);
    col*=1.-fade;
    gl_FragColor=vec4(col,1.);
  }`
export function lens(renderer){
  const targets=[0,1].map(()=>new T.WebGLRenderTarget(1,1,{colorSpace:T.SRGBColorSpace}))
  targets[1].texture.generateMipmaps=true
  targets[1].texture.minFilter=T.LinearMipmapLinearFilter
  const sun=new T.Vector3()
  const uniforms={
    now:{value:null},then:{value:null},time:{value:0},ending:{value:0},memory:{value:0},fade:{value:0},
    ratio:{value:new T.Vector2()},sun:{value:new T.Vector2()},motion:{value:1},softLevel:{value:4}
  }
  const plane=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    uniforms,fragmentShader,depthTest:false,depthWrite:false,
    vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`
  }))
  const flat=new T.OrthographicCamera(-1,1,1,-1,0,1)
  function resize(w,h){
    renderer.setSize(w,h,false)
    for(const target of targets)target.setSize(w,h)
    uniforms.ratio.value.set(w/Math.max(w,h),h/Math.max(w,h))
    uniforms.softLevel.value=Math.max(2.5,Math.log2(Math.max(w,h)*.018))
  }
  function draw(scene,camera,setup,time,memory,ending,fade,reduced){
    const one=memory<=.001,other=memory>=.999
    for(let i=other?1:0;i<=(one?0:1);i++){
      setup(i)
      renderer.setRenderTarget(targets[i])
      renderer.render(scene,camera)
    }
    uniforms.now.value=targets[other?1:0].texture
    uniforms.then.value=targets[one?0:1].texture
    uniforms.time.value=reduced?0:time
    uniforms.motion.value=+!reduced
    uniforms.ending.value=ending
    uniforms.memory.value=memory
    uniforms.fade.value=fade
    sun.set(-.29,.26,-.921).add(camera.position).project(camera)
    uniforms.sun.value.set(.5+.5*sun.x,sun.z>1?-10:.5+.5*sun.y)
    renderer.setRenderTarget(null)
    renderer.render(plane,flat)
  }
  return {resize,draw}
}
