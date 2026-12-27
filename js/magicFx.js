// Procedural effects share the game's AudioContext. No files or background timers.
export function makeEffects(ctx){
  const bus=ctx.createGain(),noise=ctx.createBuffer(1,ctx.sampleRate*1.6,ctx.sampleRate);
  const channel=noise.getChannelData(0);
  for(let i=0;i<channel.length;i++)channel[i]=2*Math.random()-1;
  bus.connect(ctx.destination);
  let on=false,next=0;
  function enable(enabled){
    on=enabled;bus.gain.setTargetAtTime(on?1:0,ctx.currentTime,.012);
  }
  function sweep(from,to,delay,duration,level,voice){
    if(!on||document.hidden)return;
    const at=ctx.currentTime+delay;
    const gain=ctx.createGain();
    let source;
    if(voice){
      source=ctx.createOscillator();source.type=voice;
      source.frequency.setValueAtTime(from,at);
      source.frequency.exponentialRampToValueAtTime(to,at+duration);
      source.connect(gain);
    }else{
      source=ctx.createBufferSource();source.buffer=noise;
      const eq=ctx.createBiquadFilter();eq.type='bandpass';eq.Q.value=1.3;
      eq.frequency.setValueAtTime(from,at);eq.frequency.exponentialRampToValueAtTime(to,at+duration);
      source.connect(eq).connect(gain);
    }
    gain.gain.setValueAtTime(.0001,at);
    gain.gain.linearRampToValueAtTime(level,at+Math.min(.06,duration*.18));
    gain.gain.exponentialRampToValueAtTime(.0001,at+duration);
    gain.connect(bus);source.start(at);source.stop(at+duration+.01);
  }
  function scene(mode){
    next=0;
    if(mode==='letter'||mode==='memory')sweep(3400,840,0,.32,.068);
    if(mode==='train'){
      sweep(375,393,.05,.97,.033,'sine');sweep(531,573,.08,.91,.018,'sine');
      sweep(1130,2300,0,1.3,.061);
    }
    if(mode==='joined'||mode==='arrival'||mode==='summon'){
      sweep(150,2100,0,1.48,.06);
      sweep(710,1410,.4,.7,.013,'sine');
    }
    if(mode==='fly')sweep(1250,180,.05,.6,.08);
    if(mode==='trained'){sweep(300,75,0,.1,.07,'triangle');sweep(450,185,.11,.08,.06,'triangle');}
  }
  function tick(mode,t){
    if(!on||t<next||document.hidden)return;
    if(mode==='train'){
      sweep(260,145,0,.21,.069);sweep(730,165,.16,.21,.072);next=t+.42;
    }else if(mode==='potions'){
      const low=180+Math.random()*106;
      sweep(low,low*2.7,0,.108,.042,'sine');
      sweep(460,245,.04,.16,.04);next=t+.31+Math.random()*.55;
    }else if(mode==='fly'){
      sweep(210,390,0,1.3,.077);next=t+1.05;
    }
  }
  return {scene,tick,enable,spell:()=>sweep(330,3100,0,.6,.095),release:()=>bus.disconnect()};
}
