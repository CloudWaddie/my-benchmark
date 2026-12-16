export const transitions=['paper','scan','fold','punch','spiral','slide','spill','roll','rip']
export const shade=`
const vec3 stock=vec3(.986,.95,.86);
const vec3 coal=vec3(.063,.055,.042);
const vec3 hot=vec3(1.,.239,.041);
float screenDot(vec2 pos,float ink,float freq,float angle){
  vec2 s=fract(turn(angle)*pos*freq)-.5;
  return 1.-smoothstep(.54*ink-.055,.54*ink+.055,length(s));
}
vec3 grade(sampler2D tex,vec4 crop,vec2 p,vec3 shot){
  if(shot.x==0.)return stock;
  float id=shot.x;
  float t=time*motion;
  float age=motion*max(0.,time-shot.y);
  vec2 v=p,q=(p-.5)*scale;
  float tow=clamp(length(q)*1.6,0.,1.);
  float stress=step(15.,id)*(1.-step(19.,id));
  float warmth=step(5.,id)*(1.-step(10.,id))+step(32.,id)*(1.-step(35.,id));
  float distanceToHand=length((hand-p)*scale);
  float dent=(1.-smoothstep(.01,.17,distanceToHand))*press;
  v+=(hand-p)*dent*.32;
  float drag=noise(vec2(floor(430.*q.y),floor(t*16.)));
  v.x+=(drag-.5)*(.0015+.016*stress*beat);
  float tick=floor(t*13.);
  v.y+=(rand(vec2(tick,17.))-.5)*(.0008+stress*.006)*motion;
  float swoop=sin(t*1.57+q.x*4.+q.y*2.);
  v+=warmth*.012*tow*sin(q.yx*11.+t)*motion;
  if(id==8.||id==9.)v.x+=.016*sin(q.y*46.+t*3.)*tow*motion;
  if(id>=23.&&id<=29.){
    float tear=fract(t*.21-p.y);
    v.x+=.009*exp(-32.*tear)*sin(t*5.)*motion;
  }
  vec3 base=readFrame(tex,crop,v);
  vec2 off=vec2(1.9+.9*swoop,1.1)*(1.+stress*beat*5.+warmth*1.7)/size;
  vec3 offset=readFrame(tex,crop,v+off);
  float ink=1.-lum(base), red=smoothstep(.11,.43,base.r-base.g);
  float edge=abs(lum(offset)-lum(base));
  float pressDot=screenDot(q,ink+.02, min(181.,size.y*.3),.58);
  float stripes=sin(q.y*820.+q.x*112.+swoop*.8);
  float grit=noise(q*vec2(85.,12.)+t*.025);
  vec3 color=mix(base,mix(stock,coal,pressDot),(.16+.13*grit)*(1.-red));
  color=mix(color,hot,edge*(.23+.27*stress+.12*warmth));
  if(id>=5.&&id<=9.){
    vec2 d=q+vec2(.04,.02)*sin(.75*t);
    float groove=sin(840.*length(d)-t*2.);
    color*=1.+.058*groove*tow;
    color+=vec3(.105,.064,.023)*tow*max(0.,swoop);
  }else if(id>=10.&&id<=14.){
    float stitch=smoothstep(.62,.95,cos(q.x*680.)*sin(q.y*130.));
    color=mix(color,coal,stitch*.16*(1.-red));
    color*=.984+.046*stripes;
  }else if(stress>0.){
    float push=smoothstep(204.,267.98,time);
    float jump=pow(smoothstep(.12,.98,sound.z),2.)*push;
    vec3 slip=readFrame(tex,crop,v+vec2(.018,.12)*jump);
    color=mix(color,slip,.4*jump*tow);
    color=mix(color,hot,.55*edge*push);
    color*=1.-.2*step(.9,drag)*push;
  }else if(id>=19.&&id<30.){
    float tube=pow(max(0.,cos(p.y*20.+t*.85)),18.);
    color*=1.-.05*tube;
    color+=vec3(-.031,.012,.04)*(1.-red)*grit;
  }else if(id>=30.&&id<32.){
    color=mix(color,mix(stock,coal,smoothstep(.47,.55,ink+.12*(grain-.5))),.24*(1.-red));
  }else if(id>=32.&&id<=34.){
    float heat=smoothstep(466.,493.,time);
    float spread=cloud(4.*q+vec2(age*.24,age*-.09));
    color=mix(color,vec3(1.,.52,.21),.28*heat*spread*(1.-ink));
    color=mix(color,hot,edge*heat*.7);
  }else if(id>34.){
    color=mix(color,vec3(lum(color)),.2*(1.-red));
    if(id==37.)color=mix(color,stock,smoothstep(537.1,539.78,time));
  }
  color=mix(color,hot,dent*screenDot(q,.84,64.,.67));
  return color;
}
void splice(inout vec2 a,inout vec2 b,inout float m,inout vec3 bright){
  float u=amount*amount*(3.-2.*amount),s=transition,e=u*(1.-u)*4.;
  float j=cloud(px*13.+newShot.y*.31)-.5;
  float d=u*1.4-.2-uv.y,w=.006;
  if(s==0.){
    d+=e*(j*.68+.06*grain);
    w=.033;
  }else if(s==1.||s==5.){
    d=u*1.42-.21-uv.x+(uv.y-.5)*(s==5.?.32:.05);
    a.x-=.11*e;b.x+=.16*e;
    if(s==1.)bright+=vec3(.83,.075,.008)*exp(-abs(d)*60.)*e;
  }else if(s==2.){
    d=u*.76-.13-abs(uv.x-.5);
    float roll=1.-smoothstep(0.,.12,abs(d));
    a.x+=roll*sign(px.x)*.086*e;
    bright-=.36*roll*e;
  }else if(s==3.){
    vec2 tile=px*8.;
    d=1.56*u-.1-.62*length(floor(tile)+.5)/max(4.,scale.x*4.)-.48*length(fract(tile)-.5);
    d=mix(d,1.,smoothstep(.89,1.,u));
    w=.016;
  }else if(s==4.){
    float angle=atan(px.y,px.x+.00001)+u*6.28;
    d=1.5*u-.27-l/max(scale.x,1.)+.17*e*sin(angle*3.+l*18.);
    a=.5+turn(e*.46)*px/scale;
    b=.5+turn(-e*.28)*px/scale;
  }else if(s==6.){
    d=1.55*u-.21-l/max(scale.x,1.)+e*(j*.47+.05*grain);
    w=.023;
  }else if(s==7.){
    d+=e*(.16*sin(uv.x*4.)+.047*uv.x);
    a.y-=.27*e;b.y+=.17*e;
    bright-=.23*e*exp(-abs(d)*16.);
  }else{
    d+=e*(.12*j+.12*(uv.x-.5)+.018*grain);
    a.y-=.096*e;b.y+=.043*e;
  }
  m=smoothstep(-w,w,d);
  float tear=1.-smoothstep(w,w+.009,abs(d));
  bright+=e*tear*(s==8.?vec3(.89,.86,.72):vec3(.6,.09,.005));
}
vec3 finishPrint(vec3 col){
  col*=1.-.088*smoothstep(.21,1.,l);
  return col+(grain-.5)*.092+(paper-.5)*.064;
}`
