// SUPER ANYA BROS. · WORLD 1-10: ROAD TO $1,000,000! (Station 10 — 10 декабря)
// Authentic 8-bit Super Mario Bros. side-scrolling platformer:
// Run, variable-height jump, smash golden [?] blocks to unlock $1M dream items,
// stomp Deadline Goombas, leap green warp pipes, ride moving platforms & grab the $1M Flagpole!

import { sound } from './audio.js';

const TILE = 32;
const VIEW_W = 768;
const VIEW_H = 416;
const ROWS = 13;
const COLS = 108;
const LEVEL_W = COLS * TILE;
const GROUND_ROW = 11; // rows 11 and 12 are brick ground

const DREAM_BLOCKS = [
  { c: 11, r: 7, icon: '☕', name: 'Вечный кофе без аллергии', value: 100000 },
  { c: 18, r: 7, icon: '📚', name: 'Своя книжная лавка', value: 150000 },
  { c: 39, r: 5, icon: '🎬', name: 'Кинотеатр без жующих', value: 150000 },
  { c: 48, r: 7, icon: '🚧', name: 'Золотой забор 30 см', value: 50000 },
  { c: 63, r: 7, icon: '🏰', name: 'Дом для Марты и Льва', value: 150000 },
  { c: 71, r: 4, icon: '🎭', name: 'Фильм с Уиллемом Дефо', value: 150000 },
  { c: 80, r: 7, icon: '🦁', name: 'Штаб «Бумажного льва»', value: 150000 },
];

export function mountMarioGame(container, onWin) {
  container.innerHTML = '';

  const shell = document.createElement('div');
  shell.className = 'mario-shell';
  shell.innerHTML = `
    <div class="mario-hud">
      <div class="mario-hud-col">
        <span>ANYA</span>
        <strong id="mario-money">$0</strong>
      </div>
      <div class="mario-hud-col">
        <span>МЕЧТЫ [?]</span>
        <strong id="mario-dreams">0 / ${DREAM_BLOCKS.length}</strong>
      </div>
      <div class="mario-hud-col">
        <span>WORLD</span>
        <strong>1-10</strong>
      </div>
      <div class="mario-hud-col">
        <span>МОНЕТЫ</span>
        <strong id="mario-coins">🪙 0</strong>
      </div>
    </div>
    <canvas class="mario-canvas" width="${VIEW_W}" height="${VIEW_H}"></canvas>
    <div class="mario-bottom">
      <div class="mario-log" id="mario-log">
        ← → / A D — бежать · Space / ↑ / W — прыжок и ДВОЙНОЙ прыжок! Бей золотые блоки [?] и доберись до Флагштока $1M!
      </div>
      <div class="mario-touch-btns">
        <button type="button" class="mario-tbtn" id="mbtn-left">◀</button>
        <button type="button" class="mario-tbtn" id="mbtn-right">▶</button>
        <button type="button" class="mario-tbtn mario-tbtn-jump" id="mbtn-jump">⬆ ПРЫЖОК</button>
        <button type="button" class="mario-tbtn" id="mbtn-reset" title="Начать уровень заново">↺</button>
      </div>
    </div>
  `;
  container.appendChild(shell);

  const canvas = shell.querySelector('.mario-canvas');
  const ctx = canvas.getContext('2d');
  const moneyEl = shell.querySelector('#mario-money');
  const dreamsEl = shell.querySelector('#mario-dreams');
  const coinsEl = shell.querySelector('#mario-coins');
  const logEl = shell.querySelector('#mario-log');

  let solids = []; // { c, r, type: 'ground'|'brick'|'qblock'|'used'|'stone'|'pipe', bumpY: 0, dream?: obj }
  let solidMap = new Map();
  let coins = [];
  let enemies = [];
  let movingPlatforms = [];
  let popups = [];
  let fireworks = [];
  let collectedDreams = [];

  let money = 0;
  let coinCount = 0;
  let camX = 0;
  let checkpointX = 2 * TILE;
  let checkpointReached = false;
  let tick = 0;
  let state = 'playing'; // 'playing' | 'flag_slide' | 'castle_walk' | 'won'
  let flagY = 3 * TILE;
  let winNotified = false;
  let rafId = null;

  const keys = { left: false, right: false, jump: false };
  let jumpJustPressed = false;

  const player = {
    x: 2 * TILE,
    y: (GROUND_ROW - 1) * TILE,
    w: 22,
    h: 30,
    vx: 0,
    vy: 0,
    dir: 1,
    onGround: false,
    jumpsLeft: 2,
    coyote: 0,
    jumpBuf: 0,
    invuln: 0,
    walkFrame: 0,
    walkTimer: 0,
  };

  const lionPet = { x: 1 * TILE, y: (GROUND_ROW - 1) * TILE };

  function setLog(text) {
    logEl.textContent = text;
  }

  function updateHUD() {
    moneyEl.textContent = '$' + money.toLocaleString('ru-RU');
    dreamsEl.textContent = `${collectedDreams.length} / ${DREAM_BLOCKS.length}`;
    coinsEl.textContent = `🪙 ${coinCount}`;
  }

  function addSolid(c, r, type, extra = {}) {
    const obj = { c, r, type, bumpY: 0, ...extra };
    solids.push(obj);
    solidMap.set(`${c},${r}`, obj);
  }

  function addPipe(c, height) {
    // 2 tiles wide classic green Mario pipe!
    for (let h = 0; h < height; h++) {
      const r = GROUND_ROW - 1 - h;
      const isTop = h === height - 1;
      addSolid(c, r, 'pipe', { pipePart: isTop ? 'tl' : 'bl' });
      addSolid(c + 1, r, 'pipe', { pipePart: isTop ? 'tr' : 'br' });
    }
  }

  function buildLevel() {
    solids = [];
    solidMap = new Map();
    coins = [];
    enemies = [];
    movingPlatforms = [];
    popups = [];
    fireworks = [];
    collectedDreams = [];
    money = 0;
    coinCount = 0;
    camX = 0;
    checkpointX = 2 * TILE;
    checkpointReached = false;
    state = 'playing';
    flagY = 3 * TILE;
    winNotified = false;

    // 1. Ground with 2 fair gaps (Zone 3: cols 56..58 and cols 69..73)
    const isGap = (c) => (c >= 56 && c <= 58) || (c >= 69 && c <= 73);
    for (let c = 0; c < COLS; c++) {
      if (!isGap(c)) {
        addSolid(c, GROUND_ROW, 'ground');
        addSolid(c, GROUND_ROW + 1, 'ground');
      }
    }

    // 2. Zone 1: Classic 1-1 brick rows & [?] blocks
    for (const c of [16, 17, 19, 20]) addSolid(c, 7, 'brick');
    for (const c of [22, 23, 24]) addSolid(c, 4, 'brick');

    // 3. Zone 2: Classic Green Warp Pipes (heights 2, 3, 2) + high brick walkway
    addPipe(29, 2);
    addPipe(37, 3);
    addPipe(45, 2);
    for (const c of [37, 38, 40, 41]) addSolid(c, 5, 'brick');
    for (const c of [47, 49]) addSolid(c, 7, 'brick');

    // 4. Zone 3: Floating islands, moving golden platform & mid-level checkpoint
    for (const c of [61, 62, 64, 65]) addSolid(c, 7, 'brick');
    for (const c of [78, 79, 81]) addSolid(c, 7, 'brick');
    movingPlatforms.push({
      x: 69 * TILE,
      y: 8.2 * TILE,
      w: 3 * TILE,
      h: 14,
      minX: 68.5 * TILE,
      maxX: 71.5 * TILE,
      vx: 1.25,
    });

    // 5. Place all 7 golden [?] Dream Blocks!
    for (const d of DREAM_BLOCKS) {
      addSolid(d.c, d.r, 'qblock', { dream: d });
    }

    // 6. Zone 4: Classic Mario Final Staircase Pyramid + Flagpole base!
    for (let step = 0; step < 6; step++) {
      for (let h = 0; h <= step; h++) {
        addSolid(85 + step, GROUND_ROW - 1 - h, 'stone');
      }
    }
    // Flagpole pedestal at col 95
    addSolid(95, GROUND_ROW - 1, 'stone');

    // 7. Floating Gold Coins ($10,000 each!) in fun Mario arcs!
    const coinCoords = [
      // Start row
      [7, 8], [8, 8], [9, 8],
      // Above Zone 1 bricks
      [22, 3], [23, 3], [24, 3],
      // Arcs over pipes
      [29, 7], [30, 7],
      [34, 8], [35, 7],
      [45, 7], [46, 7],
      // Over first gap
      [56, 8], [57, 7], [58, 8],
      // Over moving platform
      [70, 6], [71, 6], [72, 6],
      // Staircase coins
      [87, 7], [88, 6], [89, 5], [90, 4],
    ];
    for (const [c, r] of coinCoords) {
      coins.push({ x: (c + 0.5) * TILE, y: (r + 0.5) * TILE, got: false });
    }

    // 8. Deadline Goombas patrolling the zones!
    const goombaSpawns = [
      { c: 19, minC: 12, maxC: 27 },
      { c: 33, minC: 31, maxC: 36 },
      { c: 42, minC: 39, maxC: 44 },
      { c: 51, minC: 47, maxC: 55 },
      { c: 63, minC: 59, maxC: 68 },
      { c: 77, minC: 74, maxC: 83 },
      { c: 82, minC: 74, maxC: 84 },
    ];
    for (const g of goombaSpawns) {
      enemies.push({
        x: g.c * TILE,
        y: (GROUND_ROW - 1) * TILE + 6,
        w: 26,
        h: 26,
        vx: -1.15,
        minX: g.minC * TILE,
        maxX: g.maxC * TILE,
        alive: true,
        squishTimer: 0,
      });
    }

    respawnAtCheckpoint(true);
    updateHUD();
    setLog('← → / A D — бежать · Space / ↑ / W — прыгать! Бей блоки [?] за мечтами на $1 000 000 и прыгай на Флагшток!');
  }

  function respawnAtCheckpoint(initial = false) {
    player.x = checkpointX;
    player.y = (GROUND_ROW - 2) * TILE;
    player.vx = 0;
    player.vy = 0;
    player.dir = 1;
    player.onGround = false;
    player.jumpsLeft = 2;
    player.invuln = initial ? 0 : 70;
    lionPet.x = player.x - 24;
    lionPet.y = player.y + 8;
  }

  function addPopup(x, y, text, color = '#ffe066') {
    popups.push({ x, y, text, color, life: 72 });
  }

  function solidAt(c, r) {
    return solidMap.get(`${c},${r}`) || null;
  }

  function hitBlockFromBelow(block) {
    block.bumpY = -8;
    if (block.type === 'qblock' && block.dream) {
      block.type = 'used';
      const d = block.dream;
      collectedDreams.push(d);
      money += d.value;
      sound.playStarUnlocked();
      addPopup(
        (block.c + 0.5) * TILE,
        block.r * TILE - 10,
        `${d.icon} ${d.name} +$${(d.value / 1000).toFixed(0)}k`,
        '#fff3b0'
      );
      setLog(`✨ Выбила мечту: ${d.icon} «${d.name}» (+$${d.value.toLocaleString('ru-RU')})!`);
      updateHUD();
    } else if (block.type === 'brick') {
      sound.playChime();
      money += 5000;
      addPopup((block.c + 0.5) * TILE, block.r * TILE - 6, '+$5k', '#ffd166');
      updateHUD();
    }
  }

  function update() {
    tick++;

    // Update block bump bounce
    for (const s of solids) {
      if (s.bumpY < 0) s.bumpY = Math.min(0, s.bumpY + 1.2);
    }

    // Update moving platforms
    for (const mp of movingPlatforms) {
      mp.x += mp.vx;
      if (mp.x <= mp.minX || mp.x >= mp.maxX) mp.vx *= -1;
    }

    // Update floating popups
    for (let i = popups.length - 1; i >= 0; i--) {
      popups[i].y -= 0.55;
      popups[i].life--;
      if (popups[i].life <= 0) popups.splice(i, 1);
    }

    // Update victory fireworks
    for (let i = fireworks.length - 1; i >= 0; i--) {
      const fw = fireworks[i];
      fw.x += fw.vx;
      fw.y += fw.vy;
      fw.vy += 0.08;
      fw.life--;
      if (fw.life <= 0) fireworks.splice(i, 1);
    }

    // Flagpole slide animation -> walk into Dream Castle!
    if (state === 'flag_slide') {
      flagY = Math.min((GROUND_ROW - 2) * TILE, flagY + 3.5);
      player.y = Math.min((GROUND_ROW - 1) * TILE - player.h, player.y + 3.5);
      if (flagY >= (GROUND_ROW - 2) * TILE && player.y >= (GROUND_ROW - 1) * TILE - player.h) {
        state = 'castle_walk';
      }
      camX += (Math.min(LEVEL_W - VIEW_W, player.x - VIEW_W * 0.38) - camX) * 0.1;
      return;
    }

    if (state === 'castle_walk') {
      const castleDoorX = 101.5 * TILE;
      player.dir = 1;
      player.x += 2.6;
      player.y = GROUND_ROW * TILE - player.h;
      player.walkTimer++;
      if (player.walkTimer % 6 === 0) player.walkFrame = (player.walkFrame + 1) % 4;
      lionPet.x += (player.x - 26 - lionPet.x) * 0.15;
      lionPet.y += (player.y + 10 - lionPet.y) * 0.15;
      camX += (Math.min(LEVEL_W - VIEW_W, player.x - VIEW_W * 0.45) - camX) * 0.1;

      if (tick % 14 === 0) {
        const fx = 100 * TILE + Math.random() * 110;
        const fy = 40 + Math.random() * 110;
        const col = ['#ffe066', '#ff6b6b', '#85ffcf', '#74c0fc'][Math.floor(Math.random() * 4)];
        for (let k = 0; k < 12; k++) {
          const a = (k / 12) * Math.PI * 2;
          fireworks.push({ x: fx, y: fy, vx: Math.cos(a) * 2.4, vy: Math.sin(a) * 2.4, color: col, life: 36 });
        }
      }

      if (player.x >= castleDoorX && !winNotified) {
        state = 'won';
        winNotified = true;
        sound.playStarUnlocked();
        const list = collectedDreams.map((d) => `${d.icon} ${d.name}`).join(', ');
        setLog(
          `🏆 WORLD 1-10 ПРОЙДЕН! Итого: $${money.toLocaleString('ru-RU')}! Мечты: ${list || 'Полный миллион на счету!'} ★`
        );
        if (onWin) onWin();
      }
      return;
    }

    if (state === 'won') {
      if (tick % 24 === 0) {
        const fx = 99 * TILE + Math.random() * 130;
        const fy = 35 + Math.random() * 110;
        const col = ['#ffe066', '#ff6b6b', '#85ffcf', '#74c0fc'][Math.floor(Math.random() * 4)];
        for (let k = 0; k < 12; k++) {
          const a = (k / 12) * Math.PI * 2;
          fireworks.push({ x: fx, y: fy, vx: Math.cos(a) * 2.2, vy: Math.sin(a) * 2.2, color: col, life: 36 });
        }
      }
      return;
    }

    // --- ACTIVE GAMEPLAY PHYSICS ---
    if (player.invuln > 0) player.invuln--;

    // Horizontal acceleration
    const accel = 0.55;
    const maxSpd = 4.6;
    if (keys.left) {
      player.vx = Math.max(-maxSpd, player.vx - accel);
      player.dir = -1;
    } else if (keys.right) {
      player.vx = Math.min(maxSpd, player.vx + accel);
      player.dir = 1;
    } else {
      player.vx *= 0.78;
      if (Math.abs(player.vx) < 0.15) player.vx = 0;
    }

    // Coyote time, jump buffer & DOUBLE JUMP!
    if (player.onGround) {
      player.coyote = 7;
      player.jumpsLeft = 2;
    } else if (player.coyote > 0) {
      player.coyote--;
    }

    if (jumpJustPressed) {
      player.jumpBuf = 7;
      jumpJustPressed = false;
    } else if (player.jumpBuf > 0) {
      player.jumpBuf--;
    }

    if (player.jumpBuf > 0) {
      if (player.coyote > 0) {
        player.vy = -11.4;
        player.onGround = false;
        player.coyote = 0;
        player.jumpsLeft = 1;
        player.jumpBuf = 0;
        sound.playChime();
      } else if (player.jumpsLeft > 0) {
        // Air Double Jump!
        player.vy = -10.4;
        player.jumpsLeft = 0;
        player.jumpBuf = 0;
        sound.playChime();
        for (let k = 0; k < 6; k++) {
          const a = Math.PI * (0.15 + (k / 5) * 0.7);
          fireworks.push({
            x: player.x + player.w / 2,
            y: player.y + player.h,
            vx: Math.cos(a) * 1.6,
            vy: Math.sin(a) * 0.8,
            color: '#ffffff',
            life: 14,
          });
        }
      }
    }

    // Variable jump height (short tap = short hop!)
    if (!keys.jump && player.vy < -4.4) {
      player.vy *= 0.72;
    }

    // Gravity
    player.vy = Math.min(12, player.vy + 0.52);

    // Move X + resolve horizontal tile collisions
    player.x += player.vx;
    if (player.x < 4) {
      player.x = 4;
      player.vx = 0;
    }
    const leftC = Math.floor(player.x / TILE);
    const rightC = Math.floor((player.x + player.w - 1) / TILE);
    const topR = Math.floor((player.y + 2) / TILE);
    const botR = Math.floor((player.y + player.h - 2) / TILE);
    for (let r = topR; r <= botR; r++) {
      if (player.vx > 0 && solidAt(rightC, r)) {
        player.x = rightC * TILE - player.w;
        player.vx = 0;
      } else if (player.vx < 0 && solidAt(leftC, r)) {
        player.x = (leftC + 1) * TILE;
        player.vx = 0;
      }
    }

    // Move Y + resolve vertical tile collisions
    const prevBot = player.y + player.h;
    player.y += player.vy;
    player.onGround = false;

    const lC = Math.floor((player.x + 2) / TILE);
    const rC = Math.floor((player.x + player.w - 3) / TILE);
    const tR = Math.floor(player.y / TILE);
    const bR = Math.floor((player.y + player.h) / TILE);

    if (player.vy >= 0) {
      for (let c = lC; c <= rC; c++) {
        if (solidAt(c, bR)) {
          player.y = bR * TILE - player.h;
          player.vy = 0;
          player.onGround = true;
          break;
        }
      }
      // Also land on moving golden platforms!
      for (const mp of movingPlatforms) {
        if (
          player.x + player.w > mp.x + 2 &&
          player.x < mp.x + mp.w - 2 &&
          prevBot <= mp.y + 6 &&
          player.y + player.h >= mp.y
        ) {
          player.y = mp.y - player.h;
          player.vy = 0;
          player.onGround = true;
          player.x += mp.vx;
        }
      }
    } else if (player.vy < 0) {
      // Hitting ceiling / golden [?] blocks from below!
      for (let c = lC; c <= rC; c++) {
        const blk = solidAt(c, tR);
        if (blk) {
          player.y = (tR + 1) * TILE;
          player.vy = 1.2;
          hitBlockFromBelow(blk);
          break;
        }
      }
    }

    // Walk animation
    if (player.onGround && Math.abs(player.vx) > 0.4) {
      player.walkTimer++;
      if (player.walkTimer % 6 === 0) player.walkFrame = (player.walkFrame + 1) % 4;
    } else {
      player.walkFrame = 0;
    }

    // Paper Lion pet follows gently behind
    lionPet.x += (player.x - player.dir * 26 - lionPet.x) * 0.12;
    lionPet.y += (player.y + 8 + Math.sin(tick * 0.14) * 3 - lionPet.y) * 0.12;

    // Mid-level Checkpoint at col 53
    if (!checkpointReached && player.x > 53 * TILE) {
      checkpointReached = true;
      checkpointX = 53 * TILE;
      sound.playStarUnlocked();
      addPopup(53.5 * TILE, (GROUND_ROW - 2) * TILE, '🚩 ЧЕКПОИНТ!', '#85ffcf');
      setLog('🚩 Чекпоинт пройден! Впереди прыжки над пропастью и Флагшток $1 000 000!');
    }

    // Pit fall -> gentle respawn at checkpoint!
    if (player.y > VIEW_H + 36) {
      sound.playWrong();
      setLog('Упс, пропасть! Возвращаемся на ближайший чекпоинт — все собранные мечты сохранились!');
      respawnAtCheckpoint(false);
    }

    // Collect floating coins
    for (const c of coins) {
      if (!c.got && Math.hypot(player.x + player.w / 2 - c.x, player.y + player.h / 2 - c.y) < 22) {
        c.got = true;
        coinCount++;
        money += 10000;
        sound.playChime();
        addPopup(c.x, c.y - 8, '+$10k', '#ffe066');
        updateHUD();
      }
    }

    // Update & collide Deadline Goombas
    for (const e of enemies) {
      if (!e.alive) {
        if (e.squishTimer > 0) e.squishTimer--;
        continue;
      }
      e.x += e.vx;
      if (e.x <= e.minX || e.x >= e.maxX) e.vx *= -1;

      const overlap =
        player.x + player.w - 3 > e.x &&
        player.x + 3 < e.x + e.w &&
        player.y + player.h > e.y &&
        player.y < e.y + e.h;

      if (overlap) {
        // Stomp from above like Mario!
        if (player.vy > 0 && prevBot <= e.y + 14) {
          e.alive = false;
          e.squishTimer = 28;
          player.vy = -8.4;
          player.jumpsLeft = 1;
          money += 25000;
          sound.playStarUnlocked();
          addPopup(e.x + 13, e.y - 8, '💥 ДЕДЛАЙН СПЛЮЩЕН +$25k', '#a5ffd6');
          updateHUD();
        } else if (player.invuln === 0) {
          // Gentle Mario knockback
          player.invuln = 65;
          player.vy = -6.5;
          player.vx = -player.dir * 3.5;
          sound.playWrong();
          addPopup(player.x + 11, player.y - 10, 'Ой! Прыгай на него сверху!', '#ff8787');
        }
      }
    }

    // Reach the $1,000,000 Flagpole at col 95!
    const poleX = 95.5 * TILE;
    if (player.x + player.w >= poleX - 6 && state === 'playing') {
      state = 'flag_slide';
      player.x = poleX - player.w / 2;
      player.vx = 0;
      player.vy = 0;
      const bonus = Math.max(150000, 1000000 - money);
      money += bonus;
      sound.playStarUnlocked();
      addPopup(poleX, player.y - 16, `🏁 ФЛАГШТОК! +$${bonus.toLocaleString('ru-RU')}`, '#fff3b0');
      setLog('🏁 УРА! Флагшток $1 000 000 взят! Бежим в Замок Мечты!');
      updateHUD();
    }

    // Smooth Mario camera follow
    const desiredCam = Math.max(0, Math.min(LEVEL_W - VIEW_W, player.x - VIEW_W * 0.36));
    camX += (desiredCam - camX) * 0.14;
  }

  // ---------- 8-BIT NES MARIO RENDERER ----------

  function drawSkyAndScenery() {
    // Classic NES Mario bright sky blue!
    ctx.fillStyle = '#5c94fc';
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);

    // Parallax fluffy white Mario clouds
    for (let i = 0; i < 14; i++) {
      const cx = (i * 290 + 60 - camX * 0.35) % (LEVEL_W * 0.6);
      const cy = 42 + (i % 3) * 32;
      if (cx < -80 || cx > VIEW_W + 80) continue;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(cx, cy, 16, 0, Math.PI * 2);
      ctx.arc(cx + 18, cy - 6, 20, 0, Math.PI * 2);
      ctx.arc(cx + 38, cy, 16, 0, Math.PI * 2);
      ctx.fill();
    }

    // Classic Mario green hills & bushes in parallax
    for (let i = 0; i < 12; i++) {
      const hx = i * 320 + 40 - camX * 0.65;
      const base = GROUND_ROW * TILE;
      if (hx < -140 || hx > VIEW_W + 140) continue;
      ctx.fillStyle = '#36a84c';
      ctx.beginPath();
      ctx.moveTo(hx - 62, base);
      ctx.quadraticCurveTo(hx, base - 115, hx + 62, base);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#1b5e28';
      ctx.lineWidth = 2;
      ctx.stroke();
      // Cute NES hill eyes
      ctx.fillStyle = '#17381e';
      ctx.fillRect(hx - 6, base - 46, 3, 9);
      ctx.fillRect(hx + 5, base - 46, 3, 9);
    }
  }

  function render() {
    ctx.imageSmoothingEnabled = false;
    drawSkyAndScenery();

    ctx.save();
    ctx.translate(-Math.round(camX), 0);

    // 1. Mid-level Checkpoint flag at col 53
    const cpX = 53.5 * TILE;
    ctx.fillStyle = '#dce4f0';
    ctx.fillRect(cpX - 2, (GROUND_ROW - 3) * TILE, 4, 3 * TILE);
    ctx.fillStyle = checkpointReached ? '#52e8a8' : '#ff6b6b';
    ctx.beginPath();
    ctx.moveTo(cpX + 2, (GROUND_ROW - 3) * TILE + 2);
    ctx.lineTo(cpX + 24, (GROUND_ROW - 3) * TILE + 12);
    ctx.lineTo(cpX + 2, (GROUND_ROW - 3) * TILE + 22);
    ctx.closePath();
    ctx.fill();

    // 2. Final Flagpole ($1M!) at col 95 & Dream Castle at col 99!
    const poleX = 95.5 * TILE;
    ctx.fillStyle = '#eef4ff';
    ctx.fillRect(poleX - 3, 2.5 * TILE, 6, (GROUND_ROW - 3.5) * TILE);
    ctx.fillStyle = '#ffd166';
    ctx.beginPath();
    ctx.arc(poleX, 2.5 * TILE, 8, 0, Math.PI * 2);
    ctx.fill();
    // Flag sliding down!
    ctx.fillStyle = '#2a9d6a';
    ctx.beginPath();
    ctx.moveTo(poleX - 3, flagY);
    ctx.lineTo(poleX - 54, flagY + 15);
    ctx.lineTo(poleX - 3, flagY + 30);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffe066';
    ctx.font = 'bold 11px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('$1M', poleX - 24, flagY + 19);

    // Classic Mario Dream Castle at col 99..104
    const casX = 99 * TILE;
    const casY = (GROUND_ROW - 5) * TILE;
    ctx.fillStyle = '#c96b3b';
    ctx.fillRect(casX, casY + 32, 160, 128);
    ctx.fillRect(casX + 28, casY, 104, 40);
    // Battlements
    for (let bx = 0; bx < 160; bx += 26) {
      ctx.fillRect(casX + bx, casY + 20, 16, 14);
    }
    for (let bx = 28; bx < 130; bx += 24) {
      ctx.fillRect(casX + bx, casY - 12, 14, 14);
    }
    // Arched Castle Gate
    ctx.fillStyle = '#18141c';
    ctx.fillRect(casX + 60, casY + 96, 40, 64);
    ctx.beginPath();
    ctx.arc(casX + 80, casY + 96, 20, Math.PI, 0);
    ctx.fill();
    // Castle Banner
    ctx.fillStyle = '#182438';
    ctx.fillRect(casX + 34, casY + 48, 92, 20);
    ctx.strokeStyle = '#ffd166';
    ctx.strokeRect(casX + 34, casY + 48, 92, 20);
    ctx.fillStyle = '#ffe082';
    ctx.font = 'bold 10px Inter, sans-serif';
    ctx.fillText('ЗАМОК МЕЧТЫ', casX + 80, casY + 62);

    // 3. Solid Blocks (Ground, Bricks, Golden [?] Blocks, Green Warp Pipes, Stones)
    const minC = Math.max(0, Math.floor(camX / TILE) - 1);
    const maxC = Math.min(COLS - 1, Math.ceil((camX + VIEW_W) / TILE) + 1);
    for (const s of solids) {
      if (s.c < minC || s.c > maxC) continue;
      const x = s.c * TILE;
      const y = s.r * TILE + Math.round(s.bumpY);

      if (s.type === 'ground') {
        ctx.fillStyle = '#c85a28';
        ctx.fillRect(x, y, TILE, TILE);
        ctx.fillStyle = '#e07a47';
        ctx.fillRect(x + 2, y + 2, TILE - 4, 4);
        ctx.strokeStyle = '#5c220b';
        ctx.lineWidth = 2;
        ctx.strokeRect(x + 1, y + 1, TILE - 2, TILE - 2);
        ctx.beginPath();
        ctx.moveTo(x, y + TILE / 2);
        ctx.lineTo(x + TILE, y + TILE / 2);
        ctx.moveTo(x + TILE / 2, y);
        ctx.lineTo(x + TILE / 2, y + TILE / 2);
        ctx.stroke();
      } else if (s.type === 'brick') {
        ctx.fillStyle = '#b84a22';
        ctx.fillRect(x, y, TILE, TILE);
        ctx.strokeStyle = '#4a1b0a';
        ctx.lineWidth = 2;
        ctx.strokeRect(x + 1, y + 1, TILE - 2, TILE - 2);
        ctx.beginPath();
        ctx.moveTo(x, y + 16);
        ctx.lineTo(x + TILE, y + 16);
        ctx.moveTo(x + 16, y);
        ctx.lineTo(x + 16, y + 16);
        ctx.stroke();
      } else if (s.type === 'qblock') {
        const pulse = Math.floor(tick / 14) % 2 === 0;
        ctx.fillStyle = pulse ? '#f8c43a' : '#e6a825';
        ctx.fillRect(x, y, TILE, TILE);
        ctx.strokeStyle = '#6b3b0e';
        ctx.lineWidth = 2;
        ctx.strokeRect(x + 1, y + 1, TILE - 2, TILE - 2);
        // Corner rivets
        ctx.fillStyle = '#6b3b0e';
        ctx.fillRect(x + 4, y + 4, 3, 3);
        ctx.fillRect(x + TILE - 7, y + 4, 3, 3);
        ctx.fillRect(x + 4, y + TILE - 7, 3, 3);
        ctx.fillRect(x + TILE - 7, y + TILE - 7, 3, 3);
        // Classic bold '?'
        ctx.fillStyle = '#5c2c08';
        ctx.font = 'bold 20px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('?', x + TILE / 2, y + 23);
      } else if (s.type === 'used') {
        ctx.fillStyle = '#8c694a';
        ctx.fillRect(x, y, TILE, TILE);
        ctx.strokeStyle = '#422c1a';
        ctx.lineWidth = 2;
        ctx.strokeRect(x + 1, y + 1, TILE - 2, TILE - 2);
      } else if (s.type === 'stone') {
        ctx.fillStyle = '#8a95a6';
        ctx.fillRect(x, y, TILE, TILE);
        ctx.fillStyle = '#b4c0d1';
        ctx.fillRect(x + 2, y + 2, TILE - 4, 4);
        ctx.strokeStyle = '#3b4452';
        ctx.lineWidth = 2;
        ctx.strokeRect(x + 1, y + 1, TILE - 2, TILE - 2);
      } else if (s.type === 'pipe') {
        const isTop = s.pipePart === 'tl' || s.pipePart === 'tr';
        const isLeft = s.pipePart === 'tl' || s.pipePart === 'bl';
        ctx.fillStyle = '#28a83c';
        ctx.fillRect(x + (isTop ? 0 : isLeft ? 3 : 0), y, TILE - (isTop ? 0 : 3), TILE);
        if (isLeft) {
          ctx.fillStyle = '#7cf078'; // bright NES pipe shine!
          ctx.fillRect(x + (isTop ? 5 : 7), y + 1, 7, TILE - 2);
        }
        ctx.strokeStyle = '#124a1b';
        ctx.lineWidth = 2;
        ctx.strokeRect(x + (isTop ? 0 : isLeft ? 3 : 0), y, TILE - (isTop ? 0 : 3), TILE);
      }
    }

    // 4. Moving Golden Platform
    for (const mp of movingPlatforms) {
      ctx.fillStyle = '#f2b84b';
      ctx.fillRect(Math.round(mp.x), Math.round(mp.y), mp.w, mp.h);
      ctx.strokeStyle = '#6b3b0e';
      ctx.lineWidth = 2;
      ctx.strokeRect(Math.round(mp.x), Math.round(mp.y), mp.w, mp.h);
    }

    // 5. Spinning Gold Coins
    const spinW = Math.max(3, Math.abs(Math.cos(tick * 0.1)) * 10);
    for (const c of coins) {
      if (c.got || c.x < camX - 20 || c.x > camX + VIEW_W + 20) continue;
      ctx.fillStyle = '#ffd166';
      ctx.beginPath();
      ctx.ellipse(c.x, c.y, spinW, 11, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#b57414';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    // 6. Deadline Goombas
    for (const e of enemies) {
      if (!e.alive && e.squishTimer <= 0) continue;
      if (e.x < camX - 40 || e.x > camX + VIEW_W + 40) continue;
      ctx.save();
      ctx.translate(Math.round(e.x + e.w / 2), Math.round(e.y + e.h));
      if (!e.alive) {
        // Squished flat!
        ctx.fillStyle = '#8c4b24';
        ctx.fillRect(-13, -7, 26, 7);
      } else {
        const waddle = Math.floor(tick / 10) % 2 === 0 ? -2 : 2;
        ctx.fillStyle = '#8c4b24'; // Mushroom cap body
        ctx.beginPath();
        ctx.arc(0, -14, 12, Math.PI, 0);
        ctx.lineTo(13, -6);
        ctx.lineTo(-13, -6);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#f2cfb8'; // stem face
        ctx.fillRect(-7, -10, 14, 7);
        // Angry deadline eyebrows + eyes!
        ctx.fillStyle = '#18141c';
        ctx.fillRect(-6, -15, 5, 2);
        ctx.fillRect(1, -15, 5, 2);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(-5, -13, 3, 4);
        ctx.fillRect(2, -13, 3, 4);
        ctx.fillStyle = '#18141c';
        ctx.fillRect(-4, -12, 2, 3);
        ctx.fillRect(2, -12, 2, 3);
        // Little walking feet
        ctx.fillRect(-10 + waddle, -4, 7, 4);
        ctx.fillRect(3 - waddle, -4, 7, 4);
      }
      ctx.restore();
    }

    // 7. Tiny Paper Lion Companion
    ctx.save();
    ctx.translate(Math.round(lionPet.x), Math.round(lionPet.y));
    ctx.fillStyle = '#e5b869';
    ctx.fillRect(-8, -6, 16, 14);
    ctx.fillStyle = '#fff5e0';
    ctx.fillRect(-5, -3, 10, 8);
    ctx.fillStyle = '#2b241d';
    ctx.fillRect(-3, -1, 2, 2);
    ctx.fillRect(2, -1, 2, 2);
    ctx.restore();

    // 8. SUPER ANYA (8-bit Mario sprite with emerald-crimson velvet elf hat!)
    if (player.invuln === 0 || Math.floor(tick / 4) % 2 === 0) {
      ctx.save();
      ctx.translate(Math.round(player.x + player.w / 2), Math.round(player.y + player.h));
      ctx.scale(player.dir, 1);

      // Legs
      const leg = !player.onGround ? 4 : player.walkFrame % 2 === 1 ? 3 : 0;
      ctx.fillStyle = '#2b4570';
      ctx.fillRect(-7 - leg, -9, 6, 9);
      ctx.fillRect(1 + leg, -9, 6, 9);
      // Boots
      ctx.fillStyle = '#5c341d';
      ctx.fillRect(-8 - leg, -3, 7, 3);
      ctx.fillRect(1 + leg, -3, 7, 3);
      // Crimson-emerald sweater
      ctx.fillStyle = '#c84238';
      ctx.fillRect(-8, -20, 16, 12);
      ctx.fillStyle = '#1e6b47';
      ctx.fillRect(-5, -18, 10, 9);
      // Warm hair & face
      ctx.fillStyle = '#a05734';
      ctx.fillRect(-9, -29, 7, 11);
      ctx.fillStyle = '#f2cfb8';
      ctx.fillRect(-5, -28, 12, 9);
      ctx.fillStyle = '#1e2436';
      ctx.fillRect(2, -26, 2, 3);
      // Iconic Emerald-Crimson Velvet Elf Hat + Golden Jingle Bell!
      ctx.fillStyle = '#194a34';
      ctx.fillRect(-8, -34, 16, 6);
      ctx.fillRect(-11, -32, 4, 4);
      ctx.fillStyle = '#c84238';
      ctx.fillRect(-8, -30, 16, 3);
      ctx.fillStyle = '#ffd166';
      ctx.fillRect(-12, -31, 3, 3);

      ctx.restore();
    }

    // 9. Victory Fireworks & Popups
    for (const fw of fireworks) {
      ctx.fillStyle = fw.color;
      ctx.fillRect(Math.round(fw.x), Math.round(fw.y), 4, 4);
    }
    for (const p of popups) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, p.life / 20);
      ctx.font = 'bold 12px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#141008';
      ctx.fillText(p.text, Math.round(p.x) + 1, Math.round(p.y) + 1);
      ctx.fillStyle = p.color;
      ctx.fillText(p.text, Math.round(p.x), Math.round(p.y));
      ctx.restore();
    }

    ctx.restore();
  }

  function loop() {
    update();
    render();
    rafId = requestAnimationFrame(loop);
  }

  function onKeyDown(e) {
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
      e.preventDefault();
      keys.left = true;
    }
    if (e.code === 'ArrowRight' || e.code === 'KeyD') {
      e.preventDefault();
      keys.right = true;
    }
    if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
      e.preventDefault();
      if (!keys.jump) jumpJustPressed = true;
      keys.jump = true;
    }
  }
  function onKeyUp(e) {
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') keys.left = false;
    if (e.code === 'ArrowRight' || e.code === 'KeyD') keys.right = false;
    if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') keys.jump = false;
  }

  // On-screen button bindings (mouse & touch)
  const bindHold = (id, keyName, isJump = false) => {
    const btn = shell.querySelector(id);
    const down = (ev) => {
      ev.preventDefault();
      if (isJump && !keys.jump) jumpJustPressed = true;
      keys[keyName] = true;
    };
    const up = () => {
      keys[keyName] = false;
    };
    btn.addEventListener('pointerdown', down);
    btn.addEventListener('pointerup', up);
    btn.addEventListener('pointerleave', up);
    btn.addEventListener('pointercancel', up);
  };
  bindHold('#mbtn-left', 'left');
  bindHold('#mbtn-right', 'right');
  bindHold('#mbtn-jump', 'jump', true);
  shell.querySelector('#mbtn-reset').addEventListener('click', () => {
    sound.playChime();
    buildLevel();
  });

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);

  buildLevel();
  loop();

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
  };
}
