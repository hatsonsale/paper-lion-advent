// Authentic Heroes of Might and Magic III-inspired Tactical Grid Battlefield (Day 8 — 8 декабря)
// 7x4 tactical grid: Move Elf Anya (ranged archer/mage) & Paper Lion (melee rusher) across highlighted tiles,
// cast spells, defend, and defeat the Dark Lord of Procrastination, Stamp Goblin & Deadline Shade!

import { sound } from './audio.js';

const COLS = 7;
const ROWS = 4;
const TILE_W = 56;
const TILE_H = 44;
const OFFSET_X = 14;
const OFFSET_Y = 26;
const W = OFFSET_X * 2 + COLS * TILE_W; // 420
const H = OFFSET_Y + ROWS * TILE_H + 14; // 216

// Snowy rock/tree obstacles on the tactical grid
const OBSTACLES = [
  { c: 3, r: 1 },
  { c: 3, r: 2 },
];

function isObstacle(c, r) {
  return OBSTACLES.some((o) => o.c === c && o.r === r);
}

function tileCenter(c, r) {
  return {
    x: OFFSET_X + c * TILE_W + TILE_W / 2,
    y: OFFSET_Y + r * TILE_H + TILE_H / 2,
  };
}

export function mountElfRpgBattle(container, onWin) {
  container.innerHTML = '';

  const shell = document.createElement('div');
  shell.className = 'rpg-console';
  shell.innerHTML = `
    <div class="rpg-top">
      <span>⚔️ ПОЛЕ БОЯ ОПЛОТА (HoMM3)</span>
      <span class="rpg-stats-chip" id="homm-turn-badge">Ход: 🧝‍♀️ Эльфийка Аня</span>
    </div>
    <canvas class="rpg-screen homm-grid-canvas" width="${W}" height="${H}"></canvas>
    <div class="rpg-log" id="rpg-log">Кликни по зелёной клетке, чтобы переместиться, или по врагу в красной рамке, чтобы атаковать!</div>
    <div class="rpg-actions" id="rpg-actions">
      <button type="button" class="rpg-btn rpg-ult" id="btn-spell-bolt">✨ Снобская молния <small>Урон по любому врагу (откат 2 хода)</small></button>
      <button type="button" class="rpg-btn" id="btn-spell-coffee">☕ Эликсир кофе <small>Лечит +35 HP активному герою</small></button>
      <button type="button" class="rpg-btn" id="btn-defend">🛡️ Защита <small>Снижает урон и передаёт ход</small></button>
      <div class="rpg-dice-badge" id="rpg-dice" style="display:flex;align-items:center;justify-content:center;">🎲 d20</div>
    </div>
  `;
  container.appendChild(shell);

  const canvas = shell.querySelector('.rpg-screen');
  const ctx = canvas.getContext('2d');
  const turnBadgeEl = shell.querySelector('#homm-turn-badge');
  const logEl = shell.querySelector('#rpg-log');
  const diceEl = shell.querySelector('#rpg-dice');
  const btnBolt = shell.querySelector('#btn-spell-bolt');
  const btnCoffee = shell.querySelector('#btn-spell-coffee');
  const btnDefend = shell.querySelector('#btn-defend');

  let units = [];
  let turnOrder = [];
  let turnPtr = 0;
  let busy = false;
  let finished = false;
  let boltCooldown = 0;
  let spellMode = null; // 'bolt' | null
  let hoverTile = null;
  let projectile = null; // { x, y, tx, ty, col, onHit }
  let moveAnim = null;   // { unit, sx, sy, tx, ty, t, onDone }
  let floatTexts = [];
  let tick = 0;
  let rafId = null;

  function initBattle() {
    units = [
      {
        id: 'anya',
        name: 'Эльфийка Аня',
        team: 'ally',
        ranged: true,
        moveRange: 2,
        c: 0,
        r: 1,
        hp: 90,
        maxHp: 90,
        atkMin: 18,
        atkMax: 28,
        defending: false,
      },
      {
        id: 'lion',
        name: 'Бумажный Лев',
        team: 'ally',
        ranged: false,
        moveRange: 3,
        c: 1,
        r: 2,
        hp: 80,
        maxHp: 80,
        atkMin: 20,
        atkMax: 30,
        defending: false,
      },
      {
        id: 'goblin',
        name: 'Гоблин Штампов',
        team: 'enemy',
        ranged: false,
        moveRange: 2,
        c: 5,
        r: 0,
        hp: 45,
        maxHp: 45,
        atkMin: 10,
        atkMax: 16,
        defending: false,
      },
      {
        id: 'boss',
        name: 'Лорд Прокрастинации',
        team: 'enemy',
        ranged: true,
        moveRange: 1,
        c: 6,
        r: 2,
        hp: 75,
        maxHp: 75,
        atkMin: 12,
        atkMax: 18,
        defending: false,
      },
      {
        id: 'shade',
        name: 'Тень Дедлайна',
        team: 'enemy',
        ranged: false,
        moveRange: 2,
        c: 5,
        r: 3,
        hp: 45,
        maxHp: 45,
        atkMin: 10,
        atkMax: 16,
        defending: false,
      },
    ];
    turnOrder = ['anya', 'lion', 'goblin', 'boss', 'shade'];
    turnPtr = 0;
    busy = false;
    finished = false;
    boltCooldown = 0;
    spellMode = null;
    floatTexts = [];
    syncTurnUI();
  }

  function aliveUnits(team = null) {
    return units.filter((u) => u.hp > 0 && (!team || u.team === team));
  }

  function getUnitAt(c, r) {
    return units.find((u) => u.hp > 0 && u.c === c && u.r === r) || null;
  }

  function getActiveUnit() {
    for (let i = 0; i < turnOrder.length; i++) {
      const id = turnOrder[(turnPtr + i) % turnOrder.length];
      const u = units.find((x) => x.id === id && x.hp > 0);
      if (u) {
        turnPtr = (turnPtr + i) % turnOrder.length;
        return u;
      }
    }
    return null;
  }

  function manhattan(c1, r1, c2, r2) {
    return Math.abs(c1 - c2) + Math.abs(r1 - r2);
  }

  function getReachableTiles(unit) {
    const res = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (c === unit.c && r === unit.r) continue;
        if (isObstacle(c, r) || getUnitAt(c, r)) continue;
        if (manhattan(unit.c, unit.r, c, r) <= unit.moveRange) {
          res.push({ c, r });
        }
      }
    }
    return res;
  }

  function canAttackTarget(attacker, target) {
    if (!target || target.team === attacker.team || target.hp <= 0) return false;
    if (attacker.ranged) return true;
    // Melee can attack if adjacent OR if there is a reachable tile adjacent to target!
    if (manhattan(attacker.c, attacker.r, target.c, target.r) === 1) return true;
    const reach = getReachableTiles(attacker);
    return reach.some((t) => manhattan(t.c, t.r, target.c, target.r) === 1);
  }

  function addFloatText(x, y, text, col = '#ffe599') {
    floatTexts.push({ x, y, text, col, life: 1.0 });
  }

  function syncTurnUI() {
    const active = getActiveUnit();
    if (!active) return;
    const isAlly = active.team === 'ally';
    turnBadgeEl.textContent = isAlly
      ? `Ход: ${active.id === 'anya' ? '🧝‍♀️' : '🦁'} ${active.name}`
      : `Ход врага: 👾 ${active.name}`;

    btnBolt.disabled = !isAlly || busy || finished || boltCooldown > 0;
    btnBolt.innerHTML =
      boltCooldown > 0
        ? `✨ Молния (откат: ${boltCooldown}) <small>Копит ману</small>`
        : `✨ Снобская молния <small>${spellMode === 'bolt' ? 'ВЫБЕРИ ВРАГА НА ПОЛЕ!' : 'Урон по любому врагу'}</small>`;
    btnCoffee.disabled = !isAlly || busy || finished;
    btnDefend.disabled = !isAlly || busy || finished;
  }

  function nextTurn() {
    if (finished) return;

    // Check victory / defeat
    if (aliveUnits('enemy').length === 0) {
      finished = true;
      busy = true;
      sound.playStarUnlocked();
      logEl.textContent = '🏆 ПОБЕДА В БИТВЕ! Эльфийский Оплот спасён — армия прокрастинации разгромлена!';
      syncTurnUI();
      onWin();
      return;
    }

    if (aliveUnits('ally').length === 0) {
      busy = true;
      logEl.textContent = 'Твоя армия устала… Но двойной эспрессо мгновенно поднимает эльфов на ноги!';
      const retry = document.createElement('button');
      retry.type = 'button';
      retry.className = 'btn-primary';
      retry.textContent = '☕ Переиграть битву!';
      retry.addEventListener('click', () => {
        retry.remove();
        initBattle();
      });
      shell.appendChild(retry);
      syncTurnUI();
      return;
    }

    turnPtr = (turnPtr + 1) % turnOrder.length;
    const active = getActiveUnit();
    if (!active) return;
    active.defending = false;
    spellMode = null;

    if (active.id === 'anya' && boltCooldown > 0) boltCooldown--;

    if (active.team === 'enemy') {
      busy = true;
      syncTurnUI();
      window.setTimeout(() => runEnemyAI(active), 520);
    } else {
      busy = false;
      logEl.textContent = active.ranged
        ? `Ход ${active.name}: кликни зелёную клетку (ход) или врага (выстрел Красной ручкой!).`
        : `Ход ${active.name}: беги по зелёным клеткам или атакуй врага в красной рамке!`;
      syncTurnUI();
    }
  }

  function performMove(unit, destC, destR, onDone) {
    const start = tileCenter(unit.c, unit.r);
    const end = tileCenter(destC, destR);
    sound.ensureContext();
    sound.playPianoNote(440, 0.06, 0.04);
    moveAnim = {
      unit,
      sx: start.x,
      sy: start.y,
      tx: end.x,
      ty: end.y,
      t: 0,
      onDone: () => {
        unit.c = destC;
        unit.r = destR;
        moveAnim = null;
        if (onDone) onDone();
      },
    };
  }

  function applyDamage(attacker, target, bonus = 0, labelOverride = null) {
    const roll = 1 + Math.floor(Math.random() * 20);
    const crit = roll >= 17;
    diceEl.textContent = crit ? `🎲 ${roll} КРИТ!` : `🎲 ${roll}`;

    let dmg =
      attacker.atkMin +
      Math.floor(Math.random() * (attacker.atkMax - attacker.atkMin + 1)) +
      bonus +
      (crit ? 10 : 0);
    if (target.defending) dmg = Math.max(4, Math.round(dmg * 0.55));

    target.hp = Math.max(0, target.hp - dmg);
    const pt = tileCenter(target.c, target.r);
    addFloatText(pt.x, pt.y - 12, crit ? `КРИТ -${dmg}!` : `-${dmg}`, crit ? '#ffe066' : '#ff8e7a');

    if (target.team === 'enemy') sound.playChime();
    else sound.playWrong();

    logEl.textContent = labelOverride
      ? `${labelOverride} (-${dmg} HP по ${target.name}!)`
      : `${attacker.name} бьёт ${target.name} (d20: ${roll}) — урон ${dmg} HP!`;
  }

  function performAttack(attacker, target, onDone) {
    const src = tileCenter(attacker.c, attacker.r);
    const dst = tileCenter(target.c, target.r);
    if (attacker.ranged) {
      projectile = {
        x: src.x,
        y: src.y - 6,
        tx: dst.x,
        ty: dst.y - 6,
        col: attacker.team === 'ally' ? '#ff6b6b' : '#c084fc',
        onHit: () => {
          applyDamage(attacker, target);
          if (onDone) window.setTimeout(onDone, 360);
        },
      };
    } else {
      // Melee: if not adjacent, run to closest adjacent reachable tile first!
      if (manhattan(attacker.c, attacker.r, target.c, target.r) === 1) {
        applyDamage(attacker, target);
        if (onDone) window.setTimeout(onDone, 360);
      } else {
        const adj = getReachableTiles(attacker).filter(
          (t) => manhattan(t.c, t.r, target.c, target.r) === 1
        );
        if (adj.length > 0) {
          performMove(attacker, adj[0].c, adj[0].r, () => {
            applyDamage(attacker, target);
            if (onDone) window.setTimeout(onDone, 360);
          });
        } else if (onDone) {
          onDone();
        }
      }
    }
  }

  function runEnemyAI(enemy) {
    const targets = aliveUnits('ally');
    if (targets.length === 0) {
      nextTurn();
      return;
    }
    // Pick nearest ally
    targets.sort(
      (a, b) => manhattan(enemy.c, enemy.r, a.c, a.r) - manhattan(enemy.c, enemy.r, b.c, b.r)
    );
    const target = targets[0];

    if (canAttackTarget(enemy, target)) {
      performAttack(enemy, target, nextTurn);
    } else {
      // Move closer to target
      const reach = getReachableTiles(enemy);
      if (reach.length > 0) {
        reach.sort(
          (a, b) => manhattan(a.c, a.r, target.c, target.r) - manhattan(b.c, b.r, target.c, target.r)
        );
        performMove(enemy, reach[0].c, reach[0].r, () => {
          logEl.textContent = `${enemy.name} наступает по полю боя!`;
          window.setTimeout(nextTurn, 320);
        });
      } else {
        nextTurn();
      }
    }
  }

  // Spell & Defend buttons
  btnBolt.addEventListener('click', () => {
    if (busy || finished || boltCooldown > 0) return;
    spellMode = spellMode === 'bolt' ? null : 'bolt';
    logEl.textContent =
      spellMode === 'bolt'
        ? '✨ Снобская молния готова! Кликни по любому врагу на поле боя!'
        : 'Отменено. Кликни клетку для хода или врага для атаки.';
    syncTurnUI();
  });

  btnCoffee.addEventListener('click', () => {
    if (busy || finished) return;
    const active = getActiveUnit();
    if (!active || active.team !== 'ally') return;
    busy = true;
    const heal = 35;
    active.hp = Math.min(active.maxHp, active.hp + heal);
    const pt = tileCenter(active.c, active.r);
    addFloatText(pt.x, pt.y - 12, `+${heal} HP ☕`, '#8fd19e');
    sound.playChime();
    logEl.textContent = `☕ ${active.name} пьёт эликсир кофе (+${heal} HP)! Аллергии нет — бодрость на максимуме!`;
    syncTurnUI();
    window.setTimeout(nextTurn, 520);
  });

  btnDefend.addEventListener('click', () => {
    if (busy || finished) return;
    const active = getActiveUnit();
    if (!active || active.team !== 'ally') return;
    busy = true;
    active.defending = true;
    const pt = tileCenter(active.c, active.r);
    addFloatText(pt.x, pt.y - 12, '🛡️ ЗАЩИТА', '#9cdbff');
    sound.playChime();
    logEl.textContent = `🛡️ ${active.name} встаёт в оборону (входящий урон снижен)!`;
    syncTurnUI();
    window.setTimeout(nextTurn, 420);
  });

  // Canvas click on tactical grid
  function toTile(e) {
    const rect = canvas.getBoundingClientRect();
    const gx = ((e.clientX - rect.left) / rect.width) * W;
    const gy = ((e.clientY - rect.top) / rect.height) * H;
    const c = Math.floor((gx - OFFSET_X) / TILE_W);
    const r = Math.floor((gy - OFFSET_Y) / TILE_H);
    if (c < 0 || c >= COLS || r < 0 || r >= ROWS) return null;
    return { c, r };
  }

  canvas.addEventListener('pointermove', (e) => {
    hoverTile = toTile(e);
  });

  canvas.addEventListener('pointerdown', (e) => {
    if (busy || finished) return;
    const active = getActiveUnit();
    if (!active || active.team !== 'ally') return;

    const tile = toTile(e);
    if (!tile) return;

    const target = getUnitAt(tile.c, tile.r);

    // 1. Casting Snob Lightning on any enemy!
    if (spellMode === 'bolt') {
      if (target && target.team === 'enemy') {
        busy = true;
        spellMode = null;
        boltCooldown = 2;
        syncTurnUI();
        const src = tileCenter(active.c, active.r);
        const dst = tileCenter(target.c, target.r);
        projectile = {
          x: src.x,
          y: src.y - 8,
          tx: dst.x,
          ty: dst.y - 8,
          col: '#ffe066',
          onHit: () => {
            applyDamage(active, target, 12, '⚡ Снобская молния бьёт точно в цель');
            window.setTimeout(nextTurn, 420);
          },
        };
      } else {
        sound.playWrong();
      }
      return;
    }

    // 2. Attacking an enemy in range
    if (target && target.team === 'enemy') {
      if (canAttackTarget(active, target)) {
        busy = true;
        syncTurnUI();
        performAttack(active, target, nextTurn);
      } else {
        sound.playWrong();
        logEl.textContent = 'Враг слишком далеко для ближнего боя — сначала подойди по зелёным клеткам!';
      }
      return;
    }

    // 3. Moving to a highlighted reachable tile
    const reach = getReachableTiles(active);
    if (reach.some((t) => t.c === tile.c && t.r === tile.r)) {
      busy = true;
      syncTurnUI();
      performMove(active, tile.c, tile.r, () => {
        logEl.textContent = `${active.name} занимает новую позицию!`;
        window.setTimeout(nextTurn, 260);
      });
    }
  });

  // ---------- RENDERING THE HoMM3 BATTLEFIELD ----------

  function drawUnitSprite(u, px, py, isActive) {
    ctx.save();
    ctx.translate(Math.round(px), Math.round(py));

    // Golden HoMM3 active unit ring!
    if (isActive && !finished) {
      ctx.strokeStyle = '#ffe066';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, 10, 16, 7, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Shadow
    ctx.fillStyle = 'rgba(8, 16, 28, 0.42)';
    ctx.fillRect(-10, 8, 20, 4);

    if (u.id === 'anya') {
      // Elf Anya with emerald hat & red pen staff
      ctx.fillStyle = '#1f4d36';
      ctx.fillRect(-6, -4, 12, 13);
      ctx.fillStyle = '#a82c2c';
      ctx.fillRect(-6, -4, 12, 3);
      ctx.fillStyle = '#734529';
      ctx.fillRect(-7, -14, 14, 10);
      ctx.fillStyle = '#f5d5c0';
      ctx.fillRect(-5, -13, 10, 8);
      ctx.fillStyle = '#1f4d36';
      ctx.fillRect(-6, -18, 12, 5);
      ctx.fillStyle = '#f5cf6b';
      ctx.fillRect(-8, -15, 3, 3);
      // Red pen staff
      ctx.fillStyle = '#e85252';
      ctx.fillRect(7, -14, 2, 22);
    } else if (u.id === 'lion') {
      // Origami Paper Lion melee warrior
      ctx.fillStyle = '#f5e7cc';
      ctx.fillRect(-7, -2, 14, 10);
      ctx.fillStyle = '#d98c45';
      ctx.fillRect(-9, -12, 18, 11);
      ctx.fillStyle = '#fcf4e3';
      ctx.fillRect(-6, -10, 12, 7);
      ctx.fillStyle = '#2d221c';
      ctx.fillRect(-3, -8, 2, 2);
      ctx.fillRect(2, -8, 2, 2);
    } else if (u.id === 'boss') {
      // Dark Lord of Procrastination
      ctx.fillStyle = '#331d4d';
      ctx.fillRect(-11, -12, 22, 22);
      ctx.fillStyle = '#5a3685';
      ctx.fillRect(-9, -18, 18, 12);
      ctx.fillStyle = '#ffe066';
      ctx.fillRect(-5, -13, 3, 3);
      ctx.fillRect(2, -13, 3, 3);
    } else if (u.id === 'goblin') {
      // Stamp Goblin
      ctx.fillStyle = '#4e7a42';
      ctx.fillRect(-7, -10, 14, 18);
      ctx.fillStyle = '#ffe066';
      ctx.fillRect(-4, -7, 2, 2);
      ctx.fillRect(2, -7, 2, 2);
      ctx.fillStyle = '#f0e6d2';
      ctx.fillRect(-10, -4, 4, 6); // paper scroll of cliches
    } else {
      // Deadline Shade
      ctx.fillStyle = '#39466b';
      ctx.fillRect(-8, -12, 16, 20);
      ctx.fillStyle = '#ff7676';
      ctx.fillRect(-4, -8, 3, 2);
      ctx.fillRect(2, -8, 3, 2);
    }

    // Crisp HoMM3-style HP badge right below unit!
    ctx.fillStyle = u.team === 'ally' ? '#1c5438' : '#6e2230';
    ctx.fillRect(-14, 12, 28, 8);
    ctx.fillStyle = '#ffffff';
    ctx.font = '6px "Press Start 2P", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(String(u.hp), 0, 18);

    ctx.restore();
  }

  function render() {
    ctx.imageSmoothingEnabled = false;
    tick++;

    // Sky strip at top
    ctx.fillStyle = '#122636';
    ctx.fillRect(0, 0, W, OFFSET_Y);

    // Enchanted snowy-emerald HoMM3 battlefield terrain
    ctx.fillStyle = '#285746';
    ctx.fillRect(0, OFFSET_Y, W, H - OFFSET_Y);

    const active = getActiveUnit();
    const isAllyTurn = active && active.team === 'ally' && !busy && !finished;
    const reach = isAllyTurn && !spellMode ? getReachableTiles(active) : [];

    // Draw 7x4 tactical grid tiles
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const tx = OFFSET_X + c * TILE_W;
        const ty = OFFSET_Y + r * TILE_H;
        const alt = (c + r) % 2 === 0;
        ctx.fillStyle = alt ? '#326b56' : '#2d614e';
        ctx.fillRect(tx, ty, TILE_W - 1, TILE_H - 1);

        // Highlight reachable move tiles in HoMM3 emerald!
        if (reach.some((t) => t.c === c && t.r === r)) {
          ctx.fillStyle = 'rgba(130, 240, 168, 0.28)';
          ctx.fillRect(tx + 1, ty + 1, TILE_W - 3, TILE_H - 3);
        }

        // Highlight attackable enemy tiles in crimson/gold!
        const uAt = getUnitAt(c, r);
        if (
          isAllyTurn &&
          uAt &&
          uAt.team === 'enemy' &&
          (spellMode === 'bolt' || canAttackTarget(active, uAt))
        ) {
          ctx.strokeStyle = spellMode === 'bolt' ? '#ffe066' : '#ff6b6b';
          ctx.lineWidth = 2;
          ctx.strokeRect(tx + 2, ty + 2, TILE_W - 5, TILE_H - 5);
        }

        // Hover cursor
        if (hoverTile && hoverTile.c === c && hoverTile.r === r && !busy) {
          ctx.strokeStyle = 'rgba(255, 240, 180, 0.75)';
          ctx.lineWidth = 1;
          ctx.strokeRect(tx + 1, ty + 1, TILE_W - 3, TILE_H - 3);
        }

        // Snowy evergreen obstacle
        if (isObstacle(c, r)) {
          const cx = tx + TILE_W / 2;
          const cy = ty + TILE_H / 2 + 6;
          ctx.fillStyle = '#15332b';
          ctx.fillRect(cx - 10, cy - 8, 20, 9);
          ctx.fillRect(cx - 7, cy - 16, 14, 9);
          ctx.fillRect(cx - 4, cy - 22, 8, 7);
          ctx.fillStyle = '#e6f2ff';
          ctx.fillRect(cx - 7, cy - 17, 14, 2);
          ctx.fillRect(cx - 4, cy - 23, 8, 2);
        }
      }
    }

    // Update smooth movement animation
    if (moveAnim) {
      moveAnim.t += 0.1;
      if (moveAnim.t >= 1) {
        moveAnim.onDone();
      }
    }

    // Draw all alive units
    for (const u of aliveUnits()) {
      let pt = tileCenter(u.c, u.r);
      if (moveAnim && moveAnim.unit.id === u.id) {
        pt = {
          x: moveAnim.sx + (moveAnim.tx - moveAnim.sx) * moveAnim.t,
          y: moveAnim.sy + (moveAnim.ty - moveAnim.sy) * moveAnim.t,
        };
      }
      drawUnitSprite(u, pt.x, pt.y, active && active.id === u.id);
    }

    // Update & draw flying ranged projectile / lightning bolt
    if (projectile) {
      const dx = projectile.tx - projectile.x;
      const dy = projectile.ty - projectile.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 10) {
        const hitCb = projectile.onHit;
        projectile = null;
        if (hitCb) hitCb();
      } else {
        projectile.x += (dx / dist) * 8.5;
        projectile.y += (dy / dist) * 8.5;
        ctx.fillStyle = projectile.col;
        ctx.beginPath();
        ctx.arc(projectile.x, projectile.y, 4, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Floating damage/heal popups
    floatTexts = floatTexts.filter((ft) => {
      ft.y -= 0.5;
      ft.life -= 0.02;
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
      ctx.fillRect(58, 72, 304, 62);
      ctx.strokeStyle = '#f4cf7a';
      ctx.lineWidth = 2;
      ctx.strokeRect(58, 72, 304, 62);
      ctx.fillStyle = '#ffe8a8';
      ctx.textAlign = 'center';
      ctx.font = '10px "Press Start 2P", monospace';
      ctx.fillText('ПОБЕДА В БИТВЕ!', W / 2, 100);
      ctx.font = '7px "Press Start 2P", monospace';
      ctx.fillText('ЭЛЬФИЙСКИЙ ОПЛОТ СПАСЁН!', W / 2, 120);
    }
  }

  function loop() {
    render();
    rafId = requestAnimationFrame(loop);
  }

  initBattle();
  loop();

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
  };
}
