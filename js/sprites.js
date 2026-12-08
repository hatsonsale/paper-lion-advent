// Richer To the Moon / RPG Maker XP inspired pixel-art sprites, buildings & portraits

export function drawAnyaSprite(ctx, x, y, walkFrame, dir = 1) {
  const px = Math.round(x);
  const py = Math.round(y);
  const bob = walkFrame % 2 === 1 ? -1 : 0;

  ctx.save();
  ctx.translate(px, py);

  // Soft elliptical shadow on snow
  ctx.fillStyle = 'rgba(18, 28, 56, 0.38)';
  ctx.fillRect(-5, 2, 10, 3);
  ctx.fillRect(-4, 1, 8, 1);

  // Boots
  ctx.fillStyle = '#231d26';
  const leftStep = walkFrame === 1 ? -1 : 0;
  const rightStep = walkFrame === 3 ? -1 : 0;
  ctx.fillRect(-3, 0 + leftStep, 2, 3);
  ctx.fillRect(1, 0 + rightStep, 2, 3);

  // Cozy dark winter coat with subtle highlight & hemline
  ctx.fillStyle = '#1f2336';
  ctx.fillRect(-5, -9 + bob, 10, 10);
  ctx.fillStyle = '#2f3550';
  ctx.fillRect(-4, -8 + bob, 8, 8);
  ctx.fillStyle = '#3d4566';
  ctx.fillRect(-3, -8 + bob, 2, 7);

  // Warm patterned scarf (subtle nod to photo 1's terracotta/ochre pattern)
  ctx.fillStyle = '#c8643c';
  ctx.fillRect(-4, -10 + bob, 8, 3);
  ctx.fillStyle = '#ebba66';
  ctx.fillRect(-2, -10 + bob, 2, 2);
  ctx.fillRect(2, -9 + bob, 2, 3);

  // Flowing golden-chestnut / auburn hair (back layer)
  ctx.fillStyle = '#6b3e24';
  ctx.fillRect(-6, -18 + bob, 12, 11);
  ctx.fillStyle = '#8f5934';
  ctx.fillRect(-6, -16 + bob, 2, 9);
  ctx.fillRect(4, -16 + bob, 2, 9);

  // Face
  ctx.fillStyle = '#f5d4be';
  ctx.fillRect(-4, -17 + bob, 8, 7);

  // Rosy cheeks in winter
  ctx.fillStyle = 'rgba(226, 128, 118, 0.48)';
  ctx.fillRect(-4, -13 + bob, 2, 1);
  ctx.fillRect(2, -13 + bob, 2, 1);

  // Hazel eyes
  ctx.fillStyle = '#3b2519';
  const eyeShift = dir > 0 ? 1 : 0;
  ctx.fillRect(-3 + eyeShift, -15 + bob, 1, 2);
  ctx.fillRect(1 + eyeShift, -15 + bob, 1, 2);

  // Top & side hair bangs (warm chestnut with golden sheen)
  ctx.fillStyle = '#854f2d';
  ctx.fillRect(-5, -19 + bob, 10, 3);
  ctx.fillStyle = '#b5784a';
  ctx.fillRect(-3, -19 + bob, 5, 1);
  ctx.fillRect(-5, -17 + bob, 2, 4);
  ctx.fillRect(3, -17 + bob, 2, 3);

  // Iconic Emerald & Crimson Elf Hat with golden jingle bell (matching her new winter avatar!)
  ctx.fillStyle = '#a82c2c'; // red crown trim
  ctx.fillRect(-5, -21 + bob, 10, 2);
  ctx.fillStyle = '#f2c85b'; // tiny gold bells on trim
  ctx.fillRect(-4, -21 + bob, 1, 1);
  ctx.fillRect(0, -22 + bob, 1, 1);
  ctx.fillRect(3, -21 + bob, 1, 1);
  ctx.fillStyle = '#244d38'; // deep emerald velvet hat
  ctx.fillRect(-4, -24 + bob, 8, 3);
  ctx.fillRect(-2, -26 + bob, 5, 2);
  ctx.fillStyle = '#336b4d';
  ctx.fillRect(-3, -24 + bob, 4, 2);
  ctx.fillStyle = '#244d38';
  ctx.fillRect(3, -25 + bob, 2, 2); // drooping elf tip
  ctx.fillStyle = '#f2c85b';
  ctx.fillRect(4, -24 + bob, 2, 2); // golden jingle bell!

  ctx.restore();
}

export function drawPaperLionSprite(ctx, x, y, tick) {
  const px = Math.round(x);
  const py = Math.round(y);
  const hop = Math.abs(Math.sin(tick * 0.12)) > 0.72 ? -1 : 0;

  ctx.save();
  ctx.translate(px, py);

  // Shadow
  ctx.fillStyle = 'rgba(18, 28, 56, 0.32)';
  ctx.fillRect(-4, 1, 8, 2);

  // Paper body (origami warm ivory/ochre)
  ctx.fillStyle = '#f5e7cc';
  ctx.fillRect(-4, -5 + hop, 8, 5);
  ctx.fillStyle = '#e5cfa5';
  ctx.fillRect(-3, -4 + hop, 6, 3);

  // Origami mane (terracotta gold)
  ctx.fillStyle = '#d98c45';
  ctx.fillRect(-5, -9 + hop, 10, 6);
  ctx.fillStyle = '#f2bc64';
  ctx.fillRect(-4, -8 + hop, 8, 4);

  // Face
  ctx.fillStyle = '#fcf4e3';
  ctx.fillRect(-3, -8 + hop, 6, 4);

  // Tiny eyes & nose
  ctx.fillStyle = '#2d221c';
  ctx.fillRect(-2, -7 + hop, 1, 1);
  ctx.fillRect(1, -7 + hop, 1, 1);
  ctx.fillStyle = '#c45b3e';
  ctx.fillRect(0, -6 + hop, 1, 1);

  // Tiny origami tail
  ctx.fillStyle = '#d98c45';
  ctx.fillRect(4, -5 + hop, 2, 2);

  ctx.restore();
}

export function drawNikitaSprite(ctx, x, y, walkFrame, dir = 1) {
  const px = Math.round(x);
  const py = Math.round(y);
  const bob = walkFrame % 2 === 1 ? -1 : 0;

  ctx.save();
  ctx.translate(px, py);

  // Soft shadow
  ctx.fillStyle = 'rgba(18, 28, 56, 0.36)';
  ctx.fillRect(-5, 2, 10, 3);

  // Sneakers/boots
  ctx.fillStyle = '#252630';
  const leftStep = walkFrame === 1 ? -1 : 0;
  const rightStep = walkFrame === 3 ? -1 : 0;
  ctx.fillRect(-3, 0 + leftStep, 2, 3);
  ctx.fillRect(1, 0 + rightStep, 2, 3);

  // Cozy light-grey hoodie (matching Nikita's photo!)
  ctx.fillStyle = '#9aa1ad';
  ctx.fillRect(-5, -9 + bob, 10, 10);
  ctx.fillStyle = '#c8cdd6';
  ctx.fillRect(-4, -8 + bob, 8, 8);
  // Hood collar & tiny drawstrings
  ctx.fillStyle = '#d8dde6';
  ctx.fillRect(-4, -10 + bob, 8, 2);
  ctx.fillStyle = '#8b929e';
  ctx.fillRect(-2, -8 + bob, 1, 4);
  ctx.fillRect(1, -8 + bob, 1, 4);

  // Face
  ctx.fillStyle = '#f2cfb8';
  ctx.fillRect(-4, -17 + bob, 8, 7);

  // Eyes & subtle mustache
  ctx.fillStyle = '#2d2420';
  const eyeShift = dir > 0 ? 1 : 0;
  ctx.fillRect(-3 + eyeShift, -15 + bob, 1, 2);
  ctx.fillRect(1 + eyeShift, -15 + bob, 1, 2);
  ctx.fillStyle = '#8c6b4e';
  ctx.fillRect(-2, -12 + bob, 4, 1);

  // Short sandy-blonde hair
  ctx.fillStyle = '#b89468';
  ctx.fillRect(-4, -20 + bob, 8, 3);
  ctx.fillStyle = '#d4b285';
  ctx.fillRect(-3, -20 + bob, 5, 2);

  ctx.restore();
}

export function drawLadybugSprite(ctx, x, y, tick, singing = true) {
  const px = Math.round(x);
  const py = Math.round(y);
  const wingFlap = Math.floor(tick / 4) % 2 === 0;

  ctx.save();
  ctx.translate(px, py);

  // Tiny shadow far below on snow
  ctx.fillStyle = 'rgba(18, 28, 56, 0.25)';
  ctx.fillRect(-3, 8, 6, 2);

  // Fluttering translucent wings
  ctx.fillStyle = 'rgba(235, 245, 255, 0.85)';
  if (wingFlap) {
    ctx.fillRect(-7, -5, 4, 2);
    ctx.fillRect(3, -5, 4, 2);
  } else {
    ctx.fillRect(-6, -2, 3, 2);
    ctx.fillRect(3, -2, 3, 2);
  }

  // Red shell
  ctx.fillStyle = '#d93b3b';
  ctx.fillRect(-3, -4, 6, 5);
  ctx.fillStyle = '#ff5e57';
  ctx.fillRect(-2, -4, 4, 2);

  // Black head & classic ladybug dots
  ctx.fillStyle = '#181824';
  ctx.fillRect(-2, -6, 4, 2);
  ctx.fillRect(0, -4, 1, 5); // center wing seam
  ctx.fillRect(-2, -3, 1, 1);
  ctx.fillRect(2, -3, 1, 1);
  ctx.fillRect(-2, -1, 1, 1);
  ctx.fillRect(2, -1, 1, 1);

  // Tiny antennae
  ctx.fillRect(-2, -7, 1, 1);
  ctx.fillRect(1, -7, 1, 1);

  // Floating musical note when singing
  if (singing) {
    const notePhase = (tick % 48) / 48;
    const ny = Math.round(-10 - notePhase * 9);
    const nx = Math.round(5 + Math.sin(tick * 0.14) * 2);
    const alpha = Math.sin(notePhase * Math.PI);
    ctx.fillStyle = `rgba(255, 232, 148, ${alpha.toFixed(2)})`;
    ctx.fillRect(nx, ny, 2, 2);
    ctx.fillRect(nx + 1, ny - 3, 1, 3);
    ctx.fillRect(nx + 1, ny - 3, 3, 1);
  }

  ctx.restore();
}

export function drawWoodenFence(ctx, x, y, count = 4) {
  ctx.save();
  ctx.translate(x, y);
  for (let i = 0; i < count; i++) {
    const px = i * 12;
    // Shadow
    ctx.fillStyle = 'rgba(26, 38, 68, 0.28)';
    ctx.fillRect(px, 6, 12, 2);
    // Horizontal rails
    if (i < count - 1) {
      ctx.fillStyle = '#5c4333';
      ctx.fillRect(px + 2, 1, 10, 2);
      ctx.fillRect(px + 2, 4, 10, 2);
    }
    // Post
    ctx.fillStyle = '#4a3528';
    ctx.fillRect(px, -2, 3, 9);
    ctx.fillStyle = '#6e513e';
    ctx.fillRect(px, -2, 1, 8);
    // Snow cap on post
    ctx.fillStyle = '#eef5ff';
    ctx.fillRect(px - 1, -3, 5, 2);
  }
  ctx.restore();
}

export function drawSnowBench(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = 'rgba(26, 38, 68, 0.3)';
  ctx.fillRect(-10, 5, 20, 3);
  // Legs
  ctx.fillStyle = '#2d3348';
  ctx.fillRect(-8, 1, 2, 5);
  ctx.fillRect(6, 1, 2, 5);
  // Wooden slats
  ctx.fillStyle = '#6b4b38';
  ctx.fillRect(-10, -4, 20, 3);
  ctx.fillStyle = '#855f47';
  ctx.fillRect(-10, 0, 20, 3);
  // Snow dusting
  ctx.fillStyle = '#eef5ff';
  ctx.fillRect(-9, -5, 18, 2);
  ctx.fillRect(-8, -1, 12, 1);
  ctx.restore();
}

export function drawSignpost(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = 'rgba(26, 38, 68, 0.3)';
  ctx.fillRect(-3, 2, 6, 2);
  ctx.fillStyle = '#573d2d';
  ctx.fillRect(-1, -11, 2, 14);
  ctx.fillStyle = '#7c5942';
  ctx.fillRect(-7, -10, 14, 5);
  ctx.fillStyle = '#4a3325';
  ctx.fillRect(-5, -8, 10, 1);
  ctx.fillStyle = '#eef5ff';
  ctx.fillRect(-7, -11, 14, 1);
  ctx.restore();
}

export function drawPigeonPuddle(ctx, x, y, tick) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  // Deep navy-indigo puddle (matching the drawing!)
  ctx.fillStyle = '#1d164a';
  ctx.fillRect(-14, -4, 28, 9);
  ctx.fillRect(-11, -7, 22, 15);
  ctx.fillRect(-7, -9, 14, 18);

  // Subtle animated water ripples
  const rippleShift = Math.floor(tick / 20) % 2;
  ctx.fillStyle = '#3c347a';
  ctx.fillRect(-8 + rippleShift, 3, 6, 1);
  ctx.fillRect(2 - rippleShift, 4, 5, 1);
  ctx.fillRect(-10, -3, 2, 1);

  // Pink pigeon feet standing in the puddle
  ctx.fillStyle = '#e88b76';
  ctx.fillRect(-3, 0, 1, 3);
  ctx.fillRect(-4, 2, 3, 1);
  ctx.fillRect(0, 0, 1, 3);
  ctx.fillRect(-1, 2, 3, 1);

  // White-grey pigeon body (gentle head bob)
  const bob = Math.floor(tick / 24) % 2;
  ctx.fillStyle = '#d9dce6';
  ctx.fillRect(-5, -4, 10, 5);
  ctx.fillRect(4, -3, 5, 3); // tail
  ctx.fillStyle = '#aeb4c4';
  ctx.fillRect(1, -3, 4, 2); // wing stripe
  ctx.fillRect(6, -2, 3, 2);

  // Iridescent green/lavender neck sheen
  ctx.fillStyle = '#8abf9e';
  ctx.fillRect(-6, -6 + bob, 3, 2);

  // Head, yellow eye & tiny beak
  ctx.fillStyle = '#e6e9f2';
  ctx.fillRect(-8, -8 + bob, 5, 4);
  ctx.fillStyle = '#f2b84b';
  ctx.fillRect(-7, -7 + bob, 2, 2);
  ctx.fillStyle = '#181824';
  ctx.fillRect(-7, -7 + bob, 1, 1);
  ctx.fillStyle = '#4a4a5e';
  ctx.fillRect(-9, -6 + bob, 1, 1);

  ctx.restore();
}

export function drawPanelka(ctx, x, y, tick) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  // Snow shadow under concrete block
  ctx.fillStyle = 'rgba(18, 28, 56, 0.36)';
  ctx.fillRect(-4, 72, 76, 6);

  // Post-Soviet concrete panel block (панелька в духе треков Хаски!)
  ctx.fillStyle = '#535b6e';
  ctx.fillRect(0, 4, 68, 70);
  ctx.fillStyle = '#646d82';
  ctx.fillRect(2, 6, 64, 66);

  // Concrete panel grid seams
  ctx.fillStyle = '#474f61';
  for (let py = 18; py < 72; py += 14) {
    ctx.fillRect(2, py, 64, 1);
  }
  for (let px = 18; px < 66; px += 16) {
    ctx.fillRect(px, 6, 1, 66);
  }

  // Thick snow roof + antenna on top
  ctx.fillStyle = '#3c4354';
  ctx.fillRect(14, -6, 1, 10);
  ctx.fillRect(10, -4, 9, 1);
  ctx.fillStyle = '#eef5ff';
  ctx.fillRect(-2, 1, 72, 5);
  ctx.fillStyle = '#b4c8e8';
  ctx.fillRect(-2, 5, 72, 2);

  // Apartment windows (some dark, some warm amber, one moody TV-blue)
  const windows = [
    [6, 10, '#ffe094'], [22, 10, '#2a3245'], [38, 10, '#2a3245'], [54, 10, '#ffd478'],
    [6, 24, '#2a3245'], [22, 24, '#7aa4e8'], [38, 24, '#ffe094'], [54, 24, '#2a3245'],
    [6, 38, '#ffe094'], [22, 38, '#2a3245'],
    [6, 52, '#2a3245'], [22, 52, '#ffd478'],
  ];
  for (const [wx, wy, col] of windows) {
    ctx.fillStyle = '#202636';
    ctx.fillRect(wx - 1, wy - 1, 10, 9);
    ctx.fillStyle = col;
    ctx.fillRect(wx, wy, 8, 7);
    ctx.fillStyle = '#202636';
    ctx.fillRect(wx + 3, wy, 1, 7);
  }

  // Bright red-and-yellow pixel poster "Топ-6% Хаски" pasted on the concrete wall!
  const pulse = Math.sin(tick * 0.08) * 0.15 + 0.85;
  ctx.fillStyle = '#18141c';
  ctx.fillRect(36, 36, 26, 32);
  ctx.fillStyle = `rgba(232, 34, 28, ${pulse.toFixed(2)})`;
  ctx.fillRect(37, 37, 24, 30);
  // Yellow "6%" / "ХАСКИ" header stripes on poster
  ctx.fillStyle = '#ffe93b';
  ctx.fillRect(39, 39, 20, 3);
  ctx.fillRect(41, 44, 16, 4);
  // Silhouette in white/black balaclava at bottom of poster
  ctx.fillStyle = '#f2ede6';
  ctx.fillRect(44, 50, 10, 10);
  ctx.fillStyle = '#261e1c';
  ctx.fillRect(46, 52, 6, 6);
  ctx.fillRect(40, 60, 18, 7);

  ctx.restore();
}

export function drawTinyRoadFence(ctx, x, y, climbed, tick) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  // Dramatic heavy shadow on snow
  ctx.fillStyle = 'rgba(14, 22, 46, 0.45)';
  ctx.fillRect(-30, 4, 60, 5);

  // Hilariously GIANT, towering "impenetrable" fortress-fence across the path!
  // Thick stone/wood base wall
  ctx.fillStyle = '#3a2a24';
  ctx.fillRect(-28, -24, 56, 29);
  ctx.fillStyle = '#523b31';
  ctx.fillRect(-26, -22, 52, 25);

  // Heavy horizontal iron/wood beams
  ctx.fillStyle = '#261c19';
  ctx.fillRect(-28, -18, 56, 3);
  ctx.fillRect(-28, -8, 56, 3);

  // Tall vertical spiked posts
  const postXs = [-26, -16, -6, 4, 14, 24];
  for (const px of postXs) {
    ctx.fillStyle = '#2e201b';
    ctx.fillRect(px, -31, 4, 36);
    ctx.fillStyle = '#6b4e3f';
    ctx.fillRect(px + 1, -30, 1, 34);
    // Pointy top + snow cap
    ctx.fillStyle = '#eef5ff';
    ctx.fillRect(px, -33, 4, 2);
  }

  // Dramatic warning badge before Anya vaults over it
  if (!climbed) {
    const bob = Math.round(Math.sin(tick * 0.1) * 2);
    ctx.fillStyle = 'rgba(10, 16, 36, 0.9)';
    ctx.fillRect(-30, -47 + bob, 60, 10);
    ctx.fillStyle = '#ff9d76';
    ctx.font = '6px "Press Start 2P", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('ЗАБОРИЩЕ!', 0, -40 + bob);
  }

  ctx.restore();
}

export function drawDafoeMonument(ctx, x, y, tick) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  // Shadow on snow
  ctx.fillStyle = 'rgba(18, 28, 56, 0.36)';
  ctx.fillRect(-16, 14, 32, 5);

  // Solemn stone pedestal (2 tiers)
  ctx.fillStyle = '#5a6378';
  ctx.fillRect(-14, 8, 28, 7);
  ctx.fillStyle = '#747f96';
  ctx.fillRect(-12, -4, 24, 13);
  ctx.fillStyle = '#8b97b0';
  ctx.fillRect(-11, -3, 18, 10);

  // Golden plaque on pedestal
  ctx.fillStyle = '#d9b15f';
  ctx.fillRect(-6, 1, 12, 4);
  ctx.fillStyle = '#5c4620';
  ctx.fillRect(-4, 2, 8, 1);

  // Sculpted stone bust of Willem Dafoe (expressive cheekbones & iconic grin!)
  // Shoulders
  ctx.fillStyle = '#9aa5bc';
  ctx.fillRect(-9, -11, 18, 7);
  ctx.fillStyle = '#b4bfd4';
  ctx.fillRect(-8, -10, 14, 5);

  // Head
  ctx.fillStyle = '#a8b3c9';
  ctx.fillRect(-6, -24, 12, 13);
  ctx.fillStyle = '#c5cfe3';
  ctx.fillRect(-5, -23, 10, 11);

  // Swept-back stone hair + snow dusting
  ctx.fillStyle = '#7e89a1';
  ctx.fillRect(-7, -26, 14, 4);
  ctx.fillStyle = '#eef5ff';
  ctx.fillRect(-5, -27, 10, 2);

  // Iconic expressive brow, deep-set eyes, sculpted cheekbones & knowing grin
  ctx.fillStyle = '#4f586e';
  ctx.fillRect(-4, -20, 3, 1);
  ctx.fillRect(1, -20, 3, 1);
  ctx.fillRect(-3, -18, 2, 2);
  ctx.fillRect(2, -18, 2, 2);
  // Cheekbone shadows
  ctx.fillStyle = '#8d98b0';
  ctx.fillRect(-5, -16, 2, 2);
  ctx.fillRect(3, -16, 2, 2);
  // Iconic wide grin
  ctx.fillStyle = '#4f586e';
  ctx.fillRect(-3, -14, 6, 1);
  ctx.fillRect(-4, -15, 1, 1);
  ctx.fillRect(3, -15, 1, 1);

  // Subtle museum sparkle
  if (Math.floor(tick / 28) % 2 === 0) {
    ctx.fillStyle = '#fff3b8';
    ctx.fillRect(8, -25, 2, 2);
  }

  ctx.restore();
}

export function drawSnowmanSpot(ctx, x, y, built, tick) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  if (!built) {
    // Sparkling snow pile inviting Anya to build a snowman
    ctx.fillStyle = '#b6cae8';
    ctx.fillRect(-10, -2, 20, 6);
    ctx.fillStyle = '#f2f7ff';
    ctx.fillRect(-8, -5, 16, 6);
    ctx.fillRect(-5, -7, 10, 3);

    const bob = Math.round(Math.sin(tick * 0.1) * 2);
    ctx.fillStyle = 'rgba(10, 16, 36, 0.82)';
    ctx.fillRect(-26, -21 + bob, 52, 9);
    ctx.fillStyle = '#ffe8a8';
    ctx.font = '5px "Press Start 2P", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('СНЕГОВИК?', 0, -14 + bob);
  } else {
    // Built cozy pixel snowman!
    ctx.fillStyle = 'rgba(20, 32, 62, 0.34)';
    ctx.fillRect(-9, 2, 18, 4);

    // Bottom snowball
    ctx.fillStyle = '#d4e2f7';
    ctx.fillRect(-7, -7, 14, 10);
    ctx.fillStyle = '#f5f9ff';
    ctx.fillRect(-6, -8, 12, 9);

    // Stick arms
    ctx.fillStyle = '#5c402d';
    ctx.fillRect(-11, -13, 5, 1);
    ctx.fillRect(-12, -14, 2, 1);
    ctx.fillRect(6, -13, 5, 1);
    ctx.fillRect(10, -14, 2, 1);

    // Middle snowball + buttons
    ctx.fillStyle = '#d4e2f7';
    ctx.fillRect(-5, -15, 10, 8);
    ctx.fillStyle = '#f5f9ff';
    ctx.fillRect(-4, -15, 8, 7);
    ctx.fillStyle = '#25283a';
    ctx.fillRect(-1, -13, 2, 1);
    ctx.fillRect(-1, -10, 2, 1);

    // Cozy terracotta scarf
    ctx.fillStyle = '#c85b42';
    ctx.fillRect(-5, -16, 10, 2);
    ctx.fillRect(2, -15, 2, 4);

    // Head + eyes + carrot nose
    ctx.fillStyle = '#f5f9ff';
    ctx.fillRect(-4, -22, 8, 6);
    ctx.fillStyle = '#1b1d2b';
    ctx.fillRect(-2, -20, 1, 1);
    ctx.fillRect(1, -20, 1, 1);
    ctx.fillStyle = '#e87a38';
    ctx.fillRect(0, -19, 3, 1);

    // Cute tiny red bucket/hat
    ctx.fillStyle = '#36466b';
    ctx.fillRect(-4, -24, 8, 2);
    ctx.fillRect(-3, -27, 6, 3);
  }

  ctx.restore();
}

export function drawSnowAngelSpot(ctx, x, y, made, tick) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  if (!made) {
    // Pristine sparkling snow patch inviting Anya to make a snow angel
    ctx.fillStyle = '#eef5ff';
    ctx.fillRect(-13, -7, 26, 14);
    ctx.fillStyle = '#d5e4fa';
    ctx.fillRect(-11, -5, 22, 10);

    if (Math.floor(tick / 16) % 2 === 0) {
      ctx.fillStyle = '#fff5b8';
      ctx.fillRect(-7, -3, 2, 2);
      ctx.fillRect(6, 2, 2, 2);
    }

    const bob = Math.round(Math.sin(tick * 0.1 + 1.2) * 2);
    ctx.fillStyle = 'rgba(10, 16, 36, 0.82)';
    ctx.fillRect(-22, -20 + bob, 44, 9);
    ctx.fillStyle = '#ffe8a8';
    ctx.font = '5px "Press Start 2P", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('АНГЕЛ?', 0, -13 + bob);
  } else {
    // Pressed-in snow angel silhouette with shaded snow wings & halo!
    // Outer raised snow rim
    ctx.fillStyle = '#f2f7ff';
    ctx.fillRect(-15, -9, 30, 19);

    // Shaded indented wings (soft icy blue)
    ctx.fillStyle = '#9bb4db';
    // Left wing
    ctx.fillRect(-13, -4, 9, 8);
    ctx.fillRect(-11, -6, 6, 3);
    ctx.fillRect(-10, 3, 5, 3);
    // Right wing
    ctx.fillRect(4, -4, 9, 8);
    ctx.fillRect(5, -6, 6, 3);
    ctx.fillRect(5, 3, 5, 3);
    // Head + body/dress imprint
    ctx.fillRect(-3, -8, 6, 5);
    ctx.fillRect(-3, -2, 6, 6);
    ctx.fillRect(-5, 4, 10, 5);

    // Deeper inner snow shadow
    ctx.fillStyle = '#849ec9';
    ctx.fillRect(-11, -2, 6, 4);
    ctx.fillRect(5, -2, 6, 4);
    ctx.fillRect(-2, -6, 4, 2);
    ctx.fillRect(-2, 0, 4, 6);

    // Cute tiny golden pixel halo floating slightly above!
    if (Math.floor(tick / 20) % 2 === 0) {
      ctx.fillStyle = '#ffe599';
      ctx.fillRect(-3, -11, 6, 1);
    }
  }

  ctx.restore();
}

export function drawGrandpaStove(ctx, x, y, tick) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  // Warm flickering fire glow on snow around the potbelly stove
  const pulse = 0.25 + 0.08 * Math.sin(tick * 0.16);
  const glow = ctx.createRadialGradient(-8, -4, 2, -8, -4, 22);
  glow.addColorStop(0, `rgba(255, 168, 72, ${pulse.toFixed(2)})`);
  glow.addColorStop(1, 'rgba(255, 168, 72, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(-8, -4, 22, 0, Math.PI * 2);
  ctx.fill();

  // Scattered envelopes/letters in the snow
  const letters = [[-2, 7], [6, 9], [13, 6], [17, 10], [2, 11]];
  for (const [lx, ly] of letters) {
    ctx.fillStyle = '#e8e2d5';
    ctx.fillRect(lx, ly, 5, 4);
    ctx.fillStyle = '#a89f8f';
    ctx.fillRect(lx + 1, ly + 1, 3, 1);
  }

  // Cast-iron potbelly stove (буржуйка) + tall chimney pipe on left
  ctx.fillStyle = '#242733';
  ctx.fillRect(-17, -24, 3, 18); // tall pipe
  ctx.fillRect(-15, -8, 4, 2);   // elbow into stove
  ctx.fillStyle = '#313645';
  ctx.fillRect(-13, -12, 10, 14);
  ctx.fillStyle = '#1f222e';
  ctx.fillRect(-14, 2, 2, 3);    // legs
  ctx.fillRect(-4, 2, 2, 3);
  // Warm flickering orange fire slit in stove
  ctx.fillStyle = Math.floor(tick / 8) % 2 === 0 ? '#ff9d3b' : '#ffd266';
  ctx.fillRect(-10, -4, 4, 3);

  // Wooden bench on right
  ctx.fillStyle = '#5c4232';
  ctx.fillRect(4, 1, 14, 3);
  ctx.fillRect(5, 4, 2, 4);
  ctx.fillRect(15, 4, 2, 4);

  // Sitting bearded grandpa warming himself by the stove!
  ctx.fillStyle = '#333640';
  ctx.fillRect(6, -8, 8, 9);   // dark coat torso
  ctx.fillRect(2, -1, 7, 4);   // seated legs
  ctx.fillRect(1, 3, 4, 2);    // boots
  // White shirt front
  ctx.fillStyle = '#ece6da';
  ctx.fillRect(6, -7, 2, 5);
  // Head + iconic white beard + side hair
  ctx.fillStyle = '#f0ccb4';
  ctx.fillRect(5, -15, 7, 6);
  ctx.fillStyle = '#e6e8f0';
  ctx.fillRect(4, -10, 6, 4);  // beard!
  ctx.fillRect(10, -14, 3, 3); // grey hair tuft
  // Tiny eye looking at the stove
  ctx.fillStyle = '#22222b';
  ctx.fillRect(6, -13, 1, 1);

  ctx.restore();
}

// ---------- FESTIVE NEW YEAR DECORATIONS & LIVING WINTER ANIMATIONS ----------

export function drawFestiveTree(ctx, x, y, tick) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  // Warm holiday glow around tree
  const glow = ctx.createRadialGradient(0, -14, 2, 0, -14, 22);
  glow.addColorStop(0, 'rgba(255, 224, 130, 0.28)');
  glow.addColorStop(1, 'rgba(255, 224, 130, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, -14, 22, 0, Math.PI * 2);
  ctx.fill();

  // Base pine tree
  drawPineTree(ctx, 0, 0);

  // Twinkling colorful fairy lights on the boughs!
  const lights = [
    [-5, -5, '#ff595e'], [3, -4, '#ffca3a'], [-2, -10, '#8ac926'],
    [4, -10, '#4cc9f0'], [-3, -16, '#ffca3a'], [2, -15, '#ff595e'],
  ];
  for (let i = 0; i < lights.length; i++) {
    const [lx, ly, col] = lights[i];
    const on = (Math.floor(tick / 14) + i) % 3 !== 0;
    ctx.fillStyle = on ? col : '#2a3d38';
    ctx.fillRect(lx, ly, 2, 2);
  }

  // Glowing golden star on top!
  const starPulse = Math.floor(tick / 16) % 2 === 0;
  ctx.fillStyle = starPulse ? '#fff6bd' : '#f4cf7a';
  ctx.fillRect(-1, -28, 3, 3);
  ctx.fillRect(0, -29, 1, 5);
  ctx.fillRect(-2, -27, 5, 1);

  ctx.restore();
}

export function drawStringLights(ctx, x1, y1, x2, y2, tick) {
  ctx.save();
  // Dark sagging wire
  ctx.strokeStyle = 'rgba(24, 30, 48, 0.72)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2 + 10;
  ctx.quadraticCurveTo(mx, my, x2, y2);
  ctx.stroke();

  // Twinkling warm & festive bulbs along the curve
  const colors = ['#ffe082', '#ff7b7b', '#8ce99a', '#80d8ff'];
  const count = 9;
  for (let i = 1; i < count; i++) {
    const t = i / count;
    const bx = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * mx + t * t * x2;
    const by = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * my + t * t * y2;
    const bright = (Math.floor(tick / 16) + i) % 2 === 0;
    const col = colors[i % colors.length];
    if (bright) {
      ctx.fillStyle = 'rgba(255, 232, 160, 0.35)';
      ctx.fillRect(Math.round(bx - 2), Math.round(by - 1), 5, 5);
    }
    ctx.fillStyle = bright ? col : '#786e5c';
    ctx.fillRect(Math.round(bx), Math.round(by), 2, 2);
  }
  ctx.restore();
}

export function drawSnowballKids(ctx, x, y, tick) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  // Cycle: 0..49 kid A throws right; 50..99 kid B throws left
  const phase = tick % 100;
  const aThrow = phase < 12 ? -1 : 0;
  const bThrow = phase >= 50 && phase < 62 ? -1 : 0;

  // Kid 1 (left, red jacket & beanie)
  ctx.fillStyle = 'rgba(18, 28, 56, 0.3)';
  ctx.fillRect(-26, 2, 8, 2);
  ctx.fillStyle = '#c84646';
  ctx.fillRect(-25, -6, 6, 7);
  ctx.fillStyle = '#f2cfb8';
  ctx.fillRect(-24, -10, 4, 4);
  ctx.fillStyle = '#4c8bc4'; // blue beanie
  ctx.fillRect(-25, -12, 6, 2);
  ctx.fillStyle = '#c84646';
  ctx.fillRect(-19, -5 + aThrow, 3, 2); // arm

  // Kid 2 (right, teal jacket & yellow beanie)
  ctx.fillStyle = 'rgba(18, 28, 56, 0.3)';
  ctx.fillRect(18, 2, 8, 2);
  ctx.fillStyle = '#387a6b';
  ctx.fillRect(19, -6, 6, 7);
  ctx.fillStyle = '#f2cfb8';
  ctx.fillRect(20, -10, 4, 4);
  ctx.fillStyle = '#f2c14e'; // yellow beanie
  ctx.fillRect(19, -12, 6, 2);
  ctx.fillStyle = '#387a6b';
  ctx.fillRect(16, -5 + bThrow, 3, 2); // arm

  // Arcing snowball flying back and forth!
  if (phase < 46) {
    const t = phase / 45;
    const sx = -18 + t * 36;
    const sy = -7 - Math.sin(t * Math.PI) * 14;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(Math.round(sx), Math.round(sy), 3, 3);
  } else if (phase >= 50 && phase < 96) {
    const t = (phase - 50) / 45;
    const sx = 18 - t * 36;
    const sy = -7 - Math.sin(t * Math.PI) * 14;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(Math.round(sx), Math.round(sy), 3, 3);
  } else {
    // Tiny snow impact puff!
    const puffX = phase < 50 ? 18 : -18;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.fillRect(puffX - 2, -9, 2, 2);
    ctx.fillRect(puffX + 2, -11, 2, 2);
    ctx.fillRect(puffX, -6, 2, 2);
  }

  ctx.restore();
}

export function drawSledder(ctx, baseX, baseY, tick) {
  // Smooth looping sled ride from right to left across a snowy meadow!
  const cycle = (tick % 260) / 260;
  const x = Math.round(baseX + 74 - cycle * 148);
  const y = Math.round(baseY + Math.sin(cycle * Math.PI) * 8);
  const scarfWave = Math.floor(tick / 8) % 2;

  ctx.save();
  ctx.translate(x, y);

  // Snow spray behind sled runners
  ctx.fillStyle = 'rgba(240, 248, 255, 0.85)';
  ctx.fillRect(9, 1, 2, 2);
  ctx.fillRect(13, -1 + scarfWave, 2, 2);
  ctx.fillRect(16, 2, 1, 1);

  // Wooden sled with curved runners
  ctx.fillStyle = '#5c3c28';
  ctx.fillRect(-9, 1, 18, 2);
  ctx.fillStyle = '#8c5e3c';
  ctx.fillRect(-7, -1, 14, 2);
  ctx.fillRect(-10, -1, 2, 2); // curved front tip

  // Bundled-up rider leaning forward with trailing red scarf!
  ctx.fillStyle = '#48609c';
  ctx.fillRect(-4, -7, 8, 6);
  ctx.fillStyle = '#f2cfb8';
  ctx.fillRect(-4, -11, 5, 4);
  ctx.fillStyle = '#e04f4f'; // red hat + trailing scarf
  ctx.fillRect(-5, -13, 6, 2);
  ctx.fillRect(3, -8 + scarfWave, 6, 2);
  ctx.fillRect(8, -9 + (1 - scarfWave), 3, 2);

  ctx.restore();
}

export function drawBuilding(ctx, type, x, y, lit, tick) {
  ctx.save();
  ctx.translate(x, y);

  if (type === 'cinema') {
    // Ground snow shadow
    ctx.fillStyle = 'rgba(24, 36, 66, 0.32)';
    ctx.fillRect(-4, 54, 82, 6);

    // Кинотеатр «Сноб»
    ctx.fillStyle = '#262038';
    ctx.fillRect(0, 12, 74, 44);
    ctx.fillStyle = '#362e4d';
    ctx.fillRect(2, 14, 70, 40);
    // Subtle brick/panel texture
    ctx.fillStyle = '#2d2642';
    for (let ry = 18; ry < 52; ry += 6) {
      ctx.fillRect(3, ry, 68, 1);
    }

    // Thick snow roof with shadow underside
    ctx.fillStyle = '#eef5ff';
    ctx.fillRect(-3, 6, 80, 7);
    ctx.fillStyle = '#b4c8e8';
    ctx.fillRect(-3, 12, 80, 3);

    // Marquee sign
    ctx.fillStyle = '#181426';
    ctx.fillRect(10, 18, 54, 13);
    for (let i = 0; i < 9; i++) {
      const blink = lit && (Math.floor(tick / 18) + i) % 2 === 0;
      ctx.fillStyle = blink ? '#fff5c2' : (lit ? '#e0a24b' : '#554c40');
      ctx.fillRect(12 + i * 6, 19, 2, 2);
      ctx.fillRect(12 + i * 6, 28, 2, 2);
    }

    // Poster boxes & warm entrance
    ctx.fillStyle = lit ? '#f2b863' : '#4a435a';
    ctx.fillRect(12, 35, 14, 15);
    ctx.fillStyle = '#1a1626';
    ctx.fillRect(32, 36, 14, 20);
    ctx.fillStyle = lit ? '#ffe2a3' : '#3a354a';
    ctx.fillRect(35, 39, 8, 9);
    ctx.fillStyle = lit ? '#de785c' : '#4a435a';
    ctx.fillRect(52, 35, 12, 15);
  } else if (type === 'editorial') {
    ctx.fillStyle = 'rgba(24, 36, 66, 0.32)';
    ctx.fillRect(-4, 50, 76, 6);

    // Ночная редакция
    ctx.fillStyle = '#1f2b45';
    ctx.fillRect(0, 10, 68, 42);
    ctx.fillStyle = '#2c3c5e';
    ctx.fillRect(2, 12, 64, 38);

    // Chimney
    ctx.fillStyle = '#404d73';
    ctx.fillRect(50, -2, 8, 12);
    ctx.fillStyle = '#eef5ff';
    ctx.fillRect(49, -3, 10, 2);

    // Snow roof
    ctx.fillStyle = '#eef5ff';
    ctx.fillRect(-3, 5, 74, 6);
    ctx.fillStyle = '#b4c8e8';
    ctx.fillRect(-3, 10, 74, 2);

    // Warm desk-lamp windows
    const winCol = lit ? '#ffe094' : '#3b4a6b';
    ctx.fillStyle = winCol;
    ctx.fillRect(10, 19, 14, 12);
    ctx.fillRect(44, 19, 14, 12);
    if (lit) {
      // Soft amber sill glow
      ctx.fillStyle = 'rgba(255, 224, 148, 0.25)';
      ctx.fillRect(8, 31, 18, 4);
      ctx.fillRect(42, 31, 18, 4);
    }
    ctx.fillStyle = '#1f2b45';
    ctx.fillRect(16, 19, 2, 12);
    ctx.fillRect(10, 24, 14, 2);
    ctx.fillRect(50, 19, 2, 12);
    ctx.fillRect(44, 24, 14, 2);

    // Door
    ctx.fillStyle = '#182036';
    ctx.fillRect(29, 34, 11, 18);
    ctx.fillStyle = '#e5aa52';
    ctx.fillRect(37, 42, 2, 2);
  } else if (type === 'bookshop') {
    ctx.fillStyle = 'rgba(24, 36, 66, 0.32)';
    ctx.fillRect(-4, 54, 82, 6);

    // Книжная лавка «Бумажный лев»
    ctx.fillStyle = '#452a28';
    ctx.fillRect(0, 12, 74, 44);
    ctx.fillStyle = '#5e3a36';
    ctx.fillRect(2, 14, 70, 40);

    // Snow-capped roof
    ctx.fillStyle = '#eef5ff';
    ctx.fillRect(-3, 6, 80, 6);
    ctx.fillStyle = '#b8cce8';
    ctx.fillRect(-3, 11, 80, 3);

    // Warm bookstore display window with colorful tiny books
    ctx.fillStyle = lit ? '#ffe4a6' : '#4a3d3b';
    ctx.fillRect(8, 22, 34, 22);
    if (lit) {
      const bookColors = ['#c95b45', '#3d7068', '#d99a48', '#566494', '#b84a62'];
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = bookColors[i % bookColors.length];
        ctx.fillRect(11 + i * 5, 34, 3, 8);
        ctx.fillStyle = bookColors[(i + 2) % bookColors.length];
        ctx.fillRect(11 + i * 5, 25, 3, 7);
      }
      ctx.fillStyle = 'rgba(255, 228, 166, 0.24)';
      ctx.fillRect(6, 44, 38, 4);
    }

    // Golden Paper Lion sign above door
    ctx.fillStyle = '#f2be63';
    ctx.fillRect(52, 20, 10, 8);
    ctx.fillStyle = '#5e3a36';
    ctx.fillRect(54, 22, 6, 4);

    // Door
    ctx.fillStyle = '#2d1c1b';
    ctx.fillRect(50, 32, 14, 24);
    ctx.fillStyle = lit ? '#ffe094' : '#4a3d3b';
    ctx.fillRect(53, 35, 8, 9);
  } else if (type === 'coffee') {
    ctx.fillStyle = 'rgba(24, 36, 66, 0.3)';
    ctx.fillRect(-3, 46, 64, 5);

    // Кофейня на углу
    ctx.fillStyle = '#293836';
    ctx.fillRect(0, 12, 58, 36);
    ctx.fillStyle = '#384c49';
    ctx.fillRect(2, 14, 54, 32);

    // Striped awning
    for (let i = 0; i < 7; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#c85b49' : '#f5ebd8';
      ctx.fillRect(2 + i * 8, 20, 8, 5);
    }

    // Snow roof
    ctx.fillStyle = '#eef5ff';
    ctx.fillRect(-2, 7, 62, 5);
    ctx.fillStyle = '#b4c8e8';
    ctx.fillRect(-2, 11, 62, 2);

    // Window & door
    ctx.fillStyle = lit ? '#ffe3a3' : '#33403e';
    ctx.fillRect(8, 28, 22, 13);
    ctx.fillStyle = '#1d2625';
    ctx.fillRect(36, 28, 12, 20);
  } else if (type === 'lighthouse') {
    // Маяк Бумажного льва (To the Moon tribute!)
    ctx.fillStyle = '#222f4f';
    ctx.fillRect(-20, 48, 64, 20);
    ctx.fillStyle = '#dce8fa';
    ctx.fillRect(-22, 43, 68, 7);
    ctx.fillStyle = '#b0c5e6';
    ctx.fillRect(-22, 48, 68, 2);

    // Lighthouse tower with shading
    ctx.fillStyle = '#ebe3d5';
    ctx.fillRect(2, 12, 20, 34);
    ctx.fillStyle = '#cfc5b4';
    ctx.fillRect(16, 12, 6, 34);
    ctx.fillStyle = '#c85b49';
    ctx.fillRect(2, 18, 20, 6);
    ctx.fillRect(2, 30, 20, 6);

    // Lantern room
    ctx.fillStyle = '#182038';
    ctx.fillRect(0, 6, 24, 7);
    ctx.fillStyle = lit ? '#fff4b8' : '#535e78';
    ctx.fillRect(4, 7, 16, 5);

    // Dome roof
    ctx.fillStyle = '#c85b49';
    ctx.fillRect(3, 2, 18, 4);
    ctx.fillRect(8, 0, 8, 2);

    // Soft rotating lighthouse beam when lit
    if (lit) {
      const pulse = 0.24 + 0.1 * Math.sin(tick * 0.06);
      ctx.fillStyle = `rgba(255, 240, 174, ${pulse})`;
      ctx.beginPath();
      ctx.moveTo(12, 9);
      ctx.lineTo(-110, -22);
      ctx.lineTo(-110, 42);
      ctx.closePath();
      ctx.fill();
    }
  }

  ctx.restore();
}

export function drawPineTree(ctx, x, y, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  if (scale !== 1) ctx.scale(scale, scale);

  // Soft snow shadow under tree
  ctx.fillStyle = 'rgba(24, 38, 68, 0.34)';
  ctx.fillRect(-9, 3, 18, 4);

  // Trunk
  ctx.fillStyle = '#473024';
  ctx.fillRect(-2, -1, 4, 6);

  // Deep shadow evergreen tiers (RPG Maker XP layered pine feel)
  ctx.fillStyle = '#15312e';
  ctx.fillRect(-10, -7, 20, 7);
  ctx.fillRect(-8, -13, 16, 7);
  ctx.fillRect(-6, -19, 12, 7);
  ctx.fillRect(-3, -24, 6, 6);

  // Lit teal-green left foliage
  ctx.fillStyle = '#214d46';
  ctx.fillRect(-9, -7, 14, 5);
  ctx.fillRect(-7, -13, 11, 5);
  ctx.fillRect(-5, -19, 8, 5);
  ctx.fillRect(-2, -23, 3, 4);

  // Plump snow-draped boughs
  ctx.fillStyle = '#b4c9e8';
  ctx.fillRect(-9, -7, 18, 2);
  ctx.fillRect(-7, -13, 14, 2);
  ctx.fillRect(-5, -19, 10, 2);

  ctx.fillStyle = '#eef5ff';
  ctx.fillRect(-8, -8, 15, 2);
  ctx.fillRect(-6, -14, 11, 2);
  ctx.fillRect(-4, -20, 7, 2);
  ctx.fillRect(-2, -25, 4, 2);

  ctx.restore();
}

export function drawPortrait(canvas, speaker) {
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, 64, 64);

  // Starry midnight backdrop (echoing photo 3!)
  ctx.fillStyle = '#121933';
  ctx.fillRect(0, 0, 64, 64);
  ctx.fillStyle = '#f4cf7a';
  ctx.fillRect(8, 10, 2, 2);
  ctx.fillRect(52, 12, 2, 2);
  ctx.fillRect(14, 24, 1, 1);
  ctx.fillRect(50, 28, 2, 2);
  ctx.fillStyle = '#dbe8ff';
  ctx.fillRect(46, 8, 1, 1);
  ctx.fillRect(12, 16, 1, 1);

  if (speaker === 'anya') {
    // Shoulders / cozy dark sweater + warm scarf
    ctx.fillStyle = '#23273a';
    ctx.fillRect(14, 48, 36, 16);
    ctx.fillStyle = '#c8643c';
    ctx.fillRect(20, 46, 24, 6);
    ctx.fillStyle = '#ebba66';
    ctx.fillRect(24, 47, 4, 4);
    ctx.fillRect(36, 47, 4, 4);

    // Long golden-chestnut hair (back)
    ctx.fillStyle = '#6b3e24';
    ctx.fillRect(14, 14, 36, 38);
    ctx.fillStyle = '#8f5934';
    ctx.fillRect(16, 16, 32, 34);

    // Neck & face
    ctx.fillStyle = '#e8c0a8';
    ctx.fillRect(28, 40, 8, 8);
    ctx.fillStyle = '#f5d5c0';
    ctx.fillRect(20, 18, 24, 24);
    ctx.fillRect(22, 42, 20, 2);

    // Side-parted hair bangs & warm highlights
    ctx.fillStyle = '#7c4c2c';
    ctx.fillRect(18, 12, 28, 8);
    ctx.fillStyle = '#b07446';
    ctx.fillRect(22, 13, 16, 3);
    ctx.fillStyle = '#7c4c2c';
    ctx.fillRect(18, 18, 5, 16);
    ctx.fillRect(41, 18, 5, 14);

    // Emerald & Crimson Elf Hat with golden jingle bells + pointed elf ear!
    ctx.fillStyle = '#f5d5c0';
    ctx.fillRect(15, 25, 5, 3); // cute pointed elf ear on left!
    ctx.fillRect(13, 24, 3, 2);
    ctx.fillStyle = '#a82c2c'; // red jagged elf crown trim
    ctx.fillRect(17, 11, 30, 5);
    ctx.fillRect(20, 9, 4, 3);
    ctx.fillRect(30, 8, 4, 4);
    ctx.fillRect(40, 9, 4, 3);
    // Golden jingle bells along the crown points
    ctx.fillStyle = '#f5cf6b';
    ctx.fillRect(21, 9, 2, 2);
    ctx.fillRect(31, 8, 2, 2);
    ctx.fillRect(41, 9, 2, 2);
    // Deep emerald velvet hat + drooping tip with golden bell
    ctx.fillStyle = '#1f4532';
    ctx.fillRect(19, 4, 26, 6);
    ctx.fillRect(24, 1, 16, 4);
    ctx.fillStyle = '#2f6349';
    ctx.fillRect(21, 5, 16, 4);
    ctx.fillStyle = '#1f4532';
    ctx.fillRect(44, 5, 6, 6);
    ctx.fillStyle = '#f5cf6b';
    ctx.fillRect(47, 10, 5, 5); // golden bell!

    // Eyebrows
    ctx.fillStyle = '#704429';
    ctx.fillRect(23, 25, 6, 2);
    ctx.fillRect(35, 25, 6, 2);

    // Warm hazel eyes
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(24, 28, 5, 4);
    ctx.fillRect(35, 28, 5, 4);
    ctx.fillStyle = '#4a2f1e';
    ctx.fillRect(26, 28, 3, 4);
    ctx.fillRect(37, 28, 3, 4);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(26, 28, 1, 1);
    ctx.fillRect(37, 28, 1, 1);

    // Subtle blush & gentle ironic smile
    ctx.fillStyle = 'rgba(224, 126, 114, 0.42)';
    ctx.fillRect(22, 34, 4, 2);
    ctx.fillRect(38, 34, 4, 2);
    ctx.fillStyle = '#c47b6c';
    ctx.fillRect(28, 37, 8, 2);
    ctx.fillRect(36, 36, 2, 1);
  } else if (speaker === 'lion') {
    // Origami Paper Lion portrait
    ctx.fillStyle = '#d98c45';
    ctx.fillRect(12, 14, 40, 38);
    ctx.fillStyle = '#f2bc64';
    ctx.fillRect(16, 18, 32, 30);
    // Paper fold ears
    ctx.fillStyle = '#e5cfa5';
    ctx.fillRect(16, 12, 8, 8);
    ctx.fillRect(40, 12, 8, 8);
    // Face
    ctx.fillStyle = '#fcf4e3';
    ctx.fillRect(20, 22, 24, 22);
    // Eyes & nose
    ctx.fillStyle = '#2d221c';
    ctx.fillRect(24, 28, 4, 4);
    ctx.fillRect(36, 28, 4, 4);
    ctx.fillStyle = '#c45b3e';
    ctx.fillRect(30, 34, 4, 3);
    ctx.fillStyle = '#2d221c';
    ctx.fillRect(28, 38, 8, 2);
  } else if (speaker === 'ladybug') {
    // Cute pixel Ladybug ("Беспилотник Бога") portrait with floating musical notes
    // Translucent wings
    ctx.fillStyle = 'rgba(220, 238, 255, 0.72)';
    ctx.fillRect(8, 22, 12, 12);
    ctx.fillRect(44, 22, 12, 12);
    // Red domed shell
    ctx.fillStyle = '#c93232';
    ctx.fillRect(18, 24, 28, 24);
    ctx.fillRect(22, 20, 20, 30);
    ctx.fillStyle = '#f0544f';
    ctx.fillRect(22, 22, 18, 12);
    // Center seam & spots
    ctx.fillStyle = '#181826';
    ctx.fillRect(31, 24, 2, 24);
    ctx.fillRect(23, 28, 4, 4);
    ctx.fillRect(37, 28, 4, 4);
    ctx.fillRect(24, 38, 4, 4);
    ctx.fillRect(36, 38, 4, 4);
    // Head & cute glowing eyes
    ctx.fillRect(24, 14, 16, 10);
    ctx.fillRect(24, 10, 2, 4);
    ctx.fillRect(38, 10, 2, 4);
    ctx.fillStyle = '#fff5d6';
    ctx.fillRect(27, 17, 3, 3);
    ctx.fillRect(34, 17, 3, 3);
    ctx.fillStyle = '#181826';
    ctx.fillRect(28, 18, 2, 2);
    ctx.fillRect(35, 18, 2, 2);
    // Golden musical notes
    ctx.fillStyle = '#f7d584';
    ctx.fillRect(12, 12, 3, 3);
    ctx.fillRect(14, 7, 1, 5);
    ctx.fillRect(14, 7, 4, 1);
    ctx.fillRect(49, 14, 3, 3);
    ctx.fillRect(51, 9, 1, 5);
  } else if (speaker === 'boss') {
    // Cute pixel Procrastination Boss
    ctx.fillStyle = '#5a4378';
    ctx.fillRect(14, 20, 36, 28);
    ctx.fillRect(18, 14, 28, 38);
    ctx.fillStyle = '#755a99';
    ctx.fillRect(18, 20, 28, 24);
    ctx.fillStyle = '#ffdf7a';
    ctx.fillRect(22, 28, 6, 4);
    ctx.fillRect(36, 28, 6, 4);
    ctx.fillStyle = '#20152e';
    ctx.fillRect(24, 29, 2, 2);
    ctx.fillRect(38, 29, 2, 2);
    ctx.fillStyle = '#20152e';
    ctx.fillRect(27, 38, 10, 3);
  } else {
    // Nikita portrait (sandy-blonde hair, subtle mustache/stubble, light-grey hoodie, no glasses)
    // Light grey hoodie shoulders & hood collar
    ctx.fillStyle = '#a8aeb8';
    ctx.fillRect(10, 48, 44, 16);
    ctx.fillStyle = '#c8cdd6';
    ctx.fillRect(12, 49, 40, 15);
    // Cozy hood rim around neck
    ctx.fillStyle = '#8e95a1';
    ctx.fillRect(18, 44, 28, 7);
    ctx.fillStyle = '#d4d9e2';
    ctx.fillRect(20, 45, 24, 5);
    // Hoodie drawstrings
    ctx.fillStyle = '#9aa1ad';
    ctx.fillRect(26, 51, 2, 11);
    ctx.fillRect(36, 51, 2, 11);

    // Neck
    ctx.fillStyle = '#dfbaa2';
    ctx.fillRect(27, 41, 10, 7);

    // Ears
    ctx.fillStyle = '#e5bfa7';
    ctx.fillRect(18, 27, 3, 7);
    ctx.fillRect(43, 27, 3, 7);

    // Face shape
    ctx.fillStyle = '#f2cfb8';
    ctx.fillRect(21, 18, 22, 23);
    ctx.fillRect(23, 41, 18, 2);

    // Short sandy-blonde hair (textured, slightly swept)
    ctx.fillStyle = '#a88760';
    ctx.fillRect(20, 12, 24, 7);
    ctx.fillRect(19, 16, 3, 11);
    ctx.fillRect(42, 16, 3, 11);
    ctx.fillStyle = '#c9a679';
    ctx.fillRect(22, 11, 18, 4);
    ctx.fillRect(25, 10, 10, 2);
    ctx.fillStyle = '#dfc095';
    ctx.fillRect(26, 12, 8, 2);
    // Natural hairline
    ctx.fillStyle = '#f2cfb8';
    ctx.fillRect(23, 17, 18, 4);

    // Eyebrows
    ctx.fillStyle = '#7d6247';
    ctx.fillRect(24, 25, 5, 2);
    ctx.fillRect(35, 25, 5, 2);

    // Eyes (no glasses!)
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(24, 28, 5, 3);
    ctx.fillRect(35, 28, 5, 3);
    ctx.fillStyle = '#2d2420';
    ctx.fillRect(26, 28, 3, 3);
    ctx.fillRect(36, 28, 3, 3);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(26, 28, 1, 1);
    ctx.fillRect(36, 28, 1, 1);

    // Nose shadow
    ctx.fillStyle = '#d9b197';
    ctx.fillRect(31, 30, 2, 4);

    // Subtle mustache & light chin stubble
    ctx.fillStyle = 'rgba(130, 98, 70, 0.45)';
    ctx.fillRect(23, 39, 18, 4);
    ctx.fillStyle = '#8c6b4e';
    ctx.fillRect(27, 36, 10, 2);

    // Calm friendly smile
    ctx.fillStyle = '#b87668';
    ctx.fillRect(29, 38, 6, 1);
  }
}
