/* ============================================================
   app.js — SPA "Para Ti, Mi Amor"
   Lógica completa: partículas, tema, CRUD, galería, API
   ============================================================ */

'use strict';

// ── Configuración Global ────────────────────────────────────
const CONFIG = {
  SCRIPT_URL_KEY: 'ptma_script_url',
  THEME_KEY:      'ptma_theme',
  HERO_KEY:       'ptma_hero',
  ICONS_MENSAJE:  ['💌', '🌸', '✨', '🌹', '💕', '🦋', '🌺', '💫'],
};

// Datos de demostración (se usan cuando no hay conexión con Google Sheets)
const DEMO_DATA = {
  mensajes: [
    { id: 1, seccion: 'mensaje', titulo: 'Porque eres mi luz', contenido: 'Cada mañana que abro los ojos, lo primero que pienso eres tú. Tu sonrisa ilumina los días más grises y convierte cada momento en algo especial.', fecha: '2024-02-14', orden: 1, activo: true },
    { id: 2, seccion: 'mensaje', titulo: 'Gracias por existir', contenido: 'Gracias por esas risas que nos dan dolor de barriga, por los abrazos que no quiero soltar, por hacer de lo ordinario algo extraordinario.', fecha: '2024-03-08', orden: 2, activo: true },
    { id: 3, seccion: 'mensaje', titulo: 'Mi lugar favorito', contenido: 'Mi lugar favorito en el mundo no es un lugar, es estar a tu lado. Contigo en cualquier rincón del universo ya es el paraíso.', fecha: '2024-06-21', orden: 3, activo: true },
  ],
  poemas: [
    { id: 4, seccion: 'poema', titulo: 'A tu manera', contenido: 'Hay palabras que no caben\nen ningún diccionario,\nlas que guardo solo para ti\ncuando el mundo está callado.\n\nEres el verso que no planeé,\nel poema que me escribió el alma.', fecha: '', orden: 1, activo: true },
    { id: 5, seccion: 'poema', titulo: 'Eternamente', contenido: 'Si el tiempo fuera un río\ny yo pudiera detenerlo,\nelegiría siempre este instante:\ntú, yo, y este silencio nuestro.', fecha: '', orden: 2, activo: true },
  ],
  galeria: [
    { id: 6, seccion: 'galeria', titulo: 'Nuestro primer viaje', imagen_url: 'https://picsum.photos/seed/amor1/400/400', fecha: '2023-08-15', orden: 1, activo: true },
    { id: 7, seccion: 'galeria', titulo: 'Una tarde perfecta', imagen_url: 'https://picsum.photos/seed/amor2/400/400', fecha: '2023-11-20', orden: 2, activo: true },
    { id: 8, seccion: 'galeria', titulo: 'Sonriendo juntos', imagen_url: 'https://picsum.photos/seed/amor3/400/400', fecha: '2024-01-05', orden: 3, activo: true },
    { id: 9, seccion: 'galeria', titulo: 'Momentos únicos', imagen_url: 'https://picsum.photos/seed/amor4/400/400', fecha: '2024-04-12', orden: 4, activo: true },
  ],
};

// Estado de la aplicación
const STATE = {
  scriptUrl:      '',
  connected:      false,
  currentEditId:  null,
  mensajes:       [],
  poemas:         [],
  galeria:        [],
};

// ────────────────────────────────────────────────────────────
// INICIALIZACIÓN
// ────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initParticles();
  initHero();
  initNav();
  loadScriptUrl();
  loadData();
  initEditor();
  initLightbox();
  initScrollReveal();
});

// ────────────────────────────────────────────────────────────
// MODO DÍA / NOCHE
// ────────────────────────────────────────────────────────────
function initTheme() {
  const saved = localStorage.getItem(CONFIG.THEME_KEY) || 'light';
  applyTheme(saved);

  document.getElementById('theme-toggle').addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(CONFIG.THEME_KEY, theme);
  document.getElementById('theme-icon').textContent = theme === 'dark' ? '☀️' : '🌙';
}

// ────────────────────────────────────────────────────────────
// PARTÍCULAS FLOTANTES (Canvas)
// ────────────────────────────────────────────────────────────
function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  const ctx    = canvas.getContext('2d');
  let particles = [];
  let raf;

  const SYMBOLS = ['♥', '✿', '❀', '✦', '❋', '♡', '❤', '✾'];

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createParticle() {
    return {
      x:     Math.random() * canvas.width,
      y:     canvas.height + 20,
      size:  8 + Math.random() * 16,
      speed: 0.4 + Math.random() * 0.8,
      drift: (Math.random() - 0.5) * 0.4,
      rot:   Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.03,
      opacity: 0.15 + Math.random() * 0.35,
      symbol: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
    };
  }

  function getColor() {
    return document.documentElement.getAttribute('data-theme') === 'dark'
      ? '#9B4A6B'
      : '#E8829A';
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Agregar nuevas partículas
    if (particles.length < 28 && Math.random() < 0.04) {
      particles.push(createParticle());
    }

    particles.forEach((p, i) => {
      p.y   -= p.speed;
      p.x   += p.drift;
      p.rot += p.rotSpeed;

      ctx.save();
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle   = getColor();
      ctx.font        = `${p.size}px serif`;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillText(p.symbol, 0, 0);
      ctx.restore();

      // Eliminar las que salgan de pantalla
      if (p.y < -40 || p.x < -40 || p.x > canvas.width + 40) {
        particles.splice(i, 1);
      }
    });

    raf = requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener('resize', resize);
  draw();
}

// ────────────────────────────────────────────────────────────
// HERO — PORTADA
// ────────────────────────────────────────────────────────────
function initHero() {
  const saved = JSON.parse(localStorage.getItem(CONFIG.HERO_KEY) || 'null');
  if (saved) {
    if (saved.titulo)      document.getElementById('hero-title-accent').textContent  = saved.titulo;
    if (saved.descripcion) document.getElementById('hero-description').innerHTML     = saved.descripcion;
  }
}

// ────────────────────────────────────────────────────────────
// NAVEGACIÓN — Smooth scroll activo
// ────────────────────────────────────────────────────────────
function initNav() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-links a');

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => obs.observe(s));
}

// ────────────────────────────────────────────────────────────
// SCROLL REVEAL
// ────────────────────────────────────────────────────────────
function initScrollReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('revealed');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal-ready').forEach(el => obs.observe(el));
}

function markRevealReady(container) {
  setTimeout(() => {
    container.querySelectorAll('.reveal-ready').forEach(el => {
      initScrollReveal();
    });
  }, 50);
}

// ────────────────────────────────────────────────────────────
// CARGAR URL DEL SCRIPT
// ────────────────────────────────────────────────────────────
function loadScriptUrl() {
  const saved = localStorage.getItem(CONFIG.SCRIPT_URL_KEY) || '';
  STATE.scriptUrl = saved;
  const input = document.getElementById('script-url-input');
  if (input) input.value = saved;
  updateConnectionStatus(false);
}

function updateConnectionStatus(connected, message) {
  STATE.connected = connected;
  const dot  = document.getElementById('connection-dot');
  const text = document.getElementById('connection-status');
  if (!dot || !text) return;

  if (connected) {
    dot.className  = 'status-dot connected';
    text.textContent = message || 'Conectado ✓';
  } else if (STATE.scriptUrl) {
    dot.className  = 'status-dot pending';
    text.textContent = 'URL guardada (sin verificar)';
  } else {
    dot.className  = 'status-dot disconnected';
    text.textContent = 'Sin configurar — usando datos demo';
  }
}

// ────────────────────────────────────────────────────────────
// API — Comunicación con Google Apps Script
// ────────────────────────────────────────────────────────────
async function apiGet(params = {}) {
  if (!STATE.scriptUrl) return null;
  const url = new URL(STATE.scriptUrl);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));

  try {
    const res  = await fetch(url.toString(), { method: 'GET' });
    const data = await res.json();
    return data;
  } catch (err) {
    console.warn('Error al conectar con el script:', err);
    return null;
  }
}

async function apiPost(payload) {
  if (!STATE.scriptUrl) {
    showToast('Configura primero la URL del Script ⚙️', 'info');
    return null;
  }
  try {
    const res  = await fetch(STATE.scriptUrl, {
      method:  'POST',
      headers: { 'Content-Type': 'text/plain' },
      body:    JSON.stringify(payload),
    });
    const data = await res.json();
    return data;
  } catch (err) {
    console.error('Error al enviar datos:', err);
    showToast('Error al conectar con Google Sheets ❌', 'error');
    return null;
  }
}

// ────────────────────────────────────────────────────────────
// CARGA DE DATOS
// ────────────────────────────────────────────────────────────
async function loadData() {
  let data = null;

  if (STATE.scriptUrl) {
    data = await apiGet({ action: 'getAll' });
    if (data && data.success) {
      updateConnectionStatus(true);
      STATE.mensajes = data.mensajes  || [];
      STATE.poemas   = data.poemas    || [];
      STATE.galeria  = data.galeria   || [];
    }
  }

  // Fallback: datos demo si no hay conexión
  if (!data || !data.success) {
    STATE.mensajes = DEMO_DATA.mensajes;
    STATE.poemas   = DEMO_DATA.poemas;
    STATE.galeria  = DEMO_DATA.galeria;
    if (STATE.scriptUrl) showToast('Usando datos de demo (sin conexión)', 'info');
  }

  renderMensajes();
  renderPoemas();
  renderGaleria();
  refreshEditorLists();
}

// ────────────────────────────────────────────────────────────
// RENDER — MENSAJES
// ────────────────────────────────────────────────────────────
function renderMensajes() {
  const container = document.getElementById('mensajes-container');
  container.setAttribute('aria-busy', 'false');

  const items = STATE.mensajes.filter(m => m.activo !== false && String(m.activo) !== 'FALSE');
  items.sort((a, b) => (Number(a.orden) || 0) - (Number(b.orden) || 0));

  if (!items.length) {
    container.innerHTML = `
      <div class="empty-state">
        <span class="empty-icon">💌</span>
        <p>Aún no hay mensajes. ¡Agrega el primero desde el editor!</p>
      </div>`;
    return;
  }

  container.innerHTML = items.map((m, i) => {
    const icon  = CONFIG.ICONS_MENSAJE[i % CONFIG.ICONS_MENSAJE.length];
    const fecha = m.fecha ? formatDate(m.fecha) : '';
    return `
      <article class="mensaje-card reveal-ready" role="listitem" data-id="${m.id}">
        <div class="card-actions">
          <button class="card-action-btn btn-edit"   onclick="openEditMensaje(${m.id})" aria-label="Editar mensaje" title="Editar">✏</button>
          <button class="card-action-btn btn-delete" onclick="deleteMensaje(${m.id})"  aria-label="Eliminar mensaje" title="Eliminar">✕</button>
        </div>
        <span class="card-icon" aria-hidden="true">${icon}</span>
        <h3 class="card-title">${escHtml(m.titulo || '')}</h3>
        <p class="card-text">${escHtml(m.contenido || '')}</p>
        ${fecha ? `<p class="card-fecha">📅 ${fecha}</p>` : ''}
      </article>`;
  }).join('');

  initScrollReveal();
}

// ────────────────────────────────────────────────────────────
// RENDER — POEMAS
// ────────────────────────────────────────────────────────────
function renderPoemas() {
  const container = document.getElementById('poemas-container');
  container.setAttribute('aria-busy', 'false');

  const items = STATE.poemas.filter(p => p.activo !== false && String(p.activo) !== 'FALSE');
  items.sort((a, b) => (Number(a.orden) || 0) - (Number(b.orden) || 0));

  if (!items.length) {
    container.innerHTML = `
      <div class="empty-state">
        <span class="empty-icon">📜</span>
        <p>Aún no hay poemas. ¡Escribe el primero desde el editor!</p>
      </div>`;
    return;
  }

  container.innerHTML = items.map(p => `
    <article class="poema-card reveal-ready" role="listitem" data-id="${p.id}">
      <div class="card-actions">
        <button class="card-action-btn btn-edit"   onclick="openEditPoema(${p.id})"  aria-label="Editar poema" title="Editar">✏</button>
        <button class="card-action-btn btn-delete" onclick="deletePoema(${p.id})"    aria-label="Eliminar poema" title="Eliminar">✕</button>
      </div>
      <h3 class="poema-titulo">${escHtml(p.titulo || '')}</h3>
      <p class="poema-texto">${escHtml(p.contenido || '')}</p>
    </article>`
  ).join('');

  initScrollReveal();
}

// ────────────────────────────────────────────────────────────
// RENDER — GALERÍA
// ────────────────────────────────────────────────────────────
function renderGaleria() {
  const container = document.getElementById('galeria-container');
  container.setAttribute('aria-busy', 'false');

  const items = STATE.galeria.filter(g => g.activo !== false && String(g.activo) !== 'FALSE');
  items.sort((a, b) => (Number(a.orden) || 0) - (Number(b.orden) || 0));

  if (!items.length) {
    container.innerHTML = `
      <div class="empty-state">
        <span class="empty-icon">📷</span>
        <p>La galería está vacía. ¡Agrega vuestras fotos desde el editor!</p>
      </div>`;
    return;
  }

  container.innerHTML = items.map(g => `
    <div class="galeria-item reveal-ready" role="listitem" data-id="${g.id}"
         onclick="openLightbox('${escAttr(g.imagen_url || '')}', '${escAttr(g.titulo || '')}', '${escAttr(g.fecha || '')}')">
      <div class="card-actions" onclick="event.stopPropagation()">
        <button class="card-action-btn btn-edit"   onclick="openEditGaleria(${g.id})"  aria-label="Editar foto" title="Editar">✏</button>
        <button class="card-action-btn btn-delete" onclick="deleteGaleria(${g.id})"    aria-label="Eliminar foto" title="Eliminar">✕</button>
      </div>
      <img
        src="${escAttr(g.imagen_url || 'https://picsum.photos/seed/' + g.id + '/400/400')}"
        alt="${escAttr(g.titulo || 'Recuerdo')}"
        loading="lazy"
        onerror="this.src='https://picsum.photos/seed/fallback${g.id}/400/400'"
      />
      <div class="galeria-overlay">
        <span class="galeria-caption">${escHtml(g.titulo || '')}</span>
        ${g.fecha ? `<span class="galeria-fecha-overlay">${formatDate(g.fecha)}</span>` : ''}
      </div>
    </div>`
  ).join('');

  initScrollReveal();
}

// ────────────────────────────────────────────────────────────
// LIGHTBOX
// ────────────────────────────────────────────────────────────
function initLightbox() {
  const box   = document.getElementById('lightbox');
  const close = document.getElementById('lightbox-close');

  close.addEventListener('click', closeLightbox);
  box.addEventListener('click', e => { if (e.target === box) closeLightbox(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });
}

function openLightbox(url, titulo, fecha) {
  const box = document.getElementById('lightbox');
  document.getElementById('lightbox-img').src = url;
  document.getElementById('lightbox-img').alt = titulo;
  document.getElementById('lightbox-caption').textContent =
    titulo + (fecha ? ' — ' + formatDate(fecha) : '');
  box.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
  document.getElementById('lightbox-img').src = '';
}

// ────────────────────────────────────────────────────────────
// EDITOR DE CONTENIDO
// ────────────────────────────────────────────────────────────
function initEditor() {
  // Abrir / cerrar panel
  document.getElementById('open-editor-btn').addEventListener('click', () => openEditor());
  document.getElementById('editor-close').addEventListener('click', () => closeEditor());

  // Tabs
  document.querySelectorAll('.editor-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.editor-tab').forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
      document.querySelectorAll('.editor-section').forEach(s => s.classList.remove('active'));
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      document.getElementById('section-' + tab.dataset.tab).classList.add('active');
    });
  });

  // ── Config ─────────────────────────────────────
  document.getElementById('btn-save-config').addEventListener('click', () => {
    const url = document.getElementById('script-url-input').value.trim();
    STATE.scriptUrl = url;
    localStorage.setItem(CONFIG.SCRIPT_URL_KEY, url);
    showToast('URL guardada ✓', 'success');
    updateConnectionStatus(false);
  });

  document.getElementById('btn-test-connection').addEventListener('click', async () => {
    const url = document.getElementById('script-url-input').value.trim();
    if (!url) { showToast('Ingresa primero la URL del script', 'info'); return; }
    STATE.scriptUrl = url;
    showToast('Probando conexión...', 'info');
    const data = await apiGet({ action: 'ping' });
    if (data && data.success) {
      updateConnectionStatus(true, 'Conectado ✓');
      showToast('¡Conexión exitosa! 🎉', 'success');
    } else {
      updateConnectionStatus(false);
      showToast('No se pudo conectar ❌', 'error');
    }
  });

  document.getElementById('btn-save-hero').addEventListener('click', () => {
    const titulo      = document.getElementById('hero-title-input').value.trim();
    const descripcion = document.getElementById('hero-desc-input').value.trim();
    if (titulo)      document.getElementById('hero-title-accent').textContent = titulo;
    if (descripcion) document.getElementById('hero-description').innerHTML    = descripcion;
    localStorage.setItem(CONFIG.HERO_KEY, JSON.stringify({ titulo, descripcion }));
    showToast('Portada actualizada ✓', 'success');
  });

  // Precargar valores del hero
  const savedHero = JSON.parse(localStorage.getItem(CONFIG.HERO_KEY) || 'null');
  if (savedHero) {
    if (savedHero.titulo)      document.getElementById('hero-title-input').value  = savedHero.titulo;
    if (savedHero.descripcion) document.getElementById('hero-desc-input').value   = savedHero.descripcion;
  }

  // ── Mensajes ────────────────────────────────────
  document.getElementById('btn-new-mensaje').addEventListener('click', () => newMensaje());
  document.getElementById('btn-save-mensaje').addEventListener('click', () => saveMensaje());
  document.getElementById('btn-delete-mensaje').addEventListener('click', () => {
    const id = document.getElementById('mensaje-id').value;
    if (id) deleteMensaje(Number(id));
  });
  document.getElementById('btn-cancel-mensaje').addEventListener('click', () => hideMensajeForm());

  // ── Poemas ──────────────────────────────────────
  document.getElementById('btn-new-poema').addEventListener('click', () => newPoema());
  document.getElementById('btn-save-poema').addEventListener('click', () => savePoema());
  document.getElementById('btn-delete-poema').addEventListener('click', () => {
    const id = document.getElementById('poema-id').value;
    if (id) deletePoema(Number(id));
  });
  document.getElementById('btn-cancel-poema').addEventListener('click', () => hidePoemaForm());

  // ── Galería ─────────────────────────────────────
  document.getElementById('btn-new-galeria').addEventListener('click', () => newGaleria());
  document.getElementById('btn-save-galeria').addEventListener('click', () => saveGaleria());
  document.getElementById('btn-delete-galeria').addEventListener('click', () => {
    const id = document.getElementById('galeria-id').value;
    if (id) deleteGaleria(Number(id));
  });
  document.getElementById('btn-cancel-galeria').addEventListener('click', () => hideGaleriaForm());
}

function openEditor() {
  document.getElementById('editor-panel').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeEditor() {
  document.getElementById('editor-panel').classList.remove('open');
  document.body.style.overflow = '';
}

// ── Listas del editor ─────────────────────────────────────
function refreshEditorLists() {
  refreshMensajesList();
  refreshPoemasList();
  refreshGaleriaList();
}

function refreshMensajesList() {
  const list = document.getElementById('mensajes-editor-list');
  if (!list) return;
  list.innerHTML = STATE.mensajes.map(m => `
    <div class="editor-list-item ${STATE.currentEditId === m.id ? 'selected' : ''}"
         onclick="openEditMensaje(${m.id})" role="button" tabindex="0">
      <div class="editor-list-item-text">
        <div class="editor-list-item-title">${escHtml(m.titulo || '(sin título)')}</div>
        <div class="editor-list-item-sub">Orden: ${m.orden || 1}</div>
      </div>
      <span class="editor-badge">${m.activo !== false && String(m.activo) !== 'FALSE' ? '✓' : 'Oculto'}</span>
    </div>`
  ).join('') || '<p style="color:var(--text-muted);font-size:0.85rem;">Sin mensajes aún.</p>';
}

function refreshPoemasList() {
  const list = document.getElementById('poemas-editor-list');
  if (!list) return;
  list.innerHTML = STATE.poemas.map(p => `
    <div class="editor-list-item ${STATE.currentEditId === p.id ? 'selected' : ''}"
         onclick="openEditPoema(${p.id})" role="button" tabindex="0">
      <div class="editor-list-item-text">
        <div class="editor-list-item-title">${escHtml(p.titulo || '(sin título)')}</div>
        <div class="editor-list-item-sub">Orden: ${p.orden || 1}</div>
      </div>
      <span class="editor-badge">${p.activo !== false && String(p.activo) !== 'FALSE' ? '✓' : 'Oculto'}</span>
    </div>`
  ).join('') || '<p style="color:var(--text-muted);font-size:0.85rem;">Sin poemas aún.</p>';
}

function refreshGaleriaList() {
  const list = document.getElementById('galeria-editor-list');
  if (!list) return;
  list.innerHTML = STATE.galeria.map(g => `
    <div class="editor-list-item ${STATE.currentEditId === g.id ? 'selected' : ''}"
         onclick="openEditGaleria(${g.id})" role="button" tabindex="0">
      <div class="editor-list-item-text">
        <div class="editor-list-item-title">${escHtml(g.titulo || '(sin título)')}</div>
        <div class="editor-list-item-sub">${g.fecha ? formatDate(g.fecha) : 'Sin fecha'}</div>
      </div>
      <span class="editor-badge">${g.activo !== false && String(g.activo) !== 'FALSE' ? '✓' : 'Oculto'}</span>
    </div>`
  ).join('') || '<p style="color:var(--text-muted);font-size:0.85rem;">Sin fotos aún.</p>';
}

// ────────────────────────────────────────────────────────────
// CRUD — MENSAJES
// ────────────────────────────────────────────────────────────
function newMensaje() {
  STATE.currentEditId = null;
  document.getElementById('mensaje-id').value               = '';
  document.getElementById('mensaje-titulo').value           = '';
  document.getElementById('mensaje-contenido').value        = '';
  document.getElementById('mensaje-orden').value            = STATE.mensajes.length + 1;
  document.getElementById('mensaje-activo-toggle').checked  = true;
  showMensajeForm();
}

function openEditMensaje(id) {
  const m = STATE.mensajes.find(x => x.id === id);
  if (!m) return;
  STATE.currentEditId = id;
  document.getElementById('mensaje-id').value               = m.id;
  document.getElementById('mensaje-titulo').value           = m.titulo    || '';
  document.getElementById('mensaje-contenido').value        = m.contenido || '';
  document.getElementById('mensaje-orden').value            = m.orden     || 1;
  document.getElementById('mensaje-activo-toggle').checked  = m.activo !== false && String(m.activo) !== 'FALSE';
  showMensajeForm();
  openEditor();
  // Activar pestaña mensajes
  document.querySelector('[data-tab="mensajes"]').click();
  refreshMensajesList();
}

function showMensajeForm()  { document.getElementById('mensaje-form').style.display = 'flex'; }
function hideMensajeForm()  {
  document.getElementById('mensaje-form').style.display = 'none';
  STATE.currentEditId = null;
  refreshMensajesList();
}

async function saveMensaje() {
  const id       = document.getElementById('mensaje-id').value;
  const titulo   = document.getElementById('mensaje-titulo').value.trim();
  const contenido= document.getElementById('mensaje-contenido').value.trim();
  const orden    = Number(document.getElementById('mensaje-orden').value) || 1;
  const activo   = document.getElementById('mensaje-activo-toggle').checked;

  if (!titulo || !contenido) { showToast('Completa título y contenido ✍️', 'info'); return; }

  const item = { seccion: 'mensaje', titulo, contenido, orden, activo };

  if (id) {
    // UPDATE
    item.id = Number(id);
    const idx = STATE.mensajes.findIndex(m => m.id === item.id);
    if (idx !== -1) STATE.mensajes[idx] = { ...STATE.mensajes[idx], ...item };
    await apiPost({ action: 'update', data: item });
    showToast('Mensaje actualizado ✓', 'success');
  } else {
    // CREATE
    item.id = Date.now();
    item.fecha = new Date().toISOString().slice(0,10);
    STATE.mensajes.push(item);
    await apiPost({ action: 'create', data: item });
    showToast('Mensaje creado 💌', 'success');
  }

  renderMensajes();
  refreshMensajesList();
  hideMensajeForm();
}

async function deleteMensaje(id) {
  if (!confirm('¿Eliminar este mensaje?')) return;
  STATE.mensajes = STATE.mensajes.filter(m => m.id !== id);
  await apiPost({ action: 'delete', data: { id } });
  renderMensajes();
  refreshMensajesList();
  hideMensajeForm();
  showToast('Mensaje eliminado', 'info');
}

// ────────────────────────────────────────────────────────────
// CRUD — POEMAS
// ────────────────────────────────────────────────────────────
function newPoema() {
  STATE.currentEditId = null;
  document.getElementById('poema-id').value               = '';
  document.getElementById('poema-titulo').value           = '';
  document.getElementById('poema-contenido').value        = '';
  document.getElementById('poema-orden').value            = STATE.poemas.length + 1;
  document.getElementById('poema-activo-toggle').checked  = true;
  showPoemaForm();
}

function openEditPoema(id) {
  const p = STATE.poemas.find(x => x.id === id);
  if (!p) return;
  STATE.currentEditId = id;
  document.getElementById('poema-id').value               = p.id;
  document.getElementById('poema-titulo').value           = p.titulo    || '';
  document.getElementById('poema-contenido').value        = p.contenido || '';
  document.getElementById('poema-orden').value            = p.orden     || 1;
  document.getElementById('poema-activo-toggle').checked  = p.activo !== false && String(p.activo) !== 'FALSE';
  showPoemaForm();
  openEditor();
  document.querySelector('[data-tab="poemas"]').click();
  refreshPoemasList();
}

function showPoemaForm()  { document.getElementById('poema-form').style.display = 'flex'; }
function hidePoemaForm()  {
  document.getElementById('poema-form').style.display = 'none';
  STATE.currentEditId = null;
  refreshPoemasList();
}

async function savePoema() {
  const id       = document.getElementById('poema-id').value;
  const titulo   = document.getElementById('poema-titulo').value.trim();
  const contenido= document.getElementById('poema-contenido').value.trim();
  const orden    = Number(document.getElementById('poema-orden').value) || 1;
  const activo   = document.getElementById('poema-activo-toggle').checked;

  if (!titulo || !contenido) { showToast('Completa título y versos ✍️', 'info'); return; }

  const item = { seccion: 'poema', titulo, contenido, orden, activo };

  if (id) {
    item.id = Number(id);
    const idx = STATE.poemas.findIndex(p => p.id === item.id);
    if (idx !== -1) STATE.poemas[idx] = { ...STATE.poemas[idx], ...item };
    await apiPost({ action: 'update', data: item });
    showToast('Poema actualizado ✓', 'success');
  } else {
    item.id = Date.now();
    STATE.poemas.push(item);
    await apiPost({ action: 'create', data: item });
    showToast('Poema creado 📜', 'success');
  }

  renderPoemas();
  refreshPoemasList();
  hidePoemaForm();
}

async function deletePoema(id) {
  if (!confirm('¿Eliminar este poema?')) return;
  STATE.poemas = STATE.poemas.filter(p => p.id !== id);
  await apiPost({ action: 'delete', data: { id } });
  renderPoemas();
  refreshPoemasList();
  hidePoemaForm();
  showToast('Poema eliminado', 'info');
}

// ────────────────────────────────────────────────────────────
// CRUD — GALERÍA
// ────────────────────────────────────────────────────────────
function newGaleria() {
  STATE.currentEditId = null;
  document.getElementById('galeria-id').value               = '';
  document.getElementById('galeria-titulo').value           = '';
  document.getElementById('galeria-imagen-url').value       = '';
  document.getElementById('galeria-fecha').value            = '';
  document.getElementById('galeria-orden').value            = STATE.galeria.length + 1;
  document.getElementById('galeria-activo-toggle').checked  = true;
  showGaleriaForm();
}

function openEditGaleria(id) {
  const g = STATE.galeria.find(x => x.id === id);
  if (!g) return;
  STATE.currentEditId = id;
  document.getElementById('galeria-id').value               = g.id;
  document.getElementById('galeria-titulo').value           = g.titulo     || '';
  document.getElementById('galeria-imagen-url').value       = g.imagen_url || '';
  document.getElementById('galeria-fecha').value            = g.fecha      || '';
  document.getElementById('galeria-orden').value            = g.orden      || 1;
  document.getElementById('galeria-activo-toggle').checked  = g.activo !== false && String(g.activo) !== 'FALSE';
  showGaleriaForm();
  openEditor();
  document.querySelector('[data-tab="galeria"]').click();
  refreshGaleriaList();
}

function showGaleriaForm()  { document.getElementById('galeria-form').style.display = 'flex'; }
function hideGaleriaForm()  {
  document.getElementById('galeria-form').style.display = 'none';
  STATE.currentEditId = null;
  refreshGaleriaList();
}

async function saveGaleria() {
  const id        = document.getElementById('galeria-id').value;
  const titulo    = document.getElementById('galeria-titulo').value.trim();
  const imagenUrl = document.getElementById('galeria-imagen-url').value.trim();
  const fecha     = document.getElementById('galeria-fecha').value;
  const orden     = Number(document.getElementById('galeria-orden').value) || 1;
  const activo    = document.getElementById('galeria-activo-toggle').checked;

  if (!titulo) { showToast('Ingresa un título para la foto 📷', 'info'); return; }

  const item = { seccion: 'galeria', titulo, imagen_url: imagenUrl, fecha, orden, activo };

  if (id) {
    item.id = Number(id);
    const idx = STATE.galeria.findIndex(g => g.id === item.id);
    if (idx !== -1) STATE.galeria[idx] = { ...STATE.galeria[idx], ...item };
    await apiPost({ action: 'update', data: item });
    showToast('Foto actualizada ✓', 'success');
  } else {
    item.id = Date.now();
    STATE.galeria.push(item);
    await apiPost({ action: 'create', data: item });
    showToast('Foto agregada 🖼', 'success');
  }

  renderGaleria();
  refreshGaleriaList();
  hideGaleriaForm();
}

async function deleteGaleria(id) {
  if (!confirm('¿Eliminar esta foto de la galería?')) return;
  STATE.galeria = STATE.galeria.filter(g => g.id !== id);
  await apiPost({ action: 'delete', data: { id } });
  renderGaleria();
  refreshGaleriaList();
  hideGaleriaForm();
  showToast('Foto eliminada', 'info');
}

// ────────────────────────────────────────────────────────────
// TOASTS
// ────────────────────────────────────────────────────────────
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  const toast     = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('out');
    setTimeout(() => toast.remove(), 380);
  }, 3200);
}

// ────────────────────────────────────────────────────────────
// UTILIDADES
// ────────────────────────────────────────────────────────────
function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escAttr(str) {
  return String(str).replace(/'/g, "\\'").replace(/"/g, '&quot;');
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  try {
    const d = new Date(dateStr + (dateStr.length === 10 ? 'T12:00:00' : ''));
    return d.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
  } catch { return dateStr; }
}

// ── Exponer funciones globales necesarias para handlers inline ──
window.openLightbox      = openLightbox;
window.openEditMensaje   = openEditMensaje;
window.deleteMensaje     = deleteMensaje;
window.openEditPoema     = openEditPoema;
window.deletePoema       = deletePoema;
window.openEditGaleria   = openEditGaleria;
window.deleteGaleria     = deleteGaleria;
