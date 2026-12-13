import {isNight} from './night.js?v=54';
// The same little folded lion on the map, in the pocket and in the snow.
const ink='#201a31', gold='#ffcf71', ivory='#fff3d3', ginger='#de7839', mint='#87d8c3';
const palette={x:ink,a:gold,b:ginger,w:ivory,r:'#da5753',t:mint,g:'#417969',s:'#86a4cc',p:'#f69ab7'};
const pictures={
  envelope:['            ',' xxxxxxxxxx ',' xwwwwwwwwx ',' xbwwwwwwbx ',' xwbbwwbbwx ',' xwwwrrwwwx ',' xwwbrrbwwx ',' xwbwwwwbwx ',' xwwwwwwwwx ',' xxxxxxxxxx '],
  mitten:['    xxxx    ','   xppprx   ','   xrwrpx   ','xx xwrwrx   ','xpxxrwrrx   ',' xrrrrrrx   ','  xrrrrrx   ','   xttttx   ','   xggggx   ','    xxxx    '],
  tram:['    xxxx    ','     xx     ',' xxxxxxxxxx ',' xrrrrrrrrx ',' xwssxwsswx ',' xsssxssssx ',' xrrrrrrrrx ',' xwaaaaaawx ',' xxxxxxxxxx ','  xx    xx  '],
  bell:['     xx     ','    xaax    ','   xaawbx   ','   xawbbx   ','   xawbbx   ','  xaabbbbx  ',' xaaabbbbbx ',' xxxxxxxxxx ','    xbbx    ','     xx     '],
  bird:['       xxx  ','      xwwxx ','     xwxwwb ','    xwwwwx  ','xx xsswwwx  ','xsxsssswwx  ',' xssggwwx   ','  xxxxxxx   ','    b  b    ','   bb bb    '],
  star:['     xx     ','    xaax    ','    xaax    ','xxxxawaxxxx ',' xawwwaaax  ','  xaaaaax   ','   xaaax    ','  xaaxaax   ','  xax xax   ','  xx   xx   '],
  ball:['    xxxx    ','  xxwwwwxx  ',' xwwwwwwwsx ',' xwwwwwwssx ','xwwwwwwwsssx','xwwwwwwssstx',' xwwwwssstx ',' xwwssssttx ','  xxssttxx  ','    xxxx    '],
  cookie:['   xxxxxx   ','  xaaaaaax  ',' xabawaaaax ',' xaaaaaabax ','xaawaaawaaax','xaababaaaaax',' xaaaaaabax ',' xaabaaaabx ','  xxaabbxx  ','    xxxx    '],
  heart:['            ','  xxx  xxx  ',' xpppxhpppx ','xpwwpppppppx','xpppppppprrx',' xpppppprrx ','  xpppprrx  ','   xpprrx   ','    xrrx    ','     xx     '],
  book:['   xxxxxxxx ','  xgttttttx ','  xgtggggtx ','  xgtaaaatx ','  xgttttttx ','  xgttttttx ','  xgttttttx ','  xxxxxxxx  ','  xwwwwwwwx ','   xxxxxxxx '],
  key:['  xxxx      ',' xaawax     ',' xax ax     ',' xaaabx     ','  xxxaax    ','     xaax   ','      xaaxx ','       xaax ','        xabx','         xx '],
  scarf:['  xxxx xxxx ','  xrrrxrrrx ','  xwrrrwrrx ','  xrrrrrrrx ','   xxxrrxx  ','     xrrx   ','     xwwx   ','     xrrx   ','     xrrx   ','     r  r   '],
};
export function stamp(c,type,x,y,scale=1){
  pictures[type].forEach((row,j)=>[...row].forEach((p,i)=>{
    if(!palette[p])return;
    c.fillStyle=palette[p];
    c.fillRect(Math.round(x+(i-6)*scale),Math.round(y+(j-5)*scale),scale,scale);
  }));
}
function box(c){return (color,x,y,w,h)=>{c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),w,h);};}
function glow(c,x,y,size,color){
  const g=c.createRadialGradient(x,y,0,x,y,size);
  g.addColorStop(0,color);g.addColorStop(1,'transparent');
  box(c)(g,x-size,y-size,size*2,size*2);
}
function lion(c,x,y,t,pose,scarf){
  c.save();c.translate(Math.round(x),Math.round(y));
  const r=box(c),nap=pose==='sleep',joy=['pet','fetch','won'].includes(pose);
  const closed=nap||joy||(t%4<.16),bob=nap?1:Math.round(Math.sin(t*3));
  r('#33314d55',-23,-2,49,5);
  for(let i=0;i<15;i++)r('#f09d46',12+i,-4-i*.64+Math.sin(t*5+i*.22)*i*.25,3,3);
  r(ginger,26,-16+Math.sin(t*5+3)*4,6,6);
  r('#dfb773',-12,-19,25,18);r(ivory,-9,-18,18,16);
  for(const s of [-1,1]){
    r('#e5b977',s*9-5,-6,10,7);r(ivory,s*9-4,-6,9,5);
  }
  c.translate(0,bob+(nap?9:0));
  for(let j=0;j<34;j++){
    const d=Math.min(8,j,33-j),w=14+d;
    r('#a64e32',-w,-45+j,w*2,1);
    r(j<17?gold:ginger,-w+1,-45+j,w*2-2,1);
    r(j<16?'#ffb74d':'#ed9140',-w+1,-45+j,Math.max(1,12-d),1);
    r('#d27631',w-5,-45+j,4,1);
  }
  for(const s of [-1,1]){
    r('#b65129',s*15-5,-46,10,10);
    r(gold,s*15-4,-45,8,7);r('#e48548',s*15-2,-43,4,4);
  }
  r('#f7d299',-15,-35,30,18);r(ivory,-14,-36,28,18);
  r('#fff9dc',-11,-38,22,6);
  for(const s of [-1,1]){
    const ex=s*8;
    if(closed){r(ink,ex-3,-28,6,2);r(ink,ex-2,-29,4,1);}
    else { r(ink,ex-2,-32,4,6);r('#ffffff',ex-1,-31,2,2); }
    r('#f6af81',ex-3,-25,6,2);
  }
  r('#ac5536',-3,-27,6,3);r(ink,-1,-24,2,3);
  r(ink,-4,-22,8,1);
  if(pose==='eat')r('#c6544e',-2,-21,4,2);
  if(isNight()&&!nap){
    r(ink,-14,-50,28,8);r('#544966',-12,-49,19,2);r(ink,-17,-44,34,4);
    r(gold,-2,-49,4,4);r('#fff8d8',-1,-48,2,2);
    r(ink,-14,-33,28,2);
    for(const x of [-13,3]){
      r(ink,x,-32,10,7);r('#655b81',x+2,-32,5,2);r(ivory,x+2,-31,2,2);
    }
    r(ink,-12,-12,24,7);r('#594766',-9,-11,2,5);
    for(const x of [-5,0,5])r(gold,x,-10,2,2);
  }
  if(scarf){
    r('#94344a',-14,-15,28,5);r('#d64a50',-14,-15,28,3);
    r('#ad2e46',7,-11,6,nap?4:10);r(gold,7,-10,6,2);
  }
  c.restore();
}
export function paintPocket(c,t,pose,scarf,prop,elapsed,outdoors){
  const r=box(c);
  const sky=c.createLinearGradient(0,0,0,93);
  sky.addColorStop(0,'#111937');sky.addColorStop(1,'#686693');r(sky,0,0,300,116);
  glow(c,224,29,39,'#ffecb666');
  for(let i=-11;i<=11;i++){
    const w=Math.round(Math.sqrt(121-i*i));r(ivory,224-w,29+i,2*w,1);
  }
  for(let j=0;j<26;j++){
    const x=j*12,y=54+(j*13)%18;
    r('#222c4e',x,y,11,45);r('#adafce',x,y,11,2);
    for(let i=0;i<8;i++)if((i+j)%3)r(gold,x+2+i%2*4,y+4+Math.floor(i/2)*5,2,2);
  }
  for(let i=0;i<85;i++)r('#f7f6ff',(i*39+t*4)%300,(i*71+t*(9+i%4))%100,1,1);
  for(const x of [0,286,68,227])r('#31273b',x,0,x===0?14:7,99);
  r('#423142',0,0,300,6);
  for(let x=0;x<300;x++){
    const y=6+14*Math.abs(Math.sin(x/48));r(ink,x,y,1,1);
    if(x%15===0){r(x%30?gold:mint,x,y+1,3,4);glow(c,x,y,9,'#ffbb5c88');}
  }
  r('#965643',0,90,300,26);r('#de9465',0,90,300,4);
  for(let i=0;i<13;i++)r('#774031',i*25,95,2,24);
  for(let i=0;i<5;i++){
    r([mint,'#cb5555',gold,'#f1ab82',ivory][i],18+i*8,58+i%3*4,7,34-i%3*4);
    r(ink,19+i*8,73,5,1);
  }
  r('#51263d',82,91,127,15);r('#9e3548',87,88,117,15);
  for(let i=0;i<12;i++)r('#de6355',90+i*10,88,4,14);
  r('#f9ad69',87,97,117,2);
  r('#fff3c9',250,67,22,26);r('#d2704a',250,77,22,6);
  for(let j=0;j<5;j++)r('#fff5eb8a',260+Math.sin(j+t*2)*3,64-(t*7+j*6)%27,3,4);
  if(outdoors)street(c,t,prop);
  let x=146;
  if(pose==='fetch')x+=Math.sin(Math.min(1,elapsed/1.6)*Math.PI)*58;
  lion(c,x,92-(pose==='fetch'?Math.abs(Math.sin(elapsed*8))*9:0),t,pose,scarf);
  if(pose==='sleep'){
    for(let i=0;i<3;i++){const y=53-i*9+Math.sin(t*2+i)*2;r(ivory,172+i*8,y,6,1);r(ivory,172+i*8,y+5,6,1);for(let j=0;j<4;j++)r(ivory,176+i*8-j,y+j+1,1,1);}
  } else if(pose==='pet'||pose==='won'){
    for(let i=-1;i<=1;i++)stamp(c,'heart',145+i*15,30+Math.abs(i)*7+Math.sin(t*4+i)*3);
  }
  if(prop){
    const fetch=pose==='fetch';
    stamp(c,prop,fetch?x+22:pose==='eat'?155:204,fetch?75-Math.abs(Math.sin(elapsed*5))*24:pose==='eat'?75:65,fetch||pose==='eat'?1:2);
  }
}
export function mapPet(c,lion,t,draw,mode,scarf,carry){
  const x=Math.round(lion.x),y=Math.round(lion.y),r=box(c);
  const hop=mode==='bounce'?Math.abs(Math.sin(t*.14))*6:0;
  c.save();c.translate(x,Math.round(y-hop));
  if(mode==='roll')c.rotate((t%60)*Math.PI/30);
  draw(c,0,0,t);
  if(mode==='sleep'){
    r(ivory,-3,-7,6,2);r(ink,-3,-6,2,1);r(ink,1,-6,2,1);
    c.font='bold 8px monospace';c.fillStyle=ink;c.fillText('zz',8,-11);
  }
  if(scarf){r('#a93643',-5,-3,10,2);r('#d84643',3,-2,2,3);r(gold,3,-1,2,1);}
  if(carry)stamp(c,carry,0,-18);
  c.restore();
}

function street(c,t,prop){
  const r=box(c);
  const shaded=prop==='key'||prop==='bell';
  r(shaded?'#243457':'#859bc6',0,77,300,40);
  if(shaded) for(let j=0;j<68;j++)r(j%6?'#466193':gold,(j*37+t*9)%300,80+j%13,6,1);
  r('#d4e4ff',0,92,300,24);
  for(let i=0;i<38;i++)r('#f5faff',i*9,88+Math.sin(i*.45)*4,10,8);
  for(let j=0;j<16;j++)r('#b9c9e6',j*21,99+j%4*3,13,2);
  if(prop==='tram'){
    r(ink,0,24,300,1);r('#536187',0,86,300,3);
    const x=300-t*34%445;
    r('#28223c',x+3,80,123,7);r('#b84244',x,43,130,38);
    r(ivory,x-1,39,132,5);r(gold,x,71,130,3);
    for(let i=0;i<9;i++){
      r(ink,x+4+i*14,48,11,19);r(gold,x+5+i*14,49,9,15);
      r('#a76047',x+5+i*14,54,9,1);
    }
    for(let i=0;i<16;i++)r(ink,x+60+i,39-i,2,2);
  }else if(prop==='key'){
    r(ivory,64,37,18,42);r('#c34a3c',64,46,18,8);r('#c34a3c',64,63,18,8);
    r(ink,61,29,24,11);r(gold,65,31,16,6);
    r('#91323d',63,26,20,4);glow(c,73,34,32,'#ffec99b0');
    c.save();c.fillStyle='#ffdc8c38';c.beginPath();c.moveTo(73,34);c.lineTo(220,28+Math.sin(t)*21);c.lineTo(220,60+Math.sin(t)*21);c.fill();c.restore();
  }else if(prop==='book'){
    r('#533347',42,31,62,60);r(ivory,39,28,68,6);
    for(let i=0;i<3;i++)for(let j=0;j<8;j++){
      const h=10+(i*3+j)%7;
      r([mint,ginger,gold,'#b85453'][j%4],46+j*7,52+i*18-h,6,h);
      r('#f3e5a7',46+j*7,48+i*18,6,1);
    }
  }else if(prop==='envelope'){
    r(ink,65,59,6,34);r('#b33649',42,42,50,33);r(ivory,39,39,56,6);
    r(ink,51,49,32,4);stamp(c,'envelope',67,65);
  }else if(prop==='bell'||prop==='star'){
    for(let i=0;i<6;i++)stamp(c,prop,26+46*i,32+Math.sin(i+t)*5,1);
  }else{
    for(const x of [30,92])r(ink,x,67,4,25);
    for(let i=0;i<3;i++)r('#994e38',22,63+7*i,82,5);
    r(ivory,22,60,82,4);stamp(c,prop,64,49,2);
  }
  for(const x of [14,273]){
    r(ink,x,32,3,68);r(ink,x-6,26,15,20);r(gold,x-4,28,11,15);
    r(ivory,x-7,24,17,4);glow(c,x,34,26,'#ffce87aa');
  }
  for(let i=0;i<45;i++)r('#ffffff',(i*57+t*4)%300,(i*45+t*9)%106,1,1);
}
