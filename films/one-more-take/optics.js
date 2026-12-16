export const transitions=['iris','stripe','melt','water','curtain','chalk','fold','bow','keys','flare','shards','shut','cloud']
export const shade=`
float bands(vec2 p,float t){
  vec2 q=turn(.35)*p;
  float ink=sin(217.*q.y+2.*sin(q.x*11.+t))+sin(212.*q.x+sin(q.y*20.-t));
  return ink*.22+.5;
}
float caustic(vec2 v,float t){
  vec2 a=v*6.4;
  for(int i=1;i<4;i++){
    float f=float(i);
    a+=sin(a.yx*f+t*f*vec2(.56,-.54))*(1.31/f);
  }
  return pow(clamp(1.-abs(sin(a.x+a.y)),0.,1.),5.);
}
vec3 grade(sampler2D tex,vec4 crop,vec2 p,vec3 shot){
  float id=shot.x;
  if(id==0.)return vec3(0.);
  float t=time*motion, local=max(0.,time-shot.y)*motion;
  vec2 q=(p-.5)*scale;
  float r=length(q);
  vec2 v=p;
  float edge=smoothstep(.1,.72,r);
  float bruise=cloud(q*3.+vec2(t*.12,-t*.21));
  bool pool=(id>=24.&&id<=33.);
  bool tape=(id<4.||id==39.||id==40.||id==53.);
  bool fever=(id>=16.&&id<=19.);
  bool orchestra=id>=48.&&id<=51.;
  bool scratch=id>=20.&&id<=23.;
  vec2 rip=(p-hand)*scale;
  v+=rip/scale*press*exp(-8.*dot(rip,rip))*sin(length(rip)*40.-t*4.)*.113;
  if(pool||id==50.||id==3.){
    float tide=id>=27.&&id<=30.?.028:.011;
    v.y+=tide*(.25+edge)*sin(q.x*18.+time*.96+q.y*10.)*motion;
    v.x+=tide*(.32+edge)*sin(q.y*34.+time*1.3+bruise)*motion;
  }
  if(tape||id==41.||id==42.){
    float band=1.-smoothstep(.0,.027,abs(fract(t*.186)-p.y));
    v.x+=(noise(vec2(q.y*44.,t*3.))-.5)*(.003+band*.032)*motion;
  }
  if(fever){
    float growth=smoothstep(150.,189.8,time)*(1.-smoothstep(190.,191.,time));
    float distortion=growth*edge*.36*motion;
    v=.5+(turn(distortion*sin(r*8.-local*3.))*q/scale)*(1.-distortion*.47);
  }
  if(scratch){
    v.x+=motion*(noise(vec2(floor(q.y*35.),t*2.))-.5)*.07*edge;
  }
  vec3 col=readFrame(tex,crop,v);
  float grey=lum(col);
  float chalk=rand(floor(gl_FragCoord.xy*.75)+floor(9.*t));
  if(id>=4.&&id<=15.){
    float windowLight=.5+.5*cos(11.*q.x+5.*q.y-1.6*t+bruise*.8);
    col+=vec3(.22,.14,.048)*pow(windowLight,4.)*(.2+.8*grey);
    float pencil=smoothstep(.2,.9,(bands(q*2.5,t)+paper*.28)-grey*.39);
    col*=1.-pencil*(.13+bruise*.25);
    if(id==8.||id==13.||id==14.){
      float d=sin(q.y*2.1+q.x*4.-t*1.2+bruise*6.);
      vec2 grid=turn(.72)*q*137.;
      float tint=1.-smoothstep(.0,.12,length(fract(grid)-.5)-grey*.65);
      col=mix(col,vec3(.93,.78,.56)*tint,.48*smoothstep(.25,.9,d));
    }
  }else if(tape){
    col*=.93+.057*sin(gl_FragCoord.y*2.7);
    col.b+=.038;
    col+=vec3(.11,.18,.19)*pow(bruise,4.);
    if(id==53.) col*=1.-smoothstep(7.5,8.92,time-shot.y);
  }else if(fever||scratch){
    float offset=(.015+.04*beat)*edge;
    vec3 ghost=readFrame(tex,crop,v+vec2(offset,offset*.4));
    float holes=smoothstep(.17,.59,grey+paper*.15);
    float ink=step(.61,bands(q+bruise*.02,t)+paper*.3);
    vec3 printA=mix(vec3(.024,.024,.027),vec3(1.,.87,.63),holes);
    printA=mix(printA,vec3(.96,.17,.05),max(0.,ghost.r-grey)*.98);
    col=mix(col,printA,.42+.29*ink);
    if(fever){
      col.r=mix(col.r,ghost.r,.53);
      col+=vec3(.85,.39,.08)*pow(max(0.,1.-abs(sin(20.*r-t*2.5))),18.)*beat*edge;
    }
  }else if(pool||id==50.){
    float wet=caustic(q,t);
    float highlight=pow(max(0.,1.-p.y),2.);
    col+=vec3(.24,.66,.63)*wet*(.10+.4*highlight+.28*grey);
    float lines=sin((q.x+.16*q.y)*27.+sin(q.x*35.+t*.6));
    col+=vec3(.22,.56,.51)*highlight*(.5+lines*.5)*.26;
    if(id==28.||id==29.||id==30.||id==33.){
      col=mix(col,vec3(.036,.50,.73)*sqrt(grey),.25);
      col.b+=.12*edge*bruise;
    }
    float high=exp(-pow(abs((time-302.)*.49),2.))+exp(-pow(abs((time-248.)*.88),2.));
    col+=vec3(.31,.18,.07)*high*exp(-2.*r)*smoothstep(.18,.7,grey);
    if(id==32.||id==50.)col+=vec3(.21,.09,.024)*beat*(.7+wet)*smoothstep(.08,.7,grey);
  }else if(id>=34.&&id<=37.){
    float drift=smoothstep(.31,.75,bruise+.18*(paper-.5));
    vec3 slate=mix(vec3(.015,.044,.056),vec3(.93,.90,.74),smoothstep(.10,.86,grey+.18*chalk));
    col=mix(col,slate,.42+.42*drift);
  }else if(id>=41.&&id<=46.){
    vec3 blue=vec3(.56,.89,1.0)*sqrt(grey);
    float expose=smoothstep(.59,.87,bruise+sin(t*.83+3.*q.x)*.18);
    vec3 cyan=mix(blue,vec3(.82,.93,.97)*(1.-grey),expose*edge*.94);
    col=mix(col,cyan,id==44.?.33:.63);
    if(id==45.||id==46.) col+=vec3(.48,.26,.06)*smoothstep(430.,449.,time)*grey;
  }
  if(orchestra) {
    float rise=smoothstep(460.,499.,time)*(1.-smoothstep(503.61,504.,time));
    vec2 path=vec2(.016*sin(t*1.66),.021*cos(t*.86))*motion;
    float imprint=lum(readFrame(tex,crop,v+path));
    col+=vec3(.94,.5,.11)*abs(imprint-grey)*rise;
    col+=vec3(.23,.13,.04)*rise*(.47+beat);
    col=mix(col,vec3(.65,.8,.84)*grey,.8*smoothstep(504.,504.3,time));
  }
  return col;
}
void splice(inout vec2 a,inout vec2 b,inout float m,inout vec3 bright){
  float s=transition,u=amount,e=4.*u*(1.-u);
  float curve=u*u*(3.-2.*u);
  float line=uv.x+.18*(uv.y-.5);
  float d=0.,radius=.085;
  vec2 q=px;
  float n=cloud(px*6.+newShot.y*.47)-.5;
  float flow=e*(n+.23*paper-.11);
  if(s==0.){
    d=curve*1.22-.12-l/max(scale.x,1.)+.06*flow;
    a=.5+(a-.5)*(1.-.29*e);
    b=.5+(b-.5)*(1.+.27*e);
  }else if(s==1.||s==7.){
    d=1.62*curve-.31-line+flow*.16;
    float slant=s==7.?.43:.0;
    a-=vec2(e*.22,-slant*e*.32);b+=vec2(e*.22,-slant*e*.32);
    radius=.034;
  }else if(s==2.||s==5.||s==12.){
    d=curve*1.9-.42-uv.y+flow*.9;
    a.y+=flow*.43;b.y-=flow*.35;
    a.x+=flow*.21;b.x-=flow*.15;
    if(s==5.)radius=.045;
    if(s==12.)radius=.22;
  }else if(s==3.){
    d=curve*1.44-.22-uv.y+flow*.42;
    float rip=e*.044*sin(q.x*18.+u*9.+7.*n);
    a+=vec2(rip*1.31,rip-e*.15);b+=vec2(rip*.7,rip+e*.15);
  }else if(s==4.||s==11.){
    float fold=s==4.?abs(uv.x-.5):abs(uv.y-.5);
    d=.74*curve-.12-fold;
    if(s==4.)a.x-=sign(px.x)*.36*e;
    else b.y-=sign(px.y)*.054*e;
    radius=.048;
  }else if(s==6.||s==8.){
    float bar=floor(uv.x*(s==6.?5.:28.));
    float shift=rand(vec2(bar,newShot.y));
    d=curve*2.-.5-uv.y+e*(shift-.5)*.91;
    a.y-=e*shift*.35;b.y+=e*(1.-shift)*.37;
    radius=.03;
  }else if(s==9.){
    d=curve*1.8-.4-uv.x+flow*.35;
    radius=.24;
    bright=vec3(.58,.47,.24)*e*e;
  }else{
    vec2 g=floor(turn(.44)*q*19.);
    float shard=rand(g);
    d=curve*1.56-.28-shard;
    a=.5+turn(.45*e*shard)*(a-.5)*(1.-.6*e);
    b=.5+turn(-.4*e*shard)*(b-.5)*(1.+.63*e);
    radius=.15;
  }
  m=smoothstep(-radius,radius,d);
  float burn=(1.-smoothstep(.0,radius+.018,abs(d)))*e;
  bright+=(s==3.||s==12.?vec3(.13,.42,.56):vec3(.56,.24,.10))*burn;
}
vec3 finishPrint(vec3 col){
  col*=1.-.38*smoothstep(.27,1.08,l);
  col*=.98+.108*beat;
  col+=(grain-.5)*.098+(paper-.5)*.028;
  return col;
}`
