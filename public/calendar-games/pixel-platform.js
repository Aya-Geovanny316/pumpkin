(function () {
  const ASSET = '../ratitas-pixel-pack/';
  const SAVE_KEY = 'ratitas-pixel-adventure-v1';
  const W = 480;
  const H = 270;
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

  const levelNames = [
    'Primeros pasos', 'Sendero nevado', 'El bosque congelado',
    'Entre los regalos', 'Sobre los tejados', 'La fábrica de juguetes',
    'Entre la niebla', 'El río misterioso', 'La montaña nocturna',
    'Camino hacia la luna', 'Lluvia de estrellas', 'El cielo de cristal',
    'El laberinto del corazón', 'El último desafío', 'Finalmente juntos'
  ];
  const worlds = ['snow', 'snow', 'snow', 'village', 'village', 'village', 'forks', 'forks', 'forks', 'sky', 'sky', 'sky', 'home', 'home', 'home'];
  const spriteFiles = { player: ASSET + 'sprites/player.png', partner: ASSET + 'sprites/partner.png' };
  const itemFiles = { heart: ASSET + 'items/heart.png', gold: ASSET + 'items/gold_heart.png', key: ASSET + 'items/key.png', star: ASSET + 'items/star.png' };
  const backgrounds = {
    snow: ['snow_sky.png', 'snow_far.png', 'snow_near.png'],
    village: ['village_sky.png', 'village_far.png', 'village_near.png'],
    forks: ['forks_sky.png', 'forks_far.png', 'forks_near.png'],
    sky: ['sky_sky.png', 'sky_far.png', 'sky_near.png'],
    home: ['home_sky.png', 'home_far.png', 'home_near.png']
  };

  const loadImage = src => { const image = new Image(); image.src = src; return image; };
  const images = Object.fromEntries(Object.entries(spriteFiles).map(([key, src]) => [key, loadImage(src)]));
  const itemImages = Object.fromEntries(Object.entries(itemFiles).map(([key, src]) => [key, loadImage(src)]));
  const tileImages = Object.fromEntries(['wood', 'ice', 'breakable', 'cloud', 'stone'].map(tile => [tile, loadImage(ASSET + 'tiles/' + tile + '.png')]));
  const backgroundImages = Object.fromEntries(Object.entries(backgrounds).map(([world, files]) => [world, files.map(file => loadImage(ASSET + 'backgrounds/' + file))]));

  const makeLevel = index => {
    const world = worlds[index - 1];
    const platforms = [{ x: 0, y: 232, w: 122, h: 16, kind: world === 'sky' ? 'cloud' : 'solid' }];
    const count = 7 + Math.min(4, Math.floor(index / 4));
    for (let i = 1; i < count; i += 1) {
      const gap = index === 6 ? 16 + ((i * 7) % 14) : 24 + ((index * 13 + i * 17) % 34);
      const previous = platforms[i - 1];
      const height = index === 6 ? 232 - ((i * 17) % 42) : 232 - ((i * (index + 2) * 9) % 74);
      platforms.push({ x: previous.x + previous.w + gap, y: height, w: 82 + ((i * 19 + index) % 38), h: 16, kind: (index === 3 || index === 15 && i % 4 === 1) ? 'ice' : (index === 11 || index === 15 && i % 4 === 2) ? 'breakable' : world === 'sky' ? 'cloud' : 'solid', moving: i > 1 && i % 3 === 0 });
    }
    const last = platforms[platforms.length - 1];
    platforms.push({ x: last.x + last.w - 18, y: last.y, w: 150, h: 16, kind: world === 'sky' ? 'cloud' : 'solid' });
    const hearts = Array.from({ length: 3 }, (_, i) => ({ x: platforms[i + 1].x + 30, y: platforms[i + 1].y - 28, type: 'heart' }));
    hearts.push({ x: platforms[Math.min(5, platforms.length - 1)].x + 32, y: platforms[Math.min(5, platforms.length - 1)].y - 30, type: 'gold' });
    const keys = index >= 6 ? [{ x: platforms[2].x + 26, y: platforms[2].y - 25 }] : [];
      const hazards = platforms.slice(2, -1).filter((_, i) => i % 2 === 1).map((platform, hazardIndex) => ({ x: platform.x + platform.w - (index === 13 && hazardIndex === 1 ? 44 : 28), y: platform.y - 12, w: 24, h: 12 }));
    return { index, world, width: last.x + last.w + 170, platforms, hearts, keys, hazards, wind: index >= 10 && index <= 12 || index === 15, exit: { x: last.x + last.w + 65, y: last.y - 38 }, name: levelNames[index - 1] };
  };
  const levels = Array.from({ length: 15 }, (_, i) => makeLevel(i + 1));

  window.pixelPlatform = function pixelPlatform() {
    if (!document.querySelector('#ratitas-pixel-style')) {
      const style = document.createElement('style');
      style.id = 'ratitas-pixel-style';
      style.textContent = '.pixel-game-canvas{display:block;width:min(100%,960px);height:auto;aspect-ratio:16/9;image-rendering:pixelated;background:#171d46;border:2px solid #d9bc85;border-radius:10px;box-shadow:0 12px 30px rgba(0,0,0,.35);touch-action:none}.pixel-hud{margin:8px auto;color:#ffe4ef;font:700 14px Georgia;text-align:center}.pixel-controls{display:flex;justify-content:center;gap:8px;touch-action:none}.pixel-controls button{min-width:48px;min-height:44px;padding:8px 14px;border:1px solid #d68eae;border-radius:10px;background:#342143;color:#fff;touch-action:none;user-select:none}.pixel-back{display:block;margin:12px auto}.pixel-difficulty{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;margin:16px auto;padding:14px;border:1px solid rgba(240,190,215,.35);border-radius:14px;background:#261b35}.pixel-difficulty strong{flex-basis:100%;color:#ffe1ee}.pixel-difficulty__option{border:1px solid #a66b87;border-radius:10px;background:#43263c;color:#fff;padding:10px 14px}.pixel-difficulty__option.is-selected{border-color:#f4c27b;background:#70405b;box-shadow:0 0 0 2px rgba(244,194,123,.22)}.pixel-level-map{display:grid;grid-template-columns:repeat(5,minmax(44px,1fr));gap:8px;max-width:440px;margin:16px auto}.pixel-level{min-height:44px;border:1px solid #a66b87;border-radius:8px;background:#43263c;color:#fff;font-weight:700}.pixel-level.is-complete{border-color:#f4c27b;color:#ffe2a6}.pixel-level:disabled{opacity:.35;cursor:not-allowed}.pixel-progress{text-align:center;color:#e8c9d8}@media(max-width:560px){.pixel-game-canvas{width:100%}.pixel-level-map{grid-template-columns:repeat(5,1fr);gap:5px}.pixel-controls button{min-width:52px}}';
      document.head.append(style);
    }
    if (!document.querySelector('#ratitas-life-style')) {
      const lifeStyle = document.createElement('style');
      lifeStyle.id = 'ratitas-life-style';
      lifeStyle.textContent = '.pixel-lives{margin:4px auto 8px;color:#f6b2cf;font:700 16px Georgia;text-align:center;letter-spacing:3px;text-shadow:0 0 10px rgba(246,178,207,.45)}.pixel-final-card,.pixel-loss-card{max-width:520px;margin:12px auto;padding:14px 18px;border:1px solid #e8b5cd;border-radius:14px;background:linear-gradient(135deg,#3d234c,#6b3558);color:#ffe8f1;font:700 18px Georgia;text-align:center;box-shadow:0 8px 24px rgba(0,0,0,.25);animation:pixelFinalReveal .6s ease-out both}.pixel-loss-card{position:absolute;z-index:5;top:50%;left:50%;width:min(78%,520px);transform:translate(-50%,-50%);display:grid;gap:10px;margin:0;background:linear-gradient(135deg,#291d3a,#4b294c)}.pixel-final-card[hidden],.pixel-loss-card[hidden]{display:none}.pixel-loss-card span{font:400 14px sans-serif;color:#f0dce8}.pixel-loss-card button{margin:2px 4px;padding:10px 14px;border:1px solid #e8b5cd;border-radius:10px;background:#8d4d70;color:#fff;font-weight:700;cursor:pointer}.pixel-loss-card .pixel-loss-secondary{background:#342143}@keyframes pixelFinalReveal{from{opacity:0;transform:translate(-50%,-50%) scale(.96)}to{opacity:1;transform:translate(-50%,-50%) scale(1)}}';
      document.head.append(lifeStyle);
    }
    const host = document.querySelector('#game');
    if (!host) return;
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(SAVE_KEY) || '{}'); } catch (_) { saved = {}; }
    saved.unlocked = clamp(Number(saved.unlocked || 1), 1, 15);
    saved.completed = Array.isArray(saved.completed) ? saved.completed : [];
    saved.gold = Array.isArray(saved.gold) ? saved.gold : [];
    let difficulty = 'aventurero';
    let selected = clamp(Number(saved.selected || 1), 1, saved.unlocked);
    let cleanup = () => {};

    const persist = () => { saved.difficulty = difficulty; saved.selected = selected; localStorage.setItem(SAVE_KEY, JSON.stringify(saved)); };
    const button = (text, handler, className = '') => { const b = document.createElement('button'); b.type = 'button'; b.textContent = text; if (className) b.className = className; b.addEventListener('click', handler); return b; };

    const renderMap = () => {
      cleanup(); host.replaceChildren();
      host.style.position = 'relative';
      const title = document.createElement('h2'); title.textContent = 'Ratitas: Un camino hacia ti'; host.append(title);
      const intro = document.createElement('p'); intro.textContent = 'Una aventura pixel-art para encontrarnos al final del camino.'; host.append(intro);
      const difficultyBox = document.createElement('div'); difficultyBox.className = 'pixel-difficulty';
      const difficultyTitle = document.createElement('strong'); difficultyTitle.textContent = 'Elige tu aventura'; difficultyBox.append(difficultyTitle);
      [['romantico', 'Romántico', 'Vidas ilimitadas y saltos amables'], ['aventurero', 'Aventurero', 'Tres vidas y recorridos exigentes'], ['experto', 'Experto', 'Una vida y plataformas temporales']].forEach(([value, label, hint]) => {
        const option = button(label, () => { difficulty = value; persist(); renderMap(); }); option.className = 'pixel-difficulty__option' + (difficulty === value ? ' is-selected' : ''); option.title = hint; difficultyBox.append(option);
      });
      difficultyBox.hidden = true;
      difficultyBox.replaceChildren();
      host.append(difficultyBox);
      const mode = document.createElement('p'); mode.className = 'pixel-progress'; mode.textContent = 'Modo aventura · plataformas móviles · pinchos · llaves · viento'; host.append(mode);
      const map = document.createElement('div'); map.className = 'pixel-level-map';
      levels.forEach(level => {
        const b = button(String(level.index).padStart(2, '0'), () => { selected = level.index; persist(); play(level.index); });
        b.disabled = level.index > saved.unlocked; b.className = 'pixel-level' + (saved.completed.includes(level.index) ? ' is-complete' : ''); b.title = level.name; map.append(b);
      });
      host.append(map);
      const status = document.createElement('p'); status.className = 'pixel-progress'; status.textContent = `Niveles ${saved.unlocked}/15 · Corazones dorados ${saved.gold.length}/15`; host.append(status);
    };

    const play = levelNumber => {
      cleanup(); host.replaceChildren();
      const level = levels[levelNumber - 1];
      level.platforms.forEach(platform => { platform.baseY ??= platform.y; platform.y = platform.baseY; platform.broken = false; platform.breakTimer = 0; });
      const canvas = document.createElement('canvas'); canvas.width = W; canvas.height = H; canvas.className = 'pixel-game-canvas'; canvas.setAttribute('aria-label', level.name); host.append(canvas);
      host.style.position = 'relative';
      const finalCard = document.createElement('div'); finalCard.className = 'pixel-final-card'; finalCard.style.cssText = 'position:absolute;z-index:6;top:50%;left:50%;width:min(78%,520px);transform:translate(-50%,-50%);margin:0'; finalCard.hidden = true; host.append(finalCard);
      const lossCard = document.createElement('div'); lossCard.className = 'pixel-loss-card'; lossCard.hidden = true; lossCard.innerHTML = '<strong>Se acabaron las vidas</strong><span>Los caminos difíciles también nos llevan a las personas que amamos.</span>'; const retry = button('Reintentar nivel', () => play(level.index)); const choose = button('Seleccionar nivel', renderMap, 'pixel-loss-secondary'); lossCard.append(retry, choose); host.append(lossCard);
      const ctx = canvas.getContext('2d'); ctx.imageSmoothingEnabled = false;
      const hud = document.createElement('div'); hud.className = 'pixel-hud'; host.append(hud); const lifeCounter = document.createElement('div'); lifeCounter.className = 'pixel-lives'; host.append(lifeCounter); const status = hud;
      const controls = document.createElement('div'); controls.className = 'pixel-controls'; host.append(controls);
      const left = button('◀', null); const right = button('▶', null); const jump = button('▲', null); const dash = button('✦', null); [left, right, jump, dash].forEach(control => controls.append(control));
      const back = button('Mapa de niveles', renderMap, 'pixel-back'); host.append(back);
      const keys = new Set(); let raf = 0; let last = performance.now(); let accumulator = 0; let paused = false; let won = false; let camera = 0; let particles = [];
      const player = { x: 26, y: 184, w: 25, h: 34, vx: 0, vy: 0, grounded: false, coyote: 0, jumpBuffer: 0, jumps: 0, facing: 1, state: 'idle', frame: 0, frameTime: 0, dash: 0 };
      const collected = new Set(); const collectedKeys = new Set(); const movingOffsets = new Map(); const attempts = 3; let lives = attempts; let hazardCooldown = 0;
      const updateLifeCounter = () => { lifeCounter.textContent = 'Vidas: ' + '♥'.repeat(Math.max(0, lives)) + '♡'.repeat(Math.max(0, attempts - lives)); };
      updateLifeCounter();
      const input = { left: false, right: false, jump: false, dash: false };
      const setInput = (name, value) => { input[name] = value; if (value && name === 'jump') player.jumpBuffer = .12; };
      const pointer = (name, value, event) => { event.preventDefault(); event.currentTarget.setPointerCapture?.(event.pointerId); setInput(name, value); };
      [[left, 'left'], [right, 'right'], [jump, 'jump'], [dash, 'dash']].forEach(([control, name]) => { control.addEventListener('pointerdown', event => pointer(name, true, event)); ['pointerup', 'pointercancel', 'pointerleave'].forEach(type => control.addEventListener(type, event => pointer(name, false, event))); });
      const down = event => { if (['ArrowLeft', 'ArrowRight', 'ArrowUp', ' ', 'Shift', 'a', 'd', 'w'].includes(event.key)) event.preventDefault(); if (event.key === 'ArrowLeft' || event.key === 'a') input.left = true; if (event.key === 'ArrowRight' || event.key === 'd') input.right = true; if (event.key === 'ArrowUp' || event.key === 'w' || event.key === ' ') { input.jump = true; player.jumpBuffer = .12; } if (event.key === 'Shift') input.dash = true; if (event.key === 'p') paused = !paused; };
      const up = event => { if (event.key === 'ArrowLeft' || event.key === 'a') input.left = false; if (event.key === 'ArrowRight' || event.key === 'd') input.right = false; if (event.key === 'ArrowUp' || event.key === 'w' || event.key === ' ') input.jump = false; if (event.key === 'Shift') input.dash = false; };
      window.addEventListener('keydown', down); window.addEventListener('keyup', up); const blur = () => { keys.clear(); input.left = input.right = input.jump = input.dash = false; paused = true; }; window.addEventListener('blur', blur);
      const overlap = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
      const respawn = () => { level.platforms.forEach(platform => { if (platform.kind === 'breakable') { platform.broken = false; platform.breakTimer = 0; platform.y = platform.baseY ?? platform.y; } }); player.x = 26; player.y = 184; player.vx = 0; player.vy = 0; player.grounded = false; player.coyote = 0; player.jumpBuffer = 0; };
      const showLoss = () => { paused = true; lossCard.hidden = false; };
      const drawSprite = (image, state, x, y, flip = false) => { if (!image.complete || !image.naturalWidth) return; const rows = { idle: 0, run: 1, jump: 2, fall: 3, dash: 4, celebrate: 5 }; const row = rows[state] ?? 0; const frame = Math.floor(player.frame) % 6; ctx.save(); ctx.translate(Math.round(x - camera), Math.round(y)); if (flip) { ctx.scale(-1, 1); ctx.translate(-48, 0); } ctx.drawImage(image, frame * 48, row * 48, 48, 48, -11, -10, 48, 48); ctx.restore(); };
      const emit = (x, y, color) => { for (let i = 0; i < 4; i += 1) particles.push({ x, y, vx: (Math.random() - .5) * 35, vy: -20 - Math.random() * 30, life: .5, color }); };
      const drawBackground = () => { const layers = backgroundImages[level.world] || []; layers.forEach((image, i) => { if (!image.complete || !image.naturalWidth) return; const factor = [0.05, 0.25, 0.55][i]; const width = 480; const offset = -((camera * factor) % width); for (let x = offset - width; x < W + width; x += width) ctx.drawImage(image, Math.round(x), 0, width, 180); }); ctx.fillStyle = level.world === 'sky' ? '#d8b6ec' : '#c8e5e8'; for (let i = 0; i < 22; i += 1) { const x = ((i * 83 - camera * .12) % W + W) % W; const y = 20 + ((i * 37) % 150); ctx.fillRect(Math.round(x), y, 1, 2); } };
      const drawPlatform = p => { if (p === level.platforms[0]) { mechanics(); level.hazards.forEach(drawHazard); level.keys.forEach((key, index) => { if (!collectedKeys.has(index)) drawKey(key); }); } const x = Math.round((p.renderX ?? p.x) - camera); const tile = p.kind === 'ice' ? 'ice' : p.kind === 'breakable' ? 'breakable' : p.kind === 'cloud' ? 'cloud' : level.world === 'forks' ? 'stone' : 'wood'; const image = tileImages[tile]; if (image.complete && image.naturalWidth) { for (let tx = 0; tx < p.w; tx += 32) ctx.drawImage(image, x + tx, Math.round(p.y), 32, 32); } else { ctx.fillStyle = '#704f72'; ctx.fillRect(x, p.y, p.w, p.h); } };
      const drawItem = item => { if (collected.has(item)) return; const data = level.hearts[item]; const image = itemImages[data.type === 'gold' ? 'gold' : 'heart']; if (image.complete && image.naturalWidth) ctx.drawImage(image, Math.round(data.x - camera - 12), Math.round(data.y - 12), 24, 24); else { ctx.fillStyle = data.type === 'gold' ? '#ffe29c' : '#f69fc3'; ctx.fillRect(data.x - camera - 5, data.y - 5, 10, 10); } };
      const drawKey = key => { const image = itemImages.key; if (image.complete && image.naturalWidth) ctx.drawImage(image, Math.round(key.x - camera - 11), Math.round(key.y - 11), 22, 22); else { ctx.fillStyle = '#ffe39c'; ctx.fillRect(Math.round(key.x - camera - 5), Math.round(key.y - 5), 10, 10); } };
      const drawHazard = hazard => { const x = Math.round(hazard.x - camera); ctx.fillStyle = '#aeb4c2'; ctx.beginPath(); ctx.moveTo(x, hazard.y + hazard.h); ctx.lineTo(x + hazard.w / 2, hazard.y); ctx.lineTo(x + hazard.w, hazard.y + hazard.h); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#535968'; ctx.lineWidth = 2; ctx.stroke(); };
      const mechanics = () => {
        hazardCooldown = Math.max(0, hazardCooldown - 1 / 60);
        if (paused && lives <= 0 && !won) showLoss();
        const previousY = player.previousY ?? player.y;
        level.platforms.forEach((platform, platformIndex) => {
          if (platform.moving) {
            platform.baseX ??= platform.x;
            platform.renderX = platform.baseX + Math.sin(performance.now() / 700) * 18;
          }
        });
        if (level.wind) player.vx += Math.sin(performance.now() / 900 + level.index) * 12 / 60;
        if (player.vy >= 0) {
          const landing = level.platforms.find(platform => {
            const x = platform.renderX ?? platform.x;
            return player.x + player.w - 3 > x && player.x + 3 < x + platform.w
              && previousY + player.h <= platform.y + 4
              && player.y + player.h >= platform.y;
          });
          if (landing) {
            player.y = landing.y - player.h;
            player.vy = 0;
            player.grounded = true;
            player.jumps = 0;
            if (landing.kind === 'breakable') landing.breakTimer = Math.max(landing.breakTimer || 0, .42);
          }
        }
        level.platforms.forEach(platform => {
          if (platform.breakTimer > 0) {
            platform.breakTimer -= 1 / 60;
            if (platform.breakTimer <= 0) {
              platform.broken = true;
              platform.y = H + 100;
            }
          }
        });
        const under = level.platforms.find(platform => !platform.broken && player.x + player.w - 3 > (platform.renderX ?? platform.x) && player.x + 3 < (platform.renderX ?? platform.x) + platform.w && Math.abs(player.y + player.h - platform.y) < 3);
        if (under?.kind === 'ice' && player.grounded) {
          player.vx += ((input.right ? 1 : 0) - (input.left ? 1 : 0)) * 12 / 60;
          player.vx *= 1.04;
        }
        player.previousY = player.y;
        if (won && level.index === 15 && finalCard.hidden) {
          finalCard.textContent = '¡Felicidades, mi amor! Te ganaste un besito.';
          finalCard.hidden = false;
        }
        level.keys.forEach((key, index) => {
          if (!collectedKeys.has(index) && Math.hypot(player.x + 12 - key.x, player.y + 16 - key.y) < 25) {
            collectedKeys.add(index);
            emit(key.x, key.y, '#ffe39c');
          }
        });
        const body = { x: player.x + 3, y: player.y + 4, w: player.w - 6, h: player.h - 4 };
        if (hazardCooldown <= 0 && level.hazards.some(hazard => overlap(body, hazard))) {
          lives -= 1;
          hazardCooldown = .75;
          respawn();
          player.x = 26;
          player.y = 184;
          player.vy = 0;
          player.grounded = false;
          if (lives <= 0) showLoss();
          updateLifeCounter();
        }
        updateLifeCounter();
      };
      const update = dt => { if (paused || won) return; const accel = 1100; const maxSpeed = difficulty === 'experto' ? 142 : difficulty === 'aventurero' ? 130 : 120; const direction = (input.right ? 1 : 0) - (input.left ? 1 : 0); player.vx += direction * accel * dt; if (!direction) player.vx *= Math.pow(.0005, dt); player.vx = clamp(player.vx, -maxSpeed, maxSpeed); player.facing = direction || player.facing; if (player.grounded) { player.coyote = .1; player.jumps = 0; } else player.coyote = Math.max(0, player.coyote - dt); player.jumpBuffer = Math.max(0, player.jumpBuffer - dt); if (player.jumpBuffer > 0 && (player.grounded || player.coyote > 0 || player.jumps < 1)) { player.vy = -390; player.grounded = false; player.jumps += 1; player.jumpBuffer = 0; emit(player.x, player.y + player.h, '#f5c2dc'); } if (!input.jump && player.vy < -125) player.vy += 950 * dt; if (input.dash && player.dash <= 0 && difficulty !== 'romantico') { player.vx = player.facing * 310; player.dash = .55; player.state = 'dash'; emit(player.x, player.y + 18, '#f7d28b'); } player.dash = Math.max(0, player.dash - dt); player.vy += 1050 * dt; const oldY = player.y; player.x += player.vx * dt; player.x = clamp(player.x, 0, level.width - player.w); for (const platform of level.platforms) { const p = { ...platform }; if (p.moving) { const base = movingOffsets.get(p) || 0; p.x += Math.sin(performance.now() / 700 + base) * 18; } if (player.vy >= 0 && oldY + player.h <= p.y && player.y + player.h + player.vy * dt >= p.y && player.x + player.w > p.x && player.x < p.x + p.w) { player.y = p.y - player.h; player.vy = 0; player.grounded = true; player.jumps = 0; } } player.y += player.vy * dt; if (player.y > H + 45) { lives -= 1; if (lives > 0 || difficulty === 'romantico') respawn(); else { paused = true; status.textContent = 'Los caminos difíciles también nos llevan a las personas que amamos.'; } } level.hearts.forEach((item, index) => { if (!collected.has(index) && Math.hypot(player.x + 12 - item.x, player.y + 16 - item.y) < 25) { collected.add(index); emit(item.x, item.y, item.type === 'gold' ? '#ffe39c' : '#f69fc3'); } }); if (player.x > level.exit.x && player.y + player.h > level.exit.y - 20) { won = true; saved.completed = [...new Set([...saved.completed, level.index])]; saved.unlocked = Math.max(saved.unlocked, Math.min(15, level.index + 1)); if (collected.has(level.hearts.length - 1)) saved.gold = [...new Set([...saved.gold, level.index])]; persist(); if (level.index < 15) window.setTimeout(() => { selected = level.index + 1; persist(); play(level.index + 1); }, 850); } camera += (clamp(player.x - 170, 0, level.width - W) - camera) * Math.min(1, dt * 7); const moving = Math.abs(player.vx) > 18; player.state = player.dash > 0 ? 'dash' : !player.grounded ? (player.vy < 0 ? 'jump' : 'fall') : moving ? 'run' : 'idle'; player.frameTime += dt; if (player.frameTime > 1 / ({ idle: 4, run: 10, jump: 6, fall: 6, dash: 12 }[player.state] || 6)) { player.frame += 1; player.frameTime = 0; } particles = particles.filter(p => (p.life -= dt) > 0); particles.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 45 * dt; }); };
      const render = () => { ctx.clearRect(0, 0, W, H); drawBackground(); level.platforms.forEach(drawPlatform); level.hearts.forEach((_, index) => drawItem(index)); ctx.fillStyle = '#ffe8af'; ctx.fillRect(Math.round(level.exit.x - camera), Math.round(level.exit.y), 10, 38); if (!won) drawSprite(images.player, player.state, player.x, player.y, player.facing < 0); else drawSprite(images.player, 'celebrate', player.x, player.y, false); drawSprite(images.partner, won ? 'celebrate' : 'idle', level.platforms[level.platforms.length - 1].x + level.platforms[level.platforms.length - 1].w - 36, level.platforms[level.platforms.length - 1].y - 34, false); particles.forEach(p => { ctx.globalAlpha = clamp(p.life * 2, 0, 1); ctx.fillStyle = p.color; ctx.fillRect(Math.round(p.x - camera), Math.round(p.y), 2, 2); }); ctx.globalAlpha = 1; hud.textContent = `${level.index}/15 · ${level.name} · ♥ ${collected.size}/${level.hearts.length - 1} · ★ ${saved.gold.length}/15 · Vidas ${lives === Infinity ? '∞' : lives}`; if (won) { ctx.fillStyle = 'rgba(16,12,31,.76)'; ctx.fillRect(42, 68, 396, 118); ctx.fillStyle = '#ffe4ef'; ctx.font = 'bold 18px Georgia'; ctx.fillText('¡Finalmente juntos!', 145, 103); ctx.font = '12px sans-serif'; ctx.fillText('Sus colitas forman un corazón', 142, 128); ctx.fillText('Pulsa “Mapa de niveles” para continuar', 112, 154); } };
      const tick = now => { accumulator += Math.min(.1, (now - last) / 1000); last = now; while (accumulator >= 1 / 60) { update(1 / 60); accumulator -= 1 / 60; } render(); raf = requestAnimationFrame(tick); }; raf = requestAnimationFrame(tick);
      cleanup = () => { cancelAnimationFrame(raf); window.removeEventListener('keydown', down); window.removeEventListener('keyup', up); window.removeEventListener('blur', blur); controls.replaceChildren(); };
    };
    renderMap();
  };
})();
