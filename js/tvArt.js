import {pen} from './magicArt.js?v=95';
import {pine,reader,cover} from './pressArt.js?v=99';
import {drawAnyaSprite,drawNikitaSprite,drawPaperLionSprite} from './sprites.js?v=57';
import {corgi} from './silvaArt.js?v=62';
import {clothes,cues} from './tvScript.js?v=100';
const navy='#121a31',ink='#101226',brass='#ffca76',paper='#fff1cf',mint='#84e1cb',red='#cc3d43',blue='#315971';
const mono='monospace',serif='Georgia,serif';
export function brush(c){
 const b=pen(c);
 const sign=(txt,x,y,w,bg=navy,fg=paper,size=18)=>{
  b.box(ink,x-w/2-2,y-2,w+4,34);b.box(bg,x-w/2,y,w,30);b.text(txt,x,y+21,size,fg,mono);
 };
 const dust=(t,n=110)=>{for(let i=0;i<n;i++)b.box('#fff7d9ae',((i*121.87+16*Math.sin(i+t))+800)%800,(i*39.4+t*(10+i%39))%450,i%5?2:4,i%5?2:4);};
 return {...b,sign,dust};
}
function firTree(c,x,y,k,t){
 const {at,glow,star,oval,line,box,poly}=brush(c);
 at(x,y,k,()=>{
  box('#633e37',-13,-55,26,55);
  for(let i=0;i<6;i++){
   const h=-36-i*34,w=98-13*i;
   poly('#102f39',-w,h,0,h-106,w,h);poly(i%2?'#246358':'#18534d',4-w,h-12,0,h-105,w-5,h-10);
   poly('#43806d',-w+7,h-14,0,h-102,-18,h-20,-28,h-26,-40,h-17);
   for(let j=0;j<7;j++){
    const u=w*(j-3)*.255,v=h-26+Math.sin(j*.6+i*.5)*9;
    if(j)line('#c9a067',u-w*.255,h-26+Math.sin((j-1)*.6+i*.5)*9,u,v,1.5);
    oval((j+i)%3?brass:red,u,v,j%2?4:7);if(j%2)glow('#ffb241b9',u,v,12+5*Math.sin(i+j+t*3));
   }
  }
  glow('#ffcf6177',0,-310,55);star(brass,0,-309,28);star(paper,0,-309,14);
  for(let j=0;j<4;j++){const u=-85+j*40,v=j%2?-44:-30;box(j%2?'#952f46':'#d18751',u,v,39,-v);box(brass,u+14,v,8,-v);box(paper,u-2,v,43,5);}
 });
}
function skyline(c,t){
 const {box,grad,oval,glow,star}=brush(c);
 box(grad(0,395,'#111936','#324985','#d78374'),0,0,800,450);
 glow('#f1c99450',638,81,109);oval('#ffedc7',638,81,31);
 for(let i=0;i<79;i++)star('#ffefce',i*347%800,i*59%167,1.7+Math.sin(i+t));
 for(let d=0;d<2;d++)for(let i=0;i<18;i++){
  const x=i*52-d*23,h=(i*41+d*19)%110+95+53*(1-d),y=389-h;
  box(d?'#222849':'#465277',x,y,51,h);box('#abb8d2',x,y,51,3);
  for(let j=0;j<5;j++)for(let a=11;a<h-9;a+=15)box((j*7+a*2+i)%4?'#606786':(i%2?brass:'#ffa968'),x+j*9+4,y+a,5,8);
 }
 box('#c1cedd',0,388,800,62);
}
function tower(c,x,y,k,t){
 const {at,box,oval,ring,star,line,poly}=brush(c);
 at(x,y,k,()=>{
  box('#792941',-60,-200,120,200);box('#ac4540',-52,-198,98,198);
  for(let i=0;i<5;i++){box('#621e36',-43+i*19,-172,10,101);box('#e4aa80',-46+i*19,-172,3,111);}
  for(let j=0;j<3;j++){box(paper,-69,-219+j*13,138,6);box('#603146',-65,-213+j*13,130,6);}
  box('#aa4645',-42,-280,84,66);
  for(let j=0;j<4;j++){box(ink,-34+j*19,-275,11,45);box(brass,-31+j*19,-267,5,29);}
  poly('#18635a',-51,-278,0,-393,51,-278);poly('#0b403f',0,-393,51,-278,9,-278);
  for(let j of [-1,1]){box(paper,j*52-6,-261,12,43);poly('#286048',j*52-12,-260,j*52,-300,j*52+12,-260);}
  star(brass,0,-397,15);star('#ff6740',0,-397,11);
  oval(ink,0,-150,44);ring(brass,0,-150,43,43,4);
  for(let i=0;i<12;i++){
   const a=i*Math.PI/6;line(brass,33*Math.cos(a),-150+33*Math.sin(a),39*Math.cos(a),-150+39*Math.sin(a),3);
  }
  line(paper,0,-150,-4,-181,3);line(brass,0,-150,-1,-172,4);oval(brass,0,-150,4);
  oval(ink,0,-28,28);box(ink,-28,-28,56,28);
 });
}
function shelf(c,x,y,w,rows){
 const {box}=brush(c);
 box(ink,x-5,y-5,w+10,rows*42+10);
 for(let j=0;j<rows;j++){
  const v=y+42*j;
  for(let u=2;u<w-12;){
   const z=(u*19+j*7)%29,h=15+z%21,b=5+z%8;
   box([red,brass,'#509080','#bd715b','#5b6280',paper][z%6],x+u,v+38-h,b,h);
   box('#482c34aa',x+u,v+31,b,3);box('#ffe4b699',x+u,v+41-h,b,2);u+=b+1;
  }
  box('#bd8155',x,v+38,w,5);
 }
}
function garland(c,t,x,y,w){
 const {line,oval,glow}=brush(c);
 for(let i=0;i<24;i++){
  const u=x+i*w/24,v=y+26*Math.abs(Math.sin(i*.39));
  line(ink,u,v,u+w/24,y+26*Math.abs(Math.sin((i+1)*.39)),2);
  const a=[brass,'#ed7062','#9de7d1',paper][i%4];
  oval(a,u,v+5,4);glow(a+'99',u,v+5,12+6*Math.cos(t*2+i));
 }
}
export function location(c,t,id,hideDog=false){
 const {box,poly,grad,line,oval,sign,text,at,glow,dust,star}=brush(c);
 if([0,1,3].includes(id)){
  skyline(c,t);
  if(id===0){
   for(let i=0;i<32;i++){box('#913841',i*26,313,28,72);box('#b95c52',i*26,300,18,24);box(paper,i*26,296,18,5);}
   tower(c,195,388,.88,t);
   for(const [x,y,a] of [[571,250,red],[637,197,'#207e78'],[703,255,'#9b4869']]){
    box('#cc6248',x-24,y,48,128);box(paper,x-17,y+14,12,99);
    oval(a,x,y,32);poly(a,x-31,y-9,x,y-80,x+31,y-9);star(brass,x,y-76,10);
    for(let j=-1;j<2;j++)line(paper,x+j*13-6,y-24,x+j*13+3,y+22,4);
   }
   firTree(c,775,398,.9,t);pine(c,28,395,1.5);
  }else if(id===1){
   for(let i=0;i<3;i++){
    const x=75+i*65;
    for(let j=0;j<10;j++)box(j%2?'#d4cacc':red,x,141+22*j,26,22);
    for(let j=0;j<9;j++){const u=(t*20+j*16)%154;oval('#dce2e653',x+13+u*.44,141-u,11+u*.23,10+u*.14);}
   }
   box('#8b4850',0,266,326,118);for(let j=0;j<13;j++)box(brass,8+j*25,289,14,39);
   box('#153451',576,80,74,285);for(let j=0;j<23;j++){box('#54729a',576,85+j*12,74,8);box('#fdc679',587+(j*13)%43,85+j*12,12,8);}
   box('#194254',554,244,231,123);sign('ЕКАТЕРИНБУРГ',670,245,197,navy,mint,19);
   for(let i=0;i<7;i++)pine(c,537+i*47,380,.55+i%3*.33);
  }else{
   box('#59647b',0,229,800,137);
   for(let x=0;x<800;x+=18)box('#2a3d55',x,229,4,137);
   for(let x of [51,628]){box('#5c3b39',x,122,17,245);box('#d1a063',x,121,138,14);}
   sign('НЕСКУЧНЫЙ САД →',177,192,251,brass,ink,22);box(ink,165,222,10,151);
   sign('← ПРОХОДНАЯ',646,243,210,'#8e3938');box(ink,631,273,10,90);
   for(let j=0;j<6;j++){box('#d84832',65+j*20,337,20,36);poly(paper,63+j*20,369,75+j*20,340,86+j*20,340,74+j*20,369);}
  }
  dust(t,122);
 }else{
  box(grad(0,430,'#163040','#5b4452'),0,0,800,450);box('#613841',0,348,800,102);
  if(id===2){
   shelf(c,10,95,241,6);shelf(c,547,95,241,6);sign('БУМАЖНЫЙ ЛЕВ',139,46,242,firColor,brass,22);
   for(let i=0;i<4;i++)cover(c,72+i*57,224,1.02,i);
   for(let j=0;j<3;j++)reader(c,598+j*60,355,2.7,j,t*.15,true);
   box('#8d5342',40,327,191,44);box('#dda66a',29,317,213,10);
   at(125,315,4,()=>drawPaperLionSprite(c,0,0,t*44));
  }else if(id===4){
   box('#b38962',0,0,800,359);
   for(let i=0;i<36;i++)for(let j=0;j<10;j++)box((j+i)%2?'#d7c49f':'#e7d2a7',i*24,j*24+99,23,23);
   box('#422f37',522,33,230,218);box('#223358',530,41,214,199);
   for(let x=537;x<745;x+=22)for(let y=161;y<222;y+=16)box(y%3?brass:blue,x,y,10,9);
   box('#b4856e',631,41,9,199);box('#fff1ce',516,239,244,9);
   for(let i=0;i<3;i++){box('#235056',12+i*126,8,121,114);box('#337174',18+i*126,15,108,97);oval(brass,100+i*126,98,5);}
   box('#375761',0,301,800,99);box('#ece4c9',0,294,800,12);
   box(ink,20,163,173,130);box('#44414c',26,172,111,113);
   for(let i=0;i<2;i++){oval('#e1cdc2',164,199+i*49,15);line(ink,164,188+i*49,164,199+i*49,3);}
   for(let i=0;i<4;i++){const x=557+i*46;box([red,mint,brass,paper][i],x,261,31,34);oval('#623e38',x+15,261,16,5);oval('#ffecd98e',x+15+Math.sin(t*2+i)*6,241,5,10);}
   box('#784232',22,351,185,41);box(brass,17,347,195,9);
   if(!hideDog)corgi(c,125,350,t*41,1,'sit',2.8);
   for(let j=0;j<4;j++)star('#ffefad',554+53*j,100+j%2*37,12+j*2);
  }else{
   for(let i=0;i<50;i++)box(i%2?'#742338':'#8c2c3f',i*16,0,16,359);
   for(let i=0;i<8;i++){const x=46+i*100,y=55+i%3*41;line(brass,x,0,x,y,2);star(brass,x,y,18);}
   glow('#ffc86677',400,183,247);text('20',223,143,78,brass);text('27',563,143,78,brass);
   for(let i=0;i<5;i++){oval('#faeea952',76+i*157,334,69,12);}
   firTree(c,655,387,1.1,t);firTree(c,131,388,.93,t);
  }
  garland(c,t,12,12,805);
 }
}
const firColor='#134b4b';
// Portrait drawn in small integer coordinates, including the live face controls.
function anya(c,x,y,k,t,look,expression={}){
 const {at,box,line,oval,poly,star,ring}=brush(c),s=look.suit;
 const wool=['#272c45','#ac1e3c','#d19a56','#dad6d6','#765147','#322442'][s];
 const skin='#f8bf99',shadow='#d88b73',hair='#60342c',shade='#392230',edge='#914934';
 at(x,y,k,()=>{
  const move=Math.floor(Math.sin(t*2.7)*.63+.5);
  for(const d of [-1,1]){box(ink,4*d-3,36,7,17);box('#342134',d*5-4,51,9,4);}
  const hairEnd=look.hair===0?22:look.hair===1?2:11;
  box(shade,-14,-13,28,13+hairEnd);box(hair,-13,-12,26,12+hairEnd);
  if(look.hair===1)oval(shade,8,-17,9,8);
  const hip=s===1||s===5?22:14;
  poly(ink,-15,14,15,14,hip+1,46,-hip-1,46);
  poly(wool,-14,13,14,13,hip,45,-hip,45);
  for(let d of [-1,1]){
   const u=d*16;
   box(ink,u-5,16,10,26);box(wool,u-4,15,8,24);
   box(skin,u-3,39,6,5);box('#321c3044',u-4,34,8,4);
  }
  box(wool,-14,12,28,13);box(shadow,-5,7,10,9);box(skin,-4,9,8,8);
  if(s===0||s===5){
   poly(paper,-8,12,0,15,8,12,0,30);
   for(const d of [-1,1])poly(s?'#672d48':'#434961',d*8,11,d*13,18,d*9,19,d*12,21,0,34);
   if(s===5){box(brass,-2,15,4,10);box(red,-2,17,4,3);star(brass,11,26,3);}
   for(let j=0;j<3;j++)box(brass,0,32+4*j,2,2);
  }else if(s===1){
   poly(skin,-11,12,0,15,11,12,0,23);
   for(let j=0;j<17;j++)box('#f96369',((j*7)%27)-13,22+j%8*3,1,1);
   box('#73172f',-16,30,32,3);
  }else if(s===2){
   for(let j=-4;j<=4;j++)for(let u=0;u<6;u++)line('#a06144',4*j,19+u*4,4*j+2,21+u*4,1);
   box('#fac785',-14,10,28,9);for(let i=-12;i<=12;i+=3)box('#ba7747',i,11,1,7);
   for(let i=-2;i<=2;i++)star(paper,i*7,25,4);
  }else if(s===3){
   for(let i=-4;i<=4;i++)for(let j=0;j<5;j++)star(i%2?clayColor:firColor,4*i,16+j*6,1.35);
   box('#b92f4d',0,15,1,29);box('#e3515d',6,21,7,7);
   for(const d of [-1,1])poly('#fff8e4',d*7,10,d*11,16,d*6,20,0,15);
  }else{
   for(let j=0;j<75;j++)box(j%2?'#8f634f':'#593945',j*7%38-19,18+j*11%24,2,3);
   for(let i=-4;i<=4;i++)oval('#ead5b1',i*4,19-Math.abs(i)*2,6,6);
  }
  if(look.jewel===0){line(brass,-6,14,0,20,.6);line(brass,0,20,6,14,.6);oval('#e02739',0,21,1.8,2.4);box(paper,0,20,1,1);}
  c.translate(0,-move);
  if(expression.laugh)c.rotate(Math.sin(t*15)*.055);
  oval(hair,0,-6,14,14);box(hair,-14,-9,28,11);
  for(const d of [-1,1])oval(shadow,d*11,-1,2,4);
  oval(skin,0,-3,11.8,14);box(shadow,9,-7,2,9);
  poly(hair,-13,-7,-9,-16,3,-19,10,-16,14,-9,9,-11,4,-14,-3,-9,-11,-6);
  for(let d of [-1,1]){
   const bottom=hairEnd;
   poly(hair,d*11,-10,d*14,-7,d*14,bottom-5,d*10,bottom,d*8,bottom-1,d*11,4);
   line(edge,d*12,-8,d*12,bottom-4,1);
   if(look.jewel===1){box(brass,10*d,3,1,5);star(paper,10*d,8,2);}
   const a=d*5;
   line('#824532',a-d*2.7,-5.7,a+d*.5,-6.45,.78);
   line('#824532',a+d*.5,-6.45,a+d*2.9,-5.6,.64);
   if(t%4.5<.16||expression.laugh)line(shade,a-2,-1,a+2,-1,1);
   else{
    const iris=a+(expression.eye||0);
    oval('#fff1db',a,-1.85,2.7,1.56);oval('#744026',iris,-1.9,1.58,1.56);
    oval('#372327',iris,-1.7,.95,1.15);oval('#fff9dc',iris-.52,-2.36,.41);
    line('#592a2a',a-2.2,-2.9,a+2.2,-2.9,.55);
    line(shade,a+1.9*d,-2.6,a+d*3.1,-3.35,.49);
   }
   if(look.jewel===2)ring(ink,a,-1,4.6,4,.9);
   oval('#e7786255',a+d*1.6,2.22,2.57,1.23);oval('#b97459',a,1.2,.26);oval('#b97459',a+d,1.5,.18);
  }
  line('#c27854',.05,-.8,-.85,1.72,.44);line('#b56d4e',-.85,1.72,.91,2.05,.51);
  const col=['#c62438','#d66b65','#902b44'][look.lip],open=expression.laugh||expression.talk&&Math.sin(t*21)>.1;
  const lift=expression.laugh?1.85:.55;
  poly(col,-3.95,5-lift,-1.3,4.7,0,4.91,1.3,4.7,3.95,5-lift,2.12,6.37,0,open?7.53:6.96,-2.12,6.37);
  poly(open?shade:'#8b2436',-3.8,5-lift,-1,5.55,1,5.55,3.8,5-lift,1.1,open?6.81:5.88,-1.1,open?6.81:5.88);
  if(expression.laugh)poly(paper,-3,4.34,0,5.4,3,4.34,1,6,-1,6);
  line('#ff9085',-.82,open?7:6.39,.75,open?7:6.39,.32);
  line(edge,2,-17,-10,-10,1.4);line('#a15b3c',0,-14,-9,-9,.49);
  if(!look.hair)for(const d of [-1,1]){
   line('#753627',12*d,-1,13*d,15,2.6);line('#7f3b2e',13*d,14,10*d,21,2.3);
   line('#a85e3e',12*d,1,12*d,12,.54);line('#af6c45',12*d,12,10*d,19,.49);
   line('#452732',10*d,10,8*d,16,.48);
  }
  if(s===4){box('#513941',-16,-20,32,11);oval('#806058',0,-19,15,6);box('#a57e64',-15,-16,30,5);star(brass,10,-14,3);}
 });
}
const clayColor='#b23d43';
function lens(c,x,y,k,t){
 const {at,box,line,oval,ring,glow}=brush(c);
 at(x,y,k,()=>{
  for(const d of [-1,1])line(ink,0,25,d*25,104,5);
  box(ink,-3,23,6,83);box('#3d445a',-39,-28,78,59);box(ink,-33,-24,67,48);
  box('#48546a',-23,-41,45,11);box(red,-19,-39,36,7);oval(blue,0,0,20);ring('#718d9e',0,0,20,20,2);oval(ink,0,0,15);
  oval('#5986ac',-6,-6,4);glow('#ff434473',0,-36,23+Math.sin(t*3)*6);
 });
}
export function tvMarker(c,t,open,ready){
 const {box,poly,line,oval,glow,text,at}=brush(c);
 at(410,3352,1,()=>{
  for(const d of [-1,1])line(navy,0,-107,d*17,-28,3);
  for(let j=0;j<6;j++)box('#ba4c4a',-2-j*2,-95+9*j,4+j*4,4);
  box(ink,-15,-76,30,10);box('#608bac',-13,-74,26,6);
  oval(open?red:'#42486b',0,-109,3);if(open)glow('#fd3839d0',0,-109,12+5*Math.sin(t*4));
  box(ink,-42,-51,84,54);box('#305060',-39,-48,78,48);box('#c4dbe8',-44,-53,88,5);
  for(let j=0;j<7;j++)box(open?[paper,brass,mint,'#42b870','#c574af',red,blue][j]:'#627995',-35+j*10,-45,10,11);
  box(ink,-34,-32,68,16);text('ЛЕВ ТВ',0,-20,12,open?paper:'#8495a7',mono);
  box(open?brass:ink,-12,-15,24,16);box(ink,0,-16,2,17);
  if(ready){oval(red,29,-7,4);glow('#f53742cc',29,-7,12);}
 });
}
export function motorcade(c,t){
 const {box,poly,at,oval,ring,text,line,glow,dust,sign}=brush(c);
 skyline(c,t);tower(c,575,349,.79,t);
 for(let i=0;i<6;i++)pine(c,38+i*63,321,1.4+i%3*.55);
 box('#b4c7d8',0,319,800,131);box('#4e5768',0,346,800,63);
 for(let i=0;i<8;i++)box('#dde0da',i*112,378,74,4);
 at(34,325,1,()=>{
  poly(ink,24,0,62,-60,116,-65,168,-114,353,-114,422,-61,475,-44,495,4);
  box(navy,31,-43,450,50);box('#65707d',37,-52,442,6);box(ink,39,0,439,8);
  for(let i=0;i<3;i++){box('#49667e',161+i*68,-105,61,42);line('#b9d1da80',170+68*i,-70,195+68*i,-101,5);}
  box('#b3b0ac',92,-30,369,3);
  for(const x of [100,390]){oval(ink,x,4,38);oval('#8d96a6',x,4,24);oval(navy,x,4,15);ring('#ced0d5',x,4,22,22,3);}
  box(brass,459,-37,28,12);glow('#ffcc6dad',480,-30,65);
  box(ink,203,-128,82,13);
  for(let d=0;d<2;d++){box(d?'#6999ef':red,207+d*37,-126,35,8);glow(d?'#579fffcb':'#ff343bc4',224+d*37,-124,43+33*Math.sin(t*8+d*3.14));}
  box(paper,218,-23,76,23);text('ТВ 029',256,-6,17,ink,mono);
 });
 at(679,370,5,()=>drawAnyaSprite(c,0,0,0,-1));
 at(543,363,6,()=>{drawPaperLionSprite(c,0,0,t*44);box(ink,-4,-4,8,4);box(red,-1,-4,2,3);box('#855334',3,-4,7,5);box(brass,4,-3,5,1);});
 sign('Б У М А Ж Н Ы Й   Л Е В   Т В',221,44,393,navy,brass);dust(t,107);
}
export const doors=['Гримёрка','Площадка','Текст','Съёмка','Монтаж'];
export const pos=[87,242,400,557,712];
export function foyer(c,t,h,ready,target){
 const {box,grad,poly,oval,line,text,at,glow,sign}=brush(c);
 box(grad(0,320,'#142336','#2c5361'),0,0,800,450);
 box('#112137',0,307,800,143);
 for(let i=0;i<11;i++){line('#405566',400+(i-5)*86,307,400+(i-5)*154,450,2);box('#344458',0,308+i*19,800,2);}
 for(let j=0;j<5;j++){
  const x=pos[j],active=j===target;
  box(ink,x-72,78,144,236);box(active?brass:'#658896',x-68,82,136,228);box(ink,x-63,86,126,220);
  box(grad(113,200,['#8b5747','#354b75','#53685d','#81314a','#213b56'][j],navy),x-59,127,118,173);
  text((ready[j]?'✓ ':'')+doors[j],x,112,19,active?brass:paper);
  if(j===0){
   box(ink,x-36,143,72,86);box('#a4b7c8',x-29,149,58,74);
   for(const d of [-35,35])for(let i=0;i<6;i++)oval(brass,x+d,150+i*14,4);
   box('#b7835e',x-49,223,98,12);
   for(let i=0;i<6;i++)box(i%2?red:paper,x-35+i*12,210,7,13);
  }else if(j===1)firTree(c,x,287,.46,t);
  else if(j===2){
   shelf(c,x-50,144,100,2);box(brass,x-49,243,98,10);box('#cee1dc',x-23,218,58,24);box(ink,x-20,228,52,10);
  }else if(j===3)lens(c,x,211,.79,t);
  else for(let i=0;i<6;i++){box(ink,x-54+i%2*54,143+Math.floor(i/2)*45,52,40);box(i%2?blue:'#b47154',x-50+i%2*54,147+Math.floor(i/2)*45,44,32);}
  if(active){glow('#facc665e',x,260,86);const y=260+5*Math.cos(t*3);poly(brass,x-14,y,x+14,y,x,y+14);}
 }
 sign('Б У М А Ж Н Ы Й   Л Е В   Т В',400,24,433,red);garland(c,t,2,0,818);
 for(let i=0;i<3;i++)reader(c,150+i*241,348,2.36,i,t*.48,i===1);
 for(let i=0;i<62;i++)line('#070f20',i*13,356+14*Math.sin(i*.27),i*13+13,356+14*Math.sin((i+1)*.27),4);
 lens(c,724,326,1.05,t);at(54,408,3.8,()=>drawPaperLionSprite(c,0,0,t*46));
 at(h.x,389,3.7,()=>drawAnyaSprite(c,0,0,h.walk?Math.floor(t*9)%4:0,h.dir));
 box(ink,112,417,576,31);text('←  СТРЕЛКИ    ·    ПРОБЕЛ    ·    ИЛИ НАЖМИ НА ДВЕРЬ',400,439,16,paper,mono);
}
export function makeup(c,t,look){
 const {box,grad,at,oval,glow,line,text,sign}=brush(c);
 box(grad(0,450,'#55253b','#98504a','#442636'),0,0,800,450);
 for(let i=0;i<18;i++)box('#4a183150',i*51,0,16,450);
 box(ink,241,16,318,419);box('#c08861',246,20,308,408);box(grad(40,378,'#45586a','#7f898f'),266,41,268,365);
 for(const u of [256,544])for(let i=0;i<11;i++){oval(paper,u,39+i*37,7);glow('#ffb344a9',u,39+i*37,20);}
 for(let i=0;i<7;i++)for(const y of [31,417])oval(paper,285+38*i,y,7);
 anya(c,400,158,4.14,t,look);
 sign('ГРИМЁРНАЯ',119,42,183,navy,brass);
 box(brass,31,116,172,5);
 for(let i=0;i<6;i++){
  const u=42+i*27,v=145+i%2*13;
  line(ink,u,120,u,v,3);box(['#363e5a',red,brass,paper,'#906d51','#763448'][i],u-13,v,28,133-i%3*17);
  box('#fff6de44',u-8,v,6,118-i%3*17);
 }
 box('#a2674f',13,317,213,94);box('#db9660',13,317,213,12);
 for(let i=0;i<6;i++){
  box(i%2?red:navy,38+i*29,296,16,21);
  box(brass,42+i*29,288,9,10);box(i%2?paper:'#ff6167',42+i*29,279,9,11);
 }
 box(ink,586,53,187,209);box('#f2c399',592,59,175,197);
 text('В ЭФИРЕ',679,95,25,ink,mono);text('31 ДЕКАБРЯ',679,127,19,ink);text('23:59',679,181,43,red,mono);text('АНЯ  /  2027',679,223,18,ink);
 box('#663441',587,343,186,61);at(675,338,6,()=>drawPaperLionSprite(c,0,0,t*44));
 sign(clothes[look.suit],682,374,223,navy,brass,17);
}
export function newsroom(c,t,part,scores){
 const {box,grad,at,oval,poly,line,glow,text,sign}=brush(c);
 box(grad(0,450,'#203349','#416a6a'),0,0,800,450);
 shelf(c,32,28,224,5);shelf(c,540,28,227,5);
 box('#754238',0,225,800,225);for(let i=0;i<9;i++)box('#502c37',0,229+i*27,800,2);
 for(let j=0;j<3;j++){box(ink,19+j*19,111+j*11,184,231);box('#dbac80',23+j*19,115+j*11,177,223);}
 text('ТОН РЕЧИ',146,176,19,ink,mono);
 scores.forEach(([s,v],j)=>{text(s,146,209+j*46,14,ink,serif);box('#764549',73,217+j*46,146,11);box([blue,firColor,red][j],73,217+j*46,v*1.46,11);});
 box(ink,279,22,244,279);box('#f8dfaf',287,27,228,267);
 text('ОБРАЩЕНИЕ',401,59,23,ink,mono);
 for(let i=0;i<8;i++){
  const y=70+i*25;
  if(part===i)box('#e48c65',300,y,201,22);
  text(i+1,315,y+17,15,ink);
  for(let j=0;j<2;j++)box('#764549',337,y+5+j*8,129-(j*21+i*13)%51,4);
 }
 box(ink,258,283,284,119);box(firColor,262,288,276,106);box('#83afa0',271,292,258,15);
 for(let j=0;j<4;j++)for(let i=0;i<12;i++){
  const x=282+i*20+j%2*8,y=317+j*18;oval(ink,x,y,8);oval(i===Math.floor(t*9)%12&&j===1?red:paper,x,y,6);
 }
 at(673,291,7,()=>drawPaperLionSprite(c,0,0,t*45));
 box(ink,590,339,182,45);text('РЕДАКТОР',681,369,23,brass,mono);glow('#fbd59777',638,167,122);
}
function glitch(c,t,frame,cutDog){
 const {box,oval,line,poly,at,sign,text}=brush(c);
 const {ev,ratio}=frame;
 if(!ev||ratio<.08||ratio>.92)return;
 const x=Math.sin((ratio-.08)*Math.PI/.84);
 switch(ev.kind){
  case 0:
   if(!cutDog)corgi(c,-95+267*x,363,t*47,ratio<.5?1:-1,'run',3.65);
   break;
  case 1:
   at(623+Math.sin(t*5)*17,271+x*35,5,()=>drawPaperLionSprite(c,0,0,t*44));
   for(let j=0;j<2;j++)for(let i=0;i<30;i++)line(ink,544+i*9,302+j*14+Math.sin(i*.44+t)*23,553+i*9,302+j*14+Math.sin((i+1)*.44+t)*23,6);
   break;
  case 2:
   at(75,514-177*x,4.2,()=>drawNikitaSprite(c,0,0,0,1));
   box('#121223',45,279+177*(1-x),94,22);text('ЦЕНЗУРА',92,295+177*(1-x),16,paper,mono);break;
  case 3:
   at(806,376,1,()=>{c.rotate(-x*.93);firTree(c,0,0,1.12,t);});break;
  case 4:sign('ГОРОШЕК · 1 БАНКА',169,239,274,red,paper,19);break;
  case 5:
   reader(c,883-x*226,351,4.8,4,t);
   box(paper,837-x*226,280,42,47);oval('#74472d',858-x*226,280,21,6);
   break;
  case 6:
   at(1140-1620*ratio,317,1,()=>{
    box('#e46e2e',-84,-74,184,71);box(brass,-4,-112,96,55);box(blue,3,-102,80,40);
    for(let d of [-1,1]){oval(ink,d*47,0,29);oval('#adb7b9',d*47,0,14);}
    poly('#dd6033',-75,0,-107,-43,-144,14,-113,23);box(paper,20,-119,32,8);
   });break;
  case 7:
   sign('ДР-Р-Р-Р!',639,139+Math.sin(t*26)*6,161,red);
   for(let j=0;j<12;j++)box('#dfd1bd',575+j*13,(j*17+t*180)%315,6,7);
 }
}
export function picture(c,t,look,frame={},edit={}){
 const {box,oval,at,line,text,sign,star,glow}=brush(c);
 const ev=edit.hidden?.includes(frame.i)||edit.hideDog&&frame.ev?.kind===0?null:frame.ev,p=(frame.ratio||0)*(ev?.span||1);
 const action=ev&&p>.12&&p<(ev.fix??.91);
 const laugh=action&&[0,2,4].includes(ev.kind);
 const eye=action&&[1,3,5].includes(ev.kind)?(ev.kind===3?1:-1):0;
 location(c,t,look.set,edit.hideDog);
 if(ev?.kind===6)glitch(c,t,frame,false);
 anya(c,396,174,6.45,t,look,{talk:frame.talk??!!ev,laugh,eye});
 box('#2c1b2c',0,365,800,85);box('#ac7551',0,365,800,10);
 for(let d of [-1,1]){line(ink,396+d*118,381,396+d*69,294,6);oval(ink,396+d*68,291,12,17);}
 if(ev&&ev.kind!==6)glitch(c,t,frame,edit.hideDog);
 if(ev&&p>.1&&p<.94&&ev.kind===4&&action&&frame.shooting)sign('КАРТОФЕЛЬ · 3 ШТ.',400,348,335,red);
 const theme=edit.style??0;
 if(theme===1){
  for(let y=0;y<450;y+=5)box('#fff1cd1a',0,y,800,1);
  text('SP  ▶   31.12.26',137,49,21,paper,mono);
 }else{
  sign(theme===0?'БЛ  1':'ЛЕВ ТВ',77,20,104,theme===0?red:firColor,paper);
 }
 if(edit.titles!==false&&!frame.shooting){
  const u=[navy,'#633847',firColor][theme];
  box(u,0,375,800,75);box(brass,0,375,800,3);
  const caption=edit.title||'АНЯ';text(caption,34,409,Math.min(23,Math.floor(599/caption.length)),paper,serif,'left');
  text(theme===1?'ДОМАШНИЙ АРХИВ':'НОВОГОДНЕЕ ОБРАЩЕНИЕ',34,435,16,brass,mono,'left');
  text('2027',720,424,32,paper,mono);
 }else if(!frame.shooting)sign('23:59',731,20,97,navy);
 if(frame.shooting){
  for(const x of [22,778])for(const y of [18,430]){box(paper,x,y,x>400?-32:32,3);box(paper,x,y,3,y>200?-30:30);}
  sign('● REC',716,30,91,'#b52e35');
  if(ev){sign(action?cues[ev.kind][0]:ev.fix!=null?'СНЯТО ✓':'КАМЕРА 01',400,24,319,navy,action?brass:mint);}
  text('КАДР   '+String(frame.i+1).padStart(2,'0')+' / 08',135,408,20,paper,mono);
  for(let i=0;i<18;i++)box(i>14?red:i>10?brass:mint,565+i*10,412,7,-(frame.talk?Math.floor(7+Math.sin(.9*i+t*9)*6+i*.6):4));
 }
}
export function control(c,t,take,voice=-1){
 const {at,box,line,text,grad,glow,sign,oval}=brush(c);
 box(grad(0,450,'#12162c','#2e3449','#111829'),0,0,800,450);
 box(ink,139,14,524,301);box('#71869b',145,19,512,291);
 at(153,24,.62,()=>{
  c.beginPath();c.rect(0,0,800,450);c.clip();picture(c,t,take.look,{talk:voice>.05},take.edit);
 });
 for(let d of [16,678]){
  box(ink,d,34,106,261);
  for(let i=0;i<2;i++){
   oval('#35394f',d+53,97+i*123,44);oval('#e89d52',d+53,97+i*123,36);oval(navy,d+53,97+i*123,20);
   oval('#45445a',d+53,97+i*123,15+voice*4);
  }
  box(mint,d+15,275,8,6);
 }
 box('#394255',0,318,800,132);
 for(let i=0;i<22;i++){
  const x=18+18*i;box(ink,x,334,6,97);box(i%4?paper:red,x-4,350+33*Math.sin(i*3.5)+24,14,19);
 }
 box(ink,441,331,337,104);box('#1b3039',446,336,327,94);
 if(voice>=0){
  for(let j=0;j<40;j++){const h=2+voice*40*Math.abs(Math.sin(j*1.35+t*19));box(j>31?brass:mint,453+j*8,382-h,5,h*2);}
  sign('● МИКРОФОН',401,35,194,red);
 }else{
  sign('КАССЕТА  '+String(take.n).padStart(2,'0'),608,347,247,navy,brass);
  text(take.voice?'ГОЛОС  +  ВИДЕО':'ВИДЕОДОРОЖКА',608,407,20,mint,mono);
 }
}
export function tapeArt(c,t,take){
 const {box,poly,text,at,oval,grad,star,line,sign}=brush(c);
 box(grad(0,450,'#16152d','#48203a','#8a453b'),0,0,800,450);
 for(let i=0;i<70;i++)star(brass,i*245.31%800,i*89%450,2+Math.sin(t*2+i)*1.5);
 at(400,220,1,()=>{
  c.rotate(-.045);
  box('#0e0e2166',-258,-139,560,322);box(ink,-280,-161,560,322);box('#263142',-271,-151,542,299);
  for(let j=0;j<37;j++)box('#14182c',-259+j*14,94,6,40);
  box(ink,-250,-126,500,204);box(paper,-239,-116,478,184);
  for(const d of [-1,1]){
   const x=d*175;oval(ink,x,-29,52);oval('#65707d',x,-29,36);oval(ink,x,-29,19);
   for(let j=0;j<6;j++){const a=j*Math.PI/3+t*.68;oval(paper,x+Math.cos(a)*25,-29+Math.sin(a)*25,5);}
  }
  box(red,-105,-82,210,35);text('АНЯ  /  2027',0,-56,23,paper,mono);
  text('Дубль №'+take.n,0,-12,24,ink);text('31 ДЕК  ·  23:59',0,25,20,ink,mono);
  box(ink,-128,93,256,43);text('Б У М А Ж Н Ы Й  Л Е В   Т В',0,120,14,brass,mono);
 });
 sign('ЭФИР УТВЕРЖДЁН',400,395,248,firColor,mint);
}
export function livingRoom(c,t,part,look,edit){
 const {box,grad,oval,line,poly,at,text,star,sign,glow,dust}=brush(c);
 box(grad(0,450,'#192239','#673744'),0,0,800,450);
 box(ink,44,28,234,232);
 c.save();c.beginPath();c.rect(51,35,220,218);c.clip();at(51,35,.58,()=>{skyline(c,t);dust(t);});c.restore();
 box('#814b44',153,30,9,228);box('#814b44',44,115,234,7);
 box('#482739',0,306,800,144);
 if(part==='fireworks'){
  skyline(c,t);
  for(let i=0;i<6;i++){
   const k=((t*.52+i*.33)%1),x=87+i*127,y=70+i*59%178;
   for(let j=0;j<37;j++){
    const a=j*6.28/37,r=Math.sqrt(k)*(61+j%5*11),u=x+r*Math.cos(a),v=y+r*Math.sin(a)+49*k*k;
    c.globalAlpha=1-k*k;line([brass,red,mint,paper][i%4],u,v,u+Math.cos(a)*9,v+Math.sin(a)*9,3);
   }
   c.globalAlpha=1;
  }
  text('С НОВЫМ ГОДОМ!',400,197,47,paper);text('2 0 2 7',400,266,52,brass,mono);
  for(let j=0;j<15;j++)reader(c,41+j*52,434,2.38+(j%3)*.51,j,t*1.2);
  return;
 }
 firTree(c,686,332,.96,t);
 box(ink,257,73,340,207);box('#624657',267,81,320,191);
 if(part==='intro'){
  glow('#ffd57f79',425,177,260);
  box(navy,277,90,300,171);text('Б У М А Ж Н Ы Й  Л Е В   Т В',427,125,16,brass,mono);
  text('23:59',427,200,64,paper,mono);text('31 ДЕКАБРЯ',427,237,19,mint,mono);
 }else at(277,90,.375,()=>picture(c,t,look,{talk:true},edit));
 box('#a26143',236,284,386,28);box('#763542',261,312,346,45);
 for(let j=0;j<3;j++)reader(c,76+j*74,368,3.8+j%2*.6,j,t*.32);
 at(652,378,4.7,()=>drawNikitaSprite(c,0,0,0,-1));
 corgi(c,466,402,t*42,-1,'sit',2.4);at(535,385,3,()=>drawPaperLionSprite(c,0,0,t*44));
 oval('#8d5351',252,421,179,51);oval('#f6d5aa',252,410,171,45);
 for(let i=0;i<5;i++){oval(paper,146+i*55,408,26,13);oval(i%2?'#789053':'#e2923a',146+i*55,407,19,8);}
 garland(c,t,0,6,827);
}

// A glimpse of the audience before the camera settles on a single television.
export function cityViewers(c,t,age){
 const {at,box,line,text,grad,glow,sign,oval,dust}=brush(c);
 if(age>=4.5){livingRoom(c,t,'intro');return;}
 skyline(c,t);
 const u=clampPan(age/2.5);
 box(grad(0,450,'#20284166','#12183388'),0,0,800,450);
 for(let i=0;i<5;i++){
  const x=i*164-10,y=[135,80,54,104,144][i];
  box(ink,x,y,157,445-y);
  box(['#29304b','#6d3942','#38445b','#295055','#663e51'][i],x+4,y+6,149,435-y);
  box('#d7e5ed',x-2,y,162,9);
  box('#748299',x+18,y-18,33,18);box(paper,x+15,y-20,40,4);
  for(let j=0;j<3;j++){
   const h=y+26+102*j,lit=i===2||u>(i*31+j*19)%53/56;
   box(ink,x+12,h,134,85);box(lit?'#f5ba7b':'#253451',x+18,h+5,122,73);
   if(lit){
    box('#95573c',x+18,h+64,122,14);box(ink,x+62,h+20,51,40);box('#80ced7',x+66,h+23,43,33);
    text('ТВ',x+87,h+44,14,ink,mono);glow('#9bf1f569',x+84,h+44,41);
    reader(c,x+42,h+73,1.93,(i+j)%5,t*.12);reader(c,x+119,h+73,1.42,j+2,t*.21,i===2);
   }
   box('#f5e1ce',x+8,h+82,142,6);box(ink,x+12,h+14,134,4);
  }
  pine(c,x+16,458,1+i%3*.55);
 }
 dust(t,86);sign('31 ДЕКАБРЯ    /    23:59',400,18,318,red,paper,19);
 if(age>2.65){
  c.save();c.globalAlpha=clampPan((age-2.65)/1.85);livingRoom(c,t,'intro');c.restore();
 }
}
function clampPan(n){const k=Math.max(0,Math.min(1,n));return k*k*(3-2*k);}
