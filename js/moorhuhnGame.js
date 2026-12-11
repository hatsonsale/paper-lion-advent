// Carnival Shooting Gallery (Moorhuhn-style!) — Station 12 (12 декабря)
// Aim the carnival cork rifle at cardboard Horses, "Kuznetsova on Horseback" & pop-up
// "Kuznetsova" targets hiding behind snowdrifts, pines & office windows!
// Don't hit the friendly Pigeon or Paper Lion! Reach 1,200 points in 45 seconds!

import { sound } from './audio.js';

const W = 760;
const H = 420;
const TARGET_SCORE = 1200;
const ROUND_SECONDS = 45;
const MAX_AMMO = 6;

const KUZ_QUIPS = [
  '«А почему не в Excel?!»',
  '«Я бы всё переписала!»',
  '«Где согласование?!»',
  '«А я бывший шеф-ред!»',
  '«Слишком креативно!»',
  '«Срочно на правку!»',
];

export function mountMoorhuhnGame(container, onWin) {
  container.innerHTML = '';

  const shell = document.createElement('div');
  shell.className = 'moor-shell';
  shell.innerHTML = `
    <div class="moor-hud">
      <div class="moor-hud-item">
        <span>ОЧКИ</span>
        <strong id="moor-score">0 / ${TARGET_SCORE}</strong>
      </div>
      <div class="moor-hud-item">
        <span>ВРЕМЯ</span>
        <strong id="moor-time">${ROUND_SECONDS}с</strong>
      </div>
      <div class="moor-hud-item">
        <span>ЗАРЯДЫ (ПКМ / ПРОБЕЛ)</span>
        <strong id="moor-ammo">🧨🧨🧨🧨🧨🧨</strong>
      </div>
    </div>
    <canvas class="moor-canvas" width="${W}" height="${H}"></canvas>
    <div class="moor-bottom">
      <div class="moor-log" id="moor-log">
        Ярмарочный тир в духе Moorhuhn! Сбивай картонных коней (+100), Кузнецову (+150) и Кузнецову на коне (+250)! Не трогай голубя и Льва!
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
  const ammoEl = shell.querySelector('#moor-ammo');
  const logEl = shell.querySelector('#moor-log');

  let score = 0;
  let timeLeft = ROUND_SECONDS * 60;
  let ammo = MAX_AMMO;
  let recoil = 0;
  let reloadFlash = 0;
  let tick = 0;
  let won = false;
  let lost = false;
  let rafId = null;

  let mouseX = W / 2;
  let mouseY = H / 2 - 40;

  let targets = []; // { id, kind: 'horse'|'kuz_horse'|'kuz_popup'|'pigeon'|'lion', x, y, vx, scale, baseY, life, maxLife, hit, fallT, quip }
  let popups = [];
  let puffs = [];
  let spawnTimer = 20;
  let nextId = 1;

  // Pop-up hiding spots behind pine trees, snowdrifts & old office windows
  const POPUP_SPOTS = [
    { x: 118, y: 274 },
    { x: 256, y: 244 },
    { x: 432, y: 266 },
    { x: 598, y: 224 }, // Old editorial office window!
    { x: 644, y: 224 },
    { x: 676, y: 282 },
  ];

  function setLog(t) {
    logEl.textContent = t;
  }

  function updateHUD() {
    scoreEl.textContent = `${score} / ${TARGET_SCORE}`;
    timeEl.textContent = `${Math.max(0, Math.ceil(timeLeft / 60))}с`;
    ammoEl.textContent = ammo > 0 ? '🧨'.repeat(ammo) : 'ПУСТО! ЖМИ ПРОБЕЛ!';
  }

  function addPopup(x, y, text, color = '#ffe066') {
    popups.push({ x, y, text, color, life: 54 });
  }

  function reloadGun() {
    if (won || lost) return;
    ammo = MAX_AMMO;
    reloadFlash = 14;
    sound.playChime();
    updateHUD();
  }

  function initRound() {
    score = 0;
    timeLeft = ROUND_SECONDS * 60;
    ammo = MAX_AMMO;
    recoil = 0;
    reloadFlash = 0;
    won = false;
    lost = false;
    targets = [];
    popups = [];
    puffs = [];
    spawnTimer = 18;
    updateHUD();
    setLog('Целься и стреляй! Картонный конь +100, Кузнецова из-за куста +150, Кузнецова НА КОНЕ +250! Перезарядка — Пробел или ПКМ.');
  }

  function spawnTarget() {
    const r = Math.random();
    if (r < 0.3) {
      // Galloping Cardboard Horse (far or mid lane)
      const dir = Math.random() < 0.5 ? 1 : -1;
      const far = Math.random() < 0.45;
      const y = far ? 215 + Math.random() * 25 : 282 + Math.random() * 35;
      targets.push({
        id: nextId++,
        kind: 'horse',
        x: dir > 0 ? -55 : W + 55,
        y,
        baseY: y,
        vx: dir * (far ? 2.3 : 1.9 + Math.random() * 0.9),
        scale: far ? 0.78 : 1.05,
        pts: far ? 150 : 100,
        life: 0,
        maxLife: 450,
        hit: false,
        fallT: 0,
        quip: '',
      });
    } else if (r < 0.62) {
      // PRIZE TARGET: Cardboard "Lena Kuznetsova on Horseback"!
      const dir = Math.random() < 0.5 ? 1 : -1;
      const y = 264 + Math.random() * 44;
      targets.push({
        id: nextId++,
        kind: 'kuz_horse',
        x: dir > 0 ? -65 : W + 65,
        y,
        baseY: y,
        vx: dir * (2.0 + Math.random() * 1.1),
        scale: 1.05,
        pts: 250,
        life: 0,
        maxLife: 460,
        hit: false,
        fallT: 0,
        quip: KUZ_QUIPS[Math.floor(Math.random() * KUZ_QUIPS.length)],
      });
    } else if (r < 0.86) {
      // Pop-up Cardboard "Kuznetsova" peeking out from snowdrift / pine / office window!
      const spot = POPUP_SPOTS[Math.floor(Math.random() * POPUP_SPOTS.length)];
      if (targets.some((t) => t.kind === 'kuz_popup' && !t.hit && Math.hypot(t.x - spot.x, t.baseY - spot.y) < 30)) {
        return;
      }
      targets.push({
        id: nextId++,
        kind: 'kuz_popup',
        x: spot.x,
        y: spot.y + 32,
        baseY: spot.y,
        vx: 0,
        scale: 1,
        pts: 150,
        life: 0,
        maxLife: 155,
        hit: false,
        fallT: 0,
        quip: KUZ_QUIPS[Math.floor(Math.random() * KUZ_QUIPS.length)],
      });
    } else {
      // Friendly decoy: Pigeon flying in the sky (DON'T SHOOT!)
      const dir = Math.random() < 0.5 ? 1 : -1;
      const y = 85 + Math.random() * 75;
      targets.push({
        id: nextId++,
        kind: 'pigeon',
        x: dir > 0 ? -40 : W + 40,
        y,
        baseY: y,
        vx: dir * 2.1,
        scale: 1,
        pts: -50,
        life: 0,
        maxLife: 420,
        hit: false,
        fallT: 0,
        quip: 'О, это голубь!',
      });
    }
  }

  function shootAt(mx, my) {
    if (won || lost) return;
    if (ammo <= 0) {
      sound.playWrong();
      addPopup(mx, my - 14, 'ЩЁЛК! ПЕРЕЗАРЯДИ (Space / ПКМ)', '#ff8787');
      return;
    }

    ammo--;
    recoil = 14;
    updateHUD();

    // Cork pop smoke puff at crosshair & gun barrel
    for (let i = 0; i < 6; i++) {
      const a = Math.random() * Math.PI * 2;
      puffs.push({ x: mx, y: my, vx: Math.cos(a) * 1.8, vy: Math.sin(a) * 1.8, r: 5 + Math.random() * 4, life: 16 });
    }

    // Check top-most target hit (generous carnival hitbox!)
    let hitTarget = null;
    for (let i = targets.length - 1; i >= 0; i--) {
      const t = targets[i];
      if (t.hit) continue;
      const hitR = t.kind === 'kuz_horse' ? 42 : t.kind === 'horse' ? 36 * t.scale : 30;
      if (Math.hypot(mx - t.x, my - (t.y - 12)) < hitR) {
        hitTarget = t;
        break;
      }
    }

    if (hitTarget) {
      hitTarget.hit = true;
      hitTarget.fallT = 1;
      if (hitTarget.pts > 0) {
        score += hitTarget.pts;
        sound.playStarUnlocked();
        addPopup(
          hitTarget.x,
          hitTarget.y - 36,
          `ПОП! +${hitTarget.pts}`,
          hitTarget.kind === 'kuz_horse' ? '#fff3b0' : '#a5ffd6'
        );
        if (hitTarget.kind === 'kuz_horse') {
          setLog(`🎯 В яблочко! Картонная «Кузнецова на коне» сбита (+250)! ${hitTarget.quip}`);
        } else if (hitTarget.kind === 'kuz_popup') {
          setLog(`🎯 Мишень «Кузнецова» сбита (+150)! ${hitTarget.quip}`);
        }
      } else {
        score = Math.max(0, score + hitTarget.pts);
        sound.playWrong();
        addPopup(hitTarget.x, hitTarget.y - 26, 'ЭЙ! ЭТО ЖЕ ГОЛУБЬ! -50', '#ff6b6b');
        setLog('🕊️ Ой, не стреляй в голубя — он же наш легендарный пасхальный голубь!');
      }
      updateHUD();

      if (score >= TARGET_SCORE && !won) {
        won = true;
        sound.playStarUnlocked();
        setLog(`🏆 ПОБЕДА В ТИРЕ! Набрано ${score} очков! Все картонные кони и правки повержены! ★`);
        if (onWin) onWin();
      }
    } else {
      sound.playChime();
    }
  }

  function update() {
    tick++;
    if (recoil > 0) recoil *= 0.78;
    if (recoil < 0.3) recoil = 0;
    if (reloadFlash > 0) reloadFlash--;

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
      setLog(`⏰ Время вышло! Набрано ${score} / ${TARGET_SCORE}. Жми «↺ Заново» — в этот раз точно выбьем рекорд!`);
      return;
    }

    spawnTimer--;
    if (spawnTimer <= 0 && targets.length < 7) {
      spawnTarget();
      spawnTimer = 34 + Math.floor(Math.random() * 24);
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
        // Pop up smoothly, peek, then duck back down
        if (t.life < 20) t.y = t.baseY + (1 - t.life / 20) * 34;
        else if (t.life > t.maxLife - 20) t.y = t.baseY + ((t.life - (t.maxLife - 20)) / 20) * 34;
        else t.y = t.baseY;
        if (t.life >= t.maxLife) targets.splice(i, 1);
      } else {
        t.x += t.vx;
        t.y = t.baseY + Math.sin(tick * 0.16 + t.id) * (t.kind === 'pigeon' ? 8 : 5);
        if (t.x < -90 || t.x > W + 90) targets.splice(i, 1);
      }
    }
  }

  // ---------- MOORHUHN WINTER CARNIVAL RENDERER ----------

  function drawCardboardHorse(x, y, scale, dir, withKuz, fallT) {
    ctx.save();
    ctx.translate(Math.round(x), Math.round(y));
    ctx.scale(scale, Math.max(0.08, 1 - fallT * 0.65) * scale); // Flips flat backward like a carnival target!
    ctx.scale(dir, 1);

    // Wooden carnival target stick underneath
    ctx.fillStyle = '#7c4d2b';
    ctx.fillRect(-3, 6, 6, 22);

    // Cardboard outline backing
    ctx.fillStyle = '#e8dcc0';
    ctx.beginPath();
    ctx.roundRect(-28, withKuz ? -46 : -26, 56, withKuz ? 56 : 36, 6);
    ctx.fill();
    ctx.strokeStyle = '#6b4423';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Cute 8-bit Horse!
    ctx.fillStyle = '#9c5a2c';
    ctx.fillRect(-18, -12, 30, 14); // body
    ctx.fillRect(8, -24, 11, 16); // neck
    ctx.fillRect(14, -22, 10, 7); // snout
    ctx.fillStyle = '#4a2810'; // mane & tail
    ctx.fillRect(6, -24, 4, 14);
    ctx.fillRect(-22, -10, 5, 10);
    // Legs
    ctx.fillStyle = '#733e1b';
    ctx.fillRect(-15, 2, 5, 8);
    ctx.fillRect(6, 2, 5, 8);
    // Horse eye
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(15, -21, 3, 3);
    ctx.fillStyle = '#18141c';
    ctx.fillRect(16, -20, 2, 2);

    if (withKuz) {
      // Stylized 8-bit Equestrian cardboard rider: navy dressage jacket, white cravat & black top hat!
      ctx.fillStyle = '#1d2b42'; // dark navy dressage coat
      ctx.fillRect(-10, -26, 16, 15);
      ctx.fillStyle = '#ffffff'; // white equestrian stock tie / cravat
      ctx.fillRect(-4, -26, 5, 11);
      ctx.fillStyle = '#e5b24c'; // tiny gold lapel trim
      ctx.fillRect(-6, -24, 1, 7);
      ctx.fillRect(2, -24, 1, 7);
      ctx.fillStyle = '#f2cfb8'; // cartoon face
      ctx.fillRect(-7, -36, 11, 10);
      ctx.fillStyle = '#8c6244'; // wavy brown curls peeking under hat
      ctx.fillRect(-9, -35, 3, 7);
      ctx.fillRect(3, -35, 3, 6);
      // Iconic black equestrian dressage Top Hat!
      ctx.fillStyle = '#14171f';
      ctx.fillRect(-11, -38, 19, 3); // brim
      ctx.fillRect(-8, -46, 13, 9);  // crown
      ctx.fillStyle = '#2d3342';
      ctx.fillRect(-7, -40, 11, 2);  // hatband
      // Red carnival bullseye target badge on chest
      ctx.fillStyle = '#d9383a';
      ctx.beginPath();
      ctx.arc(-2, -19, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-2, -19, 2, 0, Math.PI * 2);
      ctx.fill();

      // Tiny tag "КУЗНЕЦОВА" (unflipped so text reads cleanly!)
      ctx.scale(dir, 1);
      ctx.fillStyle = '#1b2434';
      ctx.fillRect(-26, -60, 52, 11);
      ctx.fillStyle = '#ffe066';
      ctx.font = 'bold 7.5px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('КУЗНЕЦОВА', 0, -52);
    }

    ctx.restore();
  }

  function drawKuzPopup(x, y, fallT) {
    ctx.save();
    ctx.translate(Math.round(x), Math.round(y));
    ctx.scale(1, Math.max(0.08, 1 - fallT * 0.65));

    // Cardboard target plate on stick
    ctx.fillStyle = '#7c4d2b';
    ctx.fillRect(-3, 8, 6, 18);
    ctx.fillStyle = '#f2e6cc';
    ctx.beginPath();
    ctx.roundRect(-22, -32, 44, 42, 6);
    ctx.fill();
    ctx.strokeStyle = '#6b4423';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Stylized 8-bit cardboard bust: fluffy brown curls, big round black glasses & white tee!
    ctx.fillStyle = '#f8f9fb'; // white t-shirt
    ctx.fillRect(-13, -7, 26, 15);
    ctx.fillStyle = '#8c6244'; // fluffy curly light-brown hair halo
    ctx.beginPath();
    ctx.arc(0, -19, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#a87954'; // curl highlights
    ctx.fillRect(-11, -26, 4, 4);
    ctx.fillRect(7, -25, 4, 4);
    ctx.fillRect(-12, -16, 4, 5);
    ctx.fillRect(8, -16, 4, 5);
    ctx.fillStyle = '#f2cfb8'; // face
    ctx.beginPath();
    ctx.arc(0, -16, 8, 0, Math.PI * 2);
    ctx.fill();
    // Iconic big round dark-rimmed glasses!
    ctx.strokeStyle = '#181a24';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(-3.5, -17, 3.2, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(3.5, -17, 3.2, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#d96b6b'; // little lipstick
    ctx.fillRect(-2, -11, 4, 1.5);

    // Bullseye badge
    ctx.fillStyle = '#d9383a';
    ctx.beginPath();
    ctx.arc(0, 0, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(0, 0, 2.2, 0, Math.PI * 2);
    ctx.fill();

    // Nameplate
    ctx.fillStyle = '#1b2434';
    ctx.fillRect(-26, -42, 52, 11);
    ctx.fillStyle = '#ffe066';
    ctx.font = 'bold 7.5px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('КУЗНЕЦОВА', 0, -34);

    ctx.restore();
  }

  function drawPigeonDecoy(x, y, dir, fallT) {
    ctx.save();
    ctx.translate(Math.round(x), Math.round(y));
    ctx.scale(dir, Math.max(0.1, 1 - fallT * 0.5));
    const flap = Math.sin(tick * 0.35) * 8;
    ctx.fillStyle = '#8b9bb4';
    ctx.beginPath();
    ctx.ellipse(0, 0, 14, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#65758f';
    ctx.beginPath();
    ctx.moveTo(-4, -2);
    ctx.lineTo(-14, -14 + flap);
    ctx.lineTo(6, -4);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#f2a65a';
    ctx.fillRect(12, -2, 5, 3);
    ctx.restore();
  }

  function render() {
    // 1. Crisp Moorhuhn Winter Sky
    const sky = ctx.createLinearGradient(0, 0, 0, 260);
    sky.addColorStop(0, '#5a8fd4');
    sky.addColorStop(1, '#c8dff8');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, 270);

    // Soft clouds
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    for (let i = 0; i < 4; i++) {
      const cx = ((i * 220 + tick * 0.18) % (W + 120)) - 60;
      const cy = 48 + (i % 2) * 28;
      ctx.beginPath();
      ctx.arc(cx, cy, 18, 0, Math.PI * 2);
      ctx.arc(cx + 20, cy - 6, 22, 0, Math.PI * 2);
      ctx.arc(cx + 40, cy, 16, 0, Math.PI * 2);
      ctx.fill();
    }

    // Distant snowy hills
    ctx.fillStyle = '#cfe0f5';
    ctx.beginPath();
    ctx.ellipse(180, 260, 260, 75, 0, Math.PI, 0);
    ctx.ellipse(580, 265, 280, 82, 0, Math.PI, 0);
    ctx.fill();

    // Old Editorial Office building on the right hill (with windows where Kuznetsova pops up!)
    ctx.fillStyle = '#475569';
    ctx.fillRect(558, 172, 130, 84);
    ctx.fillStyle = '#eef5ff';
    ctx.fillRect(552, 164, 142, 10);
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(580, 194, 34, 34);
    ctx.fillRect(628, 194, 34, 34);

    // Far-lane targets (horses & pigeons)
    for (const t of targets) {
      if (t.kind === 'pigeon') drawPigeonDecoy(t.x, t.y, t.vx >= 0 ? 1 : -1, t.fallT);
      if (t.kind === 'horse' && t.scale < 0.9) drawCardboardHorse(t.x, t.y, t.scale, t.vx >= 0 ? 1 : -1, false, t.fallT);
    }

    // Midground snowy slope
    ctx.fillStyle = '#e6f0fc';
    ctx.fillRect(0, 252, W, 120);
    ctx.fillStyle = '#c4d8f2';
    ctx.fillRect(0, 252, W, 4);

    // Pop-up Kuznetsova targets (drawn BEFORE foreground bushes/pines so they peek out!)
    for (const t of targets) {
      if (t.kind === 'kuz_popup') drawKuzPopup(t.x, t.y, t.fallT);
    }

    // Foreground Snowy Pine Trees & Snowdrifts (hiding spots!)
    const pines = [
      [118, 286],
      [256, 256],
      [432, 278],
      [676, 294],
    ];
    for (const [px, py] of pines) {
      ctx.fillStyle = '#1d4d3e';
      ctx.beginPath();
      ctx.moveTo(px, py - 42);
      ctx.lineTo(px - 26, py + 8);
      ctx.lineTo(px + 26, py + 8);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#eef6ff';
      ctx.beginPath();
      ctx.moveTo(px, py - 42);
      ctx.lineTo(px - 14, py - 18);
      ctx.lineTo(px + 14, py - 18);
      ctx.closePath();
      ctx.fill();
    }

    // Near-lane targets (Horses & Kuznetsova on Horseback!)
    for (const t of targets) {
      if (t.kind === 'kuz_horse') drawCardboardHorse(t.x, t.y, t.scale, t.vx >= 0 ? 1 : -1, true, t.fallT);
      if (t.kind === 'horse' && t.scale >= 0.9) drawCardboardHorse(t.x, t.y, t.scale, t.vx >= 0 ? 1 : -1, false, t.fallT);
    }

    // Smoke puffs & score popups
    for (const p of puffs) {
      ctx.fillStyle = `rgba(255, 252, 240, ${p.life / 16})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    for (const p of popups) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, p.life / 18);
      ctx.font = 'bold 14px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#141008';
      ctx.fillText(p.text, Math.round(p.x) + 1, Math.round(p.y) + 1);
      ctx.fillStyle = p.color;
      ctx.fillText(p.text, Math.round(p.x), Math.round(p.y));
      ctx.restore();
    }

    // Wooden Carnival Shooting Gallery Counter at the bottom!
    ctx.fillStyle = '#6b3e24';
    ctx.fillRect(0, H - 56, W, 56);
    ctx.fillStyle = '#8c5332';
    ctx.fillRect(0, H - 56, W, 8);
    ctx.fillStyle = '#d4a64a';
    ctx.fillRect(0, H - 48, W, 2);

    // First-person Carnival Cork Rifle aiming smoothly toward mouse!
    ctx.save();
    const gunBaseX = W * 0.5 + (mouseX - W * 0.5) * 0.28;
    const gunBaseY = H - 8 + recoil * 1.4;
    const gunAngle = Math.atan2(mouseY - gunBaseY, mouseX - gunBaseX) + Math.PI / 2;
    ctx.translate(gunBaseX, gunBaseY);
    ctx.rotate(gunAngle * 0.45);
    // Wooden rifle stock
    ctx.fillStyle = '#5c341d';
    ctx.fillRect(-14, -46, 28, 58);
    ctx.fillStyle = '#8c5332';
    ctx.fillRect(-10, -42, 20, 46);
    // Steel double barrel
    ctx.fillStyle = '#2d3748';
    ctx.fillRect(-9, -104, 8, 64);
    ctx.fillRect(1, -104, 8, 64);
    ctx.fillStyle = '#718096';
    ctx.fillRect(-7, -102, 2, 58);
    ctx.fillRect(3, -102, 2, 58);
    // Muzzle flash on shot!
    if (recoil > 8) {
      ctx.fillStyle = '#fff3b0';
      ctx.beginPath();
      ctx.arc(0, -110, 16, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Reload prompt overlay if empty
    if (ammo === 0 && !won && !lost) {
      ctx.fillStyle = 'rgba(184, 37, 43, 0.9)';
      ctx.beginPath();
      ctx.roundRect(W / 2 - 140, H - 96, 280, 28, 8);
      ctx.fill();
      ctx.fillStyle = '#fff8dc';
      ctx.font = 'bold 12px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🔄 ПУСТО! НАЖМИ ПРОБЕЛ ИЛИ ПКМ', W / 2, H - 78);
    }

    // Classic Red Moorhuhn Crosshair following cursor!
    ctx.save();
    ctx.translate(mouseX, mouseY);
    ctx.strokeStyle = ammo > 0 ? '#e03131' : '#94a3b8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, 14, 0, Math.PI * 2);
    ctx.moveTo(-20, 0);
    ctx.lineTo(-7, 0);
    ctx.moveTo(7, 0);
    ctx.lineTo(20, 0);
    ctx.moveTo(0, -20);
    ctx.lineTo(0, -7);
    ctx.moveTo(0, 7);
    ctx.lineTo(0, 20);
    ctx.stroke();
    ctx.fillStyle = '#e03131';
    ctx.fillRect(-1.5, -1.5, 3, 3);
    ctx.restore();

    // Victory / Timeout Banner
    if (won) {
      ctx.fillStyle = 'rgba(20, 82, 54, 0.92)';
      ctx.beginPath();
      ctx.roundRect(W / 2 - 185, 86, 370, 56, 12);
      ctx.fill();
      ctx.strokeStyle = '#ffe066';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.fillStyle = '#fff8dc';
      ctx.font = 'bold 18px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`🏆 РЕКОРД ТИРА: ${score} ОЧКОВ!`, W / 2, 120);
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
