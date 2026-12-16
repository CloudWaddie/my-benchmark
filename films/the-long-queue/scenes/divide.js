const B='#101112', P='#ede9da', O='#ff4b16', G='#b3b1a7'
const {sin,cos,PI}=Math
const mix=(a,b,t)=>a+(b-a)*t
const ease=(a,b,x)=>{
  const v=Math.min(1,Math.max(0,(x-a)/(b-a)))
  return v*v*(3-2*v)
}
const bump=(t,a,b,w)=>ease(a,a+w,t)*(1-ease(b-w,b,t))
const rand=i=>((Math.imul(i+371,1291163)^Math.imul(i+113,83492791))>>>0)/4294967296
const paths=new Map()
let dots,stock,printed=false
function path(d){
  if(typeof d!=='string') return d
  if(!paths.has(d)) paths.set(d,new Path2D(d))
  return paths.get(d)
}
export function release(){paths.clear();dots=null;stock=null;printed=false}

export function paint(c,id,t,pulse=0){
  function fill(d,col=B){c.fillStyle=col;c.fill(path(d))}
  function stroke(d,col=B,w=1){c.lineWidth=w;c.strokeStyle=col;c.stroke(path(d))}
  function rect(x,y,w,h,col=B){c.fillStyle=col;c.fillRect(x,y,w,h)}
  function dot(x,y,rx,ry=rx,col=B,a=0){
    c.beginPath();c.ellipse(x,y,rx,ry,a,0,PI*2);c.fillStyle=col;c.fill()
  }
  function move(x,y,s=1,r=0,sy=s){
    c.save();c.translate(x,y);if(r)c.rotate(r);c.scale(s,sy)
  }
  const end=()=>c.restore()
  function clip(d){c.save();c.clip(path(d))}
  function line(x,y,u,v,col=B,w=1){
    c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineWidth=w;c.strokeStyle=col;c.stroke()
  }
  function hatch(d,x,y,w,h,slant=.5,gap=4,weight=1,col=B){
    clip(d)
    c.beginPath()
    for(let i=-Math.abs(h*slant);i<w+Math.abs(h*slant);i+=gap){
      c.moveTo(x+i,y);c.lineTo(x+i+h*slant,y+h)
    }
    c.lineWidth=weight;c.strokeStyle=col;c.stroke()
    end()
  }
  function tint(){
    if(!dots){
      const tile=stock=typeof OffscreenCanvas==='function'?new OffscreenCanvas(128,128):document.createElement('canvas')
      tile.width=tile.height=128
      const ink=tile.getContext('2d')
      ink.fillStyle=B;ink.beginPath()
      for(let j=0;j<16;j++)for(let i=0;i<16;i++){
        const u=8*i+2+4*(j%2),v=8*j+4,R=1.56+rand(i*43+j*511)
        ink.moveTo(u+R,v);ink.arc(u,v,R,0,PI*2)
        if(u+R>128){ink.moveTo(u+R-128,v);ink.arc(u-128,v,R,0,PI*2)}
        if(u<R){ink.moveTo(u+R+128,v);ink.arc(u+128,v,R,0,PI*2)}
      }
      ink.fill()
      dots=c.createPattern(tile,'repeat')
    }
  }
  function screen(d,x,y,w,h,size=4){
    tint()
    dots.setTransform({a:size/8,d:size/8})
    fill(d,dots)
  }
  function bars(x,y,w,h,col=B,seed=23,pitch=2){
    for(let i=0;i<w;seed++){
      let k=(1+Math.floor(rand(seed*67)*3))*pitch
      rect(x+i,y,k,h,col)
      i+=k+(1+Math.floor(rand(seed*33)*3))*pitch
    }
  }
  function blink(times){
    return 1-.97*Math.max(...times.map(v=>bump(t,v,v+.23,.105)))
  }
  function coat(tom){
    if(!tom){
      fill('M-73 51L-131 160C-189 202 -303 208 -335 288L-411 841H216L159 436L114 241L72 183L49 84Z')
      fill('M-37 91L50 119L93 206L81 239L115 334L25 179Z',P)
      fill('M-90 70L12 123L99 272L-164 167Z')
      stroke('M-155 166L-115 174L-154 202L-30 291L58 395M-304 251Q-215 190 -163 420M-83 84L4 128L99 272',P,1.6)
      hatch('M-160 162L-91 76L6 129L95 271L-87 153ZM-311 273Q-211 189 -162 414L-209 338L-246 293Z',-320,70,430,350,-.35,4,.9,P)
      fill('M-299 259Q-230 203 -189 330Q-225 227 -299 259M-147 200L57 374L-94 240Z',P)
      fill('M38 138L75 168L86 211L116 254L141 379L78 237L93 204L66 191L56 161Z')
      for(let j=0;j<3;j++){
        dot(116+j*21,358+j*105,8,10,P)
        dot(114+j*21,357+j*105,7,9)
      }
    }else{
      const body='M-85 53L-133 147C-171 174 -252 181 -304 246Q-358 327 -352 580L-344 777H263L201 409Q175 258 90 167L61 90Z'
      fill(body,P);stroke(body,B,4)
      screen('M-346 626L-310 284Q-290 249 -257 251Q-311 308 -288 386L-207 320L-254 468L-202 745ZM-129 143L-94 100L43 220L-109 211Z',-350,90,390,656,5,1.32)
      fill('M-315 276C-265 200 -173 239 -153 348C-187 255 -244 215 -315 276M-199 264Q-150 321 -154 431L-131 387L-126 504Q-123 337 -199 264M-244 553L-145 446L-164 486ZM-109 122L-37 224L-62 212L64 328L50 291L108 378L76 231Z')
      stroke('M-318 266C-260 199 -178 182 -141 355M-144 415L-182 452M-304 553L-172 481M84 300L136 752M145 376L171 711M-116 404L54 390L54 414L-112 429Z',B,2)
      fill('M-112 430L49 415L-88 421ZM-135 130L-75 80L20 172L31 273L-57 202L-135 187Z',B)
      fill('M-132 182L-86 101L31 266L-54 194Z',P)
      hatch('M-124 182L-95 141L30 268L-61 194Z',-125,141,170,130,-.65,3,1)
      for(let j=0;j<3;j++)dot(122+j*10,372+j*110,5,7)
    }
  }
  function scarf(twist){
    move(14,117,1,twist)
    fill('M8 42L77 26L127 142L115 233L81 174Z',B)
    fill('M-7 27L72 28L118 153L116 217L82 165Z',O)
    fill('M63 71L111 135L115 207L102 141Z')
    for(let i=0;i<13;i++)line(82+i*2.6,164+i*4,84+i*2.6,170+i*4+rand(i)*9,O,1.6)
    end()
    fill('M-88 67Q-32 105 74 106L113 138L83 201L-5 161Z',B)
    fill('M-76 77Q-24 117 77 111L106 138L80 192L-8 152Z',O)
    fill('M-35 111Q-9 138 73 129L17 139L82 180L6 146Z')
    stroke('M18 120L87 124M39 141L80 164L98 139',B,1.3)
  }
  function profile(tom){
    return tom?
      'M-75 113L-76 58C-127 -2 -116 -115 -36 -132C42 -159 107 -109 103 -48L100 -27Q108 -21 98 -10C99 4 124 9 125 23Q125 34 108 34L111 48L116 53L109 60Q116 66 108 73C129 111 99 126 70 128L48 151L-12 125Z':
      'M-80 98L-65 54C-142 -52 -80 -147 1 -146C56 -147 95 -112 100 -77L105 -41L103 -30Q111 -24 97 -12L113 7L137 28Q137 34 111 33L108 43L114 51L107 55L112 60L108 69Q121 93 110 102Q101 116 74 109L55 140L-13 122Z'
  }
  function head(tom){
    const outline=profile(tom)
    fill(outline,P);stroke(outline,B,2.5)
    clip(outline)
    fill(tom?
      'M-120 -102L-65 -49L-42 0L-9 25Q-5 91 69 118L108 111L83 152L-85 122Z':
      'M-101 -94L-49 -48L-26 3L-4 42L17 32L3 56L41 83L98 108L130 107L53 152L-75 112Z')
    screen(tom?'M-58 -79L27 -65L16 -24L37 -2L10 11Q6 58 69 99L92 111L16 117L-62 46ZM49 7L85 5L99 20L62 29Z':
      'M-53 -110L23 -124L-3 -74L22 -41L17 -4L43 8L9 36L33 64L81 92L98 110L-10 83L-85 -17ZM57 9L84 1L106 22L79 16Z',-87,-129,201,251,3.6,1.04)
    hatch('M-71 62L-32 100L-12 133L-81 108ZM-31 49L42 113L65 139L16 116Z',-83,47,158,94,-.65,3,1.2,P)
    fill(tom?'M25 71Q44 102 92 110Q49 108 25 71M81 23Q99 30 104 48Q91 33 81 23':
      'M16 31L66 12L32 35L44 50ZM33 61L67 80L56 79ZM79 25L104 42L91 40L89 54Z')
    fill('M85 27Q93 21 100 28L119 31L105 34L94 29L87 32Z')
    stroke(tom?'M90 18Q108 18 108 28M53 -50Q76 -55 97 -53M64 -59L94 -65':
      'M102 3L110 19M110 25L124 29M41 -62Q73 -61 100 -71M54 -54L101 -64M88 -39L85 -47',B,1.1)
    end()
    hair(tom)
  }
  function expression(tom,laugh,open,gaze,talk){
    clip(profile(tom))
    move(78,-10-laugh*3,1,.045-laugh*.04)
    move(0,-laugh*4)
    fill(tom?'M-34 -12Q-17 -26 17 -17L21 -10L1 -13L3 -10L-19 -16Z':
      'M-35 -9L-18 -23L-21 -18L11 -24L25 -19L17 -12L5 -14L10 -10L-11 -15Z')
    stroke('M-31 -17Q-11 -28 16 -22M-17 -6L3 -11L15 -9',B,1)
    end()
    move(0,0,1,0,.17+.83*open*(1-.92*laugh))
    fill('M-15 1Q-3 -9 13 -4L18 1L12 1Q5 8 -6 3L7 4L13 -1L2 -3Z')
    dot(8+gaze*3,.5,4,5)
    dot(10+gaze*3,-1,1,1,P)
    end()
    fill('M-19 2Q-3 -7 15 -3L16 0Q3 -3 -19 2M-20 5Q-5 11 8 7Q-4 15 -20 5')
    stroke('M-32 -4L-15 0L-30 3M-24 9L-10 4M-7 16L10 10',B,1)
    if(laugh>.2){
      c.globalAlpha= (laugh-.2)/.8
      stroke('M-37 12L-15 4L-27 15M-39 -8L-12 0M-12 20Q2 20 15 12',B,1.4)
    }
    end()
    move(109,54,1,.02+.52*laugh)
    fill('M-42 -2Q-29 -8 -6 -3L9 0L-24 0L-34 -2L-40 2Z')
    move(0,0,1,0,.16+.78*laugh+.34*talk)
    fill('M-34 -3Q-17 1 16 -4L13 14Q-14 14 -34 -3Z')
    fill('M-24 0L7 0L4 5L-14 4Z',P)
    end()
    move(0,7+laugh*7+talk*3)
    fill('M-26 0L-13 3L6 1L-8 7L-18 6Z')
    stroke('M-20 12L-5 10M-38 3L-31 11',B,1)
    end()
    end()
    stroke('M78 27Q66 34 65 52M71 25L58 44M73 71L87 88',B,1.4)
    end()
  }
  function hair(tom){
    if(tom){
      const wave='M-75 67Q-98 69 -100 46Q-123 37 -117 12Q-137 -3 -122 -20Q-139 -50 -114 -71Q-121 -101 -84 -110C-85 -131 -53 -150 -27 -143Q4 -167 26 -147C58 -159 77 -141 86 -121Q113 -119 113 -95Q124 -78 98 -61Q108 -81 87 -81C58 -64 21 -85 7 -47L-10 -15L-9 23L-26 19L-52 23L-52 49Z'
      fill(wave,P);stroke(wave,B,2.4)
      fill('M-101 41Q-91 26 -111 16Q-92 24 -88 -1L-75 14L-65 -24L-70 21Q-89 30 -75 64ZM-42 -30Q-33 -63 6 -65Q-29 -60 -22 3ZM-55 -79Q-44 -112 -1 -108Q-34 -105 -55 -79M-8 -53Q6 -83 51 -79Q-5 -74 -10 -4ZM31 -124Q64 -110 73 -126Q74 -110 53 -112Z')
      stroke('M-94 23Q-123 4 -99 -25M-115 -2Q-128 -25 -97 -51Q-77 -62 -85 -79M-109 -62Q-117 -83 -82 -94Q-54 -97 -56 -123M-76 -100Q-87 -123 -50 -132M-35 -126C-24 -162 20 -109 45 -139M-30 -119Q-10 -131 11 -125M3 -98C29 -105 66 -82 83 -111M22 -92Q65 -73 92 -98M84 -114Q110 -110 103 -87M-58 -9Q-74 -30 -46 -48Q-25 -53 -24 -81M-67 -31Q-79 -52 -53 -66Q-43 -69 -41 -86M-17 -83Q9 -96 38 -87M-116 -33L-93 -64',B,1.6)
      hatch('M-109 27L-84 25L-84 69ZM-109 -71Q-91 -103 -71 -88L-97 -82ZM-65 -23L-43 -58L-31 -59L-54 -17ZM-43 -94L-22 -110L11 -103Z',-112,-111,135,185,.45,3,1)
    }else{
      fill('M-101 -55Q-88 -71 -68 -56L-44 -56L-60 -64L-15 -51L-5 -28L-1 18L-21 9L-45 22L-53 62L-67 72L-80 56L-85 59L-99 21Z',P)
      fill('M-103 -57L-92 -70L-96 -59L-64 -50L-92 -54L-100 -35L-100 7L-90 27L-92 7L-81 44L-67 59L-51 42L-69 74L-85 56L-102 22ZM-57 -51Q-25 -51 -14 -28L-35 -39ZM-33 -49L-15 -46L-2 -14L-6 -31Z')
      stroke('M-100 6Q-108 -83 -41 -48M-90 -2Q-92 -63 -52 -43M-85 -16Q-68 -59 -39 -36M-80 3L-74 37M-71 -22L-49 -34M-31 -51L-7 -41M-72 -104Q-30 -159 33 -145M-39 -134Q15 -163 55 -132',B,1.25)
      hatch('M-76 56L-86 -25L-52 -39L-50 -11L-63 49Z',-92,-44,61,110,.14,3,1)
    }
    fill('M-8 -10C-37 -48 -66 -23 -48 10Q-39 21 -39 33C-38 52 -14 44 -12 26L-6 16Z',P)
    fill('M-8 -10C-37 -46 -66 -18 -45 9Q-38 21 -38 33Q-26 54 -14 26Q-18 52 -36 43L-43 35L-45 19C-75 -24 -37 -50 -8 -10M-39 4Q-52 -20 -33 -19Q-26 -20 -20 -6L-31 -14L-40 -10ZM-24 -4L-21 11L-12 11L-21 22L-29 20L-34 8Z')
    stroke('M-34 -9L-33 2L-26 2M-32 25Q-27 38 -19 24M-4 -6L-5 11',B,1.3)
  }
  function print(){
    if(printed)return
    tint()
    stock.width=2688;stock.height=2368
    const target=c
    c=stock.getContext('2d')
    for(let tom of [false,true]){
      move(tom?2160:840,0,2)
      coat(tom)
      end()
      move(tom?1000:320,2048,2)
      head(tom)
      end()
    }
    c=target
    printed=true
  }
  function man(tom,x,y,s,mirror,lean,tilt,laugh,gaze,talk,open){
    print()
    move(x,y,s*(mirror?-1:1),0,s)
    move(lean*102,0)
    c.save()
    c.imageSmoothingEnabled=false
    c.drawImage(stock,tom?1400:0,0,tom?1288:1320,1696,tom?-380:-420,0,tom?644:660,848)
    end()
    move(lean*85,99+laugh*3,1,tilt+lean*.4)
    c.translate(0,-99)
    c.drawImage(stock,tom?720:40,1728,560,640,-140,-160,280,320)
    expression(tom,laugh,open,gaze,talk)
    end()
    if(tom)scarf(lean*.44+.02*sin(3*t))
    end()
    end()
  }
  function queue(){
    let whisper=bump(t,1.2,9.8,2.7),after=bump(t,11,16,2),ha=bump(t,7.5,13.7,1.9),hb=bump(t,8.8,15,2.1)
    let a=ha*(.81+.19*sin(12*t)),b=hb*(.81+.19*sin(10*t))
    let step=42*ease(12.4,15.3,t)
    move(800,425,1+.09*whisper+.055*ease(6,17,t))
    c.translate(-800,-425)
    for(let j=0;j<4;j++){
      move(-120,130+j*71,1,-.045)
      rect(0,0,1900,j===1?7:1.4)
      if(j===1){
        for(let k=0;k<8;k++)bars(k*325-t*9,8,214,31,G,j+k,3)
      }
      end()
    }
    for(let j=0;j<3;j++){
      let y=527+j*149
      rect(0,y,1600,9);rect(0,y+16,1600,2)
      for(let k=0;k<21;k++){
        let x=92*k-step-24,h=61+37*rand(j*8+k)
        rect(x,y-h,70,h,G)
        rect(x,y-h+15,70,37,P)
        bars(x+7,y-h+23,36,21,B,k,1)
        rect(x+64,y-h,8,h)
      }
    }
    man(false,573+.43*step+sin(1.7*t)*3,323+whisper*21-a*14+sin(t*2)*2,1.13,false,.119*whisper+.12*after,.14+.05*whisper-.26*a,a,.4,whisper*(.5+.5*sin(16*t)),blink([1.5,5.1,11,14.9]))
    man(true,915+.5*step-4*whisper+sin(t)*4,393-b*17+sin(t*1.9)*3,1.14,false,-.055*whisper+.09*after,.06-.17*whisper-.29*b+.16*after,b,-.4,0,blink([.93,3.6,6.4,12,15.9]))
    move(-22,936,1,-.06)
    rect(0,0,1710,145);rect(0,12,1710,4,P)
    end()
    end()
  }
  function grocery(i,x,y,s,r){
    move(x,y,s,r)
    if(i===0){
      const d='M-77 -109L-30 -162H89L111 -103V133L65 162H-77Z'
      fill(d,P);stroke(d,B,4)
      fill('M66 -91L108 -105V130L66 158ZM-68 -110L-30 -159H84L63 -94Z')
      rect(-30,-176,118,22,P);rect(-30,-172,118,6)
      rect(-75,-66,138,6);rect(-75,-59,138,12)
      rect(-75,49,138,6)
      fill('M-12 -37C-6 -22 17 -4 17 13A29 29 0 0 1 -41 13Q-40 -1 -12 -37')
      bars(-42,85,82,45,B,44,1.4)
      for(let k=0;k<14;k++)line(69,61+k*5,98,48+k*5,P,1)
    }else if(i===1){
      const d='M-63 187L-54 -34C-83 -210 -32 -249 8 -247C60 -247 65 -171 56 -37L72 183L44 172L33 190L-2 181L-41 192Z'
      fill(d,P);stroke(d,B,3)
      screen('M-58 -51C-64 -177 -37 -260 4 -241Q-44 -221 -28 -63L55 -144L56 -29Z',-66,-246,125,226,4,1.15)
      fill('M-47 -141Q-49 -211 37 -188Q-18 -185 -47 -141M-44 -86Q-36 -155 50 -143Q-14 -130 -44 -86M-35 -29Q-43 -101 44 -91Q-11 -84 -35 -29M-48 -40L-58 175L-32 142L-35 0L59 -11L11 -37Z')
      stroke('M-59 -34L29 -23L56 -37L54 74L40 98L51 166M-29 174L-18 147L19 166',B,2)
      bars(-20,57,53,65,B,13,1)
    }else if(i===2){
      for(let j=0;j<7;j++){
        move(0,6,1,(j-3)*.131)
        fill('M-10 102L-34 -56L-18 -216L0 -196L-9 -101L17 -175L7 -58L13 106Z',P)
        fill('M-8 11L-28 -65L-20 -164L-17 -52L2 -119Z')
        end()
      }
      fill('M-41 -27L46 -32L35 87L48 119Q39 174 1 145Q-46 179 -54 125Z',P)
      stroke('M26 -11Q9 70 26 122M-14 -1Q-11 96 -27 128M-8 112L4 143',B,3)
      rect(-56,-11,110,42);bars(-32,-6,65,31,P,19,1.3)
    }else if(i===3){
      dot(0,0,92,89,P);dot(0,0,86);dot(0,0,79,79,P)
      screen('M-71 -29Q-77 60 12 24Q67 4 72 -26Q73 67 9 74Q-77 78 -71 -29',-80,-36,161,119,4,1.37)
      dot(0,0,18,9,B,-.5)
      fill('M2 1Q5 -26 31 -42L39 -35Q13 -21 8 1M14 -22Q-18 -50 -60 -32Q-33 -3 14 -22')
      line(-57,-32,9,-23,P,1)
    }else{
      dot(0,0,117,117,P);dot(0,0,112);dot(0,0,107,107,P)
      dot(0,0,101);dot(0,0,96,96,P);dot(0,0,90)
      rect(-106,-35,184,81,P)
      bars(-85,-23,130,52,B,93,1.7)
      fill('M-71 -48Q-18 -115 65 -48Q-21 -98 -71 -48M-55 58Q5 76 60 50Q11 90 -55 58',P)
    }
    end()
  }
  function belt(y,wide){
    const w=wide?667:442
    rect(-w-63,-1200,2*w+126,2600)
    for(let side of [-1,1]){
      rect(side*w,-1200,side*32,2600,P)
      rect(side*(w+7),-1200,side*5,2600)
      rect(side*(w+38),-1200,side*1.5,2600,P)
    }
    for(let j=0;j<94;j++){
      const x=(rand(j*53)*2-1)*w
      rect(x,-1100,.54,2450,'#383938')
      rect(x,((rand(j*19)*17000+15000+y)%1950)-840,1,rand(j*23)*81,'#7e7d76')
    }
    for(let j=-3;j<3;j++){
      const v=j*611+y%611
      rect(-w,v,w*2,2,'#444441')
      for(let k=-w;k<w;k+=48)rect(k,v-4,18,1.5,G)
    }
  }
  function scan(){
    move(800,440,1)
    let y=366-t*243-30*sin(t*2.2), scanY=114*cos(t*3.2)+49*sin(t*1.8)
    belt(y,false)
    const sets=[
      [2,-266,-566,1.16,-.23],[0,36,-590,1.28,.13],[3,302,-514,1,-.2],[4,229,-203,1,.3],
      [1,-107,197,1.27,.98],[4,-227,586,1.33,.4],[2,161,521,1.45,-.16],
      [3,-77,1076,1.6,-.21],[0,125,1441,1.6,.32],
      [4,-5,2170,1.9,-.08]
    ]
    for(let [i,x,h,s,r] of sets)if(h+y>-890&&h+y<938)grocery(i,x,h+y,s,r)
    for(let side of [-1,1]){
      move(520*side,0,side,0,1)
      rect(0,-251,99,502)
      rect(5,-243,13,487,P)
      rect(37,-206,2,426,P)
      for(let j=0;j<17;j++)rect(62,-107+13*j,29,2,P)
      rect(-56,scanY-18,62,36,O)
      end()
    }
    c.globalAlpha=.25
    rect(-520,scanY-11,1040,22,O)
    for(let j=0;j<22;j++){
      let h=((t*178+j*3.5)%77)-42
      rect(-520,scanY+h,1040,.9,O)
    }
    c.globalAlpha=1
    rect(-520,scanY-2,1040,5+pulse*4,O)
    rect(-520,scanY,1040,1.4,P)
    end()
  }
  function placing(){
    const skin='M-91 -566L31 -545L55 -216C62 -178 92 -140 90 -112L77 -69L96 44Q100 67 84 83L69 85Q52 79 53 58L48 8L30 -31L-11 -43L-44 40L-37 102Q-35 133 -64 129L-91 105L-119 23L-133 -57L-118 -157Z'
    fill(skin,P);stroke(skin,B,4)
    fill('M-101 -306L32 -261L40 -200L-71 -184L-103 -131ZM-89 -107L-87 -14L-50 48L-55 84L-88 39L-109 -32ZM-22 -98Q52 -112 61 -29L83 54L70 37L46 7L20 -32L-15 -38L-48 32L-58 -11Z')
    hatch('M-114 -117L-71 -202L49 -213L-32 -157ZM-86 44L-61 75L-43 120L-69 122ZM54 -146L81 -107L65 -57Z',-126,-215,222,349,.55,4,1.6)
    stroke('M-78 -60Q-30 -108 6 -77M-62 -45Q-5 -85 12 -69M-94 51L-69 44M-66 123L-76 97Q-76 83 -54 85L-41 110M59 -11L81 -15M59 -18L79 -21M-88 -133L-42 -146M-104 -71L-108 -6',B,2.1)
    fill('M-142 -535L71 -530L61 -251L-102 -234L-127 -283Z')
    stroke('M-121 -262L61 -282M-99 -249L50 -262M-78 -496L-62 -303',P,2)
  }
  function divider(next){
    const drop=ease(.45,3.55,t),lift=next?ease(.18,5.65,t):0
    const grow=next?1:ease(5.15,12,t)
    let mag=1+grow*grow*10.8
    move(800,447,1)
    if(!next){
      move(0,0,mag)
      belt(-124*ease(0,2.4,t),true)
      let v=124*(1-ease(0,2.4,t))
      grocery(0,-343,-132+v,1.38,.29)
      grocery(4,-262,278+v,1.3,-.12)
      grocery(3,266,-147+v,1.41,0)
      grocery(1,332,278+v,1.55,-.43)
      end()
    }
    move(0,next?577*lift:mix(-963,0,drop),mag*(next?1-lift*.65:1),next?0:(1-drop)*.29)
    c.translate(0,next?340*lift:0)
    fill('M-54 -275L0 -321L52 -275L96 352L1 280L-94 352Z',P)
    fill('M0 -321L52 -275L96 352L1 280Z',B)
    stroke('M0 -321L51 -274L95 352',P,3)
    fill('M-94 352L1 280L96 352Z',G)
    stroke('M-94 352L1 280L96 352Z',B,3)
    hatch('M-90 351L0 280L93 351Z',-94,277,194,80,-.55,3,1.3)
    stroke('M-47 -270L-86 331M-8 -287L-12 266',B,.8)
    stroke('M5 -296L8 269M16 280L84 334',P,.86)
    for(let i=0;i<35;i++){
      let x=-33+rand(i*11)*30
      rect(x,rand(i*37)*491-266,.2,2+rand(i*13)*32)
    }
    if(!next&&t<6){
      move(0,-131-590*ease(3.6,5.8,t),1+.2*ease(3.4,4,t),-.08*ease(3.5,5.7,t))
      placing();end()
    }
    end()
    end()
  }
  function rejoin(){
    let lean=ease(5,14.5,t),turn=ease(3.1,8,t),soft=ease(10.2,14.7,t)
    move(800,390,1+.12*lean)
    c.translate(-800,-390+90*(1-ease(.5,6,t)))
    man(false,532+18*lean,332+2.3*sin(t*1.5),1.6,false,.052*lean,.32-.157*turn+.025*soft,.16*soft,.54+turn*.45,0,blink([4.1,8.33,13.7]))
    man(true,1061-17*lean,420+2*sin(t*2),1.63,true,.05*lean,.13-.31*turn-.03*soft,.12*soft,.4+.6*turn,0,blink([3.3,6.7,11.8]))
    end()
    if(t<5.9)divider(true)
  }
  function eyes(side,raise,open,look){
    move(49*side,1,side,0,1)
    move(-1,-15*raise,1,-.09*raise)
    fill('M-34 -15L-30 -24Q-14 -26 2 -32Q23 -40 42 -16Q21 -29 7 -24Q-20 -11 -34 -15')
    stroke('M-32 -29Q-2 -32 11 -36M-30 -23L-26 -31M-22 -27L-17 -31',B,1.5)
    end()
    fill('M-37 4Q-1 -22 36 -5L26 0L15 -6L-6 -6ZM-23 12Q-9 19 21 13Q4 21 -23 12')
    move(0,6,1,0,open)
    fill('M-29 0Q-8 -18 27 -8Q18 4 -7 2Z',P)
    const iris='M-29 0Q-8 -18 27 -8Q18 4 -7 2Z'
    clip(iris)
    dot(-3+side*look,-5+7*(1-raise),10)
    dot(-3+side*(look-4),-7+6*(1-raise),2,2,P)
    end()
    fill('M-29 -1Q-12 -16 29 -13L35 -18L33 -12L44 -13L23 -5Q1 -13 -29 -1')
    end()
    fill('M-29 6Q-2 11 24 2L32 1L16 7Q-5 13 -29 6')
    stroke('M-34 -5Q-2 -29 29 -12M26 6L41 9M22 10L34 17M-15 22L15 19',B,1.2)
    end()
  }
  function cashierHead(raise){
    dot(57,-115,97,83)
    fill('M-108 42Q-149 -19 -118 -104C-95 -171 -22 -183 43 -155C113 -147 154 -41 107 53L72 100L-77 99Z')
    stroke('M102 -171Q175 -150 145 -80M-122 -53Q-133 -137 -64 -152M-101 -136C-73 -169 -10 -179 33 -159M106 -94L124 -62',P,1.4)
    for(let s of [-1,1]){
      move(s*103,30,s,0,1)
      fill('M-7 -22Q27 -53 18 -1L9 27Q-3 40 -15 21Z',P)
      stroke('M-7 -22Q27 -53 18 -1L9 27Q-3 40 -15 21ZM0 -9Q14 -26 8 -5L3 9',B,2)
      dot(4,28,8)
      dot(4,28,4,4,P)
      end()
    }
    const face='M-102 -27Q-80 -90 -19 -108Q5 -79 79 -64L103 -29L97 48Q87 86 71 111L28 147Q5 159 -28 146Q-79 117 -94 70Z'
    fill(face,P);stroke(face,B,3.5)
    fill('M-89 -59Q-12 -123 12 -93Q68 -51 91 -68L100 -27Q73 -44 51 -49L66 -38Q-8 -55 -19 -97L-67 -74L-94 -13L-100 -34ZM-101 4L-83 43L-77 82L-24 145L-69 111L-97 64ZM101 -26L78 -39L94 10L85 53L99 24Z')
    screen('M-88 -36L-28 -63L-74 -28L-87 -8L-52 28L-86 13L-70 60L-4 141L-74 107L-98 18ZM95 -43L83 -21L41 -31L20 -17L12 32L33 64L4 69L3 17L15 -12L-6 -10L-13 -42ZM92 8L60 32L72 56L57 115L92 69Z',-101,-65,207,213,3.8,1.01)
    const open=blink([1.17,4.63,8.91,14.9,18.6])*(.67+.33*raise)
    const look=-5+10*ease(4,4.2,t)-5*ease(8.86,9.2,t)+5*ease(14.82,15.1,t)
    eyes(-1,raise,open,look)
    eyes(1,raise*.89,open,look)
    fill('M-15 -7L-4 4L-15 47L-8 52L-23 51L-11 8ZM-23 53Q-15 48 -9 55L-3 58L13 53L23 55L6 63L-6 63ZM-38 95L-13 86L-2 88L10 85L36 93L4 92L-6 94ZM-26 99L-9 107L12 106L25 97L14 108L-8 110Z')
    stroke('M-23 44Q-29 54 -18 59M21 45Q30 50 19 58M-27 60L-47 91M30 60Q48 72 44 91M-18 115L7 114M-39 93L-45 100M38 94L40 98M-13 68L-15 78',B,1.55)
    hatch('M-30 95L-18 100L20 98L31 94L8 106L-15 106ZM-38 86L-69 69L-42 117L-25 128Z',-72,65,109,70,-.33,3,1)
    stroke('M-111 -68Q-84 -119 -18 -120M-92 -105Q-41 -150 -2 -126Q30 -93 60 -94M-13 -144Q22 -138 39 -115M59 -141Q106 -115 110 -80',P,1.25)
    stroke('M-32 -54Q8 -60 40 -51M-25 -48L17 -46',B,.95)
  }
  function query(){
    if(t<10)return
    let spread=ease(10.9,19.8,t)
    move(964,43,1.04)
    const glyph='M-229 193C-224 63 -154 0 5 0C131 0 216 57 216 167C216 303 56 303 56 402H-66C-66 237 86 265 86 173C86 115 50 102 -1 102Q-90 102 -92 193ZM-67 438H57V552H-67Z'
    c.beginPath()
    for(let j=0;j<148;j++){
      const v=rand(j*107)
      let h=3.9-spread*(1+v*3.6)
      if(h>0&&.35+.65*ease(10,10.14,t)>=v)c.rect(-232,j*3.8,454,h)
    }
    c.save();c.clip();fill(glyph,O);end()
    if(spread>0){
      c.globalAlpha=spread*.9
      for(let j=0;j<130;j++){
        const v=rand(j*79)
        let sign=j%2?1:-1
        let x=sign*(90+spread*v*640)
        rect(x,j*4,sign*(45+rand(j*43)*190),1+v*1.4,O)
      }
    }
    end()
  }
  function fingers(side,lift){
    move(273*side,49-lift*13+side*8,-side,side*.08,1)
    fill('M-67 -11L-103 -45Q-135 -115 45 -151L34 -105L-18 -63Z',P)
    stroke('M-67 -11L-103 -45Q-135 -115 45 -151L98 -168M-103 -55L-57 -89',B,3)
    hatch('M-89 -41L-101 -81L-51 -116L-71 -77Z',-128,-146,85,114,-.42,3,1)
    const palm='M-82 -83Q-27 -95 18 -74L73 -49L119 -40Q139 -31 144 -14L153 12Q177 47 151 46Q135 47 117 11L103 3L129 48Q148 76 121 77Q110 77 88 44Q109 84 91 85L76 81L47 48Q63 80 45 79L26 67L-4 34Q-40 33 -62 8Z'
    fill(palm,P);stroke(palm,B,4)
    fill('M-73 -85L-32 -72L-14 -29L-38 1L-1 24L30 70L-1 37L-41 34L-74 8ZM-8 2L9 2L49 53L22 31ZM31 -13L58 0L89 47L68 30L55 7ZM66 -25L104 -11L116 19L95 0ZM97 -35L128 -30L143 -3L124 -21Z')
    hatch('M-56 -63L34 -40L82 -4L15 -17L7 5L-59 -12ZM91 34L127 66L113 72Z',-59,-65,188,145,-.41,3,1)
    stroke('M30 48L43 43M58 41L72 29M87 27L106 18M119 4L132 -1M66 68L73 59L92 71M108 57L120 52L128 67M142 30L151 25M24 59L34 57',B,1.45)
    end()
  }
  function cashier(){
    const raise=ease(8.78,9.81,t)-.21*ease(15.3,18.8,t)
    const breath=3*sin(t*1.83)
    query()
    move(747,316+breath,1)
    fill('M-72 77L-78 154L-255 225L-341 424L321 424L253 225L74 156L68 78Z')
    fill('M-66 81L-69 170L-28 223L19 245L78 166L64 78Z',P)
    fill('M-69 100L-70 160L-19 211L64 123L37 136L1 144Z')
    hatch('M-46 173L68 103L71 148L11 221L-51 184Z',-51,102,124,120,-.27,3.4,1.4)
    for(let s of [-1,1]){
      move(0,0,s,0,1)
      const shirt='M78 124L120 165L259 221Q313 236 327 370L343 449L193 439L173 304L94 255L4 235Z'
      fill(shirt,P);stroke(shirt,B,4)
      fill('M75 130L20 229L71 204L103 295L124 174L160 176L142 247L171 268L201 388L0 412V234L22 219ZM270 242Q303 293 311 366L291 324L272 347L280 302L257 282ZM201 330L238 260L192 358Z')
      stroke('M122 169L87 255L63 204L0 237M189 201L152 302M181 203L147 307M260 273L250 344',B,2)
      screen('M257 233Q315 263 301 377L253 342L278 303ZM150 188L192 205L163 290L145 245Z',144,182,166,201,4.8,1.32)
      end()
    }
    move(0,122,1,.022*sin(t*.7)-.036*raise,1-.057*(1-raise))
    c.translate(0,-113+14*(1-raise))
    cashierHead(raise);end()
    end()
    move(794,621,1)
    fill('M-511 242L-363 -30H360L510 242V401H-511Z')
    stroke('M-507 243L-361 -27H357L506 243Z',P,4)
    for(let j=0;j<5;j++){
      let s=1+.072*j
      for(let i=-8;i<8;i++){
        let x=(i+.1)*s*42,y=j*43
        rect(x,y,37*s,28,P)
        rect(x,y+32,37*s,3,G)
        rect(x+6,y+5,12,2.4)
      }
    }
    fingers(-1,raise+.13*sin(t*3));fingers(1,raise+.11*cos(t*3.4))
    end()
  }
  c.save()
  rect(0,0,1600,1000,P)
  if(id===27)queue()
  if(id===28)scan()
  if(id===29)divider(false)
  if(id===30)rejoin()
  if(id===31)cashier()
  c.restore()
}
