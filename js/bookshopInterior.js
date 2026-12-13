// Walkable interior scene for Книжная лавка «Бумажный лев» (Station 7 — 7 декабря)
// Interactive book-hoarding mechanic: Anya walks around grabbing tempting books from 5 spots,
// carries a visibly growing & wobbling stack of books in her hands, slows down as it gets heavier,
// then brings her haul to the central table for the 5x5 Paper Lion puzzle + theme picker!

import {
  drawAnyaSprite,
  drawNikitaSprite,
  drawPaperLionSprite,
  drawFestiveTree,
  drawStringLights,
} from './sprites.js?v=49';

export const BOOKSHOP_BOOKS = [
  {
    id: 'book_euro',
    x: 96,
    y: 176,
    r: 36,
    title: 'Редкий альбом европейской детской иллюстрации',
    weight: 3.2,
    color: '#c95b45',
    takeText: '«Ой, какая бумага и фактура! Ну как его не взять?!» (+3.2 кг в руки)',
    alreadyText: 'Этот тяжёлый альбом ты уже крепко прижимаешь к себе!',
  },
  {
    id: 'book_tove',
    x: 392,
    y: 132,
    r: 36,
    title: 'Том Туве Янссон в твёрдом переплёте',
    weight: 2.8,
    color: '#3d7068',
    takeText: '«У меня дома уже 400 книг, но ЭТОГО издания точно нет!» (+2.8 кг в руки)',
    alreadyText: 'Туве Янссон уже едет в твоей стопке!',
  },
  {
    id: 'book_cinema',
    x: 108,
    y: 128,
    r: 34,
    title: 'Огромный фолиант по истории цвета в кино',
    weight: 4.0,
    color: '#566494',
    takeText: '«Четыре килограмма чистого киноснобизма… тяжеловато, но я точно донесу!» (+4.0 кг)',
    alreadyText: 'Этот четырёхкилограммовый кирпич уже испытывает твои руки на прочность!',
  },
  {
    id: 'book_japan',
    x: 416,
    y: 204,
    r: 36,
    title: 'Сборник редких японских книжек-картинок',
    weight: 2.5,
    color: '#d99a48',
    takeText: '«Боже, какие развороты… руки уже слегка дрожат, но я беру!» (+2.5 кг)',
    alreadyText: 'Японские книжки-картинки уже в твоей башне!',
  },
  {
    id: 'book_kids',
    x: 332,
    y: 214,
    r: 34,
    title: 'Книжка-раскладушка для Марты и Льва',
    weight: 1.8,
    color: '#b84a62',
    takeText: '«Ну это вообще Марте и Льву, это не считается за мои покупки!» (+1.8 кг)',
    alreadyText: 'Книжка для Марты и Льва уже лежит сверху стопки!',
  },
];

export function createBookshopScene() {
  return {
    active: false,
    anya: { x: 240, y: 232, dir: 1, walkFrame: 0, walkTimer: 0, targetX: null, targetY: null, pending: null },
    nikita: { x: 212, y: 236, dir: 1, walkFrame: 0 },
    lion: { x: 266, y: 238 },
    carriedBooks: [], // array of book objects from BOOKSHOP_BOOKS
    nearSpot: null,
  };
}

export function enterBookshop(scene) {
  scene.active = true;
  scene.anya.x = 240;
  scene.anya.y = 232;
  scene.anya.targetX = null;
  scene.anya.targetY = null;
  scene.anya.pending = null;
  scene.nikita.x = 212;
  scene.nikita.y = 236;
  scene.lion.x = 266;
  scene.lion.y = 238;
}

export function getCarriedWeight(scene) {
  return scene.carriedBooks.reduce((sum, b) => sum + b.weight, 0);
}

export function getBookshopHotspots(scene) {
  const spots = [
    {
      id: 'table',
      x: 242,
      y: 152,
      r: 42,
      label:
        scene.carriedBooks.length >= 2
          ? 'Поставить книги на стол и собрать обложку 🧩'
          : 'Стол с обложкой (сначала набери хотя бы 2 книги!)',
    },
    { id: 'exit', x: 240, y: 256, r: 28, label: 'Выйти обратно на улицу ❄️' },
  ];

  for (const b of BOOKSHOP_BOOKS) {
    const taken = scene.carriedBooks.some((cb) => cb.id === b.id);
    spots.push({
      id: b.id,
      x: b.x,
      y: b.y,
      r: b.r,
      label: taken ? `Уже в руках: ${b.title}` : `Взять: ${b.title} (${b.weight} кг) 📚`,
    });
  }
  return spots;
}

export function updateBookshopScene(scene, keys, canMove, tick, onTriggerHotspot) {
  if (canMove) {
    let dx = 0;
    let dy = 0;
    if (keys['ArrowLeft'] || keys['KeyA']) dx -= 1;
    if (keys['ArrowRight'] || keys['KeyD']) dx += 1;
    if (keys['ArrowUp'] || keys['KeyW']) dy -= 1;
    if (keys['ArrowDown'] || keys['KeyS']) dy += 1;

    const a = scene.anya;
    // Walking speed visibly slows down the more heavy books Anya hoards!
    const count = scene.carriedBooks.length;
    const speed = Math.max(0.72, 1.68 - count * 0.2);

    if (dx !== 0 || dy !== 0) {
      a.targetX = null;
      a.targetY = null;
      a.pending = null;
      const len = Math.hypot(dx, dy);
      dx = (dx / len) * speed;
      dy = (dy / len) * speed;
    } else if (a.targetX !== null && a.targetY !== null) {
      const distX = a.targetX - a.x;
      const distY = a.targetY - a.y;
      const dist = Math.hypot(distX, distY);
      if (dist <= 5) {
        a.targetX = null;
        a.targetY = null;
        if (a.pending) {
          const p = a.pending;
          a.pending = null;
          onTriggerHotspot(p);
        }
      } else {
        dx = (distX / dist) * speed;
        dy = (distY / dist) * speed;
      }
    }

    if (dx !== 0 || dy !== 0) {
      if (Math.abs(dx) > 0.1) a.dir = dx > 0 ? 1 : -1;
      a.x = Math.max(24, Math.min(456, a.x + dx));
      a.y = Math.max(122, Math.min(254, a.y + dy));
      a.walkTimer++;
      if (a.walkTimer % 7 === 0) a.walkFrame = (a.walkFrame + 1) % 4;
    } else {
      a.walkFrame = 0;
    }
  }

  // Nikita & Paper Lion follow Anya smoothly
  const ndx = scene.anya.x - scene.anya.dir * 24 - scene.nikita.x;
  const ndy = scene.anya.y + 4 - scene.nikita.y;
  if (Math.hypot(ndx, ndy) > 5) {
    scene.nikita.x += ndx * 0.085;
    scene.nikita.y += ndy * 0.085;
    scene.nikita.dir = ndx >= 0 ? 1 : -1;
    scene.nikita.walkFrame = Math.floor(tick / 7) % 4;
  } else {
    scene.nikita.walkFrame = 0;
  }

  const ldx = scene.anya.x + scene.anya.dir * 20 - scene.lion.x;
  const ldy = scene.anya.y + 6 - scene.lion.y;
  if (Math.hypot(ldx, ldy) > 5) {
    scene.lion.x += ldx * 0.09;
    scene.lion.y += ldy * 0.09;
  }

  scene.nearSpot = null;
  let best = 999;
  for (const h of getBookshopHotspots(scene)) {
    const dist = Math.hypot(scene.anya.x - h.x, scene.anya.y - h.y);
    if (dist < h.r && dist < best) {
      best = dist;
      scene.nearSpot = h;
    }
  }
}

export function handleBookshopClick(scene, gx, gy, onTriggerHotspot) {
  for (const h of getBookshopHotspots(scene)) {
    if (Math.hypot(gx - h.x, gy - h.y) < h.r) {
      if (Math.hypot(scene.anya.x - h.x, scene.anya.y - h.y) < h.r + 14) {
        onTriggerHotspot(h.id);
      } else {
        scene.anya.targetX = h.x;
        scene.anya.targetY = Math.max(126, Math.min(252, h.y + 12));
        scene.anya.pending = h.id;
      }
      return;
    }
  }
  scene.anya.targetX = Math.max(24, Math.min(456, gx));
  scene.anya.targetY = Math.max(122, Math.min(254, gy));
  scene.anya.pending = null;
}

function drawBookStack(ctx, x, y, count) {
  const palette = ['#c95b45', '#3d7068', '#d99a48', '#566494', '#a84a62', '#7c5942', '#e0b86b'];
  ctx.fillStyle = 'rgba(20, 14, 10, 0.35)';
  ctx.fillRect(x - 10, y + 1, 22, 4);
  for (let i = 0; i < count; i++) {
    const wob = ((i * 7) % 3) - 1;
    const w = 16 + ((i * 5) % 5);
    const by = y - i * 4;
    ctx.fillStyle = palette[i % palette.length];
    ctx.fillRect(x - Math.floor(w / 2) + wob, by - 3, w, 4);
    ctx.fillStyle = '#f5eedc';
    ctx.fillRect(x - Math.floor(w / 2) + wob + 2, by - 2, w - 4, 1);
  }
}

function drawBookshelf(ctx, x, y, w, h) {
  ctx.fillStyle = '#3b2418';
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = '#523424';
  ctx.fillRect(x + 3, y + 3, w - 6, h - 6);

  const colors = ['#c95b45', '#3d7068', '#d99a48', '#566494', '#b84a62', '#e3c478', '#487a6b'];
  for (let sy = y + 6; sy < y + h - 10; sy += 18) {
    ctx.fillStyle = '#2e1b12';
    ctx.fillRect(x + 3, sy + 13, w - 6, 3);
    let bx = x + 6;
    let ci = sy;
    while (bx < x + w - 10) {
      const bw = 4 + (ci % 3);
      const bh = 10 + (ci % 4);
      ctx.fillStyle = colors[ci % colors.length];
      ctx.fillRect(bx, sy + 13 - bh, bw, bh);
      if (ci % 2 === 0) {
        ctx.fillStyle = '#f7df99';
        ctx.fillRect(bx + 1, sy + 13 - bh + 2, bw - 2, 1);
      }
      bx += bw + 1;
      ci++;
    }
  }
}

function drawCarriedBooksOnAnya(ctx, scene, tick) {
  const books = scene.carriedBooks;
  if (!books.length) return;
  const ax = Math.round(scene.anya.x + scene.anya.dir * 6);
  const ay = Math.round(scene.anya.y - 6);
  const wobble = books.length >= 3 ? Math.round(Math.sin(tick * 0.22)) : 0;

  for (let i = 0; i < books.length; i++) {
    const b = books[i];
    const bx = ax - 5 + (i >= 2 ? wobble : 0);
    const by = ay - i * 4;
    ctx.fillStyle = b.color;
    ctx.fillRect(bx, by, 10, 4);
    ctx.fillStyle = '#f7f0de';
    ctx.fillRect(bx + 1, by + 1, 8, 1);
  }
}

export function renderBookshopScene(ctx, scene, tick, isDay7Done) {
  ctx.imageSmoothingEnabled = false;

  // 1. Warm timber bookshop walls & wooden plank floor
  ctx.fillStyle = '#2d1c16';
  ctx.fillRect(0, 0, 480, 114);
  ctx.fillStyle = '#40281e';
  ctx.fillRect(0, 14, 480, 96);
  ctx.fillStyle = '#734b36';
  ctx.fillRect(0, 110, 480, 4);

  // Warm hardwood parquet floor
  ctx.fillStyle = '#63412d';
  ctx.fillRect(0, 114, 480, 156);
  ctx.fillStyle = '#573826';
  for (let fy = 122; fy < 270; fy += 10) {
    ctx.fillRect(0, fy, 480, 1);
  }

  // Cozy patterned rug in center
  ctx.fillStyle = '#782c32';
  ctx.fillRect(156, 144, 172, 92);
  ctx.fillStyle = '#cfa255';
  ctx.fillRect(160, 148, 164, 84);
  ctx.fillStyle = '#8a353b';
  ctx.fillRect(164, 152, 156, 76);
  ctx.fillStyle = '#365863';
  ctx.fillRect(184, 166, 116, 48);

  // 2. Floor-to-ceiling wooden bookshelves along the back wall
  drawBookshelf(ctx, 18, 18, 134, 92);
  drawBookshelf(ctx, 328, 18, 134, 92);

  // Rolling wooden library ladder on right shelf
  ctx.fillStyle = '#9c6d48';
  ctx.fillRect(428, 16, 2, 96);
  ctx.fillRect(442, 16, 2, 96);
  for (let ly = 24; ly < 108; ly += 10) {
    ctx.fillRect(428, ly, 16, 2);
  }

  // Center frosted winter window showing snowy twilight outside
  ctx.fillStyle = '#3b2418';
  ctx.fillRect(188, 22, 108, 72);
  ctx.fillStyle = '#18264a';
  ctx.fillRect(194, 28, 96, 60);
  ctx.fillStyle = '#e8f1ff';
  for (let i = 0; i < 10; i++) {
    const sx = 198 + ((i * 19 + Math.floor(tick / 3)) % 88);
    const sy = 32 + ((i * 13 + Math.floor(tick / 2)) % 52);
    ctx.fillRect(sx, sy, 2, 2);
  }
  ctx.fillStyle = '#4a2e20';
  ctx.fillRect(240, 28, 4, 60);
  ctx.fillRect(194, 56, 96, 4);

  // Warm hanging amber lamps
  for (const lx of [100, 242, 384]) {
    ctx.fillStyle = '#241712';
    ctx.fillRect(lx, 0, 2, 22);
    ctx.fillStyle = '#e8b65a';
    ctx.fillRect(lx - 6, 20, 14, 6);
    const glow = ctx.createRadialGradient(lx, 28, 2, lx, 44, 54);
    glow.addColorStop(0, 'rgba(255, 224, 148, 0.32)');
    glow.addColorStop(1, 'rgba(255, 224, 148, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(lx, 44, 54, 0, Math.PI * 2);
    ctx.fill();
  }

  // Festive New Year fairy lights & glowing corner Christmas tree inside the Bookshop!
  drawStringLights(ctx, 18, 18, 186, 22, tick);
  drawStringLights(ctx, 186, 22, 296, 22, tick + 12);
  drawStringLights(ctx, 296, 22, 462, 18, tick + 24);
  drawFestiveTree(ctx, 170, 118, tick);
  drawFestiveTree(ctx, 314, 118, tick + 18);

  // 3. Towering stacks of books on the floor (left & right!)
  drawBookStack(ctx, 64, 186, 13);
  drawBookStack(ctx, 94, 194, 16);
  drawBookStack(ctx, 122, 184, 10);
  drawBookStack(ctx, 78, 212, 8);
  drawBookStack(ctx, 114, 216, 6);
  drawBookStack(ctx, 412, 214, 9);
  drawBookStack(ctx, 434, 220, 6);
  drawBookStack(ctx, 334, 216, 5);

  // Sparkle badges on untaken book spots so Anya sees everything she can grab!
  for (const b of BOOKSHOP_BOOKS) {
    const taken = scene.carriedBooks.some((cb) => cb.id === b.id);
    if (!taken) {
      const bob = Math.round(Math.sin(tick * 0.1 + b.x) * 2);
      ctx.fillStyle = 'rgba(12, 16, 36, 0.85)';
      ctx.fillRect(b.x - 16, b.y - 24 + bob, 32, 9);
      ctx.fillStyle = '#ffe599';
      ctx.font = '5px "Press Start 2P", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('КНИГА!', b.x, b.y - 17 + bob);
    }
  }

  // 4. CENTER: Cozy Restoration Table with the scattered Paper Lion cover puzzle
  ctx.fillStyle = 'rgba(20, 12, 8, 0.36)';
  ctx.fillRect(204, 162, 76, 8);
  ctx.fillStyle = '#4d2f20';
  ctx.fillRect(208, 128, 68, 36);
  ctx.fillStyle = '#754b35';
  ctx.fillRect(210, 130, 64, 26);
  ctx.fillStyle = '#f5e8cc';
  ctx.fillRect(228, 134, 28, 18);
  ctx.fillStyle = '#d98c45';
  ctx.fillRect(232, 137, 8, 6);
  ctx.fillRect(243, 143, 9, 6);
  ctx.fillStyle = '#3d7068';
  ctx.fillRect(244, 136, 7, 5);

  if (!isDay7Done && scene.carriedBooks.length >= 2) {
    const bob = Math.round(Math.sin(tick * 0.1) * 2);
    ctx.fillStyle = 'rgba(12, 16, 36, 0.9)';
    ctx.fillRect(202, 110 + bob, 80, 10);
    ctx.fillStyle = '#a5e8b8';
    ctx.font = '5px "Press Start 2P", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('НА СТОЛ! 🧩', 242, 117 + bob);
  }

  // Exit doormat at bottom
  ctx.fillStyle = '#3b2418';
  ctx.fillRect(218, 254, 44, 12);
  ctx.fillStyle = '#f0c975';
  ctx.font = '5px "Press Start 2P", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('ВЫХОД', 240, 262);

  // 5. Depth-sorted trio + wobbling carried books in Anya's hands!
  const actors = [
    { y: scene.nikita.y, draw: () => drawNikitaSprite(ctx, scene.nikita.x, scene.nikita.y, scene.nikita.walkFrame, scene.nikita.dir) },
    { y: scene.lion.y, draw: () => drawPaperLionSprite(ctx, scene.lion.x, scene.lion.y, tick) },
    {
      y: scene.anya.y,
      draw: () => {
        drawAnyaSprite(ctx, scene.anya.x, scene.anya.y, scene.anya.walkFrame, scene.anya.dir);
        drawCarriedBooksOnAnya(ctx, scene, tick);
      },
    },
  ];
  actors.sort((a, b) => a.y - b.y);
  for (const act of actors) act.draw();

  // Live weight HUD bar at bottom-right inside bookshop!
  const w = getCarriedWeight(scene);
  const count = scene.carriedBooks.length;
  const weightText =
    count === 0
      ? 'КНИГ В РУКАХ: 0'
      : count >= 4
        ? `В РУКАХ: ${count} (${w.toFixed(1)} КГ — ТЯЖЕЛО!)`
        : `В РУКАХ: ${count} (${w.toFixed(1)} КГ)`;
  ctx.fillStyle = 'rgba(12, 16, 36, 0.86)';
  ctx.fillRect(284, 248, 188, 14);
  ctx.fillStyle = count >= 4 ? '#ff9d76' : '#ffe599';
  ctx.font = '5px "Press Start 2P", monospace';
  ctx.textAlign = 'center';
  ctx.fillText(weightText, 378, 257);

  // Destination ripple
  if (scene.anya.targetX !== null && scene.anya.targetY !== null) {
    ctx.strokeStyle = 'rgba(244, 207, 122, 0.65)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(scene.anya.targetX, scene.anya.targetY, 4 + Math.sin(tick * 0.2) * 1.5, 0, Math.PI * 2);
    ctx.stroke();
  }
}
