// "Stick the $6,200,000 Banana!" — Extended 4-Stage GES-2 Arcade (Station 11 — 11 декабря)
// Stage 1: Catch the iconic Cattelan banana tilt angle
// Stage 2: Slap the silver duct tape dead-center
// Stage 3: Aim the gallery spotlight for the Sotheby's catalog photo
// Stage 4 (30s, 3 escalating waves!): Slap away hungry visitors, 2-HP "Hungry Artist" bosses,
//          close-up phone snobs & press the peeling duct tape back onto the wall!

import { sound } from './audio.js';

const W = 720;
const H = 400;
const BX = W / 2;
const BY = 185;
const TARGET_ANGLE = -0.32;

const SNOB_QUIPS = [
  '«Гениально! Какая тонкая ирония!»',
  '«Я чувствую боль позднего капитализма…»',
  '«Это точно в мой Telegram-канал!»',
  '«А скотч точно оригинальный?»',
  '«Мой внутренний сноб аплодирует стоя!»',
  '«Никита вчера фоткал с этого же ракурса!»',
  '«Шесть миллионов? Беру два!»',
];

const HUNGRY_LABELS = [
  'О, перекус!',
  'Я не завтракал!',
  'Ням-ням!',
  'Просто откушу!',
];

export function mountBananaGame(container, onWin) {
  container.innerHTML = '';

  const shell = document.createElement('div');
  shell.className = 'banana-shell';
  shell.innerHTML = `
    <div class="banana-hud">
      <div class="banana-hud-item">
        <span>СТАВКА SOTHEBY’S</span>
        <strong id="banana-price">$0</strong>
      </div>
      <div class="banana-hud-item">
        <span>ЭТАП</span>
        <strong id="banana-phase">1/4 · УГОЛ БАНАНА</strong>
      </div>
      <div class="banana-hud-item">
        <span>СОСТОЯНИЕ</span>
        <strong id="banana-timer">🍌🍌🍌</strong>
      </div>
    </div>
    <canvas class="banana-canvas" width="${W}" height="${H}"></canvas>
    <div class="banana-bottom">
      <div class="banana-log" id="banana-log">
        Этап 1/4: Нажми КЛИК или ПРОБЕЛ, когда банан совпадёт с зелёным контуром идеального угла!
      </div>
      <button type="button" class="banana-action-btn" id="banana-action-btn">🍌 ЗАФИКСИРОВАТЬ (Пробел)</button>
    </div>
  `;
  container.appendChild(shell);

  const canvas = shell.querySelector('.banana-canvas');
  const ctx = canvas.getContext('2d');
  const priceEl = shell.querySelector('#banana-price');
  const phaseEl = shell.querySelector('#banana-phase');
  const timerEl = shell.querySelector('#banana-timer');
  const logEl = shell.querySelector('#banana-log');
  const actionBtn = shell.querySelector('#banana-action-btn');

  let phase = 'aim_angle'; // 'aim_angle' | 'aim_tape' | 'aim_light' | 'defend' | 'won'
  let price = 0;
  let tick = 0;
  let rafId = null;

  // Stages 1-3 state
  let bananaAngle = 0;
  let lockedAngle = TARGET_ANGLE;
  let tapeX = BX - 170;
  let tapeDir = 1;
  let lockedTapeX = BX;
  let lightX = BX - 210;
  let lightY = BY - 45;

  // Stage 4 (30-second escalating defense!)
  const DEFEND_TOTAL_FRAMES = 30 * 60;
  let defendFrames = DEFEND_TOTAL_FRAMES;
  let hp = 3;
  let combo = 0;
  let hands = []; // { id, x, y, sx, sy, speed, kind: 'normal'|'artist'|'phone', hp, maxHp, label, slapped, alpha }
  let spawnCooldown = 42;
  let nextHandId = 1;

  // Peeling tape mechanic during Stage 4!
  let tapePeel = 0; // 0 = tight, grows toward 100 when peeling!
  let isPeeling = false;
  let nextPeelTick = 0;

  // FX
  let flashes = [];
  let popups = [];
  let snobBubble = { text: '«Ждём открытия главной инсталляции ГЭС-2…»', x: 200, timer: 180 };

  function setLog(t) {
    logEl.textContent = t;
  }

  function updateHUD() {
    priceEl.textContent = '$' + price.toLocaleString('ru-RU');
    if (phase === 'aim_angle') {
      phaseEl.textContent = '1/4 · УГОЛ БАНАНА';
      timerEl.textContent = '🍌🍌🍌';
    } else if (phase === 'aim_tape') {
      phaseEl.textContent = '2/4 · СЕРЫЙ СКОТЧ';
      timerEl.textContent = '🍌🍌🍌';
    } else if (phase === 'aim_light') {
      phaseEl.textContent = '3/4 · СВЕТ СОФИТА';
      timerEl.textContent = '📸 КАТАЛОГ';
    } else if (phase === 'defend') {
      const sec = Math.max(0, Math.ceil(defendFrames / 60));
      const wave = sec > 20 ? 1 : sec > 10 ? 2 : 3;
      phaseEl.textContent = `4/4 · ВОЛНА ${wave} (${sec}с)`;
      timerEl.textContent = '🍌'.repeat(hp) + '🖤'.repeat(Math.max(0, 3 - hp));
    } else {
      phaseEl.textContent = '🔨 ПРОДАНО!';
      timerEl.textContent = '🏆 ШЕДЕВР';
    }
  }

  function triggerCameraFlashes(count = 4) {
    for (let i = 0; i < count; i++) {
      flashes.push({
        x: 80 + Math.random() * (W - 160),
        y: 295 + Math.random() * 75,
        r: 18 + Math.random() * 24,
        life: 16,
      });
    }
  }

  function addPopup(x, y, text, color = '#1b5e3c') {
    popups.push({ x, y, text, color, life: 58 });
  }

  function startDefendPhase() {
    phase = 'defend';
    defendFrames = DEFEND_TOTAL_FRAMES;
    hp = 3;
    combo = 0;
    hands = [];
    tapePeel = 0;
    isPeeling = false;
    nextPeelTick = tick + 9 * 60; // first tape peel ~9s into defense!
    spawnCooldown = 34;
    actionBtn.classList.add('hidden');
    setLog('😱 ТРЕВОГА! 30 секунд до удара молотка! Кликай по рукам (художник 🕶️ — 2 клика!) и ПРИЖИМАЙ банан, если отклеится скотч!');
    updateHUD();
  }

  function handleTimingAction() {
    if (phase === 'aim_angle') {
      lockedAngle = bananaAngle;
      const err = Math.abs(lockedAngle - TARGET_ANGLE);
      const gain = err < 0.14 ? 2000000 : err < 0.32 ? 1400000 : 900000;
      price += gain;
      sound.playStarUnlocked();
      triggerCameraFlashes(5);
      addPopup(
        BX,
        BY - 56,
        err < 0.14 ? `✨ ИДЕАЛЬНЫЙ УГОЛ! +$${(gain / 1e6).toFixed(1)}M` : `👍 ХОРОШО! +$${(gain / 1e6).toFixed(1)}M`,
        '#1b7a4f'
      );
      snobBubble = { text: SNOB_QUIPS[Math.floor(Math.random() * SNOB_QUIPS.length)], x: 220 + Math.random() * 280, timer: 160 };

      phase = 'aim_tape';
      tapeX = BX - 175;
      tapeDir = 1;
      actionBtn.textContent = '🩹 ШЛЁПНУТЬ СКОТЧ! (Пробел)';
      setLog('Этап 2/4: Поймай момент, когда серый скотч окажется ровно по центру банана!');
      updateHUD();
    } else if (phase === 'aim_tape') {
      lockedTapeX = tapeX;
      const err = Math.abs(lockedTapeX - BX);
      const gain = err < 26 ? 2400000 : 1800000;
      price += gain;
      sound.playStarUnlocked();
      triggerCameraFlashes(7);
      addPopup(
        BX,
        BY - 62,
        err < 26 ? `🩹 ИДЕАЛЬНЫЙ СКОТЧ! +$${(gain / 1e6).toFixed(1)}M` : `🩹 ПРИКЛЕЕНО! +$${(gain / 1e6).toFixed(1)}M`,
        '#b86f0b'
      );
      snobBubble = { text: '«Скотч лёг просто божественно!!»', x: BX, timer: 160 };

      phase = 'aim_light';
      actionBtn.textContent = '📸 ЩЁЛКНУТЬ СВЕТ! (Пробел)';
      setLog('Этап 3/4: Поймай банан в золотой луч софита, чтобы сделать фото для каталога Sotheby’s!');
      updateHUD();
    } else if (phase === 'aim_light') {
      const dist = Math.hypot(lightX - BX, lightY - BY);
      const bonus = dist < 44 ? Math.max(1800000, 6200000 - price) : Math.max(1400000, 5800000 - price);
      price += bonus;
      sound.playStarUnlocked();
      triggerCameraFlashes(10);
      addPopup(
        BX,
        BY - 62,
        dist < 44 ? '📸 КАДР НА ОБЛОЖКУ! $6 200 000!' : '📸 СНЯТО! СНОБЫ В ВОСТОРГЕ!',
        '#2d6cdf'
      );
      snobBubble = { text: '«ШЕСТЬ МИЛЛИОНОВ ДВЕСТИ ТЫСЯЧ!!»', x: BX, timer: 160 };
      updateHUD();
      setTimeout(() => {
        if (phase === 'aim_light') startDefendPhase();
      }, 900);
    }
  }

  function spawnHungryHand(wave) {
    const side = Math.floor(Math.random() * 3); // 0=left, 1=right, 2=bottom
    let sx, sy;
    if (side === 0) {
      sx = -30;
      sy = 95 + Math.random() * 175;
    } else if (side === 1) {
      sx = W + 30;
      sy = 95 + Math.random() * 175;
    } else {
      sx = 110 + Math.random() * (W - 220);
      sy = H + 26;
    }

    const roll = Math.random();
    let kind = 'normal';
    let maxHp = 1;
    let speed = 1.45 + wave * 0.25 + Math.random() * 0.55;
    let label = HUNGRY_LABELS[Math.floor(Math.random() * HUNGRY_LABELS.length)];

    if (wave >= 2 && roll < 0.28) {
      kind = 'artist';
      maxHp = 2;
      speed = 1.35 + wave * 0.18;
      label = '🕶️ ГОЛОДНЫЙ ХУДОЖНИК! (2 клика)';
    } else if (roll > 0.72) {
      kind = 'phone';
      maxHp = 1;
      speed = 1.85 + wave * 0.22;
      label = '📱 СЕЛФИ ВПЛОТНУЮ!';
    }

    hands.push({
      id: nextHandId++,
      x: sx,
      y: sy,
      sx,
      sy,
      speed,
      kind,
      hp: maxHp,
      maxHp,
      label,
      slapped: false,
      hitFlash: 0,
      alpha: 1,
    });
  }

  function update() {
    tick++;

    if (phase === 'aim_angle') {
      bananaAngle = Math.sin(tick * 0.055) * 0.95;
    } else if (phase === 'aim_tape') {
      tapeX += tapeDir * 6.5;
      if (tapeX > BX + 178) tapeDir = -1;
      if (tapeX < BX - 178) tapeDir = 1;
    } else if (phase === 'aim_light') {
      lightX = BX + Math.sin(tick * 0.048) * 195;
      lightY = BY + Math.cos(tick * 0.072) * 58;
    } else if (phase === 'defend') {
      defendFrames--;
      const sec = Math.max(0, Math.ceil(defendFrames / 60));
      const wave = sec > 20 ? 1 : sec > 10 ? 2 : 3;
      if (tick % 15 === 0) updateHUD();

      // Peeling tape twist!
      if (!isPeeling && tick >= nextPeelTick && sec > 3) {
        isPeeling = true;
        tapePeel = 15;
        sound.playWrong();
        addPopup(BX, BY - 78, '⚠️ СКОТЧ ОТКЛЕИВАЕТСЯ! КЛИКНИ БАНАН!', '#d9480f');
        setLog('⚠️ ВНИМАНИЕ! Скотч отклеивается! Быстро кликни по самому БАНАНУ, чтобы прижать его к стене!');
      }
      if (isPeeling) {
        tapePeel += 0.34;
        if (tapePeel >= 100) {
          isPeeling = false;
          tapePeel = 0;
          nextPeelTick = tick + 10 * 60;
          hp--;
          combo = 0;
          sound.playWrong();
          addPopup(BX, BY - 30, '😱 БАНАН СПОЛЗ! -1 ЖИЗНЬ', '#c83232');
          updateHUD();
          if (hp <= 0) {
            resetDefendAfterEat();
            return;
          }
        }
      }

      // Escalating spawns across 3 waves
      spawnCooldown--;
      if (spawnCooldown <= 0) {
        spawnHungryHand(wave);
        const baseCd = wave === 1 ? 54 : wave === 2 ? 42 : 32;
        spawnCooldown = baseCd + Math.floor(Math.random() * 20);
      }

      if (tick % 90 === 0) {
        triggerCameraFlashes(2);
        snobBubble = { text: SNOB_QUIPS[Math.floor(Math.random() * SNOB_QUIPS.length)], x: 160 + Math.random() * 400, timer: 130 };
      }

      for (let i = hands.length - 1; i >= 0; i--) {
        const h = hands[i];
        if (h.hitFlash > 0) h.hitFlash--;
        if (h.slapped) {
          h.alpha -= 0.08;
          h.y += 3;
          if (h.alpha <= 0) hands.splice(i, 1);
          continue;
        }
        const dx = BX - h.x;
        const dy = BY - h.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 32) {
          hands.splice(i, 1);
          hp--;
          combo = 0;
          sound.playWrong();
          addPopup(BX, BY - 30, h.kind === 'phone' ? '📱 СБИЛИ СКОТЧ!' : '😱 ПОЧТИ ОТКУСИЛИ!', '#c83232');
          updateHUD();
          if (hp <= 0) {
            resetDefendAfterEat();
            return;
          }
        } else {
          h.x += (dx / dist) * h.speed;
          h.y += (dy / dist) * h.speed;
        }
      }

      if (defendFrames <= 0) {
        phase = 'won';
        price = Math.max(price, 6200000);
        hands = [];
        isPeeling = false;
        tapePeel = 0;
        sound.playStarUnlocked();
        triggerCameraFlashes(14);
        updateHUD();
        setLog(`🔨 ПРОДАНО ЗА $${price.toLocaleString('ru-RU')}! Банан спасён сквозь все 3 волны, арт-снобы в экстазе! ★`);
        if (onWin) onWin();
      }
    }

    for (let i = flashes.length - 1; i >= 0; i--) {
      flashes[i].life--;
      if (flashes[i].life <= 0) flashes.splice(i, 1);
    }
    for (let i = popups.length - 1; i >= 0; i--) {
      popups[i].y -= 0.7;
      popups[i].life--;
      if (popups[i].life <= 0) popups.splice(i, 1);
    }
    if (snobBubble && snobBubble.timer > 0) snobBubble.timer--;
  }

  function resetDefendAfterEat() {
    setLog('😂 Шедевр всё-таки пострадал! Приклеиваем свежий банан из «Пятёрочки» и начинаем защиту заново!');
    hp = 3;
    combo = 0;
    defendFrames = DEFEND_TOTAL_FRAMES;
    hands = [];
    isPeeling = false;
    tapePeel = 0;
    nextPeelTick = tick + 9 * 60;
    updateHUD();
  }

  function drawBanana(cx, cy, angle, ghost = false) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    if (ghost) ctx.globalAlpha = 0.28;

    ctx.fillStyle = ghost ? '#2a9d6a' : '#f8d02a';
    ctx.strokeStyle = ghost ? '#1b7a4f' : '#a87610';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-64, 10);
    ctx.quadraticCurveTo(-5, 42, 64, -18);
    ctx.quadraticCurveTo(56, -28, 48, -22);
    ctx.quadraticCurveTo(-5, 16, -54, -2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    if (!ghost) {
      ctx.strokeStyle = '#fff5b8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-42, 6);
      ctx.quadraticCurveTo(0, 24, 46, -12);
      ctx.stroke();
      ctx.fillStyle = '#5c3a18';
      ctx.fillRect(-68, 2, 10, 8);
      ctx.fillRect(58, -26, 9, 10);
    }
    ctx.restore();
  }

  function drawDuctTape(tx, ty, peelAmt = 0) {
    ctx.save();
    ctx.translate(tx, ty + peelAmt * 0.22);
    ctx.rotate(0.18 + peelAmt * 0.004);
    ctx.fillStyle = peelAmt > 0 && Math.floor(tick / 8) % 2 === 0 ? 'rgba(255, 196, 150, 0.94)' : 'rgba(176, 186, 200, 0.92)';
    ctx.strokeStyle = peelAmt > 0 ? '#d9480f' : '#7e8a9c';
    ctx.lineWidth = 2;
    ctx.fillRect(-20, -68 + peelAmt * 0.35, 40, 136 - peelAmt * 0.35);
    ctx.strokeRect(-20, -68 + peelAmt * 0.35, 40, 136 - peelAmt * 0.35);
    ctx.fillStyle = 'rgba(235, 240, 248, 0.55)';
    ctx.fillRect(-10, -64 + peelAmt * 0.35, 8, Math.max(10, 128 - peelAmt * 0.35));
    ctx.restore();
  }

  function render() {
    // 1. Bright White GES-2 Wall
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#f5f7fb');
    grad.addColorStop(0.75, '#eaeef5');
    grad.addColorStop(1, '#d6dce6');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // GES-2 blue ceiling pipe
    ctx.fillStyle = '#2d6cdf';
    ctx.fillRect(0, 0, W, 12);
    ctx.fillStyle = '#5c93f5';
    ctx.fillRect(0, 3, W, 3);

    // Wall spotlight
    const sx = phase === 'aim_light' ? lightX : BX;
    const sy = phase === 'aim_light' ? lightY : BY;
    const spot = ctx.createRadialGradient(sx, sy, 18, sx, sy, phase === 'aim_light' ? 105 : 190);
    spot.addColorStop(0, 'rgba(255, 248, 204, 0.9)');
    spot.addColorStop(1, 'rgba(255, 248, 204, 0)');
    ctx.fillStyle = spot;
    ctx.beginPath();
    ctx.arc(sx, sy, phase === 'aim_light' ? 105 : 190, 0, Math.PI * 2);
    ctx.fill();

    // Museum plaque
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(BX + 115, BY + 18, 94, 42);
    ctx.strokeStyle = '#cbd3df';
    ctx.strokeRect(BX + 115, BY + 18, 94, 42);
    ctx.fillStyle = '#1b2434';
    ctx.font = 'bold 9px Inter, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('М. Каттелан', BX + 122, BY + 33);
    ctx.fillStyle = '#5c6a80';
    ctx.font = '8px Inter, sans-serif';
    ctx.fillText('«Комедиант»', BX + 122, BY + 45);
    ctx.fillText('Банан, скотч, ГЭС-2', BX + 122, BY + 55);

    // 2. Banana
    const slipY = isPeeling ? tapePeel * 0.28 : 0;
    if (phase === 'aim_angle') {
      drawBanana(BX, BY, TARGET_ANGLE, true);
      drawBanana(BX, BY, bananaAngle, false);
    } else {
      drawBanana(BX, BY + slipY, lockedAngle, false);
    }

    // 3. Duct Tape
    if (phase === 'aim_tape') {
      ctx.strokeStyle = 'rgba(42, 157, 106, 0.55)';
      ctx.setLineDash([5, 5]);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(BX, BY - 80);
      ctx.lineTo(BX, BY + 80);
      ctx.stroke();
      ctx.setLineDash([]);
      drawDuctTape(tapeX, BY, 0);
    } else if (phase === 'aim_light' || phase === 'defend' || phase === 'won') {
      drawDuctTape(lockedTapeX, BY, isPeeling ? tapePeel : 0);
    }

    // Stage 3 Spotlight viewfinder ring!
    if (phase === 'aim_light') {
      ctx.strokeStyle = '#d98a16';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(lightX, lightY, 64, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Peeling Tape urgent warning button right over the banana!
    if (isPeeling) {
      const warnPulse = Math.floor(tick / 10) % 2 === 0;
      ctx.fillStyle = warnPulse ? '#d9480f' : '#b8322b';
      ctx.beginPath();
      ctx.roundRect(BX - 86, BY - 92, 172, 24, 6);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 11px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🩹 КЛИКНИ БАНАН! СПОЛЗАЕТ!', BX, BY - 76);
    }

    // Combo badge top-right during Stage 4
    if (phase === 'defend' && combo >= 2) {
      ctx.fillStyle = '#1b5e3c';
      ctx.beginPath();
      ctx.roundRect(W - 140, 22, 124, 26, 8);
      ctx.fill();
      ctx.fillStyle = '#a5ffd6';
      ctx.font = 'bold 12px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`🔥 COMBO ×${combo}`, W - 78, 39);
    }

    // 4. Crowd of Art Snobs
    for (let i = 0; i < 9; i++) {
      const sx2 = 52 + i * 76;
      const sy2 = H - 28 + Math.sin(tick * 0.08 + i) * 2;
      ctx.fillStyle = i % 2 === 0 ? '#232938' : '#3a3448';
      ctx.beginPath();
      ctx.arc(sx2, sy2 + 18, 22, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = '#1a1e2b';
      ctx.beginPath();
      ctx.arc(sx2, sy2 - 6, 12, 0, Math.PI * 2);
      ctx.fill();
      if (i % 2 === 0) {
        ctx.fillStyle = '#111622';
        ctx.fillRect(sx2 + 10, sy2 - 26, 9, 14);
        ctx.fillStyle = '#a5d8ff';
        ctx.fillRect(sx2 + 11, sy2 - 24, 7, 10);
      }
    }

    // Snob bubble
    if (snobBubble && snobBubble.timer > 0) {
      ctx.save();
      ctx.font = 'bold 11px Inter, sans-serif';
      const tw = ctx.measureText(snobBubble.text).width;
      const bw = Math.min(W - 40, tw + 22);
      const bx = Math.max(20, Math.min(W - bw - 20, snobBubble.x - bw / 2));
      const by = H - 82;
      ctx.fillStyle = 'rgba(20, 28, 46, 0.88)';
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, 24, 8);
      ctx.fill();
      ctx.fillStyle = '#fff5d6';
      ctx.textAlign = 'center';
      ctx.fillText(snobBubble.text, bx + bw / 2, by + 16);
      ctx.restore();
    }

    // 5. Reaching Hands / Hungry Artist / Phone Snobs
    for (const h of hands) {
      ctx.save();
      ctx.globalAlpha = h.alpha;
      const ang = Math.atan2(BY - h.y, BX - h.x);

      ctx.strokeStyle = h.kind === 'artist' ? '#6c2bd9' : h.kind === 'phone' ? '#2d6cdf' : '#4a5568';
      ctx.lineWidth = h.kind === 'artist' ? 22 : 18;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(h.sx, h.sy);
      ctx.lineTo(h.x, h.y);
      ctx.stroke();

      ctx.translate(h.x, h.y);
      ctx.fillStyle = h.slapped ? '#ff6b6b' : h.hitFlash > 0 ? '#ffe066' : '#f5d0b5';
      ctx.beginPath();
      ctx.arc(0, 0, h.kind === 'artist' ? 24 : 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = h.kind === 'artist' ? '#6c2bd9' : '#c83232';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.rotate(ang + Math.PI / 2);
      ctx.font = h.kind === 'artist' ? '24px sans-serif' : '21px sans-serif';
      ctx.textAlign = 'center';
      const ico = h.slapped ? '💥' : h.kind === 'artist' ? '🕶️' : h.kind === 'phone' ? '📱' : '🖐️';
      ctx.fillText(ico, 0, 8);
      ctx.restore();

      if (!h.slapped) {
        ctx.save();
        ctx.font = 'bold 10px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = h.kind === 'artist' ? '#5f25c2' : '#b8252b';
        ctx.fillText(h.label, h.x, h.y - 28);
        if (h.maxHp > 1) {
          ctx.fillStyle = '#1b2434';
          ctx.fillRect(h.x - 16, h.y + 24, 32, 6);
          ctx.fillStyle = '#ff6b6b';
          ctx.fillRect(h.x - 15, h.y + 25, (h.hp / h.maxHp) * 30, 4);
        }
        ctx.restore();
      }
    }

    // 6. Camera Flashes & Popups
    for (const f of flashes) {
      ctx.save();
      ctx.globalAlpha = f.life / 16;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    for (const p of popups) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, p.life / 18);
      ctx.font = 'bold 14px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ffffff';
      ctx.fillText(p.text, p.x + 1, p.y + 1);
      ctx.fillStyle = p.color;
      ctx.fillText(p.text, p.x, p.y);
      ctx.restore();
    }

    // Victory Auction Stamp
    if (phase === 'won') {
      ctx.save();
      ctx.translate(BX, 72);
      ctx.rotate(-0.05);
      ctx.fillStyle = 'rgba(200, 42, 42, 0.94)';
      ctx.fillRect(-175, -22, 350, 44);
      ctx.strokeStyle = '#ffe066';
      ctx.lineWidth = 3;
      ctx.strokeRect(-175, -22, 350, 44);
      ctx.fillStyle = '#fff8dc';
      ctx.font = 'bold 17px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`🔨 ПРОДАНО ЗА $${price.toLocaleString('ru-RU')}!`, 0, 7);
      ctx.restore();
    }
  }

  function loop() {
    update();
    render();
    rafId = requestAnimationFrame(loop);
  }

  canvas.addEventListener('pointerdown', (ev) => {
    if (phase === 'aim_angle' || phase === 'aim_tape' || phase === 'aim_light') {
      handleTimingAction();
      return;
    }
    if (phase === 'defend') {
      const rect = canvas.getBoundingClientRect();
      const mx = ((ev.clientX - rect.left) / rect.width) * W;
      const my = ((ev.clientY - rect.top) / rect.height) * H;

      // Check clicking peeling banana tape first!
      if (isPeeling && Math.hypot(mx - BX, my - BY) < 76) {
        isPeeling = false;
        tapePeel = 0;
        nextPeelTick = tick + 10 * 60;
        price += 200000;
        sound.playStarUnlocked();
        addPopup(BX, BY - 44, '🩹 СКОТЧ ПРИЖАТ! +$200k', '#1b7a4f');
        updateHUD();
        return;
      }

      // Check slapping reaching hands!
      for (const h of hands) {
        if (!h.slapped && Math.hypot(mx - h.x, my - h.y) < 42) {
          h.hp--;
          h.hitFlash = 10;
          if (h.hp <= 0) {
            h.slapped = true;
            combo++;
            const bonus = (h.kind === 'artist' ? 150000 : 50000) + Math.min(combo, 8) * 15000;
            price += bonus;
            sound.playChime();
            addPopup(
              h.x,
              h.y - 18,
              h.kind === 'artist' ? `💥 ХУДОЖНИК ОТОГНАН! +$${(bonus / 1000).toFixed(0)}k` : `ШЛЁП! +$${(bonus / 1000).toFixed(0)}k`,
              '#1b5e3c'
            );
            updateHUD();
          } else {
            // Knock artist back slightly on first hit!
            const dx = h.x - BX;
            const dy = h.y - BY;
            const d = Math.max(1, Math.hypot(dx, dy));
            h.x += (dx / d) * 34;
            h.y += (dy / d) * 34;
            sound.playChime();
            addPopup(h.x, h.y - 18, 'ЕЩЁ РАЗ!', '#6c2bd9');
          }
          return;
        }
      }
    }
  });

  actionBtn.addEventListener('click', () => {
    if (phase === 'aim_angle' || phase === 'aim_tape' || phase === 'aim_light') handleTimingAction();
  });

  function onKeyDown(e) {
    if (e.code === 'Space' && (phase === 'aim_angle' || phase === 'aim_tape' || phase === 'aim_light')) {
      e.preventDefault();
      handleTimingAction();
    }
  }
  window.addEventListener('keydown', onKeyDown);

  updateHUD();
  loop();

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    window.removeEventListener('keydown', onKeyDown);
  };
}
