export const cats=['Салат','Горячее','Закуска','Сладкое','Напитки'];
export const names=['Оливье','Шуба','Крабовый','Мимоза','Курица с картошкой','Мясо по-французски','Пельмени','Икра на багете','Шпроты','Сырная тарелка','Тарталетки','Наполеон','Медовик','Конфеты','Мандарины','Шампанское','Пиво','Лимонад','Морс','Пицца'];
export const groups=[[0,1,2,3],[4,5,6,19],[7,8,9,10],[11,12,13,14],[15,16,17,18]];
export const storage=['Холодильник','Морозилка','На стол','Шкаф','Балкон'];
// Price per pack for two, storage, appearance.
export const goods=[
 ['Картошка',49,3,'#e1aa56'],['Морковь',33,0,'#ef6a25'],['Яйца',69,0,'#fff2dc'],['Огурцы',78,0,'#74a24e'],['Горошек',95,3,'#74b960'],['Докторская',165,0,'#ed9588'],['Майонез',82,0,'#fff3be'],
 ['Сельдь',179,0,'#9dacbc'],['Свёкла',59,0,'#a32655'],['Лук',21,3,'#f3c574'],['Кукуруза',92,3,'#ffd44a'],['Крабовые палочки',134,1,'#e1554e'],['Сайра',157,3,'#99b6bb'],
 ['Курица',245,1,'#eeaa7e'],['Специи',44,3,'#ac3930'],['Мясо',319,1,'#ae4939'],['Сыр',193,0,'#f7bd4c'],['Мука',62,3,'#fae4b7'],['Фарш',189,1,'#d05b4f'],['Багет',73,2,'#d18b44'],['Масло',136,0,'#ffe58f'],
 ['Икра',430,0,'#f26934'],['Шпроты',166,3,'#9f7047'],['Груша',87,2,'#c7cf64'],['Орехи',141,3,'#af643c'],['Тарталетки',112,2,'#e8a453'],['Творожный сыр',152,0,'#fffae7'],
 ['Коржи',187,2,'#d19858'],['Сливки',134,0,'#e0eff0'],['Ягоды',119,1,'#b52e47'],['Мёд',119,3,'#dc922b'],['Конфеты',223,3,'#d64960'],['Мандарины',142,4,'#ff9323'],
 ['Шампанское',395,4,'#255745'],['Пиво',169,4,'#be7732'],['Лимонад',98,4,'#f3c54e'],['Клюква',121,1,'#da314a'],['Сахар',54,3,'#ffefdf'],['Пицца',399,2,'#ebac55'],
 ['Лакомство Сильве',95,3,'#b97849'],['Плюшевый гусь',799,2,'#e9ecdd'],['Стаканчики ×48',149,3,'#96cdeb']
];
export const ingredients=[[0,1,2,3,4,5,6],[0,1,2,7,8,9,6],[11,10,2,3,6],[12,0,1,2,9,6],[13,0,14],[15,0,16,9,6],[17,18,2,9],[19,20,21],[19,22,3],[16,23,24],[25,26,3],[27,28,29],[27,28,30],[31],[32],[33],[34],[35],[36,37],[38]];
export const recipes=[
 ['wash','boil','peel','cut','open','drain','sauce','mix'],
 ['wash','boil','peel','grate','layer','sauce','art'],
 ['boil','cut','open','drain','sauce','mix'],
 ['boil','grate','open','layer','sauce','art'],
 ['rub','cut','tray','bake'],['pound','cut','tray','grate','bake'],
 ['roll','circles','fill','pinch','surprise','boil'],
 ['cut','spread','roe'],['cut','open','fish'],['cut','cheese'],['cream','tarts'],
 ['cream','cake','art'],['cream','cake','art'],['sweets'],['orange'],
 ['chill','pour'],['chill','pour'],['chill','pour'],['crush','simmer','pour'],['pizza']
];
export const events=[
 ['Сильва утащила пакет!','Канатик или пакет? Обменяй на собачье лакомство.','swap'],
 ['Лев включил блендер без крышки','Сотри со стены все брызги. Лев делает вид, что он салфетка.','wipe'],
 ['На проводе мама','«Ты только не заправляй всё сразу. А горошек купила?»','call'],
 ['Погас свет','В прихожей выбило пробки. Подними три рычажка.','switch'],
 ['Я только попробую','Никита вооружился ложкой. Перехвати её у тарелки.','spoon'],
 ['Устала даже раковина','Помой тарелки и поставь их сушиться.','washup'],
 ['Никита ищет открывашку','Она под одним из кухонных полотенец.','search'],
 ['Звонок в дверь','Курьер вернулся. Оказывается, один пакет всё это время ехал на переднем сиденье.','bag'],
 ['Майонез закончился','Где-то за банками остался запасной пакет.','reserve']
];
export const initial=()=>({stage:'intro',part:0,room:0,x:396,guests:4,menu:[0,4,7,11,17],home:[],checked:[],cart:{},promo:false,fast:false,orders:[],chores:[],progress:{},finished:[],jobs:{},events:[],clean:88,mood:66,help:0,safe:0,music:1,lights:0,cloth:0,places:[],done:false});
export const allItems=f=>[...new Set(f.menu.flatMap(n=>ingredients[n]))];
export const needed=f=>allItems(f).filter(n=>!f.home.includes(n));
export const packs=f=>Math.ceil(f.guests/2);
export const budget=f=>Math.max(1,needed(f).reduce((a,n)=>a+goods[n][1]*packs(f),0))+450;
export const total=f=>Math.round(Object.entries(f.cart).reduce((sum,[n,v])=>sum+goods[n][1]*v.qty*(v.fancy?1.55:1),0)*(f.promo?.85:1))+(f.fast?190:0);
export const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
export const clock=f=>{
 const base={intro:637,menu:663,fridge:702,shop:733,wait:762,yard:892,entry:912,sort:919,cook:978,table:1324,ending:1397,done:1397};
 const n=(base[f.stage]||637)+(f.stage==='wait'?Math.min(115,f.chores.length*28):f.stage==='cook'?Math.floor(332*f.finished.length/f.menu.length):0);
 return Math.floor(n/60)+':'+String(n%60).padStart(2,'0');
};
