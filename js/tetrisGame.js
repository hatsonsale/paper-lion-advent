// ============================================================================
// Day 24 Mini-game: «Сундук-генератор 2026 → 2027 · Тетрис»
// Full Guideline-style 8-bit Tetris with 7 custom-visualized personal figures,
// per-piece line-clear special powers, and 0%→100% holiday charge progression.
// ============================================================================

const COLS = 10;
const ROWS = 20;
const CELL = 24;
const TARGET_LINES = 10;
const BEST_KEY = 'paper_lion_tetris24_best';

const PIECES = {
  O: {
    id: 'O',
    name: 'Сильва',
    short: 'Сильва',
    power: 'Сгрызает 1 верхний блок',
    color: '#2d3340',
    accent: '#f8fafc',
    glow: 'rgba(248,250,252,0.4)',
    matrix: [
      [1, 1],
      [1, 1],
    ],
  },
  I: {
    id: 'I',
    name: 'Кисточка',
    short: 'Кисточка',
    power: 'Мазок краски +100',
    color: '#0d9488',
    accent: '#fb7185',
    glow: 'rgba(45,212,191,0.45)',
    matrix: [
      [0, 0, 0, 0],
      [1, 1, 1, 1],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ],
  },
  T: {
    id: 'T',
    name: 'Бумажный лев',
    short: 'Лев',
    power: '×2 очка за линию',
    color: '#d97706',
    accent: '#fde68a',
    glow: 'rgba(251,191,36,0.45)',
    matrix: [
      [0, 1, 0],
      [1, 1, 1],
      [0, 0, 0],
    ],
  },
  L: {
    id: 'L',
    name: 'Сапожок',
    short: 'Сапожок',
    power: 'Подарок +120',
    color: '#dc2626',
    accent: '#fef2f2',
    glow: 'rgba(248,113,113,0.45)',
    matrix: [
      [0, 0, 1],
      [1, 1, 1],
      [0, 0, 0],
    ],
  },
  J: {
    id: 'J',
    name: 'Пиво',
    short: 'Пиво',
    power: 'Замедляет время (6с)',
    color: '#f59e0b',
    accent: '#fef9c3',
    glow: 'rgba(251,191,36,0.45)',
    matrix: [
      [1, 0, 0],
      [1, 1, 1],
      [0, 0, 0],
    ],
  },
  S: {
    id: 'S',
    name: 'Гирлянда',
    short: 'Гирлянда',
    power: 'Волна огоньков +150',
    color: '#10b981',
    accent: '#fde047',
    glow: 'rgba(52,211,153,0.45)',
    matrix: [
      [0, 1, 1],
      [1, 1, 0],
      [0, 0, 0],
    ],
  },
  Z: {
    id: 'Z',
    name: 'Киноплёнка',
    short: 'Кино',
    power: 'Кадр года +120',
    color: '#334155',
    accent: '#38bdf8',
    glow: 'rgba(56,189,248,0.45)',
    matrix: [
      [1, 1, 0],
      [0, 1, 1],
      [0, 0, 0],
    ],
  },
};

const PIECE_KEYS = ['O', 'I', 'T', 'L', 'J', 'S', 'Z'];

// Playful mid-game distraction events (funny, lively, non-punishing!)
const DISTRACTION_EVENTS = [
  {
    id: 'silva_pet',
    icon: '🐾',
    title: 'Сильва лезет на ручки!',
    text: '«Гав! Бросай фигуры, почеши за ушком!»',
    btn: 'Погладить 🐾',
    reply: 'Сильва довольна и виляет белым хвостиком! +75',
    effect: 'hearts',
  },
  {
    id: 'shu_sale',
    icon: '🛍️',
    title: 'Пуш из SHU',
    text: '«СРОЧНО: Архивная распродажа -50%!!»',
    btn: 'Ничего не слышу 🙈',
    reply: 'Сила воли 100/10! Бюджет спасён! +75',
    effect: 'sparkles',
  },
  {
    id: 'nikita_movie',
    icon: '🎬',
    title: 'Сообщение от Никиты',
    text: '«Кстати, я вчера посмотрел тот фильм без тебя 👀»',
    btn: 'Возмутиться 😤',
    reply: '«Ладно-ладно, пересмотрим вместе!!» +75',
    effect: 'shake',
  },
  {
    id: 'already_told',
    icon: '💬',
    title: 'Никита пишет…',
    text: '«А я тебе уже рассказывал историю про…»',
    btn: 'Уже рассказывал! 🙄',
    reply: '«Да в смысле?! Ну ладно, молчу!» +75',
    effect: 'sparkles',
  },
  {
    id: 'coffee_boil',
    icon: '☕',
    title: 'Турка на плите!',
    text: '«Кажется, кофе сейчас убежит!»',
    btn: 'Убавить огонь ☕',
    reply: 'Успела! Идеальная пенка спасена! +75',
    effect: 'sparkles',
  },
  {
    id: 'snow_gust',
    icon: '❄️',
    title: 'Снежный порыв!',
    text: 'В сундук залетел декабрьский снежок…',
    btn: null,
    reply: null,
    effect: 'snow',
  },
  {
    id: 'lion_paws',
    icon: '🦁',
    title: 'Бумажный лев',
    text: '«Давай я покручу фигуру! Ой, у меня же лапки…»',
    btn: 'Сама справлюсь!',
    reply: '«Ладно, я тогда просто болею за тебя!» +75',
    effect: 'hearts',
  },
];

// ---- Minimal Retro Synth SFX ----
let sfxCtx = null;
function playTone(freq, dur = 0.06, type = 'square', vol = 0.06, slideTo = null) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!sfxCtx) sfxCtx = new AudioCtx();
    if (sfxCtx.state === 'suspended') sfxCtx.resume();
    const t = sfxCtx.currentTime;
    const osc = sfxCtx.createOscillator();
    const gain = sfxCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    gain.gain.setValueAtTime(vol, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(gain);
    gain.connect(sfxCtx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.01);
  } catch (_) {}
}

function sfxMove() { playTone(260, 0.025, 'triangle', 0.035); }
function sfxRotate() { playTone(440, 0.045, 'square', 0.04, 620); }
function sfxHold() { playTone(350, 0.05, 'triangle', 0.045, 520); }
function sfxDrop() { playTone(140, 0.075, 'triangle', 0.08, 70); }
function sfxPower() { playTone(660, 0.09, 'triangle', 0.055, 990); }
function sfxClear(count) {
  const notes = count >= 4 ? [523, 659, 784, 1046] : count === 3 ? [494, 659, 784] : count === 2 ? [440, 587] : [523, 659];
  notes.forEach((n, i) => setTimeout(() => playTone(n, 0.11, 'square', 0.055), i * 55));
}
function sfxWin() {
  [523, 659, 784, 1046, 784, 1046, 1318].forEach((n, i) => setTimeout(() => playTone(n, 0.14, 'triangle', 0.07), i * 85));
}
function sfxOver() {
  [330, 294, 247, 196].forEach((n, i) => setTimeout(() => playTone(n, 0.14, 'sawtooth', 0.05), i * 95));
}

// ---- Exact 12×12 Pixel-Art Cell Renderer (matching approved preview!) ----
function pxRect(ctx, u, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x * u, y * u, w * u, h * u);
}

function drawBevelBase(ctx, u, base, light, dark) {
  pxRect(ctx, u, 0, 0, 12, 12, base);
  pxRect(ctx, u, 0, 0, 12, 1, light);
  pxRect(ctx, u, 0, 0, 1, 12, light);
  pxRect(ctx, u, 0, 11, 12, 1, dark);
  pxRect(ctx, u, 11, 0, 1, 12, dark);
}

function drawCustomCell(ctx, px, py, s, cell, alpha = 1) {
  const { type, role = 0, rot = 0 } = cell;
  ctx.save();
  ctx.globalAlpha = alpha;
  const u = s / 12;

  if (type === 'I') {
    // Кисточка иллюстратора (вращается вместе с фигурой!)
    ctx.translate(px + s / 2, py + s / 2);
    ctx.rotate((rot * Math.PI) / 2);
    ctx.translate(-s / 2, -s / 2);

    if (role === 0) {
      drawBevelBase(ctx, u, '#241916', '#3d2b26', '#120c0a');
      pxRect(ctx, u, 7, 2, 5, 8, '#78350f');
      pxRect(ctx, u, 4, 3, 4, 6, '#e11d48');
      pxRect(ctx, u, 2, 4, 3, 4, '#fb7185');
      pxRect(ctx, u, 0, 5, 2, 2, '#fda4af');
      pxRect(ctx, u, 4, 4, 2, 1, '#fef08a');
    } else if (role === 1) {
      drawBevelBase(ctx, u, '#94a3b8', '#e2e8f0', '#475569');
      pxRect(ctx, u, 0, 2, 12, 8, '#cbd5e1');
      pxRect(ctx, u, 0, 3, 12, 2, '#f8fafc');
      pxRect(ctx, u, 0, 8, 12, 2, '#64748b');
      pxRect(ctx, u, 3, 2, 1, 8, '#475569');
      pxRect(ctx, u, 8, 2, 1, 8, '#475569');
    } else if (role === 2) {
      drawBevelBase(ctx, u, '#0f766e', '#2dd4bf', '#134e4a');
      pxRect(ctx, u, 0, 2, 12, 8, '#0d9488');
      pxRect(ctx, u, 0, 3, 12, 2, '#5eead4');
      pxRect(ctx, u, 0, 8, 12, 2, '#115e59');
      pxRect(ctx, u, 5, 2, 2, 8, '#fbbf24');
    } else {
      drawBevelBase(ctx, u, '#0f766e', '#2dd4bf', '#134e4a');
      pxRect(ctx, u, 0, 3, 9, 6, '#0d9488');
      pxRect(ctx, u, 0, 4, 8, 2, '#5eead4');
      pxRect(ctx, u, 8, 4, 3, 4, '#fbbf24');
      pxRect(ctx, u, 9, 5, 2, 2, '#fef08a');
    }
  } else if (type === 'O') {
    // Сильва — чёрно-тигровая корги-кардиган с белой полосой и белыми лапками!
    ctx.translate(px, py);
    drawBevelBase(ctx, u, '#1c1f26', '#333845', '#0d0f14');
    if (role === 0) {
      pxRect(ctx, u, 1, 1, 5, 5, '#12141a');
      pxRect(ctx, u, 2, 2, 3, 3, '#4f3c30');
      pxRect(ctx, u, 1, 7, 4, 4, '#5e4028');
      pxRect(ctx, u, 2, 8, 2, 2, '#7d5636');
      pxRect(ctx, u, 10, 1, 2, 11, '#f8fafc');
      pxRect(ctx, u, 9, 7, 1, 5, '#f8fafc');
      pxRect(ctx, u, 5, 6, 3, 3, '#111827');
      pxRect(ctx, u, 5, 7, 2, 2, '#854d0e');
      pxRect(ctx, u, 6, 6, 1, 1, '#ffffff');
    } else if (role === 1) {
      pxRect(ctx, u, 6, 1, 5, 5, '#12141a');
      pxRect(ctx, u, 7, 2, 3, 3, '#4f3c30');
      pxRect(ctx, u, 7, 7, 4, 4, '#5e4028');
      pxRect(ctx, u, 8, 8, 2, 2, '#7d5636');
      pxRect(ctx, u, 0, 1, 2, 11, '#f8fafc');
      pxRect(ctx, u, 2, 7, 1, 5, '#f8fafc');
      pxRect(ctx, u, 4, 6, 3, 3, '#111827');
      pxRect(ctx, u, 5, 7, 2, 2, '#854d0e');
      pxRect(ctx, u, 5, 6, 1, 1, '#ffffff');
    } else if (role === 2) {
      pxRect(ctx, u, 1, 1, 4, 4, '#5e4028');
      pxRect(ctx, u, 5, 0, 7, 9, '#f8fafc');
      pxRect(ctx, u, 4, 2, 1, 6, '#e2e8f0');
      pxRect(ctx, u, 7, 1, 1, 1, '#cbd5e1');
      pxRect(ctx, u, 9, 2, 3, 3, '#0f172a');
      pxRect(ctx, u, 10, 2, 1, 1, '#64748b');
      pxRect(ctx, u, 9, 6, 3, 1, '#475569');
      pxRect(ctx, u, 6, 8, 6, 1, '#64748b');
      pxRect(ctx, u, 2, 9, 4, 2, '#f8fafc');
    } else {
      pxRect(ctx, u, 7, 1, 4, 4, '#5e4028');
      pxRect(ctx, u, 0, 0, 7, 9, '#f8fafc');
      pxRect(ctx, u, 7, 2, 1, 6, '#e2e8f0');
      pxRect(ctx, u, 4, 1, 1, 1, '#cbd5e1');
      pxRect(ctx, u, 0, 2, 3, 3, '#0f172a');
      pxRect(ctx, u, 0, 6, 3, 1, '#475569');
      pxRect(ctx, u, 0, 8, 6, 1, '#64748b');
      pxRect(ctx, u, 6, 9, 4, 2, '#f8fafc');
    }
  } else if (type === 'T') {
    // Бумажный лев (@paper_lion)
    ctx.translate(px, py);
    drawBevelBase(ctx, u, '#d97706', '#fbbf24', '#92400e');
    if (role === 0) {
      pxRect(ctx, u, 2, 2, 3, 3, '#f59e0b');
      pxRect(ctx, u, 7, 2, 3, 3, '#f59e0b');
      pxRect(ctx, u, 3, 3, 1, 1, '#fef3c7');
      pxRect(ctx, u, 8, 3, 1, 1, '#fef3c7');
      pxRect(ctx, u, 5, 4, 2, 6, '#fde68a');
    } else if (role === 2) {
      pxRect(ctx, u, 2, 1, 8, 9, '#fef3c7');
      pxRect(ctx, u, 3, 4, 2, 2, '#18181b');
      pxRect(ctx, u, 7, 4, 2, 2, '#18181b');
      pxRect(ctx, u, 5, 6, 2, 2, '#c2410c');
      pxRect(ctx, u, 2, 6, 1, 1, '#fca5a5');
      pxRect(ctx, u, 9, 6, 1, 1, '#fca5a5');
    } else {
      pxRect(ctx, u, 2, 2, 8, 8, '#f59e0b');
      pxRect(ctx, u, 3, 3, 6, 3, '#fcd34d');
      pxRect(ctx, u, 3, 7, 6, 2, '#b45309');
      pxRect(ctx, u, 4, 9, 4, 2, '#fef3c7');
    }
  } else if (type === 'L') {
    // Новогодний сапожок
    ctx.translate(px, py);
    drawBevelBase(ctx, u, '#dc2626', '#f87171', '#991b1b');
    if (role === 0) {
      pxRect(ctx, u, 0, 1, 12, 6, '#f8fafc');
      pxRect(ctx, u, 1, 0, 10, 1, '#ffffff');
      pxRect(ctx, u, 0, 6, 12, 1, '#cbd5e1');
      pxRect(ctx, u, 9, 0, 2, 2, '#fbbf24');
      pxRect(ctx, u, 1, 9, 10, 1, '#fde047');
    } else if (role === 1) {
      pxRect(ctx, u, 1, 2, 6, 8, '#f8fafc');
      pxRect(ctx, u, 2, 1, 4, 10, '#f8fafc');
      pxRect(ctx, u, 1, 3, 2, 6, '#e2e8f0');
      pxRect(ctx, u, 8, 2, 1, 8, '#fde047');
    } else if (role === 2) {
      pxRect(ctx, u, 5, 2, 2, 8, '#fef2f2');
      pxRect(ctx, u, 2, 5, 8, 2, '#fef2f2');
      pxRect(ctx, u, 3, 3, 2, 2, '#fde047');
      pxRect(ctx, u, 7, 7, 2, 2, '#fde047');
      pxRect(ctx, u, 7, 3, 2, 2, '#fde047');
      pxRect(ctx, u, 3, 7, 2, 2, '#fde047');
    } else {
      pxRect(ctx, u, 5, 5, 6, 6, '#f8fafc');
      pxRect(ctx, u, 6, 4, 5, 7, '#f8fafc');
      pxRect(ctx, u, 7, 7, 4, 4, '#e2e8f0');
      pxRect(ctx, u, 2, 2, 2, 2, '#fde047');
    }
  } else if (type === 'J') {
    // Кружка пива с пеной
    ctx.translate(px, py);
    if (role === 0) {
      drawBevelBase(ctx, u, '#fef9c3', '#ffffff', '#cbd5e1');
      pxRect(ctx, u, 1, 1, 10, 9, '#ffffff');
      pxRect(ctx, u, 2, 0, 8, 2, '#f8fafc');
      pxRect(ctx, u, 3, 3, 2, 2, '#e2e8f0');
      pxRect(ctx, u, 7, 4, 2, 2, '#e2e8f0');
      pxRect(ctx, u, 1, 10, 10, 2, '#f59e0b');
    } else if (role === 3) {
      drawBevelBase(ctx, u, '#1e293b', '#475569', '#0f172a');
      pxRect(ctx, u, 0, 2, 9, 8, '#cbd5e1');
      pxRect(ctx, u, 0, 3, 8, 2, '#f8fafc');
      pxRect(ctx, u, 1, 4, 5, 4, '#0d1322');
      pxRect(ctx, u, 0, 1, 2, 10, '#f59e0b');
    } else {
      drawBevelBase(ctx, u, '#d97706', '#fbbf24', '#92400e');
      pxRect(ctx, u, 1, 1, 10, 10, '#f59e0b');
      pxRect(ctx, u, 2, 1, 2, 10, '#fcd34d');
      pxRect(ctx, u, 1, 1, 10, 2, '#fef3c7');
      pxRect(ctx, u, 6, 4, 2, 2, '#fef9c3');
      pxRect(ctx, u, 8, 7, 1, 1, '#ffffff');
      pxRect(ctx, u, 4, 8, 2, 1, '#fef9c3');
    }
  } else if (type === 'S') {
    // Новогодняя гирлянда
    ctx.translate(px, py);
    const bulbs = [
      ['#fbbf24', '#fef08a', '#78350f'],
      ['#fb7185', '#ffe4e6', '#881337'],
      ['#34d399', '#d1fae5', '#065f46'],
      ['#38bdf8', '#e0f2fe', '#075985'],
    ];
    const [glow, core, halo] = bulbs[role % 4];
    drawBevelBase(ctx, u, '#142922', '#264d40', '#0a1612');
    pxRect(ctx, u, 0, 2, 12, 1, '#475569');
    pxRect(ctx, u, 5, 2, 2, 2, '#94a3b8');
    pxRect(ctx, u, 2, 4, 8, 6, halo);
    pxRect(ctx, u, 3, 4, 6, 6, glow);
    pxRect(ctx, u, 4, 5, 4, 4, core);
    pxRect(ctx, u, 1, 6, 1, 1, core);
    pxRect(ctx, u, 10, 6, 1, 1, core);
    pxRect(ctx, u, 5, 10, 2, 1, glow);
  } else if (type === 'Z') {
    // Киноплёнка
    ctx.translate(px, py);
    drawBevelBase(ctx, u, '#1e293b', '#475569', '#090d16');
    for (const sx of [1, 5, 9]) {
      pxRect(ctx, u, sx, 1, 2, 2, '#e2e8f0');
      pxRect(ctx, u, sx, 9, 2, 2, '#e2e8f0');
    }
    pxRect(ctx, u, 1, 4, 10, 4, role === 0 || role === 3 ? '#38bdf8' : '#f59e0b');
    pxRect(ctx, u, 2, 5, 8, 2, '#0f172a');
    pxRect(ctx, u, 5, 5, 2, 2, '#fde047');
  }

  ctx.restore();
}

function buildPieceMatrix(type) {
  const base = PIECES[type].matrix;
  let idx = 0;
  return base.map((row) =>
    row.map((val) => (val ? { type, role: idx++, rot: 0 } : null))
  );
}

function rotateMatrix(mat, dir = 1) {
  const N = mat.length;
  const res = Array.from({ length: N }, () => Array(N).fill(null));
  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      const cell = mat[r][c];
      const next = cell ? { ...cell, rot: (cell.rot + (dir > 0 ? 1 : 3)) % 4 } : null;
      if (dir > 0) res[c][N - 1 - r] = next;
      else res[N - 1 - c][r] = next;
    }
  }
  return res;
}

const JLSTZ_KICKS = {
  '0>1': [[0, 0], [-1, 0], [-1, -1], [0, 2], [-1, 2]],
  '1>0': [[0, 0], [1, 0], [1, 1], [0, -2], [1, -2]],
  '1>2': [[0, 0], [1, 0], [1, 1], [0, -2], [1, -2]],
  '2>1': [[0, 0], [-1, 0], [-1, -1], [0, 2], [-1, 2]],
  '2>3': [[0, 0], [1, 0], [1, -1], [0, 2], [1, 2]],
  '3>2': [[0, 0], [-1, 0], [-1, 1], [0, -2], [-1, -2]],
  '3>0': [[0, 0], [-1, 0], [-1, 1], [0, -2], [-1, -2]],
  '0>3': [[0, 0], [1, 0], [1, -1], [0, 2], [1, 2]],
};
const I_KICKS = {
  '0>1': [[0, 0], [-2, 0], [1, 0], [-2, 1], [1, -2]],
  '1>0': [[0, 0], [2, 0], [-1, 0], [2, -1], [-1, 2]],
  '1>2': [[0, 0], [-1, 0], [2, 0], [-1, -2], [2, 1]],
  '2>1': [[0, 0], [1, 0], [-2, 0], [1, 2], [-2, -1]],
  '2>3': [[0, 0], [2, 0], [-1, 0], [2, -1], [-1, 2]],
  '3>2': [[0, 0], [-2, 0], [1, 0], [-2, 1], [1, -2]],
  '3>0': [[0, 0], [1, 0], [-2, 0], [1, 2], [-2, -1]],
  '0>3': [[0, 0], [-1, 0], [2, 0], [-1, -2], [2, 1]],
};

function renderPreviewCanvas(canvas, type) {
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (!type) return;
  const mat = buildPieceMatrix(type);
  let minR = 99, maxR = -1, minC = 99, maxC = -1;
  for (let r = 0; r < mat.length; r++) {
    for (let c = 0; c < mat[r].length; c++) {
      if (mat[r][c]) {
        if (r < minR) minR = r;
        if (r > maxR) maxR = r;
        if (c < minC) minC = c;
        if (c > maxC) maxC = c;
      }
    }
  }
  const bw = maxC - minC + 1;
  const bh = maxR - minR + 1;
  const cellSize = Math.min(Math.floor((canvas.width - 8) / bw), Math.floor((canvas.height - 8) / bh), 20);
  const ox = Math.floor((canvas.width - bw * cellSize) / 2);
  const oy = Math.floor((canvas.height - bh * cellSize) / 2);
  for (let r = minR; r <= maxR; r++) {
    for (let c = minC; c <= maxC; c++) {
      if (mat[r][c]) {
        drawCustomCell(ctx, ox + (c - minC) * cellSize, oy + (r - minR) * cellSize, cellSize, mat[r][c], 1);
      }
    }
  }
}

export function mountTetrisGame(container, onComplete) {
  container.innerHTML = '';

  const root = document.createElement('div');
  root.className = 'tetris24-wrap';

  root.innerHTML = `
    <div class="t24-charge-header" id="t24-charge-header">
      <div class="t24-charge-meta">
        <span class="t24-charge-title">⚡ СУНДУК-ГЕНЕРАТОР «2026 → 2027»</span>
        <span class="t24-charge-pct" id="t24-charge-pct">0%</span>
      </div>
      <div class="t24-charge-bar">
        <div class="t24-charge-fill" id="t24-charge-fill"></div>
      </div>
      <div class="t24-power-toast" id="t24-power-toast">Укладывай любимые вещи — каждая фигура даёт свой эффект при закрытии линии!</div>
    </div>

    <div class="tetris24-main">
      <!-- Left column: Hold + Visual Legend with powers -->
      <div class="tetris24-side tetris24-left">
        <div class="t24-panel t24-hold-box" id="t24-hold-btn" title="Отложить фигуру (C / Shift)">
          <div class="t24-panel-title">ЗАПАС (C)</div>
          <canvas id="t24-hold-cv" width="84" height="52"></canvas>
          <div class="t24-piece-label" id="t24-hold-name">—</div>
        </div>

        <div class="t24-panel t24-legend">
          <div class="t24-panel-title">ВЕЩИ И ЭФФЕКТЫ</div>
          <div class="t24-legend-list" id="t24-legend-list"></div>
        </div>
      </div>

      <!-- Center: Playfield Canvas -->
      <div class="tetris24-board-frame" id="t24-board-frame">
        <canvas id="t24-board" width="${COLS * CELL}" height="${ROWS * CELL}"></canvas>
        <div class="t24-slow-pill hidden" id="t24-slow-pill">🍺 Замедление: <span id="t24-slow-sec">6</span>с</div>
        <div class="t24-distract hidden" id="t24-distract"></div>
        <div class="t24-overlay hidden" id="t24-overlay">
          <div class="t24-overlay-card" id="t24-overlay-card"></div>
        </div>
      </div>

      <!-- Right column: Next + Stats + Controls -->
      <div class="tetris24-side tetris24-right">
        <div class="t24-panel">
          <div class="t24-panel-title">ДАЛЬШЕ</div>
          <canvas id="t24-next0-cv" width="84" height="52"></canvas>
          <div class="t24-piece-label" id="t24-next0-name">—</div>
          <div class="t24-next-divider"></div>
          <canvas id="t24-next1-cv" width="84" height="42"></canvas>
          <div class="t24-piece-label muted" id="t24-next1-name">—</div>
        </div>

        <div class="t24-panel t24-stats">
          <div class="t24-stat-row">
            <span>РЯДЫ</span>
            <strong id="t24-lines">0 / ${TARGET_LINES}</strong>
          </div>
          <div class="t24-stat-row">
            <span>СЧЁТ</span>
            <strong id="t24-score">0</strong>
          </div>
          <div class="t24-stat-row">
            <span>УРОВЕНЬ</span>
            <strong id="t24-level">1</strong>
          </div>
          <div class="t24-stat-row">
            <span>РЕКОРД</span>
            <strong id="t24-best">0</strong>
          </div>
        </div>

        <div class="t24-controls-help">
          <span>← →</span> ход · <span>↑</span> крутить<br/>
          <span>↓</span> вниз · <span>Space</span> сброс<br/>
          <span>C</span> запас · <span>P</span> пауза
        </div>
      </div>
    </div>

    <!-- Tactile arcade buttons for mouse / mobile -->
    <div class="tetris24-pad">
      <button type="button" class="t24-btn" data-act="left">◀</button>
      <button type="button" class="t24-btn" data-act="rotate">↻ Крутить</button>
      <button type="button" class="t24-btn" data-act="right">▶</button>
      <button type="button" class="t24-btn" data-act="down">▼</button>
      <button type="button" class="t24-btn t24-btn-accent" data-act="drop">⤓ Сброс</button>
      <button type="button" class="t24-btn" data-act="hold">⇄ Запас</button>
    </div>
  `;

  container.appendChild(root);

  const boardCv = root.querySelector('#t24-board');
  const ctx = boardCv.getContext('2d');
  const boardFrameEl = root.querySelector('#t24-board-frame');
  const holdCv = root.querySelector('#t24-hold-cv');
  const next0Cv = root.querySelector('#t24-next0-cv');
  const next1Cv = root.querySelector('#t24-next1-cv');
  const holdNameEl = root.querySelector('#t24-hold-name');
  const next0NameEl = root.querySelector('#t24-next0-name');
  const next1NameEl = root.querySelector('#t24-next1-name');
  const linesEl = root.querySelector('#t24-lines');
  const chargePctEl = root.querySelector('#t24-charge-pct');
  const chargeFillEl = root.querySelector('#t24-charge-fill');
  const powerToastEl = root.querySelector('#t24-power-toast');
  const slowPillEl = root.querySelector('#t24-slow-pill');
  const slowSecEl = root.querySelector('#t24-slow-sec');
  const distractEl = root.querySelector('#t24-distract');
  const scoreEl = root.querySelector('#t24-score');
  const levelEl = root.querySelector('#t24-level');
  const bestEl = root.querySelector('#t24-best');
  const overlayEl = root.querySelector('#t24-overlay');
  const overlayCardEl = root.querySelector('#t24-overlay-card');
  const legendListEl = root.querySelector('#t24-legend-list');

  const legendRows = {};
  for (const key of PIECE_KEYS) {
    const p = PIECES[key];
    const row = document.createElement('div');
    row.className = 't24-legend-item';
    row.title = `${p.name}: ${p.power}`;
    const cv = document.createElement('canvas');
    cv.width = 42;
    cv.height = 24;
    renderPreviewCanvas(cv, key);
    const info = document.createElement('div');
    info.className = 't24-legend-text';
    info.innerHTML = `<strong>${p.name}</strong><small>${p.power}</small>`;
    row.append(cv, info);
    legendListEl.appendChild(row);
    legendRows[key] = row;
  }

  // ---- Game State ----
  let board = [];
  let bag = [];
  let queue = [];
  let current = null;
  let holdType = null;
  let holdUsed = false;
  let score = 0;
  let lines = 0;
  let level = 1;
  let combo = -1;
  let bestScore = Number(localStorage.getItem(BEST_KEY) || 0);
  let wonOnce = false;
  let endlessMode = false;
  let paused = false;
  let gameOver = false;
  let destroyed = false;

  // Timing & special effects
  let dropAcc = 0;
  let lockTimer = 0;
  let lockMoves = 0;
  let clearFlashTimer = 0;
  let clearingRows = [];
  let shakeTimer = 0;
  let slowTimer = 0;         // Beer power: 6s slow-motion!
  let garlandWaveTimer = 0;  // Garland power: colorful light wave!
  let snowGustTimer = 0;     // Snow distraction visual flurry
  let snowFlakes = [];
  let nextEventTimer = 11.5; // First distraction after ~11.5s
  let activeEventTimer = 0;
  let eventPool = [];
  let particles = [];
  let floatingTexts = [];

  const keysHeld = { left: false, right: false, down: false };
  let dasDir = 0;
  let dasTimer = 0;
  let arrTimer = 0;

  bestEl.textContent = String(bestScore);

  function showPowerToast(msg) {
    powerToastEl.textContent = msg;
    powerToastEl.classList.remove('pop');
    void powerToastEl.offsetWidth;
    powerToastEl.classList.add('pop');
  }

  function hideDistraction() {
    activeEventTimer = 0;
    distractEl.classList.add('hidden');
    distractEl.innerHTML = '';
  }

  function triggerDistraction() {
    if (eventPool.length === 0) {
      eventPool = [...DISTRACTION_EVENTS];
      for (let i = eventPool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [eventPool[i], eventPool[j]] = [eventPool[j], eventPool[i]];
      }
    }
    const ev = eventPool.shift();
    activeEventTimer = 5.4;

    if (ev.effect === 'shake') {
      shakeTimer = 0.14;
      playTone(220, 0.08, 'sawtooth', 0.04, 180);
    } else if (ev.effect === 'snow') {
      snowGustTimer = 4.2;
      snowFlakes = Array.from({ length: 28 }, () => ({
        x: Math.random() * boardCv.width,
        y: Math.random() * boardCv.height * 0.4 - 40,
        vx: 14 + Math.random() * 26,
        vy: 42 + Math.random() * 48,
        size: 2 + Math.floor(Math.random() * 3),
      }));
      playTone(740, 0.07, 'triangle', 0.035, 880);
    } else {
      playTone(580, 0.05, 'triangle', 0.04, 760);
    }

    distractEl.innerHTML = `
      <div class="t24-dist-head"><span>${ev.icon}</span><strong>${ev.title}</strong></div>
      <div class="t24-dist-body">${ev.text}</div>
      ${ev.btn ? `<button type="button" class="t24-dist-btn">${ev.btn}</button>` : ''}
    `;
    const btn = distractEl.querySelector('.t24-dist-btn');
    if (btn) {
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        score += 75;
        if (score > bestScore) {
          bestScore = score;
          try { localStorage.setItem(BEST_KEY, String(bestScore)); } catch (_) {}
        }
        sfxPower();
        addParticles(boardCv.width / 2, 72, ev.effect === 'hearts' ? '#fb7185' : '#fde047', 12);
        addFloatingText('+75!', boardCv.width / 2, 85, '#34d399');
        if (ev.reply) showPowerToast(ev.reply);
        hideDistraction();
        updateUI();
      });
    }
    distractEl.classList.remove('hidden');
  }

  function refillBag() {
    const b = [...PIECE_KEYS];
    for (let i = b.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [b[i], b[j]] = [b[j], b[i]];
    }
    bag.push(...b);
  }

  function nextFromBag() {
    if (bag.length < 4) refillBag();
    return bag.shift();
  }

  function resetBoard() {
    board = Array.from({ length: ROWS }, () => Array(COLS).fill(null));
    bag = [];
    queue = [nextFromBag(), nextFromBag(), nextFromBag()];
    holdType = null;
    holdUsed = false;
    score = 0;
    lines = 0;
    level = 1;
    combo = -1;
    paused = false;
    gameOver = false;
    clearingRows = [];
    clearFlashTimer = 0;
    slowTimer = 0;
    garlandWaveTimer = 0;
    snowGustTimer = 0;
    snowFlakes = [];
    nextEventTimer = 11.5;
    eventPool = [];
    hideDistraction();
    particles = [];
    floatingTexts = [];
    dropAcc = 0;
    lockTimer = 0;
    lockMoves = 0;
    slowPillEl.classList.add('hidden');
    boardFrameEl.classList.remove('slow-active');
    overlayEl.classList.add('hidden');
    showPowerToast('Укладывай любимые вещи — каждая фигура даёт свой эффект при закрытии линии!');
    spawnNext();
    updateUI();
  }

  function collides(mat, px, py) {
    for (let r = 0; r < mat.length; r++) {
      for (let c = 0; c < mat[r].length; c++) {
        if (!mat[r][c]) continue;
        const x = px + c;
        const y = py + r;
        if (x < 0 || x >= COLS || y >= ROWS) return true;
        if (y >= 0 && board[y][x]) return true;
      }
    }
    return false;
  }

  function highlightActiveLegend(type) {
    for (const k of PIECE_KEYS) {
      legendRows[k].classList.toggle('active', k === type);
    }
  }

  function spawnPiece(type) {
    const mat = buildPieceMatrix(type);
    const px = Math.floor((COLS - mat[0].length) / 2);
    const py = type === 'I' ? -1 : 0;
    current = { type, mat, x: px, y: py, rot: 0 };
    holdUsed = false;
    lockTimer = 0;
    lockMoves = 0;
    dropAcc = 0;
    highlightActiveLegend(type);
    if (collides(mat, px, py)) {
      gameOver = true;
      sfxOver();
      showOverlay(
        'Сундук переполнился!',
        `Заряд праздника: <strong>${Math.min(100, Math.round((lines / TARGET_LINES) * 100))}%</strong> · Счёт: <strong>${score}</strong><br/>Ничего страшного — давай уложим вещи ещё раз!`,
        [{ label: '↻ Уложить снова', primary: true, action: () => resetBoard() }]
      );
    }
  }

  function spawnNext() {
    const type = queue.shift();
    queue.push(nextFromBag());
    spawnPiece(type);
    updateUI();
  }

  function getGhostY() {
    if (!current) return 0;
    let gy = current.y;
    while (!collides(current.mat, current.x, gy + 1)) gy++;
    return gy;
  }

  function isOnGround() {
    return current && collides(current.mat, current.x, current.y + 1);
  }

  function moveHoriz(dx) {
    if (!current || paused || gameOver || clearingRows.length) return false;
    if (!collides(current.mat, current.x + dx, current.y)) {
      current.x += dx;
      sfxMove();
      if (isOnGround() && lockMoves < 8) {
        lockTimer = 0;
        lockMoves++;
      }
      return true;
    }
    return false;
  }

  function rotate(dir = 1) {
    if (!current || paused || gameOver || clearingRows.length) return;
    if (current.type === 'O') return;
    const oldRot = current.rot;
    const newRot = (oldRot + (dir > 0 ? 1 : 3)) % 4;
    const rotated = rotateMatrix(current.mat, dir);
    const key = `${oldRot}>${newRot}`;
    const kicks = current.type === 'I' ? I_KICKS[key] : JLSTZ_KICKS[key];
    for (const [kx, ky] of kicks) {
      if (!collides(rotated, current.x + kx, current.y + ky)) {
        current.mat = rotated;
        current.x += kx;
        current.y += ky;
        current.rot = newRot;
        sfxRotate();
        if (isOnGround() && lockMoves < 8) {
          lockTimer = 0;
          lockMoves++;
        }
        return;
      }
    }
  }

  function holdPiece() {
    if (!current || holdUsed || paused || gameOver || clearingRows.length) return;
    const prev = holdType;
    holdType = current.type;
    sfxHold();
    if (prev) spawnPiece(prev);
    else spawnNext();
    holdUsed = true;
    updateUI();
  }

  function addParticles(x, y, color, count = 10) {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 28 + Math.random() * 90;
      particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 40,
        color,
        life: 0.45 + Math.random() * 0.4,
        maxLife: 0.85,
        size: 2 + Math.floor(Math.random() * 3),
      });
    }
  }

  function addFloatingText(text, x, y, color = '#fde047') {
    floatingTexts.push({ text, x, y, color, life: 1.1, maxLife: 1.1 });
  }

  function hardDrop() {
    if (!current || paused || gameOver || clearingRows.length) return;
    const gy = getGhostY();
    const dist = gy - current.y;
    score += dist * 2;
    current.y = gy;
    shakeTimer = 0.09;
    sfxDrop();
    const p = PIECES[current.type];
    addParticles((current.x + 1.5) * CELL, (current.y + 1.5) * CELL, p.accent, 8);
    lockCurrent();
  }

  function softDrop() {
    if (!current || paused || gameOver || clearingRows.length) return false;
    if (!collides(current.mat, current.x, current.y + 1)) {
      current.y += 1;
      score += 1;
      dropAcc = 0;
      updateUI();
      return true;
    }
    return false;
  }

  // Silva power: playfully chomps 1 highest leftover block in the stack!
  function triggerSilvaChomp() {
    for (let r = 0; r < ROWS; r++) {
      const filledCols = [];
      for (let c = 0; c < COLS; c++) {
        if (board[r][c]) filledCols.push(c);
      }
      if (filledCols.length > 0) {
        const pick = filledCols[Math.floor(Math.random() * filledCols.length)];
        board[r][pick] = null;
        addParticles(pick * CELL + CELL / 2, r * CELL + CELL / 2, '#f8fafc', 12);
        return true;
      }
    }
    return false;
  }

  function lockCurrent() {
    if (!current) return;
    for (let r = 0; r < current.mat.length; r++) {
      for (let c = 0; c < current.mat[r].length; c++) {
        const cell = current.mat[r][c];
        if (!cell) continue;
        const bx = current.x + c;
        const by = current.y + r;
        if (by >= 0 && by < ROWS && bx >= 0 && bx < COLS) {
          board[by][bx] = cell;
        }
      }
    }
    current = null;

    const full = [];
    for (let r = 0; r < ROWS; r++) {
      if (board[r].every((c) => c !== null)) full.push(r);
    }

    if (full.length > 0) {
      clearingRows = full;
      clearFlashTimer = 0.24;
      sfxClear(full.length);
      for (const r of full) {
        for (let c = 0; c < COLS; c++) {
          const cell = board[r][c];
          if (cell) {
            addParticles(c * CELL + CELL / 2, r * CELL + CELL / 2, PIECES[cell.type].accent, 4);
          }
        }
      }
    } else {
      combo = -1;
      spawnNext();
    }
    updateUI();
  }

  function finishLineClear() {
    const count = clearingRows.length;
    clearingRows.sort((a, b) => a - b);

    // Collect which piece types participated in the cleared lines!
    const clearedTypes = new Set();
    for (const r of clearingRows) {
      for (let c = 0; c < COLS; c++) {
        if (board[r][c]) clearedTypes.add(board[r][c].type);
      }
    }

    for (const r of clearingRows) {
      board.splice(r, 1);
      board.unshift(Array(COLS).fill(null));
    }
    clearingRows = [];

    combo++;
    let basePts = [0, 100, 300, 500, 800][count] || 800;
    const comboBonus = combo > 0 ? combo * 50 * level : 0;
    let gained = basePts * level + comboBonus;

    // Trigger special piece effects!
    const notes = [];
    if (clearedTypes.has('T')) {
      gained *= 2;
      notes.push('🦁 Лев ×2 очка!');
    }
    if (clearedTypes.has('O')) {
      if (triggerSilvaChomp()) {
        notes.push('🐾 Сильва сгрызла лишний блок!');
      } else {
        gained += 100;
        notes.push('🐾 Сильва: «Гав!» +100');
      }
    }
    if (clearedTypes.has('J')) {
      slowTimer = 6.0;
      slowPillEl.classList.remove('hidden');
      boardFrameEl.classList.add('slow-active');
      notes.push('🍺 Пиво: время замедлено (6с)!');
    }
    if (clearedTypes.has('S')) {
      gained += 150;
      garlandWaveTimer = 0.85;
      notes.push('✨ Гирлянда +150!');
    }
    if (clearedTypes.has('I')) {
      gained += 100;
      const rainbow = ['#fb7185', '#fbbf24', '#34d399', '#38bdf8', '#c084fc'];
      rainbow.forEach((col, i) => addParticles(35 + i * 42, ROWS * CELL * 0.55, col, 6));
      notes.push('🎨 Кисточка +100!');
    }
    if (clearedTypes.has('L')) {
      gained += 120;
      notes.push('🧦 Сапожок +120!');
    }
    if (clearedTypes.has('Z')) {
      gained += 120;
      notes.push('🎞️ Кино +120!');
    }

    if (notes.length > 0) {
      sfxPower();
      showPowerToast(notes.slice(0, 2).join('  ·  '));
    }

    score += gained;
    lines += count;
    level = 1 + Math.floor(lines / 5);

    if (score > bestScore) {
      bestScore = score;
      try { localStorage.setItem(BEST_KEY, String(bestScore)); } catch (_) {}
    }

    const label = count >= 4 ? `ТЕТРИС!! +${gained}` : count === 3 ? `ТРИПЛ! +${gained}` : count === 2 ? `ДАБЛ! +${gained}` : `+${gained}`;
    addFloatingText(label, (COLS * CELL) / 2, (ROWS * CELL) * 0.44, count >= 4 ? '#f472b6' : '#fde047');
    if (combo > 0) {
      addFloatingText(`КОМБО ×${combo + 1}!`, (COLS * CELL) / 2, (ROWS * CELL) * 0.44 + 20, '#38bdf8');
    }

    updateUI();

    if (!wonOnce && lines >= TARGET_LINES) {
      wonOnce = true;
      sfxWin();
      // Festive firework burst inside canvas!
      const colors = ['#fde047', '#fb7185', '#34d399', '#38bdf8', '#f59e0b'];
      for (let i = 0; i < 5; i++) {
        addParticles(40 + i * 40, 120 + (i % 2) * 80, colors[i], 14);
      }
      showPowerToast('⚡ 100%! Сундук «2026 → 2027» заряжен праздником — всё главное с собой!');
      if (typeof onComplete === 'function') onComplete();
      paused = true;
      showOverlay(
        '⚡ Заряд праздника — 100%!',
        `Сундук <strong>«2026 → 2027»</strong> собран идеально!<br/>Рядов: <strong>${lines}</strong> · Счёт: <strong>${score}</strong><br/>Всё главное с собой — впереди последняя неделя до Маяка.`,
        [
          {
            label: '▶ Играть дальше на рекорд',
            primary: false,
            action: () => {
              endlessMode = true;
              paused = false;
              overlayEl.classList.add('hidden');
              spawnNext();
            },
          },
        ]
      );
      return;
    }

    spawnNext();
  }

  function showOverlay(title, htmlBody, buttons) {
    overlayCardEl.innerHTML = `<h3>${title}</h3><p>${htmlBody}</p><div class="t24-ov-btns"></div>`;
    const wrap = overlayCardEl.querySelector('.t24-ov-btns');
    for (const b of buttons) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = b.primary ? 'btn-primary' : 'btn-pixel';
      btn.textContent = b.label;
      btn.onclick = b.action;
      wrap.appendChild(btn);
    }
    overlayEl.classList.remove('hidden');
  }

  function updateUI() {
    renderPreviewCanvas(holdCv, holdType);
    holdNameEl.textContent = holdType ? PIECES[holdType].short : '—';
    renderPreviewCanvas(next0Cv, queue[0]);
    next0NameEl.textContent = queue[0] ? PIECES[queue[0]].name : '—';
    renderPreviewCanvas(next1Cv, queue[1]);
    next1NameEl.textContent = queue[1] ? PIECES[queue[1]].short : '—';

    const pct = Math.min(100, Math.round((lines / TARGET_LINES) * 100));
    chargePctEl.textContent = endlessMode ? `100% ★` : `${pct}%`;
    chargeFillEl.style.width = `${pct}%`;

    linesEl.textContent = endlessMode ? `${lines} ★` : `${Math.min(lines, TARGET_LINES)} / ${TARGET_LINES}`;
    scoreEl.textContent = String(score);
    levelEl.textContent = String(level);
    bestEl.textContent = String(bestScore);
  }

  function getGravityInterval() {
    const base = Math.max(0.16, 0.72 * Math.pow(0.86, level - 1));
    return slowTimer > 0 ? base * 2.0 : base;
  }

  function draw() {
    ctx.save();
    if (shakeTimer > 0) {
      const mag = 2.5 * (shakeTimer / 0.09);
      ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
    }

    // Deep cozy night grid background (warms up slightly as holiday charge rises!)
    ctx.fillStyle = '#0d1322';
    ctx.fillRect(0, 0, boardCv.width, boardCv.height);

    // Subtle warm glow at bottom proportional to holiday charge
    const chargeFrac = Math.min(1, lines / TARGET_LINES);
    if (chargeFrac > 0) {
      const grad = ctx.createLinearGradient(0, boardCv.height, 0, boardCv.height * 0.45);
      grad.addColorStop(0, `rgba(251, 191, 36, ${0.14 * chargeFrac})`);
      grad.addColorStop(1, 'rgba(251, 191, 36, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, boardCv.width, boardCv.height);
    }

    // Garland festive light wave overlay
    if (garlandWaveTimer > 0) {
      const waveY = (1 - garlandWaveTimer / 0.85) * boardCv.height;
      const g = ctx.createLinearGradient(0, waveY - 36, 0, waveY + 36);
      g.addColorStop(0, 'rgba(52, 211, 153, 0)');
      g.addColorStop(0.5, 'rgba(253, 224, 71, 0.28)');
      g.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, boardCv.width, boardCv.height);
    }

    // Grid lines
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
    ctx.lineWidth = 1;
    for (let c = 1; c < COLS; c++) {
      ctx.beginPath();
      ctx.moveTo(c * CELL + 0.5, 0);
      ctx.lineTo(c * CELL + 0.5, ROWS * CELL);
      ctx.stroke();
    }
    for (let r = 1; r < ROWS; r++) {
      ctx.beginPath();
      ctx.moveTo(0, r * CELL + 0.5);
      ctx.lineTo(COLS * CELL, r * CELL + 0.5);
      ctx.stroke();
    }

    // Locked cells
    for (let r = 0; r < ROWS; r++) {
      const isClearing = clearingRows.includes(r);
      for (let c = 0; c < COLS; c++) {
        const cell = board[r][c];
        if (!cell) continue;
        drawCustomCell(ctx, c * CELL, r * CELL, CELL, cell, 1);
        if (isClearing) {
          ctx.fillStyle = `rgba(254, 240, 138, ${0.45 + 0.45 * Math.sin(clearFlashTimer * 40)})`;
          ctx.fillRect(c * CELL, r * CELL, CELL, CELL);
        }
      }
    }

    // Ghost & active piece
    if (current && !clearingRows.length) {
      const gy = getGhostY();
      const p = PIECES[current.type];
      for (let r = 0; r < current.mat.length; r++) {
        for (let c = 0; c < current.mat[r].length; c++) {
          const cell = current.mat[r][c];
          if (!cell) continue;
          const x = (current.x + c) * CELL;
          const y = (gy + r) * CELL;
          if (gy + r >= 0) {
            ctx.fillStyle = p.glow.replace('0.45', '0.16').replace('0.4', '0.16');
            ctx.fillRect(x + 1, y + 1, CELL - 2, CELL - 2);
            ctx.strokeStyle = p.accent;
            ctx.globalAlpha = 0.55;
            ctx.lineWidth = 1.5;
            ctx.strokeRect(x + 2, y + 2, CELL - 4, CELL - 4);
            ctx.globalAlpha = 1;
          }
        }
      }
      for (let r = 0; r < current.mat.length; r++) {
        for (let c = 0; c < current.mat[r].length; c++) {
          const cell = current.mat[r][c];
          if (!cell) continue;
          const py = current.y + r;
          if (py >= 0) {
            drawCustomCell(ctx, (current.x + c) * CELL, py * CELL, CELL, cell, 1);
          }
        }
      }
    }

    // Snow gust flurry overlay (when snow distraction triggers!)
    if (snowGustTimer > 0) {
      ctx.fillStyle = 'rgba(241, 245, 249, 0.85)';
      for (const fl of snowFlakes) {
        ctx.fillRect(fl.x, fl.y, fl.size, fl.size);
      }
    }

    // Particles
    for (const pt of particles) {
      ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
      ctx.fillStyle = pt.color;
      ctx.fillRect(pt.x, pt.y, pt.size, pt.size);
    }
    ctx.globalAlpha = 1;

    // Floating score / combo popups
    for (const ft of floatingTexts) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, ft.life * 1.4);
      ctx.font = 'bold 11px "Press Start 2P", monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#090d16';
      ctx.fillText(ft.text, ft.x + 1.5, ft.y + 1.5);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);
      ctx.restore();
    }

    ctx.restore();
  }

  let lastTime = performance.now();
  let rafId = 0;

  function tick(now) {
    if (destroyed) return;
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    if (!paused && !gameOver) {
      if (shakeTimer > 0) shakeTimer = Math.max(0, shakeTimer - dt);
      if (garlandWaveTimer > 0) garlandWaveTimer = Math.max(0, garlandWaveTimer - dt);

      if (snowGustTimer > 0) {
        snowGustTimer = Math.max(0, snowGustTimer - dt);
        for (const fl of snowFlakes) {
          fl.x = (fl.x + fl.vx * dt) % boardCv.width;
          fl.y += fl.vy * dt;
          if (fl.y > boardCv.height) fl.y = -6;
        }
      }

      if (activeEventTimer > 0) {
        activeEventTimer -= dt;
        if (activeEventTimer <= 0) hideDistraction();
      } else {
        nextEventTimer -= dt;
        if (nextEventTimer <= 0 && !clearingRows.length) {
          triggerDistraction();
          nextEventTimer = 13 + Math.random() * 6;
        }
      }

      if (slowTimer > 0) {
        slowTimer = Math.max(0, slowTimer - dt);
        slowSecEl.textContent = String(Math.ceil(slowTimer));
        if (slowTimer <= 0) {
          slowPillEl.classList.add('hidden');
          boardFrameEl.classList.remove('slow-active');
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.vy += 180 * dt;
        pt.life -= dt;
        if (pt.life <= 0) particles.splice(i, 1);
      }
      for (let i = floatingTexts.length - 1; i >= 0; i--) {
        const ft = floatingTexts[i];
        ft.y -= 28 * dt;
        ft.life -= dt;
        if (ft.life <= 0) floatingTexts.splice(i, 1);
      }

      if (clearingRows.length > 0) {
        clearFlashTimer -= dt;
        if (clearFlashTimer <= 0) finishLineClear();
      } else if (current) {
        const desiredDir = (keysHeld.right ? 1 : 0) - (keysHeld.left ? 1 : 0);
        if (desiredDir !== 0) {
          if (desiredDir !== dasDir) {
            dasDir = desiredDir;
            dasTimer = 0;
            arrTimer = 0;
          } else {
            dasTimer += dt;
            if (dasTimer >= 0.15) {
              arrTimer += dt;
              while (arrTimer >= 0.045) {
                arrTimer -= 0.045;
                moveHoriz(dasDir);
              }
            }
          }
        } else {
          dasDir = 0;
          dasTimer = 0;
        }

        const interval = keysHeld.down ? 0.045 : getGravityInterval();
        if (isOnGround()) {
          lockTimer += dt;
          if (lockTimer >= 0.45) lockCurrent();
        } else {
          lockTimer = 0;
          dropAcc += dt;
          if (dropAcc >= interval) {
            dropAcc -= interval;
            if (keysHeld.down) softDrop();
            else current.y += 1;
          }
        }
      }
    }

    draw();
    rafId = requestAnimationFrame(tick);
  }

  function onKeyDown(e) {
    if (destroyed) return;
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Space', 'KeyA', 'KeyD', 'KeyW', 'KeyS', 'KeyZ', 'KeyX', 'KeyC', 'ShiftLeft', 'ShiftRight', 'KeyP'].includes(e.code)) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (e.code === 'KeyP') {
      if (!gameOver) {
        paused = !paused;
        if (paused) {
          showOverlay('Пауза', 'Отдохни секунду — сундук подождёт.', [
            { label: '▶ Продолжить', primary: true, action: () => { paused = false; overlayEl.classList.add('hidden'); } },
          ]);
        } else {
          overlayEl.classList.add('hidden');
        }
      }
      return;
    }
    if (paused || gameOver) return;

    if ((e.code === 'ArrowLeft' || e.code === 'KeyA') && !e.repeat) {
      keysHeld.left = true;
      moveHoriz(-1);
    } else if ((e.code === 'ArrowRight' || e.code === 'KeyD') && !e.repeat) {
      keysHeld.right = true;
      moveHoriz(1);
    } else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
      keysHeld.down = true;
      if (!e.repeat) softDrop();
    } else if ((e.code === 'ArrowUp' || e.code === 'KeyX' || e.code === 'KeyW') && !e.repeat) {
      rotate(1);
    } else if (e.code === 'KeyZ' && !e.repeat) {
      rotate(-1);
    } else if (e.code === 'Space' && !e.repeat) {
      hardDrop();
    } else if ((e.code === 'KeyC' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') && !e.repeat) {
      holdPiece();
    }
  }

  function onKeyUp(e) {
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') keysHeld.left = false;
    if (e.code === 'ArrowRight' || e.code === 'KeyD') keysHeld.right = false;
    if (e.code === 'ArrowDown' || e.code === 'KeyS') keysHeld.down = false;
  }

  window.addEventListener('keydown', onKeyDown, true);
  window.addEventListener('keyup', onKeyUp, true);

  root.querySelector('#t24-hold-btn').addEventListener('click', () => holdPiece());
  root.querySelectorAll('.t24-btn').forEach((btn) => {
    const act = btn.dataset.act;
    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (act === 'left') moveHoriz(-1);
      else if (act === 'right') moveHoriz(1);
      else if (act === 'rotate') rotate(1);
      else if (act === 'down') softDrop();
      else if (act === 'drop') hardDrop();
      else if (act === 'hold') holdPiece();
    });
  });

  resetBoard();
  rafId = requestAnimationFrame(tick);

  return function cleanup() {
    destroyed = true;
    cancelAnimationFrame(rafId);
    window.removeEventListener('keydown', onKeyDown, true);
    window.removeEventListener('keyup', onKeyUp, true);
  };
}

// Glowing 8-bit Holiday Generator / Tetris Chest on the winter map (Station 24)
export function tetrisMark(ctx, t, lit) {
  const x = 114;
  const y = 2224;
  ctx.save();
  ctx.fillStyle = 'rgba(15, 23, 42, 0.32)';
  ctx.fillRect(x - 3, y + 32, 34, 4);

  // Retro arcade chest-generator cabinet
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(x, y + 4, 28, 29);
  ctx.fillStyle = '#334155';
  ctx.fillRect(x + 2, y + 2, 24, 3);
  ctx.fillStyle = lit ? '#fbbf24' : '#64748b';
  ctx.fillRect(x + 3, y + 5, 22, 4);
  if (lit) {
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(x + 6, y + 6, 16, 2);
  }
  ctx.fillStyle = '#090d16';
  ctx.fillRect(x + 4, y + 11, 20, 15);

  if (lit) {
    const fallY = Math.floor((t * 5) % 9);
    // Mini stacked figures (Кисточка, Пиво, Сильва)
    ctx.fillStyle = '#0d9488';
    ctx.fillRect(x + 5, y + 23, 8, 2);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(x + 13, y + 23, 6, 2);
    ctx.fillRect(x + 13, y + 21, 2, 2);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(x + 6, y + 19, 4, 4);
    ctx.fillStyle = '#111827';
    ctx.fillRect(x + 6, y + 19, 1, 2);
    ctx.fillRect(x + 9, y + 19, 1, 2);
    // Falling Paper Lion (T)
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(x + 12, y + 12 + fallY, 6, 2);
    ctx.fillRect(x + 14, y + 10 + fallY, 2, 2);
  } else {
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(x + 6, y + 14, 16, 9);
  }

  ctx.fillStyle = '#475569';
  ctx.fillRect(x + 2, y + 27, 24, 4);
  ctx.fillStyle = '#ef4444';
  ctx.fillRect(x + 6, y + 26, 2, 2);
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(x + 18, y + 28, 2, 1);
  ctx.fillStyle = '#fbbf24';
  ctx.fillRect(x + 21, y + 28, 2, 1);
  ctx.restore();
}
