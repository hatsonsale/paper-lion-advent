// Authentic Heroes of Might & Magic III Hex-Grid Winter Battlefield (4 vs 4 Stacks!)
// Day 8 (8 декабря): Elven Rampart Army (Elf Anya's command) vs Dark Lord of Deadlines!

import { sound } from './audio.js';

const COLS = 11;
const ROWS = 6;
const HEX_R = 29;
const HEX_W = Math.sqrt(3) * HEX_R; // ~50.23
const HEX_DY = HEX_R * 1.5; // 43.5
const OFFSET_X = 98;
const OFFSET_Y = 114;
const W = 760;
const H = 410;

// Natural winter battlefield obstacles (frozen icy pond + snow-covered stump + boulder)
const OBSTACLES = [
  { c: 4, r: 1, type: 'ice_pond' },
  { c: 5, r: 1, type: 'ice_pond_r' },
  { c: 4, r: 2, type: 'ice_pond_b' },
  { c: 7, r: 2, type: 'stump' },
  { c: 6, r: 4, type: 'rock' },
];

function isObstacle(c, r) {
  return OBSTACLES.some((o) => o.c === c && o.r === r);
}

function hexToPixel(c, r) {
  return {
    x: OFFSET_X + c * HEX_W + (r % 2 === 1 ? HEX_W / 2 : 0),
    y: OFFSET_Y + r * HEX_DY,
  };
}

function getNeighbors(c, r) {
  const dirs =
    r % 2 === 0
      ? [
          [-1, 0],
          [1, 0],
          [-1, -1],
          [0, -1],
          [-1, 1],
          [0, 1],
        ]
      : [
          [-1, 0],
          [1, 0],
          [0, -1],
          [1, -1],
          [0, 1],
          [1, 1],
        ];
  const res = [];
  for (const [dc, dr] of dirs) {
    const nc = c + dc;
    const nr = r + dr;
    if (nc >= 0 && nc < COLS && nr >= 0 && nr < ROWS) {
      res.push({ c: nc, r: nr });
    }
  }
  return res;
}

function hexDistance(c1, r1, c2, r2) {
  // Convert odd-r offset to cube coordinates
  const x1 = c1 - (r1 - (r1 & 1)) / 2;
  const z1 = r1;
  const y1 = -x1 - z1;
  const x2 = c2 - (r2 - (r2 & 1)) / 2;
  const z2 = r2;
  const y2 = -x2 - z2;
  return Math.max(Math.abs(x1 - x2), Math.abs(y1 - y2), Math.abs(z1 - z2));
}

function pixelToHex(px, py) {
  let best = null;
  let bestD = HEX_R * 0.96;
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const p = hexToPixel(c, r);
      const d = Math.hypot(px - p.x, py - p.y);
      if (d < bestD) {
        bestD = d;
        best = { c, r };
      }
    }
  }
  return best;
}

function drawHexPath(ctx, cx, cy, radius) {
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 180) * (60 * i - 30);
    const vx = cx + radius * Math.cos(angle);
    const vy = cy + radius * Math.sin(angle);
    if (i === 0) ctx.moveTo(vx, vy);
    else ctx.lineTo(vx, vy);
  }
  ctx.closePath();
}

export function mountElfRpgBattle(container, onWin) {
  container.innerHTML = '';

  const shell = document.createElement('div');
  shell.className = 'homm3-battle-shell';
  shell.innerHTML = `
    <div class="homm3-top-bar">
      <div class="homm3-title">⚔️ ГЕРОИ МЕЧА И МАГИИ III · ОПЛОТ ПРОТИВ ЛОРДА ДЕДЛАЙНОВ</div>
      <div class="homm3-queue" id="homm3-queue"></div>
    </div>
    <div class="homm3-canvas-wrap">
      <canvas class="homm3-canvas" width="${W}" height="${H}"></canvas>
      <div class="homm3-spellbook hidden" id="homm3-spellbook">
        <div class="homm3-spellbook-head">
          <span>📖 Книга Магии Эльфийки Ани</span>
          <span id="homm3-mana-label">💧 Мана: 16 / 16</span>
        </div>
        <div class="homm3-spell-list">
          <button type="button" class="homm3-spell-btn" data-spell="bolt">
            <strong>⚡ Снобская молния</strong>
            <small>5 маны · 42–56 урона любому врагу</small>
          </button>
          <button type="button" class="homm3-spell-btn" data-spell="heal">
            <strong>☕ Кофе-Воскрешение</strong>
            <small>4 маны · лечит и поднимает воинов союзнику</small>
          </button>
          <button type="button" class="homm3-spell-btn" data-spell="slow">
            <strong>❄️ Замедление</strong>
            <small>3 маны · снижает скорость врага до 1 гекса</small>
          </button>
        </div>
        <button type="button" class="homm3-spell-close" id="homm3-spell-close">Закрыть книгу</button>
      </div>
    </div>
    <div class="homm3-bottom-bar">
      <div class="homm3-btn-group">
        <button type="button" class="homm3-icon-btn" id="btn-homm-magic" title="Книга Магии (1 раз за раунд)">
          <span class="homm3-ico">📖</span>
          <span>Магия</span>
        </button>
        <button type="button" class="homm3-icon-btn" id="btn-homm-wait" title="Ждать (походить в конце раунда)">
          <span class="homm3-ico">⏳</span>
          <span>Ждать</span>
        </button>
        <button type="button" class="homm3-icon-btn" id="btn-homm-defend" title="Защита (+35% к броне)">
          <span class="homm3-ico">🛡️</span>
          <span>Защита</span>
        </button>
      </div>
      <div class="homm3-log-box" id="homm3-log">
        <div class="homm3-log-line1" id="homm3-log-1">Начинается великая битва за Эльфийский Оплот!</div>
        <div class="homm3-log-line2" id="homm3-log-2">Кликни по затемнённому гексу для хода или по врагу для атаки.</div>
      </div>
      <div class="homm3-status-chip" id="homm3-mana-chip">💧 16</div>
    </div>
  `;
  container.appendChild(shell);

  const canvas = shell.querySelector('.homm3-canvas');
  const ctx = canvas.getContext('2d');
  const queueEl = shell.querySelector('#homm3-queue');
  const log1El = shell.querySelector('#homm3-log-1');
  const log2El = shell.querySelector('#homm3-log-2');
  const manaChipEl = shell.querySelector('#homm3-mana-chip');
  const manaLabelEl = shell.querySelector('#homm3-mana-label');
  const spellbookEl = shell.querySelector('#homm3-spellbook');
  const btnMagic = shell.querySelector('#btn-homm-magic');
  const btnWait = shell.querySelector('#btn-homm-wait');
  const btnDefend = shell.querySelector('#btn-homm-defend');
  const btnSpellClose = shell.querySelector('#homm3-spell-close');

  let units = [];
  let roundNum = 1;
  let turnQueue = [];
  let mana = 16;
  const maxMana = 16;
  let spellCastThisRound = false;
  let activeSpell = null; // 'bolt' | 'heal' | 'slow' | null
  let busy = false;
  let finished = false;
  let hoverHex = null;
  let moveAnim = null;
  let projectile = null;
  let lightningFx = null;
  let floatTexts = [];
  let tick = 0;
  let rafId = null;

  function setLog(line1, line2 = '') {
    log1El.textContent = line1;
    log2El.textContent = line2;
  }

  function totalHp(u) {
    if (u.count <= 0) return 0;
    return (u.count - 1) * u.hpPerUnit + u.topHp;
  }

  function applyDamage(target, rawDmg) {
    const mult = target.defending ? 0.65 : 1;
    const dmg = Math.max(1, Math.round(rawDmg * mult));
    const beforeCount = target.count;
    const remain = Math.max(0, totalHp(target) - dmg);
    if (remain <= 0) {
      target.count = 0;
      target.topHp = 0;
    } else {
      target.count = Math.ceil(remain / target.hpPerUnit);
      const mod = remain % target.hpPerUnit;
      target.topHp = mod === 0 ? target.hpPerUnit : mod;
    }
    const killed = beforeCount - target.count;
    return { dmg, killed };
  }

  function applyHeal(target, healAmount) {
    const maxPool = target.maxCount * target.hpPerUnit;
    const beforeCount = target.count;
    const nextPool = Math.min(maxPool, totalHp(target) + healAmount);
    target.count = Math.ceil(nextPool / target.hpPerUnit);
    const mod = nextPool % target.hpPerUnit;
    target.topHp = mod === 0 ? target.hpPerUnit : mod;
    return { revived: target.count - beforeCount, healed: healAmount };
  }

  function initBattle() {
    roundNum = 1;
    mana = maxMana;
    spellCastThisRound = false;
    activeSpell = null;
    busy = false;
    finished = false;
    moveAnim = null;
    projectile = null;
    lightningFx = null;
    floatTexts = [];
    spellbookEl.classList.add('hidden');

    units = [
      // YOUR ELVEN RAMPART ARMY (LEFT SIDE — 4 CLASSIC STACKS!)
      {
        id: 'archers',
        name: 'Эльфы-Лучники (Никита)',
        short: 'Лучники',
        icon: '🏹',
        team: 'ally',
        ranged: true,
        flying: false,
        speed: 3,
        c: 0,
        r: 0,
        count: 14,
        maxCount: 14,
        hpPerUnit: 12,
        topHp: 12,
        dmgMin: 24,
        dmgMax: 34,
        retaliated: false,
        defending: false,
        waited: false,
        slowed: 0,
      },
      {
        id: 'lions',
        name: 'Бумажные Львы',
        short: 'Львы',
        icon: '🦁',
        team: 'ally',
        ranged: false,
        flying: true,
        speed: 5,
        c: 0,
        r: 2,
        count: 8,
        maxCount: 8,
        hpPerUnit: 22,
        topHp: 22,
        dmgMin: 26,
        dmgMax: 36,
        retaliated: false,
        defending: false,
        waited: false,
        slowed: 0,
      },
      {
        id: 'kids',
        name: 'Эльфы Марта и Лев',
        short: 'Марта и Лев',
        icon: '🧝',
        team: 'ally',
        ranged: false,
        flying: false,
        speed: 4,
        c: 0,
        r: 3,
        count: 16,
        maxCount: 16,
        hpPerUnit: 11,
        topHp: 11,
        dmgMin: 22,
        dmgMax: 32,
        retaliated: false,
        defending: false,
        waited: false,
        slowed: 0,
      },
      {
        id: 'unicorn',
        name: 'Снежные Единороги',
        short: 'Единороги',
        icon: '🦄',
        team: 'ally',
        ranged: false,
        flying: false,
        speed: 4,
        c: 0,
        r: 5,
        count: 6,
        maxCount: 6,
        hpPerUnit: 36,
        topHp: 36,
        dmgMin: 28,
        dmgMax: 40,
        retaliated: false,
        defending: false,
        waited: false,
        slowed: 0,
      },

      // DARK LORD OF DEADLINES ARMY (RIGHT SIDE — 4 CLASSIC STACKS!)
      {
        id: 'dragon',
        name: 'Костяные Драконы Дедлайнов',
        short: 'Драконы',
        icon: '🐉',
        team: 'enemy',
        ranged: false,
        flying: true,
        speed: 4,
        c: 10,
        r: 1,
        count: 3,
        maxCount: 3,
        hpPerUnit: 58,
        topHp: 58,
        dmgMin: 24,
        dmgMax: 34,
        retaliated: false,
        defending: false,
        waited: false,
        slowed: 0,
      },
      {
        id: 'liches',
        name: 'Личи Внезапных Правок',
        short: 'Личи',
        icon: '🧙',
        team: 'enemy',
        ranged: true,
        flying: false,
        speed: 3,
        c: 10,
        r: 0,
        count: 9,
        maxCount: 9,
        hpPerUnit: 16,
        topHp: 16,
        dmgMin: 18,
        dmgMax: 26,
        retaliated: false,
        defending: false,
        waited: false,
        slowed: 0,
      },
      {
        id: 'ghosts',
        name: 'Призраки Выгорания',
        short: 'Призраки',
        icon: '👻',
        team: 'enemy',
        ranged: false,
        flying: true,
        speed: 4,
        c: 10,
        r: 3,
        count: 12,
        maxCount: 12,
        hpPerUnit: 13,
        topHp: 13,
        dmgMin: 16,
        dmgMax: 24,
        retaliated: false,
        defending: false,
        waited: false,
        slowed: 0,
      },
      {
        id: 'goblins',
        name: 'Гоблины Канцеляризмов',
        short: 'Гоблины',
        icon: '🧌',
        team: 'enemy',
        ranged: false,
        flying: false,
        speed: 3,
        c: 10,
        r: 5,
        count: 20,
        maxCount: 20,
        hpPerUnit: 9,
        topHp: 9,
        dmgMin: 14,
        dmgMax: 20,
        retaliated: false,
        defending: false,
        waited: false,
        slowed: 0,
      },
    ];

    startNewRound();
  }

  function unitEffectiveSpeed(u) {
    return u.slowed > 0 ? 1 : u.speed;
  }

  function startNewRound() {
    spellCastThisRound = false;
    for (const u of units) {
      u.retaliated = false;
      u.waited = false;
      if (u.slowed > 0) u.slowed--;
    }
    const alive = units.filter((u) => u.count > 0);
    // Sort by speed desc, allies win ties
    alive.sort((a, b) => {
      const diff = unitEffectiveSpeed(b) - unitEffectiveSpeed(a);
      if (diff !== 0) return diff;
      return a.team === 'ally' ? -1 : 1;
    });
    turnQueue = alive.map((u) => u.id);
    beginNextTurn();
  }

  function getActiveUnit() {
    while (turnQueue.length > 0) {
      const u = units.find((x) => x.id === turnQueue[0] && x.count > 0);
      if (u) return u;
      turnQueue.shift();
    }
    return null;
  }

  function unitAt(c, r) {
    return units.find((u) => u.count > 0 && u.c === c && u.r === r) || null;
  }

  function getReachableHexes(u) {
    const maxSteps = unitEffectiveSpeed(u);
    const visited = new Map();
    const key = (c, r) => `${c},${r}`;
    const q = [{ c: u.c, r: u.r, d: 0 }];
    visited.set(key(u.c, u.r), 0);

    while (q.length > 0) {
      const cur = q.shift();
      if (cur.d >= maxSteps) continue;
      for (const nb of getNeighbors(cur.c, cur.r)) {
        const k = key(nb.c, nb.r);
        if (visited.has(k)) continue;
        const occ = unitAt(nb.c, nb.r);
        if (occ) continue; // Cannot land on occupied hex
        if (!u.flying && isObstacle(nb.c, nb.r)) continue;
        visited.set(k, cur.d + 1);
        q.push({ c: nb.c, r: nb.r, d: cur.d + 1 });
      }
    }

    const res = [];
    for (const [k, d] of visited.entries()) {
      if (d === 0) continue;
      const [c, r] = k.split(',').map(Number);
      if (!isObstacle(c, r)) {
        res.push({ c, r, d });
      }
    }
    return res;
  }

  function canMeleeAttackFrom(u, target) {
    // Already adjacent?
    if (hexDistance(u.c, u.r, target.c, target.r) === 1) {
      return { c: u.c, r: u.r };
    }
    const reach = getReachableHexes(u);
    let best = null;
    let bestD = 999;
    for (const h of reach) {
      if (hexDistance(h.c, h.r, target.c, target.r) === 1) {
        if (h.d < bestD) {
          bestD = h.d;
          best = h;
        }
      }
    }
    return best;
  }

  function addFloat(c, r, text, color) {
    const p = hexToPixel(c, r);
    floatTexts.push({ x: p.x, y: p.y - 24, text, color, life: 54 });
  }

  function updateQueueUI() {
    manaChipEl.textContent = `💧 ${mana}`;
    manaLabelEl.textContent = `💧 Мана: ${mana} / ${maxMana}`;

    const active = getActiveUnit();
    const isAllyTurn = active && active.team === 'ally' && !busy && !finished;
    btnMagic.disabled = !isAllyTurn || spellCastThisRound || mana < 3;
    btnWait.disabled = !isAllyTurn || active.waited;
    btnDefend.disabled = !isAllyTurn;

    queueEl.innerHTML = '';
    const upcoming = turnQueue
      .map((id) => units.find((u) => u.id === id && u.count > 0))
      .filter(Boolean)
      .slice(0, 6);
    upcoming.forEach((u, idx) => {
      const chip = document.createElement('span');
      chip.className = `homm3-q-chip ${u.team} ${idx === 0 ? 'current' : ''}`;
      chip.textContent = `${u.icon} ${u.count}`;
      chip.title = `${u.name} (${u.count} шт.)`;
      queueEl.appendChild(chip);
    });
  }

  function checkVictoryOrDefeat() {
    const alliesAlive = units.some((u) => u.team === 'ally' && u.count > 0);
    const enemiesAlive = units.some((u) => u.team === 'enemy' && u.count > 0);

    if (!enemiesAlive) {
      finished = true;
      busy = true;
      sound.playStarUnlocked();
      setLog(
        '🏆 ПОБЕДА! Армия Тёмного Лорда Дедлайнов полностью разгромлена!',
        'Замок Эльфийского Оплота спасён! Забирай награду внизу ★'
      );
      updateQueueUI();
      if (onWin) onWin();
      return true;
    }

    if (!alliesAlive) {
      finished = true;
      busy = true;
      sound.playWrong();
      setLog(
        '💀 Отряды Оплота пали... Но Аня выпивает двойной эспрессо!',
        'Начинаем битву заново с полными силами!'
      );
      updateQueueUI();
      setTimeout(() => initBattle(), 1800);
      return true;
    }
    return false;
  }

  function endTurnAndAdvance() {
    turnQueue.shift();
    if (checkVictoryOrDefeat()) return;
    if (turnQueue.length === 0) {
      roundNum++;
      startNewRound();
    } else {
      beginNextTurn();
    }
  }

  function beginNextTurn() {
    const active = getActiveUnit();
    if (!active) {
      roundNum++;
      startNewRound();
      return;
    }
    active.defending = false;
    activeSpell = null;
    spellbookEl.classList.add('hidden');
    busy = false;
    updateQueueUI();

    if (active.team === 'ally') {
      const hint = active.ranged
        ? 'Стрелок! Кликни по любому врагу для выстрела или по тёмному гексу для хода.'
        : active.flying
          ? 'Летающий отряд! Перелетает озеро и пни — кликни врага или тёмный гекс.'
          : 'Ближний бой! Кликни по врагу в зоне досягаемости или по тёмному гексу.';
      setLog(`Раунд ${roundNum} · Ход: ${active.icon} ${active.name} (${active.count} шт.)`, hint);
    } else {
      busy = true;
      setLog(`Раунд ${roundNum} · Ход врага: ${active.icon} ${active.name}...`, '');
      setTimeout(() => runEnemyTurn(active), 480);
    }
  }

  function animateMove(u, destC, destR, doneCb) {
    if (u.c === destC && u.r === destR) {
      doneCb();
      return;
    }
    const p1 = hexToPixel(u.c, u.r);
    const p2 = hexToPixel(destC, destR);
    moveAnim = {
      unitId: u.id,
      x1: p1.x,
      y1: p1.y,
      x2: p2.x,
      y2: p2.y,
      t: 0,
      dur: 16,
      flying: u.flying,
      onDone: () => {
        u.c = destC;
        u.r = destR;
        moveAnim = null;
        doneCb();
      },
    };
  }

  function animateShot(fromU, toU, color, doneCb) {
    const p1 = hexToPixel(fromU.c, fromU.r);
    const p2 = hexToPixel(toU.c, toU.r);
    projectile = {
      x1: p1.x,
      y1: p1.y - 14,
      x2: p2.x,
      y2: p2.y - 14,
      t: 0,
      dur: 14,
      color,
      onDone: () => {
        projectile = null;
        doneCb();
      },
    };
  }

  function rollDamage(u) {
    // Scale slightly with remaining stack ratio so full stacks feel strong!
    const ratio = 0.45 + 0.55 * (u.count / u.maxCount);
    const base = u.dmgMin + Math.random() * (u.dmgMax - u.dmgMin);
    return Math.max(4, Math.round(base * ratio));
  }

  function performAttack(attacker, defender, isRanged, doneCb) {
    const execHit = () => {
      const raw = rollDamage(attacker);
      const { dmg, killed } = applyDamage(defender, raw);
      if (attacker.team === 'ally') sound.playChime();
      else sound.playWrong();

      addFloat(
        defender.c,
        defender.r,
        killed > 0 ? `-${dmg} (☠${killed})` : `-${dmg}`,
        attacker.team === 'ally' ? '#ffe082' : '#ff6b6b'
      );

      const line1 = `Отряд «${attacker.short}» наносит ${dmg} ед. урона отряду «${defender.short}».`;
      const line2 =
        killed > 0
          ? `Погибает ${killed} ${defender.short}!${defender.count === 0 ? ' Отряд уничтожен!' : ''}`
          : `Отряд «${defender.short}» держится (${defender.count} шт.).`;
      setLog(line1, line2);

      // Melee retaliation (once per round, classic HoMM3!)
      if (!isRanged && defender.count > 0 && !defender.retaliated) {
        defender.retaliated = true;
        setTimeout(() => {
          const retRaw = Math.max(3, Math.round(rollDamage(defender) * 0.65));
          const ret = applyDamage(attacker, retRaw);
          addFloat(
            attacker.c,
            attacker.r,
            ret.killed > 0 ? `Ответ -${ret.dmg} (☠${ret.killed})` : `Ответ -${ret.dmg}`,
            '#ffa94d'
          );
          setLog(
            `⚔️ Ответный удар! «${defender.short}» наносит ${ret.dmg} ед. урона.`,
            ret.killed > 0 ? `Погибает ${ret.killed} ${attacker.short}!` : ''
          );
          setTimeout(doneCb, 480);
        }, 380);
      } else {
        setTimeout(doneCb, 460);
      }
    };

    if (isRanged) {
      const col = attacker.team === 'ally' ? '#85ffcf' : '#c77dff';
      animateShot(attacker, defender, col, execHit);
    } else {
      execHit();
    }
  }

  function runEnemyTurn(enemy) {
    const allies = units.filter((u) => u.team === 'ally' && u.count > 0);
    if (allies.length === 0) {
      checkVictoryOrDefeat();
      return;
    }

    // Ranged enemy shoots if no ally is adjacent
    const adjacentAlly = allies.find((a) => hexDistance(enemy.c, enemy.r, a.c, a.r) === 1);
    if (enemy.ranged && !adjacentAlly) {
      // Pick archer or weakest ally
      const target = allies.find((a) => a.ranged) || allies[0];
      performAttack(enemy, target, true, () => endTurnAndAdvance());
      return;
    }

    if (adjacentAlly) {
      performAttack(enemy, adjacentAlly, false, () => endTurnAndAdvance());
      return;
    }

    // Check if enemy can reach and melee-attack any ally
    for (const a of allies) {
      const standHex = canMeleeAttackFrom(enemy, a);
      if (standHex) {
        animateMove(enemy, standHex.c, standHex.r, () => {
          performAttack(enemy, a, false, () => endTurnAndAdvance());
        });
        return;
      }
    }

    // Otherwise march toward nearest ally
    const reach = getReachableHexes(enemy);
    if (reach.length === 0) {
      enemy.defending = true;
      setLog(`Враг «${enemy.short}» встаёт в защиту.`, '');
      setTimeout(() => endTurnAndAdvance(), 400);
      return;
    }

    let bestHex = reach[0];
    let bestScore = 9999;
    for (const h of reach) {
      let minDist = 999;
      for (const a of allies) {
        minDist = Math.min(minDist, hexDistance(h.c, h.r, a.c, a.r));
      }
      if (minDist < bestScore) {
        bestScore = minDist;
        bestHex = h;
      }
    }
    animateMove(enemy, bestHex.c, bestHex.r, () => {
      setLog(`Отряд «${enemy.short}» продвигается по снегу вперёд.`, '');
      setTimeout(() => endTurnAndAdvance(), 260);
    });
  }

  // Spellbook & Action Buttons
  btnMagic.addEventListener('click', () => {
    const active = getActiveUnit();
    if (!active || active.team !== 'ally' || busy || finished || spellCastThisRound) return;
    sound.playChime();
    spellbookEl.classList.toggle('hidden');
  });

  btnSpellClose.addEventListener('click', () => {
    activeSpell = null;
    spellbookEl.classList.add('hidden');
  });

  shell.querySelectorAll('.homm3-spell-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sp = btn.dataset.spell;
      const cost = sp === 'bolt' ? 5 : sp === 'heal' ? 4 : 3;
      if (mana < cost) {
        sound.playWrong();
        setLog('Недостаточно маны для этого заклинания!', `Нужно ${cost} маны, у Ани осталось ${mana}.`);
        return;
      }
      activeSpell = sp;
      spellbookEl.classList.add('hidden');
      sound.playChime();
      if (sp === 'bolt') {
        setLog('⚡ Выбери вражеский отряд для удара Снобской молнией!', 'Кликни по врагу на поле боя.');
      } else if (sp === 'heal') {
        setLog('☕ Выбери союзный отряд для Кофе-Воскрешения!', 'Кликни по своему отряду на поле боя.');
      } else {
        setLog('❄️ Выбери вражеский отряд для Замедления!', 'Кликни по врагу на поле боя.');
      }
    });
  });

  btnWait.addEventListener('click', () => {
    const active = getActiveUnit();
    if (!active || active.team !== 'ally' || busy || finished || active.waited) return;
    sound.playChime();
    active.waited = true;
    turnQueue.shift();
    turnQueue.push(active.id);
    setLog(`⏳ Отряд «${active.short}» выжидает (походит в конце раунда).`, '');
    beginNextTurn();
  });

  btnDefend.addEventListener('click', () => {
    const active = getActiveUnit();
    if (!active || active.team !== 'ally' || busy || finished) return;
    sound.playChime();
    active.defending = true;
    addFloat(active.c, active.r, '🛡️ +35%', '#9ec5fe');
    setLog(`🛡️ Отряд «${active.short}» встаёт в оборону (+35% к защите).`, '');
    busy = true;
    setTimeout(() => endTurnAndAdvance(), 360);
  });

  // Mouse interaction on Hex Canvas
  function getCanvasPos(ev) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((ev.clientX - rect.left) / rect.width) * W,
      y: ((ev.clientY - rect.top) / rect.height) * H,
    };
  }

  canvas.addEventListener('mousemove', (ev) => {
    const pos = getCanvasPos(ev);
    hoverHex = pixelToHex(pos.x, pos.y);
    if (!hoverHex || busy || finished) {
      canvas.style.cursor = 'default';
      return;
    }
    const active = getActiveUnit();
    if (!active || active.team !== 'ally') {
      canvas.style.cursor = 'default';
      return;
    }

    const occ = unitAt(hoverHex.c, hoverHex.r);
    if (activeSpell) {
      if ((activeSpell === 'bolt' || activeSpell === 'slow') && occ && occ.team === 'enemy') {
        canvas.style.cursor = 'crosshair';
      } else if (activeSpell === 'heal' && occ && occ.team === 'ally') {
        canvas.style.cursor = 'pointer';
      } else {
        canvas.style.cursor = 'not-allowed';
      }
      return;
    }

    if (occ && occ.team === 'enemy') {
      const adj = hexDistance(active.c, active.r, occ.c, occ.r) === 1;
      const canShoot = active.ranged && !units.some((e) => e.team === 'enemy' && e.count > 0 && hexDistance(active.c, active.r, e.c, e.r) === 1);
      if (canShoot || adj || canMeleeAttackFrom(active, occ)) {
        canvas.style.cursor = 'crosshair';
        setLog(
          `🎯 Атаковать: ${occ.name} (${occ.count} шт.)`,
          canShoot ? `Выстрел: ~${active.dmgMin}–${active.dmgMax} ед. урона` : `Ближний бой: ~${active.dmgMin}–${active.dmgMax} ед. урона`
        );
        return;
      }
    }

    const reach = getReachableHexes(active);
    if (reach.some((h) => h.c === hoverHex.c && h.r === hoverHex.r)) {
      canvas.style.cursor = 'pointer';
    } else {
      canvas.style.cursor = 'default';
    }
  });

  canvas.addEventListener('mouseleave', () => {
    hoverHex = null;
  });

  canvas.addEventListener('click', (ev) => {
    if (busy || finished) return;
    const active = getActiveUnit();
    if (!active || active.team !== 'ally') return;
    const pos = getCanvasPos(ev);
    const hex = pixelToHex(pos.x, pos.y);
    if (!hex) return;

    const occ = unitAt(hex.c, hex.r);

    // 1. Casting a Hero Spell (does NOT consume the unit's turn — authentic HoMM3!)
    if (activeSpell) {
      if (activeSpell === 'bolt' && occ && occ.team === 'enemy') {
        mana -= 5;
        spellCastThisRound = true;
        activeSpell = null;
        busy = true;
        const p = hexToPixel(occ.c, occ.r);
        lightningFx = { x: p.x, y: p.y - 16, life: 18 };
        sound.playStarUnlocked();
        const raw = 42 + Math.floor(Math.random() * 15);
        const { dmg, killed } = applyDamage(occ, raw);
        addFloat(occ.c, occ.r, killed > 0 ? `⚡-${dmg} (☠${killed})` : `⚡-${dmg}`, '#ffe066');
        setLog(
          `⚡ Эльфийка Аня бьёт Снобской молнией по «${occ.short}» на ${dmg} ед. урона!`,
          killed > 0 ? `Погибает ${killed} ${occ.short}! Теперь ходит твой отряд.` : 'Теперь ходит твой отряд.'
        );
        updateQueueUI();
        setTimeout(() => {
          busy = false;
          checkVictoryOrDefeat();
        }, 420);
        return;
      }
      if (activeSpell === 'heal' && occ && occ.team === 'ally') {
        mana -= 4;
        spellCastThisRound = true;
        activeSpell = null;
        sound.playStarUnlocked();
        const res = applyHeal(occ, 44);
        addFloat(occ.c, occ.r, res.revived > 0 ? `☕ +${res.revived} воин.` : '☕ +HP', '#85ffcf');
        setLog(
          `☕ Аня угощает отряд «${occ.short}» эликсиром кофе!`,
          res.revived > 0 ? `Восстановлено воинов: +${res.revived}! Ход остаётся за тобой.` : 'Здоровье восполнено! Ход остаётся за тобой.'
        );
        updateQueueUI();
        return;
      }
      if (activeSpell === 'slow' && occ && occ.team === 'enemy') {
        mana -= 3;
        spellCastThisRound = true;
        activeSpell = null;
        sound.playChime();
        occ.slowed = 2;
        addFloat(occ.c, occ.r, '❄️ ЗАМЕДЛЕН', '#74c0fc');
        setLog(
          `❄️ Заклинание «Замедление» наложено на «${occ.short}»!`,
          'Враг двигается только на 1 гекс в течение 2 раундов. Ход остаётся за тобой.'
        );
        updateQueueUI();
        return;
      }
      return;
    }

    // 2. Attack an enemy
    if (occ && occ.team === 'enemy') {
      const adjEnemy = units.some(
        (e) => e.team === 'enemy' && e.count > 0 && hexDistance(active.c, active.r, e.c, e.r) === 1
      );
      if (active.ranged && !adjEnemy) {
        busy = true;
        performAttack(active, occ, true, () => endTurnAndAdvance());
        return;
      }
      const stand = canMeleeAttackFrom(active, occ);
      if (stand) {
        busy = true;
        animateMove(active, stand.c, stand.r, () => {
          performAttack(active, occ, false, () => endTurnAndAdvance());
        });
        return;
      }
      sound.playWrong();
      setLog('Слишком далеко для удара!', 'Подведи отряд ближе по затемнённым гексам.');
      return;
    }

    // 3. Move to reachable empty hex
    const reach = getReachableHexes(active);
    if (reach.some((h) => h.c === hex.c && h.r === hex.r)) {
      busy = true;
      sound.playChime();
      animateMove(active, hex.c, hex.r, () => endTurnAndAdvance());
    }
  });

  // --- DRAWING FUNCTIONS (Authentic HoMM3 Snowy Rampart Aesthetic!) ---

  function drawHeroCommander(x, y, isAnya) {
    ctx.save();
    ctx.translate(x, y);

    // Hero horse silhouette (classic HoMM3 mounted hero in top corners!)
    ctx.fillStyle = 'rgba(20, 32, 54, 0.28)';
    ctx.fillRect(-16, 16, 32, 5);
    ctx.fillStyle = isAnya ? '#e8eef7' : '#2d2938'; // White elven steed vs dark steed
    ctx.fillRect(-12, 0, 22, 11);
    ctx.fillRect(-11, 11, 4, 7);
    ctx.fillRect(5, 11, 4, 7);
    ctx.fillRect(isAnya ? 8 : -16, -9, 7, 11); // horse neck & head
    ctx.fillStyle = isAnya ? '#f7d584' : '#7b2cbf'; // caparison saddle
    ctx.fillRect(-6, 1, 12, 8);

    // Rider
    if (isAnya) {
      // Elf Anya with emerald tunic, red collar, chestnut hair & velvet elf hat!
      ctx.fillStyle = '#1b543b';
      ctx.fillRect(-5, -14, 10, 14);
      ctx.fillStyle = '#c84238';
      ctx.fillRect(-6, -13, 12, 3);
      ctx.fillStyle = '#f2cfb8';
      ctx.fillRect(-3, -21, 7, 7);
      ctx.fillStyle = '#a05734';
      ctx.fillRect(-5, -21, 3, 9);
      ctx.fillStyle = '#194a34'; // Elf hat + golden bell
      ctx.fillRect(-5, -26, 10, 5);
      ctx.fillStyle = '#c84238';
      ctx.fillRect(-5, -23, 10, 2);
      ctx.fillStyle = '#ffd166';
      ctx.fillRect(-7, -23, 2, 2);
      // Banner flag behind Anya
      ctx.fillStyle = '#5c3c28';
      ctx.fillRect(-16, -34, 2, 40);
      ctx.fillStyle = '#1d7a4f';
      const wave = Math.round(Math.sin(tick * 0.08) * 2);
      ctx.fillRect(-14, -33, 12, 8 + (wave > 0 ? 1 : 0));
      ctx.fillStyle = '#ffd166';
      ctx.fillRect(-10, -31, 4, 4);
    } else {
      // Dark Lord of Deadlines
      ctx.fillStyle = '#241838';
      ctx.fillRect(-6, -15, 12, 15);
      ctx.fillStyle = '#181026';
      ctx.fillRect(-4, -22, 8, 7);
      ctx.fillStyle = '#ff4d6d'; // glowing eyes
      ctx.fillRect(-3, -19, 2, 2);
      ctx.fillRect(1, -19, 2, 2);
      // Dark Banner
      ctx.fillStyle = '#3b2c4d';
      ctx.fillRect(14, -34, 2, 40);
      ctx.fillStyle = '#6c1f4e';
      ctx.fillRect(2, -33, 12, 8);
      ctx.fillStyle = '#ff595e';
      ctx.fillRect(6, -31, 4, 4);
    }

    // Tiny name plate
    ctx.fillStyle = 'rgba(18, 12, 8, 0.78)';
    ctx.fillRect(-26, 22, 52, 11);
    ctx.strokeStyle = '#c89b3c';
    ctx.lineWidth = 1;
    ctx.strokeRect(-26, 22, 52, 11);
    ctx.fillStyle = '#f8e6b8';
    ctx.font = 'bold 8px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(isAnya ? 'АНЯ (ОПЛОТ)' : 'ТЁМНЫЙ ЛОРД', 0, 30);

    ctx.restore();
  }

  function drawSnowyHorizon() {
    // Winter sky
    const sky = ctx.createLinearGradient(0, 0, 0, 74);
    sky.addColorStop(0, '#9cb7d9');
    sky.addColorStop(1, '#d8e6f7');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, 76);

    // Distant snowy pine forest ridge (classic HoMM3 snow terrain backdrop!)
    ctx.fillStyle = '#6c85a6';
    ctx.fillRect(0, 44, W, 32);
    for (let x = 8; x < W; x += 22) {
      const h = 24 + ((x * 17) % 18);
      ctx.fillStyle = '#37506b';
      ctx.beginPath();
      ctx.moveTo(x, 66 - h);
      ctx.lineTo(x - 12, 68);
      ctx.lineTo(x + 12, 68);
      ctx.closePath();
      ctx.fill();
      // Snow cap on pines
      ctx.fillStyle = '#e8f1fc';
      ctx.beginPath();
      ctx.moveTo(x, 66 - h);
      ctx.lineTo(x - 7, 66 - h + 11);
      ctx.lineTo(x + 7, 66 - h + 11);
      ctx.closePath();
      ctx.fill();
    }

    // Main snowy battlefield floor
    const ground = ctx.createLinearGradient(0, 72, 0, H);
    ground.addColorStop(0, '#dde7f2');
    ground.addColorStop(0.5, '#e8eff7');
    ground.addColorStop(1, '#d5e2f0');
    ctx.fillStyle = ground;
    ctx.fillRect(0, 72, W, H - 72);

    // Subtle snow drifts & grassy winter tufts
    ctx.fillStyle = 'rgba(138, 162, 191, 0.25)';
    for (let i = 0; i < 36; i++) {
      const sx = (i * 97 + 23) % W;
      const sy = 86 + ((i * 53) % (H - 100));
      ctx.fillRect(sx, sy, 14 + (i % 10), 2);
    }

    // Hero Commanders in upper corners (HoMM3 signature!)
    drawHeroCommander(38, 42, true);
    drawHeroCommander(W - 38, 42, false);

    // First-Aid Coffee Tent in bottom-left corner & Siege Cart!
    ctx.save();
    ctx.translate(34, H - 46);
    ctx.fillStyle = 'rgba(20, 32, 54, 0.22)';
    ctx.beginPath();
    ctx.ellipse(0, 14, 22, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e8dec8';
    ctx.beginPath();
    ctx.moveTo(0, -24);
    ctx.lineTo(-18, 14);
    ctx.lineTo(18, 14);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#b83232';
    ctx.fillRect(-15, -2, 30, 4);
    ctx.fillStyle = '#4a2e20';
    ctx.fillRect(-5, 2, 10, 12);
    ctx.restore();
  }

  function drawObstacles() {
    // Frozen icy pond across (4,1), (5,1), (4,2) — straight out of the HoMM3 screenshot!
    const pPond = hexToPixel(4, 1);
    ctx.save();
    ctx.translate(pPond.x + 18, pPond.y + 18);
    ctx.fillStyle = '#5d84a6';
    ctx.beginPath();
    ctx.ellipse(0, 0, 56, 28, -0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#2d4d6b';
    ctx.beginPath();
    ctx.ellipse(0, 2, 48, 22, -0.1, 0, Math.PI * 2);
    ctx.fill();
    // Floating snow ice floes
    ctx.fillStyle = '#e8f1fc';
    ctx.beginPath();
    ctx.ellipse(-18, -4, 16, 6, 0.1, 0, Math.PI * 2);
    ctx.ellipse(16, 5, 18, 6, -0.1, 0, Math.PI * 2);
    ctx.ellipse(2, -10, 11, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Snow-covered stump at (7, 2)
    const pStump = hexToPixel(7, 2);
    ctx.save();
    ctx.translate(pStump.x, pStump.y);
    ctx.fillStyle = 'rgba(20, 32, 54, 0.25)';
    ctx.beginPath();
    ctx.ellipse(0, 12, 18, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#5c3c28';
    ctx.fillRect(-11, -6, 22, 18);
    ctx.fillRect(-16, 8, 32, 5);
    ctx.fillStyle = '#8c6244';
    ctx.fillRect(-9, -8, 18, 4);
    ctx.fillStyle = '#eef5ff';
    ctx.fillRect(-10, -9, 14, 3);
    ctx.restore();

    // Snowy rock at (6, 4)
    const pRock = hexToPixel(6, 4);
    ctx.save();
    ctx.translate(pRock.x, pRock.y);
    ctx.fillStyle = 'rgba(20, 32, 54, 0.25)';
    ctx.beginPath();
    ctx.ellipse(0, 12, 18, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#6c7a91';
    ctx.beginPath();
    ctx.ellipse(0, 2, 16, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#eef5ff';
    ctx.beginPath();
    ctx.ellipse(-2, -4, 12, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawUnitSprite(u, cx, cy, isCurrent) {
    ctx.save();
    ctx.translate(Math.round(cx), Math.round(cy));

    const bob = Math.round(Math.sin(tick * 0.1 + (u.team === 'ally' ? 0 : 2)) * 1.5);

    // Shadow on snow
    ctx.fillStyle = 'rgba(20, 32, 54, 0.28)';
    ctx.beginPath();
    ctx.ellipse(0, 14, 15, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Golden active ring under current unit!
    if (isCurrent) {
      ctx.strokeStyle = '#ffd166';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(0, 13, 19, 8, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Slowed icy aura
    if (u.slowed > 0) {
      ctx.strokeStyle = '#4cc9f0';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, 13, 17, 7, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.translate(0, bob);

    if (u.id === 'archers') {
      // Elf Archer Nikita (green cloak, sandy hair, drawn longbow!)
      ctx.fillStyle = '#1b5e3c';
      ctx.fillRect(-8, -8, 14, 18);
      ctx.fillStyle = '#2d8a5b';
      ctx.fillRect(-6, -6, 10, 14);
      ctx.fillStyle = '#f2cfb8';
      ctx.fillRect(-4, -17, 8, 9);
      ctx.fillStyle = '#c9a679'; // sandy hair
      ctx.fillRect(-5, -20, 10, 4);
      ctx.fillStyle = '#1e2436';
      ctx.fillRect(0, -14, 2, 2);
      // Wooden longbow & arrow
      ctx.strokeStyle = '#8c5a32';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(8, -4, 12, -Math.PI * 0.42, Math.PI * 0.42);
      ctx.stroke();
      ctx.fillStyle = '#ffd166';
      ctx.fillRect(4, -5, 13, 2);
    } else if (u.id === 'lions') {
      // Origami Paper Lion with crisp golden wings!
      ctx.fillStyle = '#f5e6c8';
      ctx.fillRect(-11, -8, 22, 16);
      ctx.fillStyle = '#e5b869'; // origami mane
      ctx.fillRect(4, -15, 12, 14);
      ctx.fillStyle = '#fff5e0';
      ctx.fillRect(6, -12, 8, 8);
      ctx.fillStyle = '#2b241d';
      ctx.fillRect(10, -10, 2, 2);
      // Paper wings flapping
      const flap = Math.round(Math.sin(tick * 0.2) * 3);
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(-4, -8);
      ctx.lineTo(-16, -22 + flap);
      ctx.lineTo(4, -14);
      ctx.closePath();
      ctx.fill();
    } else if (u.id === 'kids') {
      // Two little Elf Kids (Marta & Lev) side by side in emerald-red elf hats!
      // Marta (left)
      ctx.fillStyle = '#c84238';
      ctx.fillRect(-13, -4, 9, 14);
      ctx.fillStyle = '#f2cfb8';
      ctx.fillRect(-12, -11, 7, 7);
      ctx.fillStyle = '#1b5e3c';
      ctx.fillRect(-13, -16, 9, 5);
      ctx.fillStyle = '#ffd166';
      ctx.fillRect(-15, -14, 2, 2);
      // Lev (right)
      ctx.fillStyle = '#256b49';
      ctx.fillRect(2, -3, 9, 13);
      ctx.fillStyle = '#f2cfb8';
      ctx.fillRect(3, -10, 7, 7);
      ctx.fillStyle = '#c84238';
      ctx.fillRect(2, -15, 9, 5);
      ctx.fillStyle = '#ffd166';
      ctx.fillRect(11, -13, 2, 2);
    } else if (u.id === 'unicorn') {
      // Majestic White Snow Unicorn with golden horn!
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(-12, -5, 22, 12);
      ctx.fillRect(-11, 7, 4, 6);
      ctx.fillRect(5, 7, 4, 6);
      ctx.fillRect(6, -16, 8, 12);
      ctx.fillRect(10, -16, 7, 6);
      // Silver-blue mane
      ctx.fillStyle = '#a5d8ff';
      ctx.fillRect(2, -16, 5, 11);
      ctx.fillRect(-16, -3, 5, 9);
      // Golden spiral horn!
      ctx.strokeStyle = '#ffd166';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(14, -16);
      ctx.lineTo(22, -25);
      ctx.stroke();
    } else if (u.id === 'dragon') {
      // Bone Dragon of Deadlines (inspired directly by the HoMM3 screenshot!)
      const flap = Math.round(Math.sin(tick * 0.14) * 4);
      // Skeletal wings
      ctx.fillStyle = '#9ea69c';
      ctx.beginPath();
      ctx.moveTo(2, -10);
      ctx.lineTo(20, -28 + flap);
      ctx.lineTo(22, -6 + flap);
      ctx.closePath();
      ctx.fill();
      // Ribcage & spine
      ctx.fillStyle = '#d8dfd3';
      ctx.fillRect(-10, -8, 18, 16);
      ctx.fillStyle = '#384038';
      ctx.fillRect(-8, -4, 12, 2);
      ctx.fillRect(-8, 0, 12, 2);
      ctx.fillRect(-8, 4, 12, 2);
      // Dragon skull facing left
      ctx.fillStyle = '#e8efe3';
      ctx.fillRect(-20, -18, 13, 10);
      ctx.fillStyle = '#52ff9a'; // eerie green necropolis eyes!
      ctx.fillRect(-18, -15, 3, 2);
    } else if (u.id === 'liches') {
      // Lich of Sudden Edits (golden crown, purple robe, glowing staff!)
      ctx.fillStyle = '#3c1e5c';
      ctx.fillRect(-8, -10, 16, 22);
      ctx.fillStyle = '#d8dfd3';
      ctx.fillRect(-5, -19, 10, 9);
      ctx.fillStyle = '#ffd166'; // lich crown
      ctx.fillRect(-6, -22, 12, 3);
      ctx.fillStyle = '#ff4d6d';
      ctx.fillRect(-4, -16, 2, 2);
      ctx.fillRect(1, -16, 2, 2);
      // Magic staff
      ctx.fillStyle = '#5c3c28';
      ctx.fillRect(-12, -22, 2, 32);
      ctx.fillStyle = '#c77dff';
      ctx.beginPath();
      ctx.arc(-11, -24, 4, 0, Math.PI * 2);
      ctx.fill();
    } else if (u.id === 'ghosts') {
      // Burnout Wraith / Ghost
      ctx.fillStyle = 'rgba(130, 165, 225, 0.85)';
      ctx.beginPath();
      ctx.arc(0, -12, 9, Math.PI, 0);
      ctx.lineTo(10, 10);
      ctx.lineTo(4, 6);
      ctx.lineTo(0, 11);
      ctx.lineTo(-5, 6);
      ctx.lineTo(-10, 10);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#181026';
      ctx.fillRect(-5, -14, 3, 3);
      ctx.fillRect(1, -14, 3, 3);
    } else {
      // Stamp Goblins
      ctx.fillStyle = '#537a3b';
      ctx.fillRect(-8, -6, 16, 16);
      ctx.fillStyle = '#6da14c';
      ctx.fillRect(-6, -15, 12, 9);
      ctx.fillRect(-11, -13, 5, 3); // pointy ears
      ctx.fillRect(6, -13, 5, 3);
      ctx.fillStyle = '#ffd166';
      ctx.fillRect(-4, -12, 2, 2);
      ctx.fillRect(1, -12, 2, 2);
      ctx.fillStyle = '#b8b8c8'; // club/axe
      ctx.fillRect(-13, -10, 3, 14);
    }

    ctx.restore();

    // Classic HoMM3 Purple-and-Gold Stack Count Badge!
    const bx = Math.round(cx + (u.team === 'ally' ? 14 : -14));
    const by = Math.round(cy + 14);
    ctx.fillStyle = u.team === 'ally' ? '#4a1d7a' : '#7a1d32';
    ctx.fillRect(bx - 12, by - 7, 24, 13);
    ctx.strokeStyle = '#e5c158';
    ctx.lineWidth = 1;
    ctx.strokeRect(bx - 12, by - 7, 24, 13);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 9px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(String(u.count), bx, by + 3);
  }

  function render() {
    tick++;
    ctx.clearRect(0, 0, W, H);

    // 1. Winter terrain, forest horizon, hero commanders & tent
    drawSnowyHorizon();

    // 2. Obstacles on snow
    drawObstacles();

    // 3. Hex Grid Overlay (authentic olive-green HoMM3 hex lines!)
    const active = getActiveUnit();
    const isAllyTurn = active && active.team === 'ally' && !busy && !finished;
    const reachable = isAllyTurn && !activeSpell ? getReachableHexes(active) : [];

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const p = hexToPixel(c, r);
        const isReach = reachable.some((h) => h.c === c && h.r === r);
        const isHover = hoverHex && hoverHex.c === c && hoverHex.r === r;
        const occ = unitAt(c, r);

        drawHexPath(ctx, p.x, p.y, HEX_R - 0.6);

        if (isReach) {
          // Authentic HoMM3 shaded reachable hex overlay!
          ctx.fillStyle = isHover ? 'rgba(64, 145, 108, 0.36)' : 'rgba(30, 48, 66, 0.16)';
          ctx.fill();
        }

        // Spell target highlight
        if (activeSpell && occ) {
          if ((activeSpell === 'bolt' || activeSpell === 'slow') && occ.team === 'enemy') {
            ctx.fillStyle = isHover ? 'rgba(255, 89, 94, 0.42)' : 'rgba(255, 209, 102, 0.25)';
            ctx.fill();
          } else if (activeSpell === 'heal' && occ.team === 'ally') {
            ctx.fillStyle = isHover ? 'rgba(82, 232, 168, 0.42)' : 'rgba(82, 232, 168, 0.22)';
            ctx.fill();
          }
        }

        // Attackable enemy hex highlight on hover
        if (isHover && isAllyTurn && !activeSpell && occ && occ.team === 'enemy') {
          ctx.fillStyle = 'rgba(220, 47, 47, 0.34)';
          ctx.fill();
        }

        ctx.strokeStyle = isHover ? '#d9a441' : 'rgba(104, 134, 86, 0.55)';
        ctx.lineWidth = isHover ? 2 : 1;
        ctx.stroke();
      }
    }

    // 4. Units sorted top-to-bottom by row for clean overlap
    const sorted = [...units].filter((u) => u.count > 0).sort((a, b) => a.r - b.r);
    for (const u of sorted) {
      let cx, cy;
      if (moveAnim && moveAnim.unitId === u.id) {
        const k = moveAnim.t / moveAnim.dur;
        cx = moveAnim.x1 + (moveAnim.x2 - moveAnim.x1) * k;
        cy = moveAnim.y1 + (moveAnim.y2 - moveAnim.y1) * k - (moveAnim.flying ? Math.sin(k * Math.PI) * 26 : Math.sin(k * Math.PI) * 6);
      } else {
        const p = hexToPixel(u.c, u.r);
        cx = p.x;
        cy = p.y;
      }
      drawUnitSprite(u, cx, cy, active && active.id === u.id && !finished);
    }

    // 5. Move animation tick
    if (moveAnim) {
      moveAnim.t++;
      if (moveAnim.t >= moveAnim.dur) {
        const cb = moveAnim.onDone;
        moveAnim = null;
        cb();
      }
    }

    // 6. Ranged projectile animation (arrows & lich orbs!)
    if (projectile) {
      projectile.t++;
      const k = Math.min(1, projectile.t / projectile.dur);
      const px = projectile.x1 + (projectile.x2 - projectile.x1) * k;
      const py = projectile.y1 + (projectile.y2 - projectile.y1) * k - Math.sin(k * Math.PI) * 18;
      ctx.fillStyle = projectile.color;
      ctx.beginPath();
      ctx.arc(px, py, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();
      if (projectile.t >= projectile.dur) {
        const cb = projectile.onDone;
        projectile = null;
        cb();
      }
    }

    // 7. Lightning bolt FX
    if (lightningFx) {
      ctx.save();
      ctx.strokeStyle = '#fff3b0';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(lightningFx.x - 10, 0);
      ctx.lineTo(lightningFx.x + 8, lightningFx.y * 0.4);
      ctx.lineTo(lightningFx.x - 6, lightningFx.y * 0.72);
      ctx.lineTo(lightningFx.x, lightningFx.y);
      ctx.stroke();
      ctx.restore();
      lightningFx.life--;
      if (lightningFx.life <= 0) lightningFx = null;
    }

    // 8. Floating damage & kill numbers
    for (let i = floatTexts.length - 1; i >= 0; i--) {
      const f = floatTexts[i];
      f.y -= 0.55;
      f.life--;
      ctx.save();
      ctx.globalAlpha = Math.min(1, f.life / 18);
      ctx.font = 'bold 13px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#140c08';
      ctx.fillText(f.text, f.x + 1, f.y + 1);
      ctx.fillStyle = f.color;
      ctx.fillText(f.text, f.x, f.y);
      ctx.restore();
      if (f.life <= 0) floatTexts.splice(i, 1);
    }

    rafId = requestAnimationFrame(render);
  }

  initBattle();
  render();

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
  };
}
