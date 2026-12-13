import {drawAnyaSprite,drawNikitaSprite,drawPaperLionSprite,drawPineTree} from './sprites.js?v=48';
import {artist,fire,icon} from './careArt.js?v=48';

const gold='#ffe291',snow='#f5fbff',night='#141c37',red='#bc4154';
const clamp=x=>Math.min(1,Math.max(0,x));
const ease=x=>clamp(x)**2*(3-2*clamp(x));
export function sparkle(r,x,y,size,color=gold){
  r(color,x-size,y,2*size+1,1);r(color,x,y-size,1,2*size+1);
}
function orange(r,x,y){
  r('#b95227',x-6,y-4,12,10);r('#fc9426',x-7,y-3,14,7);
  r('#ffb537',x-5,y-5,10,7);r('#ffe89c',x-4,y-4,3,2);
  r('#2a8062',x,y-8,6,3);r('#70ac54',x+3,y-9,4,2);
}
function bouquet(r,x,y){
  for(let i=0;i<5;i++){
    const dx=(i-2)*4,dy=i%2?0:4;
    for(let j=0;j<14;j++)r('#487650',x+dx*j/14,y-j+dy,2,2);
    r(i%2?red:'#ed7991',x+dx-3,y-16+dy,7,5);
    r(i%2?'#ff8b89':'#ffd2c6',x+dx-2,y-18+dy,5,4);
    r(gold,x+dx,y-15+dy,2,2);
  }
  for(let i=0;i<7;i++)r('#f3d9aa',x-8+i,y-7+i*2,16-i*2,2);
  r(red,x-5,y-1,11,3);
}

function setting(c,kind,t){
  const {box:r,glow}=artist(c);
  const sky=c.createLinearGradient(0,0,0,104);
  sky.addColorStop(0,['#33274c','#071739','#111731','#171e41','#30275a'][kind]);
  sky.addColorStop(1,['#ea8978','#68b9cb','#69588a','#bf7296','#efaa78'][kind]);
  r(sky,0,0,320,150);
  for(let i=0;i<46;i++){
    const x=(i*173)%320,y=(i*37)%57;
    r('#e9edff',x,y,1,1);
    if(i%8===1 && Math.sin(t*2+i)>.1)sparkle(r,x,y,2,snow);
  }
  const moon=kind===1?238:72;
  glow(moon,34,37,'#ffecb65c');
  for(let j=-12;j<=12;j++){
    const w=Math.round(Math.sqrt(144-j*j));
    r('#fff2c8',moon-w,34+j,2*w+1,1);
  }
  for(let i=0;i<30;i++){
    const x=i*11,y=62+((i*19+kind*11)%24);
    r('#313553',x,y,12,38);
    r('#b5c5df',x,y,12,2);
    for(let j=0;j<10;j++) if((i*3+j)%5<2) r('#f4bd7d',x+2+4*(j%2),y+5+Math.floor(j/2)*5,2,2);
  }
  r('#92a9cb',0,95,320,60);r('#d5e3f7',0,101,320,49);
  for(let i=0;i<32;i++)r('#edf5ff',i*11,97+i%3,15,4);
  for(const [x,y,z] of [[8,94,3],[35,103,2],[275,92,2],[302,103,3]])drawPineTree(c,x,y,z);
  if(kind===0 || kind===4){
    for(let x=0;x<320;x++){
      const y=5+14*Math.abs(Math.sin(x/51));
      r(night,x,y,1,1);
      if(x%16===0){r(night,x,y,2,4);r(x%32?gold:'#fe8971',x-1,y+4,4,4);glow(x,y+5,9);}
    }
  }
  if(kind===1||kind===2){
    for(let x=0;x<320;x+=4)for(let j=0;j<7;j++){
      r('rgba(104,235,207,'+(.02+j*.014)+')',x,19+Math.sin(x/41+t*.6)*10+j*3,4,3);
    }
  }
  for(const x of [51,267]){
    r(night,x,55,3,58);r(night,x-3,106,9,8);
    r(night,x-6,43,15,18);r(gold,x-4,45,11,13);r(night,x+1,45,1,13);
    r(snow,x-7,41,17,3);r(snow,x-4,39,11,2);glow(x,51,38,'#ffbf608c');
    r(red,x-5,64,13,4);r(red,x+4,64,3,13);
  }
  for(let i=0;i<73;i++)r(snow,(i*67+t*(5+i%4))%320,(i*29+t*(7+i%9))%149,i%6?1:2,2);
  for(let i=0;i<16;i++)r('#b2c5e0',i*21,124+(i%4)*5,11,2);
}
export function vignette(c,kind,beat,fraction,t){
  const {box:r,glow}=artist(c),p=beat+fraction;
  setting(c,kind,t);
  const bob=Math.round(Math.sin(t*4));
  function lion(x,y,hop=0){
    c.save();c.translate(Math.round(x),Math.round(y-hop));c.scale(3,3);
    drawPaperLionSprite(c,0,0,t*44);c.restore();
  }
  function anya(x,y,sit=0,eyes=false){
    c.save();c.translate(Math.round(x),Math.round(y));c.scale(3,3);
    if(sit){
      c.beginPath();c.rect(-10,-30,20,29);c.clip();
    }
    drawAnyaSprite(c,0,0,0,1);
    if(eyes){
      r('#f5d4be',-3,-15,7,2);r('#64372e',-2,-14,2,1);r('#64372e',1,-14,2,1);
    }
    c.restore();
    if(sit)for(const d of [-1,1]){
      r('#33395c',x+d*8-5,y-8,11,8);r('#211825',x+d*9-6,y-3,12,6);
    }
  }
  r('#a3b8d7',108,116,99,5);
  if(kind===0){
    const sitting=p<3, x=218+70*Math.sin(Math.PI*clamp(p/2))-41*ease(p-1);
    anya(136,sitting?118:107,sitting);
    lion(x,111,Math.abs(Math.sin(t*7))*4);
    if(p<1)for(let k=0;k<3;k++)r('#845340',156+k*4,99+k%2*3+bob,2,2);
    if(p>=1&&p<2.8)orange(r,x-14-13*ease(p-2),93-9*ease(p-2)+bob);
    if(p>=2.8){
      for(let i=0;i<3;i++)r('#ff982d',149+i*4,80+i*2,5,4);
      r('#fd9b2e',x-9,81,18,6);r('#408049',x,78,6,3);
      icon(c,3,x-3,61+bob);
    }
  }else if(kind===1){
    const frozen=1-ease((p-1.6)/1.35);
    anya(130+(p<1?bob:0),109,0,p<2.4);
    if(frozen){
      c.save();c.globalAlpha=frozen;
      for(let y=0;y<91;y++){
        const w=Math.min(25,6+y,11+91-y);
        r('#98eaff99',130-w,30+y,w*2,1);
        r('#d4fcff',130-w,30+y,2,1);r('#6cb8ec',129+w,30+y,2,1);
        if(y%39<7)r('#ffffffaa',130-w,30+y,w*2,1);
      }
      for(let i=0;i<6;i++)sparkle(r,110+i*8,45+i*13,3,snow);
      c.restore();
    }
    lion(213,110,Math.abs(bob)*2);
    if(p>=1){
      c.save();c.translate(174,114);c.scale(1.3,1.3);
      fire(c,0,0,t*52);c.restore();
      glow(154,98,63,'#ff983775');
    }
    for(let i=0;i<7;i++)r('#97dcec',97+i*8,121+(i%2)*3,6,2);
    if(p>=3)r(gold,142,86+bob,9,6);
  }else if(kind===2){
    const asleep=p<3;
    if(asleep){
      c.save();c.translate(144,116);c.rotate(-Math.PI/2);c.scale(2,2);
      drawAnyaSprite(c,0,0,0,1);r('#f5d4be',-3,-15,7,2);
      r('#65372b',-2,-14,2,1);r('#65372b',1,-14,2,1);c.restore();
      for(let j=0;j<3;j++){
        const y=79-j*12+bob,x=105+j*9;
        r(snow,x,y,7,2);r(snow,x,y+6,7,2);
        for(let i=0;i<3;i++)r(snow,x+5-i*2,y+2+i,2,2);
      }
    }else anya(135,112,1);
    const width=Math.round(62*ease(p-.65));
    if(width){
      c.save();c.beginPath();c.rect(176-width,81,width,50);c.clip();
      const y=asleep?101+bob:93;
      r('#b4414c',114,y,62,24);
      for(let i=0;i<6;i++)r('#702a46',119+i*11,y,4,24);
      for(let i=0;i<3;i++)r('#fab777',114,y+i*9,62,2);
      for(let i=0;i<12;i++)r(snow,114+i*5,y+24,2,3);
      c.restore();
    }
    lion(200-21*ease(p-1),117);
    if(beat===2){
      r('#fff8e9',169,30,55,33);r(snow,176,25,40,44);
      r(snow,159,61,7,6);r(snow,149,74,4,4);
      r('#ab3c37',186,38,19,18);r('#33273d',191,39,14,13);
      r(gold,196,41,4,6);steamZ(r,196,36,bob);
    }
  }else if(kind===3){
    const hug=p>=3;
    anya(139,109,0,hug);
    if(p<2){
      r(night,151,75,13,22);r('#96e8db',153,77,9,16);glow(155,84,21,'#a4fff477');
      r('#f6d4ba',150,88,7,6);
      r('#356d74',177,42,66,21);r('#356d74',177,63,7,5);
      if(beat)r('#f7e9c9',194,67,65,21);
      c.font='bold 9px sans-serif';c.textAlign='left';c.fillStyle=snow;c.fillText('Мне грустно',182,56);
      if(beat){c.fillStyle=night;c.fillText('Уже бегу!',203,81);}
    }else{
      const x=Math.round(335-174*ease(p-2));
      c.save();c.translate(x,109);c.scale(3,3);
      drawNikitaSprite(c,0,0,hug?0:Math.floor(t*9)%4,-1);c.restore();
      bouquet(r,x+(hug?15:-18),94+bob);
      if(hug){
        r('#a4b1c2',131,84,33,8);r('#f5d4be',129,84,7,8);
        r('#384061',144,91,26,6);r('#e39d56',166,91,6,6);
        for(let i=0;i<3;i++)icon(c,3,141+i*10,30+i%2*7+bob);
      }
    }
    lion(94,117);
  }else{
    glow(156,74,88,'#ffcf6f9c');
    anya(147,105-Math.abs(Math.sin(t*3))*9);
    lion(187,110,Math.abs(Math.sin(t*4))*18);
    for(let i=0;i<21;i++)sparkle(r,157+Math.sin(i*31+t)*68,65+Math.cos(i*17+t)*50,i%3+1);
    for(let i=0;i<3;i++)icon(c,3,127+i*20,13+Math.sin(t*3+i)*6|0);
  }
}
function steamZ(r,x,y,bob){
  for(let j=0;j<3;j++)r('#b29084',x+j*4,y-3+bob,1,4);
}
