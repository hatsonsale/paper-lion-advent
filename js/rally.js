// Distances in metres, speed in m/s, lateral position in half-road widths.
export const cars=[
  ['Комета','Купе · быстрые прямые',58,10,2.1],
  ['Ирис','Хэтчбек · лёгкий руль',54,13,2.65],
  ['Барон','Седан · держит дугу',57,11,2.35],
  ['Девятка','Пять дверей · резкий старт',55,15,2.25]
];
export const tracks=[
  ['Москва','Сити · мокрый асфальт',1550,'Лера',49,'Обходи такси и бери голубые молнии.'],
  ['Екатеринбург','Исеть · первый снег',1740,'Женя',51,'На снегу скользко. Притормози перед поворотом.'],
  ['Промзона','Ночная смена · заводское кольцо',1940,'Никита',53,'Держись внутри поворота. Оставь нитро на финиш.']
];
export const paints=['#fa4669','#ff9039','#fbd14b','#3edcd1','#5d85ff','#ae70ff','#f2f1e5','#49536b'];
export const neon=['#55efff','#ff53b5','#a282ff','#a8f565',null];
export const clamp=(a,b,c)=>Math.min(c,Math.max(b,a));
export function bend(i,z){
  return (.65+i*.18)*Math.sin(z/(85-10*i))+.31*Math.sin(z/39+i);
}
export function heat(i,kit){
  const traffic=[],cells=[];
  for(let j=0;j<7+i*2;j++){
    const lane=(j*7+i+Math.floor(j/3))%3;
    traffic.push({z:164+j*88,x:(lane-1)*.59,speed:22+j%3*2,car:{...kit,model:(j+1)%4,paint:j%2?2:6,glow:4,wing:0,mark:0,plate:'ТАКСИ'}});
  }
  for(let j=0;j<9;j++)cells.push({z:118+203*j,x:[0,-.55,.55,0,.55,-.55][(j+i)%6]});
  return {i,kit,traffic,cells,x:0,v:0,z:0,speed:0,time:-3,idle:0,boost:55,flash:0,drift:0,slides:0,lead:false,
    rival:{z:0,x:.59,car:{...kit,model:[1,3,2][i],paint:[5,0,7][i],glow:[1,3,2][i],mark:1,wing:1,plate:tracks[i][3].toUpperCase()}}};
}
export function step(h,dt,input){
  h.time+=dt;
  if(h.time<0||h.done)return;
  const {i,rival,kit}=h,[,,max,acc,turn]=cars[kit.model],track=tracks[i];
  const curve=bend(i,h.z),steer=Number(!!input.right)-Number(!!input.left);
  h.flash=Math.max(0,h.flash-dt);
  h.turbo=input.boost&&h.boost>(h.turbo?0:8)&&!input.brake&&!h.off;
  h.idle=steer||input.brake||h.turbo?0:h.idle+dt;
  const slide=input.brake&&steer&&h.speed>25;
  h.drift=slide?steer:0;
  if(slide)h.slides+=dt;
  h.boost=clamp(h.boost+dt*(h.turbo?-29:slide?18:1.6),0,100);
  const fraction=h.speed/55;
  // Letting go of the wheel on the verge gently guides the car back to the tarmac.
  const assist=!steer&&Math.abs(h.x)>.74?h.x*.68:0;
  const force=steer*turn*(slide?1.32:1)*Math.min(1,fraction+.3)-curve*fraction*fraction*.54-assist;
  h.v+=(force-h.v)*Math.min(1,dt*(i===1?6:9));
  h.x=clamp(h.x+h.v*dt,-1.12,1.12);
  h.off=Math.abs(h.x)>.92;
  const target=h.off?30:input.brake?slide?38:18:h.turbo?max+24:Math.max(38,max-11*Math.max(0,h.idle-2.5));
  h.speed+=clamp(target-h.speed,-dt*(h.off?35:23),dt*(h.turbo?26:acc));
  h.z+=h.speed*dt;
  function message(text){h.msg=text;h.until=h.time+1.25;}
  for(const a of h.traffic){
    a.z+=dt*a.speed;
    if(!a.passed&&a.z<=h.z+3){
      a.passed=true;
      if(Math.abs(h.x-a.x)<.27){
        h.speed=Math.max(15,h.speed*.61);h.flash=.32;message('Касание! Потеря скорости');
      }else if(Math.abs(h.x-a.x)<.38){h.boost=Math.min(100,h.boost+12);message('Впритирку  +12');}
    }
  }
  for(const a of h.cells){
    if(!a.used&&Math.abs(a.z-h.z)<4&&Math.abs(a.x-h.x)<.28){
      a.used=true;h.boost=Math.min(100,h.boost+32);message('Нитро  +32');
    }
  }
  // Opponent takes a racing line, moving over for slower cars.
  const obstacle=h.traffic.find(a=>a.z>=rival.z-6&&a.z<rival.z+38);
  let line=.59*Math.cos(h.time*.69);
  if(obstacle&&Math.abs(line-obstacle.x)<.36)line=obstacle.x<=0?.58:-.58;
  if(Math.abs(h.z-rival.z)<14&&Math.abs(line-h.x)<.34)line=h.x<=0?.56:-.56;
  rival.x+=clamp(line-rival.x,-dt*1.35,dt*1.35);
  rival.z+=Math.min(h.time*12,track[4]+2*Math.sin(h.time*.85))*dt;
  if(!h.lead&&h.z>rival.z+4&&i===2&&!h.quip){message('Никита: у меня лагает');h.quip=true;}
  h.lead=h.z>rival.z;
  if(h.z>=track[2]){
    h.done=true;h.turbo=false;h.drift=0;h.off=false;h.until=0;
  }
}
