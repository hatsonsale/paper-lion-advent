import {pen,snow,ink,ivory,aqua,gold,owl,pupil} from './magicArt.js?v=95';
import {houses,clamp} from './magicRules.js?v=95';
import {drawPaperLionSprite} from './sprites.js?v=57';

export const mailCount=21;
export function flightPath(){
  const mail=[],gusts=[];
  const height=[159,138,178,218,156,98,133,197,245,177,106,77,128,203,251,174,113,180,236,163,105];
  height.forEach((y,i)=>{
    const x=460+208*i;
    mail.push({x,y,done:false});
    if(i>2&&i%3===1)gusts.push({x:x-85,y:y>161?97:245,done:false});
  });
  return {mail,gusts,y:171,aim:null,speed:0,z:0,clock:0,score:0,chain:0,streak:0,slow:false,paused:false,pop:'',until:0};
}
export function tickMail(b,dt,vertical,play){
  if(b.paused)return false;
  const time=b.slow?dt*.68:dt;
  b.clock+=time;
  const speed=128+38*Math.min(1,b.z/4200);
  b.z+=time*speed;
  // Automatic horizontal travel. Easing and drag make short taps precise.
  const goal=b.aim==null?vertical*188:clamp((b.aim-b.y)*6.5,-198,198);
  b.speed+=(goal-b.speed)*Math.min(1,dt*11);
  b.y=clamp(b.y+b.speed*dt,61,284);
  for(const item of b.mail){
    if(item.done)continue;
    const dx=item.x-b.z;
    if(Math.abs(dx)<=26&&Math.abs(b.y-item.y)<=31){
      item.done=true;b.score++;b.chain++;b.streak=Math.max(b.streak,b.chain);
      b.until=b.clock+.8;b.pop=b.chain>=3?'Серия  ×'+b.chain:'Письмо  +1';play(70+Math.min(b.chain,8));
    }else if(dx< -26){item.done=true;b.chain=0;}
  }
  for(const item of b.gusts){
    if(item.done)continue;
    if(Math.abs(item.x-b.z)<31&&Math.abs(item.y-b.y)<37){
      item.done=true;b.speed=b.y>160?-246:246;b.chain=0;b.pop='Ветер!';b.until=b.clock+.9;play(48);
    }
  }
  return b.z>b.mail.at(-1).x+189;
}
function mailSprite(c,x,y,rot){
  const {box,poly,oval,line,glow}=pen(c);
  c.save();c.translate(x,y);c.rotate(rot);
  glow('#ffd479b7',0,0,45);
  box(ink,-22,-15,44,31);box('#e5b77b',-20,-13,40,26);
  poly(ivory,-20,-13,0,3,20,-13);
  line('#ab6655',-20,13,-4,0);line('#ab6655',20,13,4,0);
  oval('#af2343',0,4,5);oval(gold,0,3,2);
  c.restore();
}
export function mailArt(c,t,b,f,landscape,reduced,waiting){
  const {box,line,oval,poly,star,text,glow,at}=pen(c);
  const col=houses[f.house];
  const z=b.z,dy=b.y,back=reduced?0:z;
  c.drawImage(landscape,Math.round(-Math.sin(back/713)*58-64),-15,768,379);
  for(let i=0;i<12;i++){
    const u=i*79-(back*.33%79);
    const y=285+Math.cos(i+Math.floor(back*.33/79))*8;
    oval('#172438',u,y,46,12);
    for(let n=0;n<3;n++){
      const x=u+18*n-16;
      poly('#142437',x-11,y,x,y-37-n*8,x+13,y);
      poly('#90a9cc',x-6,y-16,x,y-37-n*8,x+7,y-21);
    }
  }
  for(let j=0;j<4;j++){
    const u=j*239-(back*.78%239);
    box('#141329',u,262,14,62);box('#2d2340',u-5,267,24,7);box(ink,u-1,241,16,23);
    box(gold,u+2,244,10,14);glow('#ffb655bb',u+6,250,43);
    poly(ink,u-6,242,u+7,230,u+20,242);
    for(let k=0;k<240;k+=5){
      const y=261+38*Math.sin(k*Math.PI/240);
      box(ink,u+k+6,y,5,2);if(k%15===0)box(k%2===0?gold:aqua,u+k+7,y+2,3,4);
    }
  }
  const route=135;
  for(const a of b.gusts){
    const x=a.x-z+route;
    if(x< -60||x>700||a.done)continue;
    for(let k=0;k<5;k++)oval(k%2?'#ed839ea9':'#854277df',x+Math.sin(k+t*5)*9,a.y-15+k*10,34-k*4,9);
    text('↝',x,a.y+7,26,ivory);
  }
  let target;
  for(const a of b.mail){
    const x=route+a.x-z;
    if(a.done)continue;
    if(!target)target=a;
    if(x>700)break;
    mailSprite(c,x,a.y,Math.sin(t*3+a.x)*.18);
  }
  if(target&&target.x-z>480)text('◀',617,target.y+4,18,gold);
  if(!reduced)snow(c,t,back);
  if(b.aim!=null){
    line('#f4faffaa',route,dy,route,b.aim,1.5);
    star(aqua,route,b.aim,11);
  }
  for(let j=0;j<21;j++)star(col.light,route-j*5-27,dy+24+Math.sin(j*.55+b.clock*9)*5,4-j*.15);
  at(route,dy+22,1,()=>{
    c.rotate(clamp(b.speed/980,-.24,.24));
    poly('#b97442',-37,-5,-73,-12,-81,-6,-77,0,-80,10,-37,6);
    for(let j=0;j<5;j++)line('#f6b36a',-70,j*4-9,-35,j*2-4);
    line('#a66339',-54,0,56,-4,6);line('#ffd69a',-47,-2,56,-6);
    box(col.base,-43,-7,8,14);box(gold,-41,-7,2,14);
    pupil(c,0,-2,0,1,f.house,t,1.8,f.wand);
    at(-38,-6,1.5,()=>drawPaperLionSprite(c,0,0,t*56));
  });
  if(b.until>b.clock){
    box(ink,223,46,194,29);text(b.pop,320,67,17,gold);
  }
  box(ink,0,0,640,34);text('СОВИНАЯ ПОЧТА',104,23,17,gold);text('Письма  '+b.score+' / '+mailCount,535,23,17,ivory);
  box('#6e5567',212,14,202,6);box(col.light,212,14,202*clamp(z/4809,0,1),6);
  box(ink,0,321,640,39);text('Лучшая серия  '+b.streak,125,347,16,aqua);
  text('Рекорд  '+(f.postBest||0)+' / '+mailCount,516,347,16,ivory);
  if(waiting||b.paused){
    box('#0e0e257a',0,34,640,287);owl(c,320,126,2.1,t,true);
    text(b.paused?'Пауза':'Ночной рейс',320,213,29,ivory);
  }
}
