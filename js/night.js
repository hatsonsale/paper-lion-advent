export function isNight(date=new Date()){
  const m=date.getHours()*60+date.getMinutes();
  return m>=1 && m<480;
}

export function eveningWear(c,walk,dir){
  c.save();
  c.scale(.5,.5);
  const r=(color,x,y,w,h)=>{c.fillStyle=color;c.fillRect(x,y,w,h);};
  const ink='#141323',silver='#effaff',wine='#84233e',silk='#292338',skin='#efc4b0';
  // Tall leather boots and a pleated satin skirt.
  for(const s of [-1,1]){
    const x=s*5,dy=walk===(s===1?3:1)?-2:0;
    r(ink,x-3,-5,6,10+dy);r('#443753',x-2,-4,2,7+dy);
    r(ink,x-3+(dir<0?-2:0),3+dy,8,3);r('#a7a5bc',x-2,-4,4,1);
  }
  r('#6c342e',-11,-38,22,22);
  for(const s of [-1,1]) {
    const x=s<0?-12:8;
    r(skin,x,-21,4,13);r('#1c1524bb',x,-21,4,13);
    for(let i=0;i<5;i++)r('#917081',x+i%2,-20+i*2,2,1);
    r(ink,x,-10,4,2);r(skin,x,-8,4,3);
  }
  r(skin,-8,-22,16,6);r('#36253c99',-8,-22,16,6);
  r(ink,-8,-18,16,8);r(silk,-5,-17,9,6);r('#665069',-6,-17,11,1);
  r(wine,-8,-11,16,9);r('#591d36',-9,-7,18,6);
  for(const x of [-7,-2,3]){r('#a93651',x,-10,3,8);r('#cc5364',x,-6,1,4);}
  r(ink,-8,-12,16,2);r(silver,-1,-12,3,2);
  for(let i=0;i<4;i++){r('#c1c6e5',-4+i,-21+i,1,1);r('#c1c6e5',4-i,-21+i,1,1);}
  r(silver,-1,-18,3,3);r('#89d8ec',0,-16,1,2);
  // Hair down with a silver crescent clip.
  r('#60372c',-11,-37,22,13);r('#79432e',-9,-41,18,9);
  r('#935437',-6,-43,12,6);
  r('#f5d4be',-8,-34,16,13);r(skin,-6,-22,12,2);
  for(let i=0;i<4;i++){
    r('#a7603c',-10+i*2,-34-i*2,4,6);
    r('#b87446',5+i,-36+i*2,3,4);
  }
  r('#a65e3b',-11,-30,3,10);r('#82442f',8,-31,3,10);
  const shift=dir>0?1:-1;
  for(const x of [-5,3]){
    r('#65342a',x+shift,-31,3,1);r(ink,x+shift,-29,3,3);
    r(silver,x+shift,-29,1,1);r('#f1a199',x,-25,3,1);
  }
  r('#a83a53',shift-2,-23,4,1);
  r(silver,-10,-38,2,5);r(silver,-8,-34,4,2);r(silver,-7,-37,1,1);
  r(silver,-10,-25,2,3);r(silver,9,-25,2,3);
  c.restore();
}
export function nightPortrait(c){
  const r=(color,x,y,w,h)=>{c.fillStyle=color;c.fillRect(x,y,w,h);};
  r('#62362a',15,9,34,11);r('#83492e',19,6,26,10);r('#a9653f',23,4,17,6);
  r('#bd835b',18,12,9,2);r('#eaedf9',14,14,2,7);r('#eaedf9',16,20,6,2);
  r('#eec2ab',13,50,38,14);r('#24152abd',13,50,38,14);
  r('#181624',20,56,24,8);r('#524053',22,57,20,2);
  for(const x of [15,46]){r('#ffecce',x,33,3,4);r('#d5e7ff',x,37,3,3);}
  for(let i=0;i<8;i++){r('#d3e2ef',23+i,48+i,2,1);r('#d3e2ef',39-i,48+i,2,1);}
  r('#e1faff',30,55,4,5);r('#69c1dd',31,56,2,3);
  r('#a82c4a',28,38,8,2);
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
