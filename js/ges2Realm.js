// Walkable GES-2 House of Culture — Exhibition "Things, Idols, Bananas: 20,000 Years of Sculpture"
// Station 11 (11 декабря): Anya visited last Saturday, Nikita visited yesterday — walking the iconic
// white GES-2 Prospekt past Paleolithic Venus, Stoned Fox, Big Clay #4, Peter I & Cattelan's Banana!

import { drawAnyaSprite, drawNikitaSprite, drawPaperLionSprite } from './sprites.js?v=35';

export function createGes2Scene() {
  return {
    active: false,
    anya: { x: 62, y: 218, dir: 1, walkFrame: 0, walkTimer: 0, targetX: null, targetY: null, pending: null },
    lion: { x: 40, y: 224 },
    // Ghostly "Thursday Nikita" strolling the same exhibition a few days apart!
    ghostNikita: { x: 240, y: 196, dir: 1, walkFrame: 0, walkTimer: 0, phase: 0 },
    nearSpot: null,
  };
}

export function enterGes2Realm(scene) {
  scene.active = true;
  scene.anya.x = 62;
  scene.anya.y = 218;
  scene.anya.targetX = null;
  scene.anya.targetY = null;
  scene.anya.pending = null;
  scene.lion.x = 40;
  scene.lion.y = 224;
}

export function getGes2Hotspots() {
  return [
    {
      id: 'venus',
      x: 80,
      y: 162,
      r: 26,
      label: 'Осмотреть Палеолитическую Венеру (20 000 лет) 🗿',
    },
    {
      id: 'beuys',
      x: 146,
      y: 162,
      r: 30,
      label: 'Объект №10: «Войлочный костюм» Йозефа Бойса 🧥',
    },
    {
      id: 'fox',
      x: 214,
      y: 160,
      r: 28,
      label: 'Подойти к «Упоротому лису» Адель Морс 🦊',
    },
    {
      id: 'clay',
      x: 282,
      y: 160,
      r: 28,
      label: 'Осмотреть «Большую глину № 4» Урса Фишера 🪨',
    },
    {
      id: 'peter',
      x: 344,
      y: 160,
      r: 26,
      label: 'Посмотреть мини-Петра I Церетели ⚓',
    },
    {
      id: 'banana',
      x: 422,
      y: 164,
      r: 50,
      label: 'Банан Каттелана на скотче → Игра «Приклей на $6,2M» 🍌',
    },
    {
      id: 'exit_road',
      x: 44,
      y: 248,
      r: 30,
      label: 'Выйти из ГЭС-2 на снежную дорогу ❄️',
    },
  ];
}

export function updateGes2Scene(scene, keys, canMove, tick, onTriggerHotspot) {
  if (canMove) {
    let dx = 0;
    let dy = 0;
    if (keys['ArrowLeft'] || keys['KeyA']) dx -= 1;
    if (keys['ArrowRight'] || keys['KeyD']) dx += 1;
    if (keys['ArrowUp'] || keys['KeyW']) dy -= 1;
    if (keys['ArrowDown'] || keys['KeyS']) dy += 1;

    const a = scene.anya;
    const speed = 1.65;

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
      if (dist < 4) {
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
      a.x = Math.max(20, Math.min(460, a.x + dx));
      a.y = Math.max(156, Math.min(256, a.y + dy));
      a.walkTimer++;
      if (a.walkTimer % 7 === 0) a.walkFrame = (a.walkFrame + 1) % 4;
    } else {
      a.walkFrame = 0;
    }
  }

  // Paper Lion hops behind Anya
  const ldx = scene.anya.x - scene.anya.dir * 20 - scene.lion.x;
  const ldy = scene.anya.y + 4 - scene.lion.y;
  if (Math.hypot(ldx, ldy) > 4) {
    scene.lion.x += ldx * 0.09;
    scene.lion.y += ldy * 0.09;
  }

  // Ghostly "Yesterday Nikita" gently paces between the exhibits in his own timeline!
  const g = scene.ghostNikita;
  g.phase += 0.008;
  const targetX = 240 + Math.sin(g.phase) * 130;
  const gdx = targetX - g.x;
  g.x += gdx * 0.04;
  g.dir = gdx >= 0 ? 1 : -1;
  if (Math.abs(gdx) > 0.25) {
    g.walkTimer++;
    if (g.walkTimer % 9 === 0) g.walkFrame = (g.walkFrame + 1) % 4;
  } else {
    g.walkFrame = 0;
  }

  // Nearest interactive exhibit
  const spots = getGes2Hotspots();
  scene.nearSpot = null;
  let bestD = 999;
  for (const s of spots) {
    const d = Math.hypot(scene.anya.x - s.x, scene.anya.y - s.y);
    if (d < s.r && d < bestD) {
      bestD = d;
      scene.nearSpot = s;
    }
  }
}

export function handleGes2Click(scene, gx, gy, onTriggerHotspot) {
  const spots = getGes2Hotspots();
  for (const s of spots) {
    if (Math.hypot(gx - s.x, gy - s.y) < s.r) {
      if (Math.hypot(scene.anya.x - s.x, scene.anya.y - s.y) < s.r + 12) {
        onTriggerHotspot(s.id);
      } else {
        scene.anya.targetX = s.x;
        scene.anya.targetY = Math.max(162, Math.min(252, s.y + 12));
        scene.anya.pending = s.id;
      }
      return;
    }
  }
  scene.anya.targetX = Math.max(20, Math.min(460, gx));
  scene.anya.targetY = Math.max(158, Math.min(254, gy));
  scene.anya.pending = null;
}

// ---------- GES-2 WHITE PROSPEKT & EXHIBITS PIXEL ART ----------

function drawPodium(ctx, x, y, w = 36, h = 24) {
  ctx.fillStyle = 'rgba(130, 142, 160, 0.28)';
  ctx.fillRect(x - w / 2 - 2, y + 6, w + 4, 6);
  ctx.fillStyle = '#e4e8ef';
  ctx.fillRect(x - w / 2, y - h + 8, w, h);
  ctx.fillStyle = '#f8f9fc';
  ctx.fillRect(x - w / 2, y - h + 6, w, 4);
  ctx.strokeStyle = '#cbd3df';
  ctx.lineWidth = 1;
  ctx.strokeRect(x - w / 2 + 0.5, y - h + 6.5, w - 1, h + 1);
}

export function renderGes2Scene(ctx, scene, tick, isDay11Done) {
  ctx.imageSmoothingEnabled = false;

  // 1. Iconic Bright White GES-2 Skylight Atrium (Renzo Piano architecture!)
  const wallGrad = ctx.createLinearGradient(0, 0, 0, 152);
  wallGrad.addColorStop(0, '#eef3f9');
  wallGrad.addColorStop(1, '#f9fafc');
  ctx.fillStyle = wallGrad;
  ctx.fillRect(0, 0, 480, 154);

  // Overhead white steel roof trusses & skylight grid
  ctx.strokeStyle = '#d4dde9';
  ctx.lineWidth = 1;
  for (let x = 0; x <= 480; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 42);
    ctx.stroke();
  }
  ctx.fillStyle = '#dfe6f0';
  ctx.fillRect(0, 40, 480, 4);

  // Iconic GES-2 signature BLUE ventilation pipes running across the ceiling!
  ctx.fillStyle = '#2d6cdf';
  ctx.fillRect(0, 14, 480, 5);
  ctx.fillStyle = '#5c93f5';
  ctx.fillRect(0, 15, 480, 2);
  ctx.fillStyle = '#255cc4';
  ctx.fillRect(62, 14, 6, 138);
  ctx.fillRect(386, 14, 6, 138);

  // Birch Grove glimpse through the tall arched window on the far left!
  ctx.fillStyle = '#dce8f5';
  ctx.fillRect(10, 48, 42, 96);
  ctx.strokeStyle = '#b9c6d8';
  ctx.strokeRect(10.5, 48.5, 41, 95);
  for (const bx of [18, 30, 42]) {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(bx, 56, 3, 86);
    ctx.fillStyle = '#38404d';
    ctx.fillRect(bx, 68, 2, 2);
    ctx.fillRect(bx + 1, 92, 2, 2);
    ctx.fillRect(bx, 118, 2, 2);
  }

  // Exhibition title typography on the white back wall!
  ctx.fillStyle = '#1b2434';
  ctx.font = 'bold 8px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('ГЭС-2  ·  ВЕЩИ, ИДОЛЫ, БАНАНЫ  ·  20 000 ЛЕТ СКУЛЬПТУРЫ', 226, 62);
  ctx.fillStyle = '#6c7a91';
  ctx.font = '6px Inter, sans-serif';
  ctx.fillText('Аня была в субботу · Никита был вчера — разминулись на 5 дней', 226, 73);

  // 2. Clean Pale-Grey Prospekt Floor
  ctx.fillStyle = '#e7ebf2';
  ctx.fillRect(0, 152, 480, 118);
  ctx.fillStyle = '#d3dae6';
  ctx.fillRect(0, 152, 480, 2);
  // Subtle concrete floor joints
  ctx.fillStyle = 'rgba(165, 176, 194, 0.35)';
  for (let fx = 48; fx < 480; fx += 64) {
    ctx.fillRect(fx, 154, 1, 116);
  }

  // 3. SIX REAL EXHIBITS OF "THINGS, IDOLS, BANANAS"!

  // Exhibit 1: Paleolithic Venus (20,000 years old) in glass vitrine
  drawPodium(ctx, 80, 154, 28, 22);
  ctx.fillStyle = 'rgba(180, 215, 245, 0.25)';
  ctx.fillRect(70, 116, 20, 22);
  ctx.strokeStyle = '#9bb5d4';
  ctx.strokeRect(70.5, 116.5, 19, 21);
  ctx.fillStyle = '#d4c3a3';
  ctx.fillRect(78, 121, 4, 4);
  ctx.fillRect(76, 125, 8, 6);
  ctx.fillRect(77, 131, 6, 5);
  ctx.fillStyle = '#536078';
  ctx.font = '5px Inter, sans-serif';
  ctx.fillText('ВЕНЕРА', 80, 148);

  // Exhibit 2 (OBJECT #10): Joseph Beuys "Felt Suit" in tall glass vitrine (1-to-1 from photo!)
  drawPodium(ctx, 146, 154, 34, 22);
  // Tall glass display case
  ctx.fillStyle = 'rgba(204, 228, 248, 0.28)';
  ctx.fillRect(132, 92, 28, 46);
  ctx.strokeStyle = '#8fa9c7';
  ctx.strokeRect(132.5, 92.5, 27, 45);
  // Wooden coat hanger inside vitrine!
  ctx.strokeStyle = '#b07b48';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(146, 97);
  ctx.lineTo(139, 102);
  ctx.lineTo(153, 102);
  ctx.closePath();
  ctx.stroke();
  // Grey-brown felt jacket & wide felt trousers hanging inside!
  ctx.fillStyle = '#6e6559';
  ctx.fillRect(138, 102, 16, 14); // jacket
  ctx.fillStyle = '#5c544a';
  ctx.fillRect(145, 102, 2, 14); // lapel seam
  ctx.fillStyle = '#7c7366';
  ctx.fillRect(140, 116, 5, 18); // left pant leg
  ctx.fillRect(147, 116, 5, 18); // right pant leg
  // Little "10" + yellow star on white plinth (just like the real photo!)
  ctx.fillStyle = '#2b3444';
  ctx.font = 'bold 5px Inter, sans-serif';
  ctx.fillText('10', 142, 148);
  ctx.fillStyle = '#f2c94c';
  ctx.fillRect(149, 144, 3, 3);
  ctx.fillStyle = '#536078';
  ctx.font = '5px Inter, sans-serif';
  ctx.fillText('БОЙС', 146, 156);

  // Exhibit 3: "Stoned Fox" (Упоротый лис) sitting on its iconic wooden chair!
  drawPodium(ctx, 214, 154, 36, 22);
  ctx.fillStyle = '#7c4d2b';
  ctx.fillRect(206, 120, 3, 18);
  ctx.fillRect(206, 130, 14, 3);
  ctx.fillRect(217, 133, 2, 5);
  ctx.fillStyle = '#d9702c';
  ctx.fillRect(209, 122, 9, 9);
  ctx.fillRect(210, 115, 8, 7);
  ctx.fillRect(210, 112, 2, 3);
  ctx.fillRect(216, 112, 2, 3);
  ctx.fillStyle = '#fff3e0';
  ctx.fillRect(212, 124, 4, 5);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(211, 117, 3, 3);
  ctx.fillRect(215, 117, 3, 3);
  ctx.fillStyle = '#18141c';
  ctx.fillRect(212, 118, 1, 1);
  ctx.fillRect(216, 118, 1, 1);
  ctx.fillStyle = '#536078';
  ctx.fillText('УПОРОТЫЙ ЛИС', 214, 148);

  // Exhibit 4: "Big Clay #4" (Большая глина № 4) by Urs Fischer!
  drawPodium(ctx, 282, 154, 34, 22);
  ctx.fillStyle = '#adb7c4';
  ctx.fillRect(273, 126, 18, 12);
  ctx.fillRect(275, 118, 13, 10);
  ctx.fillRect(278, 112, 8, 7);
  ctx.fillStyle = '#d8e0eb';
  ctx.fillRect(275, 127, 6, 4);
  ctx.fillRect(282, 120, 5, 4);
  ctx.fillRect(279, 113, 4, 3);
  ctx.fillStyle = '#536078';
  ctx.fillText('ГЛИНА №4', 282, 148);

  // Exhibit 5: Mini Peter I Monument by Tsereteli!
  drawPodium(ctx, 344, 154, 32, 22);
  ctx.fillStyle = '#6b5344';
  ctx.fillRect(334, 129, 20, 8);
  ctx.fillStyle = '#8c6e58';
  ctx.fillRect(343, 112, 2, 18);
  ctx.fillStyle = '#c4a882';
  ctx.fillRect(337, 116, 14, 8);
  ctx.fillStyle = '#4a3a2f';
  ctx.fillRect(342, 108, 4, 5);
  ctx.fillStyle = '#536078';
  ctx.fillText('ПЁТР I', 344, 148);

  // Exhibit 5 (RIGHT WALL FEATURE): Maurizio Cattelan's "Comedian" — BANANA DUCT-TAPED TO THE WALL!
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(398, 92, 52, 56);
  ctx.strokeStyle = '#d0d8e4';
  ctx.strokeRect(398.5, 92.5, 51, 55);
  // Yellow banana on wall
  ctx.fillStyle = '#f8d02a';
  ctx.fillRect(414, 122, 16, 5);
  ctx.fillRect(426, 115, 6, 8);
  ctx.fillRect(412, 119, 5, 4);
  ctx.fillStyle = '#6b4420';
  ctx.fillRect(411, 118, 2, 2);
  ctx.fillRect(430, 113, 2, 3);
  // Iconic silver duct tape across the banana!
  ctx.fillStyle = '#aeb8c6';
  ctx.beginPath();
  ctx.moveTo(418, 108);
  ctx.lineTo(424, 107);
  ctx.lineTo(429, 134);
  ctx.lineTo(423, 135);
  ctx.closePath();
  ctx.fill();
  // Museum velvet rope in front of the $6.2M Banana
  ctx.fillStyle = '#d4a64a';
  ctx.fillRect(401, 146, 2, 10);
  ctx.fillRect(445, 146, 2, 10);
  ctx.strokeStyle = '#c83232';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(402, 148);
  ctx.quadraticCurveTo(424, 155, 446, 148);
  ctx.stroke();

  // Prominent pulsing button above the $6.2M Banana!
  const bob = Math.round(Math.sin(tick * 0.14) * 2.5);
  const pulse = Math.floor(tick / 16) % 2 === 0;
  const btnW = 108;
  const btnH = 18;
  const bx = Math.round(422 - btnW / 2);
  const by = 62 + bob;

  ctx.fillStyle = isDay11Done ? 'rgba(92, 232, 168, 0.28)' : 'rgba(255, 209, 102, 0.45)';
  ctx.fillRect(bx - 3, by - 3, btnW + 6, btnH + 6);
  ctx.fillStyle = isDay11Done ? '#1b5e3c' : pulse ? '#d98a16' : '#b86f0b';
  ctx.fillRect(bx, by, btnW, btnH);
  ctx.strokeStyle = '#fff3b0';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(bx + 0.5, by + 0.5, btnW - 1, btnH - 1);
  ctx.fillStyle = '#ffffff';
  ctx.font = '5.5px "Press Start 2P", monospace';
  ctx.textAlign = 'center';
  ctx.fillText(isDay11Done ? '★ БАНАН ЕЩЁ РАЗ' : '🍌 ПРИКЛЕИТЬ!', 422, by + 12);
  ctx.fillStyle = '#ffd166';
  ctx.beginPath();
  ctx.moveTo(418, by + btnH + 2);
  ctx.lineTo(426, by + btnH + 2);
  ctx.lineTo(422, by + btnH + 7);
  ctx.closePath();
  ctx.fill();

  // Exit sign bottom-left
  ctx.fillStyle = 'rgba(20, 32, 54, 0.88)';
  ctx.fillRect(10, 240, 68, 14);
  ctx.strokeStyle = '#9ec5fe';
  ctx.lineWidth = 1;
  ctx.strokeRect(10.5, 240.5, 67, 13);
  ctx.fillStyle = '#d8ebff';
  ctx.font = '5px "Press Start 2P", monospace';
  ctx.fillText('← НА ДОРОГУ', 44, 249);

  // 4. Depth-sorted characters: Anya (Saturday), Paper Lion, and translucent "Yesterday Nikita"!
  const actors = [
    {
      y: scene.ghostNikita.y,
      draw: () => {
        ctx.save();
        ctx.globalAlpha = 0.52;
        drawNikitaSprite(ctx, scene.ghostNikita.x, scene.ghostNikita.y, scene.ghostNikita.walkFrame, scene.ghostNikita.dir);
        ctx.restore();
        ctx.fillStyle = 'rgba(20, 36, 68, 0.72)';
        ctx.fillRect(Math.round(scene.ghostNikita.x - 28), Math.round(scene.ghostNikita.y - 31), 56, 8);
        ctx.fillStyle = '#9ec5fe';
        ctx.font = '4.5px "Press Start 2P", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('НИКИТА·ВЧЕРА', Math.round(scene.ghostNikita.x), Math.round(scene.ghostNikita.y - 25));
      },
    },
    { y: scene.lion.y, draw: () => drawPaperLionSprite(ctx, scene.lion.x, scene.lion.y, tick) },
    { y: scene.anya.y, draw: () => drawAnyaSprite(ctx, scene.anya.x, scene.anya.y, scene.anya.walkFrame, scene.anya.dir) },
  ];
  actors.sort((a, b) => a.y - b.y);
  for (const act of actors) act.draw();

  // Click destination ripple
  if (scene.anya.targetX !== null && scene.anya.targetY !== null) {
    ctx.strokeStyle = 'rgba(45, 108, 223, 0.75)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(scene.anya.targetX, scene.anya.targetY, 4 + Math.sin(tick * 0.2) * 1.5, 0, Math.PI * 2);
    ctx.stroke();
  }
}
