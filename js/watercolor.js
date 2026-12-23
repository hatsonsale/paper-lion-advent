import {drawAnyaSprite,drawNikitaSprite,drawPaperLionSprite} from './sprites.js?v=57';
import {corgi} from './silvaArt.js?v=62';
import {brush} from './detourArt.js?v=66';
const ink='#11162f',snow='#d8edf8',gold='#ffd07e',red='#d45162';
function scaled(c,x,y,s,fn){c.save();c.translate(x,y);c.scale(s,s);fn();c.restore();}
export function neptune(c,x,y,s,t){
  scaled(c,x,y,s,()=>{
    const {r}=brush(c);
    // Wet feet, striped dressing gown, sea-foam hair and a slightly bent crown.
    for(const a of [-1,1]){
      r('#6c99b1',a*9-4,-10,8,17);r('#86cecb',a*9-4,5+Math.sin(t*2+a)*2,10,6);
      r('#3995a2',a*18-4,-29,9,21);
    }
    r('#16687a',-16,-33,33,29);r('#1a445f',-17,-10,35,8);
    for(let i=-1;i<=1;i++)r('#5fb8bb',i*11,-26,2,17);
    for(let j=0;j<9;j++)dot(c,Math.sin(j*3)*15,-38+Math.cos(j*2)*9,9,'#94d4d8');
    r('#89c8cd',-13,-51,27,22);
    for(const a of [-1,1]){r(ink,a*7-1,-43,3,4);r(snow,a*7-4,-47,8,2);}
    r('#5fabbe',-2,-42,5,7);
    for(let i=-3;i<=3;i++)dot(c,i*4,-21-2*Math.abs(i)+Math.sin(t+i),7,snow);
    r('#824461',-4,-33,8,2);
    shape(c,gold,-13,-52,-18,-65,-6,-58,0,-70,5,-58,16,-66,12,-52);
    dot(c,0,-56,3,red);
    r(gold,-30,-44,2,54);for(let i=-1;i<=1;i++)r(gold,-30+i*7,-58,2,15);
    r(gold,-37,-44,16,2);
  });
}
// Coordinates stay in the same 640×360 space on the easel and in Anya's room.
export const skies=[
 ['Ночь','#151735','#695789','#ef958d','#0c2547'],
 ['Рассвет','#6c73b4','#ffc28f','#ffdfab','#475694'],
 ['Лагуна','#133e58','#4cb4ad','#ffdf9d','#12405b'],
 ['Бумага','#fff0d6','#ffe9cf','#ffedda','#ffe9cf']
];
export const colors=['#ffe39e','#ff8169','#f4accc','#a7a4ff','#70caff','#84efd6','#fff9ec','#211f46'];
export const tools=['Акварель','Перо','Дождь','Свет','Рыбки','Облака','Звёзды','Волны','Домики','Деревья','Ластик','Аня','Никита','Нептун','Сильва','Гася','Лев'];
export function dot(c,x,y,r,f){
  c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();
}
export function haze(c,x,y,r,col){
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,col+'aa');g.addColorStop(1,col+'00');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);
}
export function shape(c,f,...p){
  c.fillStyle=f;c.beginPath();for(let j=0;j<p.length;j+=2)c.lineTo(p[j],p[j+1]);c.closePath();c.fill();
}
export function glint(c,x,y,r,col){
  shape(c,col,x,y-r,x+r*.23,y-r*.2,x+r*.72,y,x+r*.23,y+r*.2,x,y+r,x-r*.23,y+r*.2,x-r*.72,y,x-r*.23,y-r*.2);
}
export function fish(c,x,y,f,t){
  c.save();c.translate(x,y);
  const a=Math.sin(t*5)*3;
  shape(c,f,-6,0,-17,-8+a,-14,0,-17,8+a);
  c.fillStyle=f;c.beginPath();c.ellipse(0,0,10,5,0,0,Math.PI*2);c.fill();
  shape(c,'#fff6b8',-5,0,0,-2,-2,3);dot(c,5,-1,1.3,'#201434');c.restore();
}
export function personStamp(c,id,x,y,size,t){
  const {r}=brush(c),bob=Math.sin(t*3+id)*1.5;
  scaled(c,x,y+ bob,size/12,()=>{
    if(id===0)scaled(c,0,20,2,()=>drawAnyaSprite(c,0,0,0,1));
    if(id===1)scaled(c,0,20,2,()=>drawNikitaSprite(c,0,0,0,-1));
    if(id===2)neptune(c,0,21,.78,t);
    if(id===3)corgi(c,0,15,t*50,-1,'sit',1.45);
    if(id===4){
      const fur='#e6984e';
      for(let j=0;j<20;j++)r(j<14?fur:'#fff1c8',12+j*.7+Math.sin(j*.23+t*3)*j*.35,9-j,5,5);
      r('#af552f',-13,1,30,15);r(fur,-13,0,26,13);r('#fff1c8',-8,4,13,9);
      r(fur,-16,-15,25,19);shape(c,fur,-16,-13,-16,-23,-7,-13,1,-13,9,-23,9,-13,9,-8,-16,-8);
      for(const a of [-12,0])r(ink,a,-9,4,t%4>3.75?1:4);
      r('#a1354d',-5,-3,3,2);r('#fff1c8',-12,13,7,4);r('#fff1c8',6,13,7,4);
    }
    if(id===5)scaled(c,0,14,3,()=>drawPaperLionSprite(c,0,0,t*55));
  });
}
export function stamp(c,k,x,y,size,color,t){
  if(k>=11)return personStamp(c,k-11,x,y,size,t);
  const f=colors[color],d='#272143',a=t+x*.01+y;
  c.save();c.translate(x,y);c.scale(size/12,size/12);
  c.fillStyle=f;
  switch(k){
    case 0:
      c.globalAlpha=.27;
      for(let j=0;j<4;j++)dot(c,Math.sin(j*25+x)*3,Math.cos(j*16+y)*3,7+j,f);
      break;
    case 2:
      for(let j=0;j<7;j++){
        const dy=(j*17+t*31)%46-23,dx=j*4-12-dy*.18;
        c.globalAlpha=.8-Math.abs(dy)/31;shape(c,f,dx,dy,dx+2,dy-9,dx+1.6,dy);
      }break;
    case 3:haze(c,0,0,27+Math.sin(a*3)*4,f);c.fillStyle=f;c.fillRect(-5,-7,10,14);c.fillStyle=d;c.fillRect(-.5,-7,1,14);c.fillRect(-5,-2,10,1);break;
    case 4:fish(c,13*Math.sin(a),3*Math.cos(a*2),f,t);break;
    case 5:
      c.translate(Math.sin(a*.5)*9,0);c.globalAlpha=.75;
      for(let i=-2;i<=2;i++)dot(c,i*9,Math.abs(i)*3,13-Math.abs(i)*2,f);
      break;
    case 6:haze(c,0,0,19,f);glint(c,0,0,9+Math.sin(a*3)*2,f);break;
    case 7:
      for(let j=0;j<3;j++)for(let i=-13;i<=13;i++)c.fillRect(i,j*6+2*Math.sin(i*.27+t*3+j),1.5,2);
      break;
    case 8:
      c.fillRect(-14,-10,28,27);shape(c,d,-18,-9,0,-25,18,-9);
      c.fillStyle=d;c.fillRect(-4,3,8,14);
      for(const u of [-11,5]){c.fillStyle='#ffedab';c.fillRect(u,-5,6,8);haze(c,u+3,-1,10,'#ffc752');}
      break;
    case 9:
      c.fillStyle=d;c.fillRect(-2,0,4,19);
      c.rotate(Math.sin(a)*.045);
      for(let j=0;j<3;j++)shape(c,f,-9-j*3,j*10-6,0,j*10-24,9+j*3,j*10-6);
      break;
  }
  c.restore();
}
export function sky(c,index){
  const [,a,b,z,w]=skies[index],g=c.createLinearGradient(0,0,0,360);
  g.addColorStop(0,a);g.addColorStop(.52,b);g.addColorStop(.64,z);g.addColorStop(1,w);
  c.fillStyle=g;c.fillRect(0,0,640,360);
  if(index===3)return;
  haze(c,457,108,113,'#fff5cd');dot(c,457,108,44,index===0?'#fff5cf':'#ffeba0');
  for(let i=0;i<2;i++){
    for(let x=0;x<640;x+=2){
      const h=213+i*13+Math.sin(x*.021+i)*11+Math.cos(x*.033)*4;
      c.fillStyle=i?w:b;c.fillRect(x,h,2,245-h);
    }
  }
  for(let i=0;i<40;i++){c.fillStyle='#fff7e57a';c.fillRect(442+Math.cos(i*24)*i,248+i*2.7,5+i%29,1);}
}
function layer(){
  const cv=document.createElement('canvas');cv.width=640;cv.height=360;return cv;
}
export function renderer(){
  const bg=layer(),ink=layer(),b=bg.getContext('2d'),v=ink.getContext('2d');
  let background=-1,previous=null;
  return (ctx,pic,t)=>{
    if(!pic)return;
    if(background!==pic.sky){sky(b,pic.sky);background=pic.sky;}
    ctx.drawImage(bg,0,0);
    const moving=pic.strokes.some(s=>s.k>=2&&s.k!==10);
    if(moving||previous!==pic.strokes){
      v.clearRect(0,0,640,360);previous=pic.strokes;
      for(const {k,size,color,p} of pic.strokes){
        if(k===1||k===10){
          v.save();v.lineCap=v.lineJoin='round';v.lineWidth=k===1?size*.45:2*size;
          if(k===10)v.globalCompositeOperation='destination-out';
          v.strokeStyle=colors[color];v.beginPath();v.moveTo(p[0],p[1]);v.lineTo(p[0]+.01,p[1]);
          for(let j=2;j<p.length;j+=2)v.lineTo(p[j],p[j+1]);v.stroke();v.restore();
        }else for(let j=0;j<p.length;j+=2)stamp(v,k,p[j],p[j+1],size,color,t);
      }
    }
    ctx.drawImage(ink,0,0);
  };
}
