import {festivities,eveFinds,openWinterFind,streetSnow,winterLights} from './revelry.js?v=102';
import {openFeast} from './feast.js?v=102';
let inFeast=false;
import {openTV} from './tv.js?v=101';
let inTV=false;
import {openPress} from './press.js?v=99';
let inPress=false;
import {citySpells} from './citySpells.js?v=96';
let city;
import {nightSchool} from './school.js?v=97';
import {schoolMark,pupil} from './magicArt.js?v=95';
import {houses,wands} from './magicRules.js?v=96';
let inSchool=false;
import {shopping} from './mall.js?v=94';
import {mallMarker} from './mallArt.js?v=94';
let inMall=false;
import {neptuneDay} from './flood.js?v=76';
import {floodMark} from './floodArt.js?v=76';
import {mountTetrisGame, tetrisMark} from './tetrisGame.js?v=81';
import {mountCountryMiniGame, mountQueueMiniGame, christmasPostMark, COUNTRIES} from './christmasPostGame.js?v=93';
import {
  createChristmasMarketScene,
  enterChristmasMarket,
  updateChristmasMarket,
  renderChristmasMarket,
  handleChristmasMarketClick,
  saveMarketStamps,
  drawRoadMarketAtmosphere,
  getRoadCrowdSpeedFactor,
} from './christmasMarketRealm.js?v=102';
let inFlood=false;
import {show as benefit} from './show.js?v=74';
import {marquee} from './showArt.js?v=74';
let inShow=false;
import {casino} from './casino.js?v=73';
import {door as casinoDoor,sparks as casinoLights} from './casinoArt.js?v=73';
let inCasino=false;
import {club} from './club.js?v=71';
import {clubMap} from './rallyArt.js?v=71';
let inClub=false;
import {saturday} from './saturday.js?v=94';
import {homeMarker,folded,lighthouseStars} from './saturdayArt.js?v=69';
let inFlat=false;
import {friday} from './friday.js?v=67';
import {pub,evening,barRoom} from './fridayArt.js?v=67';
let inFriday=false;
import {postcards,drawPostcards,openPostcard} from './postcards.js?v=66';
import {stroll,archive17} from './detour.js?v=66';
import {marker,hiVis,helmet} from './detourArt.js?v=66';
let onDetour=false;
import {travelUral} from './ural.js?v=64';
import {station as uralStation,mistress,lizard} from './uralArt.js?v=64';
let inUral=false;
import {openSilva,companion,scoreOf} from './silva.js?v=70';
import {storefront,corgi} from './silvaArt.js?v=62';
let inStore=false;
import {lightsOut,caseNight} from './blackout.js?v=60';
import {investigation,verdicts} from './case14.js?v=58';
import {detective,cap} from './caseArt.js?v=58';
let inBureau=false;
import {createLion} from './lion.js?v=102';
import {isNight,twilight} from './night.js?v=57';
import { createCare } from './care.js?v=70';
import { enterConcert } from './concert.js?v=50';
let inConcert = false;
import { skyline, shore, valley, winterWalk } from './shore.js?v=72';
import {
  ADVENT_CONFIG,
  ADVENT_DAYS,
  LION_WELCOME_DIALOGUE,
  LADYBUG_FACTS,
  MAP_EASTER_EGGS,
  SNOW_ACTIVITIES,
  TINY_FENCE,
} from './days.js?v=101';
import { sound } from './audio.js?v=88';
import { mountCoffeeGame } from './coffeeGame.js';
import { mountKrylatskoyeGame } from './krylatskoyeGame.js';
import { mountMahjongGame } from './mahjongGame.js';
import { mountWallWashGame } from './wallWashGame.js';
import { mountCinemaQuizGame } from './cinemaQuizGame.js';
import {
  createCinemaScene,
  enterCinemaLobby,
  enterCinemaHall,
  updateCinemaScene,
  renderCinemaScene,
  handleCinemaClick,
  CINEMA_POPCORN,
  CINEMA_DRINKS,
} from './cinemaInterior.js?v=50';
import {
  createBookshopScene,
  enterBookshop,
  updateBookshopScene,
  renderBookshopScene,
  handleBookshopClick,
  BOOKSHOP_BOOKS,
  getCarriedWeight,
} from './bookshopInterior.js?v=50';
import { mountBookshopPuzzle } from './bookshopPuzzle.js';
import { mountElfRpgBattle } from './elfRpgBattle.js?v=26';
import {
  createElvenScene,
  enterElvenRealm,
  updateElvenScene,
  renderElvenScene,
  handleElvenClick,
} from './elvenRealm.js?v=50';
import {
  createPalaceScene,
  enterPalaceRealm,
  updatePalaceScene,
  renderPalaceScene,
  handlePalaceClick,
} from './palaceRealm.js?v=50';
import { mountPalaceMazeGame } from './palaceMazeGame.js?v=30';
import { mountMarioGame } from './marioGame.js?v=34';
import {
  createGes2Scene,
  enterGes2Realm,
  updateGes2Scene,
  renderGes2Scene,
  handleGes2Click,
} from './ges2Realm.js?v=50';
import { mountBananaGame } from './bananaGame.js?v=39';
import { mountMoorhuhnGame } from './moorhuhnGame.js?v=43';
import {
  drawAnyaSprite,
  drawPaperLionSprite,
  drawNikitaSprite,
  drawLadybugSprite,
  drawPigeonPuddle,
  drawPanelka,
  drawTinyRoadFence,
  drawDafoeMonument,
  drawSnowmanSpot,
  drawSnowAngelSpot,
  drawGrandpaStove,
  drawFestiveTree,
  drawStringLights,
  drawSnowballKids,
  drawSledder,
  drawBuilding,
  drawPineTree,
  drawWoodenFence,
  drawSnowBench,
  drawSignpost,
  drawPortrait,
  drawElvenPortal,
  drawChristmasMarket,
  drawGrandChristmasTree,
  drawIceRink,
  drawSantaSleigh,
  drawCandyCane,
  drawShapedCloud,
  drawPalaceExterior,
  drawGoldCoinTrail,
  drawGoldenSnowman,
  drawSnowLimousine,
  drawDreamBank,
  drawGes2Exterior,
  drawShootingGallery,
  drawOutdoorClayArtifact,
  drawNewYearPostbox,
  drawCoffeeBookBench,
  drawFestiveArch,
  drawSnowTelescope,
} from './sprites.js?v=57';

const discoveriesOnMap=[...MAP_EASTER_EGGS,...postcards,...eveFinds];
const STORAGE_KEY = 'paper_lion_advent_v1';
const urlParams = new URLSearchParams(window.location.search);
const isDevUrl = urlParams.get('dev') === '1';

// Persistent state
let lastSave = null;
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    lastSave = raw;
    if (raw) {
      const saved = JSON.parse(raw);
      if (Array.isArray(saved?.completedDays)) {
        // The lighthouse used to be day 15, then day 21. Keep its star with the gift.
        saved.completedDays = [...new Set(saved.completedDays.map(n =>
          ((!saved.calendarVersion && n === 15) || ((saved.calendarVersion || 0) < 3 && n === 21)) ? ADVENT_DAYS.length : n
        ))].filter(n => Number.isInteger(n) && n >= 1 && n <= ADVENT_DAYS.length);
        return saved;
      }
    }
    if (raw) lastSave = null;
  } catch {
    // Preserve malformed data instead of overwriting it on boot.
    lastSave = null;
  }
  return {
    completedDays: [],
    chosenTheme: 'parchment',
    metLion: false,
    climbedFence: false,
    builtSnowman: false,
    madeAngel: false,
    playerX: 152,
    playerY: 148,
  };
}

function saveState() {
  try {
    state.playerX = Math.round(player.x);
    state.playerY = Math.round(player.y);
    const serialized = JSON.stringify(state);
    if (localStorage.getItem(STORAGE_KEY) !== lastSave) {
      showRewardToast('Прогресс изменился в другой вкладке', 'Обнови страницу перед продолжением.');
      return false;
    }
    localStorage.setItem(STORAGE_KEY, serialized);
    lastSave = serialized;
    return true;
  } catch {
    showRewardToast('Не удалось сохранить прогулку', 'Проверь, разрешено ли браузеру хранить данные.');
    return false;
  }
}

const state = loadState();
state.calendarVersion = 3;
if (!Array.isArray(state.discoveries)) state.discoveries = [];
if (!Array.isArray(state.coins)) state.coins = [];
window.addEventListener('pagehide', () => { if (gameStarted) saveState(); });
let devUnlockAll = false;

// Canvas & tall vertical world (top-to-bottom stations!)
const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');
const VIEW_W = 480;
let VIEW_H = 270;
const WORLD_H = ADVENT_DAYS.at(-1).y + 84;
const footprints = [];

const player = {
  x: state.playerX || 152,
  y: state.playerY || 148,
  speed: 1.5,
  dir: 1,
  walkFrame: 0,
  walkTimer: 0,
  targetX: null,
  targetY: null,
  pendingDay: null,
  pendingAction: null,
};

// Paper Lion waits at the lookout until Anya approaches and talks to him!
const lion = {
  x: state.metLion ? (state.playerX || 152) - 16 : 206,
  y: state.metLion ? (state.playerY || 148) + 4 : 148,
};

// Flying Ladybug ("Беспилотник Бога") — hovers at Station 1, then flies after Anya!
const ladybug = {
  x: ADVENT_DAYS[0].x,
  y: ADVENT_DAYS[0].y - 18,
  factIdx: 0,
};

// Nikita joins Anya & Paper Lion along the long winding road between Station 8 and Station 9!
const nikitaWalker = {
  x: 274,
  y: 636,
  dir: 1,
  walkFrame: 0,
  walkTimer: 0,
  active: false,
};

// Running gag along the long winding Day 8 -> Day 9 road ("Ты уже рассказывал / мы уже обсуждали!")
const ROAD_BANTER_STOPS = [
  {
    id: 0,
    y: 668,
    speaker: 'nikita',
    speakerName: 'Никита',
    line: 'О, кстати, я читал про один фильм A24…',
    anyaReply: 'Ты уже рассказывал! 🙄',
  },
  {
    id: 1,
    y: 718,
    speaker: 'lion',
    speakerName: 'Лев',
    line: 'А помните, на обложке Хаски внизу…',
    anyaReply: 'Мы уже это обсуждали!',
  },
  {
    id: 2,
    y: 768,
    speaker: 'nikita',
    speakerName: 'Никита',
    line: 'Слушай, у меня идея для канала родилась…',
    anyaReply: 'Никит, ты вчера это говорил 😂',
  },
  {
    id: 3,
    y: 818,
    speaker: 'lion',
    speakerName: 'Лев',
    line: 'Между прочим, во Франции есть художник…',
    anyaReply: 'Мы это уже 100 раз обсуждали!!',
  },
  {
    id: 4,
    y: 868,
    speaker: 'nikita',
    speakerName: 'Никита',
    line: 'Ой, гляди — пурга стихла! Вон облака плывут!',
    anyaReply: 'Вот про облака — не рассказывал ✨',
  },
  {
    id: 5,
    y: 912,
    speaker: 'nikita',
    speakerName: 'Никита',
    line: 'Ладно, а про тот забор я тебе рассказывал?',
    anyaReply: 'ТЫ УЖЕ РАССКАЗЫВАЛ! 😤❤️',
  },
  // Wealth Trail banter between Station 9 (Palace of Pioneers) and Station 10 ($1M Monopoly)!
  {
    id: 6,
    y: 990,
    speaker: 'nikita',
    speakerName: 'Никита',
    line: 'Ого! Откуда на снегу столько золотых монеток?!',
    anyaReply: 'Не спрашивай, просто собираем 👀✨',
  },
  {
    id: 7,
    y: 1044,
    speaker: 'nikita',
    speakerName: 'Никита',
    line: 'Слушай, а если бы прямо сейчас дали $1 000 000?',
    anyaReply: 'Сразу книжный и кинотеатр без жующих! 💸',
  },
  {
    id: 8,
    y: 1094,
    speaker: 'lion',
    speakerName: 'Лев',
    line: 'Осторожно — впереди Банк Мечты и забег на миллион!',
    anyaReply: 'О, вот это уже мой размерчик 🍄💸',
  },
];
const triggeredRoadBanter = new Set();
let activeBanter = null; // { phase: 1|2, timer: number, stop }
let cloudBubble = null;  // { text: string, timer: number }

// Collectible gold coins along the Day 9 -> Day 10 Wealth Trail (8 x $125,000 = $1,000,000!)
const wealthCoins = [
  { id: 0, x: 364, y: 976, collected: false },
  { id: 1, x: 308, y: 1004, collected: false },
  { id: 2, x: 248, y: 1020, collected: false },
  { id: 3, x: 184, y: 1038, collected: false },
  { id: 4, x: 136, y: 1058, collected: false },
  { id: 5, x: 202, y: 1076, collected: false },
  { id: 6, x: 248, y: 1094, collected: false },
  { id: 7, x: 198, y: 1114, collected: false },
];
for (const coin of wealthCoins) coin.collected = state.coins.includes(coin.id);
const coinPopups = []; // { x, y, text, life }

// Recognizable shaped clouds drifting across the clear winter valley (Day 8 -> Day 9+)!
const shapedClouds = [
  { shape: 'lion', x: 64, y: 690, speed: 0.16, quip: 'О, смотри — это же вылитый Бумажный лев! 🦁' },
  { shape: 'whale', x: 310, y: 742, speed: 0.13, quip: 'А вон то облако — огромный синий кит с фонтаном! 🐳' },
  { shape: 'coffee', x: 160, y: 798, speed: 0.18, quip: 'Даже облака намекают, что пора выпить кофе ☕' },
  { shape: 'cat', x: 370, y: 846, speed: 0.15, quip: 'Это точно котик свернулся в небе! 🐱' },
  { shape: 'dino', x: 96, y: 896, speed: 0.14, quip: 'Гляди, длинношеий динозавр куда-то топает 🦕' },
  { shape: 'elfhat', x: 280, y: 940, speed: 0.17, quip: 'Подожди… это что, мой эльфийский колпак?! 🧝‍♀️' },
];

let camY = Math.max(0, Math.min(WORLD_H - VIEW_H, player.y - VIEW_H * 0.48));

// Wild December 4 blizzard / snowstorm particles (multi-layered wind-driven snow + wind streaks!)
const snowflakes = Array.from({ length: 210 }, () => {
  const depth = Math.random(); // 0 = far, 1 = close heavy flake
  return {
    x: Math.random() * VIEW_W,
    y: Math.random() * VIEW_H,
    r: depth > 0.78 ? 2 : 1,
    vy: 0.75 + depth * 1.45,
    vx: -(1.2 + depth * 1.8),
    alpha: 0.45 + depth * 0.5,
  };
});

const windStreaks = Array.from({ length: 14 }, () => ({
  x: Math.random() * VIEW_W,
  y: Math.random() * VIEW_H,
  len: 14 + Math.random() * 24,
  speed: 3.4 + Math.random() * 2.4,
}));

const smokePuffs = Array.from({ length: 10 }, (_, i) => ({
  x: 404,
  y: 230 - i * 6,
  life: i / 10,
}));

const ambientStars = Array.from({ length: 42 }, () => ({
  x: Math.floor(Math.random() * VIEW_W),
  y: Math.floor(Math.random() * 76),
  phase: Math.random() * Math.PI * 2,
}));

// Scenic pine trees framing the winding snowy road
const trees = [
  { x: 24, y: 124 }, { x: 52, y: 138 }, { x: 458, y: 132 },
  { x: 34, y: 196 }, { x: 296, y: 184 },
  { x: 34, y: 274 }, { x: 332, y: 270 }, { x: 454, y: 276 },
  { x: 28, y: 382 }, { x: 244, y: 392 }, { x: 452, y: 374 },
  { x: 34, y: 462 }, { x: 266, y: 454 }, { x: 438, y: 460 },
  { x: 46, y: 534 }, { x: 246, y: 524 }, { x: 448, y: 538 },
  { x: 32, y: 606 }, { x: 264, y: 602 }, { x: 452, y: 616 },
  { x: 86, y: 646 }, { x: 214, y: 668 }, { x: 432, y: 694 },
  { x: 48, y: 744 }, { x: 266, y: 742 }, { x: 448, y: 778 },
  { x: 42, y: 836 }, { x: 244, y: 848 }, { x: 442, y: 892 },
  { x: 54, y: 944 }, { x: 256, y: 960 }, { x: 88, y: 1012 },
];

const keys = {};
let tick = 0;
let activeDialogue = null;
let activeMiniGameCleanup = null;
let nearDay = null;
let nearLion = false;
let nearFence = false;
let nearSnowActivity = null; // 'snowman' | 'angel' | null
let nearEasterEgg = null;
let fenceHop = null; // { startX, startY, endX, endY, frame, total }
let gameStarted = false;
const quietMotion=matchMedia('(prefers-reduced-motion: reduce)');
let showTime=0,showLast=0,showPart=0;
function december22(){
  const d=new Date();
  return d.getFullYear()===2026&&d.getMonth()===11&&d.getDate()===22?(d.getHours()<15?1:2):0;
}
function collar(c,x,y,frame,dir){
  c.save();c.translate(Math.round(x),Math.round(y)-frame%2-10);
  c.fillStyle='#665870';c.fillRect(-6,0,12,4);
  c.fillStyle='#bbcee1';c.fillRect(-6,0,12,3);
  c.fillStyle='#fff9ef';c.fillRect(-5,0,10,2);
  c.fillStyle='#e5edf6';c.fillRect(-3,2,6,2);
  c.fillStyle='#b84868';c.fillRect(dir>0?3:-5,1,2,2);
  c.restore();
}
function lionShow(part){
  const now=performance.now();
  if(!part||!state.metLion||!canVisit()||document.hidden){showLast=0;return;}
  if(showPart!==part){showPart=part;showTime=0;}
  if(showLast)showTime+=Math.min(.1,(now-showLast)/1000);
  showLast=now;
  if(showTime>=12)return;
  const reduced=quietMotion.matches;
  const lines=part===1?
    ['До трёх я отвечаю за развлечения. Смотри!','А после врача?','После врача могу в другую сторону!']:
    ['Ань, я подготовил целый номер!','А в другую сторону умеешь?','Это вторая часть программы!'];
  const turn=showTime<4.8?0:showTime<7.5?1:2;
  const p=Math.max(0,Math.min(1,(showTime-(turn===2?10:3.2))/1.25));
  return {anya:turn===1,line:lines[turn],jump:reduced?0:Math.sin(p*Math.PI)*22,
    angle:reduced?0:p*Math.PI*2*(turn===2?-1:1)};
}
const cinemaScene = createCinemaScene();
const bookshopScene = createBookshopScene();
const elvenScene = createElvenScene();
const palaceScene = createPalaceScene();
const ges2Scene = createGes2Scene();
const xmasMarketScene = createChristmasMarketScene();

// Typewriter state
let typewriterFull = '';
let typewriterIdx = 0;
let typewriterTimer = null;

// UI elements
const starsCountEl = document.getElementById('stars-count');
const interactHintEl = document.getElementById('interact-hint');
const interactLabelEl = document.getElementById('interact-label');
const introOverlay = document.getElementById('intro-overlay');
const dialogueLayer = document.getElementById('dialogue-layer');
const portraitCanvas = document.getElementById('portrait-canvas');
const speakerNameEl = document.getElementById('speaker-name');
const dialogueDayTagEl = document.getElementById('dialogue-day-tag');
const dialogueTextEl = document.getElementById('dialogue-text');
const dialogueInteractiveEl = document.getElementById('dialogue-interactive');
const btnNextDialogue = document.getElementById('btn-next-dialogue');
const albumModal = document.getElementById('album-modal');
const albumGrid = document.getElementById('album-grid');
const lightboxModal = document.getElementById('lightbox-modal');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxTitle = document.getElementById('lightbox-title');
const lightboxFact = document.getElementById('lightbox-fact');
const btnOpenSiteFromAlbum = document.getElementById('btn-open-site-from-album');
const btnResetProgress = document.getElementById('btn-reset-progress');
const siteModal = document.getElementById('site-modal');
const siteShell = document.getElementById('site-shell');
const siteThemeSwitcher = document.getElementById('site-theme-switcher');
const rewardToast = document.getElementById('reward-toast');
const rewardTitleEl = document.getElementById('reward-title');
const rewardSubEl = document.getElementById('reward-sub');
const btnMusic = document.getElementById('btn-music');
const musicLabel = document.getElementById('music-label');
const btnDevUnlock = document.getElementById('btn-dev-unlock');

function walkToStop(stop){
  Object.assign(player,{targetX:stop.x,targetY:stop.y+10,pendingDay:null,pendingAction:{stop}});
}
function canVisit(){
  return gameStarted && !city?.open && !activeDialogue && !fenceHop && !inConcert && !inFeast && !inTV && !inPress && !inSchool && !inMall && !inFlood && !inShow && !inCasino && !inClub && !inFlat && !inFriday && !onDetour && !inUral && !inStore && !inBureau && !indoors() &&
    [albumModal,siteModal,lightboxModal].every(m=>m.classList.contains('hidden'));
}
const care=createCare({state,player,sound,save:saveState,walk:walkToStop,available:canVisit});
const silva=companion(state,player,care,saveState,sound);
const pet=createLion({state,player,lion,care,sound,worldHeight:WORLD_H,save:saveState,available:canVisit,keys});
drawPaperLionSprite(document.querySelector('#lion-pocket canvas').getContext('2d'),8,12,0);
let nearStop=null;
city=citySpells({state,player,lion,days:ADVENT_DAYS,sound,save:saveState,stage:document.getElementById('game-stage'),
  available:()=>canVisit()&&!care.paused&&!pet.paused&&isDayUnlocked(ADVENT_DAYS[26]),
  canGo:d=>isDayUnlocked(d)&&(state.climbedFence||d.day<=2),
  resetKeys:()=>{for(const code in keys)keys[code]=false;silva.cancel();},
  toast:showRewardToast,
  teleport(d){
    Object.assign(player,{x:d.x-18,y:d.y+8,targetX:null,targetY:null,pendingAction:null,pendingDay:null});
    if(state.metLion)Object.assign(lion,{x:player.x-17,y:player.y+3});
    camY=Math.max(0,Math.min(WORLD_H-VIEW_H,player.y-VIEW_H/2));
    saveState();
  }
});

if (isDevUrl) {
  btnDevUnlock.classList.remove('hidden');
  btnResetProgress.classList.remove('hidden');
}

// Helpers: Real calendar unlocking starting Dec 1
function isDayUnlocked(dayObj) {
  if (devUnlockAll) return true;
  const start = new Date(`${ADVENT_CONFIG.startDate}T00:00:00`);
  const unlockDate = new Date(start.getTime() + (dayObj.day - 1) * 86400000);
  const now = new Date();
  return now >= unlockDate;
}

function isDayCompleted(dayNum) {
  return state.completedDays.includes(dayNum);
}

function updateHUD() {
  starsCountEl.textContent = `${state.completedDays.length} / ${ADVENT_DAYS.length}`;
  const finaleDone = isDayCompleted(ADVENT_DAYS.length);
  btnOpenSiteFromAlbum.classList.toggle('hidden', !finaleDone && !devUnlockAll);
}

function showRewardToast(title, sub) {
  rewardTitleEl.textContent = title;
  rewardSubEl.textContent = sub;
  rewardToast.classList.remove('hidden');
  window.clearTimeout(showRewardToast._t);
  showRewardToast._t = window.setTimeout(() => {
    rewardToast.classList.add('hidden');
  }, 4500);
}

function completeDay(dayObj) {
  const already = isDayCompleted(dayObj.day);
  if (!already) {
    state.completedDays.push(dayObj.day);
    care.reward();
    saveState();
    sound.playStarUnlocked();
    showRewardToast(`★ ${dayObj.reward.title}`, dayObj.reward.badge);
  }
  updateHUD();
}

// Site Prototype Modal
function applySiteTheme(theme) {
  state.chosenTheme = theme;
  saveState();
  siteShell.classList.remove('theme-parchment', 'theme-ink', 'theme-anderson');
  siteShell.classList.add(`theme-${theme}`);
  siteThemeSwitcher.value = theme;
}

function openSitePrototype() {
  applySiteTheme(state.chosenTheme || 'parchment');
  siteModal.classList.remove('hidden');
}

function openLightbox(src, title, fact) {
  lightboxImg.src = src;
  lightboxImg.alt = title;
  lightboxTitle.textContent = title;
  lightboxFact.textContent = fact || '';
  lightboxModal.classList.remove('hidden');
}

// Album Modal
function indoors() {
  return cinemaScene.active || bookshopScene.active || elvenScene.active || palaceScene.active || ges2Scene.active || xmasMarketScene.active;
}

function renderAlbum() {
  care.stories.album();
  pet.sync();
  document.getElementById('walk-stats').textContent =
    `Находки ${state.discoveries.length} / ${discoveriesOnMap.length} · Монеты ${state.coins.length} / ${wealthCoins.length} · Зимние забавы ${+!!state.builtSnowman + +!!state.madeAngel} / 2`;
  albumGrid.innerHTML = '';
  for (const d of ADVENT_DAYS) {
    const done = isDayCompleted(d.day);
    const unlocked = isDayUnlocked(d);
    const card = document.createElement('div');
    card.className = `album-card${done || unlocked ? '' : ' locked'}`;
    if (d.day===14 && done && state.case14?.stage!=='done') {
      card.innerHTML='<div class="album-card-top">14 декабря · ★</div><h3>Дело №1412</h3><p>Звезда на месте. Осталось раскрыть дело.</p>';
    } else if (d.task?.type === 'concert' && done && !state.heardOrgan) {
      card.innerHTML = '<div class="album-card-top">13 декабря · ★</div><h3>Концерт для двоих</h3><p>Звезда на месте. Загляни в храм за приглашением на двоих.</p>';
    } else if (d.pending) {
      card.innerHTML = `<div class="album-card-top">${d.dateLabel} · №${d.day}</div>
        <h3>${done ? '★ Звезда сохранена' : 'Секретная станция'}</h3>
        <p>${unlocked ? 'Здесь пока тихо. Задание появится позже.' : 'Фонарь загорится ' + d.dateLabel + '.'}</p>`;
    } else if (done) {
      const imgHtml = d.reward.image
        ? `<div class="album-art-wrap" title="Нажми, чтобы открыть в полном размере"><img class="album-art" src="${d.reward.image}" alt="${d.reward.title}" /><span class="album-art-hint">🔍 Оригинал</span></div>`
        : '';
      const factHtml = d.reward.fact
        ? `<div class="album-fact">${d.reward.fact}</div>`
        : '';
      card.innerHTML = `
        <div class="album-card-top">
          <span>СТАНЦИЯ ${d.day} · ${d.dateLabel.toUpperCase()}</span>
          <span>★</span>
        </div>
        ${imgHtml}
        <h3>${d.reward.title}</h3>
        <p>${d.reward.note}</p>
        ${factHtml}
        <div class="album-badge">${d.reward.badge}</div>
      `;
      const artWrap = card.querySelector('.album-art-wrap');
      if (artWrap) {
        artWrap.addEventListener('click', () => {
          openLightbox(
            d.reward.fullImage || d.reward.image,
            d.reward.title,
            d.reward.fact || d.reward.note
          );
        });
      }
    } else if (unlocked) {
      card.innerHTML = `
        <div class="album-card-top">
          <span>СТАНЦИЯ ${d.day} · ${d.dateLabel.toUpperCase()}</span>
          <span>✨ ОТКРЫТА</span>
        </div>
        <h3>${d.locationName}</h3>
        <p>Фонарь №${d.day} уже горит на тропе — подойди к нему, чтобы открыть эту карточку.</p>
      `;
    } else {
      card.innerHTML = `
        <div class="album-card-top">
          <span>СТАНЦИЯ ${d.day} · ${d.dateLabel.toUpperCase()}</span>
          <span>🔒</span>
        </div>
        <h3>Секретная станция</h3>
        <p>Откроется ${d.dateLabel}. Возвращайся каждый день!</p>
      `;
    }
    if (unlocked && !indoors() && !fenceHop && (state.climbedFence || d.day <= 2)) {
      const travel = document.createElement('button');
      travel.className = 'hud-btn travel';
      travel.textContent = 'К фонарю №' + d.day + ' →';
      travel.onclick = () => {
        albumModal.classList.add('hidden');
        Object.assign(player, {x:d.x-18,y:d.y+8,targetX:null,targetY:null,pendingAction:null,pendingDay:null});
        if (state.metLion) Object.assign(lion, {x:player.x-17,y:player.y+3});
        camY = Math.max(0, Math.min(WORLD_H-VIEW_H, player.y-VIEW_H/2));
        saveState();
      };
      card.querySelector('.album-card-top').after(travel);
    }
    if (d.task?.type === 'concert' && unlocked && !indoors() && !fenceHop) {
      const listen = document.createElement('button');
      listen.className = 'btn-primary';
      listen.textContent = state.hallSolved ? 'Послушать ещё' : 'Войти в храм';
      listen.onclick = () => {
        albumModal.classList.add('hidden');
        startDayDialogue(d, !!state.hallSolved);
      };
      card.querySelector('.album-card-top').after(listen);
    }
    if(d.day===14 && unlocked){
      if(state.case14?.stage==='done')card.querySelector('p').textContent='Лев вернул украшения. Приговор — '+verdicts[state.case14.verdict].toLowerCase()+'.';
      if(!indoors()&&!fenceHop){
        const enter=document.createElement('button');
        enter.className='btn-primary';enter.id='open-bureau';
        enter.textContent=state.case14?.stage==='done'?'Досье и наряды':state.case14?'Продолжить дело':'Открыть дело №1412';
        enter.onclick=()=>{albumModal.classList.add('hidden');startDayDialogue(d);};
        card.querySelector('.album-card-top').after(enter);
      }
    }
    if(d.day===15 && unlocked){
      if(done){
        const info=document.createElement('p'), f=state.silva15;
        info.textContent=(f?.movie?'Фильм на вечер — «'+f.movie+'». ':'')+'Угадано '+(f?scoreOf(f):'—')+' · Мяч принесён '+(f?.catches||0)+' раз. Сильва ждёт у магазина №15.';
        card.append(info);
      }
      if(!indoors()&&!fenceHop){
        const enter=document.createElement('button');
        enter.className='btn-primary';enter.id='open-silva';
        enter.textContent=done?'Вечер с Сильвой':state.silva15?'Продолжить с Сильвой':'Найти Аню';
        enter.onclick=()=>{albumModal.classList.add('hidden');startDayDialogue(d);};
        card.querySelector('.album-card-top').after(enter);
      }
    }
    if(d.day===16 && unlocked && !indoors() && !fenceHop){
      const enter=document.createElement('button');
      enter.id='open-ural';enter.className='btn-primary';
      enter.textContent=done?'Паспорт и поездка':state.ural16?'Продолжить поездку':'Поезд в Екатеринбург';
      enter.onclick=()=>{albumModal.classList.add('hidden');startDayDialogue(d);};
      card.querySelector('.album-card-top').after(enter);
    }
    if(d.day===17 && unlocked && !indoors() && !fenceHop){
      const f=state.walk17;
      const enter=document.createElement('button');
      enter.id='open-detour';enter.className='btn-primary';
      enter.textContent=f?.chase?.done?'Итоги погони':f?.chase?.index?'Продолжить погоню':'Поймай Никиту';
      enter.onclick=()=>{albumModal.classList.add('hidden');startDayDialogue(d);};
      card.querySelector('.album-card-top').after(enter);
      if(f?.chase?.done){
        card.querySelector('p').textContent='До парка дошли! Вовремя остановили Никиту на '+f.chase.results.filter(r=>r==='caught').length+' из 6 поворотов.';
      }
      archive17(card,f);
    }
    if(d.day===18 && unlocked){
      const f=state.friday18;
      if(f?.star){
        const art=document.createElement('canvas');
        art.width=420;art.height=240;art.className='friday-photo';art.setAttribute('aria-label','Пятница с Аней, Никитой и Львом');
        barRoom(art.getContext('2d'),2.1,f.photo??0,0);
        card.querySelector('h3').before(art);
      }
      if(!indoors()&&!fenceHop){
        const enter=document.createElement('button');
        enter.id='open-friday';enter.className='btn-primary';
        enter.textContent=f?.stage==='receipt'?'Чек и бары':f?'Вернуться в переулок':'Выйти на полчасика';
        enter.onclick=()=>{albumModal.classList.add('hidden');startDayDialogue(d);};
        card.querySelector('.album-card-top').after(enter);
      }
    }
    if(d.day===19 && unlocked){
      const f=state.saturday19;
      if(f?.done&&f.stars.length){
        const art=document.createElement('canvas');art.width=210;art.height=85;
        art.setAttribute('aria-label','Бумажные звёзды Ани');
        const a=art.getContext('2d');
        f.stars.slice(0,3).forEach((s,i)=>folded(a,36+69*i,42,s.size+7,s.color,s.angle,s.points));
        art.style.maxWidth='100%';card.querySelector('h3').before(art);
      }
      if(!indoors()&&!fenceHop){
        const enter=document.createElement('button');
        enter.id='open-flat';enter.className='btn-primary';
        enter.textContent=f?.done?'Вернуться домой':f?'Продолжить субботу':'Зайти домой';
        enter.onclick=()=>{albumModal.classList.add('hidden');startDayDialogue(d);};
        card.querySelector('.album-card-top').after(enter);
      }
    }
    if(d.day===20 && unlocked && !indoors() && !fenceHop){
      const f=state.club20;
      const enter=document.createElement('button');
      enter.id='open-club';enter.className='btn-primary';
      enter.textContent=f?.done?'В гараж · ещё заезд':f?.entered?'Продолжить кубок':'В компьютерный клуб';
      enter.onclick=()=>{albumModal.classList.add('hidden');startDayDialogue(d);};
      card.querySelector('.album-card-top').after(enter);
      if(f?.results.length){
        const info=document.createElement('p');
        info.textContent='Финиши '+f.results.length+' / 3 · Победы '+f.results.filter(a=>a.win).length+' / 3';
        card.append(info);
      }
    }
    if(d.day===21&&unlocked&&!indoors()&&!fenceHop){
      const enter=document.createElement('button');
      enter.id='open-casino';enter.className='btn-primary';
      enter.textContent=done?'В казино · ещё партия':state.casino21?'Продолжить вечер':'Войти в казино';
      enter.onclick=()=>{albumModal.classList.add('hidden');startDayDialogue(d);};
      card.querySelector('.album-card-top').after(enter);
    }
    if(d.day===22&&unlocked&&!indoors()&&!fenceHop){
      const enter=document.createElement('button');
      enter.id='open-show';enter.className='btn-primary';
      enter.textContent=done?'В гости к Ане':state.show22?'Продолжить бенефис':'Начать представление';
      enter.onclick=()=>{albumModal.classList.add('hidden');startDayDialogue(d);};
      card.querySelector('.album-card-top').after(enter);
    }
    if(d.day===23&&unlocked&&!indoors()&&!fenceHop){
      const enter=document.createElement('button');
      enter.id='open-flood';enter.className='btn-primary';
      enter.textContent=done?'Вернуться к Нептуну':state.flood23?'Продолжить плавание':'Сесть в лодку';
      enter.onclick=()=>{albumModal.classList.add('hidden');startDayDialogue(d);};
      card.querySelector('.album-card-top').after(enter);
      if(state.flood23?.art){
        const info=document.createElement('p');
        info.textContent='«'+state.flood23.art.title+'» · Картина дома у Ани, станция №19.';
        card.append(info);
      }
    }
    if(d.day===24&&unlocked&&!indoors()&&!fenceHop){
      const enter=document.createElement('button');
      enter.id='open-tetris24';enter.className='btn-primary';
      enter.textContent=done?'Сыграть ещё в Тетрис':'Открыть Тетрис';
      enter.onclick=()=>{albumModal.classList.add('hidden');startDayDialogue(d);};
      card.querySelector('.album-card-top').after(enter);
    }
    if(d.day===25&&unlocked&&!indoors()&&!fenceHop){
      const enter=document.createElement('button');
      enter.id='open-xmas25';enter.className='btn-primary';
      enter.textContent=done?'Вернуться на ярмарку':'Войти на Рождественскую ярмарку';
      enter.onclick=()=>{albumModal.classList.add('hidden');startDayDialogue(d);};
      card.querySelector('.album-card-top').after(enter);
    }
    if(d.day===26&&unlocked&&!indoors()&&!fenceHop){
      const f=state.mall26,enter=document.createElement('button');
      enter.id='open-mall';enter.className='btn-primary';
      enter.textContent=done?'Сертификат и подарки':f?'Продолжить покупки':'Войти в ТЦ';
      enter.onclick=()=>{albumModal.classList.add('hidden');startDayDialogue(d);};
      card.querySelector('.album-card-top').after(enter);
      if(f){
        const info=document.createElement('p');
        info.textContent=f.done?'Желание Ани · '+f.wish:'Куплено '+Object.keys(f.bought).length+' / 8 · Упаковано '+f.wraps.length+' / 8';
        card.append(info);
      }
    }
    if(d.day===30&&unlocked&&!indoors()&&!fenceHop){
      const enter=document.createElement('button');enter.id='open-feast';enter.className='btn-primary';
      enter.textContent=state.feastDraft30?'Продолжить новое меню':done?'Наш стол · В квартиру':state.feast30?'Вернуться на кухню':'Начать подготовку';
      enter.onclick=()=>{albumModal.classList.add('hidden');startDayDialogue(d);};
      card.querySelector('.album-card-top').after(enter);
    }
    if((d.day===29||d.isFinale)&&unlocked&&!indoors()&&!fenceHop){
      const tape=state.tv29?.final;
      const enter=document.createElement('button');
      enter.id=d.isFinale?'open-beacon':'open-tv';enter.className='btn-primary';
      enter.textContent=d.isFinale?(tape?'Эфир и маяк':'К маяку'):tape?'В телецентр':state.tv29?'Продолжить съёмки':'Поехать на телевидение';
      enter.onclick=()=>{albumModal.classList.add('hidden');startDayDialogue(d);};
      card.querySelector('.album-card-top').after(enter);
      if(d.day===29&&tape){
        const watch=document.createElement('button');watch.id='play-tv';watch.className='hud-btn travel';
        watch.textContent='▶ Моё обращение';
        watch.onclick=()=>{albumModal.classList.add('hidden');startDayDialogue(d,'watch');};
        enter.after(watch);
      }
    }
    if(d.day===28&&unlocked&&!indoors()&&!fenceHop){
      const f=state.press28,enter=document.createElement('button');
      enter.id='open-press';enter.className='btn-primary';
      enter.textContent=f?.launch?(f.launch.phase==='free'?'Вернуться в редакцию':'Продолжить историю'):(f||done?'Новая история · День анонса':'Заглянуть на paperlion.ru');
      enter.onclick=()=>{albumModal.classList.add('hidden');startDayDialogue(d);};
      card.querySelector('.album-card-top').after(enter);
    }
    if(d.day===27&&unlocked&&!indoors()&&!fenceHop){
      const school=state.school27,enter=document.createElement('button');
      enter.id='open-school';enter.className='btn-primary';
      enter.textContent=done?'Карточка и замок':school?'Продолжить обучение':'В Хогвартс';
      enter.onclick=()=>{albumModal.classList.add('hidden');startDayDialogue(d);};
      card.querySelector('.album-card-top').after(enter);
      if(school?.trained){
        const door=document.createElement('button');door.id='open-term';door.className='btn-primary';
        door.textContent=school.term?.trophy?'Свободная игра · замок':'Замок · Путеводитель Льва';
        door.onclick=()=>{albumModal.classList.add('hidden');startDayDialogue(d,'term');};
        enter.after(door);
      }
      if(school?.house!=null){
        const info=document.createElement('p');
        info.textContent=houses[school.house].name+' · '+(wands[school.wand]?.name??'Палочка ещё не выбрана')+' · Зачёты '+school.passes.length+'/3';
        const wear=document.createElement('button');wear.className='hud-btn travel';wear.id='robe27';
        wear.textContent=school.wear?'Снять мантию':'Надеть мантию';
        wear.onclick=()=>{school.wear=!school.wear;saveState();renderAlbum();};
        card.append(info,wear);
      }
    }
    albumGrid.appendChild(card);
  }
  updateHUD();
}

// Typewriter helper
function startTypewriter(text) {
  stopTypewriter();
  typewriterFull = text;
  typewriterIdx = 0;
  dialogueTextEl.textContent = '';
  typewriterTimer = window.setInterval(() => {
    typewriterIdx += 2;
    if (typewriterIdx >= typewriterFull.length) {
      dialogueTextEl.textContent = typewriterFull;
      stopTypewriter();
    } else {
      dialogueTextEl.textContent = typewriterFull.slice(0, typewriterIdx);
    }
  }, 18);
}

function stopTypewriter() {
  if (typewriterTimer) {
    clearInterval(typewriterTimer);
    typewriterTimer = null;
  }
}

function isTyping() {
  return typewriterTimer !== null;
}

function finishTypewriter() {
  stopTypewriter();
  dialogueTextEl.textContent = typewriterFull;
}

// Capture the whole street without moving Anya or writing camera coordinates to her save.
function stillCity(){
  const image=document.createElement('canvas');
  image.width=VIEW_W;image.height=WORLD_H;
  const oldY=camY,oldH=VIEW_H;
  try {
    camY=0;canvas.height=VIEW_H=WORLD_H;
    renderWorld(true);
    image.getContext('2d').drawImage(canvas,0,0);
  } finally {
    canvas.height=VIEW_H=oldH;camY=oldY;
  }
  return image;
}
let speakingBeforeCase=false;
function stopForCase(){
  care.stories.suspend();inBureau=true;
  Object.assign(player,{targetX:null,targetY:null,pendingDay:null,pendingAction:null});
  for(const code in keys)keys[code]=false;
  interactHintEl.classList.add('hidden');
}
function beginOutage(){
  if(inBureau)return;
  stopForCase();
  const station=ADVENT_DAYS[13];
  speakingBeforeCase=true;
  lightsOut({
    station,days:ADVENT_DAYS,state,sound,save:saveState,world:stillCity,
    freeze(){speakingBeforeCase=false;},
    investigate(done){investigation(sound,state,saveState,()=>completeDay(station),done);},
    finish(){inBureau=false;renderWorld();}
  });
}
function needsOutage(){
  return caseNight() && state.case14?.stage!=='done' && !inBureau && canVisit();
}

// Dialogue & Mini-task engine
function startDayDialogue(dayObj, listenOnly=false) {
  if (!isDayUnlocked(dayObj)) {
    sound.playWrong();
    openSimpleMessage(
      dayObj,
      'lion',
      'Бумажный лев',
      `Фонарь Станции №${dayObj.day} зажжётся ${dayObj.dateLabel}! Заглядывай сюда каждый день — дорога будет открываться шаг за шагом.`
    );
    return;
  }

  const dinner=!!(dayObj.isFinale&&state.feast30?.done&&listenOnly!=='after-TV'&&listenOnly!=='after-table');
  if(dayObj.task?.type==='feast'||dinner){
    if(inFeast)return;
    care.stories.suspend();inFeast=true;
    Object.assign(player,{targetX:null,targetY:null,pendingDay:null,pendingAction:null});
    for(const code in keys)keys[code]=false;
    openFeast({state,save:saveState,sound,dinner,finish:()=>completeDay(dayObj),leave:proceed=>{
      inFeast=false;
      if(dinner&&proceed)startDayDialogue(dayObj,'after-table');
    }});
    return;
  }
  const broadcast=dayObj.isFinale&&state.tv29?.final&&listenOnly!=='after-TV';
  if(dayObj.task?.type==='television'||broadcast){
    if(inTV)return;
    care.stories.suspend();inTV=true;
    Object.assign(player,{targetX:null,targetY:null,pendingDay:null,pendingAction:null});
    for(const code in keys)keys[code]=false;
    openTV({state,save:saveState,sound,broadcast:!!broadcast,watch:listenOnly==='watch',
      finish:()=>completeDay(dayObj),leave:proceed=>{
        inTV=false;
        if(broadcast&&proceed)startDayDialogue(dayObj,'after-TV');
      }});
    return;
  }
  if(dayObj.task?.type==='press'){
    care.stories.suspend();inPress=true;
    Object.assign(player,{targetX:null,targetY:null,pendingDay:null,pendingAction:null});
    for(const code in keys)keys[code]=false;
    openPress({state,save:saveState,sound,finish:()=>completeDay(dayObj),leave:()=>{inPress=false;}});
    return;
  }
  if(dayObj.task?.type==='school'){
    care.stories.suspend();inSchool=true;
    Object.assign(player,{targetX:null,targetY:null,pendingDay:null,pendingAction:null});
    for(const code in keys)keys[code]=false;
    nightSchool({direct:listenOnly==='term',state,save:saveState,sound,finish:()=>completeDay(dayObj),leave:()=>{inSchool=false;}});
    return;
  }
  if(dayObj.task?.type==='mall'){
    care.stories.suspend();inMall=true;
    Object.assign(player,{targetX:null,targetY:null,pendingDay:null,pendingAction:null});
    for(const code in keys)keys[code]=false;
    shopping({state,save:saveState,sound,finish:()=>completeDay(dayObj),leave:()=>{inMall=false;}});
    return;
  }
  if(dayObj.task?.type==='flood'){
    care.stories.suspend();inFlood=true;
    Object.assign(player,{targetX:null,targetY:null,pendingDay:null,pendingAction:null});
    for(const code in keys)keys[code]=false;
    neptuneDay({state,save:saveState,sound,finish:()=>completeDay(dayObj),leave:()=>{inFlood=false;}});
    return;
  }
  if(dayObj.task?.type==='show'){
    care.stories.suspend();inShow=true;
    Object.assign(player,{targetX:null,targetY:null,pendingDay:null,pendingAction:null});
    for(const code in keys)keys[code]=false;
    benefit({state,save:saveState,sound,finish:()=>completeDay(dayObj),leave:()=>{inShow=false;}});
    return;
  }
  if(dayObj.task?.type==='casino'){
    care.stories.suspend();inCasino=true;
    Object.assign(player,{targetX:null,targetY:null,pendingDay:null,pendingAction:null});
    for(const code in keys)keys[code]=false;
    casino({state,save:saveState,sound,finish:()=>completeDay(dayObj),leave:()=>{inCasino=false;}});
    return;
  }
  if(dayObj.task?.type==='club'){
    care.stories.suspend();inClub=true;
    Object.assign(player,{targetX:null,targetY:null,pendingDay:null,pendingAction:null});
    for(const code in keys)keys[code]=false;
    club({state,save:saveState,sound,finish:()=>completeDay(dayObj),leave:()=>{inClub=false;}});
    return;
  }
  if(dayObj.task?.type==='saturday'){
    care.stories.suspend();inFlat=true;
    Object.assign(player,{targetX:null,targetY:null,pendingDay:null,pendingAction:null});
    for(const code in keys)keys[code]=false;
    saturday({state,save:saveState,sound,rest:care.atHome,finish:()=>completeDay(dayObj),leave:()=>{inFlat=false;}});
    return;
  }
  if(dayObj.task?.type==='friday'){
    care.stories.suspend();inFriday=true;
    Object.assign(player,{targetX:null,targetY:null,pendingDay:null,pendingAction:null});
    for(const code in keys)keys[code]=false;
    friday({state,save:saveState,sound,award:()=>completeDay(dayObj),leave:()=>{inFriday=false;}});
    return;
  }
  if(dayObj.task?.type==='detour'){
    care.stories.suspend();onDetour=true;
    Object.assign(player,{targetX:null,targetY:null,pendingDay:null,pendingAction:null});
    for(const code in keys)keys[code]=false;
    stroll({state,sound,save:saveState,finish:()=>completeDay(dayObj),leave:()=>{onDetour=false;}});
    return;
  }
  if(dayObj.task?.type==='ural'){
    care.stories.suspend();inUral=true;
    Object.assign(player,{targetX:null,targetY:null,pendingDay:null,pendingAction:null});
    for(const code in keys)keys[code]=false;
    travelUral({state,save:saveState,sound,finish:()=>completeDay(dayObj),leave:()=>{inUral=false;}});
    return;
  }
  if(dayObj.task?.type==='silva'){
    care.stories.suspend();inStore=true;
    Object.assign(player,{targetX:null,targetY:null,pendingDay:null,pendingAction:null});
    for(const key in keys)keys[key]=false;
    openSilva({state,save:saveState,sound,finish:()=>completeDay(dayObj),leave:()=>{inStore=false;}});
    return;
  }
  if(dayObj.task?.type==='investigation'){
    if(state.case14?.stage!=='done') beginOutage();
    else {
      stopForCase();
      investigation(sound,state,saveState,()=>completeDay(dayObj),()=>{inBureau=false;});
    }
    return;
  }
  if (dayObj.task?.type === 'concert') {
    care.stories.suspend();
    inConcert = true;
    Object.assign(player,{targetX:null,targetY:null,pendingDay:null,pendingAction:null});
    for (const code in keys) keys[code] = false;
    let received=false;
    const progress=Array.isArray(state.hallProgress)?state.hallProgress:[];
    enterConcert(sound, () => {
      received=true;
      state.hallSolved=true;
      if (!listenOnly) state.hallProgress=[];
      state.heardOrgan = true;
      if (!isDayCompleted(dayObj.day)) { state.completedDays.push(dayObj.day); care.reward(); }
      saveState();
      updateHUD();
    }, () => {
      inConcert = false;
      if (received) showRewardToast('★ Концерт для двоих', 'Приглашение сохранено в Альбоме');
    }, listenOnly ? "listen" : progress, solved => {
      state.hallProgress=solved;
      saveState();
    });
    return;
  }
  if (dayObj.pending) {
    openSimpleMessage(dayObj, 'lion', 'Бумажный лев',
      isDayCompleted(dayObj.day) ? 'Твоя звезда на месте. Заглянем сюда ещё раз, когда появится новое задание?' :
      'Здесь пока тихо. Задание появится позже, а пока можно прогуляться дальше по тропе.',
      dayObj.dateLabel + ' · Станция №' + dayObj.day);
    return;
  }

  // Station 6 (6 декабря) enters the walkable interior of Кинотеатр «Сноб»!
  if (dayObj.day === 6 && !cinemaScene.active) {
    sound.playChime();
    enterCinemaLobby(cinemaScene);
    openSimpleMessage(
      null,
      'colleague',
      'Никита',
      'Добро пожаловать в Кинотеатр «Сноб»! Сначала подойди к стойке кинобара слева за попкорном и напитком, а потом заходи в двери «ЗАЛ №1» справа!',
      'КИНОТЕАТР «СНОБ» · ФОЙЕ'
    );
    return;
  }

  // Station 7 (7 декабря) enters the walkable Книжная лавка «Бумажный лев»!
  if (dayObj.day === 7 && !bookshopScene.active) {
    sound.playChime();
    enterBookshop(bookshopScene);
    openSimpleMessage(
      null,
      'lion',
      'Бумажный лев',
      'Добро пожаловать в мою книжную лавку! Тут почти столько же книг, сколько у тебя дома. Походи по полкам и набери себе столько книжек, сколько сможешь унести в руках (минимум 2!), а потом принеси стопку на стол в центре!',
      'КНИЖНАЯ ЛАВКА «БУМАЖНЫЙ ЛЕВ»'
    );
    return;
  }

  // Station 8 (8 декабря) teleports into the Heroes of Might & Magic III Elven Realm!
  if (dayObj.day === 8 && !elvenScene.active) {
    sound.playChime();
    enterElvenRealm(elvenScene);
    openSimpleMessage(
      null,
      'colleague',
      'Никита',
      'Ого, портал перенёс нас прямо в Эльфийское королевство в духе «Героев Меча и Магии III»! Все вокруг стали эльфами — вон даже Марта и Лев на полянке! Осмотри сундук, обелиск, поговори с детьми — а у ворот замка справа ждёт Тёмный Лорд Дедлайнов!',
      'ЭЛЬФИЙСКОЕ КОРОЛЕВСТВО · ОПЛОТ'
    );
    return;
  }

  // Station 9 (9 декабря) enters the walkable Moscow Palace of Pioneers!
  if (dayObj.day === 9 && !palaceScene.active) {
    sound.playChime();
    enterPalaceRealm(palaceScene);
    openSimpleMessage(
      null,
      'colleague',
      'Никита',
      'Узнаёшь это место? Московский Дворец пионеров на Воробьёвых горах — белые купола, клетчатая площадь и наша самая первая долгая прогулка! Прогуляйся вдоль стеклянного фасада, а в Главном входе справа тебя ждёт лабиринт коридоров Дворца!',
      'ДВОРЕЦ ПИОНЕРОВ · ВОРОБЬЁВЫ ГОРЫ'
    );
    return;
  }

  // Station 11 (11 декабря) enters the walkable GES-2 "Things, Idols, Bananas" exhibition!
  if (dayObj.day === 11 && !ges2Scene.active) {
    sound.playChime();
    enterGes2Realm(ges2Scene);
    openSimpleMessage(
      null,
      'colleague',
      'Никита',
      'Добро пожаловать в Дом культуры «ГЭС-2» на выставку «Вещи, идолы, бананы»! Смешно, что ты была здесь в субботу, а я — вчера, но разминулись мы всего на пару дней (вон даже мой вчерашний силуэт бродит по залу!). Осмотри Венеру, Упоротого лиса, Большую глину и Петра I — а справа на стене тебя ждёт легендарный Банан Каттелана!',
      'ГЭС-2 · ВЕЩИ, ИДОЛЫ, БАНАНЫ 🍌'
    );
    return;
  }

  // Station 25 (25 декабря): first survive the Christmas queue without snapping, then enter the European Market!
  if (dayObj.day === 25 && !xmasMarketScene.active) {
    const openMarketNow = () => {
      enterChristmasMarket(xmasMarketScene);
      openSimpleMessage(
        null,
        'colleague',
        'Никита',
        'С католическим Рождеством, Аня! Ты выстояла очередь и никому не нахамила — добро пожаловать на Европейскую рождественскую ярмарку и Почту мира! Загляни в каждый из 5 павильонов стран (Исландия, Германия, Каталония, Норвегия и Япония), а когда соберёшь все 5 марок, возвращайся к Главной Почте слева внизу!',
        'ЕВРОПЕЙСКАЯ РОЖДЕСТВЕНСКАЯ ЯРМАРКА · 25 ДЕКАБРЯ 🎄'
      );
    };
    const queueDone = localStorage.getItem('paper_lion_xmas25_queuedone') === '1' || isDayCompleted(25);
    sound.playChime();
    if (queueDone) {
      openMarketNow();
      return;
    }
    if (activeMiniGameCleanup) { activeMiniGameCleanup(); activeMiniGameCleanup = null; }
    activeDialogue = { dayObj, phase: 'simple', step: 0, taskDone: false };
    dialogueLayer.classList.remove('hidden');
    dialogueLayer.classList.add('fullscreen-mode');
    dialogueDayTagEl.textContent = 'СТАНЦИЯ 25 · ВХОД НА ЯРМАРКУ';
    drawPortrait(portraitCanvas, 'anya');
    speakerNameEl.textContent = 'Очередь на ярмарку';
    dialogueTextEl.textContent = 'Перед входом огромная рождественская очередь! Отстой 5 ситуаций и никому не нахами!';
    btnNextDialogue.classList.add('hidden');
    dialogueInteractiveEl.innerHTML = '';
    activeMiniGameCleanup = mountQueueMiniGame(dialogueInteractiveEl, () => {
      try { localStorage.setItem('paper_lion_xmas25_queuedone', '1'); } catch (_) {}
      closeDialogue();
      openMarketNow();
    });
    return;
  }

  sound.playChime();
  activeDialogue = {
    dayObj,
    phase: 'intro',
    step: 0,
    taskDone: false,
  };
  dialogueLayer.classList.remove('hidden');
  renderDialogueStep();
}

function openSimpleMessage(dayObj, speaker, name, text, tagOverride = null, media = null) {
  activeDialogue = {
    dayObj,
    phase: 'simple',
    step: 0,
    tagOverride,
    media,
    simpleLines: [{ speaker, name, text }],
  };
  dialogueLayer.classList.remove('hidden');
  renderDialogueStep();
}

function markerY(egg) {
  return egg.y - (egg.markerOffset || (egg.id === 'panelka' ? 78 : 32)) + Math.round(2*Math.sin(tick/22));
}

function openEasterEgg(egg) {
  if (!state.discoveries.includes(egg.id)) {
    state.discoveries.push(egg.id);
    care.joy();
    saveState();
  }
  sound.playChime();
  openSimpleMessage(
    null,
    egg.speaker,
    egg.name,
    egg.text,
    egg.tag,
    egg.image
      ? {
          image: egg.image,
          fullImage: egg.fullImage || egg.image,
          caption: egg.imageCaption || egg.label,
          title: egg.tag,
        }
      : null
  );
  if(egg.eve)activeMiniGameCleanup=openWinterFind(dialogueInteractiveEl,egg,text=>{
    stopTypewriter();dialogueTextEl.textContent=text;sound.playChime();
  },state);
  if(egg.art)activeMiniGameCleanup=openPostcard(dialogueInteractiveEl,egg,text=>{
    stopTypewriter();
    dialogueTextEl.textContent=text;
    sound.playChime();
  });
}

function startLionWelcome() {
  sound.playChime();
  activeDialogue = {
    dayObj: null,
    phase: 'lion_welcome',
    step: 0,
    simpleLines: LION_WELCOME_DIALOGUE,
  };
  dialogueLayer.classList.remove('hidden');
  renderDialogueStep();
}

function interactSnowActivity(kind) {
  const cfg = SNOW_ACTIVITIES[kind];
  if (kind === 'snowman') {
    if (!state.builtSnowman) {
      state.builtSnowman = true;
      care.joy();
      saveState();
      sound.playStarUnlocked();
      openSimpleMessage(null, 'anya', 'Аня', cfg.buildText, 'ЗИМНЯЯ ЗАБАВА · СНЕГОВИК ⛄');
    } else {
      sound.playChime();
      openSimpleMessage(null, 'anya', 'Аня', cfg.afterText, 'СНЕГОВИК ⛄');
    }
  } else if (kind === 'angel') {
    if (!state.madeAngel) {
      state.madeAngel = true;
      care.joy();
      saveState();
      sound.playStarUnlocked();
      openSimpleMessage(null, 'anya', 'Аня', cfg.buildText, 'ЗИМНЯЯ ЗАБАВА · СНЕЖНЫЙ АНГЕЛ ❄️');
    } else {
      sound.playChime();
      openSimpleMessage(null, 'anya', 'Аня', cfg.afterText, 'СНЕЖНЫЙ АНГЕЛ ❄️');
    }
  }
}

function openCinemaBarDialogue() {
  sound.playChime();
  activeDialogue = {
    dayObj: null,
    phase: 'cinema_bar',
    barStep: 'popcorn',
  };
  dialogueLayer.classList.remove('hidden');
  renderCinemaBarStep();
}

function renderCinemaBarStep() {
  if (!activeDialogue || activeDialogue.phase !== 'cinema_bar') return;
  dialogueInteractiveEl.innerHTML = '';
  btnNextDialogue.classList.add('hidden');
  drawPortrait(portraitCanvas, 'anya');

  if (activeDialogue.barStep === 'popcorn') {
    dialogueDayTagEl.textContent = 'КИНОБАР · ПОПКОРН';
    speakerNameEl.textContent = 'Аня у бара 🍿';
    dialogueTextEl.textContent = 'Что возьмём похрустеть на сеанс?';
    CINEMA_POPCORN.forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      btn.textContent = p.label;
      btn.addEventListener('click', () => {
        cinemaScene.popcorn = p;
        sound.playChime();
        activeDialogue.barStep = 'drink';
        renderCinemaBarStep();
      });
      dialogueInteractiveEl.appendChild(btn);
    });
  } else {
    dialogueDayTagEl.textContent = 'КИНОБАР · НАПИТОК';
    speakerNameEl.textContent = 'Аня у бара 🥤';
    dialogueTextEl.textContent = `Отлично, берём с ${cinemaScene.popcorn.note}! А что попить?`;
    CINEMA_DRINKS.forEach((d) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      btn.textContent = d.label;
      btn.addEventListener('click', () => {
        cinemaScene.drink = d;
        sound.playChime();
        closeDialogue();
        openSimpleMessage(
          null,
          'lion',
          'Бумажный лев',
          `Идеальный набор: с ${cinemaScene.popcorn.note} и ${cinemaScene.drink.note}! Пошли к дверям «ЗАЛ №1» справа — сеанс вот-вот начнётся!`,
          'КИНОБАР · ГОТОВО'
        );
      });
      dialogueInteractiveEl.appendChild(btn);
    });
  }
}

function startCinemaScreeningFromHall() {
  const day6 = ADVENT_DAYS.find((d) => d.day === 6);
  if (!day6) return;
  activeDialogue = {
    dayObj: day6,
    phase: 'task',
    step: 0,
    taskDone: false,
  };
  dialogueLayer.classList.remove('hidden');
  renderDialogueStep();
}

function handleCinemaHotspot(id) {
  if (id === 'bar') {
    openCinemaBarDialogue();
  } else if (id === 'posters') {
    sound.playChime();
    openSimpleMessage(
      null,
      'colleague',
      'Никита',
      'На стене висит золотая классика: «Челюсти», «Отель „Гранд Будапешт“» и «Матрица» (с живым цифровым дождём!). А в Зале №1 сегодня наша секретная подборка из 7 кадров!',
      'АФИШИ КИНОТЕАТРА'
    );
  } else if (id === 'hall_door') {
    if (!cinemaScene.popcorn || !cinemaScene.drink) {
      sound.playWrong();
      openSimpleMessage(
        null,
        'lion',
        'Бумажный лев',
        'Стой-стой! А попкорн и напиток?! Сначала подойди к стойке кинобара слева — без них в зал не пускают!',
        'КИНОТЕАТР «СНОБ»'
      );
      return;
    }
    sound.playChime();
    enterCinemaHall(cinemaScene);
    openSimpleMessage(
      null,
      'colleague',
      'Никита',
      'Ого, почти аншлаг! Вон в среднем ряду осталось ровно 3 свободных кресла — для тебя, меня и Бумажного льва. Пошли садиться!',
      'ЗАЛ №1'
    );
  } else if (id === 'exit') {
    sound.playChime();
    cinemaScene.active = false;
  } else if (id === 'back_lobby') {
    sound.playChime();
    enterCinemaLobby(cinemaScene);
  } else if (id === 'sweaty') {
    sound.playWrong();
    openSimpleMessage(
      null,
      'anya',
      'Аня',
      'Фух… от этого мужика реально за три метра пахнет потом! Ну конечно, свободные места остались строго рядом с ним.',
      'ЗАЛ №1 · СОСЕД'
    );
  } else if (id === 'seats') {
    cinemaScene.seated = true;
    sound.playChime();
    activeDialogue = {
      dayObj: null,
      phase: 'cinema_seated',
      step: 0,
    };
    dialogueLayer.classList.remove('hidden');
    dialogueDayTagEl.textContent = 'ЗАЛ №1 · СВЕТ ГАСНЕТ';
    dialogueInteractiveEl.innerHTML = '';
    btnNextDialogue.classList.add('hidden');
    drawPortrait(portraitCanvas, 'anya');
    speakerNameEl.textContent = 'Аня';
    startTypewriter(
      `Мы с Никитой и Львом уселись с ${cinemaScene.popcorn.note} и ${cinemaScene.drink.note}… и прямо слева от меня сидит ТОТ САМЫЙ мужик, от которого мощно пахнет потом. Классика похода в кино! Ладно, свет гаснет — смотрим 7 кадров!`
    );
    const goBtn = document.createElement('button');
    goBtn.type = 'button';
    goBtn.className = 'btn-primary';
    goBtn.style.alignSelf = 'flex-start';
    goBtn.textContent = '🎬 Начать сеанс (7 кадров)';
    goBtn.addEventListener('click', () => {
      closeDialogue();
      startCinemaScreeningFromHall();
    });
    dialogueInteractiveEl.appendChild(goBtn);
  }
}

function handleBookshopHotspot(id) {
  if (id === 'exit') {
    sound.playChime();
    bookshopScene.active = false;
    return;
  }

  if (id === 'table') {
    if (bookshopScene.carriedBooks.length < 2 && !isDayCompleted(7)) {
      sound.playWrong();
      openSimpleMessage(
        null,
        'lion',
        'Бумажный лев',
        'Подожди, ты правда уйдёшь из книжной лавки почти с пустыми руками?! Походи по полкам с табличкой «КНИГА!» и набери хотя бы 2 книжки, которые сможешь унести!',
        'КНИЖНАЯ ЛАВКА'
      );
      return;
    }
    const day7 = ADVENT_DAYS.find((d) => d.day === 7);
    if (!day7) return;
    sound.playChime();
    activeDialogue = {
      dayObj: day7,
      phase: 'task',
      step: 0,
      taskDone: false,
    };
    dialogueLayer.classList.remove('hidden');
    renderDialogueStep();
    return;
  }

  // Picking up one of the 5 tempting books!
  const book = BOOKSHOP_BOOKS.find((b) => b.id === id);
  if (book) {
    const already = bookshopScene.carriedBooks.some((cb) => cb.id === book.id);
    if (already) {
      sound.playChime();
      openSimpleMessage(null, 'anya', 'Аня', book.alreadyText, 'В ТВОИХ РУКАХ 📚');
      return;
    }
    bookshopScene.carriedBooks.push(book);
    const totalW = getCarriedWeight(bookshopScene).toFixed(1);
    const count = bookshopScene.carriedBooks.length;
    sound.playChime();

    let extra = '';
    if (count === 3) {
      extra = `\n\nНикита: «Ань, у тебя в руках уже ${totalW} кг! Ты уверена, что донесёшь?»`;
    } else if (count === 4) {
      extra = `\n\nАня: «Руки уже отваливаются (${totalW} кг!!), но я их не брошу! Никита, подержи хоть две… ладно, сама донесу!»`;
    } else if (count === 5) {
      extra = `\n\nБумажный лев: «ВСЕ 5 КНИГ (${totalW} кг)!! Ты официально чемпион по уносу книжек! Скорее тащи эту башню на стол в центре, пока не рухнула!»`;
    } else if (count === 2) {
      extra = `\n\n(В руках уже ${totalW} кг — можешь набрать ещё или уже нести стопку на стол в центре!)`;
    }

    openSimpleMessage(
      null,
      'anya',
      'Аня',
      `${book.takeText}${extra}`,
      `КНИГА ${count} / ${BOOKSHOP_BOOKS.length} · ${totalW} КГ`
    );
  }
}

function handleElvenHotspot(id) {
  if (id === 'portal') {
    sound.playChime();
    elvenScene.active = false;
    return;
  }
  if (id === 'kids') {
    sound.playChime();
    openSimpleMessage(
      null,
      'anya',
      'Марта и Лев (Эльфы!)',
      '«Мам, смотри, мы тоже эльфы!! Марта уже чуть не пролила волшебное какао на эльфийский замок, а Лев нашёл легендарный деревянный меч +10 к хаосу!»\n\nАня: «Даже в Героях Меча и Магии вы неисправимы… но такие классные!»',
      'ЭЛЬФЫ МАРТА И ЛЕВ 🧝‍♀️🧝‍♂️'
    );
    return;
  }
  if (id === 'obelisk') {
    sound.playChime();
    elvenScene.obeliskVisited = true;
    openSimpleMessage(
      null,
      'lion',
      'Бумажный лев',
      'Ты прикоснулась к Обелиску Мудрости! Получено эльфийское благословение: +2 к Вкусу, +5 к защите от плохих текстов и +100 к бодрости!',
      'ОБЕЛИСК МУДРОСТИ 💎'
    );
    return;
  }
  if (id === 'chest') {
    if (elvenScene.chestOpened) {
      sound.playChime();
      openSimpleMessage(null, 'lion', 'Бумажный лев', 'Сундук уже пуст — сокровища надёжно припрятаны!', 'СУНДУК HoMM3');
      return;
    }
    sound.playChime();
    activeDialogue = {
      dayObj: null,
      phase: 'elven_chest',
    };
    dialogueLayer.classList.remove('hidden');
    dialogueDayTagEl.textContent = 'СУНДУК С СОКРОВИЩАМИ (HoMM3)';
    dialogueInteractiveEl.innerHTML = '';
    btnNextDialogue.classList.add('hidden');
    drawPortrait(portraitCanvas, 'lion');
    speakerNameEl.textContent = 'Сундук HoMM3 💰';
    dialogueTextEl.textContent = 'Классический выбор из «Героев Меча и Магии III»! Что заберёшь из сундука?';

    const opts = [
      { label: '💰 +1000 Золота (на новые книги и кофе!)', msg: 'Мудрый выбор! +1000 золота в копилку на редкие книжки и вкусный кофе!' },
      { label: '✨ +500 Опыта (к снобизму и уровню Эльфийки!)', msg: 'Опыт получен! Эльфийский снобизм вышел на новый уровень!' },
    ];
    opts.forEach((o) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      btn.textContent = o.label;
      btn.addEventListener('click', () => {
        elvenScene.chestOpened = true;
        sound.playStarUnlocked();
        closeDialogue();
        openSimpleMessage(null, 'lion', 'Бумажный лев', o.msg, 'СОКРОВИЩЕ ПОЛУЧЕНО!');
      });
      dialogueInteractiveEl.appendChild(btn);
    });
    return;
  }
  if (id === 'boss') {
    const day8 = ADVENT_DAYS.find((d) => d.day === 8);
    if (!day8) return;
    sound.playChime();
    activeDialogue = {
      dayObj: day8,
      phase: 'task',
      step: 0,
      taskDone: false,
    };
    dialogueLayer.classList.remove('hidden');
    renderDialogueStep();
  }
}

function handlePalaceHotspot(id) {
  if (id === 'exit_road') {
    sound.playChime();
    palaceScene.active = false;
    return;
  }
  if (id === 'planetarium') {
    sound.playChime();
    palaceScene.visitedPlanetarium = true;
    openSimpleMessage(
      null,
      'anya',
      'Аня',
      'Помнишь, как я здесь работала и показывала тебе Дворец пионеров? Мы тогда просто пошли прогуляться — и в итоге проговорили несколько часов подряд обо всём на свете!',
      'КУПОЛ ПЛАНЕТАРИЯ · ПЕРВАЯ ПРОГУЛКА 🔭'
    );
    return;
  }
  if (id === 'gallery') {
    sound.playChime();
    palaceScene.visitedGallery = true;
    openSimpleMessage(
      null,
      'colleague',
      'Никита',
      'Через эти огромные окна 1962 года видно Зимний сад с настоящими пальмами под тремя белыми куполами! Идеальная советская модернистская эстетика.',
      'СТЕКЛЯННАЯ ГАЛЕРЕЯ И ЗИМНИЙ САД 🌴'
    );
    return;
  }
  if (id === 'maze_entrance') {
    const day9 = ADVENT_DAYS.find((d) => d.day === 9);
    if (!day9) return;
    sound.playChime();
    activeDialogue = {
      dayObj: day9,
      phase: 'task',
      step: 0,
      taskDone: false,
    };
    dialogueLayer.classList.remove('hidden');
    renderDialogueStep();
  }
}

function handleChristmasMarketHotspot(id) {
  if (id === 'post_exit') {
    sound.playChime();
    if (xmasMarketScene.stamps.size >= 5) {
      const day25 = ADVENT_DAYS.find((d) => d.day === 25);
      xmasMarketScene.active = false;
      if (day25 && !isDayCompleted(25)) {
        completeDay(25);
        activeDialogue = { dayObj: day25, phase: 'outro', step: 0, taskDone: true };
        dialogueLayer.classList.remove('hidden');
        dialogueLayer.classList.remove('fullscreen-mode');
        renderDialogueStep();
      } else {
        openSimpleMessage(
          null,
          'lion',
          'Бумажный лев',
          'Все 5 марок Рождества мира уже в твоём паспорте! В любой момент можно вернуться на ярмарку и переиграть любой павильон.',
          'ПОЧТА РОЖДЕСТВА · 5 / 5 ★'
        );
      }
      return;
    }
    xmasMarketScene.active = false;
    return;
  }

  const info = COUNTRIES[id];
  if (!info) return;
  sound.playChime();
  if (activeMiniGameCleanup) {
    activeMiniGameCleanup();
    activeMiniGameCleanup = null;
  }
  activeDialogue = {
    dayObj: { day: 25, dateLabel: '25 декабря', locationName: `${info.flag} ${info.country} · ${info.title}`, intro: [], outro: [] },
    phase: 'simple',
    step: 0,
    taskDone: false,
  };
  dialogueLayer.classList.remove('hidden');
  dialogueLayer.classList.add('fullscreen-mode');
  dialogueDayTagEl.textContent = `ЯРМАРКА МИРА · ${info.flag} ${info.country.toUpperCase()}`;
  drawPortrait(portraitCanvas, 'anya');
  speakerNameEl.textContent = `${info.flag} ${info.country}`;
  dialogueTextEl.textContent = '';
  btnNextDialogue.classList.add('hidden');
  dialogueInteractiveEl.innerHTML = '';

  activeMiniGameCleanup = mountCountryMiniGame(dialogueInteractiveEl, id, (doneId) => {
    xmasMarketScene.stamps.add(doneId);
    saveMarketStamps(xmasMarketScene.stamps);
    closeDialogue();
    if (xmasMarketScene.stamps.size >= 5 && !isDayCompleted(25)) {
      openSimpleMessage(
        null,
        'lion',
        'Бумажный лев',
        'УРА!! Все 5 марок мира собраны (Исландия, Германия, Каталония, Норвегия и Япония)! Подойди к Главной Почте слева внизу — там тебя ждёт огонёк 25 декабря!',
        'ВСЕ 5 МАРОК СОБРАНЫ ★'
      );
    }
  });
}

function handleGes2Hotspot(id) {
  if (id === 'exit_road') {
    sound.playChime();
    ges2Scene.active = false;
    return;
  }
  if (id === 'venus') {
    sound.playChime();
    openSimpleMessage(
      null,
      'lion',
      'Палеолитическая Венера (20 000 лет)',
      'Аня (суббота): «Невероятно, что этой фигурке 20 тысяч лет — и она стоит в одном зале с бананом на скотче!»\n\nЗаписка Никиты (вчера): «Подошёл, восхитился, потом пошёл искать Упоротого лиса.»',
      'ГЭС-2 · ЭКСПОНАТ №1 🗿'
    );
    return;
  }
  if (id === 'beuys') {
    sound.playChime();
    openSimpleMessage(
      null,
      'colleague',
      '«Войлочный костюм» Йозефа Бойса (Объект №10)',
      'Никита: «Моё новое пальтишко?) Я запомнил твой рассказ про войлочный костюм Бойса как убежище от внешнего мира — и твой ответ на детскую карту выставки: 1) 100% шерсть, 2) моё пальто (и флиска! как второй защитный слой от зла и плохого настроения)!»\n\nАня: «И ещё про „Как объяснять картины мёртвому зайцу“ — на экскурсиях с гидом я обычно чувствую себя именно этим зайцем 😂 Но пальто тебе правда очень идёт!»',
      'ГЭС-2 · ОБЪЕКТ №10 · ЙОЗЕФ БОЙС 🧥',
      {
        image: 'assets/ges2-beuys-8bit.png',
        fullImage: 'assets/ges2-beuys-full.jpg',
        caption: '«Войлочный костюм» Йозефа Бойса · Объект №10 в ГЭС-2 (кликни, чтобы увеличить!)',
        title: '«Войлочный костюм» Йозефа Бойса · ГЭС-2',
      }
    );
    return;
  }
  if (id === 'fox') {
    sound.playChime();
    openSimpleMessage(
      null,
      'anya',
      '«Упоротый лис» Адель Морс',
      'Аня (суббота): «Вживую его взгляд пробирает ещё сильнее, чем на мемах из 2012 года 😂»\n\nЗаписка Никиты (вчера): «Лицо примерно такое же, как у нас обоих в пятницу после 18:00.»',
      'ГЭС-2 · ЭКСПОНАТ №2 🦊'
    );
    return;
  }
  if (id === 'clay') {
    sound.playChime();
    openSimpleMessage(
      null,
      'colleague',
      '«Большая глина № 4» Урса Фишера',
      'Аня (суббота): «Уменьшенная версия той самой глины с Болотной — в миниатюре выглядит даже уютно!»\n\nЗаписка Никиты (вчера): «Классика московских споров об искусстве — куда же без неё.»',
      'ГЭС-2 · ЭКСПОНАТ №3 🪨'
    );
    return;
  }
  if (id === 'peter') {
    sound.playChime();
    openSimpleMessage(
      null,
      'lion',
      'Пётр I Зураба Церетели (миниатюра)',
      'Аня (суббота): «Когда Пётр не 98 метров в высоту, он внезапно очень милый сувенир.»\n\nЗаписка Никиты (вчера): «Соседство Петра I, Венеры и Банана — чистейший кураторский постмодерн!»',
      'ГЭС-2 · ЭКСПОНАТ №4 ⚓'
    );
    return;
  }
  if (id === 'banana') {
    const day11 = ADVENT_DAYS.find((d) => d.day === 11);
    if (!day11) return;
    sound.playChime();
    activeDialogue = {
      dayObj: day11,
      phase: 'task',
      step: 0,
      taskDone: false,
    };
    dialogueLayer.classList.remove('hidden');
    renderDialogueStep();
  }
}

function startFenceDialogue() {
  if (state.climbedFence) {
    sound.playChime();
    openSimpleMessage(
      null,
      TINY_FENCE.afterClimb.speaker,
      TINY_FENCE.afterClimb.name,
      TINY_FENCE.afterClimb.text,
      'ЛЕГЕНДАРНЫЙ МАЛЕНЬКИЙ ЗАБОР'
    );
    return;
  }
  sound.playChime();
  activeDialogue = {
    dayObj: null,
    phase: 'fence_intro',
    step: 0,
    simpleLines: TINY_FENCE.intro,
  };
  dialogueLayer.classList.remove('hidden');
  renderDialogueStep();
}

function triggerFenceHop() {
  closeDialogue();
  sound.playChime();
  player.targetX = null;
  player.targetY = null;
  player.pendingDay = null;
  player.pendingAction = null;
  fenceHop = {
    startX: player.x,
    startY: player.y,
    endX: TINY_FENCE.x,
    endY: TINY_FENCE.y + 18,
    frame: 0,
    total: 22,
  };
}

function interactWithCompanionLadybug() {
  sound.playLadybugRiff();
  const fact = LADYBUG_FACTS[ladybug.factIdx % LADYBUG_FACTS.length];
  ladybug.factIdx++;
  openSimpleMessage(
    null,
    'ladybug',
    'Божья коровка ♪',
    fact,
    'ПИТОМЕЦ · БЕСПИЛОТНИК БОГА'
  );
}

function closeDialogue() {
  stopTypewriter();
  if (activeMiniGameCleanup) {
    activeMiniGameCleanup();
    activeMiniGameCleanup = null;
  }
  activeDialogue = null;
  dialogueLayer.classList.remove('fullscreen-mode');
  dialogueLayer.classList.add('hidden');
  dialogueInteractiveEl.innerHTML = '';
}

function renderDialogueStep() {
  if (!activeDialogue) return;
  const { dayObj, phase, step } = activeDialogue;

  if (phase === 'lion_welcome') {
    dialogueDayTagEl.textContent = 'ЗНАКОМСТВО · 1 ДЕКАБРЯ';
    dialogueInteractiveEl.innerHTML = '';
    btnNextDialogue.classList.remove('hidden');
    const line = activeDialogue.simpleLines[step];
    drawPortrait(portraitCanvas, line.speaker);
    speakerNameEl.textContent = line.name;
    startTypewriter(line.text);
    btnNextDialogue.textContent =
      step === activeDialogue.simpleLines.length - 1 ? 'Пошли к Станции №1 ▸' : 'Дальше ▸';
    return;
  }

  if (phase === 'fence_intro') {
    dialogueDayTagEl.textContent = 'ПРЕПЯТСТВИЕ НА ДОРОГЕ';
    dialogueInteractiveEl.innerHTML = '';
    const line = activeDialogue.simpleLines[step];
    drawPortrait(portraitCanvas, line.speaker);
    speakerNameEl.textContent = line.name;
    startTypewriter(line.text);
    const isLast = step === activeDialogue.simpleLines.length - 1;
    if (isLast) {
      btnNextDialogue.classList.add('hidden');
      const climbBtn = document.createElement('button');
      climbBtn.className = 'btn-primary';
      climbBtn.style.alignSelf = 'flex-start';
      climbBtn.textContent = '🪜 Попытаться перелезть';
      climbBtn.addEventListener('click', triggerFenceHop);
      dialogueInteractiveEl.appendChild(climbBtn);
    } else {
      btnNextDialogue.classList.remove('hidden');
      btnNextDialogue.textContent = 'Дальше ▸';
    }
    return;
  }

  dialogueDayTagEl.textContent = activeDialogue.tagOverride
    ? activeDialogue.tagOverride
    : `СТАНЦИЯ ${dayObj.day} · ${dayObj.dateLabel} · ${dayObj.locationName}`;
  dialogueInteractiveEl.innerHTML = '';
  btnNextDialogue.classList.remove('hidden');

  if (phase === 'simple') {
    const line = activeDialogue.simpleLines[0];
    drawPortrait(portraitCanvas, line.speaker);
    speakerNameEl.textContent = line.name;
    startTypewriter(line.text);
    if (activeDialogue.media) {
      const m = activeDialogue.media;
      const row = document.createElement('div');
      row.className = 'easter-art-row';
      row.innerHTML = `
        <img class="easter-art-thumb" src="${m.image}" alt="${m.title}" title="Нажми, чтобы увеличить" />
        <div class="easter-art-caption">🔍 ${m.caption}</div>
      `;
      row.querySelector('.easter-art-thumb').addEventListener('click', () => {
        openLightbox(m.fullImage, m.title, line.text);
      });
      dialogueInteractiveEl.appendChild(row);
    }
    btnNextDialogue.textContent = 'Понятно';
    return;
  }

  if (phase === 'intro') {
    const line = dayObj.intro[step];
    drawPortrait(portraitCanvas, line.speaker);
    speakerNameEl.textContent = line.name;
    startTypewriter(line.text);
    btnNextDialogue.textContent = 'Дальше ▸';
    return;
  }

  if (phase === 'task') {
    renderTask(dayObj);
    return;
  }

  if (phase === 'outro') {
    dialogueLayer.classList.remove('fullscreen-mode');
    const line = dayObj.outro[step];
    drawPortrait(portraitCanvas, line.speaker);
    speakerNameEl.textContent = line.name;
    startTypewriter(line.text);
    btnNextDialogue.textContent =
      step === dayObj.outro.length - 1 ? 'Зажечь звезду ★' : 'Дальше ▸';
  }
}

function renderTask(dayObj) {
  const task = dayObj.task;
  btnNextDialogue.classList.add('hidden');
  stopTypewriter();

  if (task.type === 'choice') {
    drawPortrait(portraitCanvas, task.speaker || 'anya');
    speakerNameEl.textContent = task.speakerName || 'Твой ход';
    dialogueTextEl.textContent = task.prompt;

    if (task.audioCue === 'ladybug') {
      if (task.autoPlayCue) {
        sound.playLadybugRiff();
      }
      const cueBtn = document.createElement('button');
      cueBtn.className = 'btn-pixel';
      cueBtn.style.alignSelf = 'flex-start';
      cueBtn.style.marginBottom = '4px';
      cueBtn.textContent = task.audioButtonLabel || '🎵 Включить 8-битный мотив';
      cueBtn.addEventListener('click', () => {
        sound.playLadybugRiff();
      });
      dialogueInteractiveEl.appendChild(cueBtn);
    }

    const feedbackEl = document.createElement('div');
    feedbackEl.className = 'feedback-line hidden';

    task.options.forEach((opt) => {
      const btn = document.createElement('button');
      btn.className = 'choice-btn';
      btn.textContent = opt.label;
      btn.addEventListener('click', () => {
        feedbackEl.textContent = opt.reply;
        feedbackEl.classList.remove('hidden');
        if (opt.correct) {
          btn.classList.add('correct');
          sound.playChime();
          dialogueInteractiveEl.querySelectorAll('.choice-btn').forEach((b) => (b.disabled = true));
          activeDialogue.taskDone = true;
          btnNextDialogue.classList.remove('hidden');
          btnNextDialogue.textContent = 'Продолжить ▸';
        } else {
          btn.classList.add('wrong');
          sound.playWrong();
        }
      });
      dialogueInteractiveEl.appendChild(btn);
    });
    dialogueInteractiveEl.appendChild(feedbackEl);
  } else if (task.type === 'coffee_catch') {
    drawPortrait(portraitCanvas, 'anya');
    speakerNameEl.textContent = 'Электроника ☕';
    dialogueTextEl.textContent = task.prompt;
    if (activeMiniGameCleanup) {
      activeMiniGameCleanup();
      activeMiniGameCleanup = null;
    }
    activeMiniGameCleanup = mountCoffeeGame(dialogueInteractiveEl, () => {
      activeDialogue.taskDone = true;
      btnNextDialogue.classList.remove('hidden');
      btnNextDialogue.textContent = 'Забрать справку и звезду ★';
    });
  } else if (task.type === 'krylatskoye_climb') {
    drawPortrait(portraitCanvas, 'anya');
    speakerNameEl.textContent = 'Крылатское ’81 🍁';
    dialogueTextEl.textContent = task.prompt;
    if (activeMiniGameCleanup) {
      activeMiniGameCleanup();
      activeMiniGameCleanup = null;
    }
    activeMiniGameCleanup = mountKrylatskoyeGame(dialogueInteractiveEl, () => {
      activeDialogue.taskDone = true;
      btnNextDialogue.classList.remove('hidden');
      btnNextDialogue.textContent = 'Забрать звезду на вершине ★';
    });
  } else if (task.type === 'wardrobe_mahjong') {
    dialogueLayer.classList.add('fullscreen-mode');
    drawPortrait(portraitCanvas, 'anya');
    speakerNameEl.textContent = 'Примерочная 🧣';
    dialogueTextEl.textContent = task.prompt;
    if (activeMiniGameCleanup) {
      activeMiniGameCleanup();
      activeMiniGameCleanup = null;
    }
    activeMiniGameCleanup = mountMahjongGame(dialogueInteractiveEl, () => {
      activeDialogue.taskDone = true;
      btnNextDialogue.classList.remove('hidden');
      btnNextDialogue.textContent = 'Забрать индульгенцию ★';
    });
  } else if (task.type === 'wall_wash') {
    drawPortrait(portraitCanvas, 'anya');
    speakerNameEl.textContent = 'Свежий ремонт 🫧';
    dialogueTextEl.textContent = task.prompt;
    if (activeMiniGameCleanup) {
      activeMiniGameCleanup();
      activeMiniGameCleanup = null;
    }
    activeMiniGameCleanup = mountWallWashGame(dialogueInteractiveEl, () => {
      activeDialogue.taskDone = true;
      btnNextDialogue.classList.remove('hidden');
      btnNextDialogue.textContent = 'Забрать звезду чистоты ★';
    });
  } else if (task.type === 'cinema_quiz') {
    dialogueLayer.classList.add('fullscreen-mode');
    drawPortrait(portraitCanvas, 'anya');
    speakerNameEl.textContent = 'Кинотеатр «Сноб» 🎬';
    dialogueTextEl.textContent = task.prompt;
    if (activeMiniGameCleanup) {
      activeMiniGameCleanup();
      activeMiniGameCleanup = null;
    }
    activeMiniGameCleanup = mountCinemaQuizGame(
      dialogueInteractiveEl,
      () => {
        activeDialogue.taskDone = true;
        btnNextDialogue.classList.remove('hidden');
        btnNextDialogue.textContent = 'Забрать билет киносноба ★';
      },
      (src, title, fact) => openLightbox(src, title, fact),
      { skipPreShow: true }
    );
  } else if (task.type === 'bookshop_puzzle') {
    dialogueLayer.classList.add('fullscreen-mode');
    drawPortrait(portraitCanvas, 'lion');
    speakerNameEl.textContent = 'Бумажный лев 🧩';
    dialogueTextEl.textContent = task.prompt;
    if (activeMiniGameCleanup) {
      activeMiniGameCleanup();
      activeMiniGameCleanup = null;
    }
    activeMiniGameCleanup = mountBookshopPuzzle(
      dialogueInteractiveEl,
      task.image,
      (theme) => applySiteTheme(theme),
      () => {
        activeDialogue.taskDone = true;
        btnNextDialogue.classList.remove('hidden');
        btnNextDialogue.textContent = 'Забрать звезду и сохранить стиль ★';
      }
    );
  } else if (task.type === 'elf_rpg') {
    dialogueLayer.classList.add('fullscreen-mode');
    drawPortrait(portraitCanvas, 'anya');
    speakerNameEl.textContent = 'Эльфийка Аня 🧝‍♀️';
    dialogueTextEl.textContent = task.prompt;
    if (activeMiniGameCleanup) {
      activeMiniGameCleanup();
      activeMiniGameCleanup = null;
    }
    activeMiniGameCleanup = mountElfRpgBattle(dialogueInteractiveEl, () => {
      activeDialogue.taskDone = true;
      btnNextDialogue.classList.remove('hidden');
      btnNextDialogue.textContent = 'Забрать лут и звезду ★';
    });
  } else if (task.type === 'palace_maze') {
    dialogueLayer.classList.add('fullscreen-mode');
    drawPortrait(portraitCanvas, 'anya');
    speakerNameEl.textContent = 'Аня-Экскурсовод 🏛️';
    dialogueTextEl.textContent = task.prompt;
    if (activeMiniGameCleanup) {
      activeMiniGameCleanup();
      activeMiniGameCleanup = null;
    }
    activeMiniGameCleanup = mountPalaceMazeGame(dialogueInteractiveEl, () => {
      activeDialogue.taskDone = true;
      btnNextDialogue.classList.remove('hidden');
      btnNextDialogue.textContent = 'Выйти на Воробьёвы горы и забрать звезду ★';
    });
  } else if (task.type === 'mario_million') {
    dialogueLayer.classList.add('fullscreen-mode');
    drawPortrait(portraitCanvas, 'anya');
    speakerNameEl.textContent = 'Super Anya Bros. 🍄';
    dialogueTextEl.textContent = task.prompt;
    if (activeMiniGameCleanup) {
      activeMiniGameCleanup();
      activeMiniGameCleanup = null;
    }
    activeMiniGameCleanup = mountMarioGame(dialogueInteractiveEl, () => {
      activeDialogue.taskDone = true;
      btnNextDialogue.classList.remove('hidden');
      btnNextDialogue.textContent = 'Забрать миллион и звезду ★';
    });
  } else if (task.type === 'banana_ges2') {
    dialogueLayer.classList.add('fullscreen-mode');
    drawPortrait(portraitCanvas, 'anya');
    speakerNameEl.textContent = 'Куратор Аня 🍌';
    dialogueTextEl.textContent = task.prompt;
    if (activeMiniGameCleanup) {
      activeMiniGameCleanup();
      activeMiniGameCleanup = null;
    }
    activeMiniGameCleanup = mountBananaGame(dialogueInteractiveEl, () => {
      activeDialogue.taskDone = true;
      btnNextDialogue.classList.remove('hidden');
      btnNextDialogue.textContent = 'Продать за $6,2M и забрать звезду ★';
    });
  } else if (task.type === 'moorhuhn') {
    dialogueLayer.classList.add('fullscreen-mode');
    drawPortrait(portraitCanvas, 'anya');
    speakerNameEl.textContent = 'Снайпер Аня 🎯';
    dialogueTextEl.textContent = task.prompt;
    if (activeMiniGameCleanup) {
      activeMiniGameCleanup();
      activeMiniGameCleanup = null;
    }
    activeMiniGameCleanup = mountMoorhuhnGame(dialogueInteractiveEl, () => {
      activeDialogue.taskDone = true;
      btnNextDialogue.classList.remove('hidden');
      btnNextDialogue.textContent = 'Забрать приз тира и звезду ★';
    });
  } else if (task.type === 'tetris24') {
    dialogueLayer.classList.add('fullscreen-mode');
    drawPortrait(portraitCanvas, 'anya');
    speakerNameEl.textContent = 'Тетрис 24 декабря';
    dialogueTextEl.textContent = task.prompt;
    if (activeMiniGameCleanup) {
      activeMiniGameCleanup();
      activeMiniGameCleanup = null;
    }
    activeMiniGameCleanup = mountTetrisGame(dialogueInteractiveEl, () => {
      activeDialogue.taskDone = true;
      btnNextDialogue.classList.remove('hidden');
      btnNextDialogue.textContent = '★ Забрать огонёк 24 декабря';
    });
  } else if (task.type === 'redpen') {
    drawPortrait(portraitCanvas, 'anya');
    speakerNameEl.textContent = 'Шеф-редактор';
    dialogueTextEl.textContent = task.prompt;

    const card = document.createElement('div');
    card.className = 'redpen-card';
    const feedbackEl = document.createElement('div');
    feedbackEl.className = 'feedback-line hidden';

    let remaining = task.segments.filter((s) => s.cliche).length;

    task.segments.forEach((seg) => {
      if (seg.text) {
        card.appendChild(document.createTextNode(seg.text));
      } else {
        const span = document.createElement('span');
        span.className = 'cliche-word';
        span.textContent = seg.cliche;
        span.title = 'Кликни, чтобы поправить';
        span.addEventListener('click', () => {
          if (span.classList.contains('fixed')) return;
          span.classList.add('fixed');
          span.textContent = seg.replacement;
          sound.playChime();
          remaining--;
          if (remaining === 0) {
            feedbackEl.textContent = task.doneReply;
            feedbackEl.classList.remove('hidden');
            activeDialogue.taskDone = true;
            btnNextDialogue.classList.remove('hidden');
            btnNextDialogue.textContent = 'Сдать в печать ▸';
          }
        });
        card.appendChild(span);
      }
    });

    dialogueInteractiveEl.appendChild(card);
    dialogueInteractiveEl.appendChild(feedbackEl);
  } else if (task.type === 'theme_pick') {
    drawPortrait(portraitCanvas, 'lion');
    speakerNameEl.textContent = 'Бумажный лев';
    dialogueTextEl.textContent = task.prompt;

    const feedbackEl = document.createElement('div');
    feedbackEl.className = 'feedback-line hidden';

    task.options.forEach((opt) => {
      const btn = document.createElement('button');
      btn.className = 'choice-btn';
      btn.textContent = opt.label;
      btn.addEventListener('click', () => {
        applySiteTheme(opt.value);
        dialogueInteractiveEl.querySelectorAll('.choice-btn').forEach((b) => b.classList.remove('correct'));
        btn.classList.add('correct');
        sound.playChime();
        feedbackEl.textContent = opt.reply;
        feedbackEl.classList.remove('hidden');
        activeDialogue.taskDone = true;
        btnNextDialogue.classList.remove('hidden');
        btnNextDialogue.textContent = 'Сохранить выбор ▸';
      });
      dialogueInteractiveEl.appendChild(btn);
    });
    dialogueInteractiveEl.appendChild(feedbackEl);
  } else if (task.type === 'finale_button') {
    drawPortrait(portraitCanvas, 'lion');
    speakerNameEl.textContent = 'Маяк Бумажного льва';
    dialogueTextEl.textContent = 'Все огни собрались в одной точке. Готова открыть финал?';

    const btn = document.createElement('button');
    btn.className = 'btn-primary';
    btn.textContent = task.buttonLabel;
    btn.addEventListener('click', () => {
      completeDay(dayObj);
      closeDialogue();
      openSitePrototype();
    });
    dialogueInteractiveEl.appendChild(btn);
  }
}

function advanceDialogue() {
  if (!activeDialogue) return;

  if (isTyping()) {
    finishTypewriter();
    return;
  }

  const { dayObj, phase, step } = activeDialogue;

  if (phase === 'lion_welcome') {
    if (step + 1 < activeDialogue.simpleLines.length) {
      activeDialogue.step++;
      renderDialogueStep();
    } else {
      state.metLion = true;
      saveState();
      closeDialogue();
    }
    return;
  }

  if (phase === 'fence_intro') {
    if (step + 1 < activeDialogue.simpleLines.length) {
      activeDialogue.step++;
      renderDialogueStep();
    } else {
      triggerFenceHop();
    }
    return;
  }

  if (phase === 'simple') {
    closeDialogue();
    return;
  }

  if (phase === 'intro') {
    if (step + 1 < dayObj.intro.length) {
      activeDialogue.step++;
      renderDialogueStep();
    } else {
      activeDialogue.phase = 'task';
      renderDialogueStep();
    }
    return;
  }

  if (phase === 'task') {
    if (!activeDialogue.taskDone) return;
    if (dayObj.outro && dayObj.outro.length > 0) {
      activeDialogue.phase = 'outro';
      activeDialogue.step = 0;
      renderDialogueStep();
    } else {
      completeDay(dayObj);
      closeDialogue();
    }
    return;
  }

  if (phase === 'outro') {
    if (step + 1 < dayObj.outro.length) {
      activeDialogue.step++;
      renderDialogueStep();
    } else {
      completeDay(dayObj);
      closeDialogue();
      if (dayObj.day === 6 && cinemaScene.active) {
        cinemaScene.active = false;
        cinemaScene.seated = false;
      }
      if (dayObj.day === 7 && bookshopScene.active) {
        bookshopScene.active = false;
      }
      if (dayObj.day === 8 && elvenScene.active) {
        elvenScene.active = false;
      }
      if (dayObj.day === 9 && palaceScene.active) {
        palaceScene.active = false;
      }
      if (dayObj.day === 11 && ges2Scene.active) {
        ges2Scene.active = false;
      }
    }
  }
}

// Helper: draw a shaded cobblestone path segment
function drawPathSegment(x1, y1, x2, y2, width = 18) {
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Snow-pressed edge shadow
  ctx.strokeStyle = '#9bb0d4';
  ctx.lineWidth = width + 4;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  // Main slate-blue cobblestone road
  ctx.strokeStyle = '#6c7a9c';
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  // Subtle center snow/stone highlight
  ctx.strokeStyle = '#8b99ba';
  ctx.lineWidth = width - 8;
  ctx.setLineDash([4, 6]);
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  ctx.restore();
}

// World rendering (with smooth vertical camera, or indoor Cinema / Bookshop scene!)
function renderWorld(still=false) {
  // An unfinished case must not keep the city in blackout after the 14th.
  const missing=still || (state.case14 && state.case14.stage!=='done' && (inBureau || caseNight()));
  if (cinemaScene.active) {
    renderCinemaScene(ctx, cinemaScene, tick);
    return;
  }
  if (bookshopScene.active) {
    renderBookshopScene(ctx, bookshopScene, tick, isDayCompleted(7));
    return;
  }
  if (elvenScene.active) {
    renderElvenScene(ctx, elvenScene, tick, isDayCompleted(8));
    return;
  }
  if (palaceScene.active) {
    renderPalaceScene(ctx, palaceScene, tick, isDayCompleted(9));
    return;
  }
  if (ges2Scene.active) {
    renderGes2Scene(ctx, ges2Scene, tick, isDayCompleted(11));
    return;
  }
  if (xmasMarketScene.active) {
    renderChristmasMarket(ctx, xmasMarketScene, tick, isDayCompleted(25));
    return;
  }
  ctx.imageSmoothingEnabled = false;
  ctx.save();
  ctx.translate(0, -Math.round(camY));

  // 1. Deep twilight winter sky at the top of the cliff
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 114);
  skyGrad.addColorStop(0, '#080e24');
  skyGrad.addColorStop(0.55, '#142045');
  skyGrad.addColorStop(1, '#293b69');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, VIEW_W, 114);

  // Soft glowing moon halo + crescent moon (To the Moon tribute!)
  const moonGlow = ctx.createRadialGradient(54, 34, 4, 54, 34, 44);
  moonGlow.addColorStop(0, 'rgba(255, 244, 196, 0.32)');
  moonGlow.addColorStop(1, 'rgba(255, 244, 196, 0)');
  ctx.fillStyle = moonGlow;
  ctx.beginPath();
  ctx.arc(54, 34, 44, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#fff5cc';
  ctx.beginPath();
  ctx.arc(54, 34, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#101a3b';
  ctx.beginPath();
  ctx.arc(59, 31, 10, 0, Math.PI * 2);
  ctx.fill();

  // Ambient twinkling stars
  for (const s of ambientStars) {
    const a = 0.25 + 0.55 * Math.abs(Math.sin(tick * 0.03 + s.phase));
    ctx.fillStyle = `rgba(225, 236, 255, ${a})`;
    ctx.fillRect(s.x, s.y, 1, 1);
  }

  // Advent constellation stars (light up as stations are completed!)
  for (const d of ADVENT_DAYS) {
    const done = isDayCompleted(d.day);
    if (done) {
      const pulse = 0.7 + 0.3 * Math.sin(tick * 0.08 + d.day);
      ctx.fillStyle = `rgba(255, 224, 130, ${pulse * 0.42})`;
      ctx.fillRect(d.starX - 3, d.starY - 3, 7, 7);
      ctx.fillStyle = '#fff6cc';
      ctx.fillRect(d.starX - 2, d.starY, 5, 1);
      ctx.fillRect(d.starX, d.starY - 2, 1, 5);
    } else {
      ctx.fillStyle = 'rgba(180, 196, 230, 0.25)';
      ctx.fillRect(d.starX, d.starY, 1, 1);
    }
  }

  // Distant layered snowy mountain & pine silhouette ridge
  ctx.fillStyle = '#1b294d';
  ctx.beginPath();
  ctx.moveTo(0, 106);
  ctx.lineTo(70, 82);
  ctx.lineTo(148, 96);
  ctx.lineTo(234, 74);
  ctx.lineTo(318, 94);
  ctx.lineTo(408, 78);
  ctx.lineTo(480, 98);
  ctx.lineTo(480, 116);
  ctx.lineTo(0, 116);
  ctx.closePath();
  ctx.fill();

  if (camY < 106) skyline(ctx, tick);
  // 2. Shaded snowy terrain (top to bottom)
  const snowGrad = ctx.createLinearGradient(0, 106, 0, WORLD_H);
  snowGrad.addColorStop(0, '#d8e6fa');
  snowGrad.addColorStop(0.5, '#c9daf2');
  snowGrad.addColorStop(1, '#b9cde8');
  ctx.fillStyle = snowGrad;
  ctx.fillRect(0, 106, VIEW_W, WORLD_H - 106);

  // Subtle snowdrifts & shadows for depth
  ctx.fillStyle = '#eef5ff';
  const drifts = [
    [16, 152, 68, 6], [308, 156, 84, 6], [220, 212, 72, 5],
    [40, 326, 62, 5], [372, 344, 70, 6], [86, 444, 68, 5],
    [280, 470, 80, 6], [62, 540, 90, 6],
  ];
  for (const [dx, dy, dw, dh] of drifts) {
    ctx.fillRect(dx, dy, dw, dh);
  }
  ctx.fillStyle = '#aec2e3';
  ctx.fillRect(0, 106, VIEW_W, 5);

  // 3. Winding top-to-bottom snowy road (long scenic S-winding road between Day 8 and Day 9!)
  const waypoints = [
    [152, 148],
    [288, 152],
    [248, 192],
    [136, 228],
    [154, 256],
    [214, 282], // Tiny Fence sits right here!
    [214, 316],
    [288, 344], // Station 3
    [350, 404], // Station 4
    [342, 434],
    [146, 464], // Station 5
    [146, 496],
    [336, 524], // Station 6
    [336, 558],
    [164, 584], // Station 7
    [256, 622], // Station 8 (Elven Portal)
    // Long winding valley road with clearing weather, shaped clouds & running gag banter!
    [338, 654],
    [388, 686],
    [270, 714],
    [118, 742],
    [94, 780],
    [228, 808],
    [378, 838],
    [354, 876],
    [188, 902],
    [224, 932],
    [344, 948], // Station 9 (Palace of Pioneers)
    // Wealth Trail: winding golden-coin road from Station 9 to Station 10 ($1M Monopoly)!
    [378, 984],
    [256, 1018],
    [130, 1054],
    [262, 1090],
    [158, 1128], // Station 10 ($1M Monopoly)
    [326, 1186], // Station 11
    [146, 1244], // Station 12
    [332, 1302], // Station 13
    [168, 1358], // Station 14
    ...ADVENT_DAYS.slice(14).map(d => [d.x, d.y+2]),
  ];
  for (let i = 0; i < waypoints.length - 1; i++) {
    drawPathSegment(
      waypoints[i][0],
      waypoints[i][1],
      waypoints[i + 1][0],
      waypoints[i + 1][1]
    );
  }

  // Lookout wooden fence & cozy bench at Station 1 (Top!)
  drawWoodenFence(ctx, 132, 114, 15);
  drawSnowBench(ctx, 206, 126);
  drawSignpost(ctx, 274, 142);

  // Background map Easter eggs & interactive snow activities!
  drawPigeonPuddle(ctx, 210, 194, tick);
  drawPanelka(ctx, 384, 134, tick);
  drawTinyRoadFence(ctx, TINY_FENCE.x, TINY_FENCE.y, state.climbedFence, tick);
  drawDafoeMonument(ctx, 84, 314, tick);
  drawSnowAngelSpot(ctx, SNOW_ACTIVITIES.angel.x, SNOW_ACTIVITIES.angel.y, state.madeAngel, tick);
  drawSnowmanSpot(ctx, SNOW_ACTIVITIES.snowman.x, SNOW_ACTIVITIES.snowman.y, state.builtSnowman, tick);
  drawGrandpaStove(ctx, 248, 556, tick);

  if (camY + VIEW_H >= 960) {
    valley(ctx,still?395:tick,missing);
    storefront(ctx,399,1426);
    if(!state.silva15?.walking)corgi(ctx,356,1432,tick,-1,"sit",.75);
    if(camY+VIEW_H>1880)winterWalk(ctx,still?395:tick,camY,camY+VIEW_H,missing);
    shore(ctx, tick, WORLD_H, isDayCompleted(ADVENT_DAYS.length));
  }
  for (const step of footprints) {
    ctx.fillStyle = 'rgba(57,79,119,' + Math.max(0, .45-(tick-step.time)/500) + ')';
    ctx.fillRect(step.x,step.y,3,2);
  }
  // 4. Cozy buildings along the descent (Cinema at Station 6, Bookshop right at Station 7!)
  drawBuilding(ctx, 'editorial', 362, 342, isDayUnlocked(ADVENT_DAYS[3]), tick);
  drawBuilding(ctx, 'coffee', 56, 402, true, tick);
  drawBuilding(ctx, 'cinema', 356, 464, isDayUnlocked(ADVENT_DAYS[5]), tick);
  drawBuilding(ctx, 'bookshop', 64, 524, isDayUnlocked(ADVENT_DAYS[6]), tick);
  drawBuilding(
    ctx,
    'lighthouse',
    384,
    WORLD_H - 150,
    isDayCompleted(ADVENT_DAYS.length) || isDayUnlocked(ADVENT_DAYS[ADVENT_DAYS.length - 1]),
    tick
  );

  // Animated chimney smoke from Night Editorial Office
  for (const p of smokePuffs) {
    const a = (1 - p.life) * 0.32;
    const r = 2 + p.life * 4;
    ctx.fillStyle = `rgba(225, 235, 252, ${a})`;
    ctx.fillRect(Math.round(p.x - r / 2), Math.round(p.y - r / 2), Math.round(r), Math.round(r));
  }

  // 5. Layered pine trees + glowing festive Christmas trees!
  for (const t of trees) {
    drawPineTree(ctx, t.x, t.y);
  }
  const festiveTrees = [
    { x: 112, y: 138 },
    { x: 320, y: 156 },
    { x: 76, y: 242 },
    { x: 396, y: 318 },
    { x: 196, y: 454 },
    { x: 422, y: 548 },
    { x: 74, y: 690 },
    { x: 428, y: 748 },
    { x: 84, y: 868 },
    { x: 416, y: 924 },
    { x: 110, y: 1044 },
    { x: 396, y: 1136 },
    { x: 96, y: 1212 },
  ];
  for (const ft of festiveTrees) {
    if(missing)drawPineTree(ctx,ft.x,ft.y);else drawFestiveTree(ctx, ft.x, ft.y, tick);
  }

  // Festive glowing string lights draped over the snowy road!
  if(!missing){
  drawStringLights(ctx, 134, 128, 286, 132, tick);
  drawStringLights(ctx, 128, 212, 264, 224, tick);
  drawStringLights(ctx, 140, 354, 336, 366, tick);
  drawStringLights(ctx, 134, 494, 344, 504, tick);
  drawStringLights(ctx, 272, 586, 424, 598, tick);
  drawStringLights(ctx, 120, 728, 368, 738, tick);
  drawStringLights(ctx, 150, 990, 344, 1002, tick);

    if(state.case14?.stage==='done'){
      for(const [x,y] of [[44,194],[278,262],[82,689],[162,870],[167,1209],[185,1342],[206,1480],[164,1930]])
        drawStringLights(ctx,x,y,x+124,y+5,tick);
    }
  }
  // Christmas Plaza & winter wonderland right next to Station 8 and down the road!
  drawChristmasMarket(ctx, 354, 604, tick);
  if(missing)drawPineTree(ctx,424,636,2);else drawGrandChristmasTree(ctx,424,636,tick);
  drawIceRink(ctx, 304, 774, tick);
  if(!missing)drawSantaSleigh(ctx, 84, 922, tick);

  // Candy canes framing the portal & Christmas plaza
  const candyCanes = [
    [226, 616], [286, 616], [316, 618], [392, 620], [326, 940], [174, 1002],
  ];
  for (const [cx, cy] of candyCanes) {
    if(!missing)drawCandyCane(ctx, cx, cy);
  }

  // Magical Elven Portal right at Station 8 (8 декабря)!
  const day8 = ADVENT_DAYS.find((d) => d.day === 8);
  if (day8) {
    drawElvenPortal(ctx, day8.x, day8.y - 2, isDayUnlocked(day8), tick);
  }

  // Mini Moscow Palace of Pioneers pavilion right beside Station 9 (9 декабря)!
  const day9 = ADVENT_DAYS.find((d) => d.day === 9);
  if (day9) {
    drawPalaceExterior(ctx, day9.x + 58, day9.y - 8, isDayUnlocked(day9), tick);
  }

  // Wealth Trail (Day 9 -> Day 10): collectible gold coins, Golden Snowman, Limo & Dream Bank!
  for (const coin of wealthCoins) {
    if (!coin.collected) {
      const bob = Math.round(Math.sin(tick * 0.1 + coin.id) * 1.5);
      drawGoldCoinTrail(ctx, coin.x, coin.y + bob, tick + coin.id * 5);
    }
  }
  drawGoldenSnowman(ctx, 336, 1044, tick);
  drawSnowLimousine(ctx, 368, 1096, tick);

  // Dream Bank ($1M Monopoly Mansion) right beside Station 10!
  const day10 = ADVENT_DAYS.find((d) => d.day === 10);
  if (day10) {
    drawDreamBank(ctx, day10.x - 62, day10.y - 10, isDayUnlocked(day10), tick);
  }

  // White GES-2 House of Culture with 4 iconic blue pipes right beside Station 11!
  const day11 = ADVENT_DAYS.find((d) => d.day === 11);
  if (day11) {
    drawGes2Exterior(ctx, day11.x + 62, day11.y - 8, isDayUnlocked(day11), tick);
  }

  // Festive Carnival Shooting Gallery Booth right beside Station 12!
  const day12 = ADVENT_DAYS.find((d) => d.day === 12);
  if (day12) {
    drawShootingGallery(ctx, day12.x - 58, day12.y - 6, isDayUnlocked(day12), tick);
  }

  // Scenic ambient artifacts between stations along the snowy road!
  drawOutdoorClayArtifact(ctx, 256, 1152);
  drawNewYearPostbox(ctx, 246, 1214, tick);
  drawCoffeeBookBench(ctx, 244, 1274, tick);
  if(!missing)drawFestiveArch(ctx, 252, 1326, tick);
  drawSnowTelescope(ctx, 256, 1936);
  drawPostcards(ctx,tick/60);
  if(!still)for (const egg of discoveriesOnMap) {
    if (egg.eve || state.discoveries.includes(egg.id)) continue;
    const y = markerY(egg);
    ctx.fillStyle = '#47628b';
    ctx.fillRect(egg.x-4,y-4,9,9);
    ctx.fillStyle = '#ffe8b3';
    ctx.fillRect(egg.x-2,y,5,1);
    ctx.fillRect(egg.x,y-2,1,5);
  }

  // Living winter scenes: kids throwing snowballs & someone riding a sled!
  drawSnowballKids(ctx, 368, 238, tick);
  drawSnowballKids(ctx, 108, 496, tick + 42);
  drawSnowballKids(ctx, 392, 848, tick + 19);
  drawSledder(ctx, 348, 464, tick);

  uralStation(ctx,77,1543,tick/60);
  marker(ctx,411,1647);
  floodMark(ctx,tick/60,isDayUnlocked(ADVENT_DAYS[22])&&!missing);
  tetrisMark(ctx,tick/60,isDayUnlocked(ADVENT_DAYS[23])&&!missing);
  christmasPostMark(ctx,tick/60,isDayUnlocked(ADVENT_DAYS[24])&&!missing);
  drawRoadMarketAtmosphere(ctx,tick,camY,city.flying?null:player,city.fields,VIEW_H);
  if(!missing)festivities(ctx,tick,camY,VIEW_H,state,player,city.fields,nightMode,n=>isDayUnlocked(ADVENT_DAYS[n-1]));
  schoolMark(ctx,tick/60,isDayUnlocked(ADVENT_DAYS[26])&&!missing,state.school27);
  mallMarker(ctx,tick/60,state.mall26,isDayUnlocked(ADVENT_DAYS[25])&&!missing);
  marquee(ctx,tick/60,isDayUnlocked(ADVENT_DAYS[21])&&!missing);
  casinoDoor(ctx,tick/60,isDayUnlocked(ADVENT_DAYS[20])&&!missing);
  if(!missing&&state.casino21?.done)casinoLights(ctx,ADVENT_DAYS,tick/60);
  clubMap(ctx,tick/60,state.club20?.done?state.club20.kit:null);
  homeMarker(ctx,state.saturday19?.done,tick/60);
  if(!missing&&state.saturday19?.done){
    ctx.save();ctx.translate(0,WORLD_H-2064);
    lighthouseStars(ctx,state.saturday19.stars,tick/60);ctx.restore();
  }
  ctx.save();ctx.translate(225,1725);ctx.scale(.48,.48);
  pub(ctx,0,0,tick/60,0,isDayUnlocked(ADVENT_DAYS[17]));ctx.restore();
  if(!still && nightMode)twilight(ctx,camY,VIEW_H,ADVENT_DAYS,d=>isDayUnlocked(d)||isDayCompleted(d.day),tick);
  if(!missing&&nightMode)winterLights(ctx,camY,VIEW_H,tick);
  if(missing && !still){
    ctx.fillStyle='rgba(16,28,49,.33)';ctx.fillRect(0,camY,480,VIEW_H);
  }
  if(still){care.draw(ctx,0,WORLD_H,tick,true);ctx.restore();return;}
  care.draw(ctx,camY,VIEW_H,tick);
  if(!missing)city.draw(ctx,tick/60,camY,VIEW_H);
  // 6. Station Lanterns (top to bottom)
  for (const d of ADVENT_DAYS) {
    const done = isDayCompleted(d.day);
    const unlocked = isDayUnlocked(d);
    const pulse = Math.sin(tick * 0.08 + d.day * 1.3);

    // Day 8 already has the big glowing Elven Portal arch instead of a plain lantern!
    if (d.day === 8) {
      const badgeText = done ? '★ ПОРТАЛ · 8' : unlocked ? '✨ ПОРТАЛ · 8' : '🔒 ПОРТАЛ · 8';
      ctx.font = '6px "Press Start 2P", monospace';
      ctx.textAlign = 'center';
      const bw = Math.max(24, badgeText.length * 6 + 8);
      ctx.fillStyle = 'rgba(10, 16, 36, 0.88)';
      ctx.fillRect(Math.round(d.x - bw / 2), d.y - 58, bw, 10);
      ctx.fillStyle = done ? '#a5e8b8' : unlocked ? '#85ffcf' : '#8d99b8';
      ctx.fillText(badgeText, d.x, d.y - 51);
      continue;
    }

    // Warm golden light pool on the snow
    if (unlocked || done) {
      const radius = done ? 22 : 20 + pulse * 3;
      const grad = ctx.createRadialGradient(d.x, d.y - 6, 1, d.x, d.y - 6, radius);
      if (done) {
        grad.addColorStop(0, 'rgba(165, 236, 188, 0.58)');
        grad.addColorStop(1, 'rgba(165, 236, 188, 0)');
      } else {
        grad.addColorStop(0, 'rgba(255, 218, 122, 0.78)');
        grad.addColorStop(1, 'rgba(255, 218, 122, 0)');
      }
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(d.x, d.y - 6, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    // Wrought-iron lantern post
    ctx.fillStyle = '#1e2538';
    ctx.fillRect(d.x - 1, d.y - 12, 2, 13);
    ctx.fillRect(d.x - 3, d.y, 6, 2);

    // Lantern glass
    ctx.fillStyle = done ? '#a5e8b8' : unlocked ? '#ffe38f' : '#65708c';
    ctx.fillRect(d.x - 3, d.y - 16, 6, 6);
    ctx.fillStyle = '#181e30';
    ctx.fillRect(d.x - 4, d.y - 17, 8, 1);
    ctx.fillRect(d.x - 4, d.y - 10, 8, 1);

    // Station badge above lantern
    const badgeText = done ? `★ ${d.day}` : unlocked ? `${d.day} дек` : `🔒 ${d.day}`;
    ctx.font = '6px "Press Start 2P", monospace';
    ctx.textAlign = 'center';
    const bw = Math.max(24, badgeText.length * 6 + 6);
    ctx.fillStyle = 'rgba(10, 16, 36, 0.84)';
    ctx.fillRect(Math.round(d.x - bw / 2), d.y - 29, bw, 10);
    ctx.fillStyle = done ? '#a5e8b8' : unlocked ? '#f7d584' : '#8d99b8';
    ctx.fillText(badgeText, d.x, d.y - 22);
  }

  // Click destination ripple
  if (player.targetX !== null && player.targetY !== null) {
    ctx.strokeStyle = 'rgba(244, 207, 122, 0.65)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(player.targetX, player.targetY, 4 + Math.sin(tick * 0.2) * 1.5, 0, Math.PI * 2);
    ctx.stroke();
  }

  // 7. Characters (depth-sorted: Anya + Paper Lion only — clean & uncluttered!)
  const jumpOffset = fenceHop
    ? Math.round(Math.sin((fenceHop.frame / fenceHop.total) * Math.PI) * 34)
    : 0;
  const shiver=care.cold && tick%150<(care.frozen?95:42) ?
    Math.round(Math.sin(tick*1.7)*(care.frozen?2:1)) : 0;
  const skip=care.happy && player.walkFrame ? Math.max(0,Math.sin(tick/5)*3) : 0;
  const leap=care.radiant?Math.abs(Math.sin(tick*.14))*8:0;
  const emerald=state.ural16?.unlocked && state.ural16.wear && !missing && !nightMode;
  if(emerald)lizard(ctx,player.x+12*player.dir,player.y+6,tick/60);
  const nightOut=state.friday18?.outfit&&!missing;
  const vest=state.walk17?.vest&&!nightMode&&!missing&&!nightOut;
  const today=december22();
  const act22=lionShow(missing?0:today);
  const worldActors = [
    { y: lion.y, draw: () => {
      ctx.save();
      if(act22){
        const x=lion.x,y=lion.y-leap-5;
        ctx.translate(x,y-act22.jump);ctx.rotate(act22.angle);ctx.translate(-x,-y);
      }
      pet.draw(ctx,tick,leap);if(vest)helmet(ctx,lion.x,lion.y-leap);else if(state.case14?.hat||missing)cap(ctx,Math.round(lion.x),Math.round(lion.y-leap),state.case14.verdict===3);ctx.restore();} },
    { y: player.y, draw: () => {
      if(!missing&&city.flight(ctx,tick/60))return;
      if(!missing&&state.school27?.wear&&state.school27.house!=null){
        pupil(ctx,player.x+shiver,player.y-jumpOffset-skip,player.walkFrame,player.dir,state.school27.house,tick/60,1,state.school27.wand);
        return;
      }
      (nightOut?evening:vest?hiVis:emerald?mistress:state.case14?.wear?detective:drawAnyaSprite)(ctx, player.x+shiver, player.y - jumpOffset - skip, player.walkFrame, player.dir);
      if(today)collar(ctx,player.x+shiver,player.y-jumpOffset-skip,player.walkFrame,player.dir);
    } },
  ];
  if(state.silva15?.walking)worldActors.push({y:silva.y,draw:()=>silva.draw(ctx)});
  worldActors.sort((a, b) => a.y - b.y);
  for (const act of worldActors) act.draw();
  if(!fenceHop) care.feeling(ctx,tick);

  // Waiting speech bubble above Paper Lion until Anya talks to him
  if (!state.metLion) {
    const bob = Math.round(Math.sin(tick * 0.12) * 2);
    ctx.fillStyle = 'rgba(10, 16, 36, 0.88)';
    ctx.fillRect(Math.round(lion.x - 16), Math.round(lion.y - 24 + bob), 32, 10);
    ctx.fillStyle = '#f7d584';
    ctx.font = '6px "Press Start 2P", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('Привет!', Math.round(lion.x), Math.round(lion.y - 17 + bob));
  }

  // Ladybug only hovers at Station 1 before Day 1 is completed (removed as following companion)
  if (!isDayCompleted(1)) {
    drawLadybugSprite(ctx, ladybug.x, ladybug.y, tick, true);
  }

  // Floating "+$125k" popups when Anya collects gold coins on the Wealth Trail!
  for (const p of coinPopups) {
    ctx.save();
    ctx.globalAlpha = Math.min(1, p.life / 18);
    ctx.font = 'bold 8px Inter, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#141008';
    ctx.fillText(p.text, Math.round(p.x) + 1, Math.round(p.y) + 1);
    ctx.fillStyle = '#ffe066';
    ctx.fillText(p.text, Math.round(p.x), Math.round(p.y));
    ctx.restore();
  }

  // Drifting recognizable shaped clouds over the clear valley (Day 8 -> Day 9+)!
  const weatherClear = Math.max(0, Math.min(1, (camY + VIEW_H * 0.5 - 640) / 130));
  if (weatherClear > 0.02) {
    for (const c of shapedClouds) {
      drawShapedCloud(ctx, c.x, c.y, c.shape, 0.86 * weatherClear);
    }
  }

  // Live walking speech bubbles (Day 8 -> Day 9 running gag & cloud comments!)
  function drawWalkBubble(anchorX, anchorY, speakerLabel, text, accent) {
    ctx.save();
    ctx.font = 'bold 7.5px Inter, -apple-system, sans-serif';
    const full = speakerLabel ? `${speakerLabel}: ${text}` : text;
    const padX = 7;
    const textW = ctx.measureText(full).width;
    const boxW = Math.min(VIEW_W - 16, Math.ceil(textW + padX * 2));
    const boxH = 16;
    const bx = Math.max(8, Math.min(VIEW_W - boxW - 8, Math.round(anchorX - boxW / 2)));
    const by = Math.round(anchorY - 38);

    ctx.fillStyle = 'rgba(12, 18, 38, 0.92)';
    ctx.beginPath();
    ctx.roundRect(bx, by, boxW, boxH, 5);
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 1;
    ctx.stroke();

    // Pointer triangle
    const tx = Math.max(bx + 8, Math.min(bx + boxW - 8, Math.round(anchorX)));
    ctx.fillStyle = 'rgba(12, 18, 38, 0.92)';
    ctx.beginPath();
    ctx.moveTo(tx - 3, by + boxH);
    ctx.lineTo(tx + 3, by + boxH);
    ctx.lineTo(tx, by + boxH + 4);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#fff6df';
    ctx.textAlign = 'center';
    ctx.fillText(full, bx + boxW / 2, by + 10.5);
    ctx.restore();
  }

  const thought=care.thought();
  if(act22){
    const who=act22.anya?player:lion;
    drawWalkBubble(who.x,who.y-32,act22.anya?'Аня':'Лев',act22.line,act22.anya?'#ffafce':'#ffdc84');
  } else if(thought) {
    drawWalkBubble(player.x,player.y-22,'Аня',thought,'#ffe8b3');
  } else if (cloudBubble) {
    drawWalkBubble(player.x, player.y, 'Аня', cloudBubble.text, '#85ffcf');
  } else if (activeBanter) {
    const st = activeBanter.stop;
    if (activeBanter.phase === 1) {
      drawWalkBubble(lion.x, lion.y, 'Лев', st.line, '#f7d584');
    } else {
      drawWalkBubble(player.x, player.y, 'Аня', st.anyaReply, '#ff9aa2');
    }
  }

  ctx.restore();

  // 8. Screen-space Weather: WILD BLIZZARD on Stations 1–8 -> CALM, CLEAR, BRIGHT WINTER SKY after Station 8!
  const flakeLimit = Math.round(210 - weatherClear * 178); // 210 blizzard -> 32 gentle calm flakes
  for (let i = 0; i < flakeLimit; i++) {
    const f = snowflakes[i];
    const a = f.alpha * (1 - weatherClear * 0.35);
    ctx.fillStyle = `rgba(242, 248, 255, ${a.toFixed(2)})`;
    ctx.fillRect(Math.round(f.x), Math.round(f.y), f.r, f.r);
  }

  if(!missing)streetSnow(ctx,tick,camY,VIEW_H);

  // Fast diagonal blizzard wind gusts fade away completely as weather clears!
  if (weatherClear < 0.95) {
    ctx.strokeStyle = `rgba(226, 240, 255, ${(0.18 * (1 - weatherClear)).toFixed(3)})`;
    ctx.lineWidth = 1;
    for (const w of windStreaks) {
      ctx.beginPath();
      ctx.moveTo(w.x, w.y);
      ctx.lineTo(w.x - w.len, w.y + w.len * 0.42);
      ctx.stroke();
    }
  }

  // Subtle frosty blizzard mist fades into soft warm sunlit clarity in the valley!
  const mistPulse = (0.05 + 0.04 * Math.sin(tick * 0.03)) * (1 - weatherClear);
  if (mistPulse > 0.005) {
    ctx.fillStyle = `rgba(215, 232, 255, ${mistPulse.toFixed(3)})`;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  }
  if (!nightMode && weatherClear > 0.05) {
    const sunGlow = ctx.createRadialGradient(VIEW_W * 0.82, 26, 10, VIEW_W * 0.82, 26, 220);
    sunGlow.addColorStop(0, `rgba(255, 244, 200, ${(0.22 * weatherClear).toFixed(3)})`);
    sunGlow.addColorStop(1, 'rgba(255, 244, 200, 0)');
    ctx.fillStyle = sunGlow;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  }

  const vigAlpha = (0.44 - weatherClear * 0.24).toFixed(2);
  const vig = ctx.createRadialGradient(VIEW_W / 2, VIEW_H / 2, VIEW_H * 0.42, VIEW_W / 2, VIEW_H / 2, Math.hypot(VIEW_W, VIEW_H) * 0.62);
  vig.addColorStop(0, 'rgba(8, 12, 28, 0)');
  vig.addColorStop(1, `rgba(8, 12, 28, ${vigAlpha})`);
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);

  // On-screen Gold Coin Counter while walking the Wealth Trail (Day 9 -> Day 10)!
  if (player.y > 950 && player.y < 1155) {
    const gotCount = wealthCoins.filter((c) => c.collected).length;
    const totalUsd = gotCount * 125000;
    const label =
      gotCount === wealthCoins.length
        ? '💰 СОБРАН $1 000 000! ПОШЛИ В БАНК!'
        : `💰 СОБРАНО: $${totalUsd.toLocaleString('ru-RU')} / $1 000 000`;
    ctx.save();
    ctx.font = 'bold 7.5px Inter, -apple-system, sans-serif';
    const tw = ctx.measureText(label).width;
    const bw = Math.ceil(tw + 16);
    const bx = Math.round((VIEW_W - bw) / 2);
    const by = 8;
    ctx.fillStyle = 'rgba(14, 24, 20, 0.88)';
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, 16, 6);
    ctx.fill();
    ctx.strokeStyle = gotCount === wealthCoins.length ? '#85ffcf' : '#ffd166';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = gotCount === wealthCoins.length ? '#a5ffd6' : '#ffe082';
    ctx.textAlign = 'center';
    ctx.fillText(label, VIEW_W / 2, by + 10.5);
    ctx.restore();
  }
}

// Game update loop
function update() {
  tick++;

  const canMove =
    gameStarted &&
    !fenceHop &&
    !activeDialogue &&
    albumModal.classList.contains('hidden') &&
    siteModal.classList.contains('hidden');

  if (cinemaScene.active) {
    updateCinemaScene(cinemaScene, keys, canMove, tick, handleCinemaHotspot);
    if (cinemaScene.nearSpot && canMove) {
      interactLabelEl.textContent = cinemaScene.nearSpot.label;
      interactHintEl.classList.remove('hidden');
    } else {
      interactHintEl.classList.add('hidden');
    }
    return;
  }

  if (bookshopScene.active) {
    updateBookshopScene(bookshopScene, keys, canMove, tick, handleBookshopHotspot);
    if (bookshopScene.nearSpot && canMove) {
      interactLabelEl.textContent = bookshopScene.nearSpot.label;
      interactHintEl.classList.remove('hidden');
    } else {
      interactHintEl.classList.add('hidden');
    }
    return;
  }

  if (elvenScene.active) {
    updateElvenScene(elvenScene, keys, canMove, tick, handleElvenHotspot);
    if (elvenScene.nearSpot && canMove) {
      interactLabelEl.textContent = elvenScene.nearSpot.label;
      interactHintEl.classList.remove('hidden');
    } else {
      interactHintEl.classList.add('hidden');
    }
    return;
  }

  if (palaceScene.active) {
    updatePalaceScene(palaceScene, keys, canMove, tick, handlePalaceHotspot);
    if (palaceScene.nearSpot && canMove) {
      interactLabelEl.textContent = palaceScene.nearSpot.label;
      interactHintEl.classList.remove('hidden');
    } else {
      interactHintEl.classList.add('hidden');
    }
    return;
  }

  if (ges2Scene.active) {
    updateGes2Scene(ges2Scene, keys, canMove, tick, handleGes2Hotspot);
    if (ges2Scene.nearSpot && canMove) {
      interactLabelEl.textContent = ges2Scene.nearSpot.label;
      interactHintEl.classList.remove('hidden');
    } else {
      interactHintEl.classList.add('hidden');
    }
    return;
  }

  if (xmasMarketScene.active) {
    updateChristmasMarket(xmasMarketScene, keys, canMove, tick, handleChristmasMarketHotspot);
    if (xmasMarketScene.nearSpot && canMove) {
      interactLabelEl.textContent = xmasMarketScene.nearSpot.label;
      interactHintEl.classList.remove('hidden');
    } else {
      interactHintEl.classList.add('hidden');
    }
    return;
  }

  // Wild blizzard snow update with gusting wind
  const gust = Math.sin(tick * 0.025) * 0.65;
  for (const f of snowflakes) {
    f.y += f.vy;
    f.x += f.vx - gust;
    if (f.y > VIEW_H) {
      f.y = -2;
      f.x = Math.random() * VIEW_W;
    }
    if (f.x < -4) f.x = VIEW_W + 2;
    if (f.x > VIEW_W + 4) f.x = -2;
  }

  for (const w of windStreaks) {
    w.x -= w.speed + Math.abs(gust);
    w.y += w.speed * 0.42;
    if (w.x < -40 || w.y > VIEW_H + 20) {
      w.x = Math.random() * (VIEW_W + 80);
      w.y = -15 - Math.random() * 40;
    }
  }

  // Chimney smoke
  for (const p of smokePuffs) {
    p.life += 0.008;
    p.y -= 0.22;
    p.x += Math.sin(tick * 0.04 + p.life * 6) * 0.12;
    if (p.life >= 1) {
      p.life = 0;
      p.x = 416;
      p.y = 338;
    }
  }

  // Effortless 0.5-second hop over the legendary tiny fence!
  if (fenceHop) {
    fenceHop.frame++;
    const t = Math.min(1, fenceHop.frame / fenceHop.total);
    player.x = fenceHop.startX + (fenceHop.endX - fenceHop.startX) * t;
    player.y = fenceHop.startY + (fenceHop.endY - fenceHop.startY) * t;
    if (fenceHop.frame >= fenceHop.total) {
      fenceHop = null;
      state.climbedFence = true;
      saveState();
      sound.playStarUnlocked();
      openSimpleMessage(
        null,
        TINY_FENCE.afterClimb.speaker,
        TINY_FENCE.afterClimb.name,
        TINY_FENCE.afterClimb.text,
        'ЛЕГЕНДАРНЫЙ МАЛЕНЬКИЙ ЗАБОР'
      );
    }
  }

  if (canMove) {
    const walkingSpeed=care.stories.resting?0:city.flying?3.6:player.speed*care.speed*getRoadCrowdSpeedFactor(player.x, player.y);
    let dx = 0;
    let dy = 0;

    if (keys['ArrowLeft'] || keys['KeyA']) dx -= 1;
    if (keys['ArrowRight'] || keys['KeyD']) dx += 1;
    if (keys['ArrowUp'] || keys['KeyW']) dy -= 1;
    if (keys['ArrowDown'] || keys['KeyS']) dy += 1;

    if (dx !== 0 || dy !== 0) {
      player.targetX = null;
      player.targetY = null;
      player.pendingDay = null;
      player.pendingAction = null;
      const len = Math.hypot(dx, dy);
      dx = (dx / len) * walkingSpeed;
      dy = (dy / len) * walkingSpeed;
    } else if (player.targetX !== null && player.targetY !== null) {
      const distX = player.targetX - player.x;
      const distY = player.targetY - player.y;
      const dist = Math.hypot(distX, distY);
      if (dist <= 4) {
        player.targetX = null;
        player.targetY = null;
        if (player.pendingAction?.stop) {
          const {stop}=player.pendingAction;
          player.pendingAction=null;
          care.open(stop);
        } else if (player.pendingAction === 'lion') {
          player.pendingAction = null;
          startLionWelcome();
        } else if (player.pendingAction === 'fence') {
          player.pendingAction = null;
          startFenceDialogue();
        } else if (player.pendingAction === 'snowman' || player.pendingAction === 'angel') {
          const kind = player.pendingAction;
          player.pendingAction = null;
          interactSnowActivity(kind);
        } else if (player.pendingAction && player.pendingAction.easterEgg) {
          const egg = player.pendingAction.easterEgg;
          player.pendingAction = null;
          openEasterEgg(egg);
        } else if (player.pendingDay) {
          const targetDay = player.pendingDay;
          player.pendingDay = null;
          startDayDialogue(targetDay);
        }
      } else {
        dx = (distX / dist) * walkingSpeed;
        dy = (distY / dist) * walkingSpeed;
      }
    }

    if (dx !== 0 || dy !== 0) {
      if (Math.abs(dx) > 0.1) player.dir = dx > 0 ? 1 : -1;
      const nextX = Math.max(20, Math.min(VIEW_W - 20, player.x + dx));
      let nextY = Math.max(126, Math.min(WORLD_H - 18, player.y + dy));
      // Gentle block at the Tiny Fence until she climbs it!
      if (!state.climbedFence && player.y <= TINY_FENCE.y - 8 && nextY > TINY_FENCE.y - 8) {
        nextY = TINY_FENCE.y - 8;
        if (player.targetY !== null) {
          player.targetX = TINY_FENCE.x;
          player.targetY = nextY;
          player.pendingDay = null;
          player.pendingAction = 'fence';
        }
      }
      const distanceMoved=Math.hypot(nextX-player.x,nextY-player.y);
      care.step(distanceMoved*(city.flying?.5:1),nextY);
      pet.step(distanceMoved);
      player.x = nextX;
      player.y = nextY;

      player.walkTimer++;
      if (player.walkTimer % 6 === 0) {
        footprints.push({ x: Math.round(player.x)+(player.walkTimer%12 ? 2 : -3), y:Math.round(player.y),time:tick });
        if (footprints.length > 32) footprints.shift();
      }
      if (player.walkTimer % 7 === 0) {
        player.walkFrame = (player.walkFrame + 1) % 4;
      }
      if (tick % 45 === 0) saveState();
    } else {
      player.walkFrame = 0;
    }
  }

  // Smooth To the Moon camera follow
  const desiredCamY = Math.max(0, Math.min(WORLD_H - VIEW_H, player.y - VIEW_H * 0.52));
  camY += (desiredCamY - camY) * 0.08;

  // Companion Nikita removed from outdoor road per user preference
  nikitaWalker.active = false;

  // Drift recognizable shaped clouds slowly left-to-right across the clearing valley
  for (const c of shapedClouds) {
    c.x += c.speed;
    if (c.x > VIEW_W + 46) c.x = -46;
  }

  // Trigger running-gag road banter (Day 8 -> Day 9 & Wealth Trail Day 9 -> Day 10)
  if (canMove && player.y > 645 && player.y < 1118) {
    for (const stop of ROAD_BANTER_STOPS) {
      if (!triggeredRoadBanter.has(stop.id) && Math.abs(player.y - stop.y) < 18) {
        triggeredRoadBanter.add(stop.id);
        activeBanter = { phase: 1, timer: 155, stop };
        sound.playChime();
        break;
      }
    }
  }
  if (activeBanter) {
    activeBanter.timer--;
    if (activeBanter.timer <= 0) {
      if (activeBanter.phase === 1) {
        activeBanter.phase = 2;
        activeBanter.timer = 165;
        sound.playChime();
      } else {
        activeBanter = null;
      }
    }
  }
  if (cloudBubble) {
    cloudBubble.timer--;
    if (cloudBubble.timer <= 0) cloudBubble = null;
  }

  // Collectible gold coins along the Day 9 -> Day 10 Wealth Trail!
  for (const coin of wealthCoins) {
    if (!coin.collected && Math.hypot(player.x - coin.x, player.y - coin.y) < 20) {
      coin.collected = true;
      state.coins.push(coin.id);
      saveState();
      const gotCount = wealthCoins.filter((c) => c.collected).length;
      if (gotCount === wealthCoins.length) {
        sound.playStarUnlocked();
        coinPopups.push({ x: coin.x, y: coin.y - 10, text: '+$1 000 000! 💰', life: 70 });
        cloudBubble = { text: 'Ого, ровно $1 000 000! Пошли в Банк Мечты! 💸', timer: 190 };
      } else {
        sound.playChime();
        coinPopups.push({ x: coin.x, y: coin.y - 10, text: '+$125 000 🪙', life: 48 });
      }
    }
  }
  for (let i = coinPopups.length - 1; i >= 0; i--) {
    coinPopups[i].y -= 0.4;
    coinPopups[i].life--;
    if (coinPopups[i].life <= 0) coinPopups.splice(i, 1);
  }

  // Flying Ladybug animation:
  // Before Day 1 is completed -> circles & sings around Station 1!
  // After Day 1 is completed  -> flutters behind Anya as a clickable companion!
  if (isDayCompleted(1)) {
    const targetBugX = player.x - player.dir * 26 + Math.cos(tick * 0.07) * 8;
    const targetBugY = player.y - 16 + Math.sin(tick * 0.11) * 5;
    ladybug.x += (targetBugX - ladybug.x) * 0.08;
    ladybug.y += (targetBugY - ladybug.y) * 0.08;
  } else {
    const s1 = ADVENT_DAYS[0];
    ladybug.x = s1.x + Math.cos(tick * 0.055) * 16;
    ladybug.y = s1.y - 18 + Math.sin(tick * 0.11) * 6;
  }

  // Proximity to waiting Paper Lion, Tiny Road Fence, station lantern, or background Easter egg
  nearLion = !state.metLion && Math.hypot(player.x - lion.x, player.y - lion.y) < 30;
  nearFence = Math.hypot(player.x - TINY_FENCE.x, player.y - TINY_FENCE.y) < 32;

  nearDay = null;
  let bestDist = 30;
  for (const d of ADVENT_DAYS) {
    const dist = Math.hypot(player.x - d.x, player.y - d.y);
    if (dist < bestDist) {
      bestDist = dist;
      nearDay = d;
    }
  }

  nearStop=care.near();
  nearEasterEgg = null;
  for (const egg of discoveriesOnMap) {
    if (Math.hypot(player.x - egg.x, player.y - egg.y) < egg.radius + 14) {
      nearEasterEgg = egg;
      break;
    }
  }

  nearSnowActivity = null;
  if (Math.hypot(player.x - SNOW_ACTIVITIES.snowman.x, player.y - SNOW_ACTIVITIES.snowman.y) < 34) {
    nearSnowActivity = 'snowman';
  } else if (Math.hypot(player.x - SNOW_ACTIVITIES.angel.x, player.y - SNOW_ACTIVITIES.angel.y) < 34) {
    nearSnowActivity = 'angel';
  }

  if (nearLion && canMove) {
    interactLabelEl.textContent = 'Поговорить с Бумажным львом';
    interactHintEl.classList.remove('hidden');
  } else if (nearFence && !state.climbedFence && canMove) {
    interactLabelEl.textContent = 'Перелезть через «огромный» забор';
    interactHintEl.classList.remove('hidden');
  } else if (nearDay && canMove) {
    const unlocked = isDayUnlocked(nearDay);
    interactLabelEl.textContent = unlocked
      ? `Станция ${nearDay.day}: ${nearDay.locationName}`
      : `Станция ${nearDay.day} (откроется ${nearDay.dateLabel})`;
    interactHintEl.classList.remove('hidden');
  } else if (nearStop && canMove) {
    interactLabelEl.textContent=nearStop.name;
    interactHintEl.classList.remove('hidden');
  } else if (nearSnowActivity && canMove) {
    const cfg = SNOW_ACTIVITIES[nearSnowActivity];
    const done = nearSnowActivity === 'snowman' ? state.builtSnowman : state.madeAngel;
    interactLabelEl.textContent = done ? cfg.labelAfter : cfg.labelBefore;
    interactHintEl.classList.remove('hidden');
  } else if (nearEasterEgg && canMove) {
    interactLabelEl.textContent = nearEasterEgg.label;
    interactHintEl.classList.remove('hidden');
  } else {
    interactHintEl.classList.add('hidden');
  }
}

let nightMode;
function loop() {
  city.sync();
  if(city.open){requestAnimationFrame(loop);return;}
  const night=isNight();
  if(nightMode!==night){
    nightMode=night;
    document.body.classList.toggle('after-dark',night);
    drawPortrait(document.querySelector('#anya-care canvas'),'anya');
    if(!gameStarted)drawCover();
    if(speakerNameEl.textContent==='Аня')drawPortrait(portraitCanvas,'anya');
  }
  if(!care.paused && !pet.paused && needsOutage())beginOutage();
  if (inFeast || inTV || inPress || inSchool || inMall || inFlood || inShow || inCasino || inClub || inFlat || inFriday || onDetour || inUral || inStore || inBureau || inConcert || care.paused || pet.paused) {
    if(speakingBeforeCase){tick++;renderWorld();}
    care.stories.suspend();
    requestAnimationFrame(loop);
    return;
  }
  care.show(gameStarted && !indoors());
  if(care.paused){
    for(const code in keys)keys[code]=false;
    requestAnimationFrame(loop);
    return;
  }
  const height = indoors() ? 270 : Math.max(270, Math.min(960, Math.round(VIEW_W * canvas.clientHeight / Math.max(1, canvas.clientWidth))));
  if (height !== VIEW_H) {
    canvas.height = VIEW_H = height;
    camY = Math.max(0, Math.min(WORLD_H-VIEW_H, player.y-VIEW_H/2));
  }
  update();
  pet.tick(gameStarted && !indoors());
  silva.update(canVisit()&&!pet.paused&&!care.paused);
  renderWorld();
  if(canVisit())care.border(ctx,VIEW_W,VIEW_H,tick);
  requestAnimationFrame(loop);
}

// Input handlers
window.addEventListener('keydown', (e) => {
  if (inFeast || inTV || inPress || inSchool || inMall || inFlood || inShow || inCasino || inClub || inFlat || inFriday || onDetour || inUral || inStore || inBureau || inConcert || care.paused || pet.paused) return;
  if(city.open)return;
  if((e.code==='KeyM'||e.code==='Escape'&&city.aiming)&&!e.repeat&&canVisit()&&state.school27?.done){e.preventDefault();city.toggle();return;}
  if(e.code==='Escape')silva.cancel();
  if(!e.repeat && state.metLion && canVisit() && !e.altKey && !e.metaKey && !e.ctrlKey){
    if(e.code==='KeyL'){e.preventDefault();pet.open();return;}
    if(e.code==='KeyF' && pet.pending){e.preventDefault();pet.adventure();return;}
  }
  if (e.target.closest?.('button,select,input') && ['Space','Enter'].includes(e.code)) return;
  if (e.repeat && ['Space','Enter','KeyE'].includes(e.code) && !activeMiniGameCleanup) return;
  keys[e.code] = true;
  if ((e.code === 'Space' || e.code === 'Enter' || e.code === 'KeyE') && gameStarted) {
    if (activeDialogue) {
      if (isTyping() || !btnNextDialogue.classList.contains('hidden')) {
        e.preventDefault();
        advanceDialogue();
      }
    } else if (cinemaScene.active && albumModal.classList.contains('hidden') && siteModal.classList.contains('hidden')) {
      if (cinemaScene.nearSpot) {
        e.preventDefault();
        handleCinemaHotspot(cinemaScene.nearSpot.id);
      }
    } else if (bookshopScene.active && albumModal.classList.contains('hidden') && siteModal.classList.contains('hidden')) {
      if (bookshopScene.nearSpot) {
        e.preventDefault();
        handleBookshopHotspot(bookshopScene.nearSpot.id);
      }
    } else if (elvenScene.active && albumModal.classList.contains('hidden') && siteModal.classList.contains('hidden')) {
      if (elvenScene.nearSpot) {
        e.preventDefault();
        handleElvenHotspot(elvenScene.nearSpot.id);
      }
    } else if (palaceScene.active && albumModal.classList.contains('hidden') && siteModal.classList.contains('hidden')) {
      if (palaceScene.nearSpot) {
        e.preventDefault();
        handlePalaceHotspot(palaceScene.nearSpot.id);
      }
    } else if (ges2Scene.active && albumModal.classList.contains('hidden') && siteModal.classList.contains('hidden')) {
      if (ges2Scene.nearSpot) {
        e.preventDefault();
        handleGes2Hotspot(ges2Scene.nearSpot.id);
      }
    } else if (xmasMarketScene.active && albumModal.classList.contains('hidden') && siteModal.classList.contains('hidden')) {
      if (xmasMarketScene.nearSpot) {
        e.preventDefault();
        handleChristmasMarketHotspot(xmasMarketScene.nearSpot.id);
      }
    } else if (nearLion && albumModal.classList.contains('hidden') && siteModal.classList.contains('hidden')) {
      e.preventDefault();
      startLionWelcome();
    } else if (nearFence && !state.climbedFence && albumModal.classList.contains('hidden') && siteModal.classList.contains('hidden')) {
      e.preventDefault();
      startFenceDialogue();
    } else if (nearDay && albumModal.classList.contains('hidden') && siteModal.classList.contains('hidden')) {
      e.preventDefault();
      startDayDialogue(nearDay);
    } else if (nearStop && canVisit()) {
      e.preventDefault();
      Object.assign(player,{targetX:null,targetY:null,pendingAction:null,pendingDay:null});
      care.open(nearStop);
    } else if (nearSnowActivity && albumModal.classList.contains('hidden') && siteModal.classList.contains('hidden')) {
      e.preventDefault();
      interactSnowActivity(nearSnowActivity);
    } else if (nearEasterEgg && albumModal.classList.contains('hidden') && siteModal.classList.contains('hidden')) {
      e.preventDefault();
      openEasterEgg(nearEasterEgg);
    }
  }
  if (e.code === 'Escape') {
    if (!lightboxModal.classList.contains('hidden')) {
      lightboxModal.classList.add('hidden');
      return;
    }
    if (activeDialogue) closeDialogue();
    albumModal.classList.add('hidden');
    siteModal.classList.add('hidden');
  }
});

window.addEventListener('keyup', (e) => {
  keys[e.code] = false;
});

window.addEventListener('blur', () => {
  for (const code in keys) keys[code] = false;
});

// Click / tap on map (accounts for letterbox + vertical camera!)
canvas.addEventListener('pointerdown', (e) => {
  if (!gameStarted || activeDialogue || inBureau) return;
  const rect = canvas.getBoundingClientRect();
  const scale = Math.min(rect.width / VIEW_W, rect.height / VIEW_H);
  const drawW = VIEW_W * scale;
  const drawH = VIEW_H * scale;
  const offsetX = rect.left + (rect.width - drawW) / 2;
  const offsetY = rect.top + (rect.height - drawH) / 2;

  const gx = (e.clientX - offsetX) / scale;
  const gyScreen = (e.clientY - offsetY) / scale;
  if (cinemaScene.active) {
    if (gx >= 0 && gx <= VIEW_W && gyScreen >= 0 && gyScreen <= VIEW_H) {
      handleCinemaClick(cinemaScene, gx, gyScreen, handleCinemaHotspot);
    }
    return;
  }
  if (bookshopScene.active) {
    if (gx >= 0 && gx <= VIEW_W && gyScreen >= 0 && gyScreen <= VIEW_H) {
      handleBookshopClick(bookshopScene, gx, gyScreen, handleBookshopHotspot);
    }
    return;
  }
  if (elvenScene.active) {
    if (gx >= 0 && gx <= VIEW_W && gyScreen >= 0 && gyScreen <= VIEW_H) {
      handleElvenClick(elvenScene, gx, gyScreen, handleElvenHotspot);
    }
    return;
  }
  if (palaceScene.active) {
    if (gx >= 0 && gx <= VIEW_W && gyScreen >= 0 && gyScreen <= VIEW_H) {
      handlePalaceClick(palaceScene, gx, gyScreen, handlePalaceHotspot);
    }
    return;
  }
  if (ges2Scene.active) {
    if (gx >= 0 && gx <= VIEW_W && gyScreen >= 0 && gyScreen <= VIEW_H) {
      handleGes2Click(ges2Scene, gx, gyScreen, handleGes2Hotspot);
    }
    return;
  }
  if (xmasMarketScene.active) {
    if (gx >= 0 && gx <= VIEW_W && gyScreen >= 0 && gyScreen <= VIEW_H) {
      handleChristmasMarketClick(xmasMarketScene, gx, gyScreen, handleChristmasMarketHotspot);
    }
    return;
  }

  if (gyScreen < 0 || gyScreen > VIEW_H) return;
  const gy = gyScreen + camY;
  if (gx < 0 || gx > VIEW_W || gy < 0 || gy > WORLD_H) return;
  if(city.click(gx,gy))return;
  if(silva.click(gx,gy)||silva.pet(gx,gy))return;
  const rest=care.find(gx,gy);
  if(rest){walkToStop(rest);return;}
  const building = [[73,3414,30],[410,3324,29],[62,3237,28],[407,3146,27],[66,3064,26],[217,2157,23],[237,2073,22],[405,1966,21],[82,1886,20],[391,1793,19],[225,1701,18],[411,1622,17],[77,1518,16],[400,1271,13],[399,1398,15],[94,1332,14],[396,WORLD_H-118,ADVENT_DAYS.length]]
    .find(([x,y,n]) => Math.abs(gx-x)<(n===13?50:n===15||n===16||n===18||n===19||n===20||n===21||n===22||n===23||n===26||n===27||n===28||n===29||n===30?44:32) && Math.abs(gy-y)<(n===13?42:30));
  if (building) {
    const d = ADVENT_DAYS[building[2]-1];
    Object.assign(player,{targetX:d.x, targetY:d.y+8, pendingDay:d, pendingAction:null});
    return;
  }


  // The lion can be tapped, but never block a nearby lantern.
  if(state.metLion && Math.hypot(gx-lion.x,gy-lion.y+5)<11 &&
     !ADVENT_DAYS.some(d=>Math.hypot(gx-d.x,gy-d.y+10)<18)){
    pet.open();
    return;
  }

  // 1. Click on companion Ladybug (after Day 1 is done) -> stops background music, plays riff + funny fact!
  if (isDayCompleted(1) && Math.hypot(gx - ladybug.x, gy - ladybug.y) < 18) {
    interactWithCompanionLadybug();
    return;
  }

  // 1.5. Click on any drifting shaped cloud in the clear valley -> Anya comments on what it looks like!
  if (camY + VIEW_H * 0.5 > 650 && !discoveriesOnMap.some(s=>Math.hypot(gx-s.x,gy-s.y+15)<s.radius)) {
    for (const c of shapedClouds) {
      if (Math.hypot(gx - c.x, gy - c.y) < 28) {
        sound.playChime();
        cloudBubble = { text: c.quip, timer: 190 };
        return;
      }
    }
  }

  // 2. Click on waiting Paper Lion before greeting him
  if (!state.metLion && Math.hypot(gx - lion.x, gy - (lion.y - 6)) < 22) {
    if (Math.hypot(player.x - lion.x, player.y - lion.y) < 32) {
      startLionWelcome();
    } else {
      player.targetX = lion.x - 16;
      player.targetY = lion.y;
      player.pendingAction = 'lion';
      player.pendingDay = null;
    }
    return;
  }

  // 2.5. Click on the Tiny Road Fence between Station 2 and Station 3
  if (Math.hypot(gx - TINY_FENCE.x, gy - TINY_FENCE.y) < 28) {
    if (Math.hypot(player.x - TINY_FENCE.x, player.y - TINY_FENCE.y) < 36) {
      startFenceDialogue();
    } else {
      player.targetX = TINY_FENCE.x;
      player.targetY = TINY_FENCE.y - 12;
      player.pendingAction = 'fence';
      player.pendingDay = null;
    }
    return;
  }

  // 2.7. Click on Snowman or Snow Angel spots
  for (const kind of ['snowman', 'angel']) {
    const spot = SNOW_ACTIVITIES[kind];
    if (Math.hypot(gx - spot.x, gy - spot.y) < spot.radius) {
      if (Math.hypot(player.x - spot.x, player.y - spot.y) < 38) {
        interactSnowActivity(kind);
      } else {
        player.targetX = spot.x;
        player.targetY = Math.min(WORLD_H - 18, spot.y + 12);
        player.pendingAction = kind;
        player.pendingDay = null;
      }
      return;
    }
  }

  // 3. Click on a background Easter egg (Pigeon in puddle, Husky Panelka)
  for (const egg of discoveriesOnMap) {
    const hitY = egg.eve ? egg.y-14 : egg.art ? egg.y-15 : egg.id === 'panelka' ? egg.y - 24 : egg.y;
    if (Math.hypot(gx - egg.x, gy - hitY) < egg.radius ||
        !state.discoveries.includes(egg.id) && Math.hypot(gx - egg.x, gy - markerY(egg)) < 10) {
      if (Math.hypot(player.x - egg.x, player.y - egg.y) < egg.radius + 20) {
        openEasterEgg(egg);
      } else {
        player.targetX = Math.max(20, Math.min(VIEW_W - 20, egg.x - 16));
        player.targetY = Math.min(WORLD_H - 18, egg.y + 8);
        player.pendingAction = { easterEgg: egg };
        player.pendingDay = null;
      }
      return;
    }
  }

  // 4. Click on a station lantern (or hovering Ladybug at Station 1)
  for (const d of ADVENT_DAYS) {
    const clickedBugAtS1 =
      d.day === 1 && !isDayCompleted(1) && Math.hypot(gx - ladybug.x, gy - ladybug.y) < 18;
    if (clickedBugAtS1 || Math.hypot(gx - d.x, gy - (d.y - 10)) < 24) {
      if (Math.hypot(player.x - d.x, player.y - d.y) < 34) {
        startDayDialogue(d);
      } else {
        player.targetX = d.x;
        player.targetY = Math.min(WORLD_H - 18, d.y + 8);
        player.pendingDay = d;
        player.pendingAction = null;
      }
      return;
    }
  }

  player.targetX = Math.max(20, Math.min(VIEW_W - 20, gx));
  player.targetY = Math.max(126, Math.min(WORLD_H - 18, gy));
  player.pendingDay = null;
  player.pendingAction = null;
});

// Buttons
document.getElementById('btn-start').addEventListener('click', () => {
  gameStarted = true;
  introOverlay.classList.add('hidden');
  if (state.music !== false) sound.startMusic();
  musicLabel.textContent = state.music === false ? 'Музыка выкл.' : 'Музыка вкл.';
  if(needsOutage())beginOutage();
});

btnNextDialogue.addEventListener('click', advanceDialogue);
document.getElementById('btn-close-dialogue').addEventListener('click', closeDialogue);

document.getElementById('btn-album').addEventListener('click', () => {
  renderAlbum();
  albumModal.classList.remove('hidden');
});

document.getElementById('btn-close-album').addEventListener('click', () => {
  albumModal.classList.add('hidden');
});

document.getElementById('btn-close-lightbox').addEventListener('click', () => {
  lightboxModal.classList.add('hidden');
});

lightboxModal.addEventListener('click', (e) => {
  if (e.target === lightboxModal) {
    lightboxModal.classList.add('hidden');
  }
});

btnOpenSiteFromAlbum.addEventListener('click', () => {
  albumModal.classList.add('hidden');
  openSitePrototype();
});

document.getElementById('btn-close-site').addEventListener('click', () => {
  siteModal.classList.add('hidden');
});

siteThemeSwitcher.addEventListener('change', (e) => {
  applySiteTheme(e.target.value);
});

btnResetProgress.addEventListener('click', () => {
  if (!confirm('Стереть звёзды, находки и прогресс этой прогулки?')) return;
  delete state.school27;
  delete state.mall26;
  delete state.flood23;
  delete state.show22;
  delete state.casino21;
  delete state.club20;
  delete state.saturday19;
  delete state.friday18;
  delete state.walk17;
  delete state.ural16;
  delete state.silva15;
  delete state.outage14;
  delete state.case14;
  care.reset();
  state.hallSolved = false;
  state.hallProgress = [];
  state.heardOrgan = false;
  state.coins = [];
  state.discoveries = [];
  for (const coin of wealthCoins) coin.collected = false;
  state.completedDays = [];
  state.metLion = false;
  pet.reset();
  state.climbedFence = false;
  state.builtSnowman = false;
  state.madeAngel = false;
  player.x = 152;
  player.y = 148;
  lion.x = 206;
  lion.y = 148;
  saveState();
  renderAlbum();
  updateHUD();
});

btnMusic.addEventListener('click', () => {
  const playing = sound.toggleMusic();
  state.music = playing;
  saveState();
  musicLabel.textContent = playing ? 'Музыка вкл.' : 'Музыка выкл.';
});

btnDevUnlock.addEventListener('click', () => {
  devUnlockAll = !devUnlockAll;
  btnDevUnlock.classList.toggle('active', devUnlockAll);
  updateHUD();
});

// A small illustrated title card drawn with the same sprites as the map.
function drawCover(){
const cover = document.getElementById('postcard').getContext('2d');
cover.fillStyle = '#142045';
cover.fillRect(0,0,480,128);
skyline(cover,0);
cover.fillStyle = '#ffe8b3';
cover.beginPath();
cover.arc(90,34,14,0,Math.PI*2);
cover.fill();
cover.fillStyle = '#142045';
cover.beginPath();
cover.arc(96,30,13,0,Math.PI*2);
cover.fill();
cover.fillStyle = '#d8e6fa';
cover.fillRect(0,106,480,22);
for (const x of [12,35,68,124,362,410,438,467]) drawPineTree(cover,x,116);
cover.fillStyle = '#eef5ff';
for (const s of ambientStars) cover.fillRect(s.x,s.y,1,1);
drawAnyaSprite(cover,230,116,0,1);
drawPaperLionSprite(cover,255,116,0);
for (const d of ADVENT_DAYS) {
  cover.fillStyle = isDayCompleted(d.day) ? '#ffe8b3' : '#8298bc';
  cover.fillRect(d.starX-2,d.starY,5,1);
  cover.fillRect(d.starX,d.starY-2,1,5);
}
}
function refreshIntro() {
  const open = ADVENT_DAYS.filter(isDayUnlocked);
  const last = open.at(-1);
  document.querySelector('.intro-today-pill').textContent = last
    ? `Открыто фонарей ${open.length} из ${ADVENT_DAYS.length} · Звёзд ${state.completedDays.length}`
    : 'Первый фонарь зажжётся 1 декабря';
  if (state.metLion || state.completedDays.length) {
    document.getElementById('btn-start').textContent = 'Продолжить прогулку';
    document.querySelector('.intro-subtitle').textContent = 'С возвращением, Аня! Я оставил закладку там, где мы остановились. В Альбоме можно вернуться к знакомым фонарям.';
  }
}
refreshIntro();
window.addEventListener('focus', refreshIntro);
// Boot
applySiteTheme(state.chosenTheme || 'parchment');
updateHUD();
loop();
