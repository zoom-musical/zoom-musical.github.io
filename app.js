/* ===========================================================
   Zoom Musical - logica de la pagina
   Cambiar de album = cambiar body[data-theme] + repintar la ficha.
   =========================================================== */

const $  = (s) => document.querySelector(s);
const el = (id) => document.getElementById(id);

/* Los discos con oculto: true no se muestran (grid, menu, busqueda, portada). */
for (let i = ALBUMS.length - 1; i >= 0; i--) if (ALBUMS[i].oculto) ALBUMS.splice(i, 1);

const byId = (id) => ALBUMS.find(a => a.id === id);

/* Version de las imagenes. Subir este numero cuando se reemplace una
   portada o una foto, si no el navegador sigue mostrando la vieja.
   En el archivo portable las rutas son data: y no se les agrega nada. */
const ASSET_V = 27;
const conVersion = (ruta) =>
  ruta.startsWith('data:') ? ruta : ruta + '?v=' + ASSET_V;

/* portada: una sola fuente de verdad para home y ficha */
const coverHTML = (a) =>
  `<img src="${conVersion(a.cover)}" alt="Portada de ${a.title}, de ${a.artist}">`;
/* discos sin portada todavia (maquetas): imagen de reemplazo en vez de icono roto */
document.addEventListener('error', (e) => {
  const i = e.target;
  if (i && i.tagName === 'IMG' && /assets\/covers\//.test(i.getAttribute('src') || '')
      && !/pendiente\.svg/.test(i.getAttribute('src'))) {
    i.src = 'assets/covers/pendiente.svg';
  }
}, true);
let current = null;              // id del album abierto (null = home)
let enRanking = false;           // true mientras se ve la seccion Ranking
const SWITCH_MS = 300;           // debe calzar con el fade de styles.css

/* ------------------------------------------------ home: grilla */
function buildGrid(){
  el('grid').innerHTML = ALBUMS.map(a => `
    <button class="card" type="button" data-album="${a.id}">
      <div class="cover">${coverHTML(a)}</div>
      <p class="card-artist">${a.artist}</p>
      <p class="card-title">${a.title}</p>
      <p class="card-year">${a.year} &middot; ${a.length}</p>
    </button>`).join('');
}


/* ------------------------------------------- home: coverflow con fondo vivo
   Portadas en 3D que se corren de lado. El fondo se desenfoca con la foto
   del disco que queda al centro. Se eligen al azar discos que ya tienen
   portada y fondo; se mueve con flechas, arrastrando o con el teclado.
   Al apretar la portada del centro se abre el disco; las de los lados
   se acercan al centro. */
const CF_MAX = 14;
const CF_MS = 4500;                 // cada cuantos ms avanza solo
let cf = { c: 0, list: [], items: [], capa: 0, timer: null, pausa: false };

const cargaImg = (url) => new Promise(r => { const i = new Image(); i.onload = () => r(true); i.onerror = () => r(false); i.src = url; });
const hayArchivo = (url) => fetch(url, { method: 'HEAD' }).then(r => r.ok).catch(() => false);

async function buildHero(){
  const cand = [...ALBUMS].sort(() => Math.random() - 0.5).slice(0, CF_MAX + 8);
  const ok = await Promise.all(cand.map(async a =>
    (await cargaImg(conVersion(a.cover))) && (await hayArchivo(`assets/backgrounds/${a.id}.jpg`)) ? a : null));
  cf.list = ok.filter(Boolean).slice(0, CF_MAX);
  if (cf.list.length < 3) return;                  // sin material suficiente, no se muestra
  el('cfStage').innerHTML = cf.list.map((a, j) =>
    `<button type="button" class="cf-item" data-j="${j}" aria-label="${a.title}, de ${a.artist}">` +
    `<img src="${conVersion(a.cover)}" alt="" width="500"></button>`).join('');
  cf.items = [...el('cfStage').children];
  el('cfWrap').hidden = false;
  cfGo(0);
  cfPlay();
}

/* avanza solo; se detiene mientras el mouse o el foco estan sobre el carrusel */
function cfPlay(){
  clearInterval(cf.timer);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  cf.timer = setInterval(() => {
    if (current === null && !document.hidden && !cf.pausa) cfGo(cf.c + 1);
  }, CF_MS);
}

function cfGo(n){
  const L = cf.list, N = L.length;
  cf.c = (n + N) % N;
  const movil = innerWidth < 760, paso = movil ? 70 : 150, sep = movil ? 60 : 110;
  cf.items.forEach((b, j) => {
    let d = j - cf.c;
    if (d > N / 2) d -= N;
    if (d < -N / 2) d += N;
    const ab = Math.abs(d);
    b.style.transform = `translate(-50%,-50%) translateX(${d * paso + (d ? Math.sign(d) * sep : 0)}px) ` +
      `translateZ(${ab ? -220 - ab * 30 : 0}px) rotateY(${Math.max(-60, Math.min(60, -d * 45))}deg)`;
    b.style.opacity = ab > 3 ? 0 : 1 - ab * 0.18;
    b.style.zIndex = 50 - ab;
    b.style.pointerEvents = ab > 3 ? 'none' : 'auto';
    b.tabIndex = ab > 3 ? -1 : 0;
  });
  const a = L[cf.c];
  el('cfArt').textContent = a.artist;
  el('cfTit').textContent = a.title + ' \u00b7 ' + a.year;
  const capas = el('cfVivo').children;
  cf.capa = 1 - cf.capa;
  capas[cf.capa].style.backgroundImage = `url(${conVersion('assets/backgrounds/' + a.id + '.jpg')})`;
  capas[cf.capa].classList.add('on');
  capas[1 - cf.capa].classList.remove('on');
}

(function(){
  let x0 = null, arrastro = false;
  const w = () => el('cfWrap');
  w().addEventListener('mouseenter', () => { cf.pausa = true; });
  w().addEventListener('mouseleave', () => { cf.pausa = false; });
  w().addEventListener('focusin', () => { cf.pausa = true; });
  w().addEventListener('focusout', () => { cf.pausa = false; });
  document.addEventListener('pointerdown', (e) => {
    if (e.target.closest('#cfStage')){ x0 = e.clientX; arrastro = false; }
  });
  document.addEventListener('pointerup', (e) => {
    if (x0 === null) return;
    const dx = e.clientX - x0; x0 = null;
    if (Math.abs(dx) > 60){ arrastro = true; cfGo(cf.c + (dx < 0 ? 1 : -1)); cfPlay(); }
  });
  document.addEventListener('click', (e) => {
    const it = e.target.closest('.cf-item');
    if (it){
      if (arrastro){ arrastro = false; return; }
      const j = Number(it.dataset.j);
      if (j === cf.c) openAlbum(cf.list[j].id); else { cfGo(j); cfPlay(); }
      return;
    }
    if (e.target.closest('.cf-prev')){ cfGo(cf.c - 1); cfPlay(); }
    if (e.target.closest('.cf-next')){ cfGo(cf.c + 1); cfPlay(); }
  });
  document.addEventListener('keydown', (e) => {
    if (current !== null || el('home').hidden || !cf.list.length) return;
    if (e.target.closest('input, textarea')) return;
    if (e.key === 'ArrowRight'){ cfGo(cf.c + 1); cfPlay(); }
    if (e.key === 'ArrowLeft'){ cfGo(cf.c - 1); cfPlay(); }
  });
  addEventListener('resize', () => { if (cf.list.length) cfGo(cf.c); });
})();

/* ------------------------------------------- nav superior
   Barra de cabecera: Grupos y Decadas abren un panel con chips (bandas o
   decadas) y la lista de discos; las demas secciones todavia no tienen
   contenido y muestran "Próximamente". */
const ICONO = {
  lupa: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg>'
};
const MENU = [
  { id: 'inicio',    label: 'Inicio',    tipo: 'inicio' },
  { id: 'grupos',    label: 'Grupos',    tipo: 'panel' },
  { id: 'solistas',  label: 'Solistas',  tipo: 'pendiente' },
  { id: 'decadas',   label: 'Décadas',   tipo: 'panel' },
  { id: 'generos',   label: 'Géneros',   tipo: 'pendiente' },
  { id: 'ranking',   label: 'Ranking',   tipo: 'ranking' },
  { id: 'buscar',    label: 'Buscar',    tipo: 'buscar',    icono: 'lupa' },
  { id: 'instagram', label: 'Instagram', tipo: 'pendiente', icono: 'instagram' }
];
const sinTildes = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const grupos  = () => [...new Set(ALBUMS.map(a => a.artist))];
const decadaDe = (a) => Math.floor(a.year / 10) * 10;
const decadas = () => [...new Set(ALBUMS.map(decadaDe))].sort((x, y) => x - y);
const etiquetaDecada = (d) => 'Años ' + (d >= 2000 ? d : d % 100);

let menuAbierto = null;          // id de MENU abierto, o null
let chipActivo = { grupos: null, decadas: null };

function buildSwitcher(){
  el('switcher').innerHTML = `
    <button type="button" class="sw-burger" aria-label="Menú" aria-expanded="false"><span></span><span></span><span></span></button>
    <ul class="sw-menu">${MENU.map(m =>
      `<li><button type="button" class="sw-item${m.icono ? ' sw-icon' : ''}"${m.icono ? ` aria-label="${m.label}"` : ''} ${m.tipo === 'inicio' ? 'data-go-home' : `data-menu="${m.id}"`} aria-expanded="false">${m.icono ? `${ICONO[m.icono]}<span class="sw-text">${m.label}</span>` : m.label}${m.tipo === 'panel' ? '<span class="sw-caret" aria-hidden="true">&#9662;</span>' : ''}</button></li>`
    ).join('')}</ul>
    <div class="sw-panel" id="swPanel" hidden></div>`;
}

function renderPanel(){
  const panel = el('swPanel');
  const m = MENU.find(x => x.id === menuAbierto);
  if (!m){ panel.hidden = true; return; }
  if (m.tipo === 'pendiente'){
    panel.innerHTML = `<p class="sw-title">${m.label}</p><p class="sw-pending">Próximamente</p>`;
    panel.hidden = false;
    return;
  }
  if (m.tipo === 'buscar'){
    panel.innerHTML = `<input type="search" id="swSearch" class="sw-search" placeholder="Buscar disco o artista" autocomplete="off" aria-label="Buscar disco o artista"><div class="sw-albums" id="swResults"></div>`;
    panel.hidden = false;
    renderResultados('');
    el('swSearch').focus();
    return;
  }
  const esGrupos = m.id === 'grupos';
  const chips = esGrupos ? grupos() : decadas();
  const chip = chipActivo[m.id];
  const lista = ALBUMS.filter(a => esGrupos ? a.artist === chip : decadaDe(a) === chip);
  panel.innerHTML = `
    <div class="sw-chips" role="tablist">${chips.map(c => `
      <button type="button" class="sw-chip" data-chip="${c}" aria-pressed="${c === chip}">${esGrupos ? c : etiquetaDecada(c)}</button>`
    ).join('')}</div>
    <div class="sw-albums">${lista.map(a => `
      <button type="button" data-album="${a.id}">${a.navLabel}<small>${esGrupos ? a.year : a.artist + ' · ' + a.year}</small></button>`
    ).join('')}</div>`;
  panel.hidden = false;
}

function renderResultados(q){
  const t = sinTildes(q.trim());
  const lista = t ? ALBUMS.filter(a => sinTildes(a.title + ' ' + a.artist + ' ' + a.navLabel).includes(t)) : [];
  el('swResults').innerHTML = !t ? '' : lista.length
    ? lista.map(a => `<button type="button" data-album="${a.id}">${a.navLabel}<small>${a.artist} · ${a.year}</small></button>`).join('')
    : '<p class="sw-pending">Sin resultados</p>';
  markSwitcher();
}

function abrirMenu(id){
  if (id === null || id === menuAbierto){
    menuAbierto = null;
  } else {
    menuAbierto = id;
    /* al abrir, el chip parte en el del disco que se esta viendo */
    const actual = current ? byId(current) : null;
    if (id === 'grupos' && chipActivo.grupos === null)
      chipActivo.grupos = actual ? actual.artist : grupos()[0];
    if (id === 'decadas' && chipActivo.decadas === null)
      chipActivo.decadas = actual ? decadaDe(actual) : decadas()[0];
    if (actual && id === 'grupos') chipActivo.grupos = actual.artist;
    if (actual && id === 'decadas') chipActivo.decadas = decadaDe(actual);
  }
  renderPanel();
  markSwitcher();
}

function markSwitcher(){
  el('switcher').querySelectorAll('.sw-item').forEach(b => {
    b.setAttribute('aria-expanded', String(b.dataset.menu === menuAbierto));
    if (b.dataset.menu === 'ranking') b.setAttribute('aria-current', enRanking ? 'page' : 'false');
  });
  el('swPanel').querySelectorAll('[data-album]').forEach(b => {
    b.setAttribute('aria-current', String(b.dataset.album === current));
  });
}

function cerrarBurger(){
  const b = el('switcher').querySelector('.sw-burger');
  el('switcher').classList.remove('is-open');
  b.setAttribute('aria-expanded', 'false');
}

/* ------------------------------------------- pintar la ficha */
function paint(a){
  cargarNota(a.id);
  el('cover').innerHTML  = coverHTML(a);
  el('artist').innerHTML = a.artist;
  el('title').innerHTML  = a.title;
  el('year').innerHTML   = a.released || a.year;  /* fecha exacta en su pais de origen, si se conoce */
  /* hay paginas que no traen genero o duracion: se arma solo con lo que hay */
  const meta = [a.genre, a.length].filter(Boolean).join(' &middot; ');
  el('meta').innerHTML   = meta;
  el('meta').hidden      = !meta;
  el('photo').innerHTML  = a.photo
    ? `<img src="${conVersion(a.photo)}" alt="${a.photoCaption}"${a.photoPos ? ` style="object-position:${a.photoPos}"` : ''}>` : '';
  el('photoCaption').innerHTML = a.photoCaption;
  /* el marco se adapta a la foto: las apaisadas se ven enteras (hasta 16:9) y
     las verticales se recortan a 4:3 (photoPos elige que parte se ve) */
  const imFoto = el('photo').querySelector('img');
  el('photo').style.aspectRatio = '';
  if (imFoto){
    const ajustar = () => {
      const r = imFoto.naturalWidth / imFoto.naturalHeight;
      el('photo').style.aspectRatio = (r < 1.2 ? 4 / 3 : Math.min(r, 16 / 9)).toFixed(3);
    };
    imFoto.complete ? ajustar() : imFoto.addEventListener('load', ajustar);
  }

  el('resena').innerHTML = a.resena.map(p => `<p>${p}</p>`).join('');

  el('tracks').innerHTML = a.tracks.map(group => `
    ${group.side ? `<p class="side-label">${group.side}</p>` : ''}
    <ol class="tl" style="counter-reset:t ${(group.start || 1) - 1}">
      ${group.items.map(([name, dur]) => `
        <li><span class="tl-name">${name}</span>${dur ? `<span class="tl-dur">${dur}</span>` : ''}</li>
      `).join('')}
    </ol>`).join('');

  el('picks').innerHTML = a.picks.map(([t, d]) =>
    `<li><b>${t}</b><span>${d}</span></li>`
  ).join('');

  /* anterior / siguiente, en orden cronologico */
  const i = ALBUMS.indexOf(a);
  const prev = ALBUMS[(i - 1 + ALBUMS.length) % ALBUMS.length];
  const next = ALBUMS[(i + 1) % ALBUMS.length];
  el('prev').innerHTML = `<small>&#8592; Anterior</small><strong>${prev.title}</strong>`;
  el('next').innerHTML = `<small>Siguiente &#8594;</small><strong>${next.title}</strong>`;
  el('prev').dataset.album = prev.id;
  el('next').dataset.album = next.id;
}

/* ------------------------------------------- cambios de vista */

/* El tema manda: si en el CSS declaro --fondo para este album, marco el
   body para que se aplique la foto de fondo. Asi la lista de albumes con
   foto vive en un solo lugar (styles.css) y no hay que repetirla aca. */
function setTheme(id){
  document.body.dataset.theme = id;
  const fondo = getComputedStyle(document.body).getPropertyValue('--fondo').trim();
  document.body.dataset.fondo = fondo && fondo !== 'none' ? 'si' : 'no';
  /* tono del fondo del tema: decide si "Zoom" va en negro o en blanco */
  const bg = getComputedStyle(document.body).getPropertyValue('--bg').trim();
  const px = document.createElement('canvas').getContext('2d');
  px.fillStyle = '#000'; px.fillStyle = bg;
  const n = parseInt(px.fillStyle.slice(1), 16);
  const lin = v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); };
  const lum = .2126 * lin(n >> 16 & 255) + .7152 * lin(n >> 8 & 255) + .0722 * lin(n & 255);
  document.body.dataset.tone = lum > .18 ? 'light' : 'dark';
}

function transition(fn){
  document.body.classList.add('is-switching');
  setTimeout(() => {
    fn();
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    document.body.classList.remove('is-switching');
  }, SWITCH_MS);
}

function openAlbum(id, push = true){
  const a = byId(id);
  if (!a || id === current) return;
  transition(() => {
    current = id;
    setTheme(id);
    paint(a);
    enRanking = false;
    el('home').hidden = true;
    el('ranking').hidden = true;
    el('album').hidden = false;
    markSwitcher();
    document.title = `${a.artist} - ${a.title} | Zoom Musical`;
  });
  if (push) history.pushState({ id }, '', '#' + id);
}

function goHome(push = true){
  if (current === null && !enRanking) return;
  transition(() => {
    current = null;
    enRanking = false;
    setTheme('home');
    el('album').hidden = true;
    el('ranking').hidden = true;
    el('home').hidden = false;
    markSwitcher();
    document.title = 'Zoom Musical - Discos que marcaron una época';
  });
  if (push) history.pushState({ id: null }, '', '#');
}

/* ------------------------------------------- ranking (notas de este navegador) */
function showRanking(push = true){
  if (enRanking) return;
  transition(() => {
    current = null;
    enRanking = true;
    setTheme('home');
    buildRanking();
    el('album').hidden = true;
    el('home').hidden = true;
    el('ranking').hidden = false;
    markSwitcher();
    document.title = 'Ranking | Zoom Musical';
  });
  if (push) history.pushState({ id: null, ranking: true }, '', '#ranking');
}

/* Ranking general: las notas de todos los visitantes viven en Supabase
   (ver supabase/setup.sql). La clave "publishable" es publica por diseno:
   la tabla no se puede leer ni escribir directo, solo las dos funciones. */
const SUPA_URL = 'https://fywaqopjwcmhyinnzetz.supabase.co';
const SUPA_KEY = 'sb_publishable_vlyNv6ucUT9HDzH26ZPXpA_0V1dXNq_';
const supaRpc = (fn, body) => fetch(SUPA_URL + '/rest/v1/rpc/' + fn, {
  method: 'POST',
  headers: { apikey: SUPA_KEY, 'Content-Type': 'application/json' },
  body: JSON.stringify(body || {})
});
function dispositivo(){
  try {
    let d = localStorage.getItem('zm-dispositivo');
    if (!d){ d = crypto.randomUUID(); localStorage.setItem('zm-dispositivo', d); }
    return d;
  } catch (e) { return null; }
}
const envios = {};
function enviarNota(id, v){
  const d = dispositivo();
  if (!d) return;
  clearTimeout(envios[id]);
  envios[id] = setTimeout(() => {
    supaRpc('votar', { p_dispositivo: d, p_album: id, p_nota: v || null }).catch(() => {});
  }, 700);
}
/* una sola vez: sube las notas que este navegador ya tenia guardadas */
function subirNotasPrevias(){
  try {
    if (localStorage.getItem('zm-subido')) return;
    ALBUMS.forEach(a => { const v = notaLeer(a.id); if (v) enviarNota(a.id, v); });
    localStorage.setItem('zm-subido', '1');
  } catch (e) { /* sin almacenamiento */ }
}

/* un disco entra al ranking general solo con al menos este numero de votos */
const RANK_MIN_VOTOS = 3;
const rankGeneral = { lista: null, error: false };

function buildRanking(){
  el('ranking').innerHTML = `
    <header class="rk-head">
      <p class="kicker">Ranking</p>
      <h2 class="home-title" id="rkTitulo">Los discos mejor valorados</h2>
    </header>
    <div id="rkCuerpo"></div>`;
  const cuerpo = el('rkCuerpo');
  if (rankGeneral.lista){ pintarRankingGeneral(); return; }
  cuerpo.innerHTML = '<p class="rk-aviso">Cargando el ranking&hellip;</p>';
  supaRpc('ranking').then(r => r.ok ? r.json() : Promise.reject())
    .then(rows => { rankGeneral.lista = rows; rankGeneral.error = false; })
    .catch(() => { rankGeneral.error = true; })
    .then(() => { if (enRanking) pintarRankingGeneral(); });
}
function pintarRankingGeneral(){
  if (rankGeneral.error || !rankGeneral.lista){
    el('rkCuerpo').innerHTML = '<p class="rk-aviso">No se pudo cargar el ranking general. Prueba de nuevo en un momento.</p>';
    rankGeneral.error = false; rankGeneral.lista = null;
    return;
  }
  const todos = rankGeneral.lista
    .map(r => ({ a: byId(r.album), n: Number(r.promedio), v: Number(r.votos) })).filter(x => x.a);
  const lista = todos.filter(x => x.v >= RANK_MIN_VOTOS);
  pintarRanking(lista, 'general', todos.length - lista.length);
  rankGeneral.lista = null;   /* cada vez que se abre, se pide de nuevo */
}

function pintarRanking(lista, modo, enEspera = 0){
  lista.sort((x, y) => y.n - x.n || (y.v || 0) - (x.v || 0) || x.a.year - y.a.year);
  /* empates comparten puesto */
  lista.forEach((x, i) => { x.pos = i && lista[i - 1].n === x.n && (lista[i - 1].v || 0) === (x.v || 0) ? lista[i - 1].pos : i + 1; });
  const n = lista.length;
  const prom = n ? lista.reduce((s, x) => s + x.n, 0) / n : 0;
  const votos = lista.reduce((s, x) => s + (x.v || 0), 0);
  const plural = (k, u, p) => k === 1 ? u : p;
  const pie = (x) => x.v ? `<span class="rk-votos">${x.v} ${plural(x.v, 'voto', 'votos')}</span>` : '';
  const score = (x) => `<span class="rk-score" style="--v:${x.n * 20}%"><b>${notaFmt(x.n)}</b></span>`;
  const tarjeta = (x) => `
    <button type="button" class="rk-top rk-top-${Math.min(x.pos, 3)}" data-album="${x.a.id}">
      <span class="rk-medal">${x.pos}</span>
      <span class="cover">${coverHTML(x.a)}</span>
      <span class="rk-info"><span class="card-artist">${x.a.artist}</span><span class="rk-tit">${x.a.title}</span><span class="rk-ano">${x.a.year}${x.v ? ' &middot; ' + x.v + ' ' + plural(x.v, 'voto', 'votos') : ''}</span></span>
      ${score(x)}
    </button>`;
  const fila = (x) => `
    <li><button type="button" class="rk-row" data-album="${x.a.id}">
      <span class="rk-pos">${x.pos}</span>
      <span class="cover">${coverHTML(x.a)}</span>
      <span class="rk-info"><span class="rk-tit">${x.a.title}</span><span class="card-artist">${x.a.artist} &middot; ${x.a.year}${x.v ? ' &middot; ' + x.v + ' ' + plural(x.v, 'voto', 'votos') : ''}</span></span>
      <span class="rk-bar" aria-hidden="true"><i style="width:${x.n * 20}%"></i></span>
      ${score(x)}
    </button></li>`;
  const general = modo === 'general';
  const stats = general
    ? [[n, plural(n, 'disco con notas', 'discos con notas')], [votos, plural(votos, 'voto en total', 'votos en total')], [n ? notaFmt(lista[0].n) : '', 'mejor promedio']]
    : [[n, plural(n, '&aacute;lbum evaluado', '&aacute;lbumes evaluados')], [notaFmt(prom), 'nota promedio'], [n ? notaFmt(lista[0].n) : '', 'nota m&aacute;s alta']];
  el('rkCuerpo').innerHTML = `
    <p class="rk-nota">${general
      ? `Promedio de las notas de todos los visitantes. Un disco aparece cuando tiene al menos ${RANK_MIN_VOTOS} votos. Cada navegador cuenta un voto por disco, y la nota se env&iacute;a de forma an&oacute;nima.${enEspera ? ` Hay ${enEspera} ${enEspera === 1 ? 'disco' : 'discos'} con notas que todav&iacute;a no ${enEspera === 1 ? 'llega' : 'llegan'} al m&iacute;nimo.` : ''}`
      : 'Tus propias notas, de mejor a peor. Se guardan en este navegador.'}</p>
    ${n ? `
    <ul class="rk-stats">${stats.map(([b, s]) => `<li><b>${b}</b><span>${s}</span></li>`).join('')}</ul>
    <div class="rk-podio${lista.slice(0, 3).map(x => x.pos).join() === '1,2,3' ? ' rk-clasico' : ''}">${lista.filter(x => x.pos <= 3).map(tarjeta).join('')}</div>
    ${lista.some(x => x.pos > 3) ? `<ol class="rk-list" start="4">${lista.filter(x => x.pos > 3).map(fila).join('')}</ol>` : ''}
    ` : `
    <div class="rk-vacio">
      <div class="rk-estrellas" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
      <p>${general ? `Todav&iacute;a ning&uacute;n disco tiene ${RANK_MIN_VOTOS} votos.` : 'Todav&iacute;a no has evaluado ning&uacute;n disco.'}</p>
      <p class="rk-sub">Abre un &aacute;lbum y ponle nota con las estrellas. ${general ? 'Tu nota suma para el ranking.' : 'Aparecer&aacute; aqu&iacute;, ordenado.'}</p>
      <button type="button" class="rk-btn" data-go-home>Explorar discos</button>
    </div>`}`;
}

/* ------------------------------------------- eventos */
document.addEventListener('input', (e) => {
  if (e.target.id === 'swSearch') renderResultados(e.target.value);
});

document.addEventListener('click', (e) => {
  const home = e.target.closest('[data-go-home]');
  if (home){ e.preventDefault(); abrirMenu(null); cerrarBurger(); goHome(); return; }

  const burger = e.target.closest('.sw-burger');
  if (burger){
    const abierto = el('switcher').classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(abierto));
    if (!abierto) abrirMenu(null);
    return;
  }

  const item = e.target.closest('[data-menu]');
  if (item && item.dataset.menu === 'ranking'){ abrirMenu(null); cerrarBurger(); showRanking(); return; }
  if (item){ abrirMenu(item.dataset.menu); return; }

  const chip = e.target.closest('[data-chip]');
  if (chip){
    const v = menuAbierto === 'decadas' ? Number(chip.dataset.chip) : chip.dataset.chip;
    chipActivo[menuAbierto] = v;
    renderPanel(); markSwitcher();
    return;
  }

  const pick = e.target.closest('[data-album]');
  if (pick){
    if (pick.closest('#swPanel')){ abrirMenu(null); cerrarBurger(); }   // elegir un disco cierra el panel
    openAlbum(pick.dataset.album);
    return;
  }

  /* un clic fuera de la barra cierra el panel */
  if (menuAbierto !== null && !e.target.closest('#switcher')) abrirMenu(null);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menuAbierto !== null){ abrirMenu(null); return; }
  if (current === null) return;
  if (e.key === 'Escape') goHome();
  if (e.key === 'ArrowRight') el('next').click();
  if (e.key === 'ArrowLeft')  el('prev').click();
});

window.addEventListener('popstate', () => {
  const id = location.hash.slice(1);
  if (id === 'ranking'){
    if (current !== null){ current = null; el('album').hidden = true; }
    el('home').hidden = true; enRanking = false; showRanking(false);
  } else byId(id) ? openAlbum(id, false) : goHome(false);
});

/* ------------------------------------------- textos que dependen del catalogo */
const NUMEROS = ['cero', 'un', 'dos', 'tres', 'cuatro', 'cinco', 'seis',
                 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece',
                 'catorce', 'quince', 'dieciseis', 'diecisiete', 'dieciocho',
                 'diecinueve', 'veinte'];

function buildCatalogTexts(){
  const anos = ALBUMS.map(a => a.year);
  const n = ALBUMS.length;
  /* "once" en vez de "11"; pasado el final de la lista usa el numero,
     pero como texto: si queda numero, poner la mayuscula tira error */
  const palabra = NUMEROS[n] || String(n);

  el('kicker').textContent = Math.min(...anos) + ' - ' + Math.max(...anos);
  el('footCount').textContent = n + ' álbumes';
  el('lead').textContent =
    palabra[0].toUpperCase() + palabra.slice(1) + ' álbumes, ' + palabra +
    ' mundos. Elige uno y la revista entera se vuelve de su color.';
}

/* ------------------------------------------- nota del album (estrellas)
   La nota de cada album se guarda solo en este navegador (localStorage). */
const NOTA_CLAVE = id => 'zm-nota-' + id;
let notaVal = 0;

function notaLeer(id){
  try { const v = parseFloat(localStorage.getItem(NOTA_CLAVE(id))); return v > 0 && v <= 5 ? v : 0; }
  catch (e) { return 0; }
}
function notaGuardar(id, v){
  enviarNota(id, v);
  try { v ? localStorage.setItem(NOTA_CLAVE(id), String(v)) : localStorage.removeItem(NOTA_CLAVE(id)); }
  catch (e) { /* sin almacenamiento: la nota vale solo mientras la pagina esta abierta */ }
}
const notaFmt = v => v.toFixed(1).replace('.', ',');
const notaRedondear = v => Math.round(Math.max(0, Math.min(5, v)) * 10) / 10;

function notaPintar(v){
  [...el('stars').children].forEach((s, i) =>
    s.style.setProperty('--p', Math.max(0, Math.min(1, v - i)) * 100 + '%'));
}
function notaMostrar(v){
  notaPintar(v);
  el('notaIn').value = v ? notaFmt(v) : '';
}
function notaFijar(v, guardar = true){
  notaVal = notaRedondear(v);
  notaMostrar(notaVal);
  el('stars').setAttribute('aria-valuenow', notaVal);
  el('stars').setAttribute('aria-valuetext', notaVal ? notaFmt(notaVal) + ' de 5' : 'sin nota');
  el('notaBorrar').hidden = !notaVal;
  if (guardar && current) notaGuardar(current, notaVal);
}
function cargarNota(id){ notaFijar(notaLeer(id), false); }

function iniciarNota(){
  const st = el('stars'), est = [...st.children];
  let arrastre = false;
  const desdeX = x => {
    const r = st.getBoundingClientRect();
    const w = est[0].getBoundingClientRect().width;
    const paso = est[1].getBoundingClientRect().left - est[0].getBoundingClientRect().left;
    const rel = x - r.left;
    const i = Math.max(0, Math.min(4, Math.floor(rel / paso)));
    const f = Math.max(0, Math.min(1, (rel - i * paso) / w));
    return Math.max(0.1, notaRedondear(i + f));
  };
  /* mouse: la nota cambia al pasar el puntero y el clic la deja; al salir vuelve a la guardada.
     tactil: toca o arrastra */
  st.addEventListener('pointermove', e => {
    if (e.pointerType === 'mouse') { notaMostrar(desdeX(e.clientX)); st.classList.add('previa'); }
    else if (arrastre) notaFijar(desdeX(e.clientX));
  });
  st.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse') { arrastre = true; st.setPointerCapture(e.pointerId); }
    notaFijar(desdeX(e.clientX));
    st.classList.remove('previa');
  });
  st.addEventListener('pointerup', () => { arrastre = false; });
  st.addEventListener('pointercancel', () => { arrastre = false; });
  st.addEventListener('pointerleave', e => {
    if (e.pointerType === 'mouse') { notaMostrar(notaVal); st.classList.remove('previa'); }
  });
  st.addEventListener('keydown', e => {
    const d = { ArrowRight: 0.1, ArrowUp: 0.1, ArrowLeft: -0.1, ArrowDown: -0.1 }[e.key];
    if (d) { e.preventDefault(); notaFijar(notaVal + (e.shiftKey ? d * 5 : d)); }
  });
  const inp = el('notaIn');
  inp.addEventListener('input', () => {
    const v = parseFloat(inp.value.replace(',', '.'));
    if (!isNaN(v) && v >= 0 && v <= 5) { notaVal = notaRedondear(v); notaPintar(notaVal); el('notaBorrar').hidden = !notaVal; }
  });
  inp.addEventListener('change', () => notaFijar(parseFloat(inp.value.replace(',', '.')) || 0));
  inp.addEventListener('blur', () => notaFijar(parseFloat(inp.value.replace(',', '.')) || 0));
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') inp.blur(); });
  el('notaBorrar').addEventListener('click', () => notaFijar(0));
}

/* ------------------------------------------- arranque */
iniciarNota();
subirNotasPrevias();
buildCatalogTexts();
buildGrid();
buildSwitcher();
buildHero();
markSwitcher();

const start = location.hash.slice(1);
if (byId(start)) openAlbum(start, false);
else if (start === 'ranking') showRanking(false);

/* precarga: deja las portadas listas para que el cambio sea instantaneo */
