import {score,symbols} from './tables.js?v=72';

export function newRound(){
  const groups=[[1,4,7,9,10,14],[2,3,6,8,11,16],[1,3,5,9,13,15],[2,4,7,8,12,17],[1,2,6,10,13,18]];
  return {hands:0,high:0,bets:[],spins:0,seen:[],cards:groups[Math.floor(Math.random()*groups.length)],chosen:[],solved:false};
}
export function record(f,id,hand,kind,reels){
  if(f.played.includes(id))return;
  const q=f.quest;
  let done=false;
  if(id==='blackjack'){
    q.hands++;
    const n=score(hand.anya);
    if(n>=17&&n<=21)q.high++;
    done=q.high>=2||q.hands>=5;
  }else if(id==='wheel'){
    const type=Math.floor(kind/2);
    if(!q.bets.includes(type))q.bets.push(type);
    done=q.bets.length===3;
  }else if(id==='slots'){
    q.spins++;
    q.seen=[...new Set([...q.seen,...reels])];
    done=(q.spins>=3&&q.seen.length>=5)||q.spins>=5;
  }
  if(done)f.played.push(id);
}
export function progress(f,id){
  const q=f.quest;
  if(f.played.includes(id))return '✓ Отметка получена';
  if(id==='blackjack')return 'Набери 17–21 дважды · '+q.high+'/2. Либо закончи 5 раздач · '+q.hands+'/5.';
  if(id==='wheel')return 'Остались ставки на '+['цвет','чётность','число'].filter((_,i)=>!q.bets.includes(i)).join(', ')+'. Выигрывать не обязательно.';
  if(id==='slots')return 'Собери 5 символов за 3–5 вращений. На пятом отметка гарантирована. '+
    'Вращения '+q.spins+'/5 · Коллекция '+Math.min(q.seen.length,5)+'/5'+(q.seen.length?' · '+q.seen.map(n=>symbols[n]).join(', '):'');
  return '';
}
export const total=q=>q.chosen.reduce((sum,n)=>sum+n,0);
