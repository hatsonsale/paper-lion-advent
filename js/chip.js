// Fixed-rate, unsigned 8-bit mix. One finished buffer per play keeps scheduling
// sample-accurate even while the map or the record player is animating.
const rate=22050;
const kit={
  phonk:['x...x...x...x...','....s.......s...','..t...t...t..tt.'],
  rush: ['x...x...x...x...','....s.......s...','t.t.t.t.t.ttt.tt'],
  baile:['x..x..x...x..x..','....s..s....s..s','..t..t..t..t..t.'],
  neon: ['x.......x.x.....','....s.......s...','..t...t...t...t.'],
  disco:['x...x...x...x...','....s.......s...','..t...t...t...tt'],
  rock: ['x...x...x...x...','............s...','t...t...t...t...'],
  dust: ['x..x......x.....','........s.......','t...t.t...t...t.']
};
export function mixChip([bpm,root,style,...lines]){
  const unit=rate*15/bpm;
  const [lead,bass,arp]=lines.map(line=>line.replaceAll(' ',''));
  const bars=lead.length/16;
  const cycles=Math.max(1,Math.round(15*bpm/(240*bars)));
  const count=cycles*lead.length;
  const samples=new Float32Array(Math.ceil(count*unit));
  const bell=['phonk','rush','baile'].includes(style);
  let seed=127;
  function tone(track,step,voice){
    const i=step%track.length,ch=track[i];
    if(ch==='.'||ch==='-')return;
    let length=1;
    while(track[i+length]==='-')length++;
    const midi=root+ch.toUpperCase().charCodeAt(0)-65+(ch===ch.toLowerCase()?12:0)+[0,-24,0][voice];
    let freq=440*2**((midi-69)/12);
    if(voice===1 && freq<42)freq*=2;
    const start=Math.round(step*unit),dur=Math.round(length*unit*.96);
    const duty=voice===2?.18:style==='neon'?.325:.5;
    let phase=0;
    for(let n=0;n<dur&&start+n<samples.length;n++){
      const time=n/rate;
      phase+=freq/rate;
      const p=phase%1;
      const envelope=Math.min(1,n/55,(dur-n)/210);
      let value;
      if(voice===1){
        value=(1-4*Math.abs(p-.5))*.30;
        if(bell)value+=.055*(p<.5?1:-1);
      }else if(bell&&voice===0){
        // A metallic two-pulse attack and a short pitched tail.
        value=((p<.5?1:-1)*.142+((phase*1.487)%1<.5?1:-1)*.076)*Math.exp(-time*12);
      }else{
        const pulse=(p<duty?1:0)-duty;
        value=pulse*(voice===0?.285:.133)*(.5+.5*Math.exp(-time*8));
      }
      samples[start+n]+=envelope*value;
    }
  }
  function drum(step,type){
    const start=Math.round(step*unit),kick=type==='x',hat=type==='t';
    const length=Math.floor(rate*(kick?.19:hat?.055:.14));
    let last=0;
    for(let j=0;j<length&&j+start<samples.length;j++){
      const t=j/rate;
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      const noise=seed/2147483648-1;
      const value=kick?.36*Math.sin(6.283185*(49*t+2.35*(1-Math.exp(-60*t))))*Math.exp(-t*19)
        :hat?(noise-last)*.075*Math.exp(-t*75)
        :(.19*noise+.086*Math.sin(6.283185*181*t))*Math.exp(-t*26);
      samples[start+j]+=value*Math.min(1,(length-j)/120);
      last=noise;
    }
  }
  for(let step=0;step<count;step++){
    tone(lead,step,0);tone(bass,step,1);
    if(arp)tone(arp,step,2);
    for(const pattern of kit[style])if(pattern[step%16]!=='.')drum(step,pattern[step%16]);
  }
  const bytes=new Uint8Array(samples.length);
  for(let i=0;i<bytes.length;i++){
    const fade=Math.min(1,i/120,(bytes.length-1-i)/(rate*.35));
    bytes[i]=128+Math.round(123*fade*Math.tanh(samples[i]*1.3));
  }
  return bytes;
}

export function playChip(ctx,score,ended){
  const pcm=mixChip(score);
  const buffer=ctx.createBuffer(1,pcm.length,rate);
  const out=buffer.getChannelData(0);
  for(let i=0;i<out.length;i++)out[i]=(pcm[i]-128)/128;
  let source,gain,offset=0,started=0;
  function pause(){
    if(!source)return;
    const now=ctx.currentTime;
    offset=(offset+Math.max(0,now-started))%buffer.duration;
    source.onended=null;
    gain.gain.cancelScheduledValues(now);
    gain.gain.setTargetAtTime(0,now,.003);
    source.stop(now+.018);source=null;
  }
  function play(){
    if(source)return;
    started=ctx.currentTime;
    const node=ctx.createBufferSource();
    source=node;node.buffer=buffer;
    gain=ctx.createGain();
    gain.gain.setValueAtTime(0,started);
    gain.gain.linearRampToValueAtTime(.64,started+.008);
    node.connect(gain).connect(ctx.destination);
    node.onended=()=>{if(source===node){source=null;ended();}};
    node.start(started,offset);
  }
  play();
  return {play,pause,get paused(){return !source;},
    get progress(){return Math.min(1,(offset+(source?ctx.currentTime-started:0))/buffer.duration);}};
}
