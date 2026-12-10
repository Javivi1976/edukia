/* EDUKIA · arranque, navegación y eventos */
(function (global) {
  const D = global.EK_DATOS;
  const I = global.EK_ICON;
  const EK = global.EK;
  const U = EK.util;
  const V = EK.vistas;
  const H = EK.herramientas;

  const MENU = [
    { id: 'inicio', texto: 'Inicio', icono: 'inicio', href: '#/inicio' },
    { id: 'biblioteca', texto: 'Biblioteca', icono: 'biblioteca', href: '#/biblioteca' },
    { id: 'practicar', texto: 'Practicar', icono: 'practicar', href: '#/practicar' },
    { id: 'examenes', texto: 'Exámenes', icono: 'examen', href: '#/examenes', badge: D.examenes.proximos.length },
    { id: 'progreso', texto: 'Progreso', icono: 'progreso', href: '#/progreso' }
  ];
  const SECCION = { inicio: 'inicio', biblioteca: 'biblioteca', asignatura: 'biblioteca', tema: 'biblioteca', practicar: 'practicar', examenes: 'examenes', examen: 'examenes', progreso: 'progreso' };

  /* ---------- Estructura fija ---------- */
  function estructura() {
    const a = D.alumno;
    document.getElementById('app').innerHTML =
      '<div class="app">' +
        '<aside class="sidebar" aria-label="Menú principal">' +
          '<a class="brand" href="#/inicio" aria-label="EDUKIA, inicio">' + U.logo() + '<span class="brand-name">edu<span>kia</span></span></a>' +
          '<span class="eyebrow nav-label">Aprender</span>' +
          '<nav id="nav-lateral">' + MENU.map(m => '<a class="nav-item" data-seccion="' + m.id + '" href="' + m.href + '">' + I(m.icono) + m.texto + (m.badge ? '<span class="badge">' + m.badge + '</span>' : '') + '</a>').join('') + '</nav>' +
          '<div class="sidebar-card"><span class="eyebrow">Nivel ' + a.nivel + '</span><strong>' + (a.xpSiguiente - a.xpNivel) + ' XP para el nivel ' + (a.nivel + 1) + '</strong>' + U.barra(Math.round(a.xpNivel / a.xpSiguiente * 100), 'var(--sun)') + '</div>' +
        '</aside>' +
        '<div class="main">' +
          '<header class="topbar" id="topbar">' +
            '<a class="topbar-brand" href="#/inicio" aria-label="EDUKIA, inicio">' + U.logo() + '<span class="brand-name">edu<span>kia</span></span></a>' +
            '<label class="search">' + I('buscar', 'icon-sm') + '<input id="buscador" type="search" placeholder="Busca temas, fórmulas o ejercicios" aria-label="Buscar"><kbd>/</kbd></label>' +
            '<div class="topbar-actions">' +
              '<span class="pill-stat flame" title="Racha">' + I('llama', 'icon-sm') + a.racha + '</span>' +
              '<span class="pill-stat xp" title="XP de hoy">' + I('rayo', 'icon-sm') + a.xpHoy + ' XP</span>' +
              '<button class="icon-btn hide-sm" data-accion="aviso" data-valor="Tienes 2 avisos: control de fracciones el 16 de diciembre y un nuevo reto semanal." aria-label="Notificaciones">' + I('campana', 'icon-sm') + '<span class="dot"></span></button>' +
              '<button class="avatar" data-accion="aviso" data-valor="' + U.esc(a.nombre + ' ' + a.apellidos + ' · ' + a.grupo + ' · ' + a.centro) + '" aria-label="Mi perfil">' + a.iniciales + '</button>' +
            '</div>' +
          '</header>' +
          '<main class="view" id="vista" tabindex="-1"></main>' +
        '</div>' +
      '</div>' +
      '<nav class="bottomnav" id="nav-inferior" aria-label="Navegación">' + MENU.map(m => '<a data-seccion="' + m.id + '" href="' + m.href + '">' + I(m.icono) + m.texto + '</a>').join('') + '</nav>' +
      '<div class="toast" id="toast" role="status" aria-live="polite"></div>';
  }

  EK.pintar = function (html) {
    const v = document.getElementById('vista');
    v.innerHTML = html;
    if (EK._animar) { v.style.animation = 'none'; void v.offsetWidth; v.style.animation = ''; EK._animar = false; }
    else v.style.animation = 'none';
  };

  function aviso(texto) {
    const t = document.getElementById('toast');
    t.innerHTML = I('bombilla', 'icon-sm') + '<span>' + U.esc(texto) + '</span>';
    t.classList.add('is-on');
    clearTimeout(aviso._t);
    aviso._t = setTimeout(() => t.classList.remove('is-on'), 3200);
  }

  /* ---------- Rutas ---------- */
  function ruta() {
    const partes = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    const [r, a, b] = partes;
    H.salir();
    EK._animar = true;
    switch (r) {
      case undefined: case 'inicio': EK.pintar(V.inicio()); break;
      case 'biblioteca': EK.pintar(V.biblioteca()); break;
      case 'asignatura': EK.pintar(V.asignatura(a)); break;
      case 'tema': EK.pintar(V.tema(a)); break;
      case 'practicar':
        if (a === 'test') H.test(b);
        else if (a === 'entrenador') H.entrenador(b);
        else if (a === 'flashcards') H.flashcards(b);
        else EK.pintar(V.practicar());
        break;
      case 'examenes': EK.pintar(V.examenes()); break;
      case 'examen': H.examen(a); break;
      case 'progreso': EK.pintar(V.progreso()); break;
      default: location.hash = '#/inicio'; return;
    }
    const sec = SECCION[r] || 'inicio';
    document.querySelectorAll('[data-seccion]').forEach(el => {
      const on = el.dataset.seccion === sec;
      el.classList.toggle('is-active', on);
      if (on) el.setAttribute('aria-current', 'page'); else el.removeAttribute('aria-current');
    });
    const titulos = { inicio: 'Inicio', biblioteca: 'Biblioteca', practicar: 'Practicar', examenes: 'Exámenes', progreso: 'Progreso' };
    document.title = (titulos[sec] || 'Inicio') + ' · EDUKIA';
    window.scrollTo(0, 0);
  }

  /* ---------- Acciones de las pantallas ---------- */
  const ACCIONES = Object.assign({}, H.acciones, {
    aviso: v => aviso(v),
    filtroBiblioteca: v => EK.pintar(V.biblioteca(v)),
    irApartado: v => { const el = document.getElementById('ap-' + v); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); },
    pestanaTema(v, el) {
      const panel = document.getElementById('tema-panel'); if (!panel) return;
      const u = U.unidad(panel.dataset.unidad), b = U.bloque(u.bloque);
      document.querySelectorAll('.tab').forEach(t => t.classList.toggle('is-active', t === el));
      const apartados = (D.temas[u.id] || {}).apartados;
      if (v === 'teoria') location.hash = '#/tema/' + u.id;
      else if (v === 'practica') panel.innerHTML = V.temaPractica(u, b);
      else panel.innerHTML = V.temaRecursos(u);
    },
    respuestaRapida(v, el) {
      const caja = el.closest('.options'); if (caja.classList.contains('is-locked')) return;
      const ok = +caja.dataset.correcta, elegida = +v;
      caja.classList.add('is-locked');
      caja.querySelectorAll('.option').forEach((o, k) => { if (k === ok) o.classList.add('is-correct'); else if (k === elegida) o.classList.add('is-wrong'); });
      const fb = caja.parentElement.querySelector('.qc-feedback');
      const bien = elegida === ok;
      fb.innerHTML = '<div class="feedback ' + (bien ? 'ok' : 'ko') + '">' + I(bien ? 'check' : 'bombilla') + '<div><strong>' + (bien ? '¡Correcto! +10 XP' : 'No pasa nada, repásalo:') + '</strong><p style="margin-top:2px">' + U.esc(caja.dataset.explicacion) + '</p></div></div>';
    }
  });

  function clic(e) {
    const el = e.target.closest('[data-accion]');
    if (!el) return;
    const fn = ACCIONES[el.dataset.accion];
    if (!fn) return;
    e.preventDefault();
    fn(el.dataset.valor, el);
  }

  function teclas(e) {
    if (e.key === '/' && !e.target.closest('input, textarea')) { const b = document.getElementById('buscador'); if (b && b.offsetParent) { e.preventDefault(); b.focus(); } return; }
    if (e.target.id === 'buscador' && e.key === 'Enter') { aviso('La búsqueda no está disponible en el prototipo.'); return; }
    H.teclado(e);
  }

  /* ---------- Arranque ---------- */
  estructura();
  document.addEventListener('click', clic);
  document.addEventListener('keydown', teclas);
  window.addEventListener('hashchange', ruta);
  window.addEventListener('scroll', () => document.getElementById('topbar').classList.toggle('is-scrolled', window.scrollY > 4), { passive: true });
  if (!location.hash) location.hash = '#/inicio'; else ruta();
})(window);
