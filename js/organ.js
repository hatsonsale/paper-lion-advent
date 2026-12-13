// «После снегопада» — sixteen bars for two manuals and pedal in D major.
// Each row holds a pedal, two sustained voices and the upper melody.
const score = [
  [38,57,66,69,74,78,76], [33,57,64,73,71,69,64],
  [35,59,66,66,69,74,73], [31,59,62,71,69,67,62],
  [30,57,62,66,69,74,78], [31,55,59,79,78,76,71],
  [33,57,62,74,76,78,74], [33,57,61,73,71,69,69],
  [35,54,62,78,81,83,81], [30,57,61,78,76,73,69],
  [31,55,62,71,74,79,78], [38,57,66,76,74,69,66],
  [28,55,64,67,71,76,74], [33,57,62,69,74,76,78],
  [33,57,61,76,73,71,69], [38,57,66,74,74,74,74],
];

export function organ(ctx) {
  const output = ctx.createGain(), direct = ctx.createGain();
  const echo = ctx.createConvolver(), wet = ctx.createGain();
  const impulse = ctx.createBuffer(2, Math.floor(ctx.sampleRate * 3.2), ctx.sampleRate);
  for (let c=0;c<2;c++) {
    const data = impulse.getChannelData(c);
    for(let i=0;i<data.length;i++) data[i]=(Math.random()*2-1)*(1-i/data.length)**3;
  }
  echo.buffer = impulse;
  wet.gain.value = .58;
  direct.connect(output);
  direct.connect(echo).connect(wet).connect(output);
  output.connect(ctx.destination);
  const wave = ctx.createPeriodicWave(new Float32Array(9),
    new Float32Array([0,1,.46,.17,.22,.05,.06,.02,.04]));
  const pipes = new Set();
  function note(midi, at, duration, level) {
    const pipe = ctx.createOscillator(), envelope = ctx.createGain();
    pipe.setPeriodicWave(wave);
    pipe.frequency.value = 440 * 2 ** ((midi-69)/12);
    envelope.gain.setValueAtTime(0,at);
    envelope.gain.linearRampToValueAtTime(level,at+.085);
    envelope.gain.setValueAtTime(level,at+duration-.07);
    envelope.gain.linearRampToValueAtTime(0,at+duration+.14);
    pipe.connect(envelope).connect(direct);
    pipes.add(pipe);
    pipe.onended = () => pipes.delete(pipe);
    pipe.start(at);
    pipe.stop(at+duration+.15);
  }
  let bar=0, next=0, timer;
  function play() {
    if (next < ctx.currentTime) next = ctx.currentTime+.04;
    while (next < ctx.currentTime+.45) {
      const [bass,a,b,...tune]=score[bar];
      const beat = bar===15 ? .95 : .72;
      note(bass,next,4*beat,.075);
      for(const key of [a,b]) note(key,next,4*beat,.046);
      for(let i=0;i<4;) {
        let n=1;
        while(tune[i+n]===tune[i]) n++;
        note(tune[i],next+beat*i,beat*n,.083);
        i+=n;
      }
      next+=4*beat+(bar===15?2:0);
      bar=(bar+1)%score.length;
    }
  }
  return {
    key(i) { note([62,64,66,69,71][i],ctx.currentTime,.43,.115); },
    tune() { [50,57,66,74].forEach((m,i)=>note(m,ctx.currentTime+i*.31,.95,.08)); },
    begin() { play(); timer=setInterval(play,140); },
    mute(off) { output.gain.setTargetAtTime(off?0:1,ctx.currentTime,.04); },
    stop() {
      clearInterval(timer);
      output.gain.setTargetAtTime(0,ctx.currentTime,.03);
      for(const p of pipes) p.stop(ctx.currentTime+.18);
      setTimeout(()=>{ output.disconnect(); echo.disconnect(); },250);
    },
  };
}
