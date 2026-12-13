export function isNight(date=new Date()){
  if(typeof window!=='undefined'&&new URLSearchParams(window.location.search).get('night')==='1')return true;
  const m=date.getHours()*60+date.getMinutes();
  return m>=1 && m<480;
}

export function eveningWear(c,walk,dir){
  c.save();
  c.scale(.5,.5);
  const r=(color,x,y,w,h)=>{c.fillStyle=color;c.fillRect(x,y,w,h);};
  const ink='#0c0a14',black='#181422',gloss='#4b415e',skin='#ecc0a5',gold='#f2c46d',crimson='#c80f35';
  // Sleek high-gloss thigh-high boots on heels & sheer tights.
  for(const s of [-1,1]){
    const x=s*4,dy=walk===(s===1?3:1)?-2:0;
    r('#6a4a55',x-2,-9,4,11); // sheer dark tights
    r(ink,x-3,-5,6,9+dy);    // tall thigh-high leather boots
    r(gloss,x-2,-4,1,7+dy);  // glossy leather shine!
    r(crimson,x-2,-5,4,1);   // crimson boot cuff accent
    r(ink,x-3+(dir<0?-2:0),3+dy,8,2);
    r(crimson,x-1-dir*2,5+dy,2,2); // stiletto heel!
  }
  // High-contrast golden Lioness tail with fluffy tuft (clearly readable at game scale!)
  const tSway=walk%2===1?3:0;
  const tx=dir>=0?-9:9;
  const ts=dir>=0?-1:1;
  c.strokeStyle='#140e18';c.lineWidth=4.5;
  c.beginPath();c.moveTo(tx,-9);c.bezierCurveTo(tx+ts*11,-5+tSway,tx+ts*16,-16-tSway,tx+ts*12,-23+tSway);c.stroke();
  c.strokeStyle='#f2b84b';c.lineWidth=2.5;
  c.beginPath();c.moveTo(tx,-9);c.bezierCurveTo(tx+ts*11,-5+tSway,tx+ts*16,-16-tSway,tx+ts*12,-23+tSway);c.stroke();
  r('#5e321e',tx+ts*12-3,-27+tSway,6,6);
  r('#f7d06b',tx+ts*12-2,-26+tSway,4,4);
  r('#452427',-10,-38,20,20);
  r('#583432',-12,-32,7,17);
  // Bare shoulders & sleek long black opera gloves
  for(const s of [-1,1]) {
    const x=s<0?-11:8;
    const dy=(s>0?walk===1:walk===3)?-2:0;
    r(skin,x,-21,3,5);
    r(ink,x,-16,3,10+dy);    // long glossy black gloves
    r(gloss,x+1,-15,1,7+dy); // glove highlight
    r(gold,x,-16,3,1);       // gold cuff trim
  }
  // Fitted black leather corset bodice with sweetheart plunge & crimson lacing!
  r(skin,-8,-22,16,6);
  for(let i=0;i<8;i++){
    const w=8-Math.floor(i/3);
    r(black,-w,-21+i,2*w,1);
    const v=Math.max(0,5-i);
    r(skin,-v,-21+i,2*v,1);
  }
  r(ink,-6,-14,12,5);
  r(gloss,-4,-19,1,6);r(gloss,3,-19,1,6); // leather corset sheen
  r(crimson,-1,-14,2,4); // subtle corset lacing accent
  r(gold,-6,-12,12,2);r('#fff0b3',-2,-12,4,2); // gold waist belt & buckle
  // High-slit asymmetrical evening mini skirt with glossy shine
  for(let i=0;i<17;i++){
    const x=i-8, hem=-5+Math.floor(i/5);
    r(x<0?black:ink,x,-10,1,hem+11);
    if(i===4||i===12)r(gloss,x,-9,1,6);
    r(i%4===0?gold:crimson,x,hem,1,1);
  }
  // Black velvet choker + glowing ruby pendant
  r(ink,-4,-22,8,2);
  r(gold,-1,-22,2,1);
  r('#dbab63',-1,-19,2,1);
  r('#97092d',-2,-18,4,3);r('#ec1637',-2,-18,3,2);
  r('#ffb6a4',-1,-18,1,1);r('#be0b32',-1,-15,2,1);

  // Side part, chestnut waves, red lipstick & BOLD rounded golden Lioness Ears!
  r('#50302c',-10,-37,20,12);r('#603832',-8,-41,16,9);
  r('#5b332a',-5,-42,10,6);
  // Bright gold headband + large, instantly readable rounded Lioness Ears!
  r('#ffe082',-9,-42,18,2);
  for(const ex of [-12,4]){
    r('#261510',ex,-51,8,10);    // dark outline so ears pop against dark night sky!
    r('#e5a345',ex+1,-50,6,8);   // warm golden lioness ear fur
    r('#ffcf75',ex+2,-49,4,6);   // bright gold highlight
    r('#f7a899',ex+2,-47,4,4);   // cute pink-peach inner ear
  }
  r('#f2c7af',-7,-35,15,12);r(skin,-5,-23,11,2);
  for(let i=0;i<9;i++){
    r('#74422d',2-i,-39+i,3,4);
    r('#aa6841',1-i,-39+i,1,2);
  }
  r('#573327',-10,-32,4,12);r('#68392a',-9,-27,4,10);
  r('#a66039',-8,-28,1,9);r('#d58d56',-9,-24,1,4);
  r('#8f5135',7,-36,2,6);
  const shift=dir>0?1:-1;
  for(const x of [-5,3]){
    r('#875542',x+shift,-31,3,1);r('#3e2926',x+shift,-29,3,2);
    r('#fff4df',x+shift,-29,1,1);r('#e6a18b',x,-26,3,1);
  }
  r('#c0052c',shift-2,-24,4,1);r('#a80a29',shift+2,-25,1,1);r('#ed2538',shift-1,-23,2,1);
  r('#ffe39e',8,-26,1,4);r('#fff8d8',7,-23,3,1);

  // High-contrast Lioness whip with bright gold handle & glossy outline!
  const hx=dir>=0?10:-12;
  const s=dir>=0?1:-1;
  const sway=walk%2===1?2:0;
  r('#ffe082',hx,-12,3,7);
  r(crimson,hx,-13,3,2);
  c.strokeStyle='#0a0810';
  c.lineWidth=3.5;
  c.beginPath();
  c.moveTo(hx+1,-6);
  c.bezierCurveTo(hx+s*15,-11+sway,hx+s*22,3-sway,hx+s*11,9+sway);
  c.bezierCurveTo(hx+s*4,14,hx+s*18,18-sway,hx+s*26,10+sway);
  c.stroke();
  c.strokeStyle='#9a8cb8';
  c.lineWidth=1.2;
  c.beginPath();
  c.moveTo(hx+1,-6);
  c.bezierCurveTo(hx+s*15,-11+sway,hx+s*22,3-sway,hx+s*11,9+sway);
  c.stroke();
  r('#ff2e4c',hx+s*25,8+sway,4,3);

  c.restore();
}

export function nightPortrait(c){
  const r=(color,x,y,w,h)=>{c.fillStyle=color;c.fillRect(x,y,w,h);};
  const hair='#4c2b26',light='#955837',skin='#f2c4ac',black='#191723',copper='#cb7440';
  r('#101329',0,0,64,64);
  for(const [x,y] of [[6,13],[15,5],[49,8],[55,17],[9,32],[56,38]]){
    r('#efc979',x-2,y,5,1);r('#fff2d6',x,y-2,1,5);
  }
  r(hair,14,16,35,42);r(hair,18,10,28,12);r(hair,23,7,18,9);
  // Rounded Lioness Ears on a thin gold headband!
  r('#f2c46d',18,12,28,2);
  for(const ex of [14,40]){
    r('#3d221c',ex,2,10,11);r('#875032',ex+1,3,8,9);
    r('#b87444',ex+2,4,6,6);r('#f0b095',ex+3,5,4,5);
    r('#f2c46d',ex+1,11,8,1);
  }
  r('#66392c',12,25,11,31);r('#814934',10,40,8,14);
  r('#d8a189',28,37,11,13);r(skin,17,48,32,14);
  for(let i=0;i<16;i++){
    const w=Math.min(27,15+i*2);
    r(black,33-w,48+i,w*2,1);
    const v=Math.max(0,11-i);
    r(skin,33-v,48+i,2*v,1);
  }
  for(const x of [9,49]){
    r('#674952',x,54,9,10);
    for(let k=0;k<4;k++){
      r(copper,x+2*k,56+k,2,1);r('#f1ac64',x+6-2*k,59+k,1,1);
    }
  }
  for(let i=0;i<5;i++){r('#c18e57',27+i,47+i,1,1);r('#c18e57',38-i,47+i,1,1);}
  // Velvet choker with golden ring & ruby pendant
  r('#12101a',27,45,12,3);r('#f2c46d',32,45,3,3);r('#12101a',33,46,1,1);
  r('#a97342',31,51,4,2);r('#850e2a',30,53,6,4);
  r('#dc0028',30,53,5,3);r('#ff3341',31,53,3,2);
  r('#ffd4c3',31,53,1,1);r('#ac0028',31,57,4,1);r('#840c2a',32,58,2,1);
  r(skin,22,18,24,21);r(skin,25,15,18,8);r(skin,24,39,20,3);r(skin,28,42,13,2);
  r('#e5af94',22,26,2,10);r('#e9b297',34,30,2,4);r('#d5917d',34,33,3,1);
  for(const x of [26,38]){
    r('#98644b',x,24,6,1);r('#261717',x-1,28,8,1);r('#261717',x+(x<32?-2:7),27,1,1); // fierce feline eyeliner wings!
    r('#f9e3ce',x,29,6,2);r('#47322a',x+1,28,3,3);r('#fff3df',x+1,28,1,1);
    r('#eead96',x,33,5,2);
  }
  r('#be0a28',31,37,9,1);r('#9a0924',39,36,2,1);
  r('#e31232',32,36,3,1);r('#d70e2e',36,36,2,1);
  r('#ec1d36',33,38,5,1);r('#ff6570',34,38,2,1);
  for(let i=0;i<16;i++){
    r('#683b2b',35-i,10+i,4,5);r(light,35-i,11+i,2,2);
    r('#b5734b',32-i,11+i,1,2);
  }
  r('#66382a',16,26,6,24);r(light,17,29,2,20);
  r('#ad714b',17,39,1,7);r('#64372e',19,43,5,10);r(light,22,50,5,2);
  r('#ffda90',46,33,1,8);r('#fff6de',45,39,3,3);
  // Gloved hand & coiled leather whip handle peeking at lower-right corner of portrait!
  r('#12101a',50,47,8,15);r('#4b415e',52,49,2,10);
  r('#f2c46d',53,42,3,8);r('#c80f35',53,41,3,2);
  c.strokeStyle='#12101a';c.lineWidth=2;
  c.beginPath();c.moveTo(54,41);c.bezierCurveTo(60,34,62,48,57,54);c.stroke();
}

export function twilight(c,cam,h,days,lit,t){
  c.save();
  c.fillStyle='rgba(12,21,68,.59)';
  c.fillRect(0,Math.max(106,cam),480,h);
  c.globalCompositeOperation='screen';
  function glow(x,y,r,color){
    if(y+r<cam||y-r>cam+h)return;
    const g=c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,color);g.addColorStop(1,'transparent');
    c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);
  }
  for(const d of days)if(lit(d))glow(d.x,d.y-9,43+Math.sin(d.day+t/25)*2,'#ffb34e8a');
  for(const [x,y] of [[420,172],[397,371],[85,435],[398,500],[111,557],[354,614],[156,865],[428,1295],[410,1531],[77,1805],[397,1925]])
    glow(x,y,36,'#ffb556a1');
  for(let j=0;j<68;j++){
    const x=(j*237)%478,y=110+(j*71)%1930;
    glow(x,y,2+Math.sin(j+t/37),'#b2dcffcf');
  }
  c.restore();
}

// A closer view of the outfit above the midnight walking guide.
export function nightView(c){
  const r=(color,x,y,w,h)=>{c.fillStyle=color;c.fillRect(x,y,w,h);};
  const sky=c.createLinearGradient(0,0,0,78);
  sky.addColorStop(0,'#0e1331');sky.addColorStop(1,'#65588e');
  r(sky,0,0,288,94);
  for(let i=0;i<55;i++)r('#dae6fc',i*139%288,i*71%44,1,1);
  c.fillStyle='#ffebae';c.beginPath();c.arc(215,20,12,0,Math.PI*2);c.fill();
  for(let i=0;i<26;i++){
    const x=i*12,y=38+i*17%19;
    r('#18243e',x,y,11,45);r('#96aed0',x,y,11,2);
    for(let k=0;k<8;k++)if((i+k)%3)r('#f2b478',x+2+k%2*4,y+4+Math.floor(k/2)*5,2,2);
  }
  r('#293859',0,64,288,20);
  for(let j=0;j<52;j++)r(j%3?'#776895':'#e4b575',j*83%288,65+j*7%16,3+j%7,1);
  for(let x=0;x<288;x+=8)r('#131829',x,65,2,20);
  r('#b7c9ea',0,62,288,2);r('#151829',0,64,288,3);
  r('#96add7',0,83,288,11);r('#cedeef',0,83,288,3);
  for(const x of [38,244]){
    r('#12152d',x,28,3,60);r('#12152d',x-6,13,16,19);r('#ffca7b',x-4,15,12,14);
    r('#f8ebd3',x-7,11,18,3);
    const g=c.createRadialGradient(x,20,2,x,20,31);
    g.addColorStop(0,'#ffd67bbc');g.addColorStop(1,'transparent');
    r(g,x-31,-11,62,62);
  }
  c.save();c.translate(143,80);c.scale(1.7,1.7);eveningWear(c,0,1);c.restore();
  for(let j=0;j<50;j++)if(Math.abs(j*17%288-143)>24)r('#eaf3ff',j*17%288,j*43%84,2,2);
}
