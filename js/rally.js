// Distances in metres, speed in m/s, lateral position in half-road widths.
export const cars=[
  ['Комета','Купе · быстрые прямые',58,10,2.1],
  ['Ирис','Хэтчбек · лёгкий руль',54,13,2.65],
  ['Барон','Седан · держит дугу',57,11,2.35],
  ['Девятка','Пять дверей · резкий старт',55,15,2.25]
];
export const tracks=[
  ['Москва','Сити · ночной тоннель',2000,'Кузнецова',51,'Обходи такси и бери голубые молнии.'],
  ['Екатеринбург','Исеть · первый снег',2250,'Хейтер канала «Бумажный лев»',53,'На снегу скользко. Ищи свободную полосу между машинами.'],
  ['Нижний Новгород','Ока · мост и Стрелка',2550,'Никита',55,'После моста пойдут связки поворотов. Прибереги нитро для Стрелки.']
];
export const paints=['#fa4669','#ff9039','#fbd14b','#3edcd1','#5d85ff','#ae70ff','#f2f1e5','#49536b'];
export const neon=['#55efff','#ff53b5','#a282ff','#a8f565',null];
export const clamp=(a,b,c)=>Math.min(c,Math.max(b,a));
export function bend(i,z){
  const section=z/tracks[i][2];
  const bridge=i===2&&section>.32&&section<.61;
  const arc=(.78+i*.16)*Math.sin(z/(77-9*i))+.36*Math.sin(z/35+i);
  const twist=Math.max(0,Math.sin(section*Math.PI*4-1.6));
  return arc*(bridge?.42:1)+twist*.42*Math.sin(z/24);
}
export function heat(i,kit){
  const traffic=[],cells=[];
  const length=tracks[i][2];
  // Uniform traffic speed preserves passing gaps even for a slow first run.
  for(let j=0;j<11+i*3;j++){
    const lane=(j*7+i+Math.floor(j/3))%3;
    const pair=i>0&&j% (i===1?6:5)===3;
    for(let n=0;n<=(pair?1:0);n++){
      traffic.push({z:164+j*(91-i*6),x:((lane+n)%3-1)*.59,speed:22,
        car:{...kit,model:(j+n+1)%4,paint:(j+n)%2?2:6,glow:4,wing:0,mark:0,plate:'ТАКСИ'}});
    }
  }
  for(let j=0;118+207*j<length-45;j++)cells.push({z:118+207*j,x:[0,-.55,.55,0,.55,-.55][(j+i)%6]});
  return {i,kit,traffic,cells,x:0,v:0,z:0,speed:0,time:-3,idle:0,boost:55,flash:0,drift:0,slides:0,lead:false,
    rival:{z:0,x:.59,car:{...kit,model:[1,3,2][i],paint:[5,0,7][i],glow:[1,3,2][i],mark:1,wing:1,plate:['КУЗН','ХЕЙТЕР','НИКИТА'][i]}}};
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
  const force=steer*turn*(slide?1.32:1)*Math.min(1,fraction+.3)-curve*fraction*fraction*.59-assist;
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
  const obstacles=h.traffic.filter(a=>a.z>=rival.z-6&&a.z<rival.z+38);
  let line=.59*Math.cos(h.time*.69);
  const free=[-.59,0,.59].filter(x=>obstacles.every(a=>Math.abs(x-a.x)>.36));
  if(Math.abs(h.z-rival.z)<14&&Math.abs(line-h.x)<.34)line=h.x<=0?.56:-.56;
  if(obstacles.length&&free.length)line=free.reduce((x,y)=>Math.abs(x-line)<Math.abs(y-line)?x:y);
  rival.x+=clamp(line-rival.x,-dt*1.35,dt*1.35);
  rival.z+=Math.min(h.time*12,track[4]+2*Math.sin(h.time*.85)+(rival.z>track[2]-300?4:0))*dt;
  if(rival.z>=track[2]&&rival.time==null)rival.time=h.time;
  if(!h.lead&&h.z>rival.z+4&&i===2&&!h.quip){message('Никита: у меня лагает');h.quip=true;}
  h.lead=h.z>rival.z;
  if(h.z>=track[2]){
    h.done=true;h.turbo=false;h.drift=0;h.off=false;h.until=0;
  }
}
