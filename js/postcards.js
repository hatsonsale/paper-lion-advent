import {brush} from './detourArt.js?v=66';

// Small things to stop for. These discoveries are independent of day 17.
export const postcards=[
  ['prism',329,230,'Хрусталь на окне','Иногда среди рабочего дня по стене проползает радуга. Ставлю видео на паузу. Вдруг ещё одна.','Зажечь гирлянду','До лета здесь дежурят маленькие лампочки. Гася, смотри, одна попала прямо тебе на ухо.'],
  ['shade',200,428,'Белая стена','На кухне снова идёт кино. Летом главные роли играли ветки за окном.','Начать театр теней','Состав на декабрь — один заяц, две руки и очень убедительная собака.'],
  ['film',182,531,'Газетный переулок','В понедельник на Газетном ты спросил про выходные. У меня уже был готов ответ. Лантимос, A24, всё как полагается.','«Бугония»?','Я с Земли, если что. А первым общим паролем был «Маньяк». Запиши, пока опять не перепутал с «Бэкрумс».'],
  ['horn',143,660,'Пушистый брелок','Пуш уверяет, что это новогодние рожки и он просто нарядился козочкой.','Заглянуть на оборот','В графе «место работы» крошечными буквами выведено «Младший помощник сатаны». Вот тебе и праздничная рассылка.'],
  ['pause',380,1242,'Карточка для паузы','В баре внезапно стало тихо. На этот случай у нас есть одна безотказная карточка.','Вытянуть карточку','А вот Красильщик… Всё, вечер спасён. Кстати, выпуск про психотерапию я послушала.'],
  ['dumpling',95,1733,'Пельменная','Свободно? Я тут к тебе подсяду. А что ты слушаешь?','Открыть меню','Пельмени — 12 штук. Вопросы о музыке — без ограничений. На обороте кто-то дописал «Проверка культурного кода пройдена».'],
  ['jumper',215,1810,'Очень тёплый прохожий','Из-за сугроба показалась оранжевая шапка. Потом свитер. Потом ещё очень много свитера.','Поздороваться','В ответ из свитера помахала рука. В другой руке, кажется, батон. Уютно человеку.']
].map(([art,x,y,label,text,action,reply])=>({
  art,x,y,label,text,action,reply,id:'advent-'+art,tag:'ТИХИЕ РАДОСТИ · '+label,
  speaker:art==='prism'?'colleague':['pause','dumpling','film','shade'].includes(art)?'anya':'lion',
  name:art==='prism'?'Никита':['pause','dumpling','film','shade'].includes(art)?'Аня':'Бумажный лев',radius:22,markerOffset:48
}));
const cream='#fff1d2',ink='#1c2033',gold='#ffd581',red='#b03943',green='#276953';
function picture(c,id,t,on){
  const {r,disk,txt,line,glow}=brush(c);
  const a=Math.sin(t*1.6);
  if(id==='prism'||id==='shade'){
    r(cream,-32,-20,64,40);r('#eadcb8',-32,15,64,5);
    r('#57423a',-32,-20,19,35);r('#93b2cf',-30,-18,15,31);
    r(cream,-24,-18,2,31);r(cream,-30,-4,15,2);
    if(id==='prism'){
      r(ink,-18,-20,1,16);disk(-18,-4,3,'#c4fff9');r('#fff',-19,-5,2,2);
      const rainbow=['#9d87db','#83c3fa','#92e6c6','#ffe581','#f59475'];
      for(let j=0;j<5;j++){
        for(let i=0;i<15;i++){
          r(rainbow[j],i-7+4*a,-12+j+Math.sin(i*.3),1,1);
          r(rainbow[j],13+j*2+Math.cos(i*.2)-a*4,i-4,2,1);
        }
      }
      if(on)for(let i=0;i<11;i++){const y=-18+3*Math.sin(i/3);r(ink,i*6-31,y,6,1);disk(i*6-29,y+2,1,rainbow[i%5]);glow(i*6-29,y+2,5);}
    }else{
      const shadow='#65574299';
      if(!on)for(let j=0;j<6;j++){
        const dy=11-j*5,dx=(j%2?7:22)+Math.sin(j)*4;
        line(-13,15,dx,dy+a*2,shadow);
        for(let i=0;i<6;i++)r(shadow,dx+i,dy+a*2-i/2,2,3);
      }else{
        const y=5+Math.abs(a)*4;
        disk(6,y,6,ink);disk(9,y-7,5,ink);
        line(7,y-9,3-a*2,y-19,ink,3);line(10,y-9,12+a*2,y-19,ink,3);
        r(cream,11,y-8,1,1);disk(-1,y,2,ink);
      }
    }
  }else if(id==='horn'){
    r(red,-1,-27,3,18);disk(0,-16,5,gold);disk(0,-16,4,ink);
    for(const dx of [-11,11]){
      line(dx,-9,dx*1.32,-17,cream,3);disk(dx,-9,5,cream);
      line(dx*.65,-9,dx*.8,-18,on?red:gold,2);
    }
    for(let i=0;i<25;i++)disk(Math.cos(i)*12,Math.sin(i)*10,4,i%2?cream:'#e1d5ca');
    disk(0,0,10,'#da2634');
    for(const x of [-5,5]){r(cream,x-2,-3,4,2);r(ink,x+a,-3,2,2);}
    for(let i=-9;i<=9;i++)r(ink,i,3-i*i/36,1,1);
    disk(0,4,2,'#ffa6b7');
  }else if(id==='jumper'){
    const wool='#ddaf74';
    for(let y=-6;y<19;y++){
      const w=Math.round(10+5*Math.sin((y+6)/7));
      r(wool,-w,y,2*w,1);
      for(let j=-10;j<=10;j+=4)r('#8f623b',j+Math.sin(y*1.5),y,1,1);
    }
    r(cream,-6,-16,12,10);r(ink,-4,-11,2,1);r(ink,2,-11,2,1);
    disk(0,-20,8,'#e96519');r('#f88920',-9,-16,18,3);
    r('#e58043',-18,2,10,4);r(cream,-21,-1,5,12);disk(-19,-1,4,cream);
    line(11,2,18,on?-7+a*3:9,'#ee9357',3);disk(19,on?-6+a*3:10,2,cream);
  }else if(id==='pause'){
    r('#af7c4c',-18,-16,37,32);r(cream,-20,-18,37,30);
    r(red,-17,-15,31,2);txt(on?'ИЛЬЯ…':'…',-1,2,8,ink);
    r('#73423e',-19,7,33,1);
  }else{
    r(id==='film'?'#565479':green,-27,-14,54,30);r(cream,-29,-17,58,4);
    r(ink,-25,-12,50,12);txt(id==='film'?'A24':'ПЕЛЬМЕНИ',0,-4,8,gold);
    r(gold,-21,3,25,10);r('#42263b',10,3,12,13);
    if(id==='film'){disk(12,-18+a,7,'#88e3c2');r('#181a28',8,-19+a,2,3);r('#181a28',14,-19+a,2,3);}
    if(on&&id==='dumpling')for(let i=0;i<3;i++){r(cream,-18+i*6,7,5,3);r('#ffffffaa',-17+i*6+a,3,1,4);}
  }
}
export function drawPostcards(c,t){
  for(const s of postcards){
    c.save();c.translate(s.x,s.y-15);c.scale(.79,.79);picture(c,s.art,t,false);c.restore();
  }
}
export function openPostcard(host,egg,change){
  const c=document.createElement('canvas');c.width=280;c.height=88;c.className='quiet-art';
  const g=c.getContext('2d'),b=document.createElement('button');b.className='choice-btn';b.textContent=egg.action;host.append(c,b);
  let on=false,frame;
  b.onclick=()=>{on=!on;b.textContent=on?'Ещё раз':egg.action;change(on?egg.reply:egg.text);};
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function paint(now){
    const t=reduce?0:now/1000;
    const {r,glow}=brush(g);r('#20233d',0,0,280,88);
    for(let j=0;j<30;j++)r('#ffeca8',j*57%280,5+j*43%78,1,1);
    glow(140,46,74,'#b8784899');
    g.save();g.translate(140,egg.art==='jumper'?52:44);g.scale(1.85,1.85);
    picture(g,egg.art,t,on);g.restore();frame=requestAnimationFrame(paint);
  }
  paint(performance.now());return ()=>cancelAnimationFrame(frame);
}
