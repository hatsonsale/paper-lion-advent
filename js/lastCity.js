import {pen} from './magicArt.js?v=95';
import {pine,reader} from './pressArt.js?v=99';
import {folded} from './saturdayArt.js?v=69';
import {drawAnyaSprite,drawPaperLionSprite} from './sprites.js?v=57';
import {winterNikita} from './detourArt.js?v=66';
import {corgi} from './silvaArt.js?v=62';

export const ink='#10172e',snow='#e6edfa',cream='#fff0cd',gold='#ffcf79',red='#bc443c',fir='#165753',blue='#36496c',rose='#ff987c',mint='#89e0cc';
const palette=[gold,rose,cream,mint];
export const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n));
export function ease(n){const k=clamp(n);return k*k*(3-2*k);}
export function kit(c){
 const b=pen(c);
 function sign(s,x,y,w,bg=ink,color=cream,size=16){
  b.box(ink,x-w/2-2,y-2,w+4,32);b.box(bg,x-w/2,y,w,28);b.text(s,x,y+20,size,color,'Georgia,serif');
 }
 function flakes(t,n=140,w=800,h=450){
  for(let i=0;i<n;i++){
   const k=i%7===0?3:i%3===0?2:1;
   const x=(i*127.439+Math.sin(t*.8+i)*12+w+18)%w,y=(76.18*i+t*(12+k*10+i%18))%(h+5);
   b.box(k===1?'#fff5cf91':'#ffffffe3',x,y,k,k);
  }
 }
 function garland(x,y,w,t,sag=19,n=18){
  for(let i=0;i<n;i++){
   const u=x+i*w/n,v=y+Math.sin(i/n*Math.PI)*sag,col=palette[i%4];
   b.line(ink,u,v,u+w/n,y+Math.sin((i+1)/n*Math.PI)*sag,2);b.box(col,u-2,v,5,7);b.glow(col+'ad',u,v+4,13+4*Math.sin(i+t*2));
  }
 }
 return {...b,sign,flakes,garland};
}
export function frameArt(c,im,x,y,w){
 const {box,star}=kit(c);box('#110e1f80',x+3,y+4,w+6,w+6);box(cream,x-3,y-3,w+6,w+6);
 if(im?.complete&&im.naturalWidth){c.save();c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(im,x,y,w,w);c.restore();}
 else star(red,x+w/2,y+w/2,w/4);
}
export function sky(c,t,offset=0,light=false){
 const {grad,box,oval,glow,star}=kit(c);
 box(grad(0,335,light?'#7aa6ca':'#10172f',light?'#ffd4a7':'#353569',light?'#ffede1':'#c37a86'),0,0,800,450);
 const mx=636-offset*.012;
 glow('#ffd79a61',mx,76,108);oval(cream,mx,76,33);
 if(!light)for(let i=0;i<82;i++)star('#ffefcca3',i*139.1%800,i*79%198,1.3+Math.cos(t+i));
 for(let d=0;d<3;d++)for(let i=0;i<18;i++){
  const n=offset*(d+1)*.075,x=i*54-54-n%54,j=i+Math.floor(n/54),h=46+(j*31+d*37)%91+(2-d)*33,y=345-h;
  box((light?['#a28b91','#767896','#696580']:['#494574','#303458','#212846'])[d],x,y,54,h);box('#a9b5d6',x,y,54,3);
  if(j%4===0)box(blue,x+5,y-14,10,14);
  for(let a=1;a<6;a++)for(let v=10;v<h-5;v+=15)box((a*5+v+j+d)%4<2?'#efad70':'#8586ab61',x+a*9-4,y+v,5,8);
 }
}
export function lantern(c,x,y,k,t){
 const {at,box,poly,glow,oval}=kit(c);
 at(x,y,k,()=>{
  oval('#ffffff40',0,1,39,6);box(ink,-3,-132,6,133);box(ink,-8,-14,16,15);
  box(ink,-13,-146,26,34);box(gold,-10,-144,20,28);box(cream,-7,-142,14,24);
  poly(ink,-19,-144,0,-169,19,-144);box(snow,-17,-150,34,4);
  box(red,-8,-94,16,10);glow('#ffb647ab',0,-130,65+Math.sin(t)*3);glow('#ffc5645a',0,-2,67);
 });
}
export function spruce(c,x,y,s,t){
 const {at,line,box,star,glow,poly,oval}=kit(c);
 at(x,y,s,()=>{
  box('#6e4340',-9,-34,18,34);
  for(let i=0;i<6;i++){
   const u=-18-24*i,w=75-i*10;
   poly('#0c2937',-w,u,0,u-78,w,u,0,u+8);
   poly(i%2?'#135051':'#23746a',-w,u-4,0,u-78,w,u-4,0,u+1);
   poly('#cedced',-w+1,u-11,0,u-79,w-3,u-12,w*.39,u-17,0,u-8,-w*.58,u-15);
   for(let j=0;j<7;j++){
    const a=w*(j-3)*.26,b=u-13+9*Math.sin(j*.72+i),col=palette[(i+j)%4];
    oval(col,a,b,3.8);glow(col+'9e',a,b,11+Math.sin(t*2+j)*4);
   }
  }
  glow('#ffd9789c',0,-219,44);star(gold,0,-219,20);star(cream,0,-219,12);
 });
}
export function actors(c,x,y,t,h={}){
 const {at,oval,box,line}=kit(c),d=h.dir||1,s=h.k||3,frame=h.moving?Math.floor(t*9)%4:0;
 const nx=h.nx??x-56*d,dx=h.dog??x+80*d+12*Math.sin(t*2);
 for(const u of [x,nx,dx])oval('#19254845',u,y+6,25,5);
 at(nx,y-3,s,()=>winterNikita(c,0,0,h.moving?((frame+2)%4):0,d));
 at(x,y,s,()=>drawAnyaSprite(c,0,0,frame,d));
 if(h.coffee)for(const u of [x,nx]){
  box('#843a37',u+d*16-7,y-31,14,17);box(cream,u+d*16-9,y-34,18,4);
  for(let j=0;j<3;j++)oval('#fffcee80',u+16*d+3*Math.sin(t*3+j),y-38-(t*15+j*6)%20,2,4);
 }
 if(h.dog!==false)corgi(c,dx,y+9,t*45,h.moving?d:-d,h.moving?'run':'sit',s*.69);
 at(x-6.1*s*d,y-17*s,s*.75,()=>drawPaperLionSprite(c,0,0,t*44));
}
export function tram(c,x,y,k,t,open=false){
 const {at,box,line,oval,sign,glow,garland,text}=kit(c);
 at(x,y,k,()=>{
  for(const u of [-136,-90,83,129]){oval(ink,u,0,19);oval(blue,u,0,11);}
  for(const d of [-1,1]){line(ink,0,-160,48*d,-198,4);line(ink,48*d,-198,0,-235,4);}
  box(ink,-41,-238,82,5);
  if(Math.sin(t*4)>.72)glow('#caffffdf',0,-233,21);
  box(ink,-223,-158,446,150);box(red,-219,-152,438,135);box('#f3d9aa',-219,-144,438,76);box(snow,-222,-162,444,10);
  box('#fece7f',-219,-54,438,8);box('#762c32',-219,-23,438,6);
  for(let i=0;i<9;i++){
   const a=-205+i*46;
   if(i===2||i===7){
    box(ink,a,-133,41,111);box(gold,a+4,-129,33,102);
    if(open){for(let j=0;j<3;j++)box('#967264',a-5*j,-36+j*10,41+10*j,5);glow('#ffce8677',a+17,-34,66);}
    else box(ink,a+18,-133,4,111);
   }else{
    box(ink,a,-134,41,59);box('#ffc17c',a+4,-130,33,50);
    if(i!==3&&i!==1)reader(c,a+21,-85,1.37,i,t*.35,true);
    box('#714142',a,-120,40,4);
   }
  }
  garland(-210,-149,419,t,10,26);
  sign('31    ДЕКАБРЬ — ЯНВАРЬ',0,-179,229,ink,gold,16);
  for(const u of [-205,207]){oval(cream,u,-38,7);glow('#ffdf877e',u,-38,35);}
  text('31',0,-25,19,cream,'monospace');
 });
}
export function lastStop(c,t,done){
 const {at,box,line,text,glow}=kit(c);
 at(242,3525,1,()=>{
  box(ink,-31,-44,3,44);box(ink,27,-44,3,44);box('#31445d',-30,-41,58,27);box(snow,-36,-46,72,5);
  text('31  •  '+(done?'ЯНВАРЬ':'ТРАМВАЙ'),0,-29,7,cream,'monospace');glow('#ffc76055',0,-21,23);
  tram(c,0,0,.136,t,true);
 });
}
function building(c,x,t,i,lit){
 const {box,oval,glow,poly,line,garland}=kit(c);
 box(ink,x,64,255,262);box(['#854658','#394764','#89534a'][i%3],x+4,67,247,254);
 box(snow,x-3,61,261,8);box(blue,x+35,28,21,34);box(snow,x+31,26,29,6);
 for(let j=0;j<6;j++){
  const u=x+17+j%3*79,v=88+Math.floor(j/3)*86;
  box(ink,u,v,61,70);box(lit||j%3?'#ffc17b':'#685f7d',u+4,v+4,53,60);
  if(j%2===0&&lit)reader(c,u+28+8*Math.sin(t+j),v+61,1.8,i+j,t);
  box(ink,u+29,v,4,70);box(ink,u,v+22,61,4);box(snow,u-3,v+67,67,4);
  if(lit)glow('#ffba6638',u+32,v+38,55);
 }
 box(ink,x+94,259,71,66);box('#af7253',x+102,263,55,59);
 for(let j=0;j<6;j++)oval('#ffeee246',x+46+Math.sin(j)*9,26-(t*11+8*j)%46,4+j*2);
 garland(x+8,69,235,t,9,15);
}
export const walks=['Кофе с собой','Сугроб','Чужие окна','Качели','Развилка','За гаражами','Остановка №31'];
function streetDetail(c,x,t,i){
 const {box,oval,poly,line,text,at,sign,glow,garland}=kit(c);
 at(x,320,1,()=>{
  if(i===0){
   box(ink,-134,-180,268,187);box('#8e3945',-128,-176,256,178);
   box('#ffc478',-111,-129,218,87);box('#7e433d',-105,-119,206,23);reader(c,24,-46,2.4,1,t);
   for(let a=-88;a<0;a+=21){box(cream,a,-70,16,20);oval('#744030',a+7,-71,9,3);}
   sign('КОФЕ   /   ДО 18:00',0,-173,241,fir);box(wood,-128,-52,256,15);
   for(let j=0;j<17;j++)box(j%2?snow:red,-136+j*16,-138,16,20);
   box(snow,-140,-187,280,9);glow('#ffb23b68',-43,-75,90);
  }else if(i===1){
   for(let a=-1;a<=1;a++){oval('#b4cde4',a*79,-19,101,44);oval(snow,a*79,-28,102,40);}
   for(const a of [-1,1])poly(ink,a*7,-46,a*30,-94,a*25,-40);
  }else if(i===2)building(c,-129,t,0,true);
  else if(i===3)swing(c,0,0,t,0);
  else if(i===4){
   box(ink,-5,-163,10,167);sign('НАБЕРЕЖНАЯ  →',0,-151,187,fir);
   sign('←  ГАРАЖИ',-28,-112,152,'#853844');
   for(let j=0;j<4;j++)folded(c,-113+j*76,-209+9*Math.sin(t+j),16,j,.2);
  }else if(i===5){
   for(let j=0;j<3;j++){
    const a=-207+j*142;
    box(ink,a,-126,144,133);box(['#475c6a','#804047','#636278'][j],a+5,-120,132,119);
    for(let n=0;n<11;n++)box('#15244055',a+10+n*12,-115,2,111);
    box(snow,a-2,-131,148,8);box(ink,a+69,-118,3,117);box(brass,a+57,-64,10,5);
   }
   for(let d of [0,1]){box('#533c3e',-216,-217+d*34,427,29);box('#a0634b',-215,-216+d*34,424,7);}
   sign('ШИНОМОНТАЖ',0,-156,174);reader(c,162,0,2.6,1,t);
   box(ink,-195,-28,150,29);box('#965341',-190,-27,138,20);box(blue,-151,-46,61,19);
   for(const u of [-164,-84]){oval(ink,u,0,14);oval('#a5b7ba',u,0,7);}
   at(-70,-50,1,()=>{c.rotate(-1.57);pine(c,0,0,1.33);});box(red,-118,-75,5,46);
   for(let i=0;i<7;i++)oval('#fff1dc6b',-170+Math.sin(t+i)*21,-214-(t*20+i*11)%83,11,7);
  }else{
   box(ink,-120,-176,9,182);box(ink,110,-176,9,182);box(snow,-139,-180,278,10);
   sign('31    ДЕКАБРЬ — ЯНВАРЬ',0,-163,277,ink,gold,19);
   for(let j=0;j<5;j++){const v=-93+15*Math.sin(j*3);line(ink,j*44-88,-131,j*44-88,v);folded(c,j*44-88,v,16,j,Math.sin(t+j)*.5);}
   box('#81473b',-100,-33,200,11);for(let d of [-1,1])box(ink,d*75,-22,7,22);
  }
 });
}
const wood='#ac6244',brass=gold;
export function street(c,t,index,distance,travel,h){
 const {box,oval,at,line,flakes,glow,garland}=kit(c),offset=index*650-distance;
 sky(c,t,offset);
 for(let i=-1;i<=1;i++){
  const u=400+i*570-((offset*.43)%570);
  if(index<5)building(c,u,t,i+2,i!==0);else pine(c,u+180,310,3.7);
 }
 box('#96a7c7',0,315,800,135);box('#36405f',0,326,800,38);
 for(let i=0;i<115;i++)box(i%2?'#5e6886':'#b78d735b',(i*43.3-offset*.8)%840,332+i%8*4,11+i%20,2);
 for(let i=-1;i<2;i++){
  const x=174+i*650+distance;
  if(x<-250||x>1050)continue;
  pine(c,x,323,2.17);lantern(c,x+82,317,1.27,t);
  if(index<5)garland(x,100,480,t,39,28);
 }
 if(index>0&&distance>114)streetDetail(c,distance-64,t,index-1);
 if(distance<581)streetDetail(c,586+distance,t,index);
 for(let i=0;i<4;i++){const u=(i*241+t*21-offset*.69+5600)%1024-100;reader(c,u,319,2.1,i,t);}
 const bus=((t*97-offset*.51+5400)%1880)-480;
 if(index<5){
  at(bus,355,.83,()=>{
   box(ink,0,-56,179,60);box('#326587',3,-54,173,52);box(cream,3,-22,173,6);
   for(let j=0;j<8;j++){box(ink,6+j*21,-49,19,24);box(gold,8+j*21,-47,15,20);}
   for(let u of [26,147]){oval(ink,u,0,12);oval(blue,u,0,6);}
   glow('#ffe89e8d',176,-11,33);box(snow,171,-14,8,7);
  });
  for(let i=0;i<24;i++)box('#ffdd9261',bus+Math.sin(i*12)*54+81,358+i%4*2,9,1);
 }
 box('#c1cde0',0,363,800,87);box('#edf1fa',0,363,800,4);
 const ax=303+104*(1-distance/650);
 for(let i=0;i<12;i++)oval('#6c83a18a',ax-12-i*27+((t*68)%27)*(travel?1:0),396+(i%2)*7,7,3);
 actors(c,ax,389,t,{moving:travel,coffee:index>=1,dog:index===1&&distance<25?false:ax+100+Math.cos(t*2)*16});
 flakes(t);
}
export function swing(c,x,y,t,angle,seated=false){
 const {box,line,at}=kit(c);
 for(const a of [-138,138])for(const d of [-1,1])line('#712d3c',x+a,y-184,x+a+d*33,y,8);
 box('#b54640',x-143,y-187,288,9);box(snow,x-147,y-192,296,6);
 for(const d of [-1,1])at(x+58*d,y-177,1,()=>{
  c.rotate(angle*(d===1?.92:1));
  for(const u of [-28,28])line(ink,u,0,u,136,2);
  box('#89503b',-32,134,64,8);
  if(seated)at(0,131,2.77,()=>d===1?winterNikita(c,0,0,0,-1):drawAnyaSprite(c,0,0,0,1));
 });
}
export function playground(c,t,angle){
 sky(c,t);const {box,oval,at,flakes}=kit(c);box('#d8e0ec',0,334,800,116);
 for(let i=0;i<6;i++)pine(c,i<3?i*87:800-(i-3)*85,347,2+i%3*.45);
 lantern(c,153,354,1.38,t);swing(c,400,358,t,angle,true);
 corgi(c,482+165*Math.sin(t*1.1),410,t*47,Math.cos(t*1.1)>0?1:-1,'run',1.72);
 at(266,170,2.1,()=>drawPaperLionSprite(c,0,0,t*40));flakes(t);
}

// A small, optional pause on the embankment.
export function river(c,t,crumbs,light){
 const {box,oval,line,glow,poly,at,star,flakes,grad,sign}=kit(c);
 sky(c,t);box(grad(225,225,'#273354','#0e1937'),0,225,800,225);
 for(let i=0;i<164;i++){
  const u=(i*127.6+Math.sin(t*1.7+i)*8)%800,y=231+i*31%215;
  box(i%5?'#b3c9f540':'#ffb76580',u,y,9+10*Math.cos(t+i),2);
 }
 poly('#b9c9e6',0,278,171,262,283,298,343,328,388,390,492,450,0,450);
 poly(snow,0,278,173,263,287,302,340,330,279,319,183,293,0,297);
 pine(c,24,312,3.8);lantern(c,100,332,1.52,t);
 box(ink,125,304,189,63);for(let n=0;n<4;n++)box(wood,119,305+13*n,205,10);
 box(snow,120,302,204,5);for(let n=0;n<2;n++)box(ink,138+n*164,357,9,38);
 at(179,350,3.27,()=>winterNikita(c,0,0,0,1));at(254,350,3.1,()=>drawAnyaSprite(c,0,0,0,-1));
 at(298,351,2.1,()=>drawPaperLionSprite(c,0,0,t*44));
 corgi(c,171,416,t*37,1,'judge',1.8);
 const last=crumbs.at(-1);
 for(let i=0;i<5;i++){
  const r=last?Math.min(1,(t-last.t)*.78):0;
  const x=(1-r)*(452+i*65)+r*(last?.x||0)+34*Math.cos(i*1.27+t*.67),y=(1-r)*(252+i*33)+r*(last?.y||0)+21*Math.sin(t*1.6+i*1.26);
  oval('#7fa0bd',x,y+5,35,3);oval(i%2?wood:'#b2bec4',x,y,21,10);oval(i%2?'#7a4c32':fir,x-14,y-13,11);
  oval(cream,x-18,y-16,2);box(gold,x-32,y-11,13,4);oval('#e8cb9f',x+3,y-1,12,5);
 }
 for(const p of crumbs)if(t-p.t<3)for(let i=0;i<12;i++)box(gold,p.x+29*Math.cos(i*4),p.y+21*Math.sin(i),4,3);
 if(light)sparkler(c,315,264,t);flakes(t,96);
}
function sparkler(c,x,y,t){
 const {glow,line,star}=kit(c);line(ink,x-27,y+71,x,y,3);
 glow('#ffb537a6',x,y,88);star(cream,x,y,16);
 for(let j=0;j<38;j++){
  const a=j*7.64,r=10+(t*110+j*47)%64;
  line(j%2?gold:cream,x+Math.cos(a)*r,y+Math.sin(a)*r+r*r*.004,x+Math.cos(a)*(r-8),y+Math.sin(a)*(r-8)+r*r*.004,2);
 }
}
export function lateShop(c,t,s){
 const {box,at,oval,grad,sign,text,glow,garland,star}=kit(c);
 box(grad(0,450,'#234950','#b47349'),0,0,800,450);
 for(const x of [18,217,563]){
  box(ink,x,64,185,203);
  for(let j=0;j<4;j++){
   box('#a56241',x+4,107+j*49,176,7);
   for(let i=0;i<8;i++){const u=x+i*22+12,y=108+j*49,h=21+(i*3+j)%19;
    box([rose,mint,cream,gold,blue][(i+j)%5],u,y-h,14,h);box(cream,u,y-14,13,7);
   }
  }
 }
 box('#64353a',0,285,800,165);box('#d39967',0,273,800,18);box(ink,382,225,109,48);
 reader(c,492,272,4.14,2,t);
 sign('ПРОДУКТЫ   •   24 ЧАСА',422,30,308,fir);
 for(let j=0;j<19;j++){oval('#ed8632',68+j*17%212,252-Math.sin(j)*14,12);star(gold,68+j*17%212,252-Math.sin(j)*14,4);}
 garland(0,5,810,t);actors(c,357,403,t,{k:3.72,dog:490});
 if(s.tales.sparks)sparkler(c,631,225,t);
 else{box('#364067',573,274,146,69);text('ОГНИ',645,319,24,cream);glow('#ffc5738b',652,251,81);}
}
