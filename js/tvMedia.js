import {mixChip} from './chip.js?v=63';

// One independent blob per recording. Drafts and the approved edition share a key
// only until another voice track is selected. No audio is sent off this device.
const library='paper-lion-tv29';
function open(){
 return new Promise((resolve,reject)=>{
  const req=indexedDB.open(library,1);
  req.onupgradeneeded=()=>req.result.createObjectStore('voices');
  req.onblocked=()=>reject(new Error('blocked'));
  req.onerror=()=>reject(req.error);
  req.onsuccess=()=>{req.result.onversionchange=()=>req.result.close();resolve(req.result);};
 });
}
async function run(mode,act){
 const db=await open();
 try{
  return await new Promise((resolve,reject)=>{
   const tx=db.transaction('voices',mode);
   const request=act(tx.objectStore('voices'));
   tx.oncomplete=()=>resolve(request.result);
   tx.onabort=()=>reject(tx.error);
   tx.onerror=()=>reject(tx.error);
  });
 }finally{db.close();}
}
export const readVoice=id=>run('readonly',store=>store.get(id));
export const writeVoice=(id,blob)=>run('readwrite',store=>store.put(blob,id));
export const eraseVoice=id=>run('readwrite',store=>store.delete(id));
export const voiceOK=()=>!!(window.isSecureContext&&navigator.mediaDevices?.getUserMedia&&window.MediaRecorder&&window.indexedDB);
export const fileName=blob=>'Обращение-Ани-2027.'+(blob.type.includes('mp4')?'m4a':blob.type.includes('ogg')?'ogg':'webm');

export function recorder(ctx){
 let stream,source,rec,analyser,start,resolve,reject,finished,disposed=false;
 const close=()=>{source?.disconnect();stream?.getTracks().forEach(t=>t.stop());};
 const samples=new Uint8Array(512);
 return {
  async begin(interrupted){
   const db=await open();db.close();
   if(disposed)return;
   stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true},video:false});
   if(disposed){close();return;}
   try{
    const type=['audio/webm;codecs=opus','audio/mp4','audio/ogg;codecs=opus'].find(x=>MediaRecorder.isTypeSupported?.(x));
    rec=new MediaRecorder(stream,type?{mimeType:type}:{});
    if(ctx){
     analyser=ctx.createAnalyser();analyser.fftSize=512;
     source=ctx.createMediaStreamSource(stream);source.connect(analyser);
    }
    const chunks=[];
    rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
    finished=new Promise((yes,no)=>{resolve=yes;reject=no;});
    finished.catch(()=>{});
    rec.onerror=e=>{close();reject(e.error);if(!disposed)interrupted();};
    rec.onstop=()=>{
     close();
     const blob=new Blob(chunks,{type:rec.mimeType||chunks[0]?.type||'audio/webm'});
     if(blob.size)resolve(blob);else reject(new Error('empty'));
     if(!disposed)interrupted();
    };
    rec.start();start=performance.now();
   }catch(e){close();throw e;}
  },
  level(){
   if(!analyser)return 0;
   analyser.getByteTimeDomainData(samples);
   let sum=0;for(const value of samples)sum+=(value-128)**2;
   return Math.min(1,Math.sqrt(sum/samples.length)/23);
  },
  elapsed(){return start==null?0:(performance.now()-start)/1000;},
  stop(){
   disposed=true;
   try{if(rec&&rec.state!=='inactive')rec.stop();}finally{close();}
   return finished;
  }
 };
}

// Original station ID, using the same unsigned 8-bit tracker as the record player.
const anthem=[96,60,'dust',
 'H--. E.G. H--. M--- J--. G... E--- C... F--. J.H. G--. C.E. H--- J.E. M-------',
 'A--- H--- E--- H--- F--- A--- C--- G--- D--- J--- F--- J--- A--- H--- A-------',
 '.A.E .H.E .A.E .H.E .F.J .C.J .F.J .C.J .D.H .J.H .D.H .J.H .A.E .H.E .A.E .H.E'];
let pcm;
export function soundtrack(ctx,low){
 pcm??=mixChip(anthem);
 const buffer=ctx.createBuffer(1,pcm.length,22050);
 const values=buffer.getChannelData(0);
 for(let i=0;i<pcm.length;i++)values[i]=(pcm[i]-128)/128;
 const gain=ctx.createGain();gain.gain.value=low?.088:.29;gain.connect(ctx.destination);
 let node;
 return {
  play(offset=0){
   node?.stop();node=ctx.createBufferSource();node.buffer=buffer;node.loop=true;
   node.connect(gain);node.start(0,offset%buffer.duration);
  },
  stop(){node?.stop();node=null;},
  release(){node?.stop();gain.disconnect();}
 };
}
