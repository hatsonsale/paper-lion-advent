// ============================================================================
// Day 24 Mini-game: «Тетрис: Семья Лаур на бизике»
// Full Guideline-style 8-bit Tetris with custom pixel-art pieces from Anya's life
// ============================================================================

const COLS = 10;
const ROWS = 20;
const CELL = 24;
const TARGET_LINES = 10;
const BEST_KEY = 'paper_lion_tetris24_best';

const PIECES = {
  I: {
    id: 'I',
    name: 'Такса-Добби',
    short: 'Такса',
    desc: '3D-такса, похожая на Добби',
    color: '#c97b3e',
    accent: '#ffd9b3',
    glow: 'rgba(201,123,62,0.45)',
    // 4x4 matrix
    matrix: [
      [0, 0, 0, 0],
      [1, 1, 1, 1],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ],
  },
  O: {
    id: 'O',
    name: 'Свинокот',
    short: 'Свинокот',
    desc: 'Хотели шар скатать, получился свинокот',
    color: '#e8eef5',
    accent: '#f48fb1',
    glow: 'rgba(244,143,177,0.45)',
    matrix: [
      [1, 1],
      [1, 1],
    ],
  },
  T: {
    id: 'T',
    name: 'Пакет SHU',
    short: 'SHU',
    desc: 'Архивная распродажа · «Ничего не слышу!»',
    color: '#d94848',
    accent: '#f8d47a',
    glow: 'rgba(217,72,72,0.45)',
    matrix: [
      [0, 1, 0],
      [1, 1, 1],
      [0, 0, 0],
    ],
  },
  L: {
    id: 'L',
    name: 'Planta Rosa',
    short: 'Planta',
    desc: '«Это же для лохов из Монохрома!!»',
    color: '#343642',
    accent: '#fb7185',
    glow: 'rgba(251,113,133,0.45)',
    matrix: [
      [0, 0, 1],
      [1, 1, 1],
      [0, 0, 0],
    ],
  },
  J: {
    id: 'J',
    name: 'Вклад 300К',
    short: 'Вклад',
    desc: 'Супертайный 18+1% — чтобы не тратить',
    color: '#10996c',
    accent: '#fbbf24',
    glow: 'rgba(16,153,108,0.45)',
    matrix: [
      [1, 0, 0],
      [1, 1, 1],
      [0, 0, 0],
    ],
  },
  S: {
    id: 'S',
    name: 'Генотек',
    short: 'ДНК',
    desc: 'Восточная славянка с красивым носом',
    color: '#0ea5e9',
    accent: '#f43f5e',
    glow: 'rgba(14,165,233,0.45)',
    matrix: [
      [0, 1, 1],
      [1, 1, 0],
      [0, 0, 0],
    ],
  },
  Z: {
    id: 'Z',
    name: '«Дюна» (40 мин)',
    short: 'Дюна',
    desc: 'Осталось 40 минут, но надо долепить кота',
    color: '#d97706',
    accent: '#38bdf8',
    glow: 'rgba(217,119,6,0.45)',
    matrix: [
      [1, 1, 0],
      [0, 1, 1],
      [0, 0, 0],
    ],
  },
};

const PIECE_KEYS = Object.keys(PIECES);

const CHAT_QUOTES = [
  'Аня: «Осталось 40 минут „Дюны“, но нам надо было слепить кота до сна»',
  'Никита: «Какой-то свинокот!» — Аня: «Хотели шар скатать, а получился котик»',
  'Никита: «В SHU распродажа на архив» — Аня: «Ничего не слышу, ничего не слышу!»',
  'Аня: «Планта Роооса?! Ты же говорил, это для лохов из Монохрома!!»',
  'Аня: «300 тыщ на супертайный вклад — не для заработка, а чтобы не тратить))»',
  'Никита: «Ну я бы не смог нарисовать 3D-таксу, похожую на Добби! А ты лапками!»',
  'Аня: «Восточная славянка я! С носом)» — Никита: «Красивым!»',
  'Прохожий про Сильву: «Это таксик?» — Аня: «Нет, это корги!»',
  'Бабулька про Гасю: «Какая красивая кошка!» — Никита: «…»',
  'Аня: «Марта выбирает ушки мышки, Лев на театралке, Сильва объелась крылышек»',
  'Никита: «На бизике семья Лаур!»',
  'Аня: «Не хочу пока открывать Генотек — дождусь твоих результатов, посмотрим вместе!»',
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
function sfxClear(count) {
  const notes = count >= 4 ? [523, 659, 784, 1046] : count === 3 ? [494, 659, 784] : count === 2 ? [440, 587] : [523, 659];
  notes.forEach((n, i) => setTimeout(() => playTone(n, 0.11, 'square', 0.055), i * 55));
}
function sfxWin() {
  [523, 659, 784, 1046, 784, 1046].forEach((n, i) => setTimeout(() => playTone(n, 0.14, 'triangle', 0.07), i * 85));
}
function sfxOver() {
  [330, 294, 247, 196].forEach((n, i) => setTimeout(() => playTone(n, 0.14, 'sawtooth', 0.05), i * 95));
}

// ---- Custom Pixel-Art Cell Renderer ----
// Each locked or active cell carries { type, role, rot } so its pixel art looks iconic!
// Roles:
// I: 0=head (Dobbie dachshund), 1=sweater1, 2=sweater2, 3=tail
// O: 0=TL, 1=TR, 2=BL, 3=BR (Snow Pig-Cat 2x2)
// T: 0=top handle, 1=left, 2=center ("SHU"), 3=right (-50%)
// L: 0=collar/rose, 1=sleeve, 2=buttons, 3=hem
// J: 0=lock, 1=rub, 2=goldbar, 3=percent
// S: 0=helix, 1=seal, 2=helix2, 3=strand
// Z: 0=eyes, 1=worm, 2=film, 3=spice

function drawBevelBase(ctx, x, y, s, base, light, dark) {
  ctx.fillStyle = base;
  ctx.fillRect(x, y, s, s);
  ctx.fillStyle = light;
  ctx.fillRect(x, y, s, 2);
  ctx.fillRect(x, y, 2, s);
  ctx.fillStyle = dark;
  ctx.fillRect(x, y + s - 2, s, 2);
  ctx.fillRect(x + s - 2, y, 2, s);
}

function drawCustomCell(ctx, px, py, s, cell, alpha = 1) {
  const { type, role = 0, rot = 0 } = cell;
  ctx.save();
  ctx.globalAlpha = alpha;
  // Translate to cell center and rotate for directional pieces (I, T, L, J, S, Z)
  const cx = px + s / 2;
  const cy = py + s / 2;
  const u = s / 12; // 12x12 pixel grid per cell (2px per pixel at s=24)

  if (type === 'I') {
    // Такса-Добби! Rotates with piece orientation
    ctx.translate(cx, cy);
    ctx.rotate((rot * Math.PI) / 2);
    ctx.translate(-s / 2, -s / 2);

    if (role === 0) {
      // Head with big pointed Dobbie ears & cute snout
      drawBevelBase(ctx, 0, 0, s, '#c97b3e', '#e5a066', '#8a4c20');
      // Pointed Dobbie ears sticking sideways/up
      ctx.fillStyle = '#7c4019';
      ctx.fillRect(u * 4, u * 1, u * 4, u * 2);
      ctx.fillRect(u * 6, u * 0, u * 4, u * 2);
      ctx.fillStyle = '#f3b699';
      ctx.fillRect(u * 6, u * 1, u * 3, u * 1);
      // Snout on left
      ctx.fillStyle = '#e5a066';
      ctx.fillRect(u * 1, u * 4, u * 4, u * 5);
      // Black nose
      ctx.fillStyle = '#18181b';
      ctx.fillRect(u * 0.5, u * 4.5, u * 2.2, u * 2.2);
      // Big expressive Dobbie eye
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(u * 5, u * 4, u * 2.8, u * 2.8);
      ctx.fillStyle = '#141418';
      ctx.fillRect(u * 5.6, u * 4.6, u * 1.6, u * 1.6);
      // Collar
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(u * 10, u * 2, u * 2, u * 8);
    } else if (role === 1 || role === 2) {
      // Cozy red-and-cream striped dog sweater + little paws
      drawBevelBase(ctx, 0, 0, s, '#c97b3e', '#e5a066', '#8a4c20');
      ctx.fillStyle = role === 1 ? '#dc2626' : '#b91c1c';
      ctx.fillRect(u * 0, u * 2, u * 12, u * 7);
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(u * 2, u * 2, u * 2, u * 7);
      ctx.fillRect(u * 8, u * 2, u * 2, u * 7);
      // Tiny dachshund paw at bottom
      ctx.fillStyle = '#9c5624';
      ctx.fillRect(u * 4, u * 9, u * 4, u * 2.5);
    } else {
      // Back & wagging tail
      drawBevelBase(ctx, 0, 0, s, '#c97b3e', '#e5a066', '#8a4c20');
      ctx.fillStyle = '#9c5624';
      ctx.fillRect(u * 1, u * 9, u * 3.5, u * 2.5);
      // Wagging tail
      ctx.fillStyle = '#7c4019';
      ctx.fillRect(u * 7, u * 3, u * 2.5, u * 4);
      ctx.fillRect(u * 9, u * 1, u * 2.5, u * 3);
      ctx.fillStyle = '#fde68a';
      ctx.fillRect(u * 10, u * 1, u * 1.5, u * 1.5);
    }
  } else if (type === 'O') {
    // Свинокот из снега (2x2 unified cute face)
    ctx.translate(px, py);
    drawBevelBase(ctx, 0, 0, s, '#edf2f7', '#ffffff', '#b8c7d9');
    if (role === 0) {
      // Top-left: cat ear + left eye
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(u * 1, u * 1, u * 4, u * 4);
      ctx.fillStyle = '#f48fb1';
      ctx.fillRect(u * 2, u * 2, u * 2, u * 2);
      // Eye
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(u * 6, u * 6.5, u * 2.6, u * 2.6);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(u * 6.4, u * 6.9, u * 1, u * 1);
      // Whiskers
      ctx.fillStyle = '#64748b';
      ctx.fillRect(u * 1, u * 9.5, u * 3.5, u * 1);
    } else if (role === 1) {
      // Top-right: cat ear + right eye
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(u * 7, u * 1, u * 4, u * 4);
      ctx.fillStyle = '#f48fb1';
      ctx.fillRect(u * 8, u * 2, u * 2, u * 2);
      // Eye
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(u * 3.4, u * 6.5, u * 2.6, u * 2.6);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(u * 3.8, u * 6.9, u * 1, u * 1);
      // Whiskers
      ctx.fillStyle = '#64748b';
      ctx.fillRect(u * 7.5, u * 9.5, u * 3.5, u * 1);
    } else if (role === 2) {
      // Bottom-left: left half of pink pig snout + rosy cheek + paw
      ctx.fillStyle = '#f48fb1';
      ctx.fillRect(u * 7, u * 1, u * 5, u * 5);
      ctx.fillStyle = '#be185d';
      ctx.fillRect(u * 9, u * 2.5, u * 1.6, u * 2);
      // Cheek
      ctx.fillStyle = '#fbcfe8';
      ctx.fillRect(u * 2, u * 3, u * 3, u * 2);
      // Snow paw
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(u * 3, u * 8.5, u * 4, u * 2.5);
    } else {
      // Bottom-right: right half of pink pig snout + cheek + paw
      ctx.fillStyle = '#f48fb1';
      ctx.fillRect(u * 0, u * 1, u * 5, u * 5);
      ctx.fillStyle = '#be185d';
      ctx.fillRect(u * 1.4, u * 2.5, u * 1.6, u * 2);
      // Cheek
      ctx.fillStyle = '#fbcfe8';
      ctx.fillRect(u * 7, u * 3, u * 3, u * 2);
      // Snow paw
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(u * 5, u * 8.5, u * 4, u * 2.5);
    }
  } else if (type === 'T') {
    // Пакет SHU (архивная распродажа!)
    ctx.translate(px, py);
    drawBevelBase(ctx, 0, 0, s, '#d94848', '#f87171', '#991b1b');
    if (role === 0) {
      // Shopping bag gold handles
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(u * 3, u * 2, u * 6, u * 1.5);
      ctx.fillRect(u * 3, u * 2, u * 1.5, u * 7);
      ctx.fillRect(u * 7.5, u * 2, u * 1.5, u * 7);
    } else if (role === 2) {
      // Minimalist SHU tag in center
      ctx.fillStyle = '#fffbeb';
      ctx.fillRect(u * 1.5, u * 3, u * 9, u * 6);
      ctx.fillStyle = '#18181b';
      ctx.font = `bold ${Math.max(7, Math.floor(s * 0.34))}px "Press Start 2P", monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('SHU', s / 2, s / 2 + 1);
    } else {
      // Folded bag creases & gold sale star
      ctx.fillStyle = '#b91c1c';
      ctx.fillRect(u * 2, u * 2, u * 8, u * 1.2);
      ctx.fillStyle = '#fde047';
      ctx.fillRect(u * 4.5, u * 5, u * 3, u * 3);
      ctx.fillStyle = '#d94848';
      ctx.fillRect(u * 5.5, u * 6, u * 1, u * 1);
    }
  } else if (type === 'L') {
    // Чёрная рубашка Planta Rosa
    ctx.translate(px, py);
    drawBevelBase(ctx, 0, 0, s, '#272935', '#4b4e63', '#12131a');
    if (role === 0) {
      // Pixel pink rose emblem!
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(u * 5.5, u * 7, u * 1.4, u * 3.5);
      ctx.fillRect(u * 3.5, u * 8, u * 2, u * 1.4);
      ctx.fillStyle = '#fb7185';
      ctx.fillRect(u * 3.5, u * 2, u * 5, u * 5);
      ctx.fillStyle = '#be123c';
      ctx.fillRect(u * 5, u * 3.5, u * 2, u * 2);
    } else if (role === 2) {
      // Silver shirt buttons
      ctx.fillStyle = '#52525b';
      ctx.fillRect(u * 5, u * 1, u * 2, u * 10);
      ctx.fillStyle = '#e4e4e7';
      ctx.fillRect(u * 5.2, u * 2.5, u * 1.6, u * 1.6);
      ctx.fillRect(u * 5.2, u * 7.5, u * 1.6, u * 1.6);
    } else {
      // Oversized stitch & pocket
      ctx.fillStyle = '#3f3f46';
      ctx.fillRect(u * 2.5, u * 3, u * 7, u * 6);
      ctx.fillStyle = '#a1a1aa';
      ctx.fillRect(u * 3.5, u * 4, u * 5, u * 1);
    }
  } else if (type === 'J') {
    // Супертайный вклад 300К (18+1%)
    ctx.translate(px, py);
    drawBevelBase(ctx, 0, 0, s, '#0f8c62', '#34d399', '#065f46');
    // Gold vault border
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = Math.max(1, u * 0.9);
    ctx.strokeRect(u * 1.5, u * 1.5, u * 9, u * 9);
    if (role === 0) {
      // Golden padlock
      ctx.fillStyle = '#fde047';
      ctx.fillRect(u * 4, u * 3, u * 4, u * 1.2);
      ctx.fillRect(u * 4, u * 3, u * 1.2, u * 3);
      ctx.fillRect(u * 6.8, u * 3, u * 1.2, u * 3);
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(u * 3, u * 5.5, u * 6, u * 4);
      ctx.fillStyle = '#065f46';
      ctx.fillRect(u * 5.4, u * 6.8, u * 1.2, u * 1.8);
    } else if (role === 1 || role === 2) {
      // Ruble sign ₽
      ctx.fillStyle = '#fef08a';
      ctx.font = `bold ${Math.max(9, Math.floor(s * 0.52))}px monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('₽', s / 2, s / 2 + 1);
    } else {
      // 18% sparkle
      ctx.fillStyle = '#fef08a';
      ctx.font = `bold ${Math.max(7, Math.floor(s * 0.34))}px monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('18%', s / 2, s / 2 + 1);
    }
  } else if (type === 'S') {
    // Конверт Генотека (ДНК + сургучная печать)
    ctx.translate(px, py);
    drawBevelBase(ctx, 0, 0, s, '#0284c7', '#38bdf8', '#0369a1');
    if (role === 1) {
      // Red wax seal "не открывай!"
      ctx.fillStyle = '#e0f2fe';
      ctx.fillRect(u * 1.5, u * 2.5, u * 9, u * 7);
      ctx.fillStyle = '#f43f5e';
      ctx.fillRect(u * 4, u * 4, u * 4, u * 4);
      ctx.fillStyle = '#fda4af';
      ctx.fillRect(u * 5, u * 5, u * 1.5, u * 1.5);
    } else {
      // Glowing DNA double helix
      ctx.fillStyle = '#e0f2fe';
      ctx.fillRect(u * 2, u * 2, u * 2.2, u * 2.2);
      ctx.fillRect(u * 7.8, u * 2, u * 2.2, u * 2.2);
      ctx.fillRect(u * 4.8, u * 5, u * 2.4, u * 2.2);
      ctx.fillRect(u * 2, u * 7.8, u * 2.2, u * 2.2);
      ctx.fillRect(u * 7.8, u * 7.8, u * 2.2, u * 2.2);
      ctx.fillStyle = '#fde047';
      ctx.fillRect(u * 4.2, u * 2.6, u * 3.6, u * 1);
      ctx.fillRect(u * 4.2, u * 8.4, u * 3.6, u * 1);
    }
  } else if (type === 'Z') {
    // «Дюна» (40 минут осталось!) — киноплёнка + голубые глаза фрименов
    ctx.translate(px, py);
    drawBevelBase(ctx, 0, 0, s, '#d97706', '#fbbf24', '#92400e');
    // Film-strip top/bottom perforations
    ctx.fillStyle = '#451a03';
    ctx.fillRect(u * 1.5, u * 1, u * 2, u * 1.4);
    ctx.fillRect(u * 5, u * 1, u * 2, u * 1.4);
    ctx.fillRect(u * 8.5, u * 1, u * 2, u * 1.4);
    ctx.fillRect(u * 1.5, u * 9.6, u * 2, u * 1.4);
    ctx.fillRect(u * 5, u * 9.6, u * 2, u * 1.4);
    ctx.fillRect(u * 8.5, u * 9.6, u * 2, u * 1.4);
    if (role === 0 || role === 2) {
      // Glowing blue Fremen eyes!
      ctx.fillStyle = '#78350f';
      ctx.fillRect(u * 1.5, u * 3.5, u * 9, u * 5);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(u * 2.6, u * 5, u * 2.6, u * 2);
      ctx.fillRect(u * 6.8, u * 5, u * 2.6, u * 2);
      ctx.fillStyle = '#e0f2fe';
      ctx.fillRect(u * 3.4, u * 5.4, u * 1, u * 1);
      ctx.fillRect(u * 7.6, u * 5.4, u * 1, u * 1);
    } else {
      // Sand dune waves & spice sparkle
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(u * 2, u * 6.5, u * 8, u * 2);
      ctx.fillStyle = '#fde68a';
      ctx.fillRect(u * 4, u * 4.5, u * 4, u * 2);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(u * 8.5, u * 4, u * 1.4, u * 1.4);
    }
  }
  ctx.restore();
}

// Build initial cell-role matrix for a piece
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
      if (dir > 0) {
        res[c][N - 1 - r] = next;
      } else {
        res[N - 1 - c][r] = next;
      }
    }
  }
  return res;
}

// SRS Wall Kick offsets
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
  // Find tight bounding box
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
    <div class="tetris24-chatbar" id="t24-chatbar">
      <span class="t24-chat-dot"></span>
      <span id="t24-chat-text">Уложи 10 линий декабря: каждая фигура — из вашей переписки!</span>
    </div>

    <div class="tetris24-main">
      <!-- Left column: Hold + Visual Legend -->
      <div class="tetris24-side tetris24-left">
        <div class="t24-panel t24-hold-box" id="t24-hold-btn" title="Отложить фигуру (C / Shift)">
          <div class="t24-panel-title">ЗАПАС (C)</div>
          <canvas id="t24-hold-cv" width="84" height="52"></canvas>
          <div class="t24-piece-label" id="t24-hold-name">—</div>
        </div>

        <div class="t24-panel t24-legend">
          <div class="t24-panel-title">ФИГУРЫ ДНЯ</div>
          <div class="t24-legend-list" id="t24-legend-list"></div>
        </div>
      </div>

      <!-- Center: Playfield Canvas -->
      <div class="tetris24-board-frame">
        <canvas id="t24-board" width="${COLS * CELL}" height="${ROWS * CELL}"></canvas>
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
            <span>ЛИНИИ</span>
            <strong id="t24-lines">0 / ${TARGET_LINES}</strong>
          </div>
          <div class="t24-progress-track"><div class="t24-progress-fill" id="t24-progress-fill"></div></div>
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
  const holdCv = root.querySelector('#t24-hold-cv');
  const next0Cv = root.querySelector('#t24-next0-cv');
  const next1Cv = root.querySelector('#t24-next1-cv');
  const holdNameEl = root.querySelector('#t24-hold-name');
  const next0NameEl = root.querySelector('#t24-next0-name');
  const next1NameEl = root.querySelector('#t24-next1-name');
  const linesEl = root.querySelector('#t24-lines');
  const progressFill = root.querySelector('#t24-progress-fill');
  const scoreEl = root.querySelector('#t24-score');
  const levelEl = root.querySelector('#t24-level');
  const bestEl = root.querySelector('#t24-best');
  const chatTextEl = root.querySelector('#t24-chat-text');
  const chatBarEl = root.querySelector('#t24-chatbar');
  const overlayEl = root.querySelector('#t24-overlay');
  const overlayCardEl = root.querySelector('#t24-overlay-card');
  const legendListEl = root.querySelector('#t24-legend-list');

  // Build visual legend with tiny live pixel-art canvases for every piece!
  const legendRows = {};
  for (const key of PIECE_KEYS) {
    const p = PIECES[key];
    const row = document.createElement('div');
    row.className = 't24-legend-item';
    row.title = p.desc;
    const cv = document.createElement('canvas');
    cv.width = 44;
    cv.height = 24;
    renderPreviewCanvas(cv, key);
    const span = document.createElement('span');
    span.textContent = p.name;
    row.append(cv, span);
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

  // Timing & feel
  let dropAcc = 0;
  let lockTimer = 0;
  let lockMoves = 0;
  let clearFlashTimer = 0;
  let clearingRows = [];
  let shakeTimer = 0;
  let particles = [];
  let floatingTexts = [];
  let quoteIdx = 0;

  // DAS / ARR for smooth left/right holding
  const keysHeld = { left: false, right: false, down: false };
  let dasDir = 0;
  let dasTimer = 0;
  let arrTimer = 0;

  bestEl.textContent = String(bestScore);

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
    particles = [];
    floatingTexts = [];
    dropAcc = 0;
    lockTimer = 0;
    lockMoves = 0;
    overlayEl.classList.add('hidden');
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
        'Декабрь не влез в коробку!',
        `Счёт: <strong>${score}</strong> · Линий: <strong>${lines}</strong><br/>Ничего страшного — давай уложим ещё раз!`,
        [{ label: '↻ Играть снова', primary: true, action: () => resetBoard() }]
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
    if (prev) {
      spawnPiece(prev);
    } else {
      spawnNext();
    }
    holdUsed = true;
    updateUI();
  }

  function addParticles(x, y, color, count = 10) {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 25 + Math.random() * 85;
      particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 35,
        color,
        life: 0.45 + Math.random() * 0.35,
        maxLife: 0.8,
        size: 2 + Math.floor(Math.random() * 3),
      });
    }
  }

  function addFloatingText(text, x, y, color = '#fde047') {
    floatingTexts.push({ text, x, y, color, life: 1.0, maxLife: 1.0 });
  }

  function hardDrop() {
    if (!current || paused || gameOver || clearingRows.length) return;
    const gy = getGhostY();
    const dist = gy - current.y;
    score += dist * 2;
    current.y = gy;
    shakeTimer = 0.09;
    sfxDrop();
    // Tiny landing sparkles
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

    // Check full lines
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
    for (const r of clearingRows) {
      board.splice(r, 1);
      board.unshift(Array(COLS).fill(null));
    }
    clearingRows = [];

    combo++;
    const basePts = [0, 100, 300, 500, 800][count] || 800;
    const comboBonus = combo > 0 ? combo * 50 * level : 0;
    const gained = basePts * level + comboBonus;
    score += gained;
    lines += count;
    level = 1 + Math.floor(lines / 5);

    if (score > bestScore) {
      bestScore = score;
      try { localStorage.setItem(BEST_KEY, String(bestScore)); } catch (_) {}
    }

    const label = count >= 4 ? `ТЕТРИС!! +${gained}` : count === 3 ? `ТРИПЛ! +${gained}` : count === 2 ? `ДАБЛ! +${gained}` : `+${gained}`;
    addFloatingText(label, (COLS * CELL) / 2, (ROWS * CELL) * 0.45, count >= 4 ? '#f472b6' : '#fde047');
    if (combo > 0) {
      addFloatingText(`КОМБО ×${combo + 1}!`, (COLS * CELL) / 2, (ROWS * CELL) * 0.45 + 20, '#38bdf8');
    }

    // Pop a real chat quote!
    const quote = CHAT_QUOTES[quoteIdx % CHAT_QUOTES.length];
    quoteIdx++;
    chatTextEl.textContent = quote;
    chatBarEl.classList.remove('pop');
    void chatBarEl.offsetWidth;
    chatBarEl.classList.add('pop');

    updateUI();

    // Check victory condition (first time reaching TARGET_LINES)
    if (!wonOnce && lines >= TARGET_LINES) {
      wonOnce = true;
      sfxWin();
      if (typeof onComplete === 'function') onComplete();
      paused = true;
      showOverlay(
        '★ Декабрь уложен идеально!',
        `Собрано <strong>${lines}</strong> линий · Счёт: <strong>${score}</strong><br/>Теперь точно можно досматривать последние 40 минут «Дюны»!`,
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

    linesEl.textContent = endlessMode ? `${lines} ★` : `${Math.min(lines, TARGET_LINES)} / ${TARGET_LINES}`;
    const pct = Math.min(100, Math.round((lines / TARGET_LINES) * 100));
    progressFill.style.width = `${pct}%`;
    scoreEl.textContent = String(score);
    levelEl.textContent = String(level);
    bestEl.textContent = String(bestScore);
  }

  function getGravityInterval() {
    // Starts comfortable at 0.72s/row, smoothly speeds up to 0.16s/row
    return Math.max(0.16, 0.72 * Math.pow(0.86, level - 1));
  }

  function draw() {
    ctx.save();
    if (shakeTimer > 0) {
      const mag = 2.5 * (shakeTimer / 0.09);
      ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
    }

    // Deep cozy night grid background
    ctx.fillStyle = '#0d1322';
    ctx.fillRect(0, 0, boardCv.width, boardCv.height);

    // Subtle grid lines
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

    // Ghost piece + active piece
    if (current && !clearingRows.length) {
      const gy = getGhostY();
      const p = PIECES[current.type];
      // Ghost outline
      for (let r = 0; r < current.mat.length; r++) {
        for (let c = 0; c < current.mat[r].length; c++) {
          const cell = current.mat[r][c];
          if (!cell) continue;
          const x = (current.x + c) * CELL;
          const y = (gy + r) * CELL;
          if (gy + r >= 0) {
            ctx.fillStyle = p.glow.replace('0.45', '0.16');
            ctx.fillRect(x + 1, y + 1, CELL - 2, CELL - 2);
            ctx.strokeStyle = p.accent;
            ctx.globalAlpha = 0.55;
            ctx.lineWidth = 1.5;
            ctx.strokeRect(x + 2, y + 2, CELL - 4, CELL - 4);
            ctx.globalAlpha = 1;
          }
        }
      }

      // Active piece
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
      ctx.globalAlpha = Math.min(1, ft.life * 1.5);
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

  // ---- Main RAF Loop ----
  let lastTime = performance.now();
  let rafId = 0;

  function tick(now) {
    if (destroyed) return;
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    if (!paused && !gameOver) {
      if (shakeTimer > 0) shakeTimer = Math.max(0, shakeTimer - dt);

      // Update particles & floating texts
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
        if (clearFlashTimer <= 0) {
          finishLineClear();
        }
      } else if (current) {
        // Horizontal DAS/ARR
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

        // Gravity / Soft Drop / Lock Delay
        const interval = keysHeld.down ? 0.045 : getGravityInterval();
        if (isOnGround()) {
          lockTimer += dt;
          if (lockTimer >= 0.45) {
            lockCurrent();
          }
        } else {
          lockTimer = 0;
          dropAcc += dt;
          if (dropAcc >= interval) {
            dropAcc -= interval;
            if (keysHeld.down) {
              softDrop();
            } else {
              current.y += 1;
            }
          }
        }
      }
    }

    draw();
    rafId = requestAnimationFrame(tick);
  }

  // ---- Input Handlers ----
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
          showOverlay('Пауза', 'Отдохни секунду — фигуры подождут.', [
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

// Cute 8-bit glowing Tetris arcade cabinet + falling tetrominoes on the winter map (Station 24)
export function tetrisMark(ctx, t, lit) {
  const x = 114;
  const y = 2224;
  ctx.save();
  // Snow mound under cabinet
  ctx.fillStyle = 'rgba(15, 23, 42, 0.32)';
  ctx.fillRect(x - 3, y + 32, 34, 4);

  // Retro arcade cabinet silhouette
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(x, y + 4, 28, 29);
  ctx.fillStyle = '#334155';
  ctx.fillRect(x + 2, y + 2, 24, 3);
  // Gold marquee top
  ctx.fillStyle = lit ? '#fbbf24' : '#64748b';
  ctx.fillRect(x + 3, y + 5, 22, 4);
  if (lit) {
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(x + 6, y + 6, 16, 2);
  }
  // Screen bezel
  ctx.fillStyle = '#090d16';
  ctx.fillRect(x + 4, y + 11, 20, 15);

  if (lit) {
    // Animated falling mini tetrominoes inside screen!
    const fallY = Math.floor((t * 5) % 9);
    // Stacked blocks at bottom
    ctx.fillStyle = '#c97b3e'; // Такса I
    ctx.fillRect(x + 5, y + 23, 8, 2);
    ctx.fillStyle = '#10996c'; // Вклад J
    ctx.fillRect(x + 13, y + 23, 6, 2);
    ctx.fillRect(x + 17, y + 21, 2, 2);
    ctx.fillStyle = '#e8eef5'; // Свинокот O
    ctx.fillRect(x + 6, y + 19, 4, 4);
    ctx.fillStyle = '#f48fb1';
    ctx.fillRect(x + 7, y + 21, 2, 1);
    // Falling crimson T (SHU)
    ctx.fillStyle = '#d94848';
    ctx.fillRect(x + 12, y + 12 + fallY, 6, 2);
    ctx.fillRect(x + 14, y + 10 + fallY, 2, 2);
  } else {
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(x + 6, y + 14, 16, 9);
  }

  // Control deck & joystick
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

