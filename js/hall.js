import { drawAnyaSprite, drawNikitaSprite, drawPaperLionSprite } from './sprites.js?v=50';

export function drawHall(c, scene, t) {
  const {lights, glass, tuned, seated, player, zoom}=scene;
  const r=(color,x,y,w,h)=>{
    c.fillStyle=color;
    c.fillRect(Math.round(x),Math.round(y),w,h);
  };
  const dark='#15152b', wood='#61343a', oak='#a65e41', gold='#ffc774', white='#fff7ce';
  function halo(x,y,size,color) {
    const g=c.createRadialGradient(x,y,0,x,y,size);
    g.addColorStop(0,color);
    g.addColorStop(1,'transparent');
    r(g,x-size,y-size,size*2,size*2);
  }
  c.save();
  c.translate(240,135);
  c.scale(zoom,zoom);
  c.translate(-240,-135);
  r(dark,0,0,480,270);
  for(let i=0;i<38;i++) {
    r(i%2?'#382436':'#432937',0,i*4,480,4);
    for(let j=0;j<480;j+=13) r('#2d2132',j+i%2*6,i*4,1,4);
  }
  // Ribbed timber vault and pointed lancets.
  for(const x of [49,123,357,431]) {
    const top=x===49||x===431?17:5;
    for(let j=0;j<22;j++){
      r(dark,x-28+j,top+34-j*2,56-2*j,3);
      r('#95503d',x-31+j,top+34-j*2,3,3);
      r('#95503d',x+28-j,top+34-j*2,3,3);
    }
    r(dark,x-28,top+36,56,94);
    c.save();
    c.beginPath();
    c.moveTo(x,top+5);c.lineTo(x+21,top+36);c.lineTo(x+21,top+121);
    c.lineTo(x-21,top+121);c.lineTo(x-21,top+36);c.closePath();c.clip();
    r('#173a67',x-22,top,44,124);
    for(let i=0;i<23;i++){
      r('#daedff',x-20+(i*17+Math.floor(t/370))%43,top+((i*37+t/65)%124),1,1);
    }
    if(glass){
      const colors=['#dd705a','#479ea3','#f5bd67','#6275c3'];
      for(let j=0;j<8;j++) for(let i=-1;i<=1;i++) {
        const cy=top+18+j*14, cx=x+i*14;
        for(let k=-6;k<=6;k++) r(colors[(j+Math.abs(i)+1)%4],cx-6+Math.abs(k),cy+k,13-2*Math.abs(k),1);
      }
    }
    for(const dx of [-8,6]) r(dark,x+dx,top,2,130);
    for(const y of [41,69,97]) r(dark,x-22,y+top,44,2);
    c.restore();
    r(oak,x-28,top+121,56,3);
    if(glass) halo(x,top+70,58,'rgba(249,161,96,.23)');
  }
  for(const x of [5,86,160,320,394,475]){
    r(dark,x-8,0,16,155);r(wood,x-5,0,10,153);r(oak,x-5,0,2,152);
    for(const y of [33,40,140,147]) r('#804545',x-9,y,18,4);
  }
  // Floor tiles recede into the sanctuary.
  for(let i=0;i<12;i++){
    const y=151+i*6+i*i*.49,w=14+i*4;
    for(let j=-20;j<21;j++) r((i+j)%2?'#322337':'#402b39',240+j*w,y,w-1,6+i);
  }
  for(let y=150;y<270;y++){
    const half=23+Math.floor((y-150)*.28);
    r('#842f42',240-half,y,half*2,1);
    for(const side of [-1,1]) r('#bc7848',239+side*(half-4),y,2,1);
  }
  if(glass) for(const side of [-1,1]) for(let i=0;i<90;i++) {
    r(['#79b9f533','#ec9d7333','#f5cb6b33'][Math.floor(i/10)%3],224+side*(160-i),157+i,41,1);
  }
  // Three ranks of pipes with a warm reflected edge and mouths.
  r(dark,169,24,142,113);
  for(let i=-11;i<=11;i++){
    const x=238+i*6, y=12+Math.round(23*Math.abs(Math.sin(i*.42)))+Math.abs(i);
    r('#625269',x,y,5,111-y);
    r('#c2b5ae',x+1,y,3,108-y);
    r(tuned?white:'#efded0',x+1,y,1,107-y);
    r(dark,x+1,91+Math.abs(i)%3*3,3,3);
    r(gold,x,y,5,2);
  }
  for(const x of [168,200,276,308]) {
    r(wood,x,25,5,104);r(oak,x,24,2,99);
    r(gold,x-1,22,7,3);r(gold,x+1,17,3,6);
  }
  r(wood,166,110,148,29);r(oak,164,108,152,4);
  for(let x=173;x<310;x+=12) r('#472638',x,116,8,19);
  r('#341f2d',208,110,64,34);
  for(const y of [118,124]) for(let i=0;i<26;i++){
    r(white,214+i*2,y,2,5);
    if(i%7!==2 && i%7!==6) r(dark,215+i*2,y,1,3);
  }
  r(oak,205,130,70,3);
  for(let i=0;i<3;i++) r(i%2?wood:oak,160-i*6,141+i*4,160+i*12,4);
  if(tuned) halo(240,83,85,'rgba(255,176,77,.27)');
  for(const side of [-1,1]) {
    for(let j=0;j<4;j++) {
      const x=side<0?8:289+j*6, w=183-j*6,y=178+j*26;
      r('#211829',x,y,w,12);r(wood,x,y-5,w,11);r(oak,x,y-6,w,2);
      for(const dx of [0,w-7]){r('#492334',x+dx,y-9,7,22);r(oak,x+dx,y-9,7,3);}
    }
    const cx=240+side*111;
    r('#bd814a',cx,137,3,32);r(oak,cx-10,168,23,3);
    r('#d39e53',cx-14,142,30,3);
    for(let i=-2;i<=2;i++){
      const x=cx+i*6,y=127+Math.abs(i)*4;
      r(white,x,y,3,143-y);
      if(lights){
        halo(x,y,24,'rgba(255,162,50,.47)');
        r(gold,x,y-5+Math.sin(t/160+i),3,5);r(white,x+1,y-3,1,3);
      }
    }
  }
  if(seated) halo(270,201,97,'rgba(255,181,101,.26)');
  drawNikitaSprite(c,311,200,0,-1);
  drawPaperLionSprite(c,seated?342:199,seated?197:236,t/17);
  if(seated) drawAnyaSprite(c,296,200,0,1);
  else drawAnyaSprite(c,player.x,player.y,player.frame,player.dir);
  if(seated) {r(wood,294,195,34,8);r(oak,294,195,34,2);}
  for(let i=0;i<60;i++){
    const x=(i*93+Math.sin(i+t/1700)*6+480)%480;
    r('#fff1aa99',x,(i*71+t/130)%260,1,1);
  }
  if(!seated) {
    const ready=lights && glass && tuned;
    for(const s of scene.stops) {
      if(scene[s.id] || (s.id==='seated' && !ready)) continue;
      const x=s.mx, y=s.my-25+2*Math.sin(t/360);
      halo(x,y,16,'rgba(255,195,77,.82)');
      r(white,x-1,y-6,3,13);r(white,x-5,y-1,11,3);
      r(gold,x-2,y-2,5,5);
    }
  }
  c.restore();
}
