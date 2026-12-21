export const wheel=[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26];
export const red=n=>wheel.indexOf(n)%2===1;
export const bets=['Красное','Чёрное','Чётное','Нечётное','Число'];
export function roulette(n,type,pick){
  if(type===4)return n===pick?35:-1;
  return n!==0&&[red(n),!red(n),n%2===0,n%2===1][type]?1:-1;
}
export function score(cards){
  let aces=0,total=0;
  for(const id of cards){
    const rank=id%13;
    if(!rank)aces++;
    total+=rank===0?11:Math.min(rank+1,10);
  }
  while(total>21&&aces>0){total-=10;aces--;}
  return total;
}
export function deal(bet){
  const deck=Array.from({length:52},(_,j)=>j);
  for(let j=51;j>0;j--){
    const k=Math.floor(Math.random()*(j+1));
    [deck[j],deck[k]]=[deck[k],deck[j]];
  }
  return {deck,bet,anya:deck.splice(0,2),lion:deck.splice(0,2)};
}
export function showdown(hand){
  const {anya,lion,deck,bet}=hand;
  const a=score(anya);
  if(a>21)return -bet;
  if(a===21&&anya.length===2)return score(lion)===21?0:Math.ceil(1.5*bet);
  if(lion.length===2&&score(lion)===21)return -bet;
  while(score(lion)<17)lion.push(deck.pop());
  const b=score(lion);
  return b>21||a>b?bet:a===b?0:-bet;
}
export const symbols=['Лев','Сильва','Кружка','Гитара','Гася','Шапка','Банан','Рубин'];
export function reels(){
  return Array.from({length:3},()=>Math.floor(Math.random()*symbols.length));
}
export function prize(a){
  const n=new Set(a).size;
  return n===1?(a[0]===1?21:8):n===2?1:-1;
}
