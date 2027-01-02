/* ═══════════════════════════════════════════════════════════
   GANTAL — app.js (static, Cloudflare Pages)
   Precios desde BD Supabase · Fotos ordenadas por mejor pose
═══════════════════════════════════════════════════════════ */

/* ── State ─────────────────────────────────────────────── */
// Portada: la camisa sola (campo opcional `portada`); si no hay, la primera foto
const portada = p => p.portada || p.images[0];
let currentCategory = null;
// Un carrito guardado puede traer precios viejos: se rehace con el catálogo actual
let cart            = JSON.parse(localStorage.getItem('gantal_cart') || '[]').flatMap(i => {
  const p = PRODUCTS.find(p => p.id === i.id);
  return p ? [{ ...i, qty: Math.min(99, i.qty), name: p.name, image: portada(p), price: p.priceBySize[i.size] }] : [];
});
let selectedProduct = null;
let selectedSize    = null;

/* ── Boot ──────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('cart-btn').addEventListener('click', openCart);
  setupMenu();
  setupSearch();
  setupFiltros();
  updateCounts();
  renderCombos();
  renderPortada();
  renderColecciones();
  renderProducts(PRODUCTS);
  renderCart();
  renderResenas();
  setupFicha();
  setupCuenta();
  document.getElementById('anio').textContent = new Date().getFullYear();
});

/* ── Menú a pantalla completa ───────────────────────────── */
function setupMenu() {
  const menu = document.getElementById('mobile-menu');
  document.getElementById('hamburger').addEventListener('click', openMobileMenu);
  document.getElementById('menu-close').addEventListener('click', closeMobileMenu);
  document.getElementById('menu-fondo').addEventListener('click', closeMobileMenu);
  menu.addEventListener('click', e => { if (e.target.closest('a')) closeMobileMenu(); });
  menu.addEventListener('keydown', e => { if (e.key === 'Escape') closeMobileMenu(); });
}
function openMobileMenu() {
  document.getElementById('mobile-menu').classList.add('open');
  document.getElementById('hamburger').setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
  document.getElementById('menu-close').focus();
}
function closeMobileMenu() {
  document.getElementById('mobile-menu').classList.remove('open');
  document.getElementById('hamburger').setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

/* ── Buscador ───────────────────────────────────────────── */
const sinTildes = t => t.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const coincide = (texto, busqueda) => sinTildes(busqueda).split(/\s+/).every(w => sinTildes(texto).includes(w));
console.assert(coincide('Camisa Lino Azúl', 'azul lino') && !coincide('Camisa Lino', 'jean'), 'buscador');

const VISTOS = 'gantal_vistos';
const vistos = () => { try { return JSON.parse(localStorage.getItem(VISTOS)) || []; } catch { return []; } };
const buscarEn = q => PRODUCTS.filter(p => coincide(`${p.name} ${catLabel(p.category)}`, q));
// "azul" + color "Azul Acero" sugiere "azul acero": se añade solo lo que aún no se escribió
const sugerencia = (q, color) => [q, ...color.toLowerCase().split(' ').filter(w => w !== 'y' && !sinTildes(q).includes(sinTildes(w)))].join(' ');
console.assert(sugerencia('azul', 'Azul Acero') === 'azul acero' && sugerencia('negro', 'Negro y Blanco') === 'negro blanco', 'sugerencia');

function setupSearch() {
  const $ = id => document.getElementById(id);
  const capa = $('buscador'), input = $('search-input');
  $('search-btn').addEventListener('click', () => {
    input.value = '';
    pintarBuscador();
    capa.showModal();
    document.body.style.overflow = 'hidden';
    input.focus();
  });
  capa.addEventListener('close', () => { document.body.style.overflow = ''; });
  // Un toque en el fondo oscuro (que es el propio <dialog>) o en una camisa cierra la capa
  capa.addEventListener('click', e => { if (e.target === capa || e.target.closest('.product-card')) capa.close(); });
  capa.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); capa.close(); } });
  $('search-close').addEventListener('click', () => capa.close());
  $('search-clear').addEventListener('click', () => { input.value = ''; pintarBuscador(); input.focus(); });
  $('search-all').addEventListener('click', verTodo);
  $('search-bar').addEventListener('submit', e => { e.preventDefault(); if (input.value.trim()) verTodo(); });
  $('search-chips').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (b) { input.value = b.textContent; pintarBuscador(); input.focus(); }
  });
  $('search-results').addEventListener('click', e => {
    if (e.target.closest('.buscador-olvidar')) { localStorage.removeItem(VISTOS); pintarBuscador(); input.focus(); }
  });
  input.addEventListener('input', pintarBuscador);
}
function pintarBuscador() {
  const q = document.getElementById('search-input').value.trim();
  const res = q ? buscarEn(q) : [];
  document.getElementById('search-clear').hidden = !q;
  const caja = document.getElementById('search-results');
  const grupo = (titulo, lista, extra = '') => lista.length
    ? `<div class="buscador-titulo"><h2>${titulo}</h2>${extra}</div><div class="product-grid">${lista.map(p => tarjeta(p)).join('')}</div>` : '';
  if (q && !res.length) {
    caja.innerHTML = '<p class="buscador-vacio" role="status"></p>';
    caja.firstChild.textContent = `No encontramos camisas para “${q}”.`;
  } else {
    caja.innerHTML = q ? grupo('Productos', res.slice(0, 8))
      : grupo('Visto recientemente', vistos().flatMap(id => PRODUCTS.filter(p => p.id === id)), '<button type="button" class="buscador-olvidar">Borrar</button>')
        + grupo('Productos', [...new Map([...PRODUCTS].reverse().map(p => [p.category, p])).values()].reverse().slice(0, 4));
  }
  caja.querySelectorAll('.product-card').forEach((c, i) => c.style.animationDelay = `${0.03 * (i % 4 + 1)}s`);
  const colores = [...new Set(res.map(p => p.name.split(' - ')[1]).filter(Boolean))];
  const chips = [...new Set(colores.map(c => sugerencia(q, c)))].filter(t => t !== q).slice(0, 8);
  document.getElementById('search-chips').replaceChildren(
    ...chips.map(t => Object.assign(document.createElement('button'), { type: 'button', textContent: t })));
  document.getElementById('search-all').hidden = !res.length;
}
// "Ver todo" (o Enter) lleva los resultados completos al catálogo
function verTodo() {
  const q = document.getElementById('search-input').value.trim();
  document.getElementById('buscador').close();
  buscar(q);
  if (location.hash === '#catalog') scrollToProducts();
  else { posInicio = null; location.hash = 'catalog'; }
}
// Los resultados son una vista del catálogo con su propio buscador y sin pestañas
function modoBusqueda(q) {
  document.getElementById('catalog').classList.toggle('buscando', !!q);
  document.getElementById('resultados-form').hidden = !q;
  if (q) document.getElementById('resultados-input').value = q;
}
function buscar(q) {
  if (!q) return filterCategory(null);
  clearTimeout(filterTimer);
  currentCategory = null;
  modoBusqueda(q);
  document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.dataset.cat === 'all'));
  const res = buscarEn(q);
  document.getElementById('catalog-title').textContent    = 'Resultados';
  document.getElementById('catalog-subtitle').textContent = `${res.length} ${res.length === 1 ? 'camisa' : 'camisas'}`;
  document.getElementById('product-grid').classList.remove('saliendo');
  renderProducts(res);
}

/* ── Counts ─────────────────────────────────────────────── */
function updateCounts() {
  document.querySelectorAll('.tab').forEach(t => {
    const cat = t.dataset.cat;
    t.querySelector('.tab-count').textContent = PRODUCTS.filter(p => cat === 'all' || p.category === cat).length;
  });
}

/* ── Movimiento ─────────────────────────────────────────── */
const SIN_MOVIMIENTO = matchMedia('(prefers-reduced-motion: reduce)').matches;
let filterTimer;

/* ── Tarjetas: segunda foto ─────────────────────────────── */
const segunda = (p, foto) => [p.images[p.images.indexOf(foto) + 1], ...p.images].find(x => x && x !== TABLA && x !== foto);
console.assert(!segunda({ images: ['a'] }, 'a') && segunda({ images: ['a', 'b'] }, 'x') === 'a', 'segunda foto');
// Solo con ratón: se descarga al pasar por encima; en el celular la tarjeta queda fija en la portada
document.addEventListener('pointerover', e => {
  const img = e.pointerType === 'mouse' && e.target.closest?.('.product-card')?.querySelector('.card-img-2');
  if (img && !img.src) img.src = img.dataset.src;
});
function mostrarFoto(card, i) {
  const fotos = card.dataset.fotos.split('|');
  const img = card.querySelector('.card-img-2');
  card.dataset.i = i = (i + fotos.length) % fotos.length;
  img.src = fotos[i];
  img.classList.toggle('plana', fotos[i] === card.dataset.plana);
}
// Al pasar el ratón se ve la foto 1; las flechas parten de ahí
function pasarFoto(el, d) {
  const card = el.closest('.product-card');
  mostrarFoto(card, +(card.dataset.i ?? 1) + d);
}
document.addEventListener('pointerout', e => {
  const card = e.target.closest?.('.product-card');
  if (card?.dataset.i != null && !card.contains(e.relatedTarget)) { mostrarFoto(card, 1); delete card.dataset.i; }
});
// Arrastrar con el ratón más de 5px cambia de foto y no abre la camisa
let arrastre = null, sinClic = false;
document.addEventListener('pointerdown', e => {
  sinClic = false;
  const marco = e.pointerType === 'mouse' && !e.button && e.target.closest?.('.card-img-wrap');
  arrastre = marco ? { card: marco.closest('.product-card'), x: e.clientX } : null;
});
document.addEventListener('pointerup', e => {
  const a = arrastre;
  arrastre = null;
  if (!a || !a.card.querySelector('.card-img-2') || Math.abs(e.clientX - a.x) <= 5) return;
  sinClic = true;
  pasarFoto(a.card, e.clientX < a.x ? 1 : -1);
});
document.addEventListener('click', e => { if (sinClic) { sinClic = false; e.stopPropagation(); e.preventDefault(); } }, true);

/* ── Colecciones: cada una tiene su dirección, #coleccion/<clave> ── */
const deLinea = (...cats) => p => cats.includes(p.category);
const deColor = (...rangos) => p => rangos.includes(rangoColor(p));
const COLECCION = {   // clave: [título, línea bajo el título (solo lo que dicen las descripciones), qué entra]
  'camisas-sport':    ['Camisas Busa Pima',    'Tela suave y fresca, corte slim fit — Desde S/ 50', deLinea('camisas-sport')],
  'camisas-lino':     ['Camisas de Lino',      'Lino 100% peruano, corte slim fit — Desde S/ 65',   deLinea('camisas-lino')],
  'camisas-labradas': ['Camisas a Rayas',      'Labradas a rayas y 2 mil rayas — Desde S/ 58',      deLinea('camisas-labradas')],
  'camisas-rombo':    ['Labradas Micro Rombo', 'Textura de rombo, sin rayas ni bolsillo — Desde S/ 58', deLinea('camisas-rombo')],
  'camisas-cuadros':  ['Camisas a Cuadros',    'Para llevar cerrada o abierta sobre un polo — Desde S/ 60', deLinea('camisas-cuadros')],
  'camisas-franela':  ['Franela a Cuadros',    'Franela suave y abrigadora — Desde S/ 65',          deLinea('camisas-franela')],
  'camisas-jean':     ['Camisas Jean',         'Jean resistente, fácil de combinar — Desde S/ 65',  deLinea('camisas-jean')],
  'blancas':          ['Camisas blancas',      'Blanco y perla en Busa Pima, lino, rayas y micro rombo', deColor(0)],
  'negras':           ['Camisas negras',       'Negro en Busa Pima, lino, rayas y jean',  deColor(1)],
  'azul-vino-plata':  ['Azul, vino y plata',   'Azul, vino y plomo plata en distintas telas', deColor(2, 3, 4)],
  'mas-lineas':       ['Cuadros, franela, jean y rayas', 'Desde S/ 58',
                       deLinea('camisas-cuadros', 'camisas-franela', 'camisas-jean', 'camisas-labradas')],
};

/* ── Filter ─────────────────────────────────────────────── */
function filterCategory(cat) {
  currentCategory = cat;
  modoBusqueda();
  document.querySelectorAll('.tab').forEach(t =>
    t.classList.toggle('active', t.dataset.cat === (cat || 'all')));

  const [title, sub, entra] = Object.hasOwn(COLECCION, cat) ? COLECCION[cat] : ['Productos', ''];
  document.getElementById('catalog-title').textContent    = title;
  document.getElementById('catalog-subtitle').textContent = sub;
  const grid = document.getElementById('product-grid');
  grid.classList.add('saliendo');
  clearTimeout(filterTimer);
  filterTimer = setTimeout(() => {
    grid.classList.remove('saliendo');
    renderProducts(entra ? PRODUCTS.filter(entra) : PRODUCTS);
  }, SIN_MOVIMIENTO ? 0 : 180);
}

function showAll()          { filterCategory(null); }
function scrollToProducts() { document.getElementById('catalog').scrollIntoView({ behavior: SIN_MOVIMIENTO ? 'auto' : 'smooth' }); }

/* ── Category label ─────────────────────────────────────── */
function catLabel(cat) {
  return {
    'camisas-sport':    'Busa Pima',
    'camisas-lino':     'Lino Premium',
    'camisas-labradas': 'A Rayas',
    'camisas-rombo':    'Labrada Micro Rombo',
    'camisas-cuadros':  'Cuadros',
    'camisas-franela':  'Franela a Cuadros',
    'camisas-jean':     'Jean',
  }[cat] || cat;
}

/* ── Base price (S/M/L) for display ─────────────────────── */
function desde(p) { return (p.priceBySize.S === p.priceBySize.XXL ? '' : 'Desde ') + precioTexto(p.priceBySize.S); }

/* ── Encode image path (handle spaces) ─────────────────── */
function enc(path) {
  return path.split('/').map((s, i) => i === 0 ? s : encodeURIComponent(s)).join('/');
}

/* ── Orden y vista ──────────────────────────────────────── */
let orden = '', lista = [];
const ORDENES = { '': 'Destacados', precio: 'Precio: menor a mayor', '-precio': 'Precio: mayor a menor', nombre: 'Nombre: A a Z' };
// Lo que más vende el dueño va primero en "Destacados" y arma los bloques de color: se cambia aquí
const COLORES_TOP = [/^(blanc[oa]|perla)$/i, /^negr[oa]$/i, /^(azul|marino)/i, /^vino/i, /^plomo plata$/i];
const rangoColor = p => { const i = COLORES_TOP.findIndex(re => re.test(p.name.split(' - ')[1] || '')); return i < 0 ? COLORES_TOP.length : i; };
let ventas = [];   // ids del más al menos vendido (servidor de pedidos)
// Primero ventas, luego color; a igual color, una camisa de cada línea por turno
function destacados(productos, vendidos) {
  const turnos = {};
  return productos.map(p => {
    const puesto = vendidos.indexOf(p.id), color = rangoColor(p), linea = color + p.category;
    turnos[linea] = (turnos[linea] || 0) + 1;
    return [puesto < 0 ? vendidos.length : puesto, color, turnos[linea], p];
  }).sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]).map(x => x[3]);
}
{
  const prueba = ['a Verde x', 'b Blanca x', 'c Blanca x', 'd Blanco y'].map(t => t.split(' ')).map(([id, c, category]) => ({ id, category, name: `C - ${c}` }));
  const ids = vendidos => destacados(prueba, vendidos).map(p => p.id).join('');
  console.assert(ids([]) === 'bdca' && ids(['a']) === 'abdc', 'destacados');
}
// Lo que no tiene precio confirmado va siempre al final
function ordenar(productos, por) {
  if (!por) return destacados(productos, ventas);
  const precio = p => p.priceBySize.S;
  return [...productos].sort((a, b) => por === 'nombre' ? a.name.localeCompare(b.name, 'es')
    : (precio(a) == null) - (precio(b) == null) || (precio(a) - precio(b)) * (por === 'precio' ? 1 : -1));
}
console.assert(ordenar([null, 48, 65].map(S => ({ priceBySize: { S } })), '-precio').map(p => p.priceBySize.S).join() === '65,48,', 'ordenar');

let precioMin = null, precioMax = null;
const disp = new Set();   // casillas de Disponibilidad: 'si' en stock, 'no' agotado; vacío = todo
const enRango = (precio, min, max) => (min == null || precio >= min) && (max == null || precio <= max);
console.assert(enRango(50, null, 50) && !enRango(65, null, 60) && !enRango(50, 58, null), 'rango de precio');

function setupFiltros() {
  const panel = document.getElementById('filtro-panel');
  const grid = document.getElementById('product-grid');
  const selects = document.querySelectorAll('select.orden');
  const opciones = Object.entries(ORDENES).map(([v, t]) => `<option value="${v}">${t}</option>`).join('');
  const ordenarPor = v => { orden = v; selects.forEach(s => s.value = v); renderProducts(lista); };
  selects.forEach(s => { s.innerHTML = opciones; s.onchange = () => ordenarPor(s.value); });
  const campos = document.querySelectorAll('.precio input');
  campos.forEach(i => i.oninput = () => {
    const v = i.value === '' ? null : Number(i.value);
    document.getElementsByName(i.name).forEach(x => { if (x !== i) x.value = i.value; });   // panel y menú van a la par
    if (i.name === 'precio-min') precioMin = v; else precioMax = v;
    renderProducts(lista);
  });
  const tope = Math.max(...PRODUCTS.map(p => p.priceBySize.S));
  document.querySelectorAll('.precio-nota').forEach(n => n.textContent = `El precio más alto es S/ ${tope}`);
  document.querySelectorAll('input[name="precio-max"]').forEach(i => i.placeholder = `S/ ${tope}`);
  const casillas = document.querySelectorAll('.disp input');
  casillas.forEach(c => c.onchange = () => {
    casillas.forEach(x => { if (x.value === c.value) x.checked = c.checked; });   // panel y menú van a la par
    disp[c.checked ? 'add' : 'delete'](c.value);
    renderProducts(lista);
  });
  document.querySelectorAll('.filtros-borrar').forEach(b => b.onclick = () => {
    campos.forEach(i => i.value = '');
    casillas.forEach(c => c.checked = false);
    disp.clear();
    precioMin = precioMax = null;
    ordenarPor('');
    filterCategory(currentCategory);
  });
  document.querySelectorAll('.precio-pop').forEach(pop => {
    document.addEventListener('click', e => { if (!pop.contains(e.target)) pop.open = false; });
    pop.addEventListener('keydown', e => { if (e.key === 'Escape') { pop.open = false; pop.querySelector('summary').focus(); } });
  });
  document.getElementById('filtros-abrir').onclick = () => panel.showModal();
  document.getElementById('filtro-cerrar').onclick = document.getElementById('filtro-ver').onclick = () => panel.close();
  const botones = document.querySelectorAll('#columnas button');
  const vista = alt => {   // se recuerda mientras dure la pestaña
    grid.classList.toggle('alt', !!alt);
    botones.forEach(b => b.setAttribute('aria-pressed', b.dataset.alt === alt));
    sessionStorage.setItem('gantal_vista', alt);
  };
  botones.forEach(b => b.onclick = () => vista(b.dataset.alt));
  vista(sessionStorage.getItem('gantal_vista') || '');
  // Si falla, "Destacados" se queda con el orden por color
  if (API_PEDIDOS) fetch('/api/mas-vendidos').then(r => r.json())
    .then(d => { ventas = d.ids || []; if (!orden) renderProducts(lista); }).catch(() => {});
}

// Sin ninguna talla disponible (campo opcional `agotadas`)
const agotado = p => Object.keys(p.priceBySize).every(t => p.agotadas?.includes(t));
console.assert(agotado({ priceBySize: { S: 1, M: 1 }, agotadas: ['S', 'M'] }) && !agotado({ priceBySize: { S: 1, M: 1 }, agotadas: ['S'] }) && !agotado({ priceBySize: { S: 1 } }), 'agotado');

/* ── Render grid ────────────────────────────────────────── */
const TANDA = 24;
let pendientes = [];
// como freeropa: 24 camisas y el resto al acercarse al final
const centinela = new IntersectionObserver(([e]) => { if (e.isIntersecting) cargarMas(); }, { rootMargin: '600px' });
function cargarMas() {
  document.getElementById('product-grid').insertAdjacentHTML('beforeend', pendientes.splice(0, TANDA).map(p => tarjeta(p)).join(''));
  const fin = document.getElementById('mas-tanda');
  centinela.unobserve(fin);                         // volver a observar avisa otra vez si sigue a la vista
  if (pendientes.length) centinela.observe(fin);
}
function renderProducts(products) {
  const grid = document.getElementById('product-grid');
  lista = products;
  const visibles = products.filter(p => enRango(p.priceBySize.S, precioMin, precioMax)
    && (!disp.size || disp.has(agotado(p) ? 'no' : 'si')));
  const n = `${visibles.length} ${visibles.length === 1 ? 'artículo' : 'artículos'}`;
  document.getElementById('filtros-cuenta').textContent = n;
  document.getElementById('filtro-ver').textContent = `Ver ${n}`;
  document.querySelectorAll('.filtros-borrar').forEach(b => b.hidden = !orden && !disp.size && precioMin == null && precioMax == null && !document.getElementById('catalog').classList.contains('buscando'));
  pendientes = [];
  if (!visibles.length) {
    grid.innerHTML = '<div class="loading-state"><p style="color:var(--muted)">No hay productos.</p></div>';
    return;
  }
  grid.innerHTML = '';
  pendientes = [...ordenar(visibles, orden)];
  cargarMas();
}

// `foto` es la imagen de la tarjeta
function tarjeta(p, foto = portada(p)) {
  const fotos = [...new Set([foto, segunda(p, foto), ...p.images].filter(x => x && x !== TABLA))];
  const flecha = (d, lado) => `<span class="card-flecha ${lado}" aria-hidden="true" onclick="event.stopPropagation(); pasarFoto(this, ${d})"><svg class="ico"><use href="#i-${d < 0 ? 'izq' : 'der'}"/></svg></span>`;
  return `
    <article class="product-card" role="button" tabindex="0" onclick="openModal('${p.id}')"
             onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.click()}"
             data-fotos="${fotos.map(enc).join('|')}" data-plana="${p.portada ? enc(p.portada) : ''}">
      <div class="card-img-wrap">
        <img class="card-img${foto === p.portada ? ' plana' : ''}" src="${enc(foto)}" alt="${p.name}" loading="lazy" draggable="false" />
        ${fotos[1] ? `<img class="card-img-2" data-src="${enc(fotos[1])}" alt="" draggable="false">${flecha(-1, 'prev')}${flecha(1, 'next')}` : ''}
        ${agotado(p) ? '<span class="card-oferta card-agotado">Agotado</span>' : p.antes ? '<span class="card-oferta">Oferta</span>' : ''}
      </div>
      <p class="card-name">${p.name}</p>
      <p class="card-price">${desde(p)}${p.antes ? ` <s>${precioTexto(p.antes)}</s>` : ''}</p>
    </article>`;
}

/* ── Inicio: bloques según lo que más vende el dueño ────── */
// [colección de "Ver todo", ids por preferencia]: salen los 4 primeros que tengan foto de la camisa sola
const PORTADA = [
  ['blancas',         ['bp-blanca', 'lino-blanco', 'lab-blanca', 'rombo-blanca', 'bp-perla']],
  ['negras',          ['bp-negra', 'lino-negro', 'jean-negro', 'lab-negra']],
  ['azul-vino-plata', ['lino-azul-acero', 'bp-vino', 'bp-plomo-plata', 'rombo-azul-marino']],
  ['mas-lineas',      ['cuadros-azul-marino', 'franela-verde-azul', 'jean-azul-medio', 'lab-vino', 'jean-azul-indigo']],
];
function renderCombos() {
  const soles = n => `S/ ${n}.00`;
  document.getElementById('combos-lista').innerHTML = COMBOS.map(c => {
    const antes = 4 * PRODUCTS.find(p => p.category === c.categoria).priceBySize.S;
    return `<a class="combo" href="#coleccion/${c.categoria}">
      <div class="combo-foto">
        <span class="combo-oferta">Oferta</span>
        <img src="/images/combos/${c.categoria}.jpg" alt="" width="1200" height="577" loading="lazy">
        <p class="combo-titulo" aria-hidden="true">Combo 4 camisas<span>${c.nombre}</span></p>
      </div>
      <h3>Combo 4 camisas ${c.nombre}</h3>
      <p class="combo-precio">${soles(c.precio)} <s>${soles(antes)}</s></p>
    </a>`;
  }).join('');
}

function renderPortada() {
  const bloque = ([clave, ids]) => {
    const titulo = COLECCION[clave][0];
    let fichas = ids.map(id => PRODUCTS.find(p => p.id === id)).filter(p => p?.portada).slice(0, 4);
    fichas = fichas.slice(0, fichas.length - fichas.length % 2);   // una tarjeta suelta dejaría un hueco
    return `
    <section class="bloque">
      <div class="bloque-head">
        <h2>${titulo}</h2>
        <a href="#coleccion/${clave}">Ver todo<span class="solo-lector"> ${titulo}</span></a>
      </div>
      <div class="product-grid${fichas.length < 4 ? ' de-dos' : ''}">${fichas.map(p => tarjeta(p)).join('')}</div>
    </section>`;
  };
  // Como freeropa: los bloques van intercalados con la tienda y los motivos de confianza
  [['productos', 0, 1], ['productos-2', 1, 3], ['productos-3', 3]].forEach(([id, desde, hasta]) => {
    document.getElementById(id).innerHTML = PORTADA.slice(desde, hasta).map(bloque).join('');
  });
}

/* ── Productos por categoría (#colecciones) ─────────────── */
const COLECCIONES = [   // categoría, nombre en dos líneas, foto (distinta a las de la portada)
  ['camisas-sport',    'Camisas', 'Busa Pima', '/images/busa-pima/modelo/bp-azul-marino-1.jpg'],
  ['camisas-lino',     'Camisas', 'de Lino',   '/images/lino/modelo/lino-beige-1.jpg'],
  ['camisas-labradas', 'Camisas', 'a Rayas',   '/images/labradas/modelo/lab-beige-5.jpg'],
  ['camisas-rombo',    'Micro',   'Rombo',     '/images/rombo/modelo/rombo-celeste-2.jpg'],
  ['camisas-cuadros',  'Camisas', 'a Cuadros', '/images/cuadros/modelo/cuadros-azul-4.jpg'],
  ['camisas-franela',  'Franela', 'a Cuadros', '/images/franela/modelo/franela-blanco-naranja-1.jpg'],
  ['camisas-jean',     'Camisas', 'Jean',      '/images/jean/modelo/jean-negro-1.jpg'],
];
function renderColecciones() {
  document.getElementById('colecciones-lista').innerHTML = COLECCIONES.map(([cat, uno, dos, foto]) =>
    `<a href="#coleccion/${cat}"><img src="${foto}" alt="" loading="lazy"><span><b>${uno}</b> <b>${dos}</b></span></a>`).join('');
}

/* ── Ficha de producto ──────────────────────────────────────
   Vive en #camisa/<id>: "atrás" del teléfono vuelve a la lista y el enlace se puede compartir. */
let fotosFicha = [];
let posInicio  = null;    // scroll al que se vuelve
let navegado   = false;   // ya se navegó dentro del sitio: "volver" puede usar el historial

const TELAS = [[/\blino\b/i, 'Lino 100%'], [/busa pima/i, 'Busa Pima'], [/labrad/i, 'Tejido labrado'],
               [/franela/i, 'Franela'], [/\bjean\b/i, 'Jean']];
const DETALLES = [[/textura de rombo/i, 'Textura de rombo pequeño'], [/sin rayas ni bolsillo/i, 'Sin rayas ni bolsillo'],
                  [/2 mil rayas/i, 'Rayas muy finas (2 mil rayas)'], [/relieve/i, 'Textura en relieve'],
                  [/a mano/i, 'Hecha a mano en Perú']];
// Solo lo que la descripción ya dice: no se inventa ningún dato de la prenda
function datosPrenda(p) {
  const d = p.description;
  return [
    ['Fit',      /slim fit/i.test(d) ? 'Slim Fit' : ''],
    ['Tela',     TELAS.find(([re]) => re.test(d))?.[1] || (p.category === 'camisas-sport' ? 'Busa Pima' : '')],
    ['Detalles', DETALLES.filter(([re]) => re.test(d)).map(x => x[1]).join(' · ')],
  ].filter(([, v]) => v);
}
console.assert(!datosPrenda({ category: '', description: 'Camisa azulino' }).length, 'azulino no es lino');

// Solo reseñas reales de clientes ({ nombre, texto }); vacío = la sección no se ve
const RESENAS = [];
function renderResenas() {
  document.getElementById('resenas').hidden = !RESENAS.length;
  document.getElementById('resenas-lista').innerHTML = RESENAS.map(r =>
    `<figure><blockquote>${r.texto}</blockquote><figcaption>${r.nombre}</figcaption></figure>`).join('');
}

function setupFicha() {
  history.scrollRestoration = 'manual';
  const galeria = document.getElementById('galeria');
  galeria.addEventListener('scroll', () => {
    const i = Math.round(galeria.scrollLeft / galeria.clientWidth);
    [...document.getElementById('puntos').children].forEach((d, n) => {
      d.classList.toggle('activo', n === i);
      d.setAttribute('aria-current', n === i);
    });
  }, { passive: true });
  // Un enlace (menú, pie, logo) lleva a su destino; "atrás" devuelve el scroll guardado
  document.addEventListener('click', e => { if (e.target.closest('a[href^="#"]')) posInicio = null; });
  window.addEventListener('hashchange', () => { navegado = true; ruta(); });
  // Un enlace lleva a su sección; solo "volver" restaura el scroll anterior
  document.addEventListener('click', e => { if (e.target.closest('a[href^="#"]')) posInicio = null; }, true);
  ruta();
}

function irFoto(i) {
  const g = document.getElementById('galeria');
  g.scrollTo({ left: i * g.clientWidth, behavior: SIN_MOVIMIENTO ? 'auto' : 'smooth' });
}

// La barra de compra aparece cuando los botones de la ficha quedan arriba de la pantalla, y se va en el pie
function verBarra() {
  const caja = s => document.querySelector(s).getBoundingClientRect();
  document.querySelector('.barra').classList.toggle('ver', document.body.classList.contains('en-ficha')
    && caja('.ficha-compra').bottom < caja('.navbar').bottom && caja('.footer').top > innerHeight);
}
addEventListener('scroll', verBarra, { passive: true });
addEventListener('resize', verBarra);

function openModal(id) {
  if (!document.body.classList.contains('en-ficha')) posInicio = window.scrollY;
  location.hash = `camisa/${id}`;
}
function closeModal() {
  if (navegado) history.back();
  else location.hash = '';
}

const VISTAS = { '#catalog': 'catalogo', '#contacto': 'contacto', '#colecciones': 'productos', '#mis-pedidos': 'mispedidos' };
function ruta() {
  const id = location.hash.startsWith('#camisa/') && location.hash.slice(8);
  const p  = id && PRODUCTS.find(p => p.id === id);
  const antes = document.body.dataset.vista;
  const coleccion = location.hash.startsWith('#coleccion/') ? location.hash.slice(11) : null;
  const vista = p ? 'ficha' : location.hash.startsWith('#p=') ? 'pedido' : coleccion ? 'catalogo' : VISTAS[location.hash] || 'inicio';
  const cambio = vista === 'catalogo' && coleccion !== currentCategory;
  if (cambio) filterCategory(coleccion);
  closeZoom(); closeSizeGuide(); closeCart(); closeMobileMenu();
  ['buscador', 'filtro-panel', 'cuenta', 'privacidad'].forEach(d => document.getElementById(d).close());
  document.querySelectorAll('.nav-links a').forEach(a => a.hash === location.hash ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current'));
  document.body.classList.toggle('en-ficha', !!p);
  document.body.dataset.vista = vista;
  if (vista === 'pedido') pintarPedido();
  if (vista === 'mispedidos') pintarMisPedidos();
  if (p) {
    pintarFicha(p);
    window.scrollTo({ top: 0, behavior: 'instant' });
  } else if (antes !== vista || vista === 'pedido' || cambio) {
    const destino = vista === 'inicio' && posInicio === null && document.getElementById(location.hash.slice(1));
    if (destino) destino.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: posInicio ?? 0, behavior: 'instant' });
    posInicio = null;
  }
  verBarra();
}

// La guía de tallas cierra la galería: copia la del modal, así los números viven en un solo sitio
function guiaComoFoto() {
  const guia = document.createElement('div');
  guia.className = 'foto guia';
  guia.innerHTML = document.getElementById('sg-modal').innerHTML.replaceAll('sg-punta', 'sg-punta-foto');
  guia.querySelector('.modal-close').remove();
  guia.querySelector('#sg-titulo').removeAttribute('id');
  return guia;
}

function pintarFicha(p) {
  const $ = id => document.getElementById(id);
  selectedProduct = p;
  selectedSize    = null;
  const combo = COMBOS.find(c => c.categoria === p.category);
  $('ficha-combo').textContent = combo ? `Combo: 4 x S/${combo.precio} (S, M y L)` : '';
  $('size-pill').hidden = true;
  const sinStock = agotado(p);
  document.querySelector('.ficha-compra').classList.toggle('agotado', sinStock);
  document.querySelectorAll('.btn-agregar').forEach(b => { b.classList.remove('agregado'); b.disabled = sinStock; });
  localStorage.setItem(VISTOS, JSON.stringify([p.id, ...vistos().filter(id => id !== p.id)].slice(0, 4)));
  fotosFicha = [...new Set([portada(p), ...p.images.filter(i => i !== TABLA)])];

  const foto = (src, i, alt) => `<button type="button" class="foto" onclick="openZoom(${i})" aria-label="Ampliar foto ${i + 1}">
    <img src="${enc(src)}" alt="${alt}"${src === p.portada ? ' class="plana"' : ''}${i ? ' loading="lazy"' : ''}></button>`;
  $('galeria').innerHTML = fotosFicha.map((f, i) => foto(f, i, `${p.name}, foto ${i + 1}`)).join('');
  $('galeria').append(guiaComoFoto());   // fuera de fotosFicha: el visor y su zoom solo ven fotos
  $('galeria').scrollLeft = 0;
  $('puntos').innerHTML = [...$('galeria').children].map((_, i) =>
    `<button type="button" onclick="irFoto(${i})" aria-label="${i < fotosFicha.length ? `Foto ${i + 1}` : 'Guía de tallas'}" aria-current="${!i}"${i ? '' : ' class="activo"'}></button>`).join('');

  $('ficha-nombre').textContent = $('ficha-titulo').textContent = p.name;
  document.querySelectorAll('.size-btn').forEach(b => {
    b.classList.remove('selected');
    b.setAttribute('aria-pressed', 'false');
    b.disabled = !!p.agotadas?.includes(b.textContent);   // campo opcional del catálogo: ['S', 'XL']
  });
  $('ficha-desc').textContent  = p.description.replace(/\s*Corte:\s*Slim Fit\.?/i, '');
  $('ficha-datos').innerHTML   = datosPrenda(p).map(([k, v]) => `<li><strong>${k}</strong>${v}</li>`).join('');

  const modelo = fotosFicha.map((f, i) => [f, i]).filter(([f]) => f.includes('/modelo/'));
  $('mira').hidden = !modelo.length;
  $('mira-sub').textContent = p.name;
  $('mira-desliza').hidden = modelo.length < 2;
  $('mira-fotos').innerHTML = modelo.map(([f, i]) => foto(f, i, `Modelo con ${p.name}`)).join('');

  $('barra-img').src = enc(portada(p));
  $('barra-nombre').textContent = p.name;
  $('mas-grid').innerHTML = [...PRODUCTS.filter(x => x.category === p.category), ...PRODUCTS.filter(x => x.category !== p.category)]
    .filter(x => x.id !== p.id).slice(0, 4).map(x => tarjeta(x)).join('');
  pintarPrecio();
  // Como freeropa: la ficha abre con una talla marcada
  const talla = ['L', 'M', 'XL', 'S', 'XXL'].find(t => t in p.priceBySize && !p.agotadas?.includes(t));
  if (talla) selectSize(talla);
}

function pintarPrecio() {
  const p = selectedProduct;
  const precio = (selectedSize ? precioTexto(p.priceBySize[selectedSize]) : desde(p))
               + (p.antes ? ` <s>${precioTexto(p.antes + (selectedSize ? p.priceBySize[selectedSize] - p.priceBySize.S : 0))}</s>` : '');
  document.getElementById('ficha-precio').innerHTML = precio;
  document.getElementById('barra-precio').innerHTML = precio;
  document.getElementById('barra-talla').textContent = selectedSize ? `Talla ${selectedSize}` : '';
}

/* ── Size selection ─────────────────────────────────────── */
function selectSize(size) {
  if (!selectedProduct) return;
  selectedSize = size;
  document.querySelectorAll('.size-btn').forEach((b, n) => {
    b.classList.toggle('selected', b.textContent === size);
    b.setAttribute('aria-pressed', b.textContent === size);
    if (b.textContent !== size) return;
    const pill = document.getElementById('size-pill');   // rejilla de 3 columnas
    pill.style.setProperty('--c', n % 3);
    pill.style.setProperty('--r', Math.floor(n / 3));
    pill.hidden = false;
  });
  pintarPrecio();
}

// Sin talla no se compra nada: se lleva al cliente a elegirla
function tallaElegida() {
  if (selectedSize) return true;
  showToast('Elige una talla primero');
  document.getElementById('size-grid').scrollIntoView({ block: 'center', behavior: SIN_MOVIMIENTO ? 'auto' : 'smooth' });
  return false;
}

function comprarAhora() {
  if (!tallaElegida()) return;
  // Si ya la agregó, no se duplica la cantidad
  if (!cart.some(i => i.id === selectedProduct.id && i.size === selectedSize)) addToCart();
  openCart();
  startCheckout();
}

function comprarWhatsApp() {
  if (!tallaElegida()) return;
  window.open(waUrl(`¡Hola, Gantal! Quiero comprar: ${selectedProduct.name} (talla ${selectedSize}).\n${enlacePedido([{ id: selectedProduct.id, size: selectedSize, qty: 1 }])}`), '_blank');
}

/* ── Add to cart ────────────────────────────────────────── */
function addToCart() {
  if (!selectedProduct || !tallaElegida()) return;
  const price    = selectedProduct.priceBySize[selectedSize];
  const existing = cart.find(i => i.id === selectedProduct.id && i.size === selectedSize);
  if (existing) {
    existing.qty = Math.min(99, existing.qty + 1);
  } else {
    cart.push({
      id:    selectedProduct.id,
      name:  selectedProduct.name,
      price: price,
      size:  selectedSize,
      image: portada(selectedProduct),
      qty:   1,
    });
  }
  saveCart(); renderCart();
  // Sin aviso flotante: el botón muestra el check y el lector de pantalla lo anuncia
  const total = cart.reduce((a, i) => a + i.qty, 0);
  document.getElementById('aviso').textContent = `${selectedProduct.name}, talla ${selectedSize}, agregado. ${total} en el carrito`;
  const botones = document.querySelectorAll('.btn-agregar');
  botones.forEach(b => b.classList.add('agregado'));
  clearTimeout(agregadoTimer);
  agregadoTimer = setTimeout(() => botones.forEach(b => b.classList.remove('agregado')), 2600);
  const badge = document.getElementById('cart-count');
  volarAlCarrito().finally(() => {
    badge.classList.add('bump');
    setTimeout(() => badge.classList.remove('bump'), 130);
  });
}

// Una miniatura redonda vuela al icono del carrito desde la barra o, si está oculta, desde el botón
let agregadoTimer;
function volarAlCarrito() {
  const foto = document.getElementById('barra-img');
  const origen = document.querySelector('.barra.ver') ? foto : document.querySelector('.ficha-compra .btn-agregar');
  if (SIN_MOVIMIENTO || !origen.animate) return Promise.resolve();
  const a = origen.getBoundingClientRect();
  const b = document.getElementById('cart-btn').getBoundingClientRect();
  const img = new Image();
  img.src = foto.src;
  img.className = 'vuela';
  img.alt = '';
  document.body.append(img);
  const volar = (cuadros, easing) => img.animate(cuadros, { duration: 600, easing, fill: 'forwards' });
  volar({ left: [`${a.x + a.width / 2 - 20}px`, `${b.x + b.width / 2 - 20}px`] }, 'cubic-bezier(.7,-5,.98,.5)');
  volar({ top: [`${a.y + a.height / 2 - 20}px`, `${b.y + b.height / 2 - 20}px`] }, 'cubic-bezier(.15,.57,.9,1.05)');
  return volar({ scale: [1, .25] }, 'cubic-bezier(.85,.05,.96,1)').finished.finally(() => img.remove());
}

function removeFromCart(id, size) {
  cart = cart.filter(i => !(i.id === id && i.size === size));
  saveCart(); renderCart();
  document.querySelector('.cart-close').focus();
}

// Suma o resta una unidad sin bajar de 1 (para quitar está el tacho)
const conCantidad = (items, id, size, d) =>
  items.map(i => i.id === id && i.size === size ? { ...i, qty: Math.min(99, Math.max(1, i.qty + d)) } : i);
{
  const c = [{ id: 'a', size: 'M', price: 50, qty: 1 }, { id: 'a', size: 'L', price: 60, qty: 1 }];
  console.assert(totalTexto(conCantidad(c, 'a', 'M', 1)) === 'S/ 160' && totalTexto(conCantidad(c, 'a', 'M', -1)) === 'S/ 110', 'cantidades');
}
function cambiarCantidad(id, size, d) {
  cart = conCantidad(cart, id, size, d);
  saveCart(); renderCart();
  const fila = document.querySelector(`.cart-item[data-k="${id}|${size}"]`);   // el foco no se pierde al repintar
  (fila.querySelector(`[data-d="${d}"]:not(:disabled)`) || fila.querySelector('[data-d]:not(:disabled)')).focus();
}

function saveCart() { localStorage.setItem('gantal_cart', JSON.stringify(cart)); }

/* ── Render cart ────────────────────────────────────────── */
function renderCart() {
  const count  = cart.reduce((a, i) => a + i.qty, 0);
  document.getElementById('cart-count').textContent = count || '';
  document.getElementById('cart-count-h').textContent = count || '';

  const itemsEl  = document.getElementById('cart-items');
  const footerEl = document.getElementById('cart-footer');

  if (!cart.length) {
    itemsEl.innerHTML = `
      <div class="cart-empty">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
          <line x1="3" y1="6" x2="21" y2="6"/>
          <path d="M16 10a4 4 0 01-8 0"/>
        </svg>
        <p>Tu carrito está vacío</p>
        <span>Agrega productos para continuar</span>
        <button type="button" class="seguir" onclick="closeCart()">Seguir comprando</button>
      </div>`;
    footerEl.style.display = 'none';
    return;
  }

  itemsEl.innerHTML = cart.map(item => {
    const prod = PRODUCTS.find(p => p.id === item.id);
    const antes = prod?.antes && prod.antes + item.price - prod.priceBySize.S;
    const paso = (d, signo, texto) => `<button type="button" data-d="${d}" onclick="cambiarCantidad('${item.id}','${item.size}',${d})" aria-label="${texto}"${(d < 0 && item.qty < 2) || (d > 0 && item.qty > 98) ? ' disabled' : ''}>${signo}</button>`;
    return `
    <div class="cart-item" data-k="${item.id}|${item.size}">
      <img class="cart-item-img" src="${enc(item.image)}" alt="" loading="lazy" />
      <div class="cart-item-info">
        <a class="cart-item-name" href="#camisa/${item.id}" onclick="closeCart(); openModal('${item.id}'); return false">${item.name}</a>
        <p class="cart-item-size">Talla: ${item.size}</p>
        <p class="cart-item-unit">${precioTexto(item.price)}${antes ? ` <s>${precioTexto(antes)}</s>` : ''}</p>
        <div class="cart-item-acciones">
          <div class="cantidad" role="group" aria-label="Cantidad">${paso(-1, '−', 'Quitar una')}<span>${item.qty}</span>${paso(1, '+', 'Agregar una')}</div>
          <button type="button" class="cart-item-remove" onclick="removeFromCart('${item.id}','${item.size}')" title="Eliminar" aria-label="Eliminar ${item.name}"><svg class="ico" aria-hidden="true"><use href="#i-basura"/></svg></button>
        </div>
      </div>
      <p class="cart-item-price">${precioTexto(item.price, item.qty)}</p>
    </div>`;
  }).join('');

  document.getElementById('cart-total-price').textContent = totalTexto(cart);
  const descuento = descuentoCombo(cart);
  document.getElementById('cart-combo').innerHTML = descuento
    ? `<span>Subtotal: S/ ${subtotal(cart)}</span><span>Combo: - S/${descuento}</span>` : '';
  footerEl.style.display = 'flex';
}

/* ── Cart open/close ─────────────────────────────────────── */
let antesDelCarrito = null;
function openCart() {
  setPaso('carrito');
  const cajon = document.getElementById('cart-drawer');
  if (!cajon.classList.contains('open')) antesDelCarrito = document.activeElement;
  cajon.classList.add('open');
  document.getElementById('cart-backdrop').classList.add('open');
  document.body.classList.add('carrito-abierto');
  document.body.style.overflow = 'hidden';
  document.querySelector('.cart-close').focus();
}
function closeCart() {
  const cajon = document.getElementById('cart-drawer');
  if (!cajon.classList.contains('open')) return;
  cajon.classList.remove('open');
  document.getElementById('cart-backdrop').classList.remove('open');
  document.body.classList.remove('carrito-abierto');
  document.body.style.overflow = '';
  antesDelCarrito?.focus({ preventScroll: true });
}
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  closeCart();
  if (document.getElementById('sg-overlay').classList.contains('open')) closeSizeGuide();
});

/* ── Pedido: carrito, datos y WhatsApp ─────────────────── */
// wa.me convierte los emojis en "?" al redirigir; api.whatsapp.com/send los conserva
const waUrl = texto => `https://api.whatsapp.com/send?phone=${WA_NUMBER}&text=${encodeURIComponent(texto)}`;

/* ── Enlace del pedido: #p=<código><talla><cantidad>.…  ──── */
// El código sale del id (FNV-1a, 4 caracteres): no depende del orden del catálogo ni de una lista a mano
const codigo = id => { let x = 2166136261; for (const c of id) x = Math.imul(x ^ c.charCodeAt(0), 16777619) >>> 0; return (x % 36 ** 4).toString(36).padStart(4, '0'); };
const POR_CODIGO = new Map(PRODUCTS.map(p => [codigo(p.id), p]));
const LETRA = { S: 'S', M: 'M', L: 'L', XL: 'X', XXL: 'Z' };
const TALLA = Object.fromEntries(Object.entries(LETRA).map(([talla, letra]) => [letra, talla]));
const codificar = items => items.map(i => codigo(i.id) + LETRA[i.size] + (i.qty > 1 ? i.qty : '')).join('.');
// El enlace lo puede escribir cualquiera: todo se valida y el precio sale siempre del catálogo
function decodificar(texto) {
  const items = [];
  let malos = 0;
  for (const parte of texto.split('.')) {
    const [, c, t, n = '1'] = parte.match(/^([0-9a-z]{4})([SMLXZ])(\d{1,2})?$/) || [];
    const p = POR_CODIGO.get(c), size = TALLA[t], qty = Number(n);
    if (p && Object.hasOwn(p.priceBySize, size) && qty >= 1)
      items.push({ id: p.id, name: p.name, size, qty, price: p.priceBySize[size], image: portada(p) });
    else malos++;
  }
  return { items, malos };
}
const enlacePedido = items => `${location.origin}${location.pathname}#p=${codificar(items)}`;
{
  const muestra = PRODUCTS.map((p, n) => { const t = Object.keys(p.priceBySize); return { id: p.id, size: t[n % t.length], qty: n % 3 + 1 }; });
  const { items, malos } = decodificar(codificar(muestra));
  console.assert(POR_CODIGO.size === PRODUCTS.length && !malos
    && muestra.every((m, n) => items[n].id === m.id && items[n].size === m.size && items[n].qty === m.qty)
    && decodificar('zzzzM.a7k2Q.abc').malos === 3, 'enlace del pedido');
}

// Solo lee el enlace: el carrito de quien lo abre no se toca
function pintarPedido() {
  const $ = id => document.getElementById(id);
  const { items, malos } = decodificar(location.hash.slice(3));
  const prendas = items.reduce((a, i) => a + i.qty, 0);
  $('pedido-aviso').textContent = !malos ? '' : malos === 1 ? 'Una prenda del enlace no se pudo leer.' : `${malos} prendas del enlace no se pudieron leer.`;
  $('pedido-lista').innerHTML = items.map(i => `
    <li><a href="#camisa/${i.id}"><img src="${enc(i.image)}" alt=""><span><b>${i.name}</b><small>Talla ${i.size} · Cantidad ${i.qty}</small></span><strong>${precioTexto(i.price, i.qty)}</strong></a></li>`).join('');
  $('pedido-cuenta').textContent = `${prendas} ${prendas === 1 ? 'prenda' : 'prendas'}`;
  $('pedido-total').textContent = items.length ? totalTexto(items) : '';
}

/* ── Contáctanos (FormSubmit reenvía al correo de la tienda) ── */
const FORMSUBMIT = 'https://formsubmit.co/ajax/gantal.store.peru@gmail.com';
// Solo cuenta como enviado si FormSubmit responde success "true"
async function formSubmit(datos) {
  const res = await fetch(FORMSUBMIT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ ...datos, _template: 'table' }),
    signal: AbortSignal.timeout(15000),
  });
  if (String((await res.json()).success) !== 'true') throw new Error('sin éxito');
}

async function suscribir(e) {
  e.preventDefault();
  const form = e.target;
  const btn = form.querySelector('[type="submit"]');
  const estado = form.querySelector('.unete-estado');
  const { _honey, correo } = Object.fromEntries(new FormData(form));
  if (_honey || btn.disabled) return;
  btn.disabled = true;
  estado.textContent = 'Enviando…';
  try {
    await formSubmit({ correo, _subject: 'Nuevo suscriptor de la web Gantal' });
    form.reset();
    estado.textContent = '¡Listo! Ya eres parte de la comunidad Gantal.';
  } catch {
    estado.textContent = 'No se pudo enviar. Inténtalo de nuevo.';
  }
  btn.disabled = false;
}

async function enviarContacto(e) {
  e.preventDefault();
  const form = e.target;
  const btn = form.querySelector('[type="submit"]');
  const estado = form.querySelector('.contacto-estado');
  const wa = form.querySelector('.contacto-wa');
  const { _honey, ...datos } = Object.fromEntries(new FormData(form));
  if (_honey || btn.disabled) return;
  btn.disabled = true;
  btn.textContent = 'Enviando…';
  estado.textContent = '';
  wa.hidden = true;
  try {
    await formSubmit({ ...datos, _subject: 'Consulta desde la web Gantal' });
    form.reset();
    estado.textContent = '¡Mensaje enviado! Te responderemos pronto.';
  } catch {
    estado.textContent = 'No se pudo enviar. Tu mensaje sigue aquí: puedes mandarlo por WhatsApp.';
    wa.hidden = false;
  }
  btn.disabled = false;
  btn.textContent = 'Enviar mensaje';
}

function contactoWhatsApp(form) {
  if (!form.reportValidity()) return;
  const f = Object.fromEntries(new FormData(form));
  const lineas = [`¡Hola, Gantal! Soy ${f.nombre.trim()}.`, f.mensaje.trim()];
  if (f.telefono.trim()) lineas.push(`Teléfono: ${f.telefono.trim()}`);
  if (f.correo.trim()) lineas.push(`Correo: ${f.correo.trim()}`);
  window.open(waUrl(lineas.join('\n')), '_blank');
}

function setPaso(paso) { document.getElementById('cart-drawer').dataset.paso = paso; }

function startCheckout() {
  if (!cart.length) return;
  document.getElementById('order-error').textContent = '';
  setPaso('datos');
  const { nombre } = document.getElementById('order-form').elements;
  nombre.value ||= usuario?.displayName || '';
  nombre.focus();
}

function chatWhatsApp() {
  const lineas = cart.map(i => `• ${i.name} (talla ${i.size})`).join('\n');
  window.open(waUrl(`¡Hola, Gantal! Tengo una consulta sobre:\n${lineas}`), '_blank');
}

function loadImage(src) {
  return new Promise((ok, fail) => {
    const img = new Image();
    img.onload  = () => ok(img);
    img.onerror = fail;
    img.src = src;
  });
}

/* Una sola imagen JPEG con todas las camisas: es la vista previa del enlace en WhatsApp */
async function orderImage(items) {
  const MAX_BYTES = 300 * 1024;
  const cols = Math.min(items.length, Math.ceil(Math.sqrt(items.length)));
  const rows = Math.ceil(items.length / cols);
  const w = Math.floor(1000 / Math.max(cols, 2)), photoH = Math.round(w * 4 / 3), h = photoH + 64;
  const canvas = document.createElement('canvas');
  canvas.width = w * cols; canvas.height = h * rows;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.textAlign = 'center';

  const photos = await Promise.all(items.map(i => loadImage(enc(i.image))));
  items.forEach((item, n) => {
    const x = (n % cols) * w, y = Math.floor(n / cols) * h, img = photos[n];
    const scale = Math.max(w / img.width, photoH / img.height);
    const sw = w / scale, sh = photoH / scale;
    ctx.drawImage(img, (img.width - sw) / 2, (img.height - sh) / 2, sw, sh, x + 3, y + 3, w - 6, photoH - 3);
    ctx.fillStyle = '#1a1814';
    ctx.font = '600 21px Inter, sans-serif';
    ctx.fillText(item.name, x + w / 2, y + photoH + 27, w - 14);
    ctx.fillStyle = '#9a7848';
    ctx.font = '700 21px Inter, sans-serif';
    ctx.fillText(`Talla ${item.size} · Cant. ${item.qty}`, x + w / 2, y + photoH + 53, w - 14);
  });

  for (let q = 0.85; q > 0.1; q -= 0.1) {
    const blob = await new Promise(ok => canvas.toBlob(ok, 'image/jpeg', q));
    if (blob && blob.size < MAX_BYTES) return blob;
  }
  return null;
}

function orderMessage(items, datos, pedido) {
  const d = k => (datos[k] || '').trim();
  return [
    '🧾 *NUEVO PEDIDO · GANTAL*', '',
    `Hola 👋 Soy *${d('nombre')}* y quiero este pedido.`, '',
    '🛒 *Ver mi pedido*', pedido?.enlace ?? enlacePedido(items), '',
    '📋 *Resumen*',
    `👕 Prendas: ${items.reduce((a, i) => a + i.qty, 0)}`,
    `💰 Total: ${totalTexto(items, pedido?.total)}`, '',
    '🚚 *Entrega*',
    ...(d('direccion') ? [`📍 ${d('direccion')}`] : []),
    `🏙️ ${d('distrito')}`,
    ...(d('referencia') ? [`📌 Ref.: ${d('referencia')}`] : []),
    `📱 ${d('celular')}`, '',
    '¡Espero su confirmación! 🙌',
  ].join('\n');
}

/* ── Servidor de pedidos (src/worker.js). Con API_PEDIDOS en false nada de esto llama a /api ── */
const PEDIDOS = 'gantal_pedidos';
const esToken = t => /^[\w-]{16}$/.test(t);
const misTokens = () => { try { return JSON.parse(localStorage.getItem(PEDIDOS)).filter(esToken); } catch { return []; } };
const guardarToken = t => localStorage.setItem(PEDIDOS, JSON.stringify([t, ...misTokens().filter(x => x !== t)].slice(0, 50)));
const autorizacion = async (u = usuario) => u ? { Authorization: `Bearer ${await u.getIdToken()}` } : {};

async function registrarPedido(datos, items) {
  const cuerpo = new FormData();
  cuerpo.set('datos', JSON.stringify({ ...datos, items: items.map(({ id, size, qty }) => ({ id, size, qty })) }));
  const imagen = await orderImage(items).catch(() => null); // sin imagen el pedido igual vale
  if (imagen) cuerpo.set('imagen', imagen, 'pedido.jpg');
  const headers = await autorizacion().catch(() => ({}));   // sin token se guarda como invitado
  const res  = await fetch('/api/pedidos', { method: 'POST', headers, body: cuerpo, signal: AbortSignal.timeout(20000) });
  const json = await res.json();
  return (res.ok ? json.enlace && json.token : json.campo) ? json : null;
}

// Una vez por pestaña y cuenta: cada POST cuenta para el freno de 30 cada 10 minutos, que también frena pedidos
async function vincularCuenta(u) {
  if (!u) return sessionStorage.removeItem('gantal_vinculada');
  if (!API_PEDIDOS || sessionStorage.getItem('gantal_vinculada') === u.uid) return;
  const headers = await autorizacion(u);
  const post = async (ruta, body) => { if (!(await fetch(ruta, { method: 'POST', headers, body })).ok) throw new Error(ruta); };
  await post('/api/cuenta');
  const tokens = misTokens();
  if (tokens.length) await post('/api/mis-pedidos/vincular', JSON.stringify({ tokens }));
  sessionStorage.setItem('gantal_vinculada', u.uid);
}

// Con sesión: los de la cuenta. Sin sesión: los que se hicieron en este navegador
let turnoPedidos = 0;
async function pintarMisPedidos() {
  const turno = ++turnoPedidos;
  const aviso = document.getElementById('mis-aviso'), lista = document.getElementById('mis-lista');
  lista.innerHTML = '';
  aviso.textContent = 'Cargando…';
  let pedidos = [], fallo = false;
  try {
    if (API_PEDIDOS && usuario) {
      const res = await fetch('/api/mis-pedidos', { headers: await autorizacion() });
      if (!res.ok) throw new Error();
      pedidos = (await res.json()).pedidos;
    } else if (API_PEDIDOS) {
      // shortcut: un invitado ve sus últimos 20; para más, que entre con su cuenta
      pedidos = (await Promise.all(misTokens().slice(0, 20).map(async t => {
        const res = await fetch(`/api/pedidos/${t}`);
        return res.ok ? res.json() : null;
      }))).filter(Boolean);
    }
  } catch { fallo = true; }
  if (turno !== turnoPedidos) return;   // llegó tarde: ya hay otra carga en curso
  aviso.textContent = fallo ? 'No pudimos cargar tus pedidos. Inténtalo de nuevo.'
    : pedidos.length ? '' : usuario ? 'Aún no tienes pedidos en tu cuenta.' : 'Aún no hay pedidos en este navegador.';
  lista.innerHTML = pedidos.map(p => {
    const prendas = p.items.reduce((a, i) => a + i.qty, 0);
    const dia = new Date(p.creado_en).toLocaleDateString('es-PE', { dateStyle: 'medium' });
    return `<li><a href="${p.enlace}"><img src="${p.items[0].foto}" alt=""><span><b>Pedido ${p.numero}</b><small>Estado: ${p.estado_texto} · Pago: ${p.pago_texto}</small><small>${dia} · ${prendas} ${prendas === 1 ? 'prenda' : 'prendas'}</small></span><strong>${p.total_texto}</strong></a></li>`;
  }).join('');
}

async function submitOrder(ev) {
  ev.preventDefault();
  const form  = ev.target;
  const btn   = document.getElementById('btn-submit-order');
  const error = document.getElementById('order-error');
  if (btn.disabled || !cart.length) return;
  const datos = Object.fromEntries(new FormData(form));
  const items = [...cart];
  let pedido = null;

  error.textContent = '';
  if (API_PEDIDOS) {
    btn.disabled = true;
    btn.textContent = 'Preparando tu pedido…';
    pedido = await registrarPedido(datos, items).catch(() => null); // si falla, sale igual por WhatsApp
    btn.disabled = false;
    btn.textContent = 'Realizar pedido';
    if (pedido?.campo) {          // dato del formulario por corregir
      error.textContent = pedido.error;
      form.elements[pedido.campo].focus();
      return;
    }
  }

  const url = waUrl(orderMessage(items, datos, pedido));
  document.getElementById('done-title').textContent = pedido ? `Pedido ${pedido.numero} registrado` : 'Tu pedido está listo';
  // Sin enlace <a>: Analytics mediría el clic saliente con los datos del cliente en la URL
  document.getElementById('done-wa').onclick = () => { location.href = url; };
  const ver = document.getElementById('done-link');
  ver.hidden = !pedido;
  if (pedido) {
    ver.href = pedido.enlace;
    guardarToken(pedido.token);
    cart = []; saveCart(); renderCart();
  }
  setPaso('listo');
  // Misma pestaña: tras una espera, Safari bloquearía una ventana nueva
  location.href = url;
}

/* ── Size guide modal ───────────────────────────────────── */
function openSizeGuide()  { document.getElementById('sg-overlay').classList.add('open'); document.body.style.overflow = 'hidden'; }
function closeSizeGuide() { document.getElementById('sg-overlay').classList.remove('open'); document.body.style.overflow = ''; }

/* ── ZOOM LIGHTBOX ──────────────────────────────────────── */
let zoomScale    = 1;
let zoomPanX     = 0;
let zoomPanY     = 0;
let zoomImgIndex = 0;

function openZoom(i = 0) {
  if (!selectedProduct) return;
  const visor = document.getElementById('zoom-overlay');
  const fotos = (alt, extra) => fotosFicha.map((f, n) => extra(`<img src="${enc(f)}" alt="${alt(n)}">`, n)).join('');
  document.getElementById('zoom-lista').innerHTML = fotos(n => `${selectedProduct.name}, foto ${n + 1}`, img => img);
  document.getElementById('zoom-mini').innerHTML = fotosFicha.length > 1
    ? fotos(() => '', (img, n) => `<button type="button" onclick="zoomIr(${n})" aria-label="Ver foto ${n + 1}">${img}</button>`) : '';
  visor.classList.add('open');
  document.body.style.overflow = 'hidden';
  zoomIr(i);
}

function closeZoom() {
  const visor = document.getElementById('zoom-overlay');
  if (!visor.classList.contains('open')) return;
  visor.classList.remove('open');
  document.body.style.overflow = '';
  zoomScale = 1; zoomPanX = 0; zoomPanY = 0;
  _zoomApply();
}

// Como freeropa: en el celular la foto abre ya un poco ampliada
const zoomBase = () => matchMedia('(max-width: 899px)').matches ? 1.5 : 1;

// Celular: la foto i sola (con zoom). Escritorio: la lista vertical se coloca en la foto i.
function zoomIr(i) {
  zoomImgIndex = i;
  document.getElementById('zoom-img').src = enc(fotosFicha[i]);
  zoomScale = zoomBase(); zoomPanX = 0; zoomPanY = 0;
  _zoomApply();
  const lista = document.getElementById('zoom-lista');
  lista.scrollTop = lista.children[i].offsetTop;
  _zoomMarca(i);
}

function _zoomMarca(i) {
  document.querySelectorAll('#zoom-mini button').forEach((b, n) => b.setAttribute('aria-current', n === i));
}

function zoomNav(dir) {
  if (!document.getElementById('zoom-overlay').classList.contains('open')) return;
  zoomIr((zoomImgIndex + dir + fotosFicha.length) % fotosFicha.length);
}

function _zoomApply() {
  const img  = document.getElementById('zoom-img');
  const wrap = document.getElementById('zoom-img-wrap');
  // La foto se puede mover hasta sus bordes, nunca fuera de la pantalla.
  const mx = Math.max(0, (img.offsetWidth  * zoomScale - wrap.clientWidth)  / 2);
  const my = Math.max(0, (img.offsetHeight * zoomScale - wrap.clientHeight) / 2);
  zoomPanX = Math.min(mx, Math.max(-mx, zoomPanX));
  zoomPanY = Math.min(my, Math.max(-my, zoomPanY));
  img.style.transform = `translate(${zoomPanX}px, ${zoomPanY}px) scale(${zoomScale})`;
  wrap.classList.toggle('zoomed', zoomScale > 1);
}

/* Acerca o aleja manteniendo fijo el punto p (medido desde el centro del visor) */
function _zoomEn(p, escala) {
  const s = Math.min(5, Math.max(1, escala));
  zoomPanX = p.x - (p.x - zoomPanX) * (s / zoomScale);
  zoomPanY = p.y - (p.y - zoomPanY) * (s / zoomScale);
  zoomScale = s;
  _zoomApply();
}

/* Visor de una foto: pellizco o rueda acercan, arrastrar mueve, doble toque acerca o vuelve,
   deslizar sin zoom cambia de foto. En escritorio se usa la lista vertical. */
document.addEventListener('DOMContentLoaded', () => {
  const wrap = document.getElementById('zoom-img-wrap');
  if (!wrap) return;
  const lista = document.getElementById('zoom-lista');
  lista.addEventListener('scroll', () => {
    const medio = lista.scrollTop + lista.clientHeight / 2;
    zoomImgIndex = [...lista.children].findLastIndex(img => img.offsetTop <= medio);
    _zoomMarca(zoomImgIndex);
  }, { passive: true });
  const dedos = new Map();
  let inicio = null, ultimoToque = 0;

  const pos = e => {
    const r = wrap.getBoundingClientRect();
    return { x: e.clientX - r.left - r.width / 2, y: e.clientY - r.top - r.height / 2 };
  };
  const centro = d => d.length > 1 ? { x: (d[0].x + d[1].x) / 2, y: (d[0].y + d[1].y) / 2 } : d[0];
  const largo  = d => Math.hypot(d[0].x - d[1].x, d[0].y - d[1].y);

  wrap.addEventListener('wheel', e => {
    e.preventDefault();
    _zoomEn(pos(e), zoomScale * (e.deltaY < 0 ? 1.15 : 1 / 1.15));
  }, { passive: false });

  wrap.addEventListener('pointerdown', e => {
    wrap.setPointerCapture?.(e.pointerId);
    dedos.set(e.pointerId, pos(e));
    inicio = dedos.size === 1 ? { ...pos(e), panX: zoomPanX } : null;
    wrap.classList.add('grabbing');
  });

  wrap.addEventListener('pointermove', e => {
    if (!dedos.has(e.pointerId)) return;
    const antes = [...dedos.values()];
    dedos.set(e.pointerId, pos(e));
    const ahora = [...dedos.values()];
    zoomPanX += centro(ahora).x - centro(antes).x;
    zoomPanY += centro(ahora).y - centro(antes).y;
    const factor = ahora.length > 1 && largo(antes) ? largo(ahora) / largo(antes) : 1;
    _zoomEn(centro(ahora), zoomScale * factor);
  });

  const soltar = e => {
    if (!dedos.delete(e.pointerId)) return;
    if (!dedos.size) wrap.classList.remove('grabbing');
    if (e.type !== 'pointerup' || !inicio || dedos.size) return;
    const p = pos(e);
    const dx = p.x - inicio.x, dy = p.y - inicio.y;
    const fueToque = Math.hypot(dx, dy) < 10;
    // Cambia de foto solo sin acercar de más y si ya no quedaba foto que mover hacia ese lado
    const mx = Math.max(0, (document.getElementById('zoom-img').offsetWidth * zoomScale - wrap.clientWidth) / 2);
    const alBorde = dx < 0 ? inicio.panX <= 1 - mx : inicio.panX >= mx - 1;
    inicio = null;
    if (zoomScale <= zoomBase() && alBorde && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) && fotosFicha.length > 1) {
      zoomNav(dx < 0 ? 1 : -1);
      if (!SIN_MOVIMIENTO) document.getElementById('zoom-img').animate?.([{ translate: `${dx < 0 ? 40 : -40}% 0`, opacity: .3 }, { translate: '0', opacity: 1 }], 200);
      return;
    }
    if (!fueToque) return;
    if (e.timeStamp - ultimoToque < 300) {
      _zoomEn(p, zoomScale > zoomBase() ? zoomBase() : 2.5);
      ultimoToque = 0;
    } else ultimoToque = e.timeStamp;
  };
  wrap.addEventListener('pointerup', soltar);
  wrap.addEventListener('pointercancel', soltar);

  // Keyboard ESC
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeZoom();
    if (e.key === 'ArrowRight') zoomNav(1);
    if (e.key === 'ArrowLeft')  zoomNav(-1);
  });
});

/* ── Cuenta (Firebase Auth) y Analytics ─────────────────── */
const EN_LOCAL = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
const FIREBASE = 'https://www.gstatic.com/firebasejs/13.5.1/';
// Google no deja iniciar sesión dentro de los navegadores de estas apps
const APP_INTERNA = /Instagram|FBAN|FBAV|FB_IAB|TikTok|musical_ly|BytedanceWebview/i;
const ERRORES = {
  'auth/invalid-credential':      'Correo o contraseña incorrectos.',
  'auth/wrong-password':          'Correo o contraseña incorrectos.',
  'auth/user-not-found':          'Correo o contraseña incorrectos.',
  'auth/email-already-in-use':    'Ese correo ya tiene una cuenta. Entra con tu contraseña.',
  'auth/weak-password':           'La contraseña debe tener al menos 6 caracteres.',
  'auth/missing-password':        'Escribe tu contraseña.',
  'auth/invalid-email':           'Revisa el correo.',
  'auth/too-many-requests':       'Demasiados intentos. Espera unos minutos.',
  'auth/network-request-failed':  'No hay conexión. Intenta de nuevo.',
  'auth/popup-blocked':           'El navegador bloqueó la ventana de Google. Toca de nuevo el botón.',
  'auth/popup-closed-by-user':    '',
  'auth/cancelled-popup-request': '',
  'auth/unauthorized-domain':     'El inicio de sesión no está habilitado en esta dirección.',
  'auth/operation-not-allowed':   'Ese método de inicio de sesión no está activado.',
};
const textoError = c => ERRORES[c] ?? 'No se pudo completar. Intenta de nuevo.';
console.assert(textoError('auth/popup-closed-by-user') === '' && textoError('x').startsWith('No se pudo'), 'errores de cuenta');

let usuario = null;
let firebase = null;          // funciones del SDK y la sesión, cuando ya cargó
let medir = () => {};         // evento de Analytics; no hace nada si no cargó. Nunca con datos personales

async function cargarFirebase(config) {
  const [app, auth] = await Promise.all([import(FIREBASE + 'firebase-app.js'), import(FIREBASE + 'firebase-auth.js')]);
  const instancia = app.initializeApp(config);
  const sesion = auth.getAuth(instancia);
  sesion.languageCode = 'es';
  auth.onAuthStateChanged(sesion, pintarUsuario);
  firebase = { ...auth, sesion };
  // Aparte: si un bloqueador corta Analytics, la cuenta y la tienda siguen igual
  if (config.measurementId) import(FIREBASE + 'firebase-analytics.js').then(async a => {
    if (!await a.isSupported()) return;
    const analytics = a.getAnalytics(instancia);
    medir = (evento, datos) => a.logEvent(analytics, evento, datos);
  }).catch(() => {});
}

function pintarUsuario(u) {
  usuario = u;
  const $ = id => document.getElementById(id);
  $('cuenta-fuera').hidden = !!u;
  $('cuenta-dentro').hidden = !u;
  $('cuenta-titulo').textContent = u ? 'Tu cuenta' : 'Iniciar sesión o crear cuenta';
  $('cuenta-nombre').textContent = u?.displayName || '';
  $('cuenta-email').textContent = u?.email || '';
  $('cuenta-msg').textContent = '';
  vincularCuenta(u).catch(() => {}).then(() => { if (location.hash === '#mis-pedidos') pintarMisPedidos(); });
}

function setupCuenta() {
  const $ = id => document.getElementById(id);
  const capa = $('cuenta'), form = $('cuenta-form'), msg = $('cuenta-msg'), paso2 = $('cuenta-paso2');
  const { correo, clave } = form.elements;
  const config = typeof AUTH_CONFIG === 'undefined' ? null : AUTH_CONFIG;
  let carga = null;
  const cargar = () => carga ||= cargarFirebase(config).catch(e => { carga = null; throw e; });
  if (config) cargar().catch(() => {});   // al abrir la página, para que Analytics cuente la visita
  $('cuenta-btn').hidden = !config && !EN_LOCAL;   // sin configuración no se publica un inicio de sesión roto

  // Con el SDK ya cargado, `accion` corre dentro del mismo toque (si no, el navegador bloquea la ventana de Google)
  const conAuth = async accion => {
    msg.textContent = '';
    if (!config) return msg.textContent = 'El inicio de sesión todavía no está activado';
    try {
      if (!firebase) await cargar();
      await accion(firebase);
    } catch (e) {
      msg.textContent = textoError(e.code);
    }
  };
  const correoValido = () => correo.checkValidity() || !(msg.textContent = 'Revisa el correo.');

  $('cuenta-btn').onclick = () => {
    msg.textContent = '';
    paso2.hidden = true;
    form.reset();
    $('cuenta-interno').hidden = !APP_INTERNA.test(navigator.userAgent);
    $('cuenta-pedidos').hidden = !API_PEDIDOS;
    capa.showModal();
    document.body.style.overflow = 'hidden';
  };
  capa.addEventListener('close', () => { clave.value = ''; document.body.style.overflow = ''; });
  capa.addEventListener('click', e => { if (e.target === capa || e.target.closest('.cuenta-menu a')) capa.close(); });
  $('cuenta-cerrar').onclick = () => capa.close();

  $('cuenta-google').onclick = () => {
    if (APP_INTERNA.test(navigator.userAgent)) return;   // el aviso ya está a la vista
    conAuth(async f => {
      const r = await f.signInWithPopup(f.sesion, new f.GoogleAuthProvider());
      medir(f.getAdditionalUserInfo(r)?.isNewUser ? 'sign_up' : 'login', { method: 'google' });
    });
  };
  form.onsubmit = e => {
    e.preventDefault();
    msg.textContent = '';
    if (!correoValido()) return;
    if (paso2.hidden) { paso2.hidden = false; clave.focus(); return; }
    conAuth(async f => {
      await f.signInWithEmailAndPassword(f.sesion, correo.value, clave.value);
      clave.value = '';
      medir('login', { method: 'password' });
    });
  };
  $('cuenta-crear').onclick = () => {
    if (correoValido()) conAuth(async f => {
      await f.createUserWithEmailAndPassword(f.sesion, correo.value, clave.value);
      clave.value = '';
      medir('sign_up', { method: 'password' });
    });
  };
  $('cuenta-olvide').onclick = () => {
    if (correoValido()) conAuth(async f => {
      // Mensaje neutro: no revela si el correo tiene cuenta
      await f.sendPasswordResetEmail(f.sesion, correo.value).catch(e => { if (e.code !== 'auth/user-not-found') throw e; });
      msg.textContent = 'Si ese correo tiene una cuenta, te enviamos un enlace para cambiar la contraseña.';
    });
  };
  $('cuenta-salir').onclick = () => conAuth(f => f.signOut(f.sesion));
}

/* ── Toast ──────────────────────────────────────────────── */
let toastTimer;
function showToast(msg) {
  let t = document.querySelector('.toast');
  if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
  t.innerHTML = '<svg class="ico" aria-hidden="true"><use href="#i-check"/></svg><span></span>';
  t.lastChild.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3500);
}
