/* ═══════════════════════════════════════════════════════════
   GANTAL STORE — app.js (static, Cloudflare Pages)
   Precios desde BD Supabase · Fotos ordenadas por mejor pose
═══════════════════════════════════════════════════════════ */

/* ── State ─────────────────────────────────────────────── */
let currentCategory = null;
// Un carrito guardado puede traer precios viejos: se rehace con el catálogo actual
let cart            = JSON.parse(localStorage.getItem('gantal_cart') || '[]').flatMap(i => {
  const p = PRODUCTS.find(p => p.id === i.id);
  return p ? [{ ...i, name: p.name, image: p.images[0], price: p.priceBySize[i.size] }] : [];
});
let selectedProduct = null;
let selectedSize    = null;

/* ── Boot ──────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  setupNavbar();
  document.getElementById('cart-btn').addEventListener('click', openCart);
  document.getElementById('hamburger').addEventListener('click', () =>
    document.getElementById('mobile-menu').classList.toggle('open'));
  updateCounts();
  renderProducts(PRODUCTS);
  renderCart();
  revelar('.feature');
});

/* ── Navbar scroll ──────────────────────────────────────── */
function setupNavbar() {
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () =>
    nav.classList.toggle('scrolled', window.scrollY > 60), { passive: true });
}
function closeMobileMenu() {
  document.getElementById('mobile-menu').classList.remove('open');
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
// Solo se oculta lo que el observador va a mostrar: sin él, todo queda visible
const vigia = !SIN_MOVIMIENTO && 'IntersectionObserver' in window && new IntersectionObserver(entries => {
  entries.filter(e => e.isIntersecting).forEach(({ target }, i) => {
    vigia.unobserve(target);
    target.style.animationDelay = `${Math.min(i, 8) * 0.07}s`;
    target.classList.replace('espera', 'entra');
  });
}, { rootMargin: '0px 0px -6% 0px' });
function revelar(selector) {
  if (!vigia) return;
  document.querySelectorAll(selector).forEach(el => { el.classList.add('espera'); vigia.observe(el); });
}

/* ── Filter ─────────────────────────────────────────────── */
function filterCategory(cat) {
  currentCategory = cat;
  document.querySelectorAll('.tab').forEach(t =>
    t.classList.toggle('active', t.dataset.cat === (cat || 'all')));
  document.querySelectorAll('.nav-link').forEach(l =>
    l.classList.toggle('active', l.dataset.cat === (cat || 'all')));

  const info = {
    null:               ['Toda la Colección',   'Elige tu camisa perfecta'],
    'camisas-sport':    ['Camisas Sport',        'Busa Pima — Desde S/ 48'],
    'camisas-lino':     ['Camisas de Lino',      'Lino Premium — Desde S/ 65'],
    'camisas-labradas': ['Camisas a Rayas',      'Labradas a rayas y 2 mil rayas — Desde S/ 50'],
    'camisas-rombo':    ['Labradas Micro Rombo', 'Textura de rombo, sin rayas — Precio a consultar'],
    'camisas-cuadros':  ['Camisas a Cuadros',    'Precio a consultar'],
    'camisas-franela':  ['Franela a Cuadros',    'Precio a consultar'],
    'camisas-jean':     ['Camisas Jean',         'Precio a consultar'],
  };
  const [title, sub] = info[cat] || info[null];
  document.getElementById('catalog-title').textContent    = title;
  document.getElementById('catalog-subtitle').textContent = sub;
  const grid = document.getElementById('product-grid');
  grid.classList.add('saliendo');
  clearTimeout(filterTimer);
  filterTimer = setTimeout(() => {
    grid.classList.remove('saliendo');
    renderProducts(cat ? PRODUCTS.filter(p => p.category === cat) : PRODUCTS);
  }, SIN_MOVIMIENTO ? 0 : 180);
}

function showAll()          { filterCategory(null); }
function scrollToProducts() { document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' }); }

/* ── Category label ─────────────────────────────────────── */
function catLabel(cat) {
  return {
    'camisas-sport':    'Sport · Busa Pima',
    'camisas-lino':     'Lino Premium',
    'camisas-labradas': 'A Rayas',
    'camisas-rombo':    'Labrada Micro Rombo',
    'camisas-cuadros':  'Cuadros',
    'camisas-franela':  'Franela a Cuadros',
    'camisas-jean':     'Jean',
  }[cat] || cat;
}

/* ── Base price (S/M/L) for display ─────────────────────── */
function desde(p) { return (p.priceBySize.S == null ? '' : 'Desde ') + precioTexto(p.priceBySize.S); }

/* ── Encode image path (handle spaces) ─────────────────── */
function enc(path) {
  return path.split('/').map((s, i) => i === 0 ? s : encodeURIComponent(s)).join('/');
}

/* ── Render grid ────────────────────────────────────────── */
function renderProducts(products) {
  const grid = document.getElementById('product-grid');
  if (!products.length) {
    grid.innerHTML = '<div class="loading-state"><p style="color:var(--muted)">No hay productos.</p></div>';
    return;
  }
  // Filter out tabla-medidas from card display (it's only for the modal)
  grid.innerHTML = products.map(p => {
    const img1 = enc(p.images[0]);
    const img2 = enc(p.images[1] === TABLA ? p.images[0] : p.images[1]);
    return `
    <article class="product-card" onclick="openModal('${p.id}')">
      <div class="card-img-wrap">
        <img class="card-img"   src="${img1}" alt="${p.name}" loading="lazy" />
        <img class="card-img-2" src="${img2}" alt="${p.name} — vista 2" loading="lazy" />
        <div class="card-overlay">
          <button class="card-add-btn" onclick="event.stopPropagation();openModal('${p.id}')">Agregar al carrito</button>
        </div>
      </div>
      <div class="card-info">
        <p class="card-cat-badge">${catLabel(p.category)}</p>
        <p class="card-name">${p.name}</p>
        <div class="card-meta">
          <span class="card-price">${desde(p)}</span>
          <span class="card-sizes">S · M · L · XL · XXL</span>
        </div>
        <button class="card-add-mobile" onclick="event.stopPropagation();openModal('${p.id}')">Agregar al carrito</button>
      </div>
    </article>`;
  }).join('');
  revelar('.product-card');
}

/* ── Modal ──────────────────────────────────────────────── */
function openModal(id) {
  selectedProduct = PRODUCTS.find(p => p.id === id);
  if (!selectedProduct) return;
  selectedSize = null;

  const mainImg = document.getElementById('modal-img');
  mainImg.src = enc(selectedProduct.images[0]);
  mainImg.alt = selectedProduct.name;
  document.getElementById('modal-cat').textContent   = catLabel(selectedProduct.category);
  document.getElementById('modal-name').textContent  = selectedProduct.name;
  document.getElementById('modal-price').textContent = desde(selectedProduct);
  // Separar descripción de "Corte: Slim Fit" para mostrarlo destacado
  const rawDesc = selectedProduct.description;
  const corteMatch = rawDesc.match(/Corte:\s*(Slim Fit)/i);
  const descSinCorte = rawDesc.replace(/\s*Corte:\s*Slim Fit/i, '').trim();

  const descEl = document.getElementById('modal-desc');
  if (corteMatch) {
    descEl.innerHTML = `${descSinCorte}<span class="modal-corte-badge">Corte: Slim Fit</span>`;
  } else {
    descEl.textContent = rawDesc;
  }

  // Thumbnails
  const thumbsEl = document.getElementById('modal-thumbs');
  thumbsEl.innerHTML = selectedProduct.images.map((img, i) => `
    <div class="modal-thumb ${i===0?'active':''}" data-idx="${i}" onclick="switchModalImg(${i},'${id}')" title="Foto ${i+1}">
      <img src="${enc(img)}" alt="foto ${i+1}" loading="lazy" />
    </div>`).join('');
  thumbsEl.style.display = selectedProduct.images.length > 1 ? 'flex' : 'none';

  // Reset size
  document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('selected'));
  const btn = document.getElementById('btn-add-cart');
  btn.disabled    = true;
  btn.textContent = 'Selecciona una talla';

  document.getElementById('modal-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function switchModalImg(idx, productId) {
  const p = PRODUCTS.find(p => p.id === productId);
  if (!p) return;
  const img = document.getElementById('modal-img');
  img.src = enc(p.images[idx]);
  if (!SIN_MOVIMIENTO) img.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 280, easing: 'ease-out' });
  document.querySelectorAll('.modal-thumb').forEach((t, i) =>
    t.classList.toggle('active', i === idx));
  zoomImgIndex = idx; // keep zoom in sync
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

/* ── Size selection ─────────────────────────────────────── */
function selectSize(size) {
  if (!selectedProduct) return;
  selectedSize = size;

  document.querySelectorAll('.size-btn').forEach(b =>
    b.classList.toggle('selected', b.textContent === size));

  const price = precioTexto(selectedProduct.priceBySize[size]);
  document.getElementById('modal-price').textContent = price;

  const btn = document.getElementById('btn-add-cart');
  btn.disabled    = false;
  btn.textContent = `Agregar — Talla ${size} · ${price}`;
}

/* ── Add to cart ────────────────────────────────────────── */
function addToCart() {
  if (!selectedProduct || !selectedSize) return;
  const price    = selectedProduct.priceBySize[selectedSize];
  const existing = cart.find(i => i.id === selectedProduct.id && i.size === selectedSize);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({
      id:    selectedProduct.id,
      name:  selectedProduct.name,
      price: price,
      size:  selectedSize,
      image: selectedProduct.images[0],
      qty:   1,
    });
  }
  saveCart(); renderCart(); closeModal();
  showToast(`${selectedProduct.name} (Talla ${selectedSize} · ${precioTexto(price)}) agregado`);
  const badge = document.getElementById('cart-count');
  badge.classList.add('bump');
  setTimeout(() => badge.classList.remove('bump'), 300);
}

function removeFromCart(id, size) {
  cart = cart.filter(i => !(i.id === id && i.size === size));
  saveCart(); renderCart();
}

function saveCart() { localStorage.setItem('gantal_cart', JSON.stringify(cart)); }

/* ── Render cart ────────────────────────────────────────── */
function renderCart() {
  const count  = cart.reduce((a, i) => a + i.qty, 0);
  document.getElementById('cart-count').textContent = count;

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
      </div>`;
    footerEl.style.display = 'none';
    return;
  }

  itemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img class="cart-item-img" src="${enc(item.image)}" alt="${item.name}" loading="lazy" />
      <div class="cart-item-info">
        <p class="cart-item-name">${item.name}</p>
        <p class="cart-item-size">Talla: ${item.size} · Cant: ${item.qty}</p>
        <p class="cart-item-price">${precioTexto(item.price, item.qty)}</p>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart('${item.id}','${item.size}')" title="Eliminar" aria-label="Eliminar"><svg class="ico" aria-hidden="true"><use href="#i-x"/></svg></button>
    </div>`).join('');

  document.getElementById('cart-total-price').textContent = totalTexto(cart);
  footerEl.style.display = 'flex';
}

/* ── Cart open/close ─────────────────────────────────────── */
function openCart() {
  setPaso('carrito');
  document.getElementById('cart-drawer').classList.add('open');
  document.getElementById('cart-backdrop').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeCart() {
  document.getElementById('cart-drawer').classList.remove('open');
  document.getElementById('cart-backdrop').classList.remove('open');
  document.body.style.overflow = '';
}

/* ── Pedido: carrito, datos y WhatsApp ─────────────────── */
const waUrl = texto => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(texto)}`;

function enviarContacto(e) {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(e.target));
  const lineas = [`¡Hola, Gantal Store! Soy ${f.nombre.trim()}.`, f.mensaje.trim()];
  if (f.telefono.trim()) lineas.push(`Teléfono: ${f.telefono.trim()}`);
  if (f.correo.trim()) lineas.push(`Correo: ${f.correo.trim()}`);
  window.open(waUrl(lineas.join('\n')), '_blank');
}

function setPaso(paso) { document.getElementById('cart-drawer').dataset.paso = paso; }

function startCheckout() {
  if (!cart.length) return;
  document.getElementById('order-error').textContent = '';
  setPaso('datos');
  document.getElementById('order-form').elements.nombre.focus();
}

function chatWhatsApp() {
  const lineas = cart.map(i => `• ${i.name} (talla ${i.size})`).join('\n');
  window.open(waUrl(`¡Hola, Gantal Store! Tengo una consulta sobre:\n${lineas}`), '_blank');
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
  let msg = `*${pedido ? `Pedido ${pedido.numero}` : 'Nuevo pedido'} · Gantal Store*\n`;
  msg += `Hola, soy *${datos.nombre}* y quiero:\n\n`;
  items.forEach(i => { msg += `- ${i.name} · Talla ${i.size} · x${i.qty} · ${precioTexto(i.price, i.qty)}\n`; });
  msg += `\n*Total: ${totalTexto(items, pedido?.total)}*\n`;
  if (pedido) {
    msg += `\nFotos y estado del pedido:\n${pedido.enlace}`;
  } else {
    msg += `Entrega: ${datos.direccion}, ${datos.distrito}${datos.referencia ? ` (${datos.referencia})` : ''}\nCelular: ${datos.celular}`;
  }
  return msg;
}

async function registrarPedido(datos, items) {
  const cuerpo = new FormData();
  cuerpo.set('datos', JSON.stringify({ ...datos, items: items.map(({ id, size, qty }) => ({ id, size, qty })) }));
  const imagen = await orderImage(items).catch(() => null); // sin imagen el pedido igual vale
  if (imagen) cuerpo.set('imagen', imagen, 'pedido.jpg');
  const res  = await fetch('/api/pedidos', { method: 'POST', body: cuerpo, signal: AbortSignal.timeout(20000) });
  const json = await res.json();
  return res.ok || json.campo ? json : null;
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
  document.getElementById('done-wa').href = url;
  const ver = document.getElementById('done-link');
  ver.hidden = !pedido;
  if (pedido) {
    ver.href = pedido.enlace;
    cart = []; saveCart(); renderCart();
  }
  setPaso('listo');
  // Misma pestaña: tras una espera, Safari bloquearía una ventana nueva
  location.href = url;
}

/* ── Size guide modal ───────────────────────────────────── */
function openSizeGuide()  { document.getElementById('sg-overlay').classList.add('open'); }
function closeSizeGuide() { document.getElementById('sg-overlay').classList.remove('open'); }

/* ── ZOOM LIGHTBOX ──────────────────────────────────────── */
let zoomScale    = 1;
let zoomPanX     = 0;
let zoomPanY     = 0;
let zoomImgIndex = 0;

function openZoom() {
  if (!selectedProduct) return;
  zoomImgIndex = parseInt(
    document.querySelector('.modal-thumb.active')?.dataset?.idx ?? '0'
  );
  _zoomLoad(selectedProduct.images[zoomImgIndex]);
  zoomScale = 1; zoomPanX = 0; zoomPanY = 0;
  _zoomApply();
  document.getElementById('zoom-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeZoom() {
  document.getElementById('zoom-overlay').classList.remove('open');
  zoomScale = 1; zoomPanX = 0; zoomPanY = 0;
  _zoomApply();
}

function zoomNav(dir) {
  if (!selectedProduct) return;
  zoomImgIndex = (zoomImgIndex + dir + selectedProduct.images.length) % selectedProduct.images.length;
  _zoomLoad(selectedProduct.images[zoomImgIndex]);
  zoomScale = 1; zoomPanX = 0; zoomPanY = 0;
  _zoomApply();
}

function _zoomLoad(src) {
  document.getElementById('zoom-img').src = enc(src);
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

/* Pellizco o rueda: acercar. Arrastrar: mover. Doble toque: acercar o volver.
   El zoom se queda donde se dejó hasta cerrar o cambiar de foto. */
document.addEventListener('DOMContentLoaded', () => {
  const wrap = document.getElementById('zoom-img-wrap');
  if (!wrap) return;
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
    inicio = dedos.size === 1 ? pos(e) : null;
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
    const fueToque = Math.hypot(p.x - inicio.x, p.y - inicio.y) < 10;
    inicio = null;
    if (!fueToque) return;
    if (e.timeStamp - ultimoToque < 300) {
      _zoomEn(p, zoomScale > 1 ? 1 : 2.5);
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
