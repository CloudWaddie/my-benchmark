import * as T from 'three'

const fragmentShader=`
  uniform sampler2D now,then;
  uniform float time,memory,ending,motion,fade;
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
    float leak=hash(vec2(floor(time*7.),1.));
    vec2 old=x+motion*vec2(.0013*(leak-.5),.0015*sin(time*15.));
    vec3 b=memory<1.?texture2D(now,x).rgb:vec3(0.);
    vec3 a=memory>0.?texture2D(then,old).rgb:vec3(0.);
    float luminance=dot(b,vec3(.23,.71,.06));
    b=mix(vec3(luminance),b,.84)*vec3(.88,.986,1.065);
    a*=vec3(1.145,1.023,.844);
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
    col+=mist*vec3(.047,.035,.019)*disc*(1.-ending);
    col+=vec3(.48,.32,.15)*(edge+rise*.51*pow(wave,9.));
    col=sqrt(max(vec3(.0001),col));
    col=(col-.415)*1.135+.422;
    col+=vec3(.012,.022,.033);
    float corners=smoothstep(.08,.82,r);
    col*=1.-(.27+.14*ending)*corners;
    col+=grain*(.051+mask*.047);
    col*=1.-fade;
    gl_FragColor=vec4(col,1.);
  }`
export function lens(renderer){
  const targets=[0,1].map(()=>new T.WebGLRenderTarget(1,1,{colorSpace:T.SRGBColorSpace}))
  const sun=new T.Vector3()
  const uniforms={
    now:{value:null},then:{value:null},time:{value:0},ending:{value:0},memory:{value:0},fade:{value:0},
    ratio:{value:new T.Vector2()},sun:{value:new T.Vector2()},motion:{value:1}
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
