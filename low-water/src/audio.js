import {soundscape} from './sounds.js'
const notes=[62,69,74,76,77,76,74,69,62,65,69,72,74,72,69,67,65,64,62,69,74,77,76,74]

function splice(buffer){
  const n=160*buffer.sampleRate,h=Math.round(.4*buffer.sampleRate)
  if(buffer.length<n+h)return
  for(let i=0;i<buffer.numberOfChannels;i++){
    const x=buffer.getChannelData(i)
    for(let j=0;j<h;j++)x[j]+=.5*(1+Math.cos(Math.PI*j/(h-1)))*(x[n+j]-x[j])
  }
}

export function soundtrack(){
  const ctx=new AudioContext({sampleRate:32000,latencyHint:'interactive'})
  const output=ctx.createGain()
  output.connect(ctx.destination)
  output.gain.value=.84
  const effects=ctx.createGain()
  effects.connect(output)
  const wind=soundscape(ctx,effects)
  const abort=new AbortController()
  const bus=ctx.createGain()
  const duck=ctx.createGain()
  bus.gain.value=0;bus.connect(duck);duck.connect(output)
  let final=false,endingAt,playing=false,stopped=false
  let lastPast=false,bar=-1,part=-1
  const stems=['valley','remember','return','end'].map(name=>{
    const volume=ctx.createGain()
    const source=ctx.createBufferSource()
    source.connect(volume)
    volume.connect(name==='end'?output:bus)
    volume.gain.value=['end','valley'].includes(name)?1:0
    return {name,source,volume:volume.gain}
  })
  async function load(s){
    const embedded=document.getElementById(`audio-${s.name}`)
    const data=await fetch(embedded?.textContent||`./audio/${s.name}.mp3`,{signal:abort.signal})
    if(!data.ok)throw Error(`${s.name}: ${data.status}`)
    const recording=await ctx.decodeAudioData(await data.arrayBuffer())
    if(stopped)return
    if(s.name!=='end'){
      splice(recording)
      s.source.loop=true
      s.source.loopEnd=160
    }
    s.source.buffer=recording
  }
  async function prepare(){
    for(const i of [0,1,2]){
      if(stopped)return
      try{await load(stems[i])}
      catch(error){if(!stopped)console.warn(error)}
      if(i===2&&!final&&!stopped)playLoops()
    }
  }
  function playLoops(){
    if(stopped||final)return
    const at=ctx.currentTime+.09
    for(const stem of stems.slice(0,3))if(stem.source.buffer)stem.source.start(at)
    bus.gain.setTargetAtTime(1,at,.19)
    playing=true
  }
  prepare()
  load(stems[3]).then(()=>{
    if(!stopped&&final)startCoda()
  }).catch(error=>{if(!stopped)console.warn(error)})
  function ring(pitch,delay,hold,amp,metal=false){
    const t=ctx.currentTime+delay
    const oscillator=ctx.createOscillator(),gain=ctx.createGain()
    const freq=440*2**((pitch-69)/12)
    oscillator.frequency.setValueAtTime(metal?freq:freq*.965,t)
    oscillator.frequency.exponentialRampToValueAtTime(freq,t+.046)
    oscillator.frequency.linearRampToValueAtTime(freq*(metal?1:.992),t+hold)
    gain.gain.setValueAtTime(0,t)
    gain.gain.linearRampToValueAtTime(amp,t+(metal?.003:.067))
    gain.gain.exponentialRampToValueAtTime(.0001,t+hold+.2)
    oscillator.connect(gain);gain.connect(effects)
    oscillator.start(t);oscillator.stop(t+hold+.3)
  }
  function answer(delay,gain=1){
    ring(89,delay,.23,.033*gain)
    ring(88,delay+.32,.33,.034*gain)
    ring(86,delay+.8,.92,.039*gain)
  }
  function whistle(reply=true,delay=.2){
    const now=ctx.currentTime
    duck.gain.cancelScheduledValues(now)
    duck.gain.setTargetAtTime(.65,now+Math.max(0,delay-.25),.09)
    duck.gain.setTargetAtTime(1,now+delay+(reply?3.6:1.15),.43)
    ring(81,delay,.24,.047)
    ring(88,delay+.36,.71,.037)
    if(reply)answer(delay+1.78)
  }
  function playground(stage){
    const tune=[
      [74,81,null,83,81],
      [74,81,86,null,83,81,78],
      [74,78,81,83,null,86,83,81],
      [],
      [81,78,74,null,76,78,81,83,81,null,78,76,74]
    ][stage]
    if(!tune)return
    for(const [i,key] of tune.entries()){
      if(!key)continue
      const at=.74+i*.335+(i%2)*.054
      ring(key,at,1.16,.029,true)
      ring(key+12,at,.36,.008,true)
      ring(key+7,at+.325,1.4,.006,true)
    }
  }
  function update(dt,speed,x,z,past,stage,inside){
    wind?.update(dt,speed,x,z,past,inside)
    if(final)return
    if((past>.52)!==lastPast||part!==stage){
      const changed=part!==stage
      if((past>.52)!==lastPast)wind.event(past>.52?'enter':'leave')
      lastPast=past>.52
      part=stage
      const piano=[.39,.47,.52,.63,.74,.85,.95,1,.54][stage]
      const strings=[.14,.21,.31,.41,.57,.77,.9,1,.34][stage]
      const bass=[0,0,0,0,.08,.3,.58,.97,.32][stage]
      stems[0].volume.setTargetAtTime(piano,ctx.currentTime,.88)
      stems[1].volume.setTargetAtTime(strings*(lastPast?1:stage>=5?.34:0),ctx.currentTime,changed?1.33:.52)
      stems[2].volume.setTargetAtTime(bass,ctx.currentTime,stage===8?.75:2.15)
    }
    const pick=Math.abs(z-30.5)<1.58?Math.round((x+13.64)/.36):-1
    if(pick!==bar&&notes[pick]&&(lastPast||![3,9,10,17,21].includes(pick))){
      ring(notes[pick]+12,0,.47,.067,true)
      ring(notes[pick]+31,.004,.21,.016,true)
    }
    bar=pick
  }
  function startCoda(){
    const elapsed=ctx.currentTime-endingAt
    if(elapsed<55)stems[3].source.start(Math.max(endingAt,ctx.currentTime),Math.max(0,elapsed))
  }
  function finish(){
    final=true
    whistle(false,.08)
    wind?.event('finish')
    bus.gain.setTargetAtTime(0,ctx.currentTime,.51)
    effects.gain.setTargetAtTime(0,ctx.currentTime+3.2,1.5)
    endingAt=ctx.currentTime+.26
    if(stems[3].source.buffer)startCoda()
    if(playing)for(const s of stems.slice(0,3))if(s.source.buffer)s.source.stop(endingAt+3)
  }
  return {update,finish,whistle,answer,playground,
    event:name=>wind?.event(name),
    mute:value=>output.gain.setTargetAtTime(value?0:.84,ctx.currentTime,.06),
    pause:()=>ctx.suspend(),resume:()=>ctx.resume(),
    elapsed:()=>endingAt===undefined?0:Math.max(0,ctx.currentTime-endingAt),
    dispose(){stopped=true;abort.abort();ctx.close()}
  }
}
