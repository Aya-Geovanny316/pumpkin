(() => {
  'use strict';

  const CONFIG = window.MI_CALABACITA_EXPERIENCES = {
    characters: {
      coco: { name: 'Coco', image: 'media/images/coco.png', color: '#f4c27b', accent: '#78b8ca', birthday: [2, 12] },
      nacho: { name: 'Nacho', image: 'media/images/nacho.png', color: '#d8b4e8', accent: '#f2b7c5', birthday: [2, 19] }
    },
    gifts: [
      { id: 'letter', icon: '✉', title: 'Una carta para ti', type: 'letter', text: 'Desde que llegaste a mi vida, cada día se siente como una canción bonita. Gracias por ser tú.' },
      { id: 'photo', icon: '▧', title: 'Un recuerdo sorpresa', type: 'photo', image: 'media/images/pumpkin.jpeg', text: 'Siempre sonrío cuando te veo.' },
      { id: 'date', icon: '♡', title: 'Vale por una cita sorpresa', type: 'voucher', text: 'Canjeable por una tarde planeada especialmente para ti.' },
      { id: 'movies', icon: '▱', title: 'Vale por películas', type: 'voucher', text: 'Una tarde de películas, cobijita y algo rico para compartir.' },
      { id: 'stars', icon: '✦', title: 'Mensaje secreto', type: 'special', text: 'No importa qué tan lejos esté, siempre quisiera compartir el cielo contigo.' },
      { id: 'voice', icon: '◉', title: 'Un mensajito de voz', type: 'audio', text: 'Agrega un audio en CONFIG.gifts para convertir este regalo en una voz.' }
    ],
    coloring: {
      colors: ['#f2b7c5', '#d8b4e8', '#8dcddd', '#b8dfd1', '#ffe5a7', '#f7c6a3', '#fffdf7']
    },
    advent: [
      'Hoy quiero recordarte que haces mis días más bonitos.',
      'Un abrazo guardado para cuando necesites sentirme cerca.',
      'Gracias por cada risa que compartimos.',
      'Mi lugar favorito siempre tiene un espacio para ti.',
      'Eres una de las cosas más bonitas que me han pasado.',
      'Hoy te regalo una pausa: respira y recuerda que te amo.',
      'Tu sonrisa sigue siendo mi paisaje favorito.',
      'Que nunca te falten razones para sentirte querida.',
      'Guardo nuestros recuerdos como pequeños tesoros.',
      'Si pudiera, hoy te llevaría flores y un abrazo enorme.',
      'Contigo hasta los días sencillos se vuelven especiales.',
      'Te pienso más veces de las que alcanzan estas palabras.',
      'Gracias por dejarme compartir mi mundo contigo.',
      'Hoy también elegiría caminar a tu lado.',
      'Tu forma de ser ilumina todo lo que tocas.',
      'Ojalá este mensaje te encuentre sonriendo.',
      'Hay canciones que suenan a ti y me hacen feliz.',
      'Mi deseo de hoy es que descanses y te sientas amada.',
      'Eres hogar incluso cuando estamos lejos.',
      'Me encanta imaginar todos los días que todavía nos esperan.',
      'Te debo muchos abrazos y pienso entregártelos todos.',
      'Lo que siento por ti crece en los detalles pequeños.',
      'Gracias por ser tú, sin tener que cambiar nada.',
      'Mañana será Navidad, pero mi regalo favorito sigues siendo tú.',
      'Feliz Navidad, mi amor. Gracias por existir en mi vida.'
    ]
  };

  const root = document.querySelector('#letter');
  const music = root && root.querySelector('.music');
  if (!root || !music) return;

  const svg = (body, label) => '<svg viewBox="0 0 600 420" role="img" aria-label="' + label + '" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>';
  const zone = (d, extra = '') => '<path class="color-zone" data-zone="' + Math.random().toString(36).slice(2) + '" d="' + d + '" ' + extra + '/>';
  const ART = [
    svg('<rect class="color-zone" x="0" y="0" width="600" height="420" fill="#fffdf7" stroke="#315f78" stroke-width="3"/><circle class="color-zone" cx="220" cy="250" r="78"/><path class="color-zone" d="M145 205Q220 115 295 205L280 295Q220 330 160 295Z"/><circle class="color-zone" cx="380" cy="250" r="78"/><path class="color-zone" d="M305 205Q380 115 455 205L440 295Q380 330 320 295Z"/><path d="M186 236q12-14 24 0M230 236q12-14 24 0M346 236q12-14 24 0M390 236q12-14 24 0" fill="none" stroke="#315f78" stroke-width="6" stroke-linecap="round"/><path d="M202 274q18 18 36 0M362 274q18 18 36 0" fill="none" stroke="#315f78" stroke-width="6" stroke-linecap="round"/>', 'Dos calabacitas abrazándose'),
    svg('<rect class="color-zone" x="0" y="0" width="600" height="420" fill="#fffdf7" stroke="#315f78" stroke-width="3"/><path class="color-zone" d="M300 72c-38 48-75 92-75 151a75 75 0 0 0 150 0c0-59-37-103-75-151Z"/><circle class="color-zone" cx="150" cy="105" r="25"/><circle class="color-zone" cx="470" cy="145" r="34"/><path d="M90 285l18-8 17 8-17 8ZM490 270l18-8 17 8-17 8Z" fill="none" stroke="#315f78" stroke-width="5"/>', 'Una pequeña luna rodeada de estrellas'),
    svg('<rect class="color-zone" x="0" y="0" width="600" height="420" fill="#fffdf7" stroke="#315f78" stroke-width="3"/><path class="color-zone" d="M0 325Q90 245 180 325T360 325T540 325T720 325V420H0Z"/><circle class="color-zone" cx="120" cy="300" r="32"/><circle class="color-zone" cx="245" cy="278" r="26"/><circle class="color-zone" cx="420" cy="300" r="34"/><path d="M120 267v-42M245 251v-38M420 265v-45M99 288l-30-28M141 288l30-28M225 270l-25-24M265 270l25-24M397 288l-29-27M443 288l29-27" stroke="#315f78" stroke-width="5" stroke-linecap="round"/>', 'Un jardín de flores'),
    svg('<rect class="color-zone" x="0" y="0" width="600" height="420" fill="#fffdf7" stroke="#315f78" stroke-width="3"/><circle class="color-zone" cx="150" cy="100" r="34"/><circle class="color-zone" cx="450" cy="80" r="28"/><path class="color-zone" d="M95 350q35-145 70 0ZM375 350q35-145 70 0Z"/><path d="M130 245q20-22 40 0M410 245q20-22 40 0M158 284h-18M442 284h18" fill="none" stroke="#315f78" stroke-width="6" stroke-linecap="round"/>', 'Dos personajes mirando las estrellas'),
    svg('<rect class="color-zone" x="0" y="0" width="600" height="420" fill="#fffdf7" stroke="#315f78" stroke-width="3"/><path class="color-zone" d="M130 220h340v150H130Z"/><path class="color-zone" d="M100 220l200-140 200 140Z"/><rect class="color-zone" x="270" y="275" width="60" height="95"/><rect class="color-zone" x="165" y="260" width="58" height="55"/><rect class="color-zone" x="377" y="260" width="58" height="55"/><path d="M88 370q-18-70 24-98M512 370q18-70-24-98" fill="none" stroke="#315f78" stroke-width="7" stroke-linecap="round"/>', 'Una casita acogedora'),
    svg('<rect class="color-zone" x="0" y="0" width="600" height="420" fill="#fffdf7" stroke="#315f78" stroke-width="3"/><path class="color-zone" d="M150 285 315 185l135 60-165 105Z"/><circle class="color-zone" cx="470" cy="95" r="54"/><path d="M420 120l-50 44M455 145l-24 58M492 145l28 57M526 118l50 44" stroke="#315f78" stroke-width="6" stroke-linecap="round"/><path d="M310 192l-2-62M280 168l-42-40M340 172l40-43" stroke="#315f78" stroke-width="5" stroke-linecap="round"/>', 'Un cohete hacia la luna'),
    svg('<rect class="color-zone" x="0" y="0" width="600" height="420" fill="#fffdf7" stroke="#315f78" stroke-width="3"/><path class="color-zone" d="M170 340q15-170 130-170t130 170Z"/><circle class="color-zone" cx="245" cy="238" r="47"/><circle class="color-zone" cx="355" cy="238" r="47"/><path d="M224 235q10-12 20 0M246 235q10-12 20 0M334 235q10-12 20 0M356 235q10-12 20 0M235 262q15 15 30 0M345 262q15 15 30 0" fill="none" stroke="#315f78" stroke-width="5" stroke-linecap="round"/>', 'Coco y Nacho descansando juntos'),
    svg('<rect class="color-zone" x="0" y="0" width="600" height="420" fill="#fffdf7" stroke="#315f78" stroke-width="3"/><rect class="color-zone" x="110" y="245" width="170" height="85" rx="8"/><path class="color-zone" d="M390 320q-55-80 15-135 70 55 15 135Z"/><circle class="color-zone" cx="435" cy="145" r="42"/><path d="M150 242v-55M205 242v-65M260 242v-45M390 195h-44M480 195h44" stroke="#315f78" stroke-width="6" stroke-linecap="round"/><path d="M116 350h370" stroke="#315f78" stroke-width="6" stroke-linecap="round"/>', 'Libros, café y corazones')
  ];

  // El libro queda preparado como un lienzo vacío hasta que se añadan ilustraciones.
  ART.length = 0;
  ART.push(svg('<rect class="color-zone" x="0" y="0" width="600" height="420" fill="#fffdf7" stroke="#315f78" stroke-width="3"/>', 'Lienzo en blanco'));

  const characterArt = (data) => data.image ? '<img class="world-character__art" src="' + data.image + '" alt="" loading="lazy" decoding="async">' : '<svg class="world-character__art" viewBox="0 0 180 210" aria-hidden="true"><ellipse cx="90" cy="192" rx="58" ry="10" fill="rgba(25,50,71,.12)"/><path d="M44 110Q42 38 90 24Q138 38 136 110v44H44Z" fill="' + data.color + '" stroke="#315f78" stroke-width="4"/><path d="M53 72Q90 92 127 72" fill="none" stroke="#315f78" stroke-width="4"/><circle cx="70" cy="102" r="6" fill="#315f78"/><circle cx="110" cy="102" r="6" fill="#315f78"/><path d="M75 126q15 13 30 0" fill="none" stroke="#315f78" stroke-width="4" stroke-linecap="round"/><path d="M62 43q-24-28-10-36M118 43q24-28 10-36" fill="none" stroke="' + data.accent + '" stroke-width="12" stroke-linecap="round"/></svg>';

  const html = '<section class="experiences" id="surprises" aria-labelledby="experiences-title">' +
    '<div class="experiences__inner"><div class="experiences__heading"><h2 id="experiences-title">Pequeños mundos para volver.</h2><p>Tres rincones hechos para descubrir algo nuevo cada vez que regreses a Mi calabacita.</p></div>' +
    '<nav class="experience-nav" aria-label="Sorpresas"><button class="tulip-tab" type="button" data-experience-tab="tulips" aria-selected="false"><span class="tulip-tab-icon" aria-hidden="true"></span><span>Florecitas para ti</span></button><button type="button" data-experience-tab="world" aria-selected="true">Coco y Nacho</button><button type="button" data-experience-tab="advent" aria-selected="false">Calendario de Adviento</button><button type="button" data-experience-tab="coloring" aria-selected="false">Nuestro libro para colorear</button></nav>' +
    '<section class="experience-panel" data-experience-panel="tulips" hidden><div class="tulip-slot"></div></section>' +
    '<section class="experience-panel advent-panel" data-experience-panel="advent" hidden><div class="experience-panel__head"><h3>Cartas bajo la luna</h3><p>Un calendario de romance nocturno: cada puerta guarda un detalle para ti y solo se abre cuando llega su día.</p></div><div class="advent-stage"><div class="advent-box" aria-hidden="true"><span class="advent-box__lid"></span><span class="advent-box__ribbon"></span><span class="advent-box__sparkles">✦　✧　✦</span></div><p class="advent-status" data-advent-status></p></div><div class="advent" data-advent aria-label="Puertas del calendario de Adviento"></div><dialog class="gift-modal advent-modal" data-advent-modal><div class="gift-modal__content"><p class="advent-modal__date" data-advent-modal-date></p><h4 data-advent-modal-title></h4><p data-advent-modal-text></p><div class="gift-modal__actions"><button class="experience-btn" data-advent-close type="button">Guardar este mensaje</button></div></div></dialog></section>' +
    '<section class="experience-panel" data-experience-panel="world"><div class="experience-panel__head"><h3>El pequeño mundo de Coco y Nacho</h3><p>Toca a cada personaje para saludarlo y descubrir sus pequeñas reacciones.</p></div><div class="world"><div class="world__sun"></div><div class="world__stars">✦　✧　✦</div><div class="world__house"></div><div class="world__flowers">✿　✿</div><div class="world__message" aria-live="polite"></div><div class="world__characters"><button class="world-character" type="button" data-character="coco" aria-label="Tocar a Coco">' + characterArt(CONFIG.characters.coco) + '<span class="world-character__name">Coco</span><span class="world-character__hint" data-birthday="coco">12 de febrero</span></button><button class="world-character" type="button" data-character="nacho" aria-label="Tocar a Nacho">' + characterArt(CONFIG.characters.nacho) + '<span class="world-character__name">Nacho</span><span class="world-character__hint" data-birthday="nacho">19 de febrero</span></button></div></div></section>' +
    '' +
    '<section class="experience-panel" data-experience-panel="coloring" hidden><div class="experience-panel__head"><h3>Un mundito para colorear contigo ♡</h3><p>Elige un color y toca una zona. También puedes dibujar libremente con el pincel.</p></div><div class="coloring-layout"><div class="color-book"><div data-color-pages></div><div class="color-book__caption"><span data-color-title></span><span data-color-status></span></div><div class="page-nav"><button type="button" data-color-prev>‹ Anterior</button><span data-color-count></span><button type="button" data-color-next>Siguiente ›</button></div></div><aside class="color-tools" aria-label="Herramientas para colorear"><h4>Colores y herramientas</h4><div class="color-palette" data-color-palette></div><div class="tool-row"><button type="button" data-tool="fill" class="is-active">Rellenar</button><button type="button" data-tool="brush">Pincel</button><button type="button" data-tool="eraser">Borrador</button></div><div class="tool-row"><button type="button" data-tool-size="5">Fino</button><button type="button" data-tool-size="14">Medio</button><button type="button" data-tool-size="26">Grueso</button></div><div class="tool-row"><button type="button" data-color-undo>Deshacer</button><button type="button" data-color-redo>Rehacer</button><button type="button" data-color-save>Guardar</button><button type="button" data-color-export>Descargar PNG</button><button type="button" data-color-reset>Reiniciar</button></div><p class="color-status" data-color-tool-status>Selecciona una zona para comenzar.</p><p class="color-note">Tu progreso se guarda localmente en este dispositivo. La colaboración entre dispositivos requiere un backend en tiempo real.</p><div class="coloring-surprise" data-color-surprise hidden></div></aside></div></section></div></section>';
  music.insertAdjacentHTML('beforebegin', html);
  const experienceRoot = root.querySelector('.experiences');
  experienceRoot.querySelector('.advent-panel .experience-panel__head p')?.remove();
  const tulipApp = document.querySelector('#eternal-tulips-app');
  const tulipSlot = experienceRoot.querySelector('.tulip-slot');
  if (tulipApp && tulipSlot) tulipSlot.append(tulipApp);

  const tabs = [...experienceRoot.querySelectorAll('[data-experience-tab]')];
  const panels = [...experienceRoot.querySelectorAll('[data-experience-panel]')];
  tabs.forEach(tab => tab.addEventListener('click', () => {
    const id = tab.dataset.experienceTab;
    tabs.forEach(item => item.setAttribute('aria-selected', String(item === tab)));
    panels.forEach(panel => { panel.hidden = panel.dataset.experiencePanel !== id; });
    if (id === 'tulips') {
      const tulipPanel = experienceRoot.querySelector('[data-experience-panel="tulips"]');
      const tulipApp = document.querySelector('#eternal-tulips-app');
      if (tulipPanel) tulipPanel.hidden = false;
      if (tulipApp) tulipApp.dispatchEvent(new CustomEvent('expand-tulips'));
    }
  }));

  const world = experienceRoot.querySelector('.world');
  const worldMessage = world.querySelector('.world__message');
  const seasonalWorldKey = 'mi-calabacita-coco-nacho-navidad-v2';
  const getGuatemalaMonth = () => Number(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Guatemala', month: 'numeric' }).format(new Date()));
  const applySeasonalWorld = () => {
    const isChristmas = getGuatemalaMonth() === 12 && storage(seasonalWorldKey) === true;
    world.classList.toggle('is-christmas', isChristmas);
    world.style.backgroundImage = isChristmas ? "url('31-days-of-you/assets/backgrounds/winter.svg')" : '';
    world.style.backgroundSize = isChristmas ? 'cover' : '';
    world.style.backgroundPosition = isChristmas ? 'center' : '';
    world.style.backgroundRepeat = isChristmas ? 'no-repeat' : '';
    const cocoImage = world.querySelector('[data-character="coco"] .world-character__art');
    const nachoImage = world.querySelector('[data-character="nacho"] .world-character__art');
    if (cocoImage) cocoImage.src = isChristmas ? 'media/images/coco-navidad.png' : CONFIG.characters.coco.image;
    if (nachoImage) nachoImage.src = isChristmas ? 'media/images/nacho-navidad.png' : CONFIG.characters.nacho.image;
  };
  const activateSeasonalWorld = () => {
    save(seasonalWorldKey, true);
    applySeasonalWorld();
    world.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };
  const birthdayCountdown = (month, day) => {
    const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Guatemala', year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(new Date());
    const current = new Date(Number(parts.find(part => part.type === 'year').value), Number(parts.find(part => part.type === 'month').value) - 1, Number(parts.find(part => part.type === 'day').value));
    let next = new Date(current.getFullYear(), month - 1, day);
    if (next < current) next = new Date(current.getFullYear() + 1, month - 1, day);
    return Math.ceil((next - current) / 86400000);
  };
  const birthdayLabel = days => days === 0 ? 'Hoy es su cumpleaños' : 'Faltan ' + days + ' días para su cumpleaños';
  world.querySelector('[data-birthday="coco"]').textContent = birthdayLabel(birthdayCountdown(2, 12));
  world.querySelector('[data-birthday="nacho"]').textContent = birthdayLabel(birthdayCountdown(2, 19));
  const dateParts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Guatemala', month: 'numeric', day: 'numeric' }).formatToParts(new Date());
  const today = Number(dateParts.find(part => part.type === 'month').value) * 100 + Number(dateParts.find(part => part.type === 'day').value);
  const birthday = today === 212 || today === 219 ? (today === 212 ? 'Coco' : 'Nacho') : null;
  if (birthday) world.insertAdjacentHTML('beforeend', '<div class="birthday">🎂 Hoy celebramos a ' + birthday + '</div>');
  const heartBurst = (button) => {
    for (let i = 0; i < 5; i += 1) { const heart = document.createElement('span'); heart.className = 'heart-pop'; heart.textContent = '♥'; heart.style.left = (button.offsetLeft + button.offsetWidth / 2 + Math.random() * 42 - 21) + 'px'; heart.style.top = (button.offsetTop + 50) + 'px'; heart.style.setProperty('--heart-x', (Math.random() * 80 - 40) + 'px'); world.append(heart); setTimeout(() => heart.remove(), 950); }
  };
  world.querySelectorAll('[data-character]').forEach(button => button.addEventListener('click', () => {
    const name = button.dataset.character === 'coco' ? 'Coco' : 'Nacho';
    button.classList.add('is-reacting'); setTimeout(() => button.classList.remove('is-reacting'), 650); heartBurst(button);
    worldMessage.textContent = birthday === name ? '¡Feliz cumpleaños, ' + name + '! ✦' : (Math.random() > .5 ? name + ' te manda un abrazo.' : name + ' se alegra de verte.');
    worldMessage.classList.add('is-visible'); clearTimeout(worldMessage._hide); worldMessage._hide = setTimeout(() => worldMessage.classList.remove('is-visible'), 2400);
  }));

  const storage = key => { try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch (_) { return null; } };
  const save = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch (_) {} };
  applySeasonalWorld();
  const adventTab = experienceRoot.querySelector('[data-experience-tab="advent"]');
  const adventPanel = experienceRoot.querySelector('[data-experience-panel="advent"]');
  const adventGrid = experienceRoot.querySelector('[data-advent]');
  const adventBox = experienceRoot.querySelector('.advent-box');
  const adventStatus = experienceRoot.querySelector('[data-advent-status]');
  const adventModal = experienceRoot.querySelector('[data-advent-modal]');
  const adventDate = experienceRoot.querySelector('[data-advent-modal-date]');
  const adventTitle = experienceRoot.querySelector('[data-advent-modal-title]');
  const adventText = experienceRoot.querySelector('[data-advent-modal-text]');
  const adventClose = experienceRoot.querySelector('[data-advent-close]');
  const adventStage = experienceRoot.querySelector('.advent-stage');
  let adventDayOneReveal = null;
  const showAdventDayOne = () => {
    if (adventDayOneReveal) adventDayOneReveal.remove();
    adventStage.classList.add('has-gift-reveal');
    adventDayOneReveal = document.createElement('div');
    adventDayOneReveal.className = 'advent-gift-reveal';
    adventDayOneReveal.innerHTML = '<img src="media/images/feliz-navidad-crepusculona-regalo.png" alt="Feliz Navidad Crepusculona con regalo">';
    adventStage.append(adventDayOneReveal);
    adventStatus.textContent = 'Tu primer regalo acaba de llegar desde la nieve.';
  };
  adventPanel.querySelector('.experience-panel__head').insertAdjacentHTML('afterend', '<div class="advent-hero"><div class="advent-moon" aria-hidden="true"></div><div class="advent-mirror" aria-label="Espejo de nuestros recuerdos"><span class="advent-mirror__glow"></span><span class="advent-mirror__shards" data-mirror-shards></span></div><div class="advent-progress"><strong data-advent-progress>0 / 26 recuerdos reunidos</strong><span data-advent-countdown></span></div></div>');
  const adventMirror = experienceRoot.querySelector('[data-mirror-shards]');
  const adventProgress = experienceRoot.querySelector('[data-advent-progress]');
  const adventCountdown = experienceRoot.querySelector('[data-advent-countdown]');
  const adventDates = ['30 de noviembre'].concat(Array.from({ length: 25 }, (_, index) => (index + 1) + ' de diciembre'));
  const adventMessages = CONFIG.advent.concat([
    'La Navidad también vive en los detalles que todavía nos faltan por compartir.',
    'Que esta noche tenga un poquito de magia reservada para nosotros.',
    'Te regalo otro recuerdo para guardar cerca del corazón.',
    'Gracias por hacer especial cada estación del año.',
    'Que las luces de diciembre te encuentren sonriendo.',
    'Mi deseo para hoy es seguir construyendo historias contigo.',
    'Cerramos diciembre con un abrazo y abrimos otro año para querernos.'
  ]).slice(0, adventDates.length);
  const renderMirror = opened => {
    if (!adventMirror) return;
    adventMirror.innerHTML = '';
    for (let index = 0; index < adventMessages.length; index += 1) {
      const shard = document.createElement('span');
      const found = opened.includes(index + 1);
      shard.className = found ? 'is-found' : '';
      shard.style.setProperty('--shard-angle', (index * 15) + 'deg');
      shard.style.setProperty('--shard-delay', (index % 8) * 35 + 'ms');
      shard.textContent = found ? '✦' : '·';
      adventMirror.append(shard);
    }
    if (adventProgress) adventProgress.textContent = opened.length + ' / ' + adventMessages.length + ' recuerdos reunidos';
  };
  const updateAdventCountdown = () => {
    if (!adventCountdown) return;
    if (typeof unlockAllAdventLocally !== 'undefined' && unlockAllAdventLocally) {
      adventCountdown.textContent = 'Modo local: las ' + adventMessages.length + ' puertas están disponibles';
      return;
    }
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Guatemala', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric', hour12: false }).formatToParts(now);
    const get = type => Number(parts.find(part => part.type === type)?.value || 0);
    const currentDate = Date.UTC(get('year'), get('month') - 1, get('day'), get('hour'), get('minute'), get('second'));
    const nextDoorDate = get('month') === 11 && get('day') === 30
      ? Date.UTC(get('year'), 11, 1)
      : Date.UTC(get('year'), get('month') - 1, get('day') + 1);
    const remaining = Math.max(0, nextDoorDate - currentDate);
    if ((get('month') === 12 && get('day') >= 24) || get('month') === 1) {
      adventCountdown.textContent = 'Las ' + adventMessages.length + ' puertas están disponibles';
      return;
    }
    adventCountdown.textContent = 'Siguiente puerta en ' + String(Math.floor(remaining / 3600000)).padStart(2, '0') + ':' + String(Math.floor((remaining % 3600000) / 60000)).padStart(2, '0') + ':' + String(Math.floor((remaining % 60000) / 1000)).padStart(2, '0');
  };
  const burstSymbols = ['✦', '✧', '·', '✺', '♡', '＋'];
  function playAdventReveal(day) {
    adventStage.classList.remove('is-revealing');
    void adventStage.offsetWidth;
    adventStage.classList.add('is-revealing');
    const burst = document.createElement('div');
    burst.className = 'advent-burst';
    burst.setAttribute('aria-hidden', 'true');
    for (let index = 0; index < 18; index += 1) {
      const particle = document.createElement('span');
      const angle = (Math.PI * 2 * index) / 18;
      const distance = 92 + (index % 4) * 22;
      particle.textContent = burstSymbols[index % burstSymbols.length];
      particle.style.setProperty('--x', Math.cos(angle) * distance + 'px');
      particle.style.setProperty('--y', Math.sin(angle) * distance - 12 + 'px');
      particle.style.setProperty('--delay', (index % 5) * 35 + 'ms');
      particle.style.setProperty('--spin', (index % 2 ? 1 : -1) * (18 + index * 4) + 'deg');
      burst.append(particle);
    }
    adventStage.append(burst);
    window.setTimeout(() => burst.remove(), 1250);
    adventStatus.textContent = 'La puerta ' + String(day).padStart(2, '0') + ' se está abriendo…';
  }
  const adventParts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Guatemala', year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(new Date());
  const adventYear = Number(adventParts.find(part => part.type === 'year').value);
  const adventMonth = Number(adventParts.find(part => part.type === 'month').value);
  const adventDay = Number(adventParts.find(part => part.type === 'day').value);
  const unlockAllAdventLocally = false;
  const adventActive = unlockAllAdventLocally || (adventYear === 2026 && adventMonth === 11 && adventDay === 30) || (adventYear === 2026 && adventMonth === 12) || (adventYear === 2027 && adventMonth === 1 && adventDay <= 3);
  const adventMaxDay = unlockAllAdventLocally ? adventMessages.length : adventYear === 2026 && adventMonth === 11 && adventDay === 30 ? 1 : adventYear === 2026 && adventMonth === 12 ? Math.min(adventDay, adventMessages.length) : adventYear === 2027 && adventMonth === 1 && adventDay <= 3 ? adventMessages.length : 0;
  if (!adventActive) {
    adventTab.hidden = true;
    adventPanel.hidden = true;
  } else {
    adventStatus.textContent = adventMonth === 11 ? 'Una pequeña sorpresa para comenzar: hoy puedes abrir la puerta del 30 de noviembre.' : adventMonth === 1 ? 'Todas las puertas ya están disponibles. Feliz año nuevo.' : 'Puedes abrir hasta la puerta ' + adventMaxDay + ' de ' + adventMessages.length + '.';
    const progressResetKey = 'mi-calabacita-advent-progress-v2';
    const openedAdvent = storage(progressResetKey) ? (storage('mi-calabacita-advent-opened') || []) : [1];
    if (!storage(progressResetKey)) { save('mi-calabacita-advent-opened', [1]); save(progressResetKey, true); }
    renderMirror(openedAdvent);
    updateAdventCountdown();
    window.setInterval(updateAdventCountdown, 1000);
    adventMessages.forEach((message, index) => {
      const day = index + 1;
      const calendarDate = adventDates[index];
      const button = document.createElement('button');
      const alreadyOpened = openedAdvent.includes(day);
      const unlocked = day <= adventMaxDay;
      button.type = 'button';
      button.className = 'advent__day' + (alreadyOpened ? ' is-opened' : '');
      button.disabled = !unlocked;
      button.title = unlocked ? 'Abrir ' + calendarDate : 'Se desbloquea el ' + calendarDate;
      if (index === 0) button.dataset.calendarDate = calendarDate;
      button.setAttribute('aria-label', unlocked ? 'Abrir puerta ' + day : 'La puerta ' + day + ' se abre el ' + day + ' de diciembre');
      button.innerHTML = '<span class="advent__door-number">' + String(day).padStart(2, '0') + '</span><span class="advent__door-mark">✦</span>';
      if (index === 0) {
        const doorNumber = button.querySelector('.advent__door-number');
        const doorMark = button.querySelector('.advent__door-mark');
        if (doorNumber) doorNumber.textContent = '30';
        if (doorMark) doorMark.textContent = 'NOV';
      }
      button.addEventListener('click', () => {
        if (!unlocked) return;
        if (!openedAdvent.includes(day)) { openedAdvent.push(day); save('mi-calabacita-advent-opened', openedAdvent); }
        button.classList.add('is-opened');
        renderMirror(openedAdvent);
        adventBox.classList.remove('is-opening'); void adventBox.offsetWidth; adventBox.classList.add('is-opening');
        playAdventReveal(day);
        adventDate.textContent = 'Puerta ' + day + ' · Diciembre';
        adventTitle.textContent = day === 25 ? 'Feliz Navidad, mi amor' : 'Un detalle para ti';
        adventText.textContent = message;
        adventDate.textContent = calendarDate;
        if (day === 1) {
          showAdventDayOne();
        } else {
          if (adventDayOneReveal) { adventDayOneReveal.remove(); adventDayOneReveal = null; }
          adventStage.classList.remove('has-gift-reveal');
          adventModal.showModal();
        }
      });
      adventGrid.append(button);
    });
  }
  adventClose.addEventListener('click', () => adventModal.close());

  // 31 Days of You package: keeps the existing calendar shell and adds configured scenes on demand.
  const init31DaysCalendar = async () => {
    try {
      const response = await fetch('31-days-of-you/config/calendar.json?v=day17-title-2', { cache: 'no-store' });
      if (!response.ok) return;
      const packageConfig = await response.json();
      const packageRoot = '31-days-of-you/';
      // Reutilizamos el calendario antiguo: su ambientación, emojis y pistas
      // siguen siendo la interfaz visible; el paquete nuevo aporta el contenido.
      const packageGrid = adventPanel;
      const grid = adventGrid;
      grid.innerHTML = '';
       const openedKey = 'mi-calabacita-31-days-opened-v10';
       const legacyOpened = storage('mi-calabacita-31-days-opened-v9') || storage('mi-calabacita-31-days-opened-v8') || storage('mi-calabacita-31-days-opened-v7');
       const hasLegacyState = storage(openedKey) === null && Array.isArray(legacyOpened);
       const storedOpened = storage(openedKey) ?? (hasLegacyState ? legacyOpened.filter(day => Number(day) !== 16) : null);
       const opened = storedOpened === null ? [0, 1, 2] : [...new Set((storedOpened || []).map(Number).filter(Number.isFinite))];
       if (hasLegacyState) save(seasonalWorldKey, false);
       if (!opened.includes(16) && storage(seasonalWorldKey) === true) {
         save(seasonalWorldKey, false);
         applySeasonalWorld();
       }
       if (storedOpened === null) save(openedKey, opened);
       const previewMode = new URLSearchParams(window.location.search).get('preview');
       const previewAll = previewMode === 'all';
       if (previewAll) {
         const day16Index = opened.indexOf(16);
         if (day16Index !== -1) opened.splice(day16Index, 1);
         save(openedKey, opened);
         save(seasonalWorldKey, false);
         applySeasonalWorld();
       }
       const unlockAllPackageLocally = false;
       const unlockDay17Locally = false;
       const unlockDay19Locally = false;
       const unlockDay20Locally = false;
       const unlockDay21Locally = false;
      const preview = false;
       const previewDay16 = previewMode === 'day16';
      const getGuatemalaDate = () => {
        const parts = new Intl.DateTimeFormat('en-US', { timeZone: packageConfig.timezone, year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(new Date());
        return { year: Number(parts.find(part => part.type === 'year').value), month: Number(parts.find(part => part.type === 'month').value), day: Number(parts.find(part => part.type === 'day').value) };
      };
      const nowDate = getGuatemalaDate();
      const unlockThroughPackageDay = nowDate.year > packageConfig.year || (nowDate.year === packageConfig.year + 1 && nowDate.month === 1) ? 25 : nowDate.year === packageConfig.year && nowDate.month === 12 ? Math.min(nowDate.day, 25) : 0;
      const previewUnlockedDays = new Set();
       const canOpen = item => unlockAllPackageLocally || unlockDay17Locally && item.day === 17 || unlockDay19Locally && item.day === 19 || unlockDay20Locally && item.day === 20 || unlockDay21Locally && item.day === 21 || previewUnlockedDays.has(item.day) || item.day <= unlockThroughPackageDay || preview || previewAll || (previewDay16 && item.day === 16) || (nowDate.year === packageConfig.year && nowDate.month === 12 && nowDate.day >= item.day) || nowDate.year > packageConfig.year || (nowDate.year === packageConfig.year + 1 && nowDate.month === 1);
      const displayLabel = item => ({ 2: 'Audio de amor', 3: 'Audio de amor', 9: 'Ratita aventurera', 11: 'Vale por una comida en Aniki', 12: 'Carta del recuerdo', 13: 'Vale para ver una película', 14: 'Un octubre junto a ti', 15: 'Tulipanes negros' }[item.day] || packageConfig.labels?.[item.day] || item.title);
      const playPackageSound = name => { const audio = new Audio(packageRoot + 'assets/audio/' + name + '.wav'); audio.volume = .32; void audio.play().catch(() => undefined); };
      const modal = document.createElement('dialog');
      modal.className = 'gift-modal days31-modal';
      modal.innerHTML = '<div class="gift-modal__content"><button class="days31-modal__close" type="button" aria-label="Cerrar">×</button><div data-days31-scene></div></div>';
      document.body.append(modal);
      const sceneHost = modal.querySelector('[data-days31-scene]');
      const sceneMarkup = item => {
       const specialCoupon = { 2: 'media/coupons/01_vale_skin_lol.png', 11: 'media/coupons/04_vale_comida_aniki.png', 13: 'media/coupons/05_vale_pelicula.png?v=day13-snoopy-3', 18: 'media/coupons/02_vale_date.png', 24: 'media/coupons/03_vale_100_dolares.png' }[item.day];
        const specialArt = { 14: 'media/images/calabaza-octubre.jpg?v=day14-pumpkin-1' }[item.day]; const icon = specialCoupon || specialArt || packageRoot + item.icon;
        const background = item.type === 'cinema' ? ' style="--scene-bg:url(' + packageRoot + 'assets/backgrounds/forks.svg)"' : item.type === 'moon' || item.type === 'star' ? ' style="--scene-bg:url(' + packageRoot + 'assets/backgrounds/celestial.svg)"' : ' style="--scene-bg:url(' + packageRoot + 'assets/backgrounds/winter.svg)"';
        return '<article class="days31-scene days31-scene--' + item.type + '"' + background + '><div class="days31-opening" data-gift-opening><div class="days31-opening__light"></div><div class="days31-opening__content" data-gift-content><img src="' + icon + '" alt="" class="days31-scene__icon' + ((specialCoupon || specialArt) ? ' days31-coupon-art days31-coupon-art--' + item.day : '') + '"></div><div class="days31-opening__box"><span class="days31-opening__lid"></span><span class="days31-opening__ribbon"></span><span class="days31-opening__front"></span></div><div class="days31-opening__particles" aria-hidden="true">✦　♡　✦　♡　✦</div><button class="experience-btn days31-scene__open" type="button">Abrir el regalo</button></div><div class="days31-scene__copy" data-gift-reveal hidden><span class="days31-kicker">Día ' + String(item.day).padStart(2, '0') + ' · ' + item.date + '</span><h3>' + item.title + '</h3><p>' + item.description + '</p><div class="days31-scene__interactive" data-scene-interactive></div><button class="experience-btn days31-scene__action" type="button">Repetir experiencia</button></div></article>';
      };
      const addSceneInteraction = (item, scene) => {
        const interactive = scene.querySelector('[data-scene-interactive]');
        const opening = scene.querySelector('[data-gift-opening]');
        const reveal = scene.querySelector('[data-gift-reveal]');
         const action = scene.querySelector('.days31-scene__action');
         const openButton = scene.querySelector('.days31-scene__open');
         const visitWorld = scene.querySelector('[data-visit-world]');
         if (visitWorld) visitWorld.addEventListener('click', () => {
           modal.close();
           const worldTab = experienceRoot.querySelector('[data-experience-tab="world"]');
           if (worldTab) worldTab.click();
           window.setTimeout(() => world.scrollIntoView({ behavior: 'smooth', block: 'center' }), 80);
         });
         const revealExperience = () => {
          openButton.hidden = true;
          opening.classList.add('is-opened');
          playPackageSound('open');
           window.setTimeout(() => {
             reveal.hidden = false;
             reveal.classList.add('is-visible');
             buildExperience(item, scene);
             if (item.day === 16) activateSeasonalWorld();
           }, 900);
         };
        openButton.addEventListener('click', revealExperience);
        action.addEventListener('click', () => { if (scene._removeGameMessage) scene._removeGameMessage(); if (scene._removeCountdown) scene._removeCountdown(); opening.classList.remove('is-opened'); reveal.hidden = true; reveal.classList.remove('is-visible'); interactive.innerHTML = ''; openButton.hidden = false; openButton.disabled = false; });
        const buildExperience = (gift, host) => {
          if ([2, 11, 13, 16, 24].includes(gift.day)) return;
          if (gift.day === 23) {
            interactive.innerHTML = '<div class="days31-flower-gift"><p>Hoy hay florecitas para ti ♡</p><button class="experience-btn" type="button" data-visit-tulips>Visitar florecitas</button></div>';
            const visitTulips = interactive.querySelector('[data-visit-tulips]');
            visitTulips.addEventListener('click', () => {
              modal.close();
              const tulipsTab = experienceRoot.querySelector('[data-experience-tab="tulips"]');
              if (tulipsTab) tulipsTab.click();
              window.setTimeout(() => {
                const tulipsPanel = experienceRoot.querySelector('[data-experience-panel="tulips"]');
                if (tulipsPanel) tulipsPanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }, 80);
            });
            return;
          }
          const embeddedDay = { 1: 5, 6: 6, 9: 11, 16: 16, 27: 27 }[gift.day];
          if (embeddedDay) {
            interactive.innerHTML = '<div class="days31-game-frame"><iframe title="' + gift.title + '" src="calendar-games/index.html?day=' + embeddedDay + '&v=twilight-images-2" loading="eager" allow="fullscreen" data-calendar-game-frame></iframe></div>';
            const frame = interactive.querySelector('[data-calendar-game-frame]');
            const onGameMessage = event => {
              if (event.origin !== location.origin || event.source !== frame.contentWindow) return;
              if (!event.data || event.data.type !== 'calendar:game-complete' || Number(event.data.day) !== embeddedDay) return;
              save('mi-calabacita-game-complete-' + embeddedDay, true);
              scene.classList.add('is-complete');
              interactive.insertAdjacentHTML('beforeend', '<p class="days31-note">Experiencia completada. Puedes volver a jugarla cuando quieras. ♡</p>');
              playPackageSound('success');
            };
            window.addEventListener('message', onGameMessage);
            scene._removeGameMessage = () => window.removeEventListener('message', onGameMessage);
            return;
          }
          if (gift.day === 20) {
            const pieces = [['The 1975', 'Fue una de las primeras bandas que me contaste que te gustaban mucho y por eso me recuerdan a ti, además de las historias que me contaste de ellos.', 'classic', 'the-1975.jpg'], ['Orgullo y prejuicio', 'No importa que a veces te caiga mal por lo que hago y lo que digo. Sé que a veces puedo ser muy simple o parecer que no me importa nada, pero lo que siento por ti es tanto como lo que el señor Darcy siente por Elizabeth; a veces siento que en eso nos parecemos a ellos.', 'novel', 'orgullo-prejuicio.jpg'], ['Twilight', 'Creo que no hay mucho que decir de tu vampiro favorito... está mejor como el otro murciélago.', 'moon', 'twilight.jpg'], ['El principito', 'Prometo un día ver la peli entera. También fue de las primeras cosas que me dijiste que te gustaban.', 'star', 'el-principito.webp'], ['Hirono', 'Julián y Damián, nuestros niños... espero que un día sean reales.', 'toy', 'hirono.jpg'], ['Hinamatsuri + Usagi Drop', 'No sé realmente mucho de esto, ni siquiera los he visto, pero me dijiste que eran tus animes favoritos; por eso están aquí. Btw, no sé si el segundo es ese o me equivoqué, no sé cómo se escribe.', 'anime', 'hinamatsuri.jpg', 'usagi-drop.webp'], ['Color', 'Existen alrededor de 1 millón a 10 millones de variaciones de colores distintos, pero cuando pienso en ti solo puedo pensar en 2: el celeste y el café de tus ojitos preciosos.', 'puzzle', null], ['G-Dragon', 'No es del tipo de coreanos que me gusta, pero no está tan mal la viejita y a ti sí te gusta mucho. Además, tu carita cuando abriste el mini disco vale oro en mis recuerdos; y pues hasta me hiciste ver su concierto, en el que faltó el innombrable.', 'music', 'gdragon.jpg'], ['The Strokes', 'Aquí otro más de tus crushes, con sus comentarios funables y todo, pero hasta uno de los niños se llevó su nombre.', 'record', 'the-strokes.jpg']];
            interactive.innerHTML = '<div class="days31-museum"><div class="days31-museum__header"><span class="days31-museum__eyebrow">Sala 20 · colección permanente</span><p>Toca una obra para girarla y leer su historia.</p></div><div class="days31-museum__gallery" role="list">' + pieces.map((piece, index) => { const image = piece[3] ? (piece[4] ? '<span class="days31-museum__image-pair"><img class="days31-museum__image" src="' + packageRoot + 'assets/museum/' + piece[3] + '" alt=""><img class="days31-museum__image" src="' + packageRoot + 'assets/museum/' + piece[4] + '" alt=""></span>' : '<img class="days31-museum__image" src="' + packageRoot + 'assets/museum/' + piece[3] + '" alt="' + piece[0] + '">') : '<span class="days31-museum__placeholder" aria-hidden="true">✦</span>'; return '<button class="days31-museum__piece days31-museum__piece--' + piece[2] + '" type="button" data-museum-piece="' + index + '" aria-pressed="false" role="listitem"><span class="days31-museum__flip"><span class="days31-museum__face days31-museum__face--front"><span class="days31-museum__frame">' + image + '</span><strong>' + piece[0] + '</strong><small>Toca para girar</small></span><span class="days31-museum__face days31-museum__face--back"><strong>' + piece[0] + '</strong><span>' + piece[1] + '</span><small>Toca para volver</small></span></span></button>'; }).join('') + '</div></div>';
            interactive.querySelectorAll('[data-museum-piece]').forEach(piece => piece.addEventListener('click', () => { const isFlipped = piece.classList.toggle('is-flipped'); piece.setAttribute('aria-pressed', String(isFlipped)); }));
            return;
          }
          if (gift.day === 21) {
            interactive.innerHTML = '<figure class="days31-christmas-photo"><img src="' + packageRoot + 'assets/images/day-21-christmas.png" alt="Dos jóvenes con gorros navideños sosteniendo un regalo gigante"><figcaption>Feliz Navidad ♡</figcaption></figure>';
            return;
          }
          if (gift.day === 22) {
            const audioSource = packageRoot + (gift.media?.[0] || 'assets/audio/ca050.mp3');
            interactive.innerHTML = '<div class="days31-raton-vaquero"><img src="' + packageRoot + 'assets/images/day-22-raton-vaquero.gif" alt="Coco y Nacho bailando con gorros navideños"><p>Me quedé sin ideas, así que Coco y Nacho te bailan El ratón vaquero.</p><audio controls autoplay preload="auto" src="' + audioSource + '">Tu navegador no puede reproducir esta canción.</audio><button class="experience-btn" type="button" data-raton-play>Reproducir la canción</button></div>';
            const audio = interactive.querySelector('audio');
            interactive.querySelector('[data-raton-play]').addEventListener('click', () => { void audio.play().catch(() => undefined); });
            void audio.play().catch(() => undefined);
            return;
          }
          if (gift.day === 19) {
            const phrases = ['Te amo mi lucecita', 'Hoy estas hermosa mi calabacita', 'Mi lugar favorito es contigo', 'Te elegiría en todas mis vidas', 'Qué suerte coincidir contigo', 'Eres mi casualidad favorita', 'La distancia no cambia lo que siento', 'Me encantas hasta cuando te enojas', 'Todavía nos quedan muchos diciembres', 'Mi futuro favorito es a tu lado', 'Volvería a enamorarme de ti', 'Eres mi tulipán negro', 'Siempre tú, mi calabacita', 'Qué bonito es amarte'];
            const idleArt = packageRoot + 'assets/bola-del-amor/bola8_idle.png';
            const revealArt = packageRoot + 'assets/bola-del-amor/bola8_reveal.png';
            interactive.innerHTML = '<div class="days31-love-ball"><p class="days31-love-ball__prompt">Tócala para descubrir un mensaje ♡</p><button class="days31-love-ball__button" type="button" data-love-ball aria-label="Agitar la bola del amor"><img class="days31-love-ball__art" data-love-ball-art src="' + idleArt + '" alt="Bola 8 del amor"><span class="days31-love-ball__message" data-love-ball-message aria-live="polite"></span></button><p class="days31-love-ball__hint">Cada toque, un poquito de amor.</p></div>';
            const ball = interactive.querySelector('[data-love-ball]');
            const art = interactive.querySelector('[data-love-ball-art]');
            const message = interactive.querySelector('[data-love-ball-message]');
            const stage = document.createElement('span'); stage.className = 'days31-love-ball__stage'; ball.insertBefore(stage, art); stage.append(art, message);
            stage.style.position = 'relative'; stage.style.display = 'block';
            message.style.position = 'absolute'; message.style.left = '35%'; message.style.top = '39%'; message.style.width = '30%'; message.style.height = '27%'; message.style.display = 'flex'; message.style.alignItems = 'center'; message.style.justifyContent = 'center'; message.style.color = '#fff'; message.style.fontFamily = 'Arial, Helvetica, sans-serif'; message.style.fontWeight = '700'; message.style.textAlign = 'center'; message.style.textShadow = '0 1px 3px #08020f';
            const preload = new Image(); preload.src = revealArt;
            let pool = [...phrases]; let lastPhrase = null; let busy = false;
            const choosePhrase = () => { if (!pool.length) pool = [...phrases]; let choices = pool.filter(phrase => phrase !== lastPhrase); if (!choices.length) choices = pool; const phrase = choices[Math.floor(Math.random() * choices.length)]; pool = pool.filter(item => item !== phrase); lastPhrase = phrase; return phrase; };
            ball.addEventListener('click', () => { if (busy) return; busy = true; message.classList.remove('is-visible'); art.src = idleArt; stage.classList.remove('is-shaking'); void stage.offsetWidth; stage.classList.add('is-shaking'); const shake = stage.animate([{ transform: 'translate3d(0,0,0) rotate(0deg) scale(1)' }, { transform: 'translate3d(-12px,0,0) rotate(-9deg) scale(1.02)' }, { transform: 'translate3d(12px,0,0) rotate(9deg) scale(1.025)' }, { transform: 'translate3d(-9px,0,0) rotate(-7deg) scale(1.02)' }, { transform: 'translate3d(8px,0,0) rotate(6deg) scale(1.015)' }, { transform: 'translate3d(0,0,0) rotate(0deg) scale(1)' }], { duration: 1000, easing: 'cubic-bezier(.22,1,.36,1)' }); window.setTimeout(() => { shake.cancel(); art.src = revealArt; message.textContent = choosePhrase(); message.classList.add('is-visible'); stage.classList.remove('is-shaking'); message.animate([{ opacity: 0, transform: 'translateY(5px) scale(.86)' }, { opacity: 1, transform: 'translateY(0) scale(1)' }], { duration: 360, easing: 'ease-out', fill: 'both' }); busy = false; }, 1000); });
            return;
          }
          const rats = gift.type === 'rats' ? '<img class="days31-scene__rats" src="' + packageRoot + 'assets/characters/rats.svg" alt="Dos ratitas románticas con bufandas">' : '';
          if (gift.day === 7) {
            interactive.replaceChildren();
            return;
          }
          if (gift.day === 5) {
            interactive.innerHTML = '<figure class="days31-polaroid"><div class="days31-polaroid__blank" role="img" aria-label="Espacio reservado para una foto futura"></div><figcaption>Aquí va a ir una foto de la próxima vez que estemos juntos</figcaption></figure>';
            return;
          }
          if (gift.day === 4) {
            const audioSource = packageRoot + (gift.media?.[0] || 'assets/audio/day-04.mp3');
            interactive.innerHTML = '<div class="days31-vinyl-player"><div class="days31-vinyl-player__record"><span></span></div><strong>Amor de cine</strong><audio controls autoplay preload="metadata" src="' + audioSource + '">Tu navegador no puede reproducir esta canción.</audio></div>';
            const vinyl = interactive.querySelector('.days31-vinyl-player');
            const audio = interactive.querySelector('audio');
            const syncVinyl = () => vinyl.classList.toggle('is-playing', !audio.paused && !audio.ended);
            ['play', 'playing', 'pause', 'ended', 'emptied'].forEach(eventName => audio.addEventListener(eventName, syncVinyl));
            void audio.play().catch(() => undefined);
            return;
          }
          if ([2, 3].includes(gift.day)) {
            const audioSource = packageRoot + (gift.media?.[0] || 'assets/audio/day-03.mp4');
            interactive.innerHTML = '<div class="days31-cassette"><div class="days31-cassette__label"><span>Audio de amor</span><strong>Lado A · Para ti</strong></div><div class="days31-cassette__reels"><i></i><i></i></div><audio controls autoplay preload="metadata" src="' + audioSource + '">Tu navegador no puede reproducir este audio.</audio></div>';
            void interactive.querySelector('audio').play().catch(() => undefined);
            const cassette = interactive.querySelector('.days31-cassette');
            const audio = interactive.querySelector('audio');
            const syncCassette = () => cassette.classList.toggle('is-playing', !audio.paused && !audio.ended);
            ['play', 'playing', 'pause', 'ended', 'emptied'].forEach(eventName => audio.addEventListener(eventName, syncCassette));
            return;
          }
          if (gift.day === 10) {
            interactive.innerHTML = '<div class="days31-snowglobe-wrap"><div class="days31-snowglobe" role="button" tabindex="0" aria-label="Agitar la esfera de nieve" aria-pressed="false"><video class="days31-snowglobe__video" controls preload="metadata" playsinline src="media/videos/Recuerdos_cronologico.mp4">Tu navegador no puede reproducir este video.</video><span class="days31-snowglobe__snow days31-snowglobe__snow--near" aria-hidden="true"></span><span class="days31-snowglobe__snow days31-snowglobe__snow--far" aria-hidden="true"></span><span class="days31-snowglobe__shine" aria-hidden="true"></span></div><div class="days31-snowglobe__base" aria-hidden="true"><span></span></div><p class="days31-snowglobe__hint">Toca la esfera para hacer nevar</p></div>';
            const oldVideo = interactive.querySelector('video');
            oldVideo.outerHTML = '<img class="days31-snowglobe__image" src="media/images/bola-de-nieve.jpg" alt="Dos perritos juntos, la imagen del recuerdo dentro de la bola de nieve">';
            const globe = interactive.querySelector('.days31-snowglobe');
            const shakeSnow = () => {
              globe.classList.remove('is-shaking');
              void globe.offsetWidth;
              globe.classList.add('is-shaking');
              globe.setAttribute('aria-pressed', 'true');
              window.setTimeout(() => globe.setAttribute('aria-pressed', 'false'), 1400);
            };
            globe.addEventListener('click', shakeSnow);
            globe.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); shakeSnow(); } });
            return;
          }
          if (gift.day === 15) {
            const videoSource = gift.media?.[0] || 'media/videos/video-romantico-dia15.mp4';
            interactive.innerHTML = '<div class="days31-video-memory"><video controls autoplay playsinline preload="auto" src="' + videoSource + '">Tu navegador no puede reproducir este video.</video><button class="experience-btn days31-video-memory__fullscreen" type="button">Ver en pantalla completa</button></div>';
            const video = interactive.querySelector('video');
            const fullscreenButton = interactive.querySelector('.days31-video-memory__fullscreen');
            const enterFullscreen = () => { const request = video.requestFullscreen || video.webkitRequestFullscreen; if (request) void request.call(video).catch(() => undefined); };
            fullscreenButton.addEventListener('click', enterFullscreen);
            void video.play().catch(() => undefined);
            window.setTimeout(enterFullscreen, 40);
            return;
          }
          if (gift.day === 14) {
            interactive.innerHTML = '<div class="days31-pumpkin-promise"><p class="days31-pumpkin-promise__message">Este no es un vale, esta es una promesa de ir en octubre a una finca fría y hacer tallado de calabazas. Estás cordialmente invitada, mi lucecita. No faltes.</p><div class="days31-pumpkin-promise__countdown" role="timer" aria-live="polite"></div><small>La cuenta regresiva termina el 1 de octubre de 2027.</small></div>';
            const countdown = interactive.querySelector('.days31-pumpkin-promise__countdown');
            const target = new Date('2027-10-01T00:00:00-06:00').getTime();
            const updateCountdown = () => { const remaining = Math.max(0, target - Date.now()); const totalSeconds = Math.floor(remaining / 1000); const days = Math.floor(totalSeconds / 86400); const hours = Math.floor((totalSeconds % 86400) / 3600); const minutes = Math.floor((totalSeconds % 3600) / 60); const seconds = totalSeconds % 60; countdown.textContent = remaining ? days + ' días · ' + String(hours).padStart(2, '0') + ' h · ' + String(minutes).padStart(2, '0') + ' min · ' + String(seconds).padStart(2, '0') + ' s' : '¡Ya es octubre!'; };
            updateCountdown();
            const countdownTimer = window.setInterval(updateCountdown, 1000);
            scene._removeCountdown = () => window.clearInterval(countdownTimer);
            return;
          }
          if (gift.day === 12) {
            interactive.innerHTML = '<div class="days31-letter days31-letter--lights"><span class="days31-seal">♥</span><p>Mi lucesita,</p><p>Cada día que pasa desde que te conozco he pensado en ti, y cada día que pasa pienso aún más en ti.</p><p>Sé que todo parece complicado y difícil por ahora, pero sé que pronto voy a lograr todo lo que estoy intentando. Entonces podremos cumplir todo eso con lo que hemos soñado.</p><p>Y podrás volver a esta carta riéndote, porque no fue fácil, pero se logró. Porque todo el esfuerzo habrá valido la pena y tendremos muchos más días para construir nuestros sueños juntos.</p><p>Gracias por ser mi calma, mi ilusión y esa lucecita que hace que incluso los días difíciles tengan sentido.</p><p>Con todo mi amor,<br>yo ♡</p></div>';
            return;
          }
          const defaults = {
            envelope: '<div class="days31-letter days31-envelope" data-letter><span class="days31-seal">♥</span><p class="days31-typing">Para ti, con todo mi amor. Gracias por hacer diciembre más bonito. ♡</p></div>',
            letters: '<div class="days31-letter"><p>Ábreme cuando necesites recordar que siempre hay un lugar para ti.</p></div>',
            rats: '<div class="days31-rats-stage">' + rats + '<p>Toca a las ratitas para acercarlas y formar un corazón.</p></div>',
            puzzle: '<div class="days31-puzzle" data-puzzle></div><button class="experience-btn" data-puzzle-reset>Mezclar de nuevo</button>',
            quiz: '<div class="days31-quiz"><p>¿Qué palabra describe mejor este calendario?</p><button class="experience-btn" data-answer="no">Un lunes</button><button class="experience-btn" data-answer="yes">Una historia de amor</button><strong data-quiz-result></strong></div>',
            moon: '<div class="days31-moon-demo"><div class="days31-moon-orb" role="img" aria-label="Luna gibosa creciente, 95 por ciento iluminada"></div><div class="days31-moon-meta"><strong>28 de junio de 2026</strong><p>Luna gibosa creciente · 95% iluminada</p></div></div>',
            ticket: '<div class="days31-coupon">Vale por una cita sorpresa ♡</div>',
            mirror: '<div class="days31-scene__ascii">.,:;irsXA253hMHGS#9B&amp;@<br>THE DIVINE FEMININE<br>.,:;irsXA253hMHGS#9B&amp;@</div>',
            vinyl: '<div class="days31-vinyl-demo">◉ <button class="experience-btn" data-play>Reproducir sonido</button></div>',
            voice: '<div class="days31-vinyl-demo">◉ <button class="experience-btn" data-play>Escuchar mensaje</button></div>'
          };
          interactive.innerHTML = defaults[gift.type] || '<div class="days31-demo-card"><strong>Tu sorpresa está lista.</strong><p>Esta experiencia utiliza la ilustración, el sonido y la ambientación del día.</p><button class="experience-btn" data-sparkle>Descubrir</button></div>';
          if (!defaults[gift.type]) interactive.replaceChildren();
          const ratArt = interactive.querySelector('.days31-scene__rats');
          if (ratArt) ratArt.addEventListener('click', () => { ratArt.classList.toggle('is-embracing'); playPackageSound('sparkle'); interactive.insertAdjacentHTML('beforeend', '<span class="days31-heart-pop">♡</span>'); });
          const puzzle = interactive.querySelector('[data-puzzle]');
          if (puzzle) { puzzle.innerHTML = Array.from({ length: 9 }, (_, index) => '<button type="button" data-piece="' + index + '">' + (index + 1) + '</button>').sort(() => Math.random() - .5).join(''); puzzle.addEventListener('click', event => { const piece = event.target.closest('[data-piece]'); if (piece) { piece.classList.add('is-placed'); playPackageSound('click'); if (puzzle.querySelectorAll('.is-placed').length === 9) { puzzle.classList.add('is-complete'); playPackageSound('success'); } } }); }
          const answer = interactive.querySelector('[data-answer="yes"]'); if (answer) answer.addEventListener('click', () => { interactive.querySelector('[data-quiz-result]').textContent = '¡Correcto! ♡'; playPackageSound('success'); });
          const play = interactive.querySelector('[data-play]'); if (play) play.addEventListener('click', () => { playPackageSound('click'); play.textContent = 'Reproduciendo…'; });
          const exportButton = interactive.querySelector('.days31-export'); if (exportButton) exportButton.addEventListener('click', () => { const blob = new Blob([interactive.querySelector('textarea').value], { type: 'text/plain;charset=utf-8' }); const link = document.createElement('a'); link.href = URL.createObjectURL(blob); link.download = 'capsula-del-tiempo.txt'; link.click(); URL.revokeObjectURL(link.href); });
        };
      };
      const openScene = item => {
        if (!canOpen(item)) return;
        if (!opened.includes(item.day)) {
          opened.push(Number(item.day));
          save(openedKey, [...new Set(opened)]);
        }
        const button = packageGrid.querySelector('[data-day="' + item.day + '"]');
        if (button) {
          button.classList.add('is-opened');
          if (!button.querySelector('.days31-door-label')) {
            const label = document.createElement('span');
            label.className = 'days31-door-label';
            label.textContent = displayLabel(item);
            button.append(label);
          }
        }
         sceneHost.innerHTML = sceneMarkup(item);
         const scene = sceneHost.querySelector('.days31-scene');
         if (item.day === 20) scene.querySelector('.days31-scene__copy > p').textContent = 'Una pequeña galería con algunas de las cosas que hacen especial tu mundo.';
         if (item.day === 16) {
           const visitWorld = document.createElement('button');
           visitWorld.type = 'button';
           visitWorld.className = 'experience-btn days31-visit-world';
           visitWorld.dataset.visitWorld = 'true';
           visitWorld.textContent = 'Visítalos';
           scene.querySelector('.days31-scene__action')?.before(visitWorld);
         }
        if (item.day === 12) {
          scene.querySelector('.days31-scene__open').textContent = 'Abrir la carta';
          scene.querySelector('.days31-scene__action').textContent = 'Volver a leer la carta';
        }
         addSceneInteraction(item, scene);
        if ([2, 3].includes(item.day)) {
          sceneHost.querySelector('.days31-scene__copy > h3').textContent = 'Audio de amor';
          sceneHost.querySelector('.days31-scene__copy > p').textContent = 'Un audio de amor para escuchar cuando quieras sentirme cerca.';
        }
        playPackageSound('open');
        modal.showModal();
      };
      const prologueButton = document.createElement('button');
      prologueButton.type = 'button';
      prologueButton.className = 'advent__day days31-prologue-door is-opened';
      prologueButton.innerHTML = '<span class="advent__door-number">30</span><span class="advent__door-mark">☾</span><small>NOV · Edward</small><span class="days31-door-label">' + (packageConfig.labels?.[0] || 'Regalo crepusculón') + '</span>';
      prologueButton.title = 'Abrir el regalo de Edward del 30 de noviembre';
      prologueButton.addEventListener('click', () => {
        sceneHost.innerHTML = '<article class="days31-scene days31-scene--prologue"><div class="days31-opening" data-gift-opening><div class="days31-opening__light"></div><div class="days31-opening__content" data-gift-content><img class="days31-prologue-image" src="media/images/feliz-navidad-crepusculona-regalo.png" alt="Edward sostiene un regalo navideño"></div><div class="days31-opening__box"><span class="days31-opening__lid"></span><span class="days31-opening__ribbon"></span><span class="days31-opening__front"></span></div><div class="days31-opening__particles" aria-hidden="true">✦　♡　✦　♡　✦</div><button class="experience-btn days31-scene__open" type="button">Abrir el regalo</button></div><div class="days31-scene__copy" data-gift-reveal hidden><span class="days31-kicker">30 de noviembre · prólogo</span><h3>El verdadero comienzo</h3><p>Este regalo se conserva intacto como la entrada a los 31 días.</p><button class="experience-btn days31-scene__action" type="button">Repetir apertura</button></div></article>';
        const scene = sceneHost.querySelector('.days31-scene');
        const opening = scene.querySelector('[data-gift-opening]');
        const reveal = scene.querySelector('[data-gift-reveal]');
        const openButton = scene.querySelector('.days31-scene__open');
        const repeatButton = scene.querySelector('.days31-scene__action');
        const revealEdward = () => {
          openButton.hidden = true;
          opening.classList.add('is-opened');
          playPackageSound('open');
          window.setTimeout(() => {
            reveal.hidden = false;
            reveal.classList.add('is-visible');
          }, 900);
        };
        openButton.addEventListener('click', revealEdward);
        repeatButton.addEventListener('click', () => {
          opening.classList.remove('is-opened');
          reveal.hidden = true;
          reveal.classList.remove('is-visible');
          openButton.hidden = false;
        });
        modal.showModal();
      });
      grid.append(prologueButton);

      const hintIcons = { envelope: '✉', rats: '♡', photo: '▧', vinyl: '◌', puzzle: '▦', apple: '🍎', devil: '♢', moon: '☾', ticket: '🎟', globe: '◎', game: '♧', mirror: '◈', letters: '✍', star: '★', frame: '▣', pet: '🐀', book: '▤', voice: '📼', map: '⌖', cinema: '▹', butterfly: '♧', house: '⌂', chest: '▣', tree: '♠', gift: '♢' };
      packageConfig.days.forEach(item => {
        const button = document.createElement('button');
        const unlocked = canOpen(item); const isOpened = opened.includes(item.day); button.type = 'button'; button.dataset.day = item.day; button.className = 'advent__day days31-door' + (isOpened ? ' is-opened' : ''); button.disabled = !unlocked; button.innerHTML = '<span class="advent__door-number">' + String(item.day).padStart(2, '0') + '</span><span class="advent__door-mark">' + (hintIcons[item.type] || '✦') + '</span><small>' + (unlocked ? 'Abrir' : 'Bloqueado') + '</small>' + (isOpened ? '<span class="days31-door-label">' + displayLabel(item) + '</span>' : ''); button.title = isOpened ? item.title : unlocked ? 'Abrir el regalo del día ' + item.day : 'Se desbloquea el ' + item.date; button.addEventListener('click', () => openScene(item)); grid.append(button);
      });
      grid.querySelectorAll('.days31-door:not(.is-opened) .days31-door-label').forEach(label => label.remove());
      modal.querySelector('.days31-modal__close').addEventListener('click', () => modal.close());
      modal.addEventListener('close', () => {
        const activeScene = sceneHost.querySelector('.days31-scene');
        if (activeScene && activeScene._removeGameMessage) activeScene._removeGameMessage();
        const activeFrame = sceneHost.querySelector('[data-calendar-game-frame]');
        if (activeFrame) activeFrame.src = 'about:blank';
        sceneHost.replaceChildren();
      });
    } catch (error) {
      console.warn('No se pudo cargar 31 Days of You', error);
    }
  };
  void init31DaysCalendar();

  const openedGifts = storage('mi-calabacita-opened-gifts') || [];
  const giftList = experienceRoot.querySelector('[data-gift-list]');
  if (giftList) {
  const modal = document.createElement('dialog'); modal.className = 'gift-modal'; modal.innerHTML = '<div class="gift-modal__content"><h4 data-gift-modal-title></h4><div data-gift-modal-body></div><div class="gift-modal__actions"><button class="experience-btn secondary" data-gift-close type="button">Cerrar</button><button class="experience-btn" data-gift-use type="button" hidden>Marcar como utilizado</button></div></div>'; document.body.append(modal);
  let activeGift = null;
  const openGift = gift => { activeGift = gift; if (!openedGifts.includes(gift.id)) { openedGifts.push(gift.id); save('mi-calabacita-opened-gifts', openedGifts); renderGifts(); } modal.querySelector('[data-gift-modal-title]').textContent = gift.title; const body = modal.querySelector('[data-gift-modal-body]'); body.innerHTML = gift.image ? '<img src="' + gift.image + '" alt="' + gift.title + '" style="width:100%;border-radius:12px;margin-bottom:14px">' + '<p>' + gift.text + '</p>' : '<p>' + gift.text + '</p>'; const use = modal.querySelector('[data-gift-use]'); use.hidden = gift.type !== 'voucher'; use.textContent = storage('mi-calabacita-used-' + gift.id) ? 'Utilizado' : 'Marcar como utilizado'; modal.showModal(); };
  const renderGifts = () => { giftList.innerHTML = ''; CONFIG.gifts.forEach(gift => { const card = document.createElement('button'); card.type = 'button'; card.className = 'gift-card' + (openedGifts.includes(gift.id) ? ' is-opened' : ''); card.innerHTML = '<span class="gift-card__icon">' + gift.icon + '</span><strong>' + gift.title + '</strong><small>' + (openedGifts.includes(gift.id) ? 'Descubierto · tocar para volver a abrir' : 'Aún hay una sorpresa aquí') + '</small><span class="gift-card__state">' + (openedGifts.includes(gift.id) ? 'Abierto' : 'Nuevo') + '</span>'; card.addEventListener('click', () => openGift(gift)); giftList.append(card); }); };
  renderGifts();
  modal.querySelector('[data-gift-close]').addEventListener('click', () => modal.close());
  modal.querySelector('[data-gift-use]').addEventListener('click', () => { if (!activeGift) return; if (!confirm('¿Quieres marcar este vale como utilizado?')) return; save('mi-calabacita-used-' + activeGift.id, true); modal.querySelector('[data-gift-use]').textContent = 'Utilizado'; });
  const box = experienceRoot.querySelector('.gift-box'); box.addEventListener('click', () => { box.classList.add('is-shaking', 'is-open'); setTimeout(() => box.classList.remove('is-shaking'), 500); const sparks = experienceRoot.querySelector('.gift-sparks'); sparks.innerHTML = ''; for (let i = 0; i < 9; i += 1) { const spark = document.createElement('i'); spark.textContent = i % 2 ? '✦' : '♥'; spark.style.left = (35 + Math.random() * 30) + '%'; spark.style.top = (40 + Math.random() * 18) + '%'; spark.style.setProperty('--sx', (Math.random() * 180 - 90) + 'px'); spark.style.setProperty('--sy', (-40 - Math.random() * 100) + 'px'); sparks.append(spark); } const next = CONFIG.gifts.find(gift => !openedGifts.includes(gift.id)) || CONFIG.gifts[0]; setTimeout(() => openGift(next), 500); });

  const adventToggle = experienceRoot.querySelector('[data-advent-toggle]'); const advent = experienceRoot.querySelector('[data-advent]');
  adventToggle.addEventListener('click', () => { advent.hidden = !advent.hidden; if (!advent.hidden && !advent.children.length) { for (let day = 1; day <= 24; day += 1) { const button = document.createElement('button'); button.type = 'button'; button.className = 'advent__day'; button.textContent = day; const now = new Date(); const month = Number(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Guatemala', month: 'numeric' }).format(now)); const currentDay = Number(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Guatemala', day: 'numeric' }).format(now)); const unlocked = month === 12 && currentDay >= day; button.disabled = !unlocked; button.title = unlocked ? 'Abrir regalo del día ' + day : 'Se desbloquea el  día ' + day + ' de diciembre'; button.addEventListener('click', () => openGift({ id: 'advent-' + day, title: day === 24 ? 'La sorpresa de Navidad' : 'Regalo del día ' + day, type: 'special', text: day === 24 ? 'Feliz Navidad, mi calabacita. Gracias por compartir otro pedacito de vida conmigo.' : 'Un pequeño detalle para hacer más bonito tu día ' + day + '.' })); advent.append(button); } } });

  }
  const colorRoot = experienceRoot.querySelector('[data-color-pages]'); const colorTitle = experienceRoot.querySelector('[data-color-title]'); const colorCount = experienceRoot.querySelector('[data-color-count]'); const colorToolStatus = experienceRoot.querySelector('[data-color-tool-status]'); const surprise = experienceRoot.querySelector('[data-color-surprise]'); const palette = experienceRoot.querySelector('[data-color-palette]'); const colorState = storage('mi-calabacita-coloring') || { pages: {}, current: 0 }; let colorPage = colorState.current || 0; let colorTool = 'fill'; let brushSize = 14; let colorValue = CONFIG.coloring.colors[0]; let undo = []; let redo = []; let drawing = false; let lastPoint = null;
  const renderColorPages = () => { colorRoot.innerHTML = ''; ART.forEach((art, index) => { const page = document.createElement('div'); page.className = 'color-book__page' + (index === colorPage ? ' is-active' : ''); page.dataset.colorPage = index; page.innerHTML = art; const saved = colorState.pages[index]; if (saved) { const temp = document.createElement('template'); temp.innerHTML = saved.svg; const restored = temp.content.firstElementChild; page.replaceChildren(restored); } colorRoot.append(page); }); colorTitle.textContent = ['Calabacitas abrazadas','La luna y sus estrellas','Un jardín para nosotros','Bajo el mismo cielo','Casita acogedora','Viaje a la luna','Descanso juntitos','Una tarde bonita'][colorPage]; colorCount.textContent = (colorPage + 1) + ' / ' + ART.length; attachColorPage(); };
  const activeSvg = () => colorRoot.querySelector('.color-book__page.is-active svg');
  const snapshot = () => ({ svg: activeSvg()?.outerHTML || '', canvas: colorRoot.querySelector('.color-book__page.is-active canvas')?.toDataURL() || '' });
  const remember = () => { undo.push(snapshot()); if (undo.length > 20) undo.shift(); redo = []; };
  const attachColorPage = () => { const page = colorRoot.querySelector('.color-book__page.is-active'); const svgEl = page.querySelector('svg'); svgEl.querySelectorAll('.color-zone').forEach(zoneEl => zoneEl.addEventListener('click', event => { if (colorTool !== 'fill') return; event.stopPropagation(); remember(); zoneEl.style.fill = colorValue; saveColor(); colorToolStatus.textContent = 'Zona coloreada. Puedes seguir creando.'; checkColorSurprise(); })); let canvas = page.querySelector('canvas'); let createdCanvas = false; if (!canvas) { canvas = document.createElement('canvas'); canvas.className = 'brush-layer'; canvas.width = 600; canvas.height = 420; page.style.position = 'relative'; page.append(canvas); createdCanvas = true; } const ctx = canvas.getContext('2d'); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; const savedCanvas = colorState.pages[colorPage]?.canvas; if (createdCanvas && savedCanvas) { const savedImage = new Image(); savedImage.onload = () => ctx.drawImage(savedImage, 0, 0, canvas.width, canvas.height); savedImage.src = savedCanvas; } canvas.style.pointerEvents = colorTool === 'fill' ? 'none' : 'auto'; canvas.onpointerdown = event => { if (colorTool === 'fill') return; remember(); drawing = true; lastPoint = point(event, canvas); }; canvas.onpointermove = event => { if (!drawing) return; const next = point(event, canvas); ctx.strokeStyle = colorTool === 'eraser' ? '#fffdf7' : colorValue; ctx.lineWidth = colorTool === 'eraser' ? brushSize * 1.8 : brushSize; ctx.beginPath(); ctx.moveTo(lastPoint.x, lastPoint.y); ctx.lineTo(next.x, next.y); ctx.stroke(); lastPoint = next; }; canvas.onpointerup = () => { if (drawing) { drawing = false; lastPoint = null; saveColor(); } }; canvas.onpointercancel = canvas.onpointerup; };
  const point = (event, canvas) => { const rect = canvas.getBoundingClientRect(); return { x: (event.clientX - rect.left) * canvas.width / rect.width, y: (event.clientY - rect.top) * canvas.height / rect.height }; };
  const saveColor = () => { const page = colorRoot.querySelector('.color-book__page.is-active'); colorState.current = colorPage; colorState.pages[colorPage] = snapshot(); save('mi-calabacita-coloring', colorState); };
  const checkColorSurprise = () => { const count = activeSvg()?.querySelectorAll('.color-zone[style*="fill"]').length || 0; if ((colorPage === 0 && count >= 3) || (colorPage === 1 && count >= 2)) { surprise.hidden = false; surprise.textContent = colorPage === 1 ? 'No importa qué tan lejos esté, siempre quisiera compartir el cielo contigo.' : 'Mi lugar favorito siempre será donde podamos estar juntos.'; } };
  const changeColorPage = direction => { saveColor(); colorPage = Math.max(0, Math.min(ART.length - 1, colorPage + direction)); colorState.current = colorPage; save('mi-calabacita-coloring', colorState); undo = []; redo = []; surprise.hidden = true; renderColorPages(); };
  renderColorPages();
  CONFIG.coloring.colors.forEach(color => { const swatch = document.createElement('button'); swatch.type = 'button'; swatch.className = 'color-swatch' + (color === colorValue ? ' is-selected' : ''); swatch.style.background = color; swatch.setAttribute('aria-label', 'Elegir color'); swatch.addEventListener('click', () => { colorValue = color; palette.querySelectorAll('.color-swatch').forEach(item => item.classList.remove('is-selected')); swatch.classList.add('is-selected'); }); palette.append(swatch); });
  experienceRoot.querySelector('[data-color-prev]').addEventListener('click', () => changeColorPage(-1)); experienceRoot.querySelector('[data-color-next]').addEventListener('click', () => changeColorPage(1));
  experienceRoot.querySelectorAll('[data-tool]').forEach(button => button.addEventListener('click', () => { colorTool = button.dataset.tool; experienceRoot.querySelectorAll('[data-tool]').forEach(item => item.classList.toggle('is-active', item === button)); attachColorPage(); })); experienceRoot.querySelectorAll('[data-tool-size]').forEach(button => button.addEventListener('click', () => { brushSize = Number(button.dataset.toolSize); colorToolStatus.textContent = 'Grosor seleccionado: ' + brushSize; }));
  experienceRoot.querySelector('[data-color-save]').addEventListener('click', () => { saveColor(); colorToolStatus.textContent = 'Guardado en este dispositivo.'; }); experienceRoot.querySelector('[data-color-reset]').addEventListener('click', () => { if (!confirm('¿Quieres limpiar esta página?')) return; colorState.pages[colorPage] = null; save('mi-calabacita-coloring', colorState); undo = []; redo = []; renderColorPages(); });
  experienceRoot.querySelector('[data-color-undo]').addEventListener('click', () => { const previous = undo.pop(); if (!previous) return; redo.push(snapshot()); colorState.pages[colorPage] = previous; save('mi-calabacita-coloring', colorState); renderColorPages(); }); experienceRoot.querySelector('[data-color-redo]').addEventListener('click', () => { const next = redo.pop(); if (!next) return; undo.push(snapshot()); colorState.pages[colorPage] = next; save('mi-calabacita-coloring', colorState); renderColorPages(); });
  experienceRoot.querySelector('[data-color-export]').addEventListener('click', async () => { const page = colorRoot.querySelector('.color-book__page.is-active'); const svgEl = page.querySelector('svg'); const brush = page.querySelector('canvas'); const image = new Image(); const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svgEl)], { type: 'image/svg+xml' })); image.onload = () => { const canvas = document.createElement('canvas'); canvas.width = 1200; canvas.height = 840; const ctx = canvas.getContext('2d'); ctx.fillStyle = '#fffdf7'; ctx.fillRect(0, 0, canvas.width, canvas.height); ctx.drawImage(image, 0, 0, canvas.width, canvas.height); if (brush) ctx.drawImage(brush, 0, 0, canvas.width, canvas.height); URL.revokeObjectURL(url); const link = document.createElement('a'); link.download = 'mi-calabacita-' + (colorPage + 1) + '.png'; link.href = canvas.toDataURL('image/png'); link.click(); }; image.src = url; });

  const egg = document.createElement('button'); egg.type = 'button'; egg.className = 'experience-egg'; egg.setAttribute('aria-label', 'Descubrir a Coco y Nacho'); egg.innerHTML = '<span class="experience-egg__art">✦</span>'; document.body.append(egg); setTimeout(() => egg.classList.add('is-visible'), 12000); egg.addEventListener('click', () => { tabs[0].click(); experienceRoot.scrollIntoView({ behavior: 'smooth' }); worldMessage.textContent = 'Encontraste un destellito de Coco y Nacho. ✦'; worldMessage.classList.add('is-visible'); });
})();
