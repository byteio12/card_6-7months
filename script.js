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
      'Estoy feliz de pasar otro mes enamoradisismo del amor de mi vida, porque, desde ese 23 de abril, tú le das felicidad a mis días. Te amo con todo mi corazoncito y ojalá sigamos muchísimos meses más, ya sea como novios o celebrando cuando nos conocimos JSJSJJSJSJS. Tú eres ese sol que hizo brillar mi mundo y una alegría que nO sabes cómo la siento.\n\n'+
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
  let busy = false;

  async function openLetter(btn, i) {
    if (busy) return;
    busy = true;
    current = btn;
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
    current = null;
    busy = false;
  }

  document.querySelectorAll('.mail').forEach((btn, i) =>
    btn.addEventListener('click', () => openLetter(btn, i))
  );
  $('letterClose').addEventListener('click', closeLetter);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeLetter(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.hidden) closeLetter(); });
}
initGift();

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
document.addEventListener('click', startSequence, { once: true });