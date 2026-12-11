// "Stick the $6,200,000 Banana!" — GES-2 Reaction & Timing Arcade (Station 11 — 11 декабря)
// Phase 1: Catch the perfect angle for Cattelan's Banana & slap the silver duct tape on!
// Phase 2: Defend the $6,200,000 masterpiece from hungry gallery visitors trying to eat it for 15 seconds!

import { sound } from './audio.js';

const W = 720;
const H = 400;
const BX = W / 2;
const BY = 185;
const TARGET_ANGLE = -0.32; // classic Cattelan tilt!

const SNOB_QUIPS = [
  '«Гениально! Какая тонкая ирония!»',
  '«Я чувствую боль позднего капитализма…»',
  '«Это точно в мой Telegram-канал!»',
  '«А скотч точно оригинальный?»',
  '«Мой внутренний сноб аплодирует стоя!»',
  '«Никита вчера фоткал с этого же ракурса!»',
];

const HUNGRY_LABELS = [
  'О, перекус!',
  'Я не завтракал!',
  'Это же перформанс!',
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
        <span>ОЦЕНКА SOTHEBY’S</span>
        <strong id="banana-price">$0</strong>
      </div>
      <div class="banana-hud-item">
        <span>ЭТАП</span>
        <strong id="banana-phase">1/3 · УГОЛ БАНАНА</strong>
      </div>
      <div class="banana-hud-item">
        <span>ЗАЩИТА</span>
        <strong id="banana-timer">🍌🍌🍌</strong>
      </div>
    </div>
    <canvas class="banana-canvas" width="${W}" height="${H}"></canvas>
    <div class="banana-bottom">
      <div class="banana-log" id="banana-log">
        Нажми КЛИК или ПРОБЕЛ, когда банан совпадёт с зелёным контуром идеального угла!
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

  let phase = 'aim_angle'; // 'aim_angle' | 'aim_tape' | 'defend' | 'won'
  let price = 0;
  let tick = 0;
  let rafId = null;

  // Phase 1 state
  let bananaAngle = 0;
  let lockedAngle = TARGET_ANGLE;
  let tapeX = BX - 160;
  let tapeDir = 1;
  let lockedTapeX = BX;

  // Phase 2 (Defend from hungry visitors!)
  let defendFrames = 15 * 60; // 15 seconds at 60fps
  let hp = 3;
  let hands = []; // { id, x, y, sx, sy, speed, label, slapped, alpha }
  let spawnCooldown = 40;
  let nextHandId = 1;

  // Juice FX: camera flashes, snob bubbles, slap popups!
  let flashes = [];
  let popups = [];
  let snobBubble = { text: '«Ждём открытия главной инсталляции ГЭС-2…»', x: 180, timer: 180 };

  function setLog(t) {
    logEl.textContent = t;
  }

  function updateHUD() {
    priceEl.textContent = '$' + price.toLocaleString('ru-RU');
    if (phase === 'aim_angle') {
      phaseEl.textContent = '1/3 · УГОЛ БАНАНА';
      timerEl.textContent = '🍌🍌🍌';
    } else if (phase === 'aim_tape') {
      phaseEl.textContent = '2/3 · СЕРЫЙ СКОТЧ';
      timerEl.textContent = '🍌🍌🍌';
    } else if (phase === 'defend') {
      const sec = Math.max(0, Math.ceil(defendFrames / 60));
      phaseEl.textContent = `3/3 · ЗАЩИТА (${sec}с)`;
      timerEl.textContent = '🍌'.repeat(hp) + '🖤'.repeat(Math.max(0, 3 - hp));
    } else {
      phaseEl.textContent = '🔨 ПРОДАНО!';
      timerEl.textContent = '🏆 $6.2M';
    }
  }

  function triggerCameraFlashes(count = 4) {
    for (let i = 0; i < count; i++) {
      flashes.push({
        x: 90 + Math.random() * (W - 180),
        y: 300 + Math.random() * 65,
        r: 18 + Math.random() * 24,
        life: 16,
      });
    }
  }

  function addPopup(x, y, text, color = '#1b5e3c') {
    popups.push({ x, y, text, color, life: 56 });
  }

  function startDefendPhase() {
    phase = 'defend';
    defendFrames = 15 * 60;
    hp = 3;
    hands = [];
    spawnCooldown = 36;
    actionBtn.classList.add('hidden');
    setLog('😱 О НЕТ! Голодные посетители тянутся съесть банан! КЛИКАЙ по рукам 15 секунд, чтобы спасти шедевр!');
    updateHUD();
  }

  function handleTimingAction() {
    if (phase === 'aim_angle') {
      lockedAngle = bananaAngle;
      const err = Math.abs(lockedAngle - TARGET_ANGLE);
      const gain = err < 0.14 ? 2400000 : err < 0.32 ? 1500000 : 800000;
      price += gain;
      sound.playStarUnlocked();
      triggerCameraFlashes(5);
      addPopup(
        BX,
        BY - 56,
        err < 0.14 ? `✨ ИДЕАЛЬНЫЙ УГОЛ! +$${(gain / 1e6).toFixed(1)}M` : `👍 ХОРОШО! +$${(gain / 1e6).toFixed(1)}M`,
        '#1b7a4f'
      );
      snobBubble = { text: SNOB_QUIPS[Math.floor(Math.random() * SNOB_QUIPS.length)], x: 200 + Math.random() * 320, timer: 160 };

      phase = 'aim_tape';
      tapeX = BX - 170;
      tapeDir = 1;
      actionBtn.textContent = '🩹 ШЛЁПНУТЬ СКОТЧ! (Пробел)';
      setLog('Отлично! Теперь поймай момент, когда серый скотч окажется ровно по центру банана!');
      updateHUD();
    } else if (phase === 'aim_tape') {
      lockedTapeX = tapeX;
      const err = Math.abs(lockedTapeX - BX);
      const targetFinal = 6200000;
      price = err < 26 ? targetFinal : Math.max(price + 2800000, 5400000);
      sound.playStarUnlocked();
      triggerCameraFlashes(9);
      addPopup(
        BX,
        BY - 62,
        err < 26 ? '🩹 ШЛЁП! ШЕДЕВР ЗА $6 200 000!' : '🩹 ПРИКЛЕЕНО! СНОБЫ В ВОСТОРГЕ!',
        '#b86f0b'
      );
      snobBubble = { text: '«БРАВО! ШЕСТЬ МИЛЛИОНОВ ДВЕСТИ ТЫСЯЧ!!»', x: BX, timer: 180 };
      updateHUD();
      setTimeout(() => {
        if (phase === 'aim_tape') startDefendPhase();
      }, 950);
    }
  }

  function spawnHungryHand() {
    const side = Math.floor(Math.random() * 3); // 0=left, 1=right, 2=bottom
    let sx, sy;
    if (side === 0) {
      sx = -30;
      sy = 110 + Math.random() * 160;
    } else if (side === 1) {
      sx = W + 30;
      sy = 110 + Math.random() * 160;
    } else {
      sx = 120 + Math.random() * (W - 240);
      sy = H + 24;
    }
    hands.push({
      id: nextHandId++,
      x: sx,
      y: sy,
      sx,
      sy,
      speed: 1.55 + Math.random() * 0.85,
      label: HUNGRY_LABELS[Math.floor(Math.random() * HUNGRY_LABELS.length)],
      slapped: false,
      alpha: 1,
    });
  }

  function update() {
    tick++;

    if (phase === 'aim_angle') {
      bananaAngle = Math.sin(tick * 0.055) * 0.95;
    } else if (phase === 'aim_tape') {
      tapeX += tapeDir * 6.4;
      if (tapeX > BX + 175) tapeDir = -1;
      if (tapeX < BX - 175) tapeDir = 1;
    } else if (phase === 'defend') {
      defendFrames--;
      if (tick % 15 === 0) updateHUD();

      spawnCooldown--;
      if (spawnCooldown <= 0) {
        spawnHungryHand();
        spawnCooldown = 48 + Math.floor(Math.random() * 26);
      }

      if (tick % 85 === 0) {
        triggerCameraFlashes(2);
        snobBubble = { text: SNOB_QUIPS[Math.floor(Math.random() * SNOB_QUIPS.length)], x: 160 + Math.random() * 400, timer: 130 };
      }

      for (let i = hands.length - 1; i >= 0; i--) {
        const h = hands[i];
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
          // Reached the banana!
          hands.splice(i, 1);
          hp--;
          sound.playWrong();
          addPopup(BX, BY - 30, '😱 ОЙ! ПОЧТИ ОТКУСИЛИ!', '#c83232');
          updateHUD();
          if (hp <= 0) {
            setLog('😂 Посетитель всё-таки съел банан! Приклеиваем запасной из «Пятёрочки» и пробуем защиту ещё раз!');
            hp = 3;
            defendFrames = 15 * 60;
            hands = [];
            updateHUD();
          }
        } else {
          h.x += (dx / dist) * h.speed;
          h.y += (dy / dist) * h.speed;
        }
      }

      if (defendFrames <= 0) {
        phase = 'won';
        price = 6200000;
        hands = [];
        sound.playStarUnlocked();
        triggerCameraFlashes(12);
        updateHUD();
        setLog('🔨 ПРОДАНО ЗА $6 200 000! Банан спасён, арт-снобы в экстазе, а звезда твоя! ★');
        if (onWin) onWin();
      }
    }

    // Update flashes & popups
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

  function drawBanana(cx, cy, angle, ghost = false) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    if (ghost) ctx.globalAlpha = 0.28;

    // Curved pixel-clean yellow banana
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
      // Bright yellow highlight & brown stems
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

  function drawDuctTape(tx, ty) {
    ctx.save();
    ctx.translate(tx, ty);
    ctx.rotate(0.18);
    ctx.fillStyle = 'rgba(176, 186, 200, 0.92)';
    ctx.strokeStyle = '#7e8a9c';
    ctx.lineWidth = 2;
    ctx.fillRect(-20, -68, 40, 136);
    ctx.strokeRect(-20, -68, 40, 136);
    // Metallic silver duct-tape sheen stripes
    ctx.fillStyle = 'rgba(235, 240, 248, 0.55)';
    ctx.fillRect(-10, -64, 8, 128);
    ctx.fillRect(6, -64, 4, 128);
    ctx.restore();
  }

  function render() {
    // 1. Bright White GES-2 Museum Wall
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#f5f7fb');
    grad.addColorStop(0.75, '#eaeef5');
    grad.addColorStop(1, '#d6dce6');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // GES-2 iconic blue pipe along top ceiling
    ctx.fillStyle = '#2d6cdf';
    ctx.fillRect(0, 0, W, 12);
    ctx.fillStyle = '#5c93f5';
    ctx.fillRect(0, 3, W, 3);

    // Subtle gallery spotlight cone on the center wall
    const spot = ctx.createRadialGradient(BX, BY, 20, BX, BY, 190);
    spot.addColorStop(0, 'rgba(255, 252, 236, 0.85)');
    spot.addColorStop(1, 'rgba(255, 252, 236, 0)');
    ctx.fillStyle = spot;
    ctx.beginPath();
    ctx.arc(BX, BY, 190, 0, Math.PI * 2);
    ctx.fill();

    // Museum wall plaque next to the Banana
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(BX + 115, BY + 18, 92, 42);
    ctx.strokeStyle = '#cbd3df';
    ctx.strokeRect(BX + 115, BY + 18, 92, 42);
    ctx.fillStyle = '#1b2434';
    ctx.font = 'bold 9px Inter, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('М. Каттелан', BX + 122, BY + 33);
    ctx.fillStyle = '#5c6a80';
    ctx.font = '8px Inter, sans-serif';
    ctx.fillText('«Комедиант»', BX + 122, BY + 45);
    ctx.fillText('Банан, скотч, ГЭС-2', BX + 122, BY + 55);

    // 2. Ghost ideal angle target during Phase 1
    if (phase === 'aim_angle') {
      drawBanana(BX, BY, TARGET_ANGLE, true);
      drawBanana(BX, BY, bananaAngle, false);
    } else {
      drawBanana(BX, BY, lockedAngle, false);
    }

    // 3. Silver Duct Tape
    if (phase === 'aim_tape') {
      // Green center target guide line
      ctx.strokeStyle = 'rgba(42, 157, 106, 0.55)';
      ctx.setLineDash([5, 5]);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(BX, BY - 80);
      ctx.lineTo(BX, BY + 80);
      ctx.stroke();
      ctx.setLineDash([]);
      drawDuctTape(tapeX, BY);
    } else if (phase === 'defend' || phase === 'won') {
      drawDuctTape(lockedTapeX, BY);
    }

    // 4. Crowd of Art Snobs taking smartphone photos along the bottom!
    for (let i = 0; i < 9; i++) {
      const sx = 52 + i * 76;
      const sy = H - 28 + Math.sin(tick * 0.08 + i) * 2;
      ctx.fillStyle = i % 2 === 0 ? '#232938' : '#3a3448';
      ctx.beginPath();
      ctx.arc(sx, sy + 18, 22, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = '#1a1e2b';
      ctx.beginPath();
      ctx.arc(sx, sy - 6, 12, 0, Math.PI * 2);
      ctx.fill();
      // Raised smartphone photographing the banana!
      if (i % 2 === 0) {
        ctx.fillStyle = '#111622';
        ctx.fillRect(sx + 10, sy - 26, 9, 14);
        ctx.fillStyle = '#a5d8ff';
        ctx.fillRect(sx + 11, sy - 24, 7, 10);
      }
    }

    // Snob comment speech bubble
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

    // 5. Hungry Visitors' Reaching Hands (Phase 2 — CLICK TO SLAP AWAY!)
    for (const h of hands) {
      ctx.save();
      ctx.globalAlpha = h.alpha;
      const ang = Math.atan2(BY - h.y, BX - h.x);

      // Sleeve reaching from edge toward the hand
      ctx.strokeStyle = '#4a5568';
      ctx.lineWidth = 18;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(h.sx, h.sy);
      ctx.lineTo(h.x, h.y);
      ctx.stroke();

      // Grabby hand circle + emoji!
      ctx.translate(h.x, h.y);
      ctx.fillStyle = h.slapped ? '#ff6b6b' : '#f5d0b5';
      ctx.beginPath();
      ctx.arc(0, 0, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#c83232';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.rotate(ang + Math.PI / 2);
      ctx.font = '22px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(h.slapped ? '💥' : '🖐️', 0, 8);
      ctx.restore();

      // Floating hungry speech tag
      if (!h.slapped) {
        ctx.save();
        ctx.font = 'bold 10px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#b8252b';
        ctx.fillText(h.label, h.x, h.y - 26);
        ctx.restore();
      }
    }

    // 6. Camera flashes
    for (const f of flashes) {
      ctx.save();
      ctx.globalAlpha = f.life / 16;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 7. Floating score popups
    for (const p of popups) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, p.life / 18);
      ctx.font = 'bold 15px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ffffff';
      ctx.fillText(p.text, p.x + 1, p.y + 1);
      ctx.fillStyle = p.color;
      ctx.fillText(p.text, p.x, p.y);
      ctx.restore();
    }

    // Victory Auction Stamp!
    if (phase === 'won') {
      ctx.save();
      ctx.translate(BX, 72);
      ctx.rotate(-0.06);
      ctx.fillStyle = 'rgba(200, 42, 42, 0.92)';
      ctx.fillRect(-155, -22, 310, 44);
      ctx.strokeStyle = '#ffe066';
      ctx.lineWidth = 3;
      ctx.strokeRect(-155, -22, 310, 44);
      ctx.fillStyle = '#fff8dc';
      ctx.font = 'bold 18px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🔨 ПРОДАНО ЗА $6 200 000!', 0, 7);
      ctx.restore();
    }
  }

  function loop() {
    update();
    render();
    rafId = requestAnimationFrame(loop);
  }

  canvas.addEventListener('pointerdown', (ev) => {
    if (phase === 'aim_angle' || phase === 'aim_tape') {
      handleTimingAction();
      return;
    }
    if (phase === 'defend') {
      const rect = canvas.getBoundingClientRect();
      const mx = ((ev.clientX - rect.left) / rect.width) * W;
      const my = ((ev.clientY - rect.top) / rect.height) * H;
      for (const h of hands) {
        if (!h.slapped && Math.hypot(mx - h.x, my - h.y) < 38) {
          h.slapped = true;
          sound.playChime();
          addPopup(h.x, h.y - 16, 'ШЛЁП! НЕ ТРОГАЙ!', '#1b5e3c');
          return;
        }
      }
    }
  });

  actionBtn.addEventListener('click', () => {
    if (phase === 'aim_angle' || phase === 'aim_tape') handleTimingAction();
  });

  function onKeyDown(e) {
    if (e.code === 'Space' && (phase === 'aim_angle' || phase === 'aim_tape')) {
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
