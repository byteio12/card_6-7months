// ====== CONFIGURACIÓN ======
// Si quieres cifras exactas, cambia estos valores por los reales.
const MESES   = 7;
const HORAS   = MESES * 30 * 24;   // 5,040  (mes = 30 días)
const MINUTOS = HORAS * 60;        // 302,400

// ====== UTILIDADES ======
const $ = (id) => document.getElementById(id);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const fmt = (n) => Math.round(n).toLocaleString('es-GT');

function countTo(el, target, duration) {
  return new Promise((resolve) => {
    const start = performance.now();
    function frame(now) {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
      el.textContent = fmt(target * eased);
      if (t < 1) requestAnimationFrame(frame);
      else resolve();
    }
    requestAnimationFrame(frame);
  });
}

function pop(el) {
  el.classList.remove('pop');
  void el.offsetWidth; // reinicia la animación
  el.classList.add('pop');
}

// ====== CORAZONES DE FONDO ======
(function hearts() {
  const symbols = ['\u2665', '\u2764', '\uD83D\uDC96', '\uD83D\uDC95'];
  for (let i = 0; i < 28; i++) {
    const s = document.createElement('span');
    s.className = 'heart';
    s.textContent = symbols[i % symbols.length];
    s.style.left = Math.random() * 100 + 'vw';
    s.style.fontSize = 14 + Math.random() * 30 + 'px';
    s.style.animationDuration = 7 + Math.random() * 9 + 's';
    s.style.animationDelay = -Math.random() * 14 + 's';
    document.body.appendChild(s);
  }
})();

// ====== TEXTO DE LAS CARTAS (edítalo a tu gusto) ======
// Separa los párrafos con una línea en blanco (\n\n).
const LETTERS = [
  {
    title: 'Felices 7 meses mi llaveritoooo!!!💌',
    text:
      'Estoy feliz de pasar otro mes enamoradisismo del amor de mi vida, porque, desde ese 23 de abril, tú le das felicidad a mis días. Te amo con todo mi corazoncito y ojalá sigamos muchísimos meses más, ya sea como novios o celebrando cuando nos conocimos JSJSJJSJSJS. Tú eres ese sol que hizo brillar mi mundo y una alegría que no sabes cómo la siento.\n\n'+
      'Ahora que será nuestra primera Navidad (y que sea la primera de muchisisisimas más), habrá un estilo navideño en cada detalle que te dé esta fecha JSJSJSJSJS. Qué casualidad que nos conociéramos un 23 de abril (tan normal en el calendario), pero se volvió el evento más importante de mi vida: el día en que el destino me dio lo mejor después de tiempos oscuros y malos. Si avanzamos meses hasta diciembre, el 23 queda 1 dia antes de Nochebuena y 2 antes de Navidad, así que cada año es un recordatorio del GRAN regalo que me mandó el universo en este 2026.\n\n'+
      'Cada día vivo más y más enamorado de ti, por como me tratas y por los "te amo" que sé que son de corazón. Contigo quiero resolverlo todo y entenderte, más en esos dias malos o que no nos entendamos, porque nadie se parece a ti (y ni se compara).\n\n'+
      'Te amo con todo mi corazón, estás en los pensamientos de mi mente y en cada latido de mi corazón. Amo y adoro cada cosa de ti, porque para mi todo lo tuyo, es perfecto. Anhelo que sigamos juntos muchisisisismo tiempo y daría todo por estar a tu lado en cualquier momento.\n\n'+
      'Nunca creí enamorarme tanto de alguien como para pensarte cada día y querer ser mejor. Gracias por otro mes más desde que nos conocimos y por hacerme sentir tan amado. Ninguna palabra alcanza para decir lo que siento, te amo mucho y te amaré por siempre.\n\n'+
      'Te amo muchisisisisimo mi princesa pechochaaa hermcochaaa chulaaa perfectaaaa maravillosaaaaa ñamy ñamy espectacular úniquisisisima coqueta (del buen modo) ♾️/1000000 😽💖💖💖💖💖💖'
  },
  {
    title: 'Para mi,"Te amo" significa:',
    text:
      'Que te acepto tal y como eres (que es algo que te he dicho, me enamora bastante). No quiero cambiarte., me encantas así como eres y que vayas mejorando en todo lo costoso y que crezcas para bien. Quiero que alcances tus sueños. Quiero verte brillar y estar ahí contigo, en los momentos buenos y en los malos. Te respeto, confío en ti y te admiro por la gran persona que eres. Se lo que me has contado y lo que has vivido, y no hay nada ahí que me haga verte distinto, al contrario, te abrazo con eso. No pienso rendirme cuando se nos presenten retos o dificultades, porque yo se que vale la pena. Elijo estar contigo en todo, porque haces que mi vida sea mucho mejor cuando estamos juntos. Estaré ahí para ti, siempre. Tal vez llegue tarde algún día o se me complique llegar o (no quisiera decir esto) no llegará, pero te aseguro, yo haría todo para estar ahí... contigo.\n\n'+
      'Te amo infinitamente, mi niñaaaaaaa.'
  }
];

// ====== TEXTO DEL REGALO DE NAVIDAD (edítalo a tu gusto) ======
const GIFT = {
  title: 'Feliz Navidad, mi niña 🎄',
  text:
    'Gracias por ser el mejor regalo de este año. ' +
    'Que esta sea la primera de muchísimas Navidades juntos. ' +
    'Te amo muchisisisimo 💖'
};

// ====== TEXTO DE LAS 2 HOJAS (edítalo a tu gusto) ======
// title = lo que se ve por delante · text = lo que se lee al darle la vuelta (mantenlo cortito)
const SHEETS = [
  {
    title: 'Te amo a la forma que Deadpool',
    text:
      '1. Escucha estuve pensando... El por que hacemos tan buena pareja\n\n'+
      '2. Bueno... Tus locuras van con las mias. \n\n' +
      '3. En serio, somos 2 de rompecabezas con orillas curvas. Pero cuando los unes se puede ver toda la imagen. \n\n'+
      '4. No tienes que ser un superheroe para quedarte con la chica... La chica correcta hara salir al heroe que tienes dentro. \n\n'+
      '5. Juro que te buscare en la primera vida y pondre "Careless Whisper" en mi radio o casetera bajo tu ventana... WHAAM!!! \n\n'+
      '6. Besame como si me hubieras extrañado. \n\n'+
      'I loveee youuu pinki pieee 😽💕💕💕💕'
  },
  {
    title: 'Surpriseee!!!! 🎄',
    // Pon aquí la imagen de cada portada y el nombre del artista
    songs: [
      { cover: 'portada1.jpeg', artist: 'zzoilo ft. Aitana' },
      { cover: 'portada2.jpeg', artist: 'Rio Roma' }
    ],
    text:
      'Entre toda esta tematica de Navidad y el frio. Hay otra cosa que me importa más que un regalo de naidad:Eres tu. Estos 7 meses, han sido mucho más que confirmacion que: Entre tanta gente, tantos planos o tantas fechas, tu eres a la que quiero para toditititia la vidaaaaaaa.\n\n' +
      'A veces. me pasa que, sin planearlo me moviste del piso y me cambiaste de tono a mi vida. pero todo el centro, es ese alivio que llegue a encontrar, al hablarte y las ganas de siempre elegirte. \n\n'+
      'Y si, te dedico esas 2 canciones, mas la ultima. Aunque las 2 tienen lo mismo que quiero decirte JSJSJSSJ, porque yo no sabria decirte lo mismo que dicen estas cancion, es tanto el amor que te tengo que necesito del recurso mas bonito para decirle a alguien tan hermosa como tu, del amor que te tengo.'
  }
];

// ====== SISTEMA DE CARGA ======
// Mientras se ve la pantalla de carga, se descargan las letras y las imágenes,
// para que después todo aparezca al instante y sin saltos.
(function loader() {
  const el = $('loader');
  const bar = $('loaderFill');
  const txt = $('loaderText');

  // Imágenes: se toman solas de SHEETS (las portadas de las canciones)
  const images = SHEETS.flatMap((s) => (s.songs || []).map((x) => x.cover));
  // Letras que usa la página
  const fonts = ['400 1em Pacifico', '500 1em Caveat', '700 1em Caveat'];
  const sample = 'Aa Bb ñÑ áéíóú ¡!¿? 0123456789 ♥';

  const keep = [];            // evita que el navegador suelte las imágenes ya descargadas
  let done = 0;
  const count = (p) => p.catch(() => {}).then(() => { done++; });

  // 1) Estilos y página
  const pageReady = new Promise((res) => {
    if (document.readyState === 'complete') res();
    else window.addEventListener('load', res, { once: true });
  });
  const tasks = [count(pageReady)];

  // 2) Letras (se piden cuando los estilos ya cargaron)
  fonts.forEach((spec) => {
    tasks.push(count(pageReady.then(() =>
      document.fonts && document.fonts.load ? document.fonts.load(spec, sample) : null
    )));
  });

  // 3) Imágenes (si falta alguna, se sigue igual)
  images.forEach((src) => {
    tasks.push(count(new Promise((res) => {
      const img = new Image();
      img.onload = img.onerror = () => res();
      img.src = src;
      keep.push(img);
    })));
  });

  const total = tasks.length;
  const start = performance.now();
  let finished = false;

  // Termina cuando todo cargó (o a los 10 s, para no quedarse pegado) y pasó un mínimo de tiempo
  Promise.race([Promise.all(tasks), sleep(10000)]).then(async () => {
    await sleep(Math.max(0, 900 - (performance.now() - start)));
    finished = true;
  });

  // Barra de progreso suave
  let shown = 0;
  function tick() {
    const target = finished ? 100 : Math.min(95, (done / total) * 100);
    shown += (target - shown) * 0.15;
    if (target - shown < 0.4) shown = target;
    bar.style.width = shown + '%';
    txt.textContent = 'Cargando… ' + Math.round(shown) + '%';

    if (finished && shown >= 100) {
      txt.textContent = '¡Listo! 💖';
      el.classList.add('done');
      document.body.classList.remove('loading');
      setTimeout(() => el.remove(), 900);
      return;
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();

// ====== FONDO NAVIDEÑO: luces y nieve ======
function buildLights() {
  const n = Math.ceil(window.innerWidth / 48) + 2;
  ['lightsTop', 'lightsBottom'].forEach((id) => {
    const ul = $(id);
    ul.innerHTML = '';
    for (let i = 0; i < n; i++) ul.appendChild(document.createElement('li'));
  });
}
function buildSnow() {
  const box = $('snow');
  for (let i = 0; i < 40; i++) {
    const f = document.createElement('span');
    f.className = 'flake';
    const size = 3 + Math.random() * 5;
    f.style.width = f.style.height = size + 'px';
    f.style.left = Math.random() * 100 + '%';
    f.style.animationDuration = 8 + Math.random() * 10 + 's';
    f.style.animationDelay = -Math.random() * 18 + 's';
    box.appendChild(f);
  }
}
buildLights();
buildSnow();
window.addEventListener('resize', buildLights);

// ====== CARTAS INTERACTIVAS ======
function initGift() {
  const modal = $('letterModal');
  let current = null;
  let currentIndex = -1;
  let busy = false;
  const opened = new Set();             // qué cartas ya se abrieron

  async function openLetter(btn, i) {
    if (busy) return;
    busy = true;
    current = btn;
    currentIndex = i;
    btn.classList.add('open');           // se abre el sobre
    await sleep(850);
    $('letterTitle').textContent = LETTERS[i].title;
    const body = $('letterBody');
    body.innerHTML = '';
    LETTERS[i].text.split('\n\n').forEach((t) => {
      const p = document.createElement('p');
      p.textContent = t;
      body.appendChild(p);
    });
    modal.hidden = false;
    void modal.offsetWidth;
    modal.classList.add('show');
    $('letterClose').focus();
  }

  async function closeLetter() {
    if (!current) return;
    modal.classList.remove('show');
    await sleep(350);
    modal.hidden = true;
    current.classList.remove('open');
    current.focus();
    opened.add(currentIndex);
    current = null;
    busy = false;

    // Cuando ya abrió los 2 sobres, aparece el regalo de Navidad
    if (opened.size === document.querySelectorAll('.mail').length) {
      await sleep(700);
      showPresent();
    }
  }

  document.querySelectorAll('.mail').forEach((btn, i) =>
    btn.addEventListener('click', () => openLetter(btn, i))
  );
  $('letterClose').addEventListener('click', closeLetter);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeLetter(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.hidden) closeLetter(); });
}
initGift();

// ====== REGALO DE NAVIDAD ======
let presentShown = false;

async function showPresent() {
  if (presentShown) return;
  presentShown = true;
  const gift = $('gift');
  const present = $('present');

  gift.classList.remove('show');         // se van los sobres
  await sleep(900);
  gift.hidden = true;

  $('presentTitle').textContent = GIFT.title;
  $('presentText').textContent = GIFT.text;
  present.hidden = false;
  void present.offsetWidth;
  present.classList.add('show');

  const box = $('presentBox');
  box.addEventListener('click', () => openPresent(box), { once: true });
}

async function openPresent(box) {
  box.classList.add('open');             // vuela la tapa y sube la tarjeta
  $('presentHint').classList.add('gone');
  await sleep(450);
  confettiBurst(box);
  await sleep(900);
  $('presentMsg').classList.add('show');
  await sleep(2200);
  showSheets();
}

// ====== LAS 2 HOJAS ======
async function showSheets() {
  const wrap = $('sheets');
  const sheets = wrap.querySelectorAll('.sheet');

  sheets.forEach((s, i) => {
    s.querySelector('.s-title').textContent = SHEETS[i].title;
    s.addEventListener('click', () => openSheet(s, SHEETS[i]));
  });

  const modal = $('sheetModal');
  $('noteClose').addEventListener('click', closeSheet);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeSheet(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.hidden) closeSheet(); });

  $('present').classList.add('compact');   // el regalo se achica
  $('app').classList.add('scroll');        // por si la pantalla es bajita
  await sleep(800);

  wrap.hidden = false;
  void wrap.offsetWidth;
  sheets.forEach((s, i) => setTimeout(() => s.classList.add('in'), i * 350));
}

// Abre la hoja en grande
let lastSheet = null;

function openSheet(btn, data) {
  lastSheet = btn;
  $('noteTitle').textContent = data.title;

  const songs = $('noteSongs');
  songs.innerHTML = '';
  songs.hidden = !data.songs;
  (data.songs || []).forEach((song, i) => {
    const fig = document.createElement('figure');
    const box = document.createElement('div');
    box.className = 'cover';
    box.textContent = 'Portada ' + (i + 1);   // se ve si no hay imagen
    const img = document.createElement('img');
    img.alt = 'Portada de ' + song.artist;
    img.onerror = () => img.remove();
    img.src = song.cover;
    box.appendChild(img);
    const cap = document.createElement('figcaption');
    cap.textContent = song.artist;
    fig.append(box, cap);
    songs.appendChild(fig);
  });

  const body = $('noteBody');
  body.innerHTML = '';
  data.text.split('\n\n').forEach((t) => {
    const p = document.createElement('p');
    p.textContent = t;
    body.appendChild(p);
  });

  const modal = $('sheetModal');
  modal.hidden = false;
  void modal.offsetWidth;
  modal.classList.add('show');
  modal.querySelector('.note').scrollTop = 0;
  $('noteClose').focus({ preventScroll: true });
}

async function closeSheet() {
  const modal = $('sheetModal');
  modal.classList.remove('show');
  await sleep(350);
  modal.hidden = true;
  if (lastSheet) lastSheet.focus({ preventScroll: true });
}

function confettiBurst(origin) {
  const layer = $('confetti');
  const colors = ['#ff4040', '#ffd54a', '#3ddc84', '#4aa3ff', '#ff8ad0', '#ffffff'];
  const r = origin.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height * 0.3;
  const fall = window.innerHeight - cy + 60;

  for (let i = 0; i < 80; i++) {
    const el = document.createElement('div');
    el.className = 'piece';
    const w = 6 + Math.random() * 6;
    el.style.width = w + 'px';
    el.style.height = (Math.random() < 0.5 ? w : w * 2) + 'px';
    el.style.background = colors[i % colors.length];
    el.style.borderRadius = Math.random() < 0.3 ? '50%' : '2px';
    el.style.left = cx + 'px';
    el.style.top = cy + 'px';
    layer.appendChild(el);

    if (!el.animate) { setTimeout(() => el.remove(), 100); continue; }

    const dx = (Math.random() - 0.5) * Math.min(window.innerWidth * 0.9, 700);
    const up = -(140 + Math.random() * 280);
    const rot = Math.random() * 720 - 360;
    const anim = el.animate([
      { transform: 'translate(0,0) rotate(0deg)', opacity: 1 },
      { transform: `translate(${dx * 0.6}px,${up}px) rotate(${rot / 2}deg)`, opacity: 1, offset: 0.35 },
      { transform: `translate(${dx}px,${fall}px) rotate(${rot}deg)`, opacity: 0.9 }
    ], { duration: 2000 + Math.random() * 1600, easing: 'cubic-bezier(.3,.6,.5,1)', fill: 'forwards' });
    anim.onfinish = () => el.remove();
  }
}

// ====== SECUENCIA PRINCIPAL ======
async function startSequence() {
  const app = $('app');
  const intro = $('intro');
  const counter = $('counter');

  // 1) Se va el título y aparece el contador
  intro.classList.add('hide');
  await sleep(700);
  intro.hidden = true;
  counter.hidden = false;

  // Fondo blanco para las cifras
  document.body.classList.add('on-white');
  await sleep(1100);

  $('lead').classList.add('show');
  await sleep(900);

  // 2) Minutos
  $('rowMin').classList.add('show');
  await countTo($('nMin'), MINUTOS, 2200);
  await sleep(600);

  // 3) Horas
  $('rowHrs').classList.add('show');
  await countTo($('nHrs'), HORAS, 2000);
  await sleep(600);

  // 4) Se quitan minutos y horas; los meses quedan solos, grandes y centrados
  $('rowMin').classList.add('gone');
  $('rowHrs').classList.add('gone');
  await sleep(1100);
  $('rowMes').classList.add('big', 'show');
  await sleep(700);

  // 5) Meses, uno por uno
  const nMes = $('nMes');
  for (let i = 1; i <= MESES - 1; i++) {
    nMes.textContent = i;
    pop(nMes);
    await sleep(i === MESES - 1 ? 1000 : 750);
  }

  // 6) Del 6 al 7: aparece "6-7" y la pantalla se mueve (el 67)
  nMes.textContent = '6-7';
  pop(nMes);
  app.classList.add('shake');
  await sleep(2400);
  app.classList.remove('shake');

  // 7) Llega el 7 y se ilumina por detrás (sigue el fondo blanco)
  nMes.textContent = MESES;
  pop(nMes);
  await sleep(1300);
  $('rowMes').classList.add('lit');
  await sleep(900);
  $('tail').classList.add('show');
  await sleep(3500);

  // 8) Fondo amarillo + regalo
  counter.classList.add('hide');
  await sleep(900);
  counter.hidden = true;
  document.body.classList.add('on-xmas');   // fondo navideño sobre el blanco
  await sleep(700);
  const gift = $('gift');
  gift.hidden = false;
  void gift.offsetWidth;
  gift.classList.add('show');
}

// Un solo click inicia todo
function onFirstClick() {
  if (document.body.classList.contains('loading')) return;   // todavía cargando
  document.removeEventListener('click', onFirstClick);
  startSequence();
}
document.addEventListener('click', onFirstClick);
