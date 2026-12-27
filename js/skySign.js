import {pen,ivory} from './magicArt.js?v=95';
export function sign(c,points,x,y,w,h,t,complete=false){
  const {line,star,glow}=pen(c);
  const pts=points.map(([a,b])=>[x+a*w,y+b*h]);
  pts.forEach(([a,b],j)=>{
    if(j)line('#ffe7a4d9',...pts[j-1],a,b,complete?1:2);
    glow('#ffc587ad',a,b,complete?6:15);
    star(ivory,a,b,(complete?2.7:6)+Math.sin(t*2+j)*.9);
  });
}
