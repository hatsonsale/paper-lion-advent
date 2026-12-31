// Independent sound bus so that stopping the tram or opening the broadcast
// stops the motor, bells and the original score together.
export function eveningSound(sound){
 let bus,ctx,hiss,hum,seq=0,next=0,wheel=0,mode=0,rail=false,organ=false;
 function tone(note,len,vol,kind='sine',delay=0){
  if(!bus||!ctx||ctx.state!=='running')return;
  const start=ctx.currentTime+delay,osc=ctx.createOscillator(),gain=ctx.createGain();
  osc.type=kind;osc.frequency.value=440*2**((note-69)/12);
  gain.gain.setValueAtTime(.0001,start);
  gain.gain.exponentialRampToValueAtTime(vol,start+(kind==='triangle'?.014:.063));
  gain.gain.exponentialRampToValueAtTime(.0001,start+len);
  osc.connect(gain).connect(bus);osc.start(start);osc.stop(start+len+.02);
 }
 function start(){
  if(bus)return;
  try{
   sound.ensureContext();ctx=sound.ctx;
   bus=ctx.createGain();bus.gain.value=.65;bus.connect(ctx.destination);
   const length=ctx.sampleRate*3,buffer=ctx.createBuffer(1,length,ctx.sampleRate),samples=buffer.getChannelData(0);
   let v=0;
   for(let j=0;j<length;j++){v=.958*v+.042*(Math.random()*2-1);samples[j]=v;}
   hiss=ctx.createBufferSource();hiss.loop=true;hiss.buffer=buffer;
   hum=ctx.createGain();hum.gain.value=.01;hiss.connect(hum).connect(bus);hiss.start();
   next=wheel=ctx.currentTime;
  }catch{stop();}
 }
 function stop(){
  hiss?.stop();hiss=null;bus?.disconnect();bus=null;hum=null;
 }
 function tick(){
  if(!bus||!ctx||document.hidden)return;
  const now=ctx.currentTime;
  hum.gain.setTargetAtTime(rail?.105:.022,now,.45);
  if(rail&&now>=wheel){wheel=now+.82;tone(31,.14,.075,'triangle');tone(38,.14,.05,'triangle',.13);}
  if(now<next||mode===3)return;
  const chords=[[50,57,61,64,69],[46,53,60,62,69],[41,48,55,60,67],[48,55,58,64,69],[43,50,53,60,65],[45,52,55,60,64],[46,53,57,62,65],[48,55,60,62,67]];
  const j=seq%8,chord=chords[Math.floor(seq/8)%8];
  next=now+[.48,.315,.79][mode];seq++;
  if(!j){
   tone(chord[0],4,.085);
   chord.slice(1).forEach((n,i)=>tone(n+12,mode===2?6:3.3,organ?.058:.028,mode===1?'triangle':'sine',.04*i));
  }
  if(mode===0&&[1,3,4,7].includes(j)||mode===1&&j%3!==2){
   const n=chord[[2,3,4,2,1,3,4,3][(j+Math.floor(seq/16))%8]]+12;
   tone(n,2.4,.067,'triangle');tone(n+12,.87,.014);
  }
  if(mode===2&&j===3)tone(chord[4]+12,3,.04);
  if(organ&&j%2===0)tone(chord[1+j/2],3.1,.048,'triangle');
 }
 return {start,stop,tick,set:(radio,train,church=false)=>{mode=radio;rail=train;organ=church;},
  bell:()=>{for(const k of [0,.28]){tone(84,1.8,.103,'triangle',k);tone(91,1.11,.042,'sine',k);}},
  chime:(j=0)=>tone([69,74,77,81,84][j%5],1.2,.087,'triangle')};
}
