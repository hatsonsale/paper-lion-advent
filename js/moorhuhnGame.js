// Panoramic Moorhuhn-Style Carnival Shooting Gallery (Station 12 — 12 декабря)
// Wide 1320px scrolling winter valley (pan camera left/right by moving mouse near edges, just like original Moorhuhn!),
// 65 seconds, 2,500-point goal, combo streaks, and large, highly recognizable 8-bit cardboard targets!

import { sound } from './audio.js';

const W = 860;
const H = 480;
const WORLD_W = 1320;
const ROUND1_SCORE = 1500;
const ROUND2_SCORE = 3500;
const ROUND_SECONDS = 90;
const MAX_AMMO = 6;

const kuzTargetImg = new Image();
kuzTargetImg.src = 'assets/kuz-target-8bit.png?v=43';
const kuzHorseImg = new Image();
kuzHorseImg.src = 'assets/kuz-horse-8bit.png?v=43';

const KUZ_QUIPS = [
  '«А почему не в Excel?!»',
  '«Я бы переписала весь текст!»',
  '«Где согласование?!»',
  '«Я тут бывший шеф-редактор!»',
  '«Слишком креативно!»',
  '«Срочно на правку в пятницу!»',
  '«Давайте созвонимся на 2 часа!»',
];

export function mountMoorhuhnGame(container, onWin) {
  container.innerHTML = '';

  const shell = document.createElement('div');
  shell.className = 'moor-shell';
  shell.innerHTML = `
    <div class="moor-hud">
      <div class="moor-hud-item">
        <span>РАУНД / ОЧКИ</span>
        <strong id="moor-score">Р1 · 0 / ${ROUND1_SCORE}</strong>
      </div>
      <div class="moor-hud-item">
        <span>ВРЕМЯ</span>
        <strong id="moor-time">${ROUND_SECONDS}с</strong>
      </div>
      <div class="moor-hud-item">
        <span>СЕРИЯ</span>
        <strong id="moor-combo">×1</strong>
      </div>
      <div class="moor-hud-item">
        <span>ЗАРЯДЫ (ПКМ / ПРОБЕЛ)</span>
        <strong id="moor-ammo">🧨🧨🧨🧨🧨🧨</strong>
      </div>
    </div>
    <canvas class="moor-canvas" width="${W}" height="${H}"></canvas>
    <div class="moor-bottom">
      <div class="moor-log" id="moor-log">
        Двигай прицел к краям экрана, чтобы осматривать всю долину (как в Moorhuhn)! Сбивай коней (+100), Кузнецову (+150) и Кузнецову в цилиндре на коне (+250)!
      </div>
      <div class="moor-btns">
        <button type="button" class="moor-btn" id="moor-reload">🔄 Перезарядить (Space)</button>
        <button type="button" class="moor-btn moor-btn-sec" id="moor-restart">↺ Заново</button>
      </div>
    </div>
  `;
  container.appendChild(shell);

  const canvas = shell.querySelector('.moor-canvas');
  const ctx = canvas.getContext('2d');
  const scoreEl = shell.querySelector('#moor-score');
  const timeEl = shell.querySelector('#moor-time');
  const comboEl = shell.querySelector('#moor-combo');
  const ammoEl = shell.querySelector('#moor-ammo');
  const logEl = shell.querySelector('#moor-log');

  let score = 0;
  let round = 1; // 1 -> 2 -> 3 (Boss!)
  let boss = null; // { x, y, vx, hp, maxHp, hitFlash }
  let timeLeft = ROUND_SECONDS * 60;
  let ammo = MAX_AMMO;
  let combo = 0;
  let recoil = 0;
  let camX = (WORLD_W - W) / 2;
  let tick = 0;
  let won = false;
  let lost = false;
  let rafId = null;

  let mouseX = W / 2;
  let mouseY = H / 2 - 40;

  let targets = [];
  let popups = [];
  let puffs = [];
  let spawnTimer = 18;
  let nextId = 1;

  // 8 pop-up hiding spots across the wide 1320px winter panorama!
  const POPUP_SPOTS = [
    { x: 118, y: 298 }, // Stable window
    { x: 214, y: 318 }, // Pine left
    { x: 378, y: 288 }, // Snowdrift
    { x: 540, y: 306 }, // Center pine
    { x: 716, y: 286 }, // Fence snowdrift
    { x: 892, y: 310 }, // Right pine
    { x: 1054, y: 248 }, // Old Editorial Office window 1
    { x: 1124, y: 248 }, // Old Editorial Office window 2
  ];

  function setLog(t) {
    logEl.textContent = t;
  }

  function updateHUD() {
    if (round === 1) scoreEl.textContent = `Р1 · ${score} / ${ROUND1_SCORE}`;
    else if (round === 2) scoreEl.textContent = `Р2 · ${score} / ${ROUND2_SCORE}`;
    else scoreEl.textContent = boss ? `БОСС · HP ${boss.hp}/${boss.maxHp}` : `🏆 ${score}`;
    timeEl.textContent = `${Math.max(0, Math.ceil(timeLeft / 60))}с`;
    const mult = combo >= 5 ? 2 : combo >= 3 ? 1.5 : 1;
    comboEl.textContent = mult > 1 ? `🔥 ×${mult}` : '×1';
    ammoEl.textContent = ammo > 0 ? '🧨'.repeat(ammo) : 'ПУСТО! ПРОБЕЛ!';
  }

  function addPopup(wx, wy, text, color = '#ffe066') {
    popups.push({ x: wx, y: wy, text, color, life: 58 });
  }

  function reloadGun() {
    if (won || lost) return;
    ammo = MAX_AMMO;
    sound.playChime();
    updateHUD();
  }

  function initRound() {
    score = 0;
    round = 1;
    boss = null;
    timeLeft = ROUND_SECONDS * 60;
    ammo = MAX_AMMO;
    combo = 0;
    recoil = 0;
    camX = (WORLD_W - W) / 2;
    won = false;
    lost = false;
    targets = [];
    popups = [];
    puffs = [];
    spawnTimer = 14;
    updateHUD();
    setLog('Раунд 1/3 (Разминка)! Веди прицел к краям экрана, чтобы крутить обзор! Набери 1 500 очков, потом Раунд 2 и Финальный Босс!');
  }

  function checkRoundProgression() {
    if (round === 1 && score >= ROUND1_SCORE) {
      round = 2;
      sound.playStarUnlocked();
      addPopup(camX + W / 2, 130, '⚡ РАУНД 2: КОННЫЙ ГАЛОП!', '#fff3b0');
      setLog('⚡ РАУНД 2/3! Мишени ускоряются — дойди до 3 500 очков, чтобы вызвать Финального Босса!');
      updateHUD();
    } else if (round === 2 && score >= ROUND2_SCORE) {
      round = 3;
      boss = { x: WORLD_W / 2, y: 300, vx: 3.1, hp: 10, maxHp: 10, hitFlash: 0 };
      sound.playStarUnlocked();
      addPopup(camX + W / 2, 130, '🐴 РАУНД 3: БОСС «КОННЫЙ ПАРАД»!', '#ff8787');
      setLog('🔥 ФИНАЛЬНЫЙ БОСС! Огромный картонный «Конный парад Кузнецовой» (10 попаданий) — сбей его из ружья!');
      updateHUD();
    }
  }

  function spawnTarget() {
    const r = Math.random();
    if (r < 0.28) {
      // Galloping Cardboard Horse (far or near)
      const dir = Math.random() < 0.5 ? 1 : -1;
      const far = Math.random() < 0.42;
      const y = far ? 236 + Math.random() * 24 : 312 + Math.random() * 44;
      targets.push({
        id: nextId++,
        kind: 'horse',
        x: dir > 0 ? -65 : WORLD_W + 65,
        y,
        baseY: y,
        vx: dir * (far ? 2.5 : 2.1 + Math.random() * 1.0),
        scale: far ? 0.82 : 1.12,
        pts: far ? 150 : 100,
        life: 0,
        maxLife: 620,
        hit: false,
        fallT: 0,
        quip: '',
      });
    } else if (r < 0.62) {
      // PRIZE TARGET: Large Equestrian "Kuznetsova on Horseback" in black dressage top hat!
      const dir = Math.random() < 0.5 ? 1 : -1;
      const y = 290 + Math.random() * 54;
      targets.push({
        id: nextId++,
        kind: 'kuz_horse',
        x: dir > 0 ? -75 : WORLD_W + 75,
        y,
        baseY: y,
        vx: dir * (2.2 + Math.random() * 1.1),
        scale: 1.15,
        pts: 250,
        life: 0,
        maxLife: 650,
        hit: false,
        fallT: 0,
        quip: KUZ_QUIPS[Math.floor(Math.random() * KUZ_QUIPS.length)],
      });
    } else if (r < 0.88) {
      // Large recognizable Pop-up "Kuznetsova" with fluffy curls & big round black glasses!
      const spot = POPUP_SPOTS[Math.floor(Math.random() * POPUP_SPOTS.length)];
      if (targets.some((t) => t.kind === 'kuz_popup' && !t.hit && Math.hypot(t.x - spot.x, t.baseY - spot.y) < 35)) {
        return;
      }
      targets.push({
        id: nextId++,
        kind: 'kuz_popup',
        x: spot.x,
        y: spot.y + 42,
        baseY: spot.y,
        vx: 0,
        scale: 1.15,
        pts: 150,
        life: 0,
        maxLife: 175,
        hit: false,
        fallT: 0,
        quip: KUZ_QUIPS[Math.floor(Math.random() * KUZ_QUIPS.length)],
      });
    } else {
      // Friendly Pigeon decoy in the sky (DON'T SHOOT!)
      const dir = Math.random() < 0.5 ? 1 : -1;
      const y = 82 + Math.random() * 84;
      targets.push({
        id: nextId++,
        kind: 'pigeon',
        x: dir > 0 ? -40 : WORLD_W + 40,
        y,
        baseY: y,
        vx: dir * 2.2,
        scale: 1,
        pts: -50,
        life: 0,
        maxLife: 600,
        hit: false,
        fallT: 0,
        quip: 'О, это голубь!',
      });
    }
  }

  function shootAt(sx, sy) {
    if (won || lost) return;
    const wx = sx + camX;
    const wy = sy;

    if (ammo <= 0) {
      sound.playWrong();
      addPopup(wx, wy - 14, 'ЩЁЛК! ПЕРЕЗАРЯДИ (Space / ПКМ)', '#ff8787');
      return;
    }

    ammo--;
    recoil = 15;
    updateHUD();

    for (let i = 0; i < 6; i++) {
      const a = Math.random() * Math.PI * 2;
      puffs.push({ x: wx, y: wy, vx: Math.cos(a) * 1.9, vy: Math.sin(a) * 1.9, r: 5 + Math.random() * 4, life: 16 });
    }

    // Check Boss hit first in Round 3!
    if (boss && Math.hypot(wx - boss.x, wy - (boss.y - 24)) < 78) {
      boss.hp--;
      boss.hitFlash = 10;
      boss.vx = (boss.vx >= 0 ? -1 : 1) * (3.2 + (boss.maxHp - boss.hp) * 0.2);
      score += 200;
      sound.playStarUnlocked();
      addPopup(boss.x, boss.y - 72, `💥 БОСС -1 HP! (${boss.hp}/${boss.maxHp})`, '#ffe066');
      setLog(`🎯 Попадание по Боссу! Осталось ${boss.hp} попаданий! ${KUZ_QUIPS[boss.hp % KUZ_QUIPS.length]}`);
      updateHUD();
      if (boss.hp <= 0) {
        boss = null;
        won = true;
        sound.playStarUnlocked();
        setLog(`🏆 ВСЕ 3 РАУНДА И БОСС ПРОЙДЕНЫ! Финальный рекорд: ${score} очков! Забирай награду внизу ★`);
        if (onWin) onWin();
      }
      return;
    }

    let hitTarget = null;
    for (let i = targets.length - 1; i >= 0; i--) {
      const t = targets[i];
      if (t.hit) continue;
      const hitR = t.kind === 'kuz_horse' ? 54 : t.kind === 'horse' ? 42 * t.scale : 40;
      if (Math.hypot(wx - t.x, wy - (t.y - 16)) < hitR) {
        hitTarget = t;
        break;
      }
    }

    if (hitTarget) {
      hitTarget.hit = true;
      hitTarget.fallT = 1;
      if (hitTarget.pts > 0) {
        combo++;
        const mult = combo >= 5 ? 2 : combo >= 3 ? 1.5 : 1;
        const gained = Math.round(hitTarget.pts * mult);
        score += gained;
        sound.playStarUnlocked();
        addPopup(
          hitTarget.x,
          hitTarget.y - 46,
          mult > 1 ? `ПОП! +${gained} (×${mult})` : `ПОП! +${gained}`,
          hitTarget.kind === 'kuz_horse' ? '#fff3b0' : '#a5ffd6'
        );
        if (hitTarget.kind === 'kuz_horse') {
          setLog(`🎯 В яблочко! «Кузнецова на коне» сбита (+${gained})! ${hitTarget.quip}`);
        } else if (hitTarget.kind === 'kuz_popup') {
          setLog(`🎯 Мишень «Кузнецова» сбита (+${gained})! ${hitTarget.quip}`);
        }
        checkRoundProgression();
      } else {
        combo = 0;
        score = Math.max(0, score + hitTarget.pts);
        sound.playWrong();
        addPopup(hitTarget.x, hitTarget.y - 26, 'ЭЙ! ЭТО ЖЕ ГОЛУБЬ! -50', '#ff6b6b');
        setLog('🕊️ Не стреляй в голубя — это наш пасхальный голубь!');
      }
      updateHUD();
    } else {
      combo = 0;
      sound.playChime();
      updateHUD();
    }
  }

  function update() {
    tick++;
    if (recoil > 0) recoil *= 0.78;
    if (recoil < 0.3) recoil = 0;

    // Smooth Moorhuhn edge-panning camera!
    if (mouseX < 110) {
      camX = Math.max(0, camX - (110 - mouseX) * 0.085);
    } else if (mouseX > W - 110) {
      camX = Math.min(WORLD_W - W, camX + (mouseX - (W - 110)) * 0.085);
    }

    for (let i = puffs.length - 1; i >= 0; i--) {
      const p = puffs[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life--;
      if (p.life <= 0) puffs.splice(i, 1);
    }
    for (let i = popups.length - 1; i >= 0; i--) {
      popups[i].y -= 0.7;
      popups[i].life--;
      if (popups[i].life <= 0) popups.splice(i, 1);
    }

    if (won || lost) return;

    timeLeft--;
    if (tick % 15 === 0) updateHUD();
    if (timeLeft <= 0) {
      lost = true;
      sound.playWrong();
      setLog(`⏰ Время вышло! Набрано ${score} очков (Раунд ${round}/3). Жми «↺ Заново»!`);
      return;
    }

    if (boss) {
      if (boss.hitFlash > 0) boss.hitFlash--;
      boss.x += boss.vx;
      boss.y = 300 + Math.sin(tick * 0.1) * 18;
      if (boss.x < 130) boss.vx = Math.abs(boss.vx);
      if (boss.x > WORLD_W - 130) boss.vx = -Math.abs(boss.vx);
    }

    spawnTimer--;
    if (spawnTimer <= 0 && targets.length < (round === 1 ? 8 : 10)) {
      spawnTarget();
      spawnTimer = round === 1 ? 28 + Math.floor(Math.random() * 20) : 20 + Math.floor(Math.random() * 16);
    }

    for (let i = targets.length - 1; i >= 0; i--) {
      const t = targets[i];
      t.life++;
      if (t.hit) {
        t.fallT += 0.14;
        if (t.fallT >= 1.9) targets.splice(i, 1);
        continue;
      }

      if (t.kind === 'kuz_popup') {
        if (t.life < 20) t.y = t.baseY + (1 - t.life / 20) * 44;
        else if (t.life > t.maxLife - 20) t.y = t.baseY + ((t.life - (t.maxLife - 20)) / 20) * 44;
        else t.y = t.baseY;
        if (t.life >= t.maxLife) targets.splice(i, 1);
      } else {
        t.x += t.vx;
        t.y = t.baseY + Math.sin(tick * 0.16 + t.id) * (t.kind === 'pigeon' ? 9 : 5);
        if (t.x < -100 || t.x > WORLD_W + 100) targets.splice(i, 1);
      }
    }
  }

  // ---------- LARGE, RECOGNIZABLE 8-BIT CARDBOARD TARGET SPRITES ----------

  function drawCardboardHorse(x, y, scale, dir, withKuz, fallT) {
    ctx.save();
    ctx.translate(Math.round(x), Math.round(y));
    ctx.scale(scale, Math.max(0.08, 1 - fallT * 0.65) * scale);

    if (withKuz && kuzHorseImg.complete && kuzHorseImg.naturalWidth > 0) {
      ctx.save();
      ctx.scale(dir, 1);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(kuzHorseImg, -52, -74, 104, 104);
      ctx.restore();
      ctx.fillStyle = '#1b2434';
      ctx.fillRect(-34, -84, 68, 13);
      ctx.strokeStyle = '#ffd166';
      ctx.lineWidth = 1;
      ctx.strokeRect(-34, -84, 68, 13);
      ctx.fillStyle = '#ffe066';
      ctx.font = 'bold 8.5px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('КУЗНЕЦОВА', 0, -74.5);
      ctx.restore();
      return;
    }

    ctx.scale(dir, 1);

    // Wooden carnival stick
    ctx.fillStyle = '#7c4d2b';
    ctx.fillRect(-3, 8, 6, 24);

    // Cardboard silhouette backing
    ctx.fillStyle = '#efe3c8';
    ctx.beginPath();
    ctx.roundRect(-34, withKuz ? -62 : -28, 68, withKuz ? 74 : 40, 8);
    ctx.fill();
    ctx.strokeStyle = '#6b4423';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Detailed Bay Horse (with white forehead blaze & black-and-red bridle!)
    ctx.fillStyle = '#8c4f24'; // rich bay horse coat
    ctx.fillRect(-22, -13, 36, 16);
    ctx.fillRect(10, -28, 13, 19); // arched neck
    ctx.fillRect(18, -26, 12, 9);  // head
    ctx.fillStyle = '#ffffff';     // white star blaze on forehead!
    ctx.fillRect(26, -24, 3, 4);
    ctx.fillStyle = '#241812';     // dark braided mane, tail & bridle
    ctx.fillRect(7, -28, 5, 16);
    ctx.fillRect(-26, -11, 5, 12);
    ctx.fillRect(18, -24, 11, 2);  // black leather bridle
    ctx.fillStyle = '#b8252b';     // crimson browband accent!
    ctx.fillRect(18, -26, 9, 2);
    ctx.fillStyle = '#663616';     // legs
    ctx.fillRect(-19, 3, 6, 9);
    ctx.fillRect(8, 3, 6, 9);
    ctx.fillStyle = '#18141c';     // dark horse eye
    ctx.fillRect(21, -23, 3, 3);

    if (withKuz) {
      // LARGE, SUPER-RECOGNIZABLE 8-BIT EQUESTRIAN KUZNETSOVA!
      // Dark navy dressage jacket with gold lapel trim & white stock tie cravat!
      ctx.fillStyle = '#1b283f';
      ctx.fillRect(-13, -31, 22, 19);
      ctx.fillStyle = '#ffffff'; // crisp white dressage cravat
      ctx.fillRect(-5, -31, 7, 14);
      ctx.fillStyle = '#e5b24c'; // gold pin & lapel edge
      ctx.fillRect(-4, -25, 5, 1.5);
      ctx.fillRect(-8, -29, 1.5, 10);
      ctx.fillRect(4, -29, 1.5, 10);

      // Expressive 8-bit face + brown curls + red lipstick!
      ctx.fillStyle = '#7a5236'; // brown curls at back/sides
      ctx.fillRect(-12, -45, 5, 13);
      ctx.fillRect(4, -45, 4, 11);
      ctx.fillStyle = '#f4d2bc'; // face
      ctx.fillRect(-9, -46, 15, 15);
      // Eyes & brows
      ctx.fillStyle = '#3b2c24';
      ctx.fillRect(-7, -42, 4, 1.5);
      ctx.fillRect(0, -42, 4, 1.5);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(-6, -40, 3, 3);
      ctx.fillRect(0, -40, 3, 3);
      ctx.fillStyle = '#2d3b2d';
      ctx.fillRect(-5, -39.5, 2, 2);
      ctx.fillRect(1, -39.5, 2, 2);
      // Smile
      ctx.fillStyle = '#d96b6b';
      ctx.fillRect(-5, -34, 6, 2);

      // Iconic Tall Glossy Black Dressage Top Hat!
      ctx.fillStyle = '#14171f';
      ctx.fillRect(-14, -48, 25, 3.5); // wide curved brim
      ctx.fillRect(-10, -59, 17, 12);  // tall crown
      ctx.fillStyle = '#343b4d';       // woven black hatband
      ctx.fillRect(-10, -51, 17, 3);
      ctx.fillStyle = '#525c73';       // top highlight
      ctx.fillRect(-8, -58, 5, 2);

      // Red carnival bullseye target on jacket
      ctx.fillStyle = '#d9383a';
      ctx.beginPath();
      ctx.arc(-2, -20, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-2, -20, 2.5, 0, Math.PI * 2);
      ctx.fill();

      // Unflipped Nameplate
      ctx.scale(dir, 1);
      ctx.fillStyle = '#1b2434';
      ctx.fillRect(-30, -73, 60, 12);
      ctx.strokeStyle = '#ffd166';
      ctx.lineWidth = 1;
      ctx.strokeRect(-30, -73, 60, 12);
      ctx.fillStyle = '#ffe066';
      ctx.font = 'bold 8px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('КУЗНЕЦОВА', 0, -64);
    }

    ctx.restore();
  }

  function drawKuzPopup(x, y, scale, fallT) {
    ctx.save();
    ctx.translate(Math.round(x), Math.round(y));
    ctx.scale(scale, Math.max(0.08, 1 - fallT * 0.65) * scale);

    if (kuzTargetImg.complete && kuzTargetImg.naturalWidth > 0) {
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(kuzTargetImg, -38, -56, 76, 88);
      ctx.fillStyle = '#1b2434';
      ctx.fillRect(-34, -66, 68, 13);
      ctx.strokeStyle = '#ffd166';
      ctx.lineWidth = 1;
      ctx.strokeRect(-34, -66, 68, 13);
      ctx.fillStyle = '#ffe066';
      ctx.font = 'bold 8.5px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('КУЗНЕЦОВА', 0, -56.5);
      ctx.restore();
      return;
    }

    // Wooden stick & cardboard target frame
    ctx.fillStyle = '#7c4d2b';
    ctx.fillRect(-3, 12, 6, 20);
    ctx.fillStyle = '#f4ead2';
    ctx.beginPath();
    ctx.roundRect(-28, -44, 56, 58, 8);
    ctx.fill();
    ctx.strokeStyle = '#6b4423';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Crisp White T-shirt with ribbed crew collar (straight from photo #1!)
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(-19, -5, 38, 18);
    ctx.strokeStyle = '#cfd6e0';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, -5, 9, 0, Math.PI);
    ctx.stroke();

    // Fluffy voluminous chestnut-brown curly hair halo!
    ctx.fillStyle = '#6e472b';
    const curls = [
      [-14, -28, 7], [-8, -34, 8], [0, -36, 8], [9, -34, 8], [15, -28, 7],
      [-17, -19, 7], [17, -19, 7], [-15, -11, 6], [15, -11, 6],
    ];
    for (const [cx, cy, cr] of curls) {
      ctx.beginPath();
      ctx.arc(cx, cy, cr, 0, Math.PI * 2);
      ctx.fill();
    }
    // Golden-brown curl highlights
    ctx.fillStyle = '#a37248';
    for (const [cx, cy] of [[-11, -31], [0, -35], [11, -30], [-15, -19], [15, -18]]) {
      ctx.beginPath();
      ctx.arc(cx, cy, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Face & neck
    ctx.fillStyle = '#ecc5ae';
    ctx.fillRect(-6, -11, 12, 8);
    ctx.fillStyle = '#f5d2bc';
    ctx.beginPath();
    ctx.ellipse(0, -21, 12, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    // Little gold hoop earrings!
    ctx.fillStyle = '#ffd166';
    ctx.fillRect(-13, -17, 2.5, 4);
    ctx.fillRect(10.5, -17, 2.5, 4);

    // Eyes behind BIG ROUND BLACK-RIMMED GLASSES!
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(-8, -24, 5, 3.5);
    ctx.fillRect(3, -24, 5, 3.5);
    ctx.fillStyle = '#241e1c';
    ctx.fillRect(-6.5, -23.5, 2.5, 2.5);
    ctx.fillRect(4.5, -23.5, 2.5, 2.5);

    ctx.strokeStyle = '#14171f';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(-5.5, -22, 5.2, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(5.5, -22, 5.2, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-0.5, -22);
    ctx.lineTo(0.5, -22);
    ctx.stroke();

    // Coral-pink lips!
    ctx.fillStyle = '#e05a65';
    ctx.beginPath();
    ctx.ellipse(0, -13, 4.2, 1.8, 0, 0, Math.PI * 2);
    ctx.fill();

    // Carnival bullseye on white tee
    ctx.fillStyle = '#d9383a';
    ctx.beginPath();
    ctx.arc(0, 4, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(0, 4, 2.5, 0, Math.PI * 2);
    ctx.fill();

    // Nameplate
    ctx.fillStyle = '#1b2434';
    ctx.fillRect(-30, -54, 60, 12);
    ctx.strokeStyle = '#ffd166';
    ctx.lineWidth = 1;
    ctx.strokeRect(-30, -54, 60, 12);
    ctx.fillStyle = '#ffe066';
    ctx.font = 'bold 8px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('КУЗНЕЦОВА', 0, -45);

    ctx.restore();
  }

  function drawPigeonDecoy(x, y, dir, fallT) {
    ctx.save();
    ctx.translate(Math.round(x), Math.round(y));
    ctx.scale(dir, Math.max(0.1, 1 - fallT * 0.5));
    const flap = Math.sin(tick * 0.35) * 9;
    ctx.fillStyle = '#8b9bb4';
    ctx.beginPath();
    ctx.ellipse(0, 0, 15, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#65758f';
    ctx.beginPath();
    ctx.moveTo(-4, -2);
    ctx.lineTo(-14, -15 + flap);
    ctx.lineTo(6, -4);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#f2a65a';
    ctx.fillRect(13, -2, 5, 3);
    ctx.restore();
  }

  function render() {
    // 1. Crisp Winter Sky
    const sky = ctx.createLinearGradient(0, 0, 0, 290);
    sky.addColorStop(0, '#5a8fd4');
    sky.addColorStop(1, '#cde2fa');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, 300);

    ctx.save();
    ctx.translate(-Math.round(camX), 0);

    // Clouds across wide 1320px panorama
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    for (let i = 0; i < 6; i++) {
      const cx = ((i * 250 + tick * 0.16) % (WORLD_W + 140)) - 70;
      const cy = 50 + (i % 2) * 32;
      ctx.beginPath();
      ctx.arc(cx, cy, 20, 0, Math.PI * 2);
      ctx.arc(cx + 22, cy - 6, 24, 0, Math.PI * 2);
      ctx.arc(cx + 44, cy, 18, 0, Math.PI * 2);
      ctx.fill();
    }

    // Distant snowy hills across entire 1320px valley
    ctx.fillStyle = '#cfe0f5';
    ctx.beginPath();
    ctx.ellipse(220, 290, 280, 82, 0, Math.PI, 0);
    ctx.ellipse(660, 295, 320, 92, 0, Math.PI, 0);
    ctx.ellipse(1100, 290, 290, 85, 0, Math.PI, 0);
    ctx.fill();

    // Left landmark: Wooden Equestrian Stable ("КОНЮШНЯ")!
    ctx.fillStyle = '#6b3e24';
    ctx.fillRect(54, 198, 134, 88);
    ctx.fillStyle = '#eef5ff';
    ctx.fillRect(46, 190, 150, 10);
    ctx.fillStyle = '#241812';
    ctx.fillRect(96, 224, 44, 52);
    ctx.fillStyle = '#ffe082';
    ctx.font = 'bold 9px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('КОНЮШНЯ', 121, 214);

    // Right landmark: Old Editorial Office!
    ctx.fillStyle = '#475569';
    ctx.fillRect(1010, 186, 166, 98);
    ctx.fillStyle = '#eef5ff';
    ctx.fillRect(1002, 178, 182, 10);
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(1034, 212, 42, 42);
    ctx.fillRect(1104, 212, 42, 42);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = 'bold 9px Inter, sans-serif';
    ctx.fillText('СТАРАЯ РЕДАКЦИЯ', 1093, 202);

    // Far-lane targets
    for (const t of targets) {
      if (t.kind === 'pigeon') drawPigeonDecoy(t.x, t.y, t.vx >= 0 ? 1 : -1, t.fallT);
      if (t.kind === 'horse' && t.scale < 0.95) drawCardboardHorse(t.x, t.y, t.scale, t.vx >= 0 ? 1 : -1, false, t.fallT);
    }

    // Midground snowy valley
    ctx.fillStyle = '#e6f0fc';
    ctx.fillRect(0, 282, WORLD_W, 145);
    ctx.fillStyle = '#c4d8f2';
    ctx.fillRect(0, 282, WORLD_W, 4);

    // Pop-up Kuznetsova targets (behind pines/snowdrifts!)
    for (const t of targets) {
      if (t.kind === 'kuz_popup') drawKuzPopup(t.x, t.y, t.scale, t.fallT);
    }

    // Foreground Snowy Pines & Snowdrifts covering the pop-up spots
    for (const sp of POPUP_SPOTS) {
      if (sp.y < 270) continue; // windows don't get trees
      ctx.fillStyle = '#1d4d3e';
      ctx.beginPath();
      ctx.moveTo(sp.x, sp.y - 24);
      ctx.lineTo(sp.x - 30, sp.y + 30);
      ctx.lineTo(sp.x + 30, sp.y + 30);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#eef6ff';
      ctx.beginPath();
      ctx.moveTo(sp.x, sp.y - 24);
      ctx.lineTo(sp.x - 16, sp.y + 2);
      ctx.lineTo(sp.x + 16, sp.y + 2);
      ctx.closePath();
      ctx.fill();
    }

    // Near-lane galloping targets (Horses & Equestrian Kuznetsova on Horseback!)
    for (const t of targets) {
      if (t.kind === 'kuz_horse') drawCardboardHorse(t.x, t.y, t.scale, t.vx >= 0 ? 1 : -1, true, t.fallT);
      if (t.kind === 'horse' && t.scale >= 0.95) drawCardboardHorse(t.x, t.y, t.scale, t.vx >= 0 ? 1 : -1, false, t.fallT);
    }

    // Round 3 Giant Cardboard Boss ("Конный парад Кузнецовой"!)
    if (boss) {
      ctx.save();
      if (boss.hitFlash > 0) ctx.filter = 'brightness(1.6)';
      drawCardboardHorse(boss.x, boss.y, 1.85, boss.vx >= 0 ? 1 : -1, true, 0);
      ctx.restore();
      // Boss HP bar
      ctx.fillStyle = '#1b2434';
      ctx.fillRect(boss.x - 62, boss.y - 162, 124, 14);
      ctx.fillStyle = '#e03131';
      ctx.fillRect(boss.x - 60, boss.y - 160, (boss.hp / boss.maxHp) * 120, 10);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 8px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`БОСС · ${boss.hp}/${boss.maxHp}`, boss.x, boss.y - 152);
    }

    // Smoke puffs & score popups (world-space)
    for (const p of puffs) {
      ctx.fillStyle = `rgba(255, 252, 240, ${p.life / 16})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    for (const p of popups) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, p.life / 18);
      ctx.font = 'bold 15px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#141008';
      ctx.fillText(p.text, Math.round(p.x) + 1, Math.round(p.y) + 1);
      ctx.fillStyle = p.color;
      ctx.fillText(p.text, Math.round(p.x), Math.round(p.y));
      ctx.restore();
    }

    ctx.restore();

    // Screen-space panning hints on left/right edges!
    if (camX > 8) {
      ctx.fillStyle = 'rgba(20, 32, 54, 0.45)';
      ctx.fillRect(8, H / 2 - 22, 26, 44);
      ctx.fillStyle = '#ffe082';
      ctx.font = 'bold 18px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('◀', 21, H / 2 + 6);
    }
    if (camX < WORLD_W - W - 8) {
      ctx.fillStyle = 'rgba(20, 32, 54, 0.45)';
      ctx.fillRect(W - 34, H / 2 - 22, 26, 44);
      ctx.fillStyle = '#ffe082';
      ctx.font = 'bold 18px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('▶', W - 21, H / 2 + 6);
    }

    // Wooden Carnival Counter at bottom
    ctx.fillStyle = '#6b3e24';
    ctx.fillRect(0, H - 58, W, 58);
    ctx.fillStyle = '#8c5332';
    ctx.fillRect(0, H - 58, W, 8);
    ctx.fillStyle = '#d4a64a';
    ctx.fillRect(0, H - 50, W, 2);

    // First-person Carnival Cork Rifle
    ctx.save();
    const gunBaseX = W * 0.5 + (mouseX - W * 0.5) * 0.28;
    const gunBaseY = H - 8 + recoil * 1.5;
    const gunAngle = Math.atan2(mouseY - gunBaseY, mouseX - gunBaseX) + Math.PI / 2;
    ctx.translate(gunBaseX, gunBaseY);
    ctx.rotate(gunAngle * 0.45);
    ctx.fillStyle = '#5c341d';
    ctx.fillRect(-15, -48, 30, 62);
    ctx.fillStyle = '#8c5332';
    ctx.fillRect(-11, -44, 22, 50);
    ctx.fillStyle = '#2d3748';
    ctx.fillRect(-10, -112, 9, 70);
    ctx.fillRect(1, -112, 9, 70);
    ctx.fillStyle = '#718096';
    ctx.fillRect(-8, -110, 2, 64);
    ctx.fillRect(3, -110, 2, 64);
    if (recoil > 8) {
      ctx.fillStyle = '#fff3b0';
      ctx.beginPath();
      ctx.arc(0, -118, 18, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    if (ammo === 0 && !won && !lost) {
      ctx.fillStyle = 'rgba(184, 37, 43, 0.9)';
      ctx.beginPath();
      ctx.roundRect(W / 2 - 145, H - 102, 290, 28, 8);
      ctx.fill();
      ctx.fillStyle = '#fff8dc';
      ctx.font = 'bold 12px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🔄 ПУСТО! НАЖМИ ПРОБЕЛ ИЛИ ПКМ', W / 2, H - 84);
    }

    // Classic Red Moorhuhn Crosshair
    ctx.save();
    ctx.translate(mouseX, mouseY);
    ctx.strokeStyle = ammo > 0 ? '#e03131' : '#94a3b8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, 15, 0, Math.PI * 2);
    ctx.moveTo(-22, 0);
    ctx.lineTo(-8, 0);
    ctx.moveTo(8, 0);
    ctx.lineTo(22, 0);
    ctx.moveTo(0, -22);
    ctx.lineTo(0, -8);
    ctx.moveTo(0, 8);
    ctx.lineTo(0, 22);
    ctx.stroke();
    ctx.fillStyle = '#e03131';
    ctx.fillRect(-1.5, -1.5, 3, 3);
    ctx.restore();

    if (won) {
      ctx.fillStyle = 'rgba(20, 82, 54, 0.94)';
      ctx.beginPath();
      ctx.roundRect(W / 2 - 200, 92, 400, 58, 12);
      ctx.fill();
      ctx.strokeStyle = '#ffe066';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.fillStyle = '#fff8dc';
      ctx.font = 'bold 19px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`🏆 РЕКОРД ТИРА: ${score} ОЧКОВ!`, W / 2, 128);
    }
  }

  function loop() {
    update();
    render();
    rafId = requestAnimationFrame(loop);
  }

  function getPos(ev) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((ev.clientX - rect.left) / rect.width) * W,
      y: ((ev.clientY - rect.top) / rect.height) * H,
    };
  }

  canvas.addEventListener('pointermove', (ev) => {
    const p = getPos(ev);
    mouseX = p.x;
    mouseY = p.y;
  });

  canvas.addEventListener('pointerdown', (ev) => {
    if (ev.button === 2) {
      ev.preventDefault();
      reloadGun();
      return;
    }
    const p = getPos(ev);
    mouseX = p.x;
    mouseY = p.y;
    shootAt(p.x, p.y);
  });

  canvas.addEventListener('contextmenu', (ev) => {
    ev.preventDefault();
    reloadGun();
  });

  shell.querySelector('#moor-reload').addEventListener('click', reloadGun);
  shell.querySelector('#moor-restart').addEventListener('click', () => {
    sound.playChime();
    initRound();
  });

  function onKeyDown(e) {
    if (e.code === 'Space' || e.code === 'KeyR') {
      e.preventDefault();
      reloadGun();
    }
  }
  window.addEventListener('keydown', onKeyDown);

  initRound();
  loop();

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    window.removeEventListener('keydown', onKeyDown);
  };
}
