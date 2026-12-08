// Retro Turn-Based JRPG + d20 Battle: "Хроники Эльфийки 80-го уровня" (Day 8 — 8 декабря)
// Elf Anya (Chief Editor Lvl 80) + Paper Lion Familiar vs. Dark Lord of Deadlines & Procrastination!

import { sound } from './audio.js';

const W = 420;
const H = 192;

const BOSS_ATTACKS = [
  { name: '«47 открытых вкладок со шрифтами»', dmg: 14, msg: 'Тёмный Лорд открывает 47 вкладок со шрифтами и пытается усыпить тебя!' },
  { name: '«Давай после праздников»', dmg: 16, msg: 'Босс коварно шепчет: «А может, перенесём это на январь?..»' },
  { name: '«Вкусный контент и синергия»', dmg: 18, msg: 'Босс швыряет в тебя сгусток канцеляризма и штампов!' },
  { name: '«Правки в пятницу в 18:55»', dmg: 15, msg: 'Тёмный Лорд кастует внезапные правки перед самыми выходными!' },
];

export function mountElfRpgBattle(container, onWin) {
  container.innerHTML = '';

  const shell = document.createElement('div');
  shell.className = 'rpg-console';
  shell.innerHTML = `
    <div class="rpg-top">
      <span>🧝‍♀️ ЭЛЬФИЙКА АНЯ (УР. 80) · СНЕЖНЫЙ ЭЛЬФИЙСКИЙ ЛЕС</span>
      <span class="rpg-stats-chip">Вкус: 20 · Снобизм: 18 · Кофеин: ∞ · Заборы: 99</span>
    </div>
    <div class="rpg-bars">
      <div class="rpg-bar-group">
        <div class="rpg-bar-label"><span>🧝‍♀️ Аня</span><span id="rpg-anya-hp-txt">100 / 100 HP</span></div>
        <div class="rpg-bar-track"><div class="rpg-bar-fill anya-fill" id="rpg-anya-hp" style="width:100%"></div></div>
      </div>
      <div class="rpg-dice-badge" id="rpg-dice" title="Бросок d20">🎲 d20</div>
      <div class="rpg-bar-group">
        <div class="rpg-bar-label"><span>👾 Лорд Прокрастинации</span><span id="rpg-boss-hp-txt">120 / 120 HP</span></div>
        <div class="rpg-bar-track"><div class="rpg-bar-fill boss-fill" id="rpg-boss-hp" style="width:100%"></div></div>
      </div>
    </div>
    <canvas class="rpg-screen" width="${W}" height="${H}"></canvas>
    <div class="rpg-log" id="rpg-log">Перед тобой Тёмный Лорд Дедлайнов и Прокрастинации! Выбери эльфийское действие:</div>
    <div class="rpg-actions" id="rpg-actions">
      <button type="button" class="rpg-btn" data-act="pen">🗡️ Красная ручка +5<small>Урон по штампам</small></button>
      <button type="button" class="rpg-btn" data-act="snob">✨ Снобский взгляд<small>Магия + шанс оглушить</small></button>
      <button type="button" class="rpg-btn" data-act="coffee">☕ Эликсир кофе<small>Лечит +35 HP (без аллергии!)</small></button>
      <button type="button" class="rpg-btn rpg-ult" data-act="lion" id="rpg-btn-lion">🦁 Призыв Бумажного Льва<small>Ульта: башня из 400 книг!</small></button>
    </div>
  `;
  container.appendChild(shell);

  const canvas = shell.querySelector('.rpg-screen');
  const ctx = canvas.getContext('2d');
  const anyaHpBar = shell.querySelector('#rpg-anya-hp');
  const anyaHpTxt = shell.querySelector('#rpg-anya-hp-txt');
  const bossHpBar = shell.querySelector('#rpg-boss-hp');
  const bossHpTxt = shell.querySelector('#rpg-boss-hp-txt');
  const diceEl = shell.querySelector('#rpg-dice');
  const logEl = shell.querySelector('#rpg-log');
  const actionBtns = Array.from(shell.querySelectorAll('.rpg-btn'));
  const lionBtn = shell.querySelector('#rpg-btn-lion');

  let anyaHp = 100;
  const anyaMaxHp = 100;
  let bossHp = 120;
  const bossMaxHp = 120;
  let lionCooldown = 0;
  let busy = false;
  let finished = false;
  let bossShake = 0;
  let anyaShake = 0;
  let bossStunned = false;
  let floatTexts = []; // { x, y, text, col, life }
  let tick = 0;
  let rafId = null;

  const fireflies = Array.from({ length: 24 }, () => ({
    x: Math.random() * W,
    y: Math.random() * (H - 34),
    phase: Math.random() * Math.PI * 2,
  }));

  function updateBars() {
    anyaHp = Math.max(0, Math.min(anyaMaxHp, anyaHp));
    bossHp = Math.max(0, Math.min(bossMaxHp, bossHp));
    anyaHpBar.style.width = `${(anyaHp / anyaMaxHp) * 100}%`;
    anyaHpTxt.textContent = `${anyaHp} / ${anyaMaxHp} HP`;
    bossHpBar.style.width = `${(bossHp / bossMaxHp) * 100}%`;
    bossHpTxt.textContent = `${bossHp} / ${bossMaxHp} HP`;

    actionBtns.forEach((b) => {
      b.disabled = busy || finished;
    });
    if (!busy && !finished && lionCooldown > 0) {
      lionBtn.disabled = true;
      lionBtn.innerHTML = `🦁 Бумажный Лев (откат: ${lionCooldown})<small>Собирает новую стопку книг</small>`;
    } else if (!finished) {
      lionBtn.innerHTML = `🦁 Призыв Бумажного Льва<small>Ульта: башня из 400 книг!</small>`;
    }
  }

  function addFloatText(x, y, text, col = '#ffe599') {
    floatTexts.push({ x, y, text, col, life: 1.0 });
  }

  // Animated d20 dice roll!
  function rollD20(callback) {
    let spins = 0;
    diceEl.classList.add('rolling');
    const finalRoll = 1 + Math.floor(Math.random() * 20);
    const iv = window.setInterval(() => {
      spins++;
      const fake = 1 + Math.floor(Math.random() * 20);
      diceEl.textContent = `🎲 ${fake}`;
      sound.ensureContext();
      sound.playPianoNote(440 + spins * 35, 0.04, 0.03);
      if (spins >= 8) {
        clearInterval(iv);
        diceEl.classList.remove('rolling');
        diceEl.textContent = finalRoll >= 17 ? `🎲 ${finalRoll} КРИТ!` : `🎲 ${finalRoll}`;
        callback(finalRoll);
      }
    }, 55);
  }

  function doBossTurn() {
    if (finished) return;
    if (bossStunned) {
      bossStunned = false;
      sound.playChime();
      logEl.textContent = '✨ Тёмный Лорд всё ещё смущён твоим снобским взглядом и пропускает ход!';
      addFloatText(312, 76, 'ОГЛУШЁН!', '#a5e8b8');
      busy = false;
      updateBars();
      return;
    }

    const atk = BOSS_ATTACKS[Math.floor(Math.random() * BOSS_ATTACKS.length)];
    anyaHp -= atk.dmg;
    anyaShake = 18;
    sound.playWrong();
    addFloatText(104, 96, `-${atk.dmg} HP`, '#ff8a8a');
    logEl.textContent = `${atk.msg} (-${atk.dmg} HP)`;
    updateBars();

    if (anyaHp <= 0) {
      busy = true;
      updateBars();
      logEl.textContent = 'Тёмный Лорд почти усыпил тебя… Но у эльфийки всегда есть запасной двойной эспрессо!';
      const revBtn = document.createElement('button');
      revBtn.type = 'button';
      revBtn.className = 'btn-primary';
      revBtn.style.marginTop = '6px';
      revBtn.textContent = '☕ Выпить двойной эспрессо и продолжить бой!';
      revBtn.addEventListener('click', () => {
        revBtn.remove();
        anyaHp = 100;
        busy = false;
        sound.playChime();
        addFloatText(104, 90, '+100 HP!', '#8fd19e');
        logEl.textContent = 'Силы восстановлены! В бой!';
        updateBars();
      });
      shell.appendChild(revBtn);
      return;
    }

    busy = false;
    updateBars();
  }

  function handleAction(act) {
    if (busy || finished) return;
    busy = true;
    updateBars();

    if (act === 'coffee') {
      sound.playChime();
      const heal = 35;
      anyaHp = Math.min(anyaMaxHp, anyaHp + heal);
      addFloatText(104, 92, `+${heal} HP ☕`, '#8fd19e');
      logEl.textContent = '☕ Ты выпила эликсир кофе (+35 HP)! Аллергии нет — чистая эльфийская бодрость!';
      if (lionCooldown > 0) lionCooldown--;
      updateBars();
      window.setTimeout(doBossTurn, 1100);
      return;
    }

    rollD20((roll) => {
      const isCrit = roll >= 17;
      let dmg = 0;

      if (act === 'pen') {
        dmg = 18 + Math.floor(roll * 0.7) + (isCrit ? 10 : 0);
        logEl.textContent = isCrit
          ? `🗡️ КРИТ (${roll})! Красная ручка +5 вычеркнула сразу три канцеляризма (-${dmg} HP)!`
          : `🗡️ Бросок d20: ${roll}. Красная ручка наносит боссу -${dmg} HP!`;
      } else if (act === 'snob') {
        dmg = 15 + Math.floor(roll * 0.8) + (isCrit ? 12 : 0);
        const stunned = roll >= 12;
        if (stunned) bossStunned = true;
        logEl.textContent = stunned
          ? `✨ Бросок d20: ${roll}! Ледяной снобский взгляд наносит -${dmg} HP и ОГЛУШАЕТ босса!`
          : `✨ Бросок d20: ${roll}. Снобский взгляд снимает -${dmg} HP!`;
      } else if (act === 'lion') {
        dmg = 28 + Math.floor(roll * 0.8) + (isCrit ? 12 : 0);
        lionCooldown = 2;
        logEl.textContent = `🦁 Бросок d20: ${roll}! Бумажный Лев обрушивает на босса башню из 400 книг (-${dmg} HP)!`;
      }

      if (act !== 'lion' && lionCooldown > 0) lionCooldown--;

      bossHp -= dmg;
      bossShake = 20;
      sound.playChime();
      addFloatText(312, 84, isCrit ? `КРИТ -${dmg}!` : `-${dmg} HP`, isCrit ? '#ffe066' : '#ffab76');
      updateBars();

      if (bossHp <= 0) {
        finished = true;
        sound.playStarUnlocked();
        logEl.textContent = '🎉 ПОБЕДА! Тёмный Лорд Дедлайнов рассыпался в снежинки! Эльфийка Аня получает +1000 XP и 8-ю звезду!';
        updateBars();
        onWin();
        return;
      }

      window.setTimeout(doBossTurn, 1150);
    });
  }

  actionBtns.forEach((btn) => {
    btn.addEventListener('click', () => handleAction(btn.dataset.act));
  });

  // Render enchanted snowy elven forest battle scene
  function drawElfAnyaBattle(x, y) {
    const sx = x + (anyaShake > 0 ? Math.round(Math.sin(tick * 1.4) * 3) : 0);
    const bob = Math.round(Math.sin(tick * 0.08) * 1.5);
    ctx.save();
    ctx.translate(sx, y + bob);

    // Shadow
    ctx.fillStyle = 'rgba(8, 16, 28, 0.45)';
    ctx.fillRect(-12, 16, 24, 5);

    // Emerald velvet elf tunic + crimson jagged collar with gold bells
    ctx.fillStyle = '#1e4733';
    ctx.fillRect(-10, -4, 20, 20);
    ctx.fillStyle = '#2d664a';
    ctx.fillRect(-8, -2, 16, 16);
    ctx.fillStyle = '#a82c2c';
    ctx.fillRect(-10, -4, 20, 5);
    ctx.fillStyle = '#f5cf6b';
    ctx.fillRect(-8, 0, 2, 2);
    ctx.fillRect(0, 1, 2, 2);
    ctx.fillRect(7, 0, 2, 2);

    // Glowing Red Pen Staff in hand!
    ctx.fillStyle = '#e04f4f';
    ctx.fillRect(11, -18, 3, 30);
    ctx.fillStyle = '#fff0a8';
    ctx.fillRect(10, -21, 5, 4);

    // Golden-chestnut flowing hair + face + pointed elf ear
    ctx.fillStyle = '#734529';
    ctx.fillRect(-11, -20, 22, 18);
    ctx.fillStyle = '#f5d5c0';
    ctx.fillRect(-7, -18, 14, 13);
    ctx.fillRect(-11, -14, 4, 2); // pointed ear!
    // Eyes
    ctx.fillStyle = '#3b2519';
    ctx.fillRect(-4, -14, 2, 3);
    ctx.fillRect(3, -14, 2, 3);

    // Emerald elf hat + crimson crown trim + drooping golden bell!
    ctx.fillStyle = '#a82c2c';
    ctx.fillRect(-9, -22, 18, 4);
    ctx.fillStyle = '#1f4532';
    ctx.fillRect(-8, -28, 15, 6);
    ctx.fillRect(-4, -32, 9, 4);
    ctx.fillRect(-12, -26, 5, 4);
    ctx.fillStyle = '#f5cf6b';
    ctx.fillRect(-14, -23, 4, 4);

    ctx.restore();
  }

  function drawBossBattle(x, y) {
    if (finished) return;
    const sx = x + (bossShake > 0 ? Math.round(Math.sin(tick * 1.5) * 4) : 0);
    const hover = Math.round(Math.sin(tick * 0.06) * 4);
    ctx.save();
    ctx.translate(sx, y + hover);

    // Boss shadow
    ctx.fillStyle = 'rgba(8, 12, 24, 0.5)';
    ctx.fillRect(-26, 22 - hover, 52, 7);

    // Dramatic dark-purple cloak & procrastination aura
    ctx.fillStyle = '#2d1c45';
    ctx.fillRect(-24, -22, 48, 42);
    ctx.fillStyle = '#472c6b';
    ctx.fillRect(-20, -18, 40, 34);
    // Horned crown of endless browser tabs
    ctx.fillStyle = '#6c499c';
    ctx.fillRect(-18, -32, 36, 14);
    ctx.fillRect(-22, -38, 8, 10);
    ctx.fillRect(14, -38, 8, 10);
    // Glowing sleepy-menacing yellow eyes
    ctx.fillStyle = '#ffe066';
    ctx.fillRect(-12, -14, 8, 5);
    ctx.fillRect(4, -14, 8, 5);
    ctx.fillStyle = '#181024';
    ctx.fillRect(-9, -12, 3, 3);
    ctx.fillRect(7, -12, 3, 3);
    // Floating "Zzz" / "KPI" runes around boss
    ctx.fillStyle = '#c9a6ff';
    ctx.font = '6px "Press Start 2P", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(bossStunned ? '?!?' : 'ПОТОМ...', 0, -40);

    ctx.restore();
  }

  function render() {
    ctx.imageSmoothingEnabled = false;
    tick++;
    if (bossShake > 0) bossShake--;
    if (anyaShake > 0) anyaShake--;

    // 1. Enchanted midnight-emerald elven winter forest sky
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#0a1628');
    sky.addColorStop(0.55, '#13303d');
    sky.addColorStop(1, '#1e4247');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    // Elven pine silhouettes
    ctx.fillStyle = '#0e242b';
    for (let tx = 14; tx < W; tx += 36) {
      const h = 44 + ((tx * 13) % 28);
      ctx.beginPath();
      ctx.moveTo(tx, H - 36);
      ctx.lineTo(tx + 18, H - 36 - h);
      ctx.lineTo(tx + 36, H - 36);
      ctx.closePath();
      ctx.fill();
    }

    // Snowy forest battle clearing
    ctx.fillStyle = '#c8dcf2';
    ctx.fillRect(0, H - 40, W, 40);
    ctx.fillStyle = '#e6f0fc';
    ctx.fillRect(0, H - 40, W, 5);

    // Glowing magical fireflies
    for (const f of fireflies) {
      const a = 0.25 + 0.65 * Math.abs(Math.sin(tick * 0.05 + f.phase));
      ctx.fillStyle = `rgba(186, 255, 198, ${a.toFixed(2)})`;
      ctx.fillRect(Math.round(f.x), Math.round(f.y + Math.sin(tick * 0.03 + f.phase) * 3), 2, 2);
    }

    // 2. Combatants
    drawElfAnyaBattle(104, 140);
    drawBossBattle(312, 128);

    // 3. Floating damage / heal numbers
    floatTexts = floatTexts.filter((ft) => {
      ft.y -= 0.55;
      ft.life -= 0.018;
      if (ft.life <= 0) return false;
      ctx.globalAlpha = Math.min(1, ft.life);
      ctx.font = '8px "Press Start 2P", monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#0e1324';
      ctx.fillText(ft.text, Math.round(ft.x + 1), Math.round(ft.y + 1));
      ctx.fillStyle = ft.col;
      ctx.fillText(ft.text, Math.round(ft.x), Math.round(ft.y));
      ctx.globalAlpha = 1;
      return true;
    });

    if (finished) {
      ctx.fillStyle = 'rgba(12, 22, 34, 0.88)';
      ctx.fillRect(58, 62, 304, 62);
      ctx.strokeStyle = '#f4cf7a';
      ctx.lineWidth = 2;
      ctx.strokeRect(58, 62, 304, 62);
      ctx.fillStyle = '#ffe8a8';
      ctx.textAlign = 'center';
      ctx.font = '10px "Press Start 2P", monospace';
      ctx.fillText('ПОБЕДА! +1000 XP', W / 2, 90);
      ctx.font = '7px "Press Start 2P", monospace';
      ctx.fillText('ЭЛЬФИЙКА 80-ГО УРОВНЯ!', W / 2, 110);
    }
  }

  function loop() {
    render();
    rafId = requestAnimationFrame(loop);
  }

  updateBars();
  loop();

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
  };
}
