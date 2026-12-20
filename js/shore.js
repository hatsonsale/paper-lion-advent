import { drawPineTree, drawFestiveTree, drawGrandChristmasTree } from "./sprites.js?v=50";
const snow = '#eef5ff', amber = '#ffe8b3', night = '#1b294d', blue = '#47628b';
function brush(ctx) {
  return (color,x,y,w,h) => {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x),Math.round(y),w,h);
  };
}

export function skyline(ctx,t) {
  const box = brush(ctx);
  // Layers of ice crystals and a distant illuminated embankment.
  for (let x=0; x<480; x+=3) {
    const y = 52 + Math.sin(x/54 + t/170)*9 + Math.cos(x/37)*7;
    const strength = .08 + .06*Math.sin(x/35+t/120);
    for (let row=0; row<6; row++)
      box('rgba(105,239,213,' + strength*(row+1)/6 + ')',x,y+row*4,3,4);
  }
  for (let i=0; i<40; i++) {
    const x=i*12, h=5+((i*37)%17), y=106-h;
    box('#101d39',x,y,11,h);
    box(blue,x,y,11,1);
    if (i%5===0) box(night,x+4,y-6,2,6);
    for (let j=0;j<h-4;j+=4)
      for (let k=0;k<3;k++)
        if ((i*11+j+3*k)%7<3) box((i+j+k)%4 ? '#bd9063':amber,x+2+3*k,y+j+2,1,2);
  }
}

function cottage(ctx,x,y,dome,t,open) {
  const box=brush(ctx);
  const wood=dome ? '#35616b' : '#963e43';
  const light=open ? amber : '#92adc9';
  box('#9cb3d3',x-33,y-2,70,6);
  box(night,x-28,y-29,56,30);
  box(wood,x-26,y-27,52,24);
  for (const dx of [-20,10]) {
    box(night,x+dx-2,y-20,14,15);
    box(light,x+dx,y-18,10,11);
    box(wood,x+dx+4,y-18,2,11);
    box(wood,x+dx,y-14,10,1);
    box(snow,x+dx-2,y-6,14,2);
  }
  box(night,x-6,y-17,12,17);
  box(blue,x-4,y-15,8,14);
  box(amber,x+1,y-9,2,2);
  box(snow,x-9,y,18,2);
  if (dome) {
    for (let r=0;r<12;r++) {
      const w=Math.round(Math.sqrt(576-r*r*4));
      box(night,x-w,y-31-r*2,2*w,2);
      box(blue,x-w+3,y-31-r*2,w-3,2);
      box(snow,x-w,y-31-r*2,3,2);
    }
    for (let j=0;j<8;j++) box(blue,x+5+3*j,y-47-2*j,5,7);
    box(night,x+25,y-63,7,10);
    box(light,x+31,y-62,2,8);
    box(amber,x-1,y-26,3,7);
    box(amber,x-3,y-24,7,3);
  } else {
    box(night,x+14,y-50,7,19);
    box(snow,x+13,y-52,9,3);
    for(let i=0;i<5;i++){
      const a=(t/6+i*6)%30;
      box('rgba(255,255,255,'+(.65-a/48)+')',x+16+a/3+Math.sin(a/4)*2,y-55-a,4,4);
    }
    for(let i=0;i<7;i++){
      box(night,x-32+i*4,y-31-i*3,64-i*8,4);
      box(snow,x-32+i*4,y-33-i*3,64-i*8,3);
    }
    box(snow,x-7,y-28,14,9);
    for(let i=0;i<6;i++) for(const d of [-1,1]) box(wood,x+d*(6-i),y-27+i,1,1);
  }
  box(night,x-32,y-32,64,3);
  for(let i=0;i<11;i++) box(i%3===0?'#e88b5a':light,x-31+i*6,y-30,2,3);
}

export function shore(ctx,t,height,lit) {
  const box=brush(ctx);
  for(let x=0;x<480;x+=6) {
    const y=height-42+Math.round(4*Math.sin(x/36)+3*Math.cos(x/16));
    box(snow,x,y-3,6,4);
    box(blue,x,y,6,30);
    box(night,x,y+3,6,28);
    if(x%18===0) box(lit && x>370 && x<420 ? amber:blue,x+Math.sin(t/45+x)*3,y+8+(x%13),8,1);
  }
  church(ctx,400,1306,t);
  cottage(ctx,94,1360,true,t,true);
  for (let i=0;i<82;i++) {
    const x=(i*83)%480, y=1000+(i*61)%1000;
    box('rgba(255,255,255,.55)',x,y,6,1);
    box('rgba(255,255,255,.55)',x+8,y-2,2,1);
  }
}

// Scenery stays independent of the stories assigned to the lanterns.
export function valley(ctx,t,missing=false) {
  const box=brush(ctx);
  for (let i=0;i<24;i++) {
    const y=1025+i*41;
    for (const x of [18+(i*29)%40,465-(i*17)%32]) {
      if ((x>410 && y>1220 && y<1320) || (x<100 && ((y>1390 && y<1510) || (y>1750 && y<1840))) ||
          (x>400 && ((y>1360 && y<1445) || (y>1510 && y<1600) || (y>1880 && y<2000)))) continue;
      if (!missing && i%5===1) drawFestiveTree(ctx,x,y,t);
      else drawPineTree(ctx,x,y,1+(i%3)*.25);
    }
  }
  for(const [x,y] of [[78,1298],[82,1620],[394,1740],[98,1960]])
    if(missing)drawPineTree(ctx,x,y,1.6);else drawGrandChristmasTree(ctx,x,y,t);

  // A pair of skaters circling the ice.
  for(let i=-14;i<=14;i++){
    const w=Math.round(Math.sqrt(196-i*i)*4);
    box(snow,74-w-4,1450+i*2,w*2+8,3);
    box(i%3===0?'#99badb':'#91b3d6',74-w,1450+i*2,w*2,2);
  }
  for(let i=0;i<2;i++){
    const a=t/65+i*2.7;
    const x=74+Math.cos(a)*37, y=1450+Math.sin(a)*16;
    box(snow,x-7,y,14,1);
    box(night,x-2,y-6,4,6);
    box(i?'#b74646':'#326459',x-4,y-13,8,9);
    box(amber,x-3,y-18,6,5);
    box(night,x-4,y-20,8,3);
    box(snow,x-1,y-22,2,2);
    box('#e88b5a',x-(Math.sin(a)>0?4:10),y-13,14,2);
  }

  // Elevated railway behind the path, with a footbridge over the crossing.
  for(let x=0;x<480;x+=8) box(blue,x,1573,4,11);
  for(const y of [1574,1581]) box(night,0,y,480,2);
  for(let i=0;i<3;i++){
    const x=Math.floor(t*.65)%850-65-i*58;
    box(night,x-2,1572,60,6);
    box('#963e43',x,1556,55,18);
    box(snow,x-1,1554,57,3);
    for(let k=0;k<5;k++) box(amber,x+4+k*10,1559,7,8);
    box(amber,x,1569,55,1);
  }
  for(let i=0;i<15;i++) {
    const x=211+i*5, y=1554+i*2.5;
    box('#694841',x,y,6,14);
    box('#ba8660',x,y,5,12);
    box(snow,x,y,5,2);
    if(i%3===0) box(night,x,y-6,2,8);
  }
  cottage(ctx,408,1546,false,t,true);
  cottage(ctx,76,1820,false,t,true);
  if(!missing)for(const y of [1680,1860]) {
    const start=y===1680?300:26;
    for(let i=0;i<=120;i++) {
      const h=y-14+12*Math.sin(i*Math.PI/120);
      box(night,start+i,h,1,1);
      if(i%10===0) box(i%20 ? amber : '#b74646',start+i-1,h+1,3,4);
    }
    for (const x of [start,start+120]) box(night,x,y-17,3,33);
  }
}

// Red brick, copper nave and four pinnacles of St Andrew's.
function church(ctx,x,y,t) {
  const r=brush(ctx);
  ctx.save();
  ctx.translate(x,y);
  r('#91a4c0',-50,-1,103,6);
  r('#81483e',-46,-34,86,35);
  for(let i=0;i<8;i++){
    r('#29948e',-48+i,-34-i*2,76-i,2);
    r(snow,-48+i,-35-i*2,3,2);
  }
  r(snow,-41,-51,65,3);
  for(let i=-43;i<16;i+=11) {
    r('#693b39',i,-32,2,32);
    r(night,i+3,-25,7,20);
    r(night,i+5,-28,3,4);
    r(amber,i+4,-23,5,16);
    r('#b9784a',i+6,-25,1,18);
    r('#b9784a',i+4,-17,5,1);
  }
  r('#603638',13,-60,32,61);
  r('#995748',16,-60,23,61);
  for(let i=0;i<4;i++){
    const sx=[12,34,21,43][i], sy=i<2?-60:-55;
    r('#70403b',sx,sy,5,54);
    for(let j=0;j<4;j++) r(night,sx-1+j,sy-3-j*3,7-2*j,3);
    r(snow,sx-1,sy-2,7,2);
    r(night,sx+2,sy-17,1,5);
    r(night,sx,sy-16,5,1);
  }
  for(const dx of [24,31]) {
    r(night,dx,-47,5,15);
    r(night,dx+1,-49,3,2);
    for(let i=0;i<3;i++) r(blue,dx,-44+i*4,5,1);
  }
  r(night,22,-16,13,17);
  for(let j=0;j<6;j++) r(night,22+j,-17-j,13-j*2,1);
  r(amber,24,-14,9,15);
  r('#aa6940',28,-14,1,15);
  r(snow,19,0,20,2);
  for(const dx of [-49,-12,7,45]){
    r('#af7975',dx,-10,6,13);
    r('#287e78',dx-1,-12,8,3);
    r(snow,dx,-14,6,2);
  }
  for(let i=-42;i<6;i+=3) r(night,i,-6,1,8);
  r(night,-44,-5,50,1);
  const light=ctx.createRadialGradient(28,-6,0,28,-6,20);
  light.addColorStop(0,'rgba(255,199,92,.5)');
  light.addColorStop(1,'rgba(255,199,92,0)');
  r(light,8,-26,40,40);
  ctx.restore();
}

// The last stretch of December. Leave the middle of the street clear for the lanterns.
export function winterWalk(ctx,t,top,bottom,missing){
  const box=brush(ctx);
  const visible=y=>y>=top-14&&y<bottom+98;
  for(let i=0;i<22;i++){
    const y=2025+i*41;
    if(!visible(y))continue;
    for(const x of [18+i*19%39,463-i*13%34]){
      if(x<100&&((y>=2040&&y<=2130)||(y>=2320&&y<=2390))||
         x>400&&((y>=2050&&y<=2130)||(y>=2570&&y<=2665)||y>=2810))continue;
      if(!missing&&i%5===3)drawFestiveTree(ctx,x,y,t);
      else drawPineTree(ctx,x,y,1+i%3*.25);
    }
    for(let j=0;j<7;j++){
      const x=(i*67+j*83)%469,h=y-j*6;
      box('#f3f8ff',x,h,7,2);box('#f3f8ff',x+8,h-1,2,1);
    }
  }
  for(const [x,y,dome] of [[404,1990,false],[78,2198,true],[395,2261,false],[405,2454,true],[85,2540,false],[404,2750,false],[73,2868,true]]){
    if(visible(y))cottage(ctx,x,y,dome,t,!missing);
  }
  for(const [x,y] of [[92,2042],[405,2176],[84,2444],[392,2547],[81,2710],[318,2811]]){
    if(!visible(y))continue;
    if(missing)drawPineTree(ctx,x,y,1.5);
    else drawGrandChristmasTree(ctx,x,y,t);
  }
  // Two tram stops with a moving red car and a sagging contact wire.
  for(const [x,y] of [[0,2094],[354,2600]]){
    if(!visible(y))continue;
    box(blue,x,y,126,2);box('#93aace',x,y+5,126,2);
    for(let i=0;i<126;i+=7)box('#758bae',x+i,y,2,7);
    for(let i=0;i<126;i++)box(night,x+i,y-49+Math.sin(i/40)*3,1,1);
    for(const a of [9,115]){box(night,x+a,y-53,3,52);box(snow,x+a-1,y-55,5,3);}
    const a=x+26+Math.round(22*Math.sin(t/120+x));
    box(night,a+32,y-46,3,14);box(night,a+26,y-47,16,2);
    box(night,a,y-34,73,30);box('#af3944',a+2,y-32,69,26);
    box('#fbe7bd',a+2,y-17,69,4);box(snow,a+1,y-36,71,4);
    for(let j=0;j<7;j++){
      box(night,a+4+j*9,y-30,8,12);box(missing?blue:amber,a+5+j*9,y-29,6,9);
    }
    for(const dx of [9,53])box(night,a+dx,y-5,10,5);
    box(amber,a+68,y-11,4,3);
  }
}
