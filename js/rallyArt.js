import {cars,paints,neon,tracks,bend,clamp} from './rally.js?v=71';
import {drawAnyaSprite,drawNikitaSprite,drawPaperLionSprite} from './sprites.js?v=57';
const dark='#090b1c',ice='#6cfaff',pink='#ff528c',milk='#f7f5eb',yellow='#ffd471';
function pen(c){
  const r=(f,x,y,w,h)=>{c.fillStyle=f;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));};
  function poly(f,...p){c.fillStyle=f;c.beginPath();for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath();c.fill();}
  function dot(f,x,y,s){c.fillStyle=f;c.beginPath();c.arc(x,y,s,0,Math.PI*2);c.fill();}
  function glow(f,x,y,s){const g=c.createRadialGradient(x,y,0,x,y,s);g.addColorStop(0,f);g.addColorStop(1,'transparent');r(g,x-s,y-s,s*2,s*2);}
  function label(s,x,y,size=12,color=milk,align='center'){c.fillStyle=color;c.font='bold '+size+'px monospace';c.textAlign=align;c.fillText(s,x,y);}
  function grad(a,b,y=0,end=360){const g=c.createLinearGradient(0,y,0,end);g.addColorStop(0,a);g.addColorStop(1,b);return g;}
  return {r,poly,dot,glow,label,grad};
}
function decal(c,k,x,y,w){
  const {r,label,poly}=pen(c);
  if(k.mark===1)for(let j=0;j<3;j++){
    let a=x+w*.19*(j-1);poly(milk,a-2,y+7,a+4,y-8,a+10,y-8,a+4,y+7);
  }
  if(k.mark===2)label('★ 20',x,y+5,14,milk);
  if(k.mark===3)for(let j=-4;j<4;j++)r(milk,x+j*6,y+Math.abs(j%2)*6-5,6,6);
}
function profile(c,k,t){
  const {r,poly,glow,dot,label,grad}=pen(c),f=paints[k.paint],g=neon[k.glow];
  const [left,right,top,tail,front]=[[-46,32,-91,-174,177],[-107,41,-105,-146,140],[-66,56,-100,-183,180],[-97,42,-94,-164,156]][k.model];
  const wheels=[tail+59,front-57];
  r('#050715',tail,-9,front-tail,12);
  if(g){r(g,tail+29,-9,front-tail-56,5);for(let x=tail+35;x<front-25;x+=35)glow(g+'77',x,-3,43);}
  poly(f,tail,-16,tail-3,-53,tail+26,-60,left,top,right,top,right+66,-60,front-14,-51,front,-38,front,-16,front-8,-10,tail+8,-10);
  poly('#ffffff72',tail,-52,left,top,right,top,right+66,-60,front-12,-50,front-4,-44,tail,-46);
  poly(grad('#446795','#111329',top,-55),tail+38,-58,left+5,top+6,right-4,top+6,right+56,-58);
  poly('#a3e4ff66',left+29,top+7,left+47,top+7,left+14,-59,left-4,-59);
  poly(dark,-28,-57,-19,top+5,-12,top+5,-19,-57);
  r(f,tail+5,-58,12,8);r('#161d3655',tail,-30,front-tail,15);
  r('#ffffff7a',tail+1,-47,front-tail-8,2);r('#07091e88',-22,-57,2,40);
  r(dark,-13,-51,13,3);r(dark,tail+12,-19,front-tail-18,6);
  r(f,right+29,-64,21,9);r('#ffd2e6',right+29,-64,21,2);
  r('#960e3d',tail-2,-49,21,12);r('#ff5f66',tail-2,-47,19,5);
  r(milk,front-26,-46,19,7);r(ice,front-6,-41,6,4);glow('#94ebff77',front-14,-42,35);
  r(dark,front-21,-28,20,7);r('#939db1',tail-8,-17,16,6);
  if(k.wing){
    const y=-62-13*k.wing;
    r(dark,tail+9,y,5,-y-53);r(dark,tail+25,y,4,-y-55);r(f,tail-14,y,57,6);r(milk,tail-14,y,55,1);
  }
  decal(c,k,23,-34,62);
  for(const x of wheels){
    dot(dark,x,-26,32);dot('#202034',x,-26,27);dot('#acbbd2',x,-26,22);dot(dark,x,-26,20);
    const n=[5,8,12][k.rim];
    c.save();c.translate(x,-26);
    for(let j=0;j<n;j++){c.rotate(Math.PI*2/n);r([milk,yellow,ice][k.rim],-2,0,4,19);}
    dot('#303049',0,0,7);dot(milk,0,0,3);c.restore();
  }
  if(t!==null){r('#0e1225',-42,18,84,24);r(milk,-39,20,78,19);label(k.plate,0,34,14,dark);}
}
export function clubMap(c,t,kit){
  const {r,label,glow}=pen(c);
  c.save();c.translate(82,1911);
  r('#9caed4',-48,-2,99,9);r('#292440',-44,-48,88,49);
  r(milk,-46,-51,92,4);r('#14172e',-40,-44,80,16);
  label('БАЙТ / 20',0,-32,11,ice);r(pink,-44,-28,88,2);
  for(const x of [-38,-21,10,26]){r('#503394',x,-21,13,17);r(ice,x+1,-17,9,6);r(pink,x,-9,12,2);}
  r(dark,-5,-22,13,23);r(yellow,4,-13,2,3);glow('#685aff55',0,-20,42);
  if(kit){c.translate(309,-54);c.scale(.21,.21);profile(c,kit,null);}
  c.restore();
}
export function lounge(c,t,progress){
  const {r,label,grad,glow,poly}=pen(c);
  r(grad('#13152d','#423073'),0,0,640,360);
  for(let i=0;i<36;i++){r('#181a36',i*19,0,2,210);r('#664381',0,6*i,640,1);}
  for(let x=6;x<640;x+=120){r('#4c5094',x,0,4,26);r(ice,x-29,23,64,3);glow('#54caff33',x,26,70);}
  r(dark,180,38,280,62);r(pink,180,96,280,4);label('Б А Й Т',320,79,36,ice);
  for(let i=0;i<12;i++){
    const x=i<6?i*26:470+26*(i-6);r('#13152c',x,45,24,61);
    for(let j=0;j<6;j++)r(j%2?'#543081':'#283c72',x+2,49+j*9,19,7);
  }
  // Frosted window behind the second desk.
  r('#8879ad',60,40,111,68);r('#232244',64,44,103,60);
  for(let j=0;j<9;j++){
    const y=76+Math.sin(j*34)*8;
    r('#13142c',65+j*11,y,11,104-y);
    for(let n=0;n<3;n++)r((j+n)%3?yellow:ice,68+j*11,y+n*6+2,3,2);
  }
  for(let j=0;j<44;j++)r('#eaf5ff',65+j*33%101,45+(j*13+t*15)%57,2,2);
  r('#8879ad',112,40,4,66);r('#8879ad',65,61,101,3);
  r(grad('#181830','#37265d',210),0,210,640,150);
  for(let j=-9;j<=9;j++)poly('#80529755',320+j*48,210,322+j*48,210,322+j*94,360,320+j*94,360);
  for(let j=0;j<7;j++)r('#75559266',0,210+j*j*4,640,2);
  for(let i=0;i<4;i++){
    const x=80+i*160,y=157;
    r('#11142c',x-72,y+34,8,72);r('#11142c',x+64,y+34,8,72);r('#20223a',x-80,y+27,160,20);
    r('#885796',x-80,y+30,160,4);
    r('#191b37',x-51,y-43,87,68);r('#a1a1bd',x-49,y-42,81,62);
    r('#272741',x-45,y-38,73,50);r('#262344',x-28,y+20,39,7);r('#8cff8f',x+17,y+14,6,3);
    const selected=i===1||i===2;
    if(selected){
      r(grad('#342a76','#fa5385',120,169),x-43,y-36,69,45);
      poly(dark,x-17,y-14,x-6,y-14,x+17,y+9,x-39,y+9);
      label(i===1?'АНЯ':'НИКИТА',x-9,y-21,11,milk);glow('#f857914d',x,y-8,68);
    }else label('СВОБОДЕН',x-9,y-11,9,ice);
    r(dark,x+41,y-37,30,61);r('#394373',x+43,y-31,25,8);
    for(let j=0;j<3;j++)r(j===0?pink:ice,x+49+j*6,y-15,4,2);
    r('#aea5cc',x-42,y+32,66,8);for(let j=0;j<11;j++)r('#443953',x-40+j*6,y+33,4,4);
    r('#151329',x-26,y+47,44,33);r('#322850',x-16,y+69,24,25);
    r(dark,x-32,y+92,57,6);r('#6354a4',x-24,y+49,40,7);
  }
  for(const [sprite,dir] of [[drawAnyaSprite,1],[drawNikitaSprite,-1]]){
    c.save();c.translate(dir===1?98+133*progress:538-130*progress,315-42*progress);c.scale(2.4,2.4);
    sprite(c,0,0,progress<1?Math.floor(t*9)%4:0,dir);c.restore();
  }
  for(const x of [133,293,468]){
    r('#e74968',x,172,10,14);r(milk,x-1,170,12,3);r(yellow,x+3,175,4,6);
    r('#9162ce',x+2,162,2,8);
  }
  drawPaperLionSprite(c,318,192,t*60);
  label('ИГРОВЫЕ МЕСТА     02  +  03',320,344,14,yellow);
}
export function garage(c,k,t){
  const {r,label,grad,glow,poly,dot}=pen(c);
  r(grad('#15162d','#423258'),0,0,640,360);
  for(let i=0;i<22;i++)r('#121328',99,35+i*8,444,2);
  for(const x of [70,570]){
    r('#0c1123',x-22,0,44,242);r('#28335a',x-19,25,34,190);
    for(let j=0;j<7;j++)r('#10152e',x-16,40+24*j,24,12);
    r(x<320?ice:pink,x-6,32,5,157);glow(x<320?'#2dcbff74':'#ff348950',x,100,110);
  }
  for(let i=0;i<3;i++){r(dark,130+137*i,12,117,12);r(milk,132+137*i,15,113,5);}
  label('БАЙТ    /    ГАРАЖ     02',320,57,14,ice);
  label(cars[k.model][0].toUpperCase(),320,103,43,'#dadbff');
  r(grad('#484063','#121527',219),0,219,640,141);
  for(let i=0;i<8;i++)r('#0a0a213f',0,220+i*i*3,640,2);
  for(let j=-7;j<=7;j++)poly('#12142d99',320+j*53,219,322+j*53,219,322+j*102,360,320+j*102,360);
  for(let j=0;j<5;j++){r('#aa3455',14,151+j*15,65,14);r('#f1a095',24,153+j*15,44,2);}
  for(let j=0;j<3;j++){r(dark,552,162+j*21,74,20);r('#384160',555,165+j*21,68,4);}
  poly('#090d21',88,239,551,239,620,291,21,291);
  for(let j=0;j<19;j++)r(j%2?dark:yellow,34+j*31,291,30,6);
  r('#17162b',22,299,596,6);
  c.save();c.translate(320,262);c.scale(1.34,1.34);profile(c,k,t);c.restore();
  for(let j=0;j<3;j++){
    const x=25+j*205,v=cars[k.model][j+2]/[62,16,3][j];
    label(['СКОРОСТЬ','РАЗГОН','РУЛЬ'][j],x,335,12,milk,'left');r('#42405f',x+79,327,98,7);
    r(ice,x+79,327,98*v,7);
  }
}
function rear(c,k,brake,boost,t){
  const {r,poly,dot,glow,label,grad}=pen(c),f=paints[k.paint],g=neon[k.glow];
  const roof=[-54,-66,-60,-63][k.model],w=[38,46,41,44][k.model];
  r('#08091bbb',-72,-7,144,10);
  if(g){r(g,-47,-4,94,4);glow(g+'9b',0,2,58);}
  for(const a of [-1,1]){
    r('#0c0b1c',a*52-10,-24,20,24);r([milk,yellow,ice][k.rim],a*60-1,-14,2,11);
    r(f,a*63-6,-40,12,6);
  }
  poly(f,-64,-13,-62,-36,-w,roof,w,roof,62,-36,64,-13,56,-7,-56,-7);
  poly(grad('#456196',dark,roof,-35),-52,-36,-w+4,roof+4,w-4,roof+4,52,-36);
  r('#ffeddfaa',-w,roof,w*2,2);
  if(k.mark===1){r(milk,-14,roof,8,4);r(milk,6,roof,8,4);}
  r('#050c2766',-62,-23,124,12);r('#0e1128',-57,-32,114,11);
  for(const a of [-1,1]){
    const x=42*a;
    r(brake?'#fff5b9':'#ff3159',x-13,-30,26,6);
    r('#fff4ab',x-11,-29,22,1);glow(brake?'#ff3030ff':'#fa134f99',x,-26,brake?32:17);
    dot('#a7aec4',x,-10,5);dot(dark,x,-10,3);
    if(boost){
      const size=20+Math.sin(t*46+a)*10;
      poly(ice,x-5,-10,x+6,-10,x,size);glow('#3defffca',x,6,25);
    }
  }
  if(k.wing){
    for(const x of [-35,31])r(dark,x,-38-7*k.wing,5,9+7*k.wing);
    r(dark,-67,-41-k.wing*7,134,7);r(f,-67,-41-k.wing*7,134,3);
  }
  if(k.mark){c.save();c.translate(0,-29);c.scale(.65,.55);decal(c,k,0,0,50);c.restore();}
  r(milk,-23,-21,46,12);label(k.plate,0,-12,9,dark);
}
function skyline(c,h,t){
  const {r,poly,grad,glow,dot}=pen(c),i=h.i;
  const sky=grad(['#100932','#162556','#210b4b'][i],['#e32c9d','#ee91bb','#ff4993'][i],0,132);
  r(sky,0,0,640,136);
  const dx=16*Math.sin(h.z/124),sun=463+dx;
  for(let j=0;j<52;j++)r('#f0d7ff',j*117%640,43+j*17%44,1,1);
  glow('#ff677897',sun,84,108);
  c.save();c.beginPath();c.arc(sun,86,40,0,Math.PI*2);c.clip();
  r(grad('#fff794','#ff488a',46,119),sun-41,44,82,84);
  for(let j=0;j<8;j++)r(sky,sun-41,70+j*7,82,1+j*.48);
  c.restore();
  if(i===2){
    // The high bank, brick towers, river and the cathedral across the water.
    poly('#391954',0,69,139+dx,75,305+dx,116,640,114,640,134,0,134);
    for(let j=0;j<56;j++){
      const x=j*5+dx-10,y=77+j*.62;
      r('#982854',x,y,6,16);r('#ffb08d',x,y-2,3,3);
    }
    for(let j=0;j<4;j++){
      const x=31+66*j+dx,y=65+j*8;
      r('#75244e',x-11,y,22,32);r('#ff9a72',x-11,y,4,30);
      poly('#1a1542',x-16,y,x,y-22,x+16,y);
      for(const q of [-6,0,6])r(yellow,x+q,y+5,2,6);
    }
    for(let j=-2;j<=2;j++){
      const x=563+dx+j*15,y=78+Math.abs(j)*10;
      r('#e47853',x-8,y,16,124-y);r('#ffcc88',x-5,y,7,124-y);
      poly('#231844',x-10,y,x,y-21,x+10,y);r(yellow,x,y-26,1,7);r(yellow,x-2,y-24,5,1);
      r('#4d1945',x-3,y+6,5,12);
    }
    r('#20123c',0,117,640,13);
    for(let j=0;j<80;j++)r(j%3?yellow:ice,j*8,117+j%3,4,2);
    return;
  }
  for(let j=-1;j<24;j++){
    const x=28*j+dx,y=77+(j*127%37+37)%37;
    r('#343766',x,y,29,60);
  }
  for(let j=-1;j<16;j++){
    const x=46*j+dx*2,y=(i?99:77)+Math.sin(j*39)*21;
    r('#171932',x,y,45,138-y);
    if(i===0&&j%4===0)poly('#171932',x,y+1,x+45,y-26,x+45,y+1);
    if(i===1)poly('#efe9fb',x,y,x+22,y-11,x+45,y);
    for(let n=0;n<5;n++)for(let m=0;m<6;m++)if((j+n*m+n)%3&&y+6*n<129)
      r((j+m)%3?yellow:ice,x+3+m*7,y+6*n+3,4,2);
  }
  if(i===1){
    const x=190+dx;
    c.strokeStyle='#ffcb99';c.lineWidth=2;c.beginPath();c.arc(x,95,37,0,Math.PI*2);c.stroke();
    for(let n=0;n<12;n++){
      const a=n*Math.PI/6+t*.12,b=x+37*Math.sin(a),d=95+37*Math.cos(a);
      poly('#efbbad',x-1,95,b,d,x+1,95);r(n%2?pink:ice,b-3,d-1,6,4);
    }
    poly(dark,x,91,x-15,133,x-9,133,x,99,x+9,133,x+15,133);
  }
}
export function race(c,h,t,reduced){
  const {r,poly,glow,dot,label,grad}=pen(c),i=h.i,track=tracks[i],length=track[2];
  skyline(c,h,t);
  const curve=bend(i,h.z+38);
  // Project world space onto the road plane. All obstacles share the same transform.
  function project(d){
    const s=13/(d+13),w=222*s;
    return [320+curve*134*(1-s)**2-w*h.x,127+179*s,w,s];
  }
  r(grad(i===1?'#afbada':'#382858',i===1?'#7186b0':'#151529',127),0,127,640,233);
  if(i===2){
    r(grad('#7a308b','#100d32',127),0,127,640,233);
    for(let j=0;j<170;j++){
      const y=128+(j*13%211),x=(j*89+Math.sin(j+t*2)*8)%640;
      r(j%3?'#ed78e474':'#75caff77',x,y,4+j%21,1);
      r('#ff8c7277',455+16*Math.sin(h.z/124)+Math.sin(j*25)*39,y,7+j%34,2);
    }
  }
  const tunnel=i===0&&h.z>540&&h.z<900;
  if(tunnel){
    r('#110f2b',0,0,640,123);
    for(let j=0;j<7;j++){
      const y=122-((j*20+h.z*2)%140);
      r('#a3eaff',160+y, y,320-2*y,3);
    }
  }
  for(let y=128;y<360;y+=2){
    const d=2327/(y-127)-13,[x,,w]=project(d),z=h.z+d;
    if(i!==1){
      for(const side of [-1,1]){
        if(z%10<.6||y<141)r('#bc50ff77',side<0?0:x+w,y,side<0?Math.max(0,x-w):Math.max(0,640-x-w),1);
        for(let lane=1;lane<=7;lane++)r('#a25dfa88',x+side*w*(1+lane*.48),y,2,2);
      }
    }
    const stripe=Math.floor(z/6)%2===0;
    r(stripe?'#292841':'#26273e',x-w,y,2*w,2);
    for(const a of [-1,1]){
      r(stripe?ice:pink,x+a*w-w*.046,y,w*.092+1,2);
      if(z%10<5)r('#dedfea',x+a*w*.31,y,w*.015+1,2);
      if(i===0)r('#7790bb2b',x+a*w*.73,y,w*.09,2);
    }
    if(i===0&&y%6===0){
      const offset=Math.sin(z*1.6)*.055;
      r('#48b8fa41',x-w*(.91+offset),y,w*.12,2);
      r('#ff468843',x+w*(.74+offset),y,w*.14,2);
    }
    if(z>length-5&&z<length)for(let j=0;j<18;j++)r((j+Math.floor(z))%2?dark:milk,x-w+j*w/9,y,w/9+1,2);
  }
  const scenery=[];
  for(let n=1;n<15;n++)scenery.push({z:Math.floor(h.z/19)*19+19*n,edge:true});
  for(const a of [...scenery,...h.traffic,...h.cells,h.rival,{z:length,finish:true}].sort((a,b)=>b.z-a.z)){
    const d=a.z-h.z;
    if(d>260||d< -3||a.used||a.passed)continue;
    const [x,y,w,s]=project(d);
    if(a.edge){
      const onBridge=i===2&&a.z>length*.32&&a.z<length*.61;
      if(onBridge&&Math.round(a.z/19)%5===0){
        r('#261348',x-w*1.17,y-244*s,w*2.34,18*s);r(pink,x-w*1.17,y-229*s,w*2.34,4*s);
        for(const side of [-1,1]){
          const u=x+w*1.14*side;
          r('#231452',u-10*s,y-278*s,20*s,278*s);
          r(ice,u-4*s,y-278*s,5*s,278*s);
          for(let k=1;k<=5;k++)poly('#fa99da',u,y-230*s,u+side*k*61*s,y,u+side*k*61*s+4*s,y);
        }
      }
      for(const side of [-1,1]){
        const u=x+w*1.14*side;
        r('#151936',u,y-164*s,6*s+1,165*s);r('#151936',u-(side>0?47*s:0),y-164*s,50*s,6*s+1);
        const color=side>0?pink:ice;
        r(color,u-45*s*side-11*s,y-160*s,26*s,6*s+1);glow(color+'96',u-45*s*side,y-154*s,38*s);
        if(i===1){
          poly('#193252',u,y-136*s,u-36*s,y,u+36*s,y);
          poly(milk,u,y-136*s,u-22*s,y-58*s,u,y-72*s,u+22*s,y-58*s);
        }else if(Math.floor(a.z/19)%3===0){
          r(dark,u-42*s,y-88*s,84*s,42*s);label(curve>0?'›››':'‹‹‹',u,y-54*s,32*s,color);
        }
      }
    }else if(a.finish){
      if(h.done)continue;
      for(const b of [-1,1])r(dark,x+w*b,y-190*s,12*s,190*s);
      r(ice,x-w,y-200*s,w*2,58*s);label('Ф И Н И Ш',x,y-155*s,43*s,dark);
    }else{
      c.save();c.translate(x+w*a.x,y);c.scale(s,s);
      if(a.car){
        rear(c,a.car,false,false,t);
        if(a===h.rival){
          r(dark,-76,-107,152,31);label(['Кузнецова','Хейтер','Никита'][i],0,-84,22,yellow);
        }
      }else{
        glow('#23fcffcc',0,-32,64);poly(ice,-7,-66,22,-66,4,-40,24,-40,-18,-3,-5,-30,-24,-30);
      }
      c.restore();
    }
  }
  if(!reduced&&i!==2)for(let j=1;j<=75;j++){
    const x=(j*173+t*39)%640,y=(j*47+t*(i===1?52:225))%360;
    r(i===1?'#fffafaad':'#bfc9ff3a',x,y,i===1?2:1,i===1?2:7);
  }
  if(h.drift)for(let j=0;j<7;j++)dot('#d4dbfb63',320+Math.sin(j*4)*47,302+(j*11+t*50)%50,9+j);
  c.save();c.translate(320,306);c.rotate(h.v*.024);rear(c,h.kit,h.braking,h.turbo,t);c.restore();
  if(h.flash&&!reduced){r('#ff455755',0,0,14,360);r('#ff455755',626,0,14,360);}
  r('#090d21e8',0,0,640,43);label(track[0].toUpperCase(),14,28,i===2?16:18,milk,'left');
  r('#59435f',230,19,195,5);r(ice,230,19,195*clamp(h.z/length,0,1),5);
  r(yellow,229+195*clamp(h.rival.z/length,0,1),12,5,18);
  const metres=Math.round(h.z-h.rival.z);
  const gap=h.rival.time!=null&&!h.lead?'−'+(h.time-h.rival.time).toFixed(1)+' с':(metres>0?'+':'')+metres+' м';
  label(gap,491,28,17,h.lead?ice:yellow);
  label((h.z>=h.rival.z?'1':'2')+' / 2',620,30,24,yellow,'right');
  r('#090d21da',0,318,640,42);
  label(Math.round(h.speed*3.6)+' км/ч',15,346,22,milk,'left');
  label('N₂O',173,345,17,ice);r('#423759',200,332,155,12);r(ice,200,332,1.55*h.boost,12);
  label(Math.max(0,Math.ceil(length-h.z))+' м',623,346,22,milk,'right');
  if(h.done){
    for(let j=0;j<6;j++){
      const u=55+103*j,v=66+(j*31)%82,k=reduced?.7:(t*.53+j*.31)%1;
      for(let m=0;m<18;m++){
        const a=m*Math.PI/9;
        r([yellow,ice,pink][j%3],u+Math.cos(a)*57*k,v+Math.sin(a)*57*k+32*k*k,3,4);
      }
    }
    r('#0e102ae8',100,100,440,92);
    label(h.lead?'ПОБЕДА':'ФИНИШ',320,144,36,h.lead?yellow:ice);
    label('Аня   '+(h.lead?1:2)+'   /   '+track[3]+'   '+(h.lead?2:1),320,176,i===1?16:19,milk);
    return;
  }
  const msg=h.time<0?Math.ceil(-h.time):h.time<.75?'СТАРТ':h.until>h.time?h.msg:h.off?'Вернись на дорогу':h.drift?'ДРИФТ':h.turbo?'НИТРО':'';
  if(msg){
    const big=h.time<.75;
    r('#090d21db',big?244:165,54,big?152:310,big?58:32);label(msg,320,big?97:77,big?38:19,ice);
  }
}
